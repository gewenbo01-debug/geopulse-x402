import assert from "node:assert/strict";
import http from "node:http";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { routeRequest } from "../src/router.js";
import { analyzeGeoHtml, analyzeLlmsTxt, generateGeoFixPack, parseRobotsTxtForAiCrawlers } from "../src/scanner.js";
import { assertSafePublicUrl } from "../src/ssrf.js";
import {
  buildZipBuffer,
  issueKitToken,
  matchStablecoinTransferFromReceipt,
  verifyKitToken,
} from "../src/txVerifier.js";
import { EVM_PAYMENT_CHAINS, PAY_TO_ADDRESS } from "../src/config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

async function testSsrfGuard() {
  await assert.rejects(() => assertSafePublicUrl("http://127.0.0.1:8080"));
  await assert.rejects(() => assertSafePublicUrl("http://169.254.169.254/latest/meta-data"));
  await assert.rejects(() => assertSafePublicUrl("https://evil.test", async () => [{ address: "10.0.0.5" }]));
  const ok = await assertSafePublicUrl("https://example.com", async () => [{ address: "93.184.216.34" }]);
  assert.equal(ok.hostname, "example.com");
}

function testRobotsAndLlmsAndHtml() {
  const robots = parseRobotsTxtForAiCrawlers(
    "User-agent: *\nAllow: /\nUser-agent: GPTBot\nDisallow: /\nUser-agent: OAI-SearchBot\nAllow: /\nSitemap: https://a.com/sitemap.xml\n"
  );
  assert.equal(robots.present, true);
  assert.equal(robots.hasSitemap, true);
  const gptBot = robots.crawlers.find((c) => c.agent === "GPTBot");
  const oaiSearch = robots.crawlers.find((c) => c.agent === "OAI-SearchBot");
  assert.equal(gptBot.allowed, false);
  assert.equal(oaiSearch.allowed, true);

  const llmsGood = analyzeLlmsTxt({
    ok: true,
    status: 200,
    text: "# Demo\n\n> Summary\n\n- [Docs](https://a.com/docs)\n- [API](https://a.com/api)\n",
  });
  assert.equal(llmsGood.specCompliant, true);

  const html = `<html><head><title>Acme AI | Docs</title><meta name="description" content="Fast GEO tool"><link rel="canonical" href="https://acme.ai/"><meta property="og:title" content="Acme"><meta property="og:image" content="https://acme.ai/og.png"><script type="application/ld+json">{"@type":"SoftwareApplication","name":"Acme"}</script></head><body><h1>Acme</h1><p>${"word ".repeat(100)}</p><a href="/pricing">Pricing</a></body></html>`;
  const analysis = analyzeGeoHtml(html, "https://acme.ai/");
  assert.equal(analysis.jsonLd.count, 1);
  assert.equal(analysis.jsonLd.hasProductOrSoftwareSchema, true);
  assert.ok(analysis.structure.ssrWords >= 90);
  const fixes = generateGeoFixPack("https://acme.ai/", analysis);
  assert.ok(fixes.llmsTxt.includes("# Acme AI"));
  assert.ok(fixes.robotsTxt.includes("OAI-SearchBot"));
}

function testZipAndTokensAndMultiChain() {
  const zip = buildZipBuffer();
  assert.equal(zip.subarray(0, 4).toString("hex"), "504b0304");
  const token = issueKitToken({
    payer: "0x1111111111111111111111111111111111111111",
    chain: "arbitrum",
    tokenSymbol: "USDT",
    txHash: "0x" + "ab".repeat(32),
    amountUsd: 29,
  });
  const checked = verifyKitToken(token);
  assert.equal(checked.valid, true);
  assert.equal(checked.payload.chain, "arbitrum");

  const usdtAddr = EVM_PAYMENT_CHAINS.arbitrum.tokens.USDT.address;
  const transferTopic = "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef";
  const fromTopic = "0x" + "0".repeat(24) + "1".repeat(40);
  const toTopic = "0x" + "0".repeat(24) + PAY_TO_ADDRESS.slice(2).toLowerCase();
  const amountHex = "0x" + (29_000_000n).toString(16).padStart(64, "0");
  const receipt = {
    status: "0x1",
    logs: [{ address: usdtAddr, topics: [transferTopic, fromTopic, toTopic], data: amountHex }],
  };
  const matched = matchStablecoinTransferFromReceipt(receipt, EVM_PAYMENT_CHAINS.arbitrum, 29);
  assert.equal(matched.tokenSymbol, "USDT");
  assert.equal(matched.amountUsd, 29);
}

async function testHttpEndpoints() {
  const server = http.createServer((req, res) => routeRequest(req, res));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  try {
    const [home, headHome, x402Res, mcpRes, badgeRes, reportRes] = await Promise.all([
      fetch(`${base}/`),
      fetch(`${base}/`, { method: "HEAD" }),
      fetch(`${base}/api/geo-audit`),
      fetch(`${base}/mcp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      }),
      fetch(`${base}/badge.svg`),
      fetch(`${base}/report`),
    ]);
    assert.equal(home.status, 200);
    assert.equal(headHome.status, 200);
    assert.equal(x402Res.status, 402);
    assert.ok(x402Res.headers.get("payment-required"));
    const x402Body = await x402Res.json();
    assert.ok(x402Body.extensions?.bazaar?.schema);

    assert.equal(mcpRes.status, 200);
    const mcpJson = await mcpRes.json();
    assert.equal(mcpJson.result.tools.length, 3);
    assert.equal(mcpJson.result.tools[0].annotations.readOnlyHint, true);

    assert.equal(badgeRes.status, 200);
    assert.ok((await badgeRes.text()).includes("<svg"));
    assert.equal(reportRes.status, 200);

    for (const slug of [
      "chatgpt-citation-checklist",
      "llms-txt-generator-nextjs",
      "robots-txt-for-ai-crawlers",
      "perplexity-seo-schema-jsonld",
      "ssr-vs-csr-for-ai-search",
    ]) {
      const guideRes = await fetch(`${base}/guides/${slug}`);
      assert.equal(guideRes.status, 200);
      const guideHtml = await guideRes.text();
      assert.ok(guideHtml.includes("FAQPage"));
      assert.ok(guideHtml.includes("SoftwareApplication"));
      assert.ok(guideHtml.includes("guideScanForm"));
    }
  } finally {
    server.close();
  }
}

async function testStdioCli() {
  const child = spawn("node", [path.join(ROOT, "bin/cli.mjs"), "--stdio"], { stdio: ["pipe", "pipe", "pipe"] });
  const out = await new Promise((resolve, reject) => {
    let buf = "";
    const timer = setTimeout(() => reject(new Error("stdio timeout")), 5000);
    child.stdout.on("data", (d) => {
      buf += d.toString();
      if (buf.includes("\n")) {
        clearTimeout(timer);
        resolve(buf.trim());
      }
    });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 99, method: "initialize" }) + "\n");
  });
  child.kill();
  const parsed = JSON.parse(out);
  assert.equal(parsed.id, 99);
  assert.equal(parsed.result.serverInfo.name, "geopulse-x402");
}

await testSsrfGuard();
testRobotsAndLlmsAndHtml();
testZipAndTokensAndMultiChain();
await testHttpEndpoints();
await testStdioCli();
console.log("ALL GEOPULSE TESTS PASSED (5/5 suites)");
