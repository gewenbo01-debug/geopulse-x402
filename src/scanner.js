/**
 * Live SSRF-safe GEO (Generative Engine Optimization) & AI Search Citation Readiness Scanner.
 */

import fs from "node:fs";
import path from "node:path";
import { AI_CRAWLERS } from "./config.js";
import { assertSafePublicUrl } from "./ssrf.js";

const ZERO_WIDTH_RE = /[\u200B-\u200D\uFEFF\u2060]/;

async function fetchTextSafe(url, timeoutMs = 7000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "GeoPulse-x402/1.0 (+https://geopulse.psyverse.fun)",
        Accept: "text/html, text/plain, text/markdown, application/xml, */*",
      },
    });
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      contentType: (res.headers.get("content-type") || "").toLowerCase(),
      text: text.slice(0, 350_000),
      url: res.url || url,
    };
  } catch (err) {
    return { ok: false, status: 0, contentType: "", text: "", error: err.message };
  } finally {
    clearTimeout(timer);
  }
}

export function parseRobotsTxtForAiCrawlers(robotsText) {
  if (!robotsText || typeof robotsText !== "string") {
    return {
      present: false,
      hasSitemap: false,
      sitemapUrls: [],
      crawlers: AI_CRAWLERS.map((c) => ({ ...c, status: "UNKNOWN_NO_ROBOTS", allowed: true })),
    };
  }

  const lines = robotsText.split(/\r?\n/).map((l) => l.replace(/#.*$/, "").trim());
  const groups = [];
  let currentAgents = [];
  let currentRules = [];
  const sitemapUrls = [];

  for (const line of lines) {
    if (!line) {
      if (currentAgents.length) {
        groups.push({ agents: currentAgents, rules: currentRules });
        currentAgents = [];
        currentRules = [];
      }
      continue;
    }
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const val = line.slice(colon + 1).trim();
    if (key === "sitemap" && val) {
      sitemapUrls.push(val);
    } else if (key === "user-agent") {
      if (currentRules.length && currentAgents.length) {
        groups.push({ agents: currentAgents, rules: currentRules });
        currentAgents = [];
        currentRules = [];
      }
      currentAgents.push(val.toLowerCase());
    } else if (key === "allow" || key === "disallow") {
      currentRules.push({ type: key, path: val });
    }
  }
  if (currentAgents.length) {
    groups.push({ agents: currentAgents, rules: currentRules });
  }

  function evalAgent(agentName) {
    const target = agentName.toLowerCase();
    const specific = groups.filter((g) => g.agents.includes(target));
    const wildcard = groups.filter((g) => g.agents.includes("*"));
    const matched = specific.length > 0 ? specific : wildcard;
    if (matched.length === 0) return { allowed: true, rule: "implicit-allow" };

    let bestLen = -1;
    let allowed = true;
    let matchedRule = "implicit-allow";
    for (const g of matched) {
      for (const r of g.rules) {
        if (r.type === "disallow" && r.path === "") continue;
        if (r.path === "/" || r.path === "/*") {
          const scoreLen = r.path.length + (r.type === "allow" ? 0.5 : 0);
          if (scoreLen >= bestLen) {
            bestLen = scoreLen;
            allowed = r.type === "allow";
            matchedRule = `${r.type}: ${r.path}`;
          }
        }
      }
    }
    return { allowed, rule: matchedRule };
  }

  return {
    present: true,
    hasSitemap: sitemapUrls.length > 0,
    sitemapUrls: sitemapUrls.slice(0, 5),
    crawlers: AI_CRAWLERS.map((c) => {
      const res = evalAgent(c.agent);
      return {
        ...c,
        allowed: res.allowed,
        status: res.allowed ? "ALLOWED" : "BLOCKED",
        matchedRule: res.rule,
      };
    }),
  };
}

export function analyzeLlmsTxt(llmsResp) {
  if (!llmsResp || !llmsResp.ok || !llmsResp.text.trim()) {
    return {
      present: false,
      status: llmsResp?.status || 0,
      specCompliant: false,
      hasH1: false,
      hasBlockquoteSummary: false,
      linkCount: 0,
      hasZeroWidthChars: false,
      wordCount: 0,
    };
  }
  const text = llmsResp.text;
  const looksLikeHtml = /<!doctype html|<html\b/i.test(text.slice(0, 400));
  if (looksLikeHtml) {
    return {
      present: false,
      status: llmsResp.status,
      looksLikeHtmlFallback: true,
      specCompliant: false,
      hasH1: false,
      hasBlockquoteSummary: false,
      linkCount: 0,
      hasZeroWidthChars: ZERO_WIDTH_RE.test(text),
      wordCount: 0,
    };
  }
  const hasH1 = /^#\s+.+/m.test(text);
  const hasBlockquoteSummary = /^>\s+.+/m.test(text);
  const links = text.match(/\[[^\]]+\]\(https?:\/\/[^)]+\)/g) || [];
  const hasZeroWidthChars = ZERO_WIDTH_RE.test(text);
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  return {
    present: true,
    status: llmsResp.status,
    looksLikeHtmlFallback: false,
    hasH1,
    hasBlockquoteSummary,
    linkCount: links.length,
    hasZeroWidthChars,
    wordCount,
    specCompliant: hasH1 && hasBlockquoteSummary && links.length >= 2 && !hasZeroWidthChars,
  };
}

