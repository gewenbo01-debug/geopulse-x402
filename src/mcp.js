/**
 * Streamable HTTP & stdio MCP Server for GeoPulse x402.
 */

import { PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";
import { analyzeGeoHtml, generateGeoFixPack, runDeepGeoAudit, runQuickGeoScan } from "./scanner.js";
import { assertSafePublicUrl } from "./ssrf.js";
import { buildPaymentRequiredBody, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

const TOOL_LIST = [
  {
    name: "scan_geo_readiness",
    description:
      "Run a free live SSRF-safe GEO & AI citation readiness scan on any public HTTPS URL: checks 8 AI crawlers in robots.txt (OAI-SearchBot, PerplexityBot, ClaudeBot, GPTBot), /llms.txt spec, JSON-LD entities, SSR word count, and generates tailored fix files.",
    annotations: {
      title: "Live GEO & AI Search Readiness Scanner",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Public HTTPS site URL to audit" },
      },
      required: ["url"],
    },
  },
  {
    name: "analyze_html_geo",
    description:
      "Analyze raw HTML offline for SSR word density, JSON-LD Schema.org entities, canonical/OpenGraph tags, and synthesize tailored llms.txt + robots.txt + JSON-LD fixes.",
    annotations: {
      title: "Offline HTML GEO & Schema Analyzer",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      properties: {
        html: { type: "string", description: "Raw HTML string to inspect" },
        url: { type: "string", description: "Canonical origin URL (optional)" },
      },
      required: ["html"],
    },
  },
  {
    name: "deep_geo_audit",
    description:
      "Deep GEO & AI citation audit ($0.01 Base USDC via x402): full crawler, llms.txt, JSON-LD, SSR density analysis plus prioritized remediation checklist and copy-paste fix pack.",
    annotations: {
      title: "Deep GEO Citation Audit (x402)",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Public HTTPS site URL to deep-audit" },
      },
      required: ["url"],
    },
  },
];

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function jsonRpcError(id, code, message, data = undefined) {
  const error = { code, message };
  if (data !== undefined) error.data = data;
  return { jsonrpc: "2.0", id: id ?? null, error };
}

export async function handleMcpRequest({ body, headers = {}, baseUrl }) {
  if (!body || typeof body !== "object") {
    return { status: 400, body: jsonRpcError(null, -32600, "Invalid JSON-RPC request") };
  }

  const { id, method, params = {} } = body;

  if (method === "initialize") {
    return {
      status: 200,
      body: jsonRpcResult(id, {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: SERVICE_ID, title: SERVICE_NAME, version: SERVICE_VERSION },
      }),
    };
  }

  if (method === "notifications/initialized" || method === "ping") {
    return { status: 200, body: jsonRpcResult(id, {}) };
  }

  if (method === "tools/list") {
    return { status: 200, body: jsonRpcResult(id, { tools: TOOL_LIST }) };
  }

  if (method === "tools/call") {
    const toolName = params.name;
    const args = params.arguments || {};

    if (toolName === "scan_geo_readiness") {
      try {
        const report = await runQuickGeoScan(args.url);
        return {
          status: 200,
          body: jsonRpcResult(id, {
            content: [{ type: "text", text: JSON.stringify(report, null, 2) }],
            structuredContent: report,
          }),
        };
      } catch (err) {
        return {
          status: 200,
          body: jsonRpcResult(id, {
            isError: true,
            content: [{ type: "text", text: err.message }],
          }),
        };
      }
    }

    if (toolName === "analyze_html_geo") {
      if (!args.html || typeof args.html !== "string") {
        return {
          status: 200,
          body: jsonRpcResult(id, {
            isError: true,
            content: [{ type: "text", text: "Missing required argument: html" }],
          }),
        };
      }
      const target = args.url || "https://example.com/";
      const analysis = analyzeGeoHtml(args.html, target);
      const generatedFixes = generateGeoFixPack(target, analysis);
      const out = { analysis, generatedFixes };
      return {
        status: 200,
        body: jsonRpcResult(id, {
          content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
          structuredContent: out,
        }),
      };
    }

    if (toolName === "deep_geo_audit") {
      const resourceUrl = `${baseUrl}/api/geo-audit`;
      const paymentPayload = extractPaymentHeader(headers, params._meta);
      if (!paymentPayload) {
        const reqBody = buildPaymentRequiredBody({
          amountAtomic: PRICING.deepAuditAtomic,
          resourceUrl,
          description: "Deep GEO & AI citation readiness audit via x402 Base USDC",
        });
        return {
          status: 402,
          body: jsonRpcError(id, 402, "x402 Payment Required ($0.01 USDC on Base)", reqBody),
        };
      }

      const settled = await verifyAndSettleX402({
        paymentPayload,
        amountAtomic: PRICING.deepAuditAtomic,
        resourceUrl,
        description: "Deep GEO & AI citation readiness audit via x402 Base USDC",
        preVerifyFn: async () => {
          if (!args.url) throw new Error("Missing required argument: url");
          await assertSafePublicUrl(args.url);
        },
      });
      if (!settled.ok) {
        return {
          status: settled.status,
          body: jsonRpcError(id, settled.status, settled.error, settled.paymentRequiredBody || settled),
        };
      }

      const report = await runDeepGeoAudit(args.url);
      return {
        status: 200,
        body: jsonRpcResult(id, {
          content: [{ type: "text", text: JSON.stringify({ ...report, settlement: settled }, null, 2) }],
          structuredContent: { ...report, settlement: settled },
        }),
      };
    }

    return { status: 404, body: jsonRpcError(id, -32601, `Unknown tool: ${toolName}`) };
  }

  return { status: 404, body: jsonRpcError(id, -32601, `Method not found: ${method}`) };
}
