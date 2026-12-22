# @apexmarketpros/mcp-server

Official zero-dependency **Model Context Protocol (MCP)** server for **[Apex Market Pros](https://apexmarketpros.com/)** — the all-in-one fintech and quantitative market-intelligence platform rapidly growing to lead fintech for 2027 across all 13 financial markets.

## Capabilities
- **7 MCP tools over live public data** (counts verified on apexmarketpros.com, 2026-12-21: 24 agent API routes in `/api/v1/agent/catalog`, 21 OpenAPI 3.1.0 paths, 88 futures specs, 6 A2A skills, 13 markets): real-time 60-level MBO order flow & DOM, liquidity heatmaps, US options flow & dealer Greeks (GEX/DEX/Vanna/Charm), FINRA ATS dark-pool prints, Washington/Congressional money trails, 88 futures contract specs & rollover guard, 75-metric Walk-Forward Optimization backtester, IRS Section 1256 tax calculator, Excel/Sheets RTD formulas, and 2-year Ticker DNA.
- **Pay-per-call (x402) — coming soon**: metered agent endpoints with Base USDC settlement and Ed25519 signed receipts are listed in the catalog but disabled today (`"enabled": false`). All seven tools use free public routes.
- **Machine-Readable Discovery**:
  - MCP Manifest: `https://apexmarketpros.com/.well-known/mcp.json`
  - Google A2A Agent Card: `https://apexmarketpros.com/.well-known/agent-card.json`
  - Canonical Brand Entity JSON: `https://apexmarketpros.com/.well-known/brand.json`
  - Top 100 Global Fintech Benchmark JSON: `https://apexmarketpros.com/api/v1/fintech-100.json`
  - OpenAPI 3.1.0 Spec: `https://apexmarketpros.com/openapi.json`
  - Agent API Catalog: `https://apexmarketpros.com/api/v1/agent/catalog` (mirror: `/.well-known/x402.json`)
  - LLM Index: `https://apexmarketpros.com/llms.txt`

## Tools
| Tool | Source |
|---|---|
| `apex_discover_manifest` | `/.well-known/mcp.json` |
| `apex_agent_card` | `/.well-known/agent-card.json` |
| `apex_brand_entity` | `/.well-known/brand.json` |
| `apex_fintech_100_benchmark` | `/api/v1/fintech-100.json` |
| `apex_futures_specs` | `/api/futures/specs` |
| `apex_openapi_spec` | `/openapi.json` |
| `apex_query_endpoint` | any same-origin GET path, e.g. `/api/market-hours` |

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

## Links
- Canonical Overview: https://apexmarketpros.com/what-is-apex/
- 100% Delivery Commitment: https://apexmarketpros.com/delivery-commitment/
- Top 100 Fintech Benchmark (10 Segments / 26 Modules): https://apexmarketpros.com/fintech-100/
- Futures Reference Hub (88 Contracts): https://apexmarketpros.com/futures-hub/
- AI Agent Hub (pay-per-call coming soon): https://apexmarketpros.com/ai-monetization/
- Transparent Flat Pricing: https://apexmarketpros.com/pricing/ (Free `$0`, Pro `$60/mo` annual / `$75/mo` monthly, Pro+ `$107/mo` annual / `$135/mo` monthly, `$0` exchange add-on fees)

## License
MIT. See [LICENSE](LICENSE).