export function extractJsonLdEntities(html) {
  const blocks = [];
  const re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const raw = m[1].trim();
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      const items = Array.isArray(parsed) ? parsed : parsed["@graph"] ? parsed["@graph"] : [parsed];
      for (const item of items) {
        if (item && typeof item === "object") {
          blocks.push({
            type: item["@type"] || "Unknown",
            name: item.name || null,
            hasOffers: Boolean(item.offers),
            valid: true,
          });
        }
      }
    } catch {
      blocks.push({ type: "InvalidJSON", valid: false });
    }
  }
  const types = [...new Set(blocks.filter((b) => b.valid).map((b) => String(b.type)))];
  return {
    count: blocks.length,
    invalidCount: blocks.filter((b) => !b.valid).length,
    types,
    hasFaqSchema: types.some((t) => /faqpage/i.test(t)),
    hasProductOrSoftwareSchema: types.some((t) => /softwareapplication|product|service|webapp/i.test(t)),
    hasOrganizationOrPerson: types.some((t) => /organization|person|website/i.test(t)),
  };
}

export function analyzeGeoHtml(html, targetUrl = "https://example.com/") {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "";

  const descMatch =
    html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const description = descMatch ? descMatch[1].trim() : "";

  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : "";

  const ogTitle = /<meta[^>]*property=["']og:title["']/i.test(html);
  const ogDesc = /<meta[^>]*property=["']og:description["']/i.test(html);
  const ogImage = /<meta[^>]*property=["']og:image["']/i.test(html);
  const hreflangCount = (html.match(/hreflang=/gi) || []).length;

  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const h2Count = (html.match(/<h2\b/gi) || []).length;
  const tableCount = (html.match(/<table\b/gi) || []).length;
  const listCount = (html.match(/<(?:ul|ol)\b/gi) || []).length;

  const visibleText = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const ssrWords = visibleText ? visibleText.split(" ").filter(Boolean).length : 0;
  const statTokens = (visibleText.match(/(?:\$\d[\d,.]*|\d+(?:\.\d+)?%|\b\d+x\b|\b\d+\s*(?:ms|sec|days|hours|tools|files)\b)/gi) || []).length;
  const looksLikeEmptySpa = ssrWords < 60 && /<div[^>]+id=["'](?:root|app|__next)["'][^>]*>\s*<\/div>/i.test(html);

  const jsonLd = extractJsonLdEntities(html);
  const linkMatches = [...html.matchAll(/<a[^>]+href=["'](https?:\/\/[^"'#\s]+|\/[^"'#\s]*)["'][^>]*>([\s\S]*?)<\/a>/gi)];
  const parsedOrigin = new URL(targetUrl).origin;
  const sampleLinks = [];
  const seenHref = new Set();
  for (const m of linkMatches) {
    const rawHref = m[1];
    const abs = rawHref.startsWith("/") ? `${parsedOrigin}${rawHref}` : rawHref;
    const label = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!label || label.length > 60 || seenHref.has(abs)) continue;
    seenHref.add(abs);
    sampleLinks.push({ label, url: abs });
    if (sampleLinks.length >= 6) break;
  }

  return {
    title,
    description,
    canonical,
    openGraph: { ogTitle, ogDesc, ogImage },
    hreflangCount,
    structure: { h1Count, h2Count, tableCount, listCount, ssrWords, statTokens, looksLikeEmptySpa },
    jsonLd,
    sampleLinks,
  };
}

export function generateGeoFixPack(targetUrl, htmlAnalysis) {
  const origin = new URL(targetUrl).origin;
  const name = (htmlAnalysis.title || new URL(origin).hostname).split("|")[0].split("—")[0].trim();
  const desc = htmlAnalysis.description || `Official documentation, pricing, and machine-readable endpoints for ${name}.`;
  const links =
    htmlAnalysis.sampleLinks.length > 0
      ? htmlAnalysis.sampleLinks.map((l) => `- [${l.label}](${l.url})`).join("\n")
      : `- [Homepage](${origin}/)\n- [Documentation](${origin}/docs)\n- [Sitemap](${origin}/sitemap.xml)`;

  const llmsTxt = [
    `# ${name}`,
    "",
    `> ${desc}`,
    "",
    "## Key Pages",
    links,
    "",
    "## Machine-Readable Discovery",
    `- [Sitemap XML](${origin}/sitemap.xml)`,
    `- [Robots Policy](${origin}/robots.txt)`,
  ].join("\n");

  const robotsTxt = [
    "User-agent: *",
    "Allow: /",
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    "Allow: /",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    `Sitemap: ${origin}/sitemap.xml`,
  ].join("\n");

  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          name,
          description: desc,
          url: origin,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: `What does ${name} do?`,
              acceptedAnswer: { "@type": "Answer", text: desc },
            },
          ],
        },
      ],
    },
    null,
    2
  );

  return { llmsTxt, robotsTxt, jsonLd };
}

