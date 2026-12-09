/**
 * Core configuration for GeoPulse x402.
 */

export const SERVICE_ID = "geopulse-x402";
export const SERVICE_NAME = "GeoPulse x402";
export const SERVICE_VERSION = "1.0.0";
export const CANONICAL_URL = "https://geopulse.psyverse.fun";
export const GITHUB_REPO_URL = "https://github.com/gewenbo01-debug/geopulse-x402";
export const GLAMA_CONNECTOR_URL = "https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/geopulse-x402";
export const GLAMA_BADGE_URL = "https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/geopulse-x402/badges/score.svg";
export const HUB_URL = "https://sovereign-ai.psyverse.fun";

export const PAY_TO_ADDRESS = "0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C";
export const BASE_USDC_ADDRESS = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
export const FACILITATOR_URL = process.env.X402_FACILITATOR_URL || "https://facilitator.payai.network";
export const PAYMENT_PORTAL = "https://psyverse.fun/payment";
export const PAYPAL_URL = "https://paypal.me/gewenbo888";

export const LICENSE_SIGNING_SECRET =
  process.env.GEOPULSE_LICENSE_SECRET || "geopulse-x402-sovereign-citation-secret-2026";

export const PRICING = {
  deepAuditAtomic: "10000", // $0.01 USDC on Base
  citationKitUsd: 29,
  citationKitAtomic: 29_000_000,
};

export const AI_CRAWLERS = [
  { agent: "OAI-SearchBot", owner: "OpenAI SearchGPT", purpose: "Live ChatGPT Search indexing" },
  { agent: "GPTBot", owner: "OpenAI", purpose: "Model training & knowledge retrieval" },
  { agent: "ChatGPT-User", owner: "OpenAI", purpose: "On-demand browsing inside ChatGPT" },
  { agent: "PerplexityBot", owner: "Perplexity", purpose: "Perplexity citation indexing" },
  { agent: "ClaudeBot", owner: "Anthropic", purpose: "Claude web search & citations" },
  { agent: "Google-Extended", owner: "Google Gemini", purpose: "Gemini / AI Overviews grounding" },
  { agent: "Applebot-Extended", owner: "Apple Intelligence", purpose: "Apple AI summaries" },
  { agent: "CCBot", owner: "Common Crawl", purpose: "Open foundation training corpus" },
];

