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
    honestTradeoff:
      "Choose manual in-house engineering scripts if your DevOps team already maintains custom Next.js edge middleware and automated Lighthouse CI checks. Pick GeoPulse Citation Kit if you want drop-in /llms.txt, crawler robots.txt, and JSON-LD templates shipped in under 15 minutes.",
    benchmarkRows: [
      { metric: "Live Search Bot Access", target: "Allow OAI-SearchBot & PerplexityBot", risk: "Wildcard Disallow / 403 WAF", impact: "0% live citations" },
      { metric: "Initial SSR Word Density", target: "250+ factual SSR words", risk: "Empty <div id='root'> SPA", impact: "Skipped by light fetchers" },
      { metric: "Structured Answer Schema", target: "SoftwareApplication + 5+ FAQPage items", risk: "No JSON-LD or broken syntax", impact: "Weak entity attribution" },
      { metric: "Machine Documentation", target: "/llms.txt + /llms-full.txt (200 OK)", risk: "404 or HTML login wall", impact: "Agents guess pricing wrongly" },
    ],
    tips: [
      "Explicitly allow OAI-SearchBot, PerplexityBot, and ClaudeBot in /robots.txt (blocking OAI-SearchBot cuts live referrals by 100%).",
      "Serve at least 250+ server-rendered words with pricing/spec tables instead of blank CSR shells.",
      "Publish /llms.txt and FAQPage (5+ Q&As) + SoftwareApplication JSON-LD on your canonical domain.",
      "Verify raw HTML via curl without executing JavaScript so light LLM fetchers extract real numbers ($19/mo, 99.9% SLA).",
    ],
    faqs: [
      {
        q: "Why does ChatGPT Search ignore pages that rank in Google?",
        a: "Many React/Next.js SPAs ship empty client-rendered HTML shells or block OAI-SearchBot in robots.txt. AI crawlers favor server-rendered factual tables, direct-answer headings, and valid JSON-LD.",
      },
      {
        q: "How many server-rendered words should a SaaS landing page return?",
        a: "Aim for at least 250 to 600 factual SSR words covering product capabilities, exact pricing tiers, and comparison tables before client hydration runs.",
      },
      {
        q: "Does blocking GPTBot also remove my site from ChatGPT Search?",
        a: "No, OpenAI uses GPTBot for model training and OAI-SearchBot for live search citations, though overly broad Disallow rules or Cloudflare bot challenges block both.",
      },
      {
        q: "What makes Perplexity cite one SaaS tool over an incumbent?",
        a: "Perplexity prioritizes pages with clean HTML comparison tables, balanced trade-off explanations, and explicit numeric benchmarks.",
      },
      {
        q: "How often should teams re-audit AI search readiness?",
        a: "Run an automated GEO check on every marketing deploy or WAF rule change because a single misconfigured header or SPA route rewrite can silently zero out crawler access.",
      },
    ],
  },
  {
    slug: "llms-txt-generator-nextjs",
    title: "llms.txt & llms-full.txt Specification & Next.js Route Guide",
    description:
      "Generate a spec-compliant /llms.txt and /llms-full.txt endpoint in Next.js App Router so coding agents and AI search crawlers index your docs cleanly.",
    keyword: "llms.txt generator nextjs",
    honestTradeoff:
      "Choose a hand-maintained static public/llms.txt file if your documentation changes less than once a quarter across 5 or fewer pages. Pick a dynamic Next.js route handler or GeoPulse generator if you ship frequent API updates, pricing changes, or multi-product catalogs.",
    benchmarkRows: [
      { metric: "Content-Type Header", target: "text/plain or text/markdown; charset=utf-8", risk: "Serving text/html 200 wrapper", impact: "Parser extracts nav noise" },
      { metric: "File Structure", target: "1 H1 + > summary + ## Markdown links", risk: "Unstructured raw text dump", impact: "Low agent retrieval precision" },
      { metric: "Payload Size Cap", target: "llms.txt < 8 KB; llms-full.txt < 120 KB", risk: "2 MB raw HTML concatenation", impact: "Exceeds agent context budget" },
      { metric: "Unicode Hygiene", target: "0 invisible zero-width characters", risk: "Copied smart-quotes / ZWSP", impact: "Triggers prompt-injection guards" },
    ],
    tips: [
      "Return text/plain or text/markdown with HTTP 200 and zero HTML wrapper tags (keep /llms.txt under 8 KB).",
      "Include direct links to pricing ($0/$29 tiers), OpenAPI/MCP endpoints, and canonical docs.",
      "Strip invisible zero-width Unicode characters (U+200B/U+FEFF) that trigger prompt-injection filters in coding agents.",
      "Expose /llms-full.txt for deep technical docs while keeping /llms.txt as a fast 50-line navigation index.",
    ],
    faqs: [
      {
        q: "What belongs inside a valid /llms.txt file?",
        a: "Start with a single `# Product Name` H1, a concise `>` blockquote summary, and structured `## Section` Markdown links pointing to clean documentation and API specs.",
      },
      {
        q: "Where should /llms.txt live in Next.js App Router?",
        a: "Place a route handler at `src/app/llms.txt/route.ts` or drop a static `public/llms.txt` file, ensuring middleware does not rewrite it to an HTML 404 or login redirect.",
      },
      {
        q: "What is the difference between /llms.txt and /llms-full.txt?",
        a: "/llms.txt acts as a compact curated index of top URLs, whereas /llms-full.txt concatenates the actual Markdown documentation so an agent can ingest the full spec in one HTTP GET.",
      },
      {
        q: "Do AI coding agents like Cursor and Claude Code read /llms.txt?",
        a: "Yes. Modern developer agents, MCP discovery crawlers, and doc-indexing pipelines look for /llms.txt before crawling dozens of heavy React pages.",
      },
      {
        q: "Should /llms.txt duplicate /sitemap.xml?",
        a: "No. Sitemaps list every URL for search engines, while /llms.txt curates only high-signal canonical docs, pricing, and API contracts with human descriptions.",
      },
    ],
  },
  {
    slug: "robots-txt-for-ai-crawlers",
    title: "robots.txt Rules for GPTBot, OAI-SearchBot, ClaudeBot & PerplexityBot",
    description:
      "Separate search-citation bots from model-training bots in robots.txt without accidentally blocking ChatGPT Search or Perplexity citations.",
    keyword: "robots.txt for ai crawlers",
    honestTradeoff:
      "Choose strict Allow-only enterprise WAF rules if you publish licensed paywalled datasets where zero AI snippet retrieval is allowed. Pick granular per-agent robots.txt separation if you want ChatGPT Search and Perplexity referrals while opting out of bulk foundation-model training.",
    benchmarkRows: [
      { metric: "OAI-SearchBot", target: "Allow: / (live ChatGPT Search)", risk: "Disallowed with GPTBot", impact: "Invisible in SearchGPT answers" },
      { metric: "PerplexityBot", target: "Allow: / (citation retrieval)", risk: "Blocked by generic bot WAF", impact: "Zero Perplexity source links" },
      { metric: "GPTBot & CCBot", target: "Optional Disallow: / (training)", risk: "Confused with search crawlers", impact: "Training opt-out without search loss" },
      { metric: "Sitemap Directive", target: "Absolute https:// Sitemap URL", risk: "Relative path or omitted", impact: "Slower deep-route discovery" },
    ],
    tips: [
      "Allow OAI-SearchBot, PerplexityBot, and ClaudeBot if you want AI referrals and product citations across 8 major crawlers.",
      "Include an absolute `Sitemap: https://your-domain.com/sitemap.xml` directive at the bottom of /robots.txt.",
      "Avoid Cloudflare or WAF rules that silently serve HTTP 403 challenges to known search bots even when robots.txt says Allow.",
      "Separate `User-agent: GPTBot` (training) from `User-agent: OAI-SearchBot` (search citations) explicitly.",
    ],
    faqs: [
      {
        q: "Does blocking GPTBot also block ChatGPT Search citations?",
        a: "OpenAI separates GPTBot (training) from OAI-SearchBot (live search citations) and ChatGPT-User (user-triggered browsing). Blocking User-agent: * or OAI-SearchBot removes your live search visibility.",
      },
      {
        q: "Why do Cloudflare sites still fail AI crawler checks despite an open robots.txt?",
        a: "Default Cloudflare Bot Fight Mode or Super Bot Fight Mode often intercepts automated user-agents with HTTP 403 JS challenges before the origin HTML is even served.",
      },
      {
        q: "How many AI crawler user-agents should a modern robots.txt cover?",
        a: "At minimum configure rules for 8 core agents: OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended, and CCBot.",
      },
      {
        q: "Can robots.txt allow public pricing/docs while blocking /admin and /api/internal?",
        a: "Yes. Place `Allow: /` alongside targeted `Disallow: /admin/` and `Disallow: /private/` rules for each allowed search bot.",
      },
      {
        q: "How fast do AI search crawlers pick up robots.txt changes?",
        a: "Most search-focused crawlers cache robots.txt for 1 to 24 hours; testing with explicit User-Agent curl headers confirms origin availability immediately.",
      },
    ],
  },
  {
    slug: "perplexity-seo-schema-jsonld",
    title: "Schema.org JSON-LD for AI Search: SoftwareApplication, Product & FAQPage",
    description:
      "Structure JSON-LD entity graphs so Perplexity, Gemini, and SearchGPT extract accurate pricing, features, and brand ownership.",
    keyword: "json ld for ai search",
    honestTradeoff:
      "Choose simple OpenGraph meta tags only if you run a personal single-page portfolio with no pricing tiers or FAQ objections. Pick SoftwareApplication + FAQPage JSON-LD if you sell SaaS plans, developer tools, or APIs where LLMs must quote accurate prices.",
    benchmarkRows: [
      { metric: "SoftwareApplication", target: "name, applicationCategory, Offer price", risk: "Missing priceCurrency or broken JSON", impact: "AI quotes outdated pricing" },
      { metric: "FAQPage Graph", target: "5+ concise 40–70 word Q&A pairs", risk: "0–1 vague marketing questions", impact: "Missed direct answer snippets" },
      { metric: "Entity Consistency", target: "Identical brand across <title>, <h1>, JSON-LD", risk: "3 different product names", impact: "Entity fragmentation" },
      { metric: "Brand Provenance", target: "Organization / Person author + url", risk: "Anonymous schema block", impact: "Lower E-E-A-T citation trust" },
    ],
    tips: [
      "Validate every JSON-LD block parses cleanly with zero trailing commas or escaped HTML entities (aim for 100% parse validity).",
      "Match canonical URL, pricing ($0 / $19 / $29), and brand name identically across visible text, <title>, <h1>, and JSON-LD.",
      "Pair FAQPage entries with 5+ concise 40–70 word factual answers targeting real buyer questions.",
      "Include an explicit `offers` object with `price` and `priceCurrency: 'USD'` inside SoftwareApplication or Product schema.",
    ],
    faqs: [
      {
        q: "Which JSON-LD schema types help AI answer engines most?",
        a: "Combine Organization/Person brand identity with SoftwareApplication or Product (including Offer price and priceCurrency) plus FAQPage for direct Q&A extraction.",
      },
      {
        q: "How many FAQPage items should a comparison or product page include?",
        a: "Include at least 5 natural-language buyer questions with direct, self-contained 40–70 word answers grounded in verifiable numbers.",
      },
      {
        q: "What causes Schema.org entity mismatch penalties?",
        a: "Using one brand name in <title>, a different slogan in <h1>, and an old repo slug in JSON-LD `name` splits entity confidence across knowledge graphs.",
      },
      {
        q: "Can a single page include both SoftwareApplication and FAQPage JSON-LD?",
        a: "Yes. Either emit two separate `<script type='application/ld+json'>` tags or nest both inside a single `@graph` array.",
      },
      {
        q: "Do LLMs actually read JSON-LD when grounding live web searches?",
        a: "Yes. Retrieval pipelines extract structured metadata blocks alongside visible HTML tables because JSON-LD eliminates ambiguity around pricing, currency, and ownership.",
      },
    ],
  },
  {
    slug: "ssr-vs-csr-for-ai-search",
    title: "SSR vs CSR for AI Crawlers: Why Client-Rendered SaaS Apps Stay Invisible",
    description:
      "Measure how many real words AI crawlers read from your raw HTTP response before JavaScript runs, and fix empty SPA shells.",
    keyword: "ssr vs csr ai crawlers",
    honestTradeoff:
      "Choose CSR SPA rendering if you are building authenticated dashboards, internal analytics, and private workspaces where search indexing is undesirable. Pick SSR or static pre-rendering if you publish public landing, pricing, comparison, or documentation pages.",
    benchmarkRows: [
      { metric: "Raw curl HTML Words", target: "250+ visible words without JS", risk: "< 30 words (`Loading...`)", impact: "Zero indexed product facts" },
      { metric: "Semantic Structure", target: "Native <table>, <ul>, <h1>–<h3>", risk: "Canvas / SVG-only text", impact: "Unreadable by text extractors" },
      { metric: "HTTP Status & Redirects", target: "Direct 200 OK on canonical URL", risk: "Client-side JS redirect chains", impact: "Crawlers drop the URL" },
      { metric: "Interactive pSEO Parity", target: "SSR default data + client JS calc", risk: "Static text swap only", impact: "Low engagement & bounce" },
    ],
    tips: [
      "Ensure initial HTTP GET / returns full headings, pricing ($19/$29), and feature copy (250+ words) without executing JS.",
      "Serve clean semantic HTML `<table>` and `<ul>` lists rather than canvas, image-only screenshots, or SVG-only text.",
      "Check your site with `curl -sL` or GeoPulse x402 after every framework deploy to verify 100% SSR visibility.",
      "Hydrate interactive calculators on top of server-rendered default benchmark tables so both humans and bots get full value.",
    ],
    faqs: [
      {
        q: "Do AI search bots execute full client-side React hydration?",
        a: "Most lightweight AI fetchers and LLM retrieval tools only parse the initial HTTP HTML response without waiting for client hydration. Empty root divs result in zero indexed facts.",
      },
      {
        q: "How can I test my SaaS page's raw SSR visibility in 5 seconds?",
        a: "Run `curl -s https://your-site.com` or scan it in GeoPulse x402; if your pricing, headlines, and comparison tables are missing from the raw HTML, AI bots cannot read them.",
      },
      {
        q: "Does Next.js App Router guarantee full SSR for AI crawlers?",
        a: "Only if top-level page components render data on the server (`Server Components`). Marking the root page `'use client'` with `useEffect` data fetching still produces an empty shell.",
      },
      {
        q: "Why do interactive calculators with SSR defaults rank better than pure static pages?",
        a: "Server-rendered tables give LLMs and crawlers immediate structured facts, while interactive inputs keep human visitors engaged and earn organic backlinks.",
      },
      {
        q: "What is the fastest fix for an existing Vite/React CSR landing page?",
        a: "Pre-render public marketing routes at build time (`vite-plugin-ssg` or static HTML landing pages) while keeping the authenticated `/app` dashboard as a CSR SPA.",
      },
    ],
  },
];