export function scoreGeoAudit({ htmlOk, robots, llms, llmsFullPresent, sitemapOk, htmlAnalysis }) {
  const findings = [];
  let score = 100;

  if (!htmlOk) {
    score -= 40;
    findings.push({ id: "UNREACHABLE_HOME", severity: "CRITICAL", detail: "Homepage failed to respond with HTTP 200." });
  }

  const blockedSearchBots = robots.crawlers.filter((c) => ["OAI-SearchBot", "PerplexityBot", "ClaudeBot"].includes(c.agent) && !c.allowed);
  if (blockedSearchBots.length > 0) {
    score -= 22;
    findings.push({
      id: "AI_SEARCH_BOTS_BLOCKED",
      severity: "CRITICAL",
      detail: `robots.txt blocks live AI citation crawlers: ${blockedSearchBots.map((b) => b.agent).join(", ")}.`,
    });
  } else if (!robots.present) {
    score -= 6;
    findings.push({ id: "MISSING_ROBOTS_TXT", severity: "MEDIUM", detail: "Missing /robots.txt with explicit AI crawler directives and Sitemap." });
  }

  if (!robots.hasSitemap && !sitemapOk) {
    score -= 8;
    findings.push({ id: "MISSING_SITEMAP", severity: "MEDIUM", detail: "Neither /sitemap.xml nor Sitemap: directive in robots.txt was found." });
  }

  if (!llms.present) {
    score -= 16;
    findings.push({
      id: "MISSING_LLMS_TXT",
      severity: "HIGH",
      detail: llms.looksLikeHtmlFallback
        ? "/llms.txt returned HTML fallback instead of clean Markdown."
        : "Missing /llms.txt index file for LLM retrieval and agent routing.",
    });
  } else if (!llms.specCompliant) {
    score -= 7;
    findings.push({
      id: "INCOMPLETE_LLMS_TXT",
      severity: "MEDIUM",
      detail: "/llms.txt is missing standard # H1, > blockquote summary, or >=2 markdown links.",
    });
  }

  if (llms.hasZeroWidthChars) {
    score -= 15;
    findings.push({ id: "ZERO_WIDTH_INJECTION_RISK", severity: "HIGH", detail: "/llms.txt contains invisible zero-width Unicode characters." });
  }

  if (htmlAnalysis.structure.looksLikeEmptySpa || htmlAnalysis.structure.ssrWords < 80) {
    score -= 18;
    findings.push({
      id: "THIN_SSR_CONTENT",
      severity: "HIGH",
      detail: `Raw HTTP HTML contains only ${htmlAnalysis.structure.ssrWords} server-rendered words; non-JS AI bots miss product facts.`,
    });
  } else if (htmlAnalysis.structure.ssrWords < 220) {
    score -= 5;
    findings.push({
      id: "MODERATE_SSR_WORD_COUNT",
      severity: "LOW",
      detail: `Server-rendered HTML has ${htmlAnalysis.structure.ssrWords} words (250+ factual words improves citation recall).`,
    });
  }

  if (htmlAnalysis.jsonLd.count === 0) {
    score -= 12;
    findings.push({ id: "MISSING_JSON_LD", severity: "HIGH", detail: "No Schema.org JSON-LD entity graph found in HTML." });
  } else if (!htmlAnalysis.jsonLd.hasFaqSchema && !htmlAnalysis.jsonLd.hasProductOrSoftwareSchema) {
    score -= 5;
    findings.push({ id: "WEAK_SCHEMA_TYPES", severity: "LOW", detail: "Add FAQPage or SoftwareApplication/Product JSON-LD for richer AI citations." });
  }

  if (htmlAnalysis.jsonLd.invalidCount > 0) {
    score -= 10;
    findings.push({ id: "INVALID_JSON_LD", severity: "MEDIUM", detail: `${htmlAnalysis.jsonLd.invalidCount} malformed JSON-LD script block(s).` });
  }

  if (!htmlAnalysis.canonical || !htmlAnalysis.openGraph.ogTitle || !htmlAnalysis.openGraph.ogImage) {
    score -= 6;
    findings.push({ id: "INCOMPLETE_CANONICAL_OG", severity: "LOW", detail: "Missing canonical link or OpenGraph og:title / og:image metadata." });
  }

  if (!llmsFullPresent && llms.present) {
    findings.push({ id: "NO_LLMS_FULL_TXT", severity: "INFO", detail: "Optional /llms-full.txt not present (recommended for multi-page docs)." });
  }

  score = Math.max(0, Math.min(100, score));
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 55 ? "C" : "D";
  const citationReadiness = score >= 85 ? "HIGH" : score >= 60 ? "MODERATE" : "LOW";

  return { score, grade, citationReadiness, findingsCount: findings.length, findings };
}