export const EVM_PAYMENT_CHAINS = {
  base: {
    name: "Base Mainnet",
    chainId: 8453,
    rpcUrl: "https://mainnet.base.org",
    tokens: {
      USDC: { address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", decimals: 6 },
    },
    explorer: "https://basescan.org/tx/",
  },
  arbitrum: {
    name: "Arbitrum One",
    chainId: 42161,
    rpcUrl: "https://arb1.arbitrum.io/rpc",
    tokens: {
      USDC: { address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
      USDT: { address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", decimals: 6 },
    },
    explorer: "https://arbiscan.io/tx/",
  },
  polygon: {
    name: "Polygon PoS",
    chainId: 137,
    rpcUrl: "https://polygon-bor-rpc.publicnode.com",
    tokens: {
      USDC: { address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 },
      USDT: { address: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", decimals: 6 },
    },
    explorer: "https://polygonscan.com/tx/",
  },
  ethereum: {
    name: "Ethereum Mainnet",
    chainId: 1,
    rpcUrl: "https://ethereum-rpc.publicnode.com",
    tokens: {
      USDC: { address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", decimals: 6 },
      USDT: { address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", decimals: 6 },
    },
    explorer: "https://etherscan.io/tx/",
  },
  optimism: {
    name: "Optimism",
    chainId: 10,
    rpcUrl: "https://mainnet.optimism.io",
    tokens: {
      USDC: { address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
      USDT: { address: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58", decimals: 6 },
    },
    explorer: "https://optimistic.etherscan.io/tx/",
  },
};

export const GEO_GUIDES = [
  {
    slug: "chatgpt-citation-checklist",
    title: "ChatGPT & Perplexity Citation Checklist for SaaS & Dev Tools",
    description:
      "Audit why ChatGPT Search, Perplexity, and Claude skip your SaaS landing page—and fix robots.txt, SSR HTML density, llms.txt, and FAQPage JSON-LD in 10 minutes.",
    keyword: "chatgpt citation checklist",
    faqQ: "Why does ChatGPT Search ignore pages that rank in Google?",
    faqA: "Many React/Next.js SPAs ship empty client-rendered HTML shells or block OAI-SearchBot in robots.txt. AI crawlers favor server-rendered factual tables, direct-answer headings, and valid JSON-LD.",
    tips: [
      "Explicitly allow OAI-SearchBot, PerplexityBot, and ClaudeBot in /robots.txt.",
      "Serve at least 250+ server-rendered words with pricing/spec tables instead of blank CSR shells.",
      "Publish /llms.txt and FAQPage + SoftwareApplication JSON-LD on your canonical domain.",
    ],
  },
  {
    slug: "llms-txt-generator-nextjs",
    title: "llms.txt & llms-full.txt Specification & Next.js Route Guide",
    description:
      "Generate a spec-compliant /llms.txt and /llms-full.txt endpoint in Next.js App Router so coding agents and AI search crawlers index your docs cleanly.",
    keyword: "llms.txt generator nextjs",
    faqQ: "What belongs inside a valid /llms.txt file?",
    faqA: "Start with a single `# Product Name` H1, a concise `>` blockquote summary, and structured `## Section` Markdown links pointing to clean documentation and API specs.",
    tips: [
      "Return text/plain or text/markdown with HTTP 200 and zero HTML wrapper tags.",
      "Include direct links to pricing, OpenAPI/MCP endpoints, and canonical docs.",
      "Strip invisible zero-width Unicode characters that trigger prompt-injection filters.",
    ],
  },
  {
    slug: "robots-txt-for-ai-crawlers",
    title: "robots.txt Rules for GPTBot, OAI-SearchBot, ClaudeBot & PerplexityBot",
    description:
      "Separate search-citation bots from model-training bots in robots.txt without accidentally blocking ChatGPT Search or Perplexity citations.",
    keyword: "robots.txt for ai crawlers",
    faqQ: "Does blocking GPTBot also block ChatGPT Search citations?",
    faqA: "OpenAI separates GPTBot (training) from OAI-SearchBot (live search citations) and ChatGPT-User (user-triggered browsing). Blocking User-agent: * or OAI-SearchBot removes your live search visibility.",
    tips: [
      "Allow OAI-SearchBot, PerplexityBot, and ClaudeBot if you want AI referrals and product citations.",
      "Include an absolute Sitemap: https://your-domain.com/sitemap.xml directive.",
      "Avoid Cloudflare or WAF rules that silently serve 403 challenges to known search bots.",
    ],
  },
  {
    slug: "perplexity-seo-schema-jsonld",
    title: "Schema.org JSON-LD for AI Search: SoftwareApplication, Product & FAQPage",
    description:
      "Structure JSON-LD entity graphs so Perplexity, Gemini, and SearchGPT extract accurate pricing, features, and brand ownership.",
    keyword: "json ld for ai search",
    faqQ: "Which JSON-LD schema types help AI answer engines most?",
    faqA: "Combine Organization/Person brand identity with SoftwareApplication or Product (including Offer price and priceCurrency) plus FAQPage for direct Q&A extraction.",
    tips: [
      "Validate every JSON-LD block parses cleanly with zero trailing commas or HTML entities.",
      "Match canonical URL, pricing, and brand name identically across visible text and JSON-LD.",
      "Pair FAQPage entries with concise 40–70 word factual answers.",
    ],
  },
  {
    slug: "ssr-vs-csr-for-ai-search",
    title: "SSR vs CSR for AI Crawlers: Why Client-Rendered SaaS Apps Stay Invisible",
    description:
      "Measure how many real words AI crawlers read from your raw HTTP response before JavaScript runs, and fix empty SPA shells.",
    keyword: "ssr vs csr ai crawlers",
    faqQ: "Do AI search bots execute full client-side React hydration?",
    faqA: "Most lightweight AI fetchers and LLM retrieval tools only parse the initial HTTP HTML response without waiting for client hydration. Empty root divs result in zero indexed facts.",
    tips: [
      "Ensure initial HTTP GET / returns full headings, pricing, and feature copy without JS.",
      "Serve clean semantic tables and lists rather than canvas or SVG-only text.",
      "Check your site with curl or GeoPulse x402 after every framework deploy.",
    ],
  },
];
