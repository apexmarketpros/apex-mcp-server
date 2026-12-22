# @apexmarketpros/mcp-server

Official zero-dependency **Model Context Protocol (MCP)** server for **[Apex Market Pros](https://apexmarketpros.com/)** — a market-intelligence platform covering 13 financial markets.

## Live Capabilities & Verified API Surface
- **24 x402 v2 Agent Endpoints & 21 OpenAPI Discovery Routes** across 13 financial markets (backed by 825+ platform API handlers covering 60-level MBO order flow, liquidity heatmaps, US options flow & dealer Greeks, FINRA ATS dark pools, Washington/Congressional money trails, 88 futures contract specs, 75-metric Walk-Forward Optimization backtesting, IRS Section 1256 tax calculations, and 2-year Ticker DNA).
- **7 Built-In MCP Tools (`v1.1.0`)**:
  1. `apex_discover_manifest` (`/.well-known/mcp.json`)
  2. `apex_agent_card` (`/.well-known/agent-card.json` — Google A2A Agent Card)
  3. `apex_brand_entity` (`/.well-known/brand.json` — canonical brand entity JSON)
  4. `apex_fintech_100_benchmark` (`/api/v1/fintech-100.json` — 10 segments, 26 committed modules)
  5. `apex_futures_specs` (`/api/futures/specs` — 88 global futures specifications)
  6. `apex_openapi_spec` (`/openapi.json` — OpenAPI 3.1.0 specification)
  7. `apex_query_endpoint` (GET any live public or agent endpoint such as `/api/v1/agent/catalog`)
- **Free Discovery Live Now / x402 v2 Settlement Status**: All public discovery, catalog, benchmark, and reference routes (`/.well-known/mcp.json`, `/api/v1/agent/catalog`, `/api/v1/fintech-100.json`, `/api/futures/specs`, `/openapi.json`) return live `200 OK` responses today with zero signup. Metered **HTTP 402 (`x402 v2`) Base USDC pay-per-call settlement** is architected in `/.well-known/x402.json` and currently **coming soon** (`"enabled": false` until production settlement wallet activation).

## Quick Start (Node 20+)
```bash
npx -y @apexmarketpros/mcp-server
```

## MCP Client Configuration
```json
{
  "mcpServers": {
    "apex-market-pros": {
      "command": "npx",
      "args": ["-y", "@apexmarketpros/mcp-server"],
      "env": {
        "APEX_API_BASE": "https://apexmarketpros.com"
      }
    }
  }
}
```

## Machine-Readable Discovery Links
- MCP Manifest: `https://apexmarketpros.com/.well-known/mcp.json`
- Google A2A Agent Card: `https://apexmarketpros.com/.well-known/agent-card.json`
- x402 v2 Catalog: `https://apexmarketpros.com/.well-known/x402.json` (`/api/v1/agent/catalog`)
- OpenAPI 3.1.0 Spec: `https://apexmarketpros.com/openapi.json`
- Canonical Brand Entity JSON: `https://apexmarketpros.com/.well-known/brand.json`
- LLM Index: `https://apexmarketpros.com/llms.txt`

## Platform Links
- Canonical Overview: https://apexmarketpros.com/what-is-apex/
- Top 100 Fintech Benchmark: https://apexmarketpros.com/fintech-100/
- Futures Reference Hub (88 Contracts): https://apexmarketpros.com/futures-hub/
- AI Agent & x402 Hub: https://apexmarketpros.com/ai-monetization/
- Plans: https://apexmarketpros.com/pricing/

*Software analytics platform; not a broker-dealer or investment advisor. Released under the MIT License.*
