# OpenIntel Remote MCP Server

[![OpenIntel MCP connector](https://glama.ai/mcp/connectors/io.github.sanfeng666/open-intel-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.sanfeng666/open-intel-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-sanfeng666-open-intel-mcp-e1e7ca84/badge.svg)](https://www.tensorblock.co/mcp/servers/github-sanfeng666-open-intel-mcp-e1e7ca84)
[![Listed in Awesome MCP Servers](https://sagargupta.online/awesome-mcp-servers/badge.svg)](https://github.com/Sagargupta16/awesome-mcp-servers)

**Zero-install, zero-API-key Remote Model Context Protocol (MCP) server** running on Cloudflare Workers (`Streamable HTTP`) that gives AI agents (Claude Desktop, Claude Code, Cursor, Windsurf, VS Code Copilot, n8n MCP Client) instant real-time access to:

1. **Unified Prediction Markets (`Kalshi` + `Polymarket`)**: Live Yes/No odds, implied probabilities, bid/ask spreads, 24h price movers, volume, and liquidity—with synthetic Kalshi parlay legs (`mve_collection_ticker`) filtered out.
2. **125+ Direct Company ATS Job Boards (`Greenhouse`, `Ashby`, `Lever`, `SmartRecruiters`)**: Live open engineering/AI/fintech roles directly from official company JSON endpoints (OpenAI, Anthropic, Stripe, Databricks, SpaceX, Linear, Vercel, Coinbase, etc.) with structured salaries and direct apply URLs.
3. **Pure-HTTP B2B Domain Intelligence**: Decoded Cloudflare emails, RFC 7505 Null-MX & RFC 5321 A/AAAA mail routing, SPF/DMARC posture, social/careers/ATS links, and 100+ HTML + DNS TXT SaaS tech stack signals.

---

## Live Remote MCP Endpoint (No Install, No Auth)

- **Live Kalshi vs Polymarket Spread & Arbitrage Radar**: [`sanfeng666.github.io/open-intel-mcp/arbitrage.html`](https://sanfeng666.github.io/open-intel-mcp/arbitrage.html)
- **Zero-Code n8n Arbitrage Alert Workflow (Discord/Telegram)**: [`templates/n8n-kalshi-polymarket-arb-alerts.json`](https://github.com/sanfeng666/open-intel-mcp/blob/main/templates/n8n-kalshi-polymarket-arb-alerts.json)
- **Homepage & Docs**: [`sanfeng666.github.io/open-intel-mcp`](https://sanfeng666.github.io/open-intel-mcp/)
- **Official MCP Registry ID**: [`io.github.sanfeng666/open-intel-mcp`](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.sanfeng666%2Fopen-intel-mcp/versions/latest)
- **Glama Connector Profile**: [`glama.ai/mcp/connectors/io.github.sanfeng666/open-intel-mcp`](https://glama.ai/mcp/connectors/io.github.sanfeng666/open-intel-mcp)
- **TensorBlock MCP Index**: [`tensorblock.co/mcp/servers/github-sanfeng666-open-intel-mcp-e1e7ca84`](https://www.tensorblock.co/mcp/servers/github-sanfeng666-open-intel-mcp-e1e7ca84) (Claimed by `@sanfeng666`)
- **Awesome MCP Servers Directory**: [`sagargupta.online/awesome-mcp-servers`](https://sagargupta.online/awesome-mcp-servers/?q=OpenIntel%20Remote%20MCP%20Server)
- **Machine-Readable Agent Guide (`llms.txt`)**: [`sanfeng666.github.io/open-intel-mcp/llms.txt`](https://sanfeng666.github.io/open-intel-mcp/llms.txt)
- **Endpoint**: `https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp`
- **Transport**: `streamable-http` (JSON-RPC 2.0, MCP `2025-03-26` & `2024-11-05`)
- **Authentication**: `none` (free interactive tier; zero signup required)

---

## Quick Connect

### Claude Code (CLI)
```bash
claude mcp add --transport http open-intel https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp
```

### Cursor / Windsurf / VS Code (`mcp.json`)
```json
{
  "mcpServers": {
    "open-intel": {
      "url": "https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp"
    }
  }
}
```

### Claude Desktop (via `mcp-remote` or local stdio bridge)
```json
{
  "mcpServers": {
    "open-intel": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp"]
    }
  }
}
```

### n8n (Native MCP Client Tool Node)
- **Endpoint URL**: `https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp`
- **Server Transport**: `HTTP Streamable`
- **Authentication**: `None`

---

## Available MCP Tools (6 Read-Only Tools)

| Tool | Description | Example Arguments |
| :--- | :--- | :--- |
| `find_prediction_market_arbitrage` | Match live Kalshi vs Polymarket contracts with exact Kalshi quadratic fee-adjusted net taker/maker ROI, midpoint divergence, and risk flags | `{"sortBy":"arb","category":"Elections","limit":5}` |
| `query_prediction_markets` | Query live Kalshi & Polymarket Yes/No odds, spreads, volume, and liquidity in one unified schema | `{"platforms":"kalshi,polymarket","query":"fed,bitcoin,ai","sortBy":"volume24h","limit":5}` |
| `get_prediction_market_movers` | Top 24-hour probability movers across Kalshi & Polymarket above a volume floor | `{"minVolume24h":5000,"limit":5}` |
| `search_direct_ats_jobs` | Search live open roles across 125+ direct ATS boards (Greenhouse, Ashby, Lever, SmartRecruiters) | `{"sectors":"AI,DevTools","keywords":"engineer","remoteOnly":true,"minSalaryUsd":180000,"limit":5}` |
| `list_ats_companies_directory` | Browse the 125+ verified company ATS endpoints by sector or platform | `{"sector":"AI"}` |
| `enrich_b2b_domain` | Extract Cloudflare-decoded emails, RFC 7505/5321 MX/DMARC, socials, ATS, and 100+ tech signals for a domain | `{"domain":"stripe.com"}` |

---

## Verify Live with cURL

```bash
# 1. Inspect available tools
curl -s -X POST "https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

# 2. Query live Kalshi + Polymarket odds
curl -s -X POST "https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"query_prediction_markets","arguments":{"platforms":"kalshi,polymarket","query":"fed,ai","limit":3}}}'
```

---

## High-Volume REST APIs & Bulk Cloud Pipelines

The public Remote MCP endpoint is free for interactive agent calls (capped at 10 markets/jobs or 1 domain per call). For production batches, scheduled workflows, or high-throughput datasets:

- **REST APIs on RapidAPI Hub (Cloudflare Workers edge, up to 200 items/call, free tier included)**:
  - [Kalshi & Polymarket Prediction Markets Odds API](https://rapidapi.com/%E5%BC%A0%E4%B8%89%E4%B8%B0/api/kalshi-and-polymarket-prediction-markets-odds-api)
  - [Direct ATS Jobs API (Greenhouse, Ashby, Lever)](https://rapidapi.com/%E5%BC%A0%E4%B8%89%E4%B8%B0/api/direct-ats-jobs-api-greenhouse-ashby-lever1)
  - [Website Contact, Email, MX & Tech Stack Enricher](https://rapidapi.com/%E5%BC%A0%E4%B8%89%E4%B8%B0/api/website-contact-email-mx-and-tech-stack-enricher)
- **Bulk Cloud Pipelines & Apify Store (Pay-Per-Event, `$0` startup fee)**:
  - [Website Contact, Email, Phone & Tech Stack Enricher (`$2.50/1k`)](https://apify.com/dreamy_dobsonfly/apify-domain-enricher) — [Source](https://github.com/sanfeng666/apify-domain-enricher)
  - [ATS Career Site Jobs API (`$1.50/1k`)](https://apify.com/dreamy_dobsonfly/apify-ats-jobs-api) — [Source](https://github.com/sanfeng666/apify-ats-jobs-api)
  - [Shopify & WooCommerce Products, Prices & Stock Scraper (`$1.00/1k`)](https://apify.com/dreamy_dobsonfly/apify-shopify-woo-scraper) — [Source](https://github.com/sanfeng666/apify-shopify-woo-scraper)
  - [Substack Newsletter Archive & Full-Text Markdown API (`$1.00/1k`)](https://apify.com/dreamy_dobsonfly/apify-substack-scraper) — [Source](https://github.com/sanfeng666/apify-substack-scraper)

## License

MIT
