#!/usr/bin/env node
/**
 * @apexmarketpros/mcp-server (Zero-dependency Node 20+ stdio MCP wrapper)
 * Discovers live tool definitions from https://apexmarketpros.com/.well-known/mcp.json
 * and OpenAPI 3.1 schema from https://apexmarketpros.com/openapi.json.
 * Supports free public market-data routes plus x402 v2 Base USDC pay-per-call endpoints.
 */
import readline from "node:readline";

const BASE = process.env.APEX_API_BASE || "https://apexmarketpros.com";
const X402_HEADER = process.env.APEX_X402_PAYMENT || "";

const TOOLS = [
  {
    name: "apex_discover_manifest",
    description: "Fetch the live Apex Market Pros MCP & x402 manifest (98 institutional market data endpoints across 13 markets).",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_openapi_spec",
    description: "Fetch the live Apex Market Pros OpenAPI 3.1.0 machine-readable API specification.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_query_endpoint",
    description: "Execute a GET request against any live Apex Market Pros public or x402 endpoint path (e.g. /api/market-hours or /api/x402/catalog).",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "Leading-slash endpoint path on apexmarketpros.com" }
      },
      required: ["path"]
    }
  }
];

async function handleCall(name, args = {}) {
  let target = "/.well-known/mcp.json";
  if (name === "apex_openapi_spec") target = "/openapi.json";
  if (name === "apex_query_endpoint") {
    const p = String(args.path || "/");
    if (!p.startsWith("/")) throw new Error("path must start with /");
    target = p;
  }
  const headers = { "Accept": "application/json", "User-Agent": "apex-mcp-server/1.0.0" };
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
      result = { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "@apexmarketpros/mcp-server", version: "1.0.0" } };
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
