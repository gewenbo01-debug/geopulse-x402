/**
 * Production GEO & AI Citation Readiness Kit ($29 ZIP) — 7 copy-paste templates & CI gates.
 */

export function buildCitationKitFiles() {
  return [
    {
      name: "README.md",
      content: `# GeoPulse Production AI Citation & GEO Kit v1.0

Drop-in Next.js App Router, Markdown negotiation, Schema.org JSON-LD, and CI regression gate files to maximize citations in ChatGPT Search, Perplexity, Claude, and Gemini.

## Included Files
1. \`01-nextjs-llms-txt-route.ts\` — Next.js App Router \`/llms.txt\` + \`/llms-full.txt\` generator
2. \`02-ai-crawler-robots-route.ts\` — \`app/robots.ts\` explicitly permitting OAI-SearchBot, PerplexityBot, ClaudeBot & GPTBot
3. \`03-jsonld-entity-graph.ts\` — Reusable SoftwareApplication + Product + FAQPage JSON-LD builder
4. \`04-ai-markdown-negotiation-middleware.ts\` — Serves clean \`text/markdown\` to AI agents requesting Markdown
5. \`05-citation-block-template.md\` — High-citation factual comparison & FAQ content blueprint
6. \`06-ci-geo-gate.mjs\` — Zero-dependency CI check blocking deploys when llms.txt/robots/JSON-LD regress
`,
    },
    {
      name: "01-nextjs-llms-txt-route.ts",
      content: `// Place at src/app/llms.txt/route.ts (Next.js App Router)
export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export function GET() {
  const body = [
    "# Your Product Name",
    "",
    "> One-sentence factual summary with pricing, target user, and primary capability.",
    "",
    "## Core Pages",
    \`- [Homepage](\${SITE_URL}/)\`,
    \`- [Pricing & Plans](\${SITE_URL}/pricing)\`,
    \`- [Documentation](\${SITE_URL}/docs)\`,
    \`- [API Reference](\${SITE_URL}/openapi.json)\`,
    "",
    "## Quick Facts",
    "- Deployment: Web + API",
    "- Support: support@example.com",
  ].join("\\n");

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
`,
    },
    {
      name: "02-ai-crawler-robots-route.ts",
      content: `// Place at src/app/robots.ts (Next.js App Router)
import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/private/", "/admin/"] },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
    ],
    sitemap: \`\${SITE_URL}/sitemap.xml\`,
  };
}
`,
    },
    {
      name: "03-jsonld-entity-graph.ts",
      content: `// Reusable Schema.org JSON-LD entity graph builder (zero dependencies)
export interface GeoEntityConfig {
  name: string;
  description: string;
  url: string;
  priceUsd: string;
  orgName: string;
  faqs: Array<{ question: string; answer: string }>;
}

export function buildGeoEntityGraph(cfg: GeoEntityConfig): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: cfg.orgName,
        url: cfg.url,
      },
      {
        "@type": "SoftwareApplication",
        name: cfg.name,
        description: cfg.description,
        url: cfg.url,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          price: cfg.priceUsd,
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: cfg.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  });
}
`,
    },
    {
      name: "04-ai-markdown-negotiation-middleware.ts",
      content: `// Next.js middleware snippet: route AI agents asking for text/markdown cleanly to /llms.txt
import { NextResponse, type NextRequest } from "next/server";

const AI_AGENT_UA = /(OAI-SearchBot|PerplexityBot|ClaudeBot|ChatGPT-User|GPTBot)/i;

export function aiMarkdownMiddleware(request: NextRequest) {
  const accept = request.headers.get("accept") || "";
  const ua = request.headers.get("user-agent") || "";
  const isRoot = request.nextUrl.pathname === "/";

  if (isRoot && accept.includes("text/markdown")) {
    const url = request.nextUrl.clone();
    url.pathname = "/llms.txt";
    return NextResponse.rewrite(url);
  }

  const res = NextResponse.next();
  if (AI_AGENT_UA.test(ua)) {
    res.headers.set("X-AI-Discovery", "/llms.txt");
  }
  return res;
}
`,
    },
    {
      name: "05-citation-block-template.md",
      content: `# High-Citation Content Blueprint (GEO)

AI answer engines extract **structured claims + comparison tables + concise FAQs** far more reliably than marketing slogans.

## 1. Opening Factual Summary (45-65 words)
State: [Product] helps [specific user] solve [quantified problem] in [time/steps], starting at [$price].

## 2. Benchmark / Comparison Table
| Metric | Before Fix | With Kit |
| --- | --- | --- |
| AI Crawlers Allowed | Blocked / Unknown | 8/8 Explicit Allow |
| SSR Factual Words | < 60 (SPA Shell) | 350+ Structured Words |
| Schema.org Entities | 0 | Organization + SoftwareApplication + FAQPage |

## 3. Direct-Answer H2 Headings
Phrase H2s as exact buyer questions ("How much does X cost vs Y?") followed immediately by a 2-sentence answer.
`,
    },
    {
      name: "06-ci-geo-gate.mjs",
      content: `#!/usr/bin/env node
// Run in CI after deploy: node 06-ci-geo-gate.mjs https://your-domain.com
const baseUrl = (process.argv[2] || "").replace(/\\/+$/, "");
if (!baseUrl) {
  console.error("Usage: node 06-ci-geo-gate.mjs https://your-domain.com");
  process.exit(1);
}

const checks = [
  ["/", (t) => t.includes("application/ld+json") && t.length > 1500, "Missing JSON-LD or thin SSR HTML"],
  ["/robots.txt", (t) => !/User-agent:\\s*OAI-SearchBot[\\s\\S]{0,60}Disallow:\\s*\\//i.test(t), "OAI-SearchBot blocked"],
  ["/llms.txt", (t) => /^#\\s+/m.test(t) && !/<!doctype html/i.test(t), "Missing or invalid /llms.txt"],
  ["/sitemap.xml", (t) => /<urlset/i.test(t), "Invalid /sitemap.xml"],
];

let failed = 0;
for (const [path, pred, msg] of checks) {
  const res = await fetch(\`\${baseUrl}\${path}\`);
  const text = await res.text();
  if (!res.ok || !pred(text)) {
    console.error(\`FAIL \${path} (HTTP \${res.status}): \${msg}\`);
    failed++;
  } else {
    console.log(\`PASS \${path}\`);
  }
}
process.exit(failed > 0 ? 1 : 0);
`,
    },
  ];
}
