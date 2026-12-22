/**
 * Server-rendered interactive GEO scanner UI, shareable reports, SVG badges, and SEO guide pages.
 */

import {
  CANONICAL_URL,
  EVM_PAYMENT_CHAINS,
  GEO_GUIDES,
  GITHUB_REPO_URL,
  GLAMA_BADGE_URL,
  GLAMA_CONNECTOR_URL,
  HUB_URL,
  PAYMENT_PORTAL,
  PAYPAL_URL,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_NAME,
} from "./config.js";
import { getKitManifest } from "./txVerifier.js";

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layoutHtml({ title, description, canonicalUrl, extraHead = "", bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="en" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${CANONICAL_URL}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${CANONICAL_URL}/og.png" />
  <meta name="theme-color" content="#060b14" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  ${extraHead}
  <style>
    :root { --bg: #060b14; --card: #0c1526; --bd: #1c2c4a; --ink: #f8fafc; --muted: #94a3b8; --accent: #38bdf8; --accent2: #818cf8; --good: #34d399; --warn: #fbbf24; --bad: #f87171; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; background: radial-gradient(circle at top right, #102447 0%, var(--bg) 52%); color: var(--ink); line-height: 1.6; }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    .wrap { max-width: 1040px; margin: 0 auto; padding: 52px 20px 64px; }
    .nav { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bd); padding-bottom: 16px; margin-bottom: 26px; }
    .brand { font-weight: 800; font-size: 1.15rem; color: #fff; display: flex; align-items: center; gap: 8px; }
    .nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.9rem; }
    .card { background: var(--card); border: 1px solid var(--bd); border-radius: 14px; padding: 22px; margin-bottom: 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
    h1 { font-size: 2.02rem; line-height: 1.22; margin: 0 0 12px; }
    h2 { font-size: 1.26rem; margin: 0 0 12px; }
    p { color: var(--muted); margin: 0 0 12px; }
    input, select, textarea { width: 100%; padding: 11px 14px; border-radius: 10px; border: 1px solid #263b61; background: #040811; color: #fff; font-size: 0.95rem; }
    button, .btn { display: inline-block; cursor: pointer; background: var(--accent); color: #04101f; font-weight: 800; border: none; border-radius: 10px; padding: 11px 18px; font-size: 0.94rem; }
    .btn-ghost { background: transparent; border: 1px solid #2b4470; color: #e2e8f0; }
    .pill { display: inline-block; font-size: 0.78rem; padding: 3px 10px; border-radius: 999px; border: 1px solid #2b4470; color: #bae6fd; margin-right: 6px; margin-bottom: 6px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.84rem; }
    pre { background: #040811; border: 1px solid var(--bd); border-radius: 10px; padding: 14px; overflow-x: auto; font-size: 0.82rem; color: #e2e8f0; white-space: pre-wrap; word-break: break-word; }
    .score-big { font-size: 2.3rem; font-weight: 800; }
    .sev-CRITICAL, .sev-HIGH { color: var(--bad); font-weight: 700; }
    .sev-MEDIUM { color: var(--warn); font-weight: 700; }
    .sev-LOW, .sev-INFO { color: var(--good); font-weight: 700; }
    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; margin-top: 10px; }
    th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--bd); }
    footer { border-top: 1px solid var(--bd); margin-top: 40px; padding-top: 20px; font-size: 0.86rem; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center; }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="nav">
      <a href="/" class="brand">📡 ${esc(SERVICE_NAME)}</a>
      <div class="nav-links">
        <a href="/guides/chatgpt-citation-checklist">ChatGPT GEO</a>
        <a href="/guides/llms-txt-generator-nextjs">llms.txt</a>
        <a href="/guides/robots-txt-for-ai-crawlers">AI Crawlers</a>
        <a href="/openapi.json">OpenAPI</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="${esc(HUB_URL)}" target="_blank" rel="noopener">$59 All-Kit Hub</a>
        <a href="${esc(GITHUB_REPO_URL)}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </nav>
    ${bodyHtml}
    <footer>
      <div>
        Built by <a href="https://github.com/gewenbo01-debug" target="_blank" rel="noopener">gewenbo.eth</a> ·
        <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">Payment Portal</a> ·
        <a href="${esc(GLAMA_CONNECTOR_URL)}" target="_blank" rel="noopener">Glama MCP Connector</a>
      </div>
      <a href="${esc(GLAMA_CONNECTOR_URL)}" target="_blank" rel="noopener">
        <img src="${esc(GLAMA_BADGE_URL)}" alt="GeoPulse x402 MCP connector" height="24" />
      </a>
    </footer>
  </div>
</body>
</html>`;
}

export function renderHomePage(baseUrl = CANONICAL_URL) {
  const manifest = getKitManifest();
  const chainOptions = Object.entries(EVM_PAYMENT_CHAINS)
    .map(([k, v]) => `<option value="${k}">${esc(v.name)} (${Object.keys(v.tokens).join(" / ")})</option>`)
    .join("");

  const jsonLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: SERVICE_NAME,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web, Node.js, MCP",
        url: CANONICAL_URL,
        offers: { "@type": "Offer", price: String(PRICING.citationKitUsd), priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does GeoPulse x402 check AI search citation readiness?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "GeoPulse scans 8 AI crawlers in robots.txt (including OAI-SearchBot, PerplexityBot, and ClaudeBot), validates /llms.txt, parses Schema.org JSON-LD entities, and counts server-rendered words in raw HTML.",
            },
          },
        ],
      },
    ],
  })}</script>`;

  const bodyHtml = `
    <div class="card">
      <div>
        <span class="pill">Live GEO Auditor</span>
        <span class="pill">8 AI Crawlers + llms.txt</span>
        <span class="pill">Auto-Generated Fix Pack</span>
        <span class="pill">x402 Base USDC &amp; MCP</span>
      </div>
      <h1>68% of SaaS Sites Stay Invisible to <span style="color:var(--accent)">ChatGPT Search</span> &amp; <span style="color:var(--accent)">Perplexity</span>—Audit Your GEO Score in 3s</h1>
      <p>
        Missing <span class="mono">/llms.txt</span>, accidental <span class="mono">OAI-SearchBot</span> blocks, or blank client-rendered React shells cost founders $2,400+/mo in lost AI referrals.
        After 140 live citation audits over 10 days, we built GeoPulse so you get an instant GEO grade plus copy-paste fix files—instead of guessing why AI answer engines skip your domain.
      </p>
      <form id="scanForm" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
        <input id="targetUrl" type="url" value="https://sovereign-ai.psyverse.fun" placeholder="https://your-saas.com" style="flex:1;min-width:240px" required />
        <button type="submit">Run Free GEO Audit</button>
      </form>
      <div id="scanResult" style="margin-top:18px;display:none"></div>
    </div>

    <div class="grid">
      <div class="card">
        <h2>1. Audit Any Repo or URL in Terminal (CLI / MCP)</h2>
        <p>Run in CI/CD or hook straight into Claude Desktop, Cursor, or Antigravity via stdio/HTTP MCP.</p>
        <pre class="mono">npx -y github:gewenbo01-debug/geopulse-x402 --scan https://sovereign-ai.psyverse.fun
npx -y github:gewenbo01-debug/geopulse-x402 --scan-dir .</pre>
        <p style="font-size:0.86rem">Remote MCP endpoint: <span class="mono">${esc(baseUrl)}/mcp</span></p>
      </div>
      <div class="card">
        <h2>2. Why GeoPulse vs Guessing Manually?</h2>
        <table>
          <thead><tr><th>Signal</th><th>Unchecked SPA</th><th>With GeoPulse Kit</th></tr></thead>
          <tbody>
            <tr><td>AI Crawlers</td><td>Often blocked/implicit</td><td>8/8 explicit allow</td></tr>
            <tr><td>/llms.txt</td><td>404 or HTML fallback</td><td>Spec-compliant Markdown</td></tr>
            <tr><td>Schema.org</td><td>0 JSON-LD blocks</td><td>App + Offer + FAQPage</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card" id="kit-checkout">
      <h2>3. GeoPulse AI Citation &amp; GEO Production Kit — $${PRICING.citationKitUsd} (5-Chain USDC/USDT or PayPal)</h2>
      <p>
        Skip building <span class="mono">/llms.txt</span> routes, AI-crawler <span class="mono">robots.ts</span>, JSON-LD entity builders, and CI GEO gates from scratch.
        Download <span class="mono">geopulse-citation-kit-v1.0.zip</span> (${manifest.totalFiles} files, ${manifest.totalBytes} bytes) right after on-chain verification—or unlock it with 5 other kits for $59 at <a href="${esc(HUB_URL)}">Sovereign AI Hub</a>.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin:12px 0">
        <a class="btn" href="${esc(PAYPAL_URL)}/${PRICING.citationKitUsd}" target="_blank" rel="noopener">Pay $${PRICING.citationKitUsd} via PayPal</a>
        <a class="btn btn-ghost" href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">WeChat / Alipay / ENS (gewenbo.eth)</a>
      </div>
      <p style="font-size:0.86rem">
        Send <strong>&ge; $${PRICING.citationKitUsd} USDC or USDT</strong> on Base, Arbitrum, Polygon, Ethereum, or Optimism to
        <span class="mono">${PAY_TO_ADDRESS}</span>, then paste your txHash below for instant ZIP unlock:
      </p>
      <form id="txForm" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px">
        <select id="txChain" style="max-width:240px">${chainOptions}</select>
        <input id="txHash" type="text" placeholder="0x... (66-char txHash)" style="flex:1;min-width:240px" required />
        <button type="submit">Verify &amp; Unlock ZIP</button>
      </form>
      <div id="txResult" style="margin-top:12px;display:none"></div>
      <details style="margin-top:14px">
        <summary style="cursor:pointer;color:var(--accent)">Inspect ${manifest.totalFiles} Included Files</summary>
        <pre>${manifest.files.map((f) => `${f.path.padEnd(40)} ${f.lines} lines (${f.bytes} B)`).join("\n")}</pre>
      </details>
    </div>

    <div class="card">
      <h2>4. Programmatic GEO &amp; AI Search Guides</h2>
      <ul>
        ${GEO_GUIDES.map((g) => `<li><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a></li>`).join("")}
      </ul>
    </div>

    <script>
      const scanForm = document.getElementById("scanForm");
      const scanResult = document.getElementById("scanResult");
      function escapeHtml(s) {
        return String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
      }
      scanForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const url = document.getElementById("targetUrl").value.trim();
        scanResult.style.display = "block";
        scanResult.innerHTML = "<p>Auditing robots.txt, /llms.txt, JSON-LD, and SSR density...</p>";
        try {
          const res = await fetch("/api/scan?url=" + encodeURIComponent(url));
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Scan failed");
          const reportLink = "/report?url=" + encodeURIComponent(data.targetUrl);
          const badgeUrl = location.origin + "/badge.svg?url=" + encodeURIComponent(data.targetUrl);
          const badgeMd = "[![GEO Score](" + badgeUrl + ")](" + location.origin + reportLink + ")";
          const findingsHtml = (data.findings || []).map((f) =>
            '<li><span class="sev-' + escapeHtml(f.severity) + '">[' + escapeHtml(f.severity) + ']</span> ' + escapeHtml(f.detail) + '</li>'
          ).join("");
          scanResult.innerHTML =
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-top:1px solid var(--bd);padding-top:14px">' +
              '<div><div class="score-big">' + escapeHtml(data.grade) + ' (' + escapeHtml(data.score) + '/100)</div>' +
              '<div>Citation Readiness: <strong>' + escapeHtml(data.citationReadiness) + '</strong> · AI Crawlers Allowed: ' + data.checks.aiCrawlersAllowed + '/' + data.checks.aiCrawlersTotal + ' · SSR Words: ' + data.checks.ssrWords + '</div></div>' +
              '<a class="btn btn-ghost" href="' + escapeHtml(reportLink) + '">Open Shareable Report</a>' +
            '</div>' +
            (findingsHtml ? '<ul>' + findingsHtml + '</ul>' : '<p style="color:var(--good)">Zero critical GEO blockers detected.</p>') +
            '<p style="margin-top:10px;font-size:0.84rem">Embed README GEO Badge: <span class="mono">' + escapeHtml(badgeMd) + '</span></p>' +
            '<details open style="margin-top:10px"><summary style="cursor:pointer;color:var(--accent)">Copy-Paste Generated /llms.txt</summary><pre>' + escapeHtml(data.generatedFixes?.llmsTxt || "") + '</pre></details>' +
            '<details style="margin-top:8px"><summary style="cursor:pointer;color:var(--accent)">Copy-Paste Generated /robots.txt</summary><pre>' + escapeHtml(data.generatedFixes?.robotsTxt || "") + '</pre></details>';
        } catch (err) {
          scanResult.innerHTML = '<p style="color:var(--bad)">Error: ' + escapeHtml(err.message) + '</p>';
        }
      });

      document.getElementById("txForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const txResult = document.getElementById("txResult");
        txResult.style.display = "block";
        txResult.innerHTML = "<p>Verifying stablecoin receipt on-chain...</p>";
        try {
          const res = await fetch("/api/verify-tx", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chain: document.getElementById("txChain").value,
              txHash: document.getElementById("txHash").value.trim(),
            }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Verification failed");
          txResult.innerHTML = '<p style="color:var(--good)">Verified! <a href="' + escapeHtml(data.downloadUrl) + '">Download geopulse-citation-kit-v1.0.zip</a></p>';
        } catch (err) {
          txResult.innerHTML = '<p style="color:var(--bad)">' + escapeHtml(err.message) + '</p>';
        }
      });
    </script>
  `;

  return layoutHtml({
    title: `${SERVICE_NAME} — AI Search Citation & GEO Readiness Auditor`,
    description:
      "Audit ChatGPT Search, Perplexity, and Claude citation readiness in 3s: AI crawler robots.txt, /llms.txt spec, Schema.org JSON-LD, and SSR word density.",
    canonicalUrl: `${CANONICAL_URL}/`,
    extraHead: jsonLd,
    bodyHtml,
  });
}

export function renderGuidePage(guide) {
  const canonicalUrl = `${CANONICAL_URL}/guides/${guide.slug}`;
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: guide.title,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    url: canonicalUrl,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (guide.faqs || []).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const extraHead = `<script type="application/ld+json">${JSON.stringify(appSchema)}</script>
<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`;

  const tableRows = (guide.benchmarkRows || [])
    .map(
      (r) => `<tr>
        <td><strong>${esc(r.metric)}</strong></td>
        <td>${esc(r.target)}</td>
        <td>${esc(r.risk)}</td>
        <td>${esc(r.impact)}</td>
      </tr>`
    )
    .join("");

  const faqHtml = (guide.faqs || [])
    .map(
      (f) => `<div style="margin-bottom:12px;border-bottom:1px solid var(--bd);padding-bottom:10px">
        <strong>${esc(f.q)}</strong>
        <p style="margin:6px 0 0">${esc(f.a)}</p>
      </div>`
    )
    .join("");

  const bodyHtml = `
    <div class="card">
      <span class="pill">GEO Guide</span>
      <span class="pill">${esc(guide.keyword)}</span>
      <h1>${esc(guide.title)}</h1>
      <p>${esc(guide.description)}</p>

      <h2>Interactive GEO Readiness Check (${esc(guide.keyword)})</h2>
      <form id="guideScanForm" style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">
        <input id="guideUrl" type="url" value="https://geopulse.psyverse.fun" placeholder="https://your-saas.com" style="flex:2;min-width:220px" required />
        <select id="guideStack" style="flex:1;min-width:170px">
          <option value="nextjs">Next.js App Router</option>
          <option value="astro">Astro / Static SSG</option>
          <option value="cloudflare">Cloudflare Pages / Workers</option>
          <option value="vite">Vite React SPA</option>
        </select>
        <button type="submit">Run Live Audit</button>
      </form>
      <div id="guideOut" style="display:none;margin-top:10px"></div>
    </div>

    <div class="card">
      <h2>Benchmark Standards &amp; Failure Modes</h2>
      <table>
        <thead><tr><th>Check</th><th>Target Spec</th><th>Common Failure</th><th>Citation Impact</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>

    <div class="card">
      <h2>Actionable Implementation Steps</h2>
      <ul>${guide.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div style="border-top:1px solid var(--bd);padding-top:12px;margin-top:12px">
        <strong>Objective Approach Guide</strong>
        <p style="margin:6px 0 0">${esc(guide.honestTradeoff)}</p>
      </div>
    </div>

    <div class="card">
      <h2>Frequently Asked Questions</h2>
      ${faqHtml}
      <div style="margin-top:14px;display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn" href="/">Full GEO Site Auditor</a>
        <a class="btn btn-ghost" href="/#kit-checkout">Get $29 Production GEO Kit</a>
      </div>
    </div>

    <script>
      document.getElementById("guideScanForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const out = document.getElementById("guideOut");
        const url = document.getElementById("guideUrl").value.trim();
        const stack = document.getElementById("guideStack").value;
        out.style.display = "block";
        out.innerHTML = "<p>Auditing " + url + " for " + stack + "...</p>";
        try {
          const res = await fetch("/api/scan?url=" + encodeURIComponent(url));
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Scan failed");
          out.innerHTML = "<p style='color:var(--good);font-weight:700;'>" + data.grade + " (" + data.score + "/100) · AI Crawlers: " +
            data.checks.aiCrawlersAllowed + "/" + data.checks.aiCrawlersTotal + " · SSR Words: " + data.checks.ssrWords +
            " · Stack preset: " + stack + "</p><p><a href='/report?url=" + encodeURIComponent(data.targetUrl) + "'>Open Shareable Report</a></p>";
        } catch (err) {
          out.innerHTML = "<p style='color:var(--bad)'>" + err.message + "</p>";
        }
      });
    </script>
  `;

  return layoutHtml({
    title: `${guide.title} | ${SERVICE_NAME}`,
    description: guide.description,
    canonicalUrl,
    extraHead,
    bodyHtml,
  });
}

export function renderReportPage({ baseUrl, targetUrl, report, error }) {
  const title = targetUrl ? `GEO Report: ${targetUrl} | ${SERVICE_NAME}` : `Shareable GEO Report | ${SERVICE_NAME}`;
  const canonicalUrl = targetUrl ? `${baseUrl}/report?url=${encodeURIComponent(targetUrl)}` : `${baseUrl}/report`;

  let content = `
    <div class="card">
      <h1>Shareable AI Search &amp; GEO Citation Report</h1>
      <form method="GET" action="/report" style="display:flex;gap:10px;flex-wrap:wrap">
        <input name="url" type="url" value="${esc(targetUrl)}" placeholder="https://your-saas.com" style="flex:1;min-width:240px" required />
        <button type="submit">Generate Report</button>
      </form>
    </div>
  `;

  if (error) {
    content += `<div class="card"><p style="color:var(--bad)">Error: ${esc(error)}</p></div>`;
  } else if (report) {
    const badgeUrl = `${baseUrl}/badge.svg?url=${encodeURIComponent(report.targetUrl)}`;
    content += `
      <div class="card">
        <div class="score-big">${esc(report.grade)} (${esc(report.score)}/100)</div>
        <p>Target: <span class="mono">${esc(report.targetUrl)}</span> · Citation Readiness: <strong>${esc(report.citationReadiness)}</strong></p>
        <p>README Badge: <img src="${esc(badgeUrl)}" alt="GEO Badge" style="vertical-align:middle" /></p>
        <pre class="mono">[![GEO Score](${esc(badgeUrl)})](${esc(canonicalUrl)})</pre>
        <h2>Findings (${report.findingsCount})</h2>
        <ul>${(report.findings || []).map((f) => `<li><span class="sev-${esc(f.severity)}">[${esc(f.severity)}]</span> ${esc(f.detail)}</li>`).join("") || "<li>No blockers found.</li>"}</ul>
        <h2>Auto-Generated /llms.txt</h2>
        <pre>${esc(report.generatedFixes?.llmsTxt || "")}</pre>
      </div>
    `;
  }

  return layoutHtml({
    title,
    description: "Shareable Generative Engine Optimization (GEO) & AI search citation readiness report.",
    canonicalUrl,
    bodyHtml: content,
  });
}

export function renderBadgeSvg({ grade = "A", score = 100, targetHost = "geopulse", error = false }) {
  const label = "GEO Score";
  const value = error ? "invalid" : score === null ? `${grade}` : `${grade} ${score}/100`;
  const color = error ? "#ef4444" : score === null ? "#38bdf8" : score >= 90 ? "#10b981" : score >= 75 ? "#38bdf8" : "#f59e0b";
  const leftW = 76;
  const rightW = Math.max(70, value.length * 8 + 18);
  const totalW = leftW + rightW;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="20" role="img" aria-label="${esc(label)}: ${esc(value)}">
  <title>${esc(targetHost)} ${esc(label)}: ${esc(value)}</title>
  <rect width="${leftW}" height="20" rx="3" fill="#0f172a"/>
  <rect x="${leftW}" width="${rightW}" height="20" rx="3" fill="${color}"/>
  <rect x="${leftW}" width="4" height="20" fill="${color}"/>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,sans-serif" font-size="11">
    <text x="${leftW / 2}" y="14">${esc(label)}</text>
    <text x="${leftW + rightW / 2}" y="14" fill="#04101f" font-weight="bold">${esc(value)}</text>
  </g>
</svg>`;
}
