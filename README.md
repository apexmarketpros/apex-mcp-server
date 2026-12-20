# @apexmarketpros/mcp-server

Official zero-dependency **Model Context Protocol (MCP)** server for **[Apex Market Pros](https://apexmarketpros.com/)** — the unified all-markets quantitative investment and institutional market-intelligence platform built for 2027 and beyond.

## Capabilities
- **98 Live Institutional Data APIs**: Real-time order flow, 60-level DOM, liquidity heatmaps, FINRA ATS dark-pool prints, options GEX/gamma, congressional trade disclosures, futures MBO, crypto/FX scanners, and 2-year Ticker DNA.
- **HTTP 402 (x402 v2) Agentic Micropayments**: Pay-per-call Base USDC settlement (`$0.03-$0.25/call`) with zero API keys or enterprise contracts, alongside free public discovery routes.
- **Machine-Readable Discovery**:
  - MCP Manifest: `https://apexmarketpros.com/.well-known/mcp.json`
  - OpenAPI 3.1.0 Spec: `https://apexmarketpros.com/openapi.json`
  - x402 Protocol Manifest: `https://apexmarketpros.com/.well-known/x402.json`
  - LLM Index: `https://apexmarketpros.com/llms.txt`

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
- Platform: https://apexmarketpros.com/
- AI Agent & x402 Hub: https://apexmarketpros.com/ai-monetization/
- Quantitative Software & Benchmarks: https://apexmarketpros.com/quantitative-software/
- Transparent Flat Pricing: https://apexmarketpros.com/pricing/ (Free `$0`, Pro `$60/mo` annual / `$75/mo` monthly, Pro+ `$107/mo` annual / `$135/mo` monthly)

## License
MIT
