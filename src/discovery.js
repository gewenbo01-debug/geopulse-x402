/**
 * Machine-readable discovery documents for GeoPulse x402.
 */

import { GEO_GUIDES, PAY_TO_ADDRESS, PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";

export function buildX402Discovery(baseUrl) {
  return {
    version: 2,
    service: SERVICE_ID,
    name: SERVICE_NAME,
    network: "eip155:8453",
    payTo: PAY_TO_ADDRESS,
    resources: [`${baseUrl}/api/geo-audit`],
    endpoints: [
      {
        path: "/api/geo-audit",
        method: "GET",
        priceUsd: "0.01",
        amountAtomic: PRICING.deepAuditAtomic,
        description: "Deep GEO & AI citation audit (8 AI crawlers, llms.txt spec, JSON-LD entity graph, SSR word density, and tailored fix files).",
      },
    ],
    freeEndpoints: ["/api/health", "/api/scan", "/api/kit-manifest", "/mcp"],
  };
}

export function buildOpenApiSpec(baseUrl) {
  return {
    openapi: "3.1.0",
    info: {
      title: SERVICE_NAME,
      version: SERVICE_VERSION,
      description:
        "Live SSRF-safe GEO (Generative Engine Optimization) & AI search citation readiness auditor for ChatGPT Search, Perplexity, Claude, and Gemini.",
      "x-guidance":
        "Use FREE GET /api/scan?url=... first for instant GEO grading and auto-generated llms.txt/robots.txt/JSON-LD fixes. Use PAID GET /api/geo-audit?url=... ($0.01 Base USDC via x402) for deep remediation checklists.",
      contact: {
        name: "GeWenbo (gewenbo.eth)",
        url: "https://psyverse.fun/payment",
      },
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: { operationId: "healthCheck", summary: "Service health", security: [], responses: { 200: { description: "OK" } } },
      },
      "/api/scan": {
        get: {
          operationId: "scanGeoReadiness",
          summary: "Free live GEO & AI search citation readiness scan",
          security: [],
          parameters: [{ name: "url", in: "query", required: true, schema: { type: "string" } }],
          responses: { 200: { description: "GEO audit report + generated fixes" } },
        },
      },
      "/api/geo-audit": {
        get: {
          operationId: "deepGeoAudit",
          summary: "Deep GEO & AI citation readiness audit ($0.01 Base USDC via x402)",
          "x-payment-info": {
            protocols: [{ x402: { network: "eip155:8453", asset: "USDC" } }],
            price: { mode: "fixed", amount: "0.01", currency: "USD" },
          },
          parameters: [{ name: "url", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            200: { description: "Deep GEO report" },
            402: { description: "x402 Payment Required" },
          },
        },
      },
      "/api/verify-tx": {
        post: {
          operationId: "verifyKitOrder",
          summary: "Verify 5-chain USDC/USDT txHash ($29+) and issue ZIP download token",
          security: [],
          responses: { 200: { description: "Kit token issued" } },
        },
      },
    },
  };
}

export function buildMcpDiscovery(baseUrl) {
  return {
    mcpVersion: "2024-11-05",
    name: SERVICE_NAME,
    serverId: SERVICE_ID,
    version: SERVICE_VERSION,
    transport: "streamable-http",
    endpoint: `${baseUrl}/mcp`,
    openapi: `${baseUrl}/openapi.json`,
    x402: `${baseUrl}/.well-known/x402.json`,
    tools: ["scan_geo_readiness", "analyze_html_geo", "deep_geo_audit"],
  };
}

export function buildLlmsTxt(baseUrl) {
  return [
    `# ${SERVICE_NAME}`,
    "",
    "> Live SSRF-safe GEO (Generative Engine Optimization) & AI Search Citation Readiness Auditor for ChatGPT Search, Perplexity, Claude, and Gemini.",
    "",
    "## Free Endpoints",
    `- Web Scanner UI: ${baseUrl}/`,
    `- Shareable GEO Report: ${baseUrl}/report?url=https://sovereign-ai.psyverse.fun`,
    `- Embeddable GEO Score Badge (SVG): ${baseUrl}/badge.svg?url=https://sovereign-ai.psyverse.fun`,
    `- Live GEO Scan API: ${baseUrl}/api/scan?url=https://sovereign-ai.psyverse.fun`,
    `- Remote MCP (Streamable HTTP): ${baseUrl}/mcp`,
    `- MCP Discovery: ${baseUrl}/.well-known/mcp.json`,
    `- OpenAPI Spec: ${baseUrl}/openapi.json`,
    "",
    "## Paid Endpoints (x402 Base USDC)",
    `- Deep GEO & Citation Audit ($0.01 USDC): ${baseUrl}/api/geo-audit?url=https://sovereign-ai.psyverse.fun`,
    "",
    "## Production AI Citation & GEO Kit ($29 USDC/USDT on 5 chains or PayPal)",
    `- Bundle Manifest: ${baseUrl}/api/kit-manifest`,
    `- On-Chain Verify: POST ${baseUrl}/api/verify-tx`,
    `- Sovereign Payment Portal: https://psyverse.fun/payment`,
  ].join("\n");
}

export function buildSitemapXml(baseUrl) {
  const urls = [baseUrl, ...GEO_GUIDES.map((p) => `${baseUrl}/guides/${p.slug}`)];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq></url>`),
    "</urlset>",
  ].join("\n");
}

export function buildRobotsTxt(baseUrl) {
  return [
    "User-agent: *",
    "Allow: /",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "User-agent: PerplexityBot",
    "Allow: /",
    "User-agent: ClaudeBot",
    "Allow: /",
    "User-agent: GPTBot",
    "Allow: /",
    `Sitemap: ${baseUrl}/sitemap.xml`,
    "",
  ].join("\n");
}