export async function runQuickGeoScan(rawUrl, options = {}) {
  const parsed = await assertSafePublicUrl(rawUrl);
  const origin = parsed.origin;
  const targetUrl = parsed.toString();

  const [homeResp, robotsResp, llmsResp, llmsFullResp, sitemapResp] = await Promise.all([
    fetchTextSafe(targetUrl),
    fetchTextSafe(`${origin}/robots.txt`),
    fetchTextSafe(`${origin}/llms.txt`),
    fetchTextSafe(`${origin}/llms-full.txt`),
    fetchTextSafe(`${origin}/sitemap.xml`),
  ]);

  const robots = parseRobotsTxtForAiCrawlers(robotsResp.ok ? robotsResp.text : "");
  const llms = analyzeLlmsTxt(llmsResp);
  const llmsFullPresent = Boolean(llmsFullResp.ok && llmsFullResp.text.trim() && !/<!doctype html/i.test(llmsFullResp.text.slice(0, 300)));
  const sitemapOk = Boolean(sitemapResp.ok && /<urlset|<sitemapindex/i.test(sitemapResp.text));
  const htmlAnalysis = analyzeGeoHtml(homeResp.text || "", targetUrl);

  const summary = scoreGeoAudit({
    htmlOk: homeResp.ok,
    robots,
    llms,
    llmsFullPresent,
    sitemapOk,
    htmlAnalysis,
  });

  const result = {
    mode: options.deep ? "deep_geo_audit" : "quick_geo_scan",
    targetUrl,
    origin,
    httpStatus: homeResp.status,
    ...summary,
    checks: {
      robotsTxtPresent: robots.present,
      aiCrawlersAllowed: robots.crawlers.filter((c) => c.allowed).length,
      aiCrawlersTotal: robots.crawlers.length,
      llmsTxtPresent: llms.present,
      llmsTxtSpecCompliant: llms.specCompliant,
      llmsFullPresent,
      sitemapXmlValid: sitemapOk,
      ssrWords: htmlAnalysis.structure.ssrWords,
      statTokens: htmlAnalysis.structure.statTokens,
      jsonLdCount: htmlAnalysis.jsonLd.count,
      jsonLdTypes: htmlAnalysis.jsonLd.types,
      canonicalPresent: Boolean(htmlAnalysis.canonical),
      ogImagePresent: htmlAnalysis.openGraph.ogImage,
    },
    crawlers: robots.crawlers,
    llms,
    htmlAnalysis: {
      title: htmlAnalysis.title,
      description: htmlAnalysis.description,
      canonical: htmlAnalysis.canonical,
      openGraph: htmlAnalysis.openGraph,
      hreflangCount: htmlAnalysis.hreflangCount,
      structure: htmlAnalysis.structure,
      jsonLd: htmlAnalysis.jsonLd,
    },
  };

  if (options.includeFixes !== false) {
    result.generatedFixes = generateGeoFixPack(targetUrl, htmlAnalysis);
  }

  return result;
}

