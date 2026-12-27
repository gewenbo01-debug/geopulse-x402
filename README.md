# GeoPulse x402 — AI Search & GEO Citation Readiness Auditor

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gewenbo01-debug-geopulse-x402-6d25041a/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gewenbo01-debug-geopulse-x402-6d25041a)

Live SSRF-safe **Generative Engine Optimization (GEO)** scanner, `/llms.txt` & `robots.txt` generator, Remote + `stdio` MCP server, and x402 Base USDC API.

## Links
- **Live Web Scanner:** [geopulse.psyverse.fun](https://geopulse.psyverse.fun)
- **Remote MCP Endpoint:** `https://geopulse.psyverse.fun/mcp`
- **All-Kit Bundle ($59):** [sovereign-ai.psyverse.fun](https://sovereign-ai.psyverse.fun)
- **GitHub:** [github.com/gewenbo01-debug/geopulse-x402](https://github.com/gewenbo01-debug/geopulse-x402)
- **Glama Connector:** [glama.ai/mcp/connectors/io.github.gewenbo01-debug/geopulse-x402](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/geopulse-x402)

## Quick CLI & Local MCP (`stdio`)
```bash
npx -y github:gewenbo01-debug/geopulse-x402 --scan https://sovereign-ai.psyverse.fun
npx -y github:gewenbo01-debug/geopulse-x402 --scan-dir .
npx -y github:gewenbo01-debug/geopulse-x402 --stdio
```

## Endpoints
- `GET /api/scan?url=...` — Free live GEO scan (8 AI crawlers, `/llms.txt`, JSON-LD, SSR words + generated fixes)
- `POST /api/analyze-html` — Free offline HTML GEO & Schema.org analyzer
- `GET /report?url=...` — Shareable audit report page
- `GET /badge.svg?url=...` — Embeddable README GEO score badge
- `GET /api/geo-audit?url=...` — Deep GEO audit (`$0.01` USDC on Base via x402)
- `POST /mcp` — Streamable HTTP MCP (`scan_geo_readiness`, `analyze_html_geo`, `deep_geo_audit`)
- `POST /api/verify-tx` — 5-chain USDC/USDT verification unlocking `$29` `geopulse-citation-kit-v1.0.zip`

## About
Part of the [Psyverse](https://psyverse.fun) portfolio by [gewenbo.eth](https://psyverse.fun/payment).
