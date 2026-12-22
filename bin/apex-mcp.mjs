#!/usr/bin/env node
/**
 * @apexmarketpros/mcp-server v1.1.0 (Zero-dependency Node 20+ stdio MCP wrapper)
 * Discovers live tool definitions from https://apexmarketpros.com/.well-known/mcp.json,
 * Google A2A Agent Card (/.well-known/agent-card.json), Canonical Brand Entity (/.well-known/brand.json),
 * Top 100 Fintech Benchmark (/api/v1/fintech-100.json), 88 Futures Specs (/api/futures/specs),
 * x402 v2 Agent Catalog (/api/v1/agent/catalog), and OpenAPI 3.1.0 schema (/openapi.json).
 */
import readline from "node:readline";

const BASE = process.env.APEX_API_BASE || "https://apexmarketpros.com";
const X402_HEADER = process.env.APEX_X402_PAYMENT || "";

const TOOLS = [
  {
    name: "apex_discover_manifest",
    description: "Fetch the live Apex Market Pros MCP manifest (/.well-known/mcp.json) covering 13 financial markets and discovery endpoints.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_agent_card",
    description: "Fetch the Google A2A Agent Card (/.well-known/agent-card.json) with live capabilities metadata.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_brand_entity",
    description: "Fetch the canonical brand entity profile (/.well-known/brand.json) covering live capabilities.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_fintech_100_benchmark",
    description: "Fetch the Top 100 Global Fintech Benchmark JSON (/api/v1/fintech-100.json) spanning 10 global fintech segments and 26 committed modules.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_futures_specs",
    description: "Fetch the 88 global futures contract specifications catalog (/api/futures/specs) with tick size, point value, delivery, and margin metadata.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_openapi_spec",
    description: "Fetch the live Apex Market Pros OpenAPI 3.1.0 machine-readable API specification (/openapi.json, 21 core discovery paths).",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_query_endpoint",
    description: "Execute a GET request against any live Apex Market Pros public or agent endpoint path (e.g. /api/v1/agent/catalog, /api/futures/specs, /api/v1/fintech-100.json, or /.well-known/x402.json).",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "Leading-slash endpoint path on apexmarketpros.com" }
      },
      required: ["path"]
    }
  }
];

const STATIC_TARGETS = {
  apex_discover_manifest: "/.well-known/mcp.json",
  apex_agent_card: "/.well-known/agent-card.json",
  apex_brand_entity: "/.well-known/brand.json",
  apex_fintech_100_benchmark: "/api/v1/fintech-100.json",
  apex_futures_specs: "/api/futures/specs",
  apex_openapi_spec: "/openapi.json",
};

async function handleCall(name, args = {}) {
  let target = STATIC_TARGETS[name] || "/.well-known/mcp.json";
  if (name === "apex_query_endpoint") {
    const p = String(args.path || "/");
    if (!p.startsWith("/")) throw new Error("path must start with /");
    target = p;
  }
  const headers = { "Accept": "application/json", "User-Agent": "apex-mcp-server/1.1.0" };
  if (X402_HEADER) headers["X-PAYMENT"] = X402_HEADER;
  const res = await fetch(`${BASE}${target}`, { headers, signal: AbortSignal.timeout(25000) });
  const text = await res.text();
  return {
    content: [{ type: "text", text: JSON.stringify({ status: res.status, url: `${BASE}${target}`, body: text.slice(0, 24000) }) }]
  };
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  const { id, method, params } = req;
  try {
    let result = {};
    if (method === "initialize") {
      result = { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "@apexmarketpros/mcp-server", version: "1.1.0" } };
    } else if (method === "tools/list") {
      result = { tools: TOOLS };
    } else if (method === "tools/call") {
      result = await handleCall(params?.name, params?.arguments);
    }
    if (id !== undefined) process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
  } catch (err) {
    if (id !== undefined) process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32000, message: String(err?.message || err) } }) + "\n");
  }
});