export async function runDeepGeoAudit(rawUrl) {
  const report = await runQuickGeoScan(rawUrl, { deep: true, includeFixes: true });
  return {
    ...report,
    remediationChecklist: [
      { step: 1, action: "Deploy generated /llms.txt at site root", priority: report.checks.llmsTxtPresent ? "LOW" : "HIGH" },
      { step: 2, action: "Allow OAI-SearchBot, PerplexityBot, ClaudeBot in /robots.txt", priority: "HIGH" },
      { step: 3, action: "Embed SoftwareApplication + FAQPage JSON-LD in <head>", priority: report.checks.jsonLdCount > 0 ? "LOW" : "HIGH" },
      { step: 4, action: "Keep >=250 factual SSR words + comparison tables on landing route", priority: report.checks.ssrWords >= 250 ? "LOW" : "MEDIUM" },
    ],
  };
}

export function scanLocalGeoDirectory(rootDir) {
  const absRoot = path.resolve(rootDir || ".");
  const candidates = {
    robotsTxt: ["public/robots.txt", "robots.txt", "src/app/robots.ts", "app/robots.ts"],
    llmsTxt: ["public/llms.txt", "llms.txt", "src/app/llms.txt/route.ts", "app/llms.txt/route.ts"],
    sitemap: ["public/sitemap.xml", "sitemap.xml", "src/app/sitemap.ts", "app/sitemap.ts"],
  };

  const found = {};
  for (const [k, rels] of Object.entries(candidates)) {
    found[k] = rels.filter((r) => fs.existsSync(path.join(absRoot, r)));
  }

  let htmlCount = 0;
  let jsonLdFiles = 0;
  const walk = (dir, depth = 0) => {
    if (depth > 3) return;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === "node_modules" || ent.name === ".git" || ent.name === ".next") continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full, depth + 1);
      else if (/\.(html|tsx|jsx|js|mjs)$/i.test(ent.name)) {
        const content = fs.readFileSync(full, "utf8");
        if (ent.name.endsWith(".html")) htmlCount++;
        if (/application\/ld\+json/i.test(content)) jsonLdFiles++;
      }
    }
  };
  walk(absRoot);

  return {
    directory: absRoot,
    found,
    htmlFilesScanned: htmlCount,
    filesWithJsonLd: jsonLdFiles,
    readySignals: {
      hasRobots: found.robotsTxt.length > 0,
      hasLlmsTxt: found.llmsTxt.length > 0,
      hasSitemap: found.sitemap.length > 0,
      hasJsonLd: jsonLdFiles > 0,
    },
  };
}
