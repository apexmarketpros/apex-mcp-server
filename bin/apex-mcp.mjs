#!/usr/bin/env node
/**
 * @apexmarketpros/mcp-server v1.1.0: a zero-dependency Node 20+ stdio MCP server.
 * It reads the public Apex Market Pros discovery documents: the MCP manifest (/.well-known/mcp.json),
 * the A2A Agent Card (/.well-known/agent-card.json), the brand entity (/.well-known/brand.json),
 * the Fintech 100 benchmark (/api/v1/fintech-100.json), 88 futures specs (/api/futures/specs),
 * the OpenAPI 3.1.0 spec (/openapi.json) and any public GET endpoint on the same origin.
 * Pay-per-call (x402) is coming soon. It is disabled on apexmarketpros.com today.
 */
import readline from "node:readline";

const VERSION = "1.1.0";
const BASE = new URL(process.env.APEX_API_BASE || "https://apexmarketpros.com");
const X402_HEADER = process.env.APEX_X402_PAYMENT || "";
const SUPPORTED_PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_BODY = 24000;

const TOOLS = [
  {
    name: "apex_discover_manifest",
    description: "Fetch the live Apex Market Pros MCP manifest (/.well-known/mcp.json): 13 markets, 60-level DOM, discovery links.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_agent_card",
    description: "Fetch the A2A Agent Card (/.well-known/agent-card.json) with its 6 skills and Delivery Commitment metadata.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_brand_entity",
    description: "Fetch the canonical brand entity profile (/.well-known/brand.json): capabilities, pricing, delivery commitment, sameAs.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_fintech_100_benchmark",
    description: "Fetch the Top 100 Fintech Benchmark JSON (/api/v1/fintech-100.json): 10 fintech segments and 26 committed modules.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_futures_specs",
    description: "Fetch 88 futures contract specifications (/api/futures/specs): tick size, tick and point value, delivery months, margin estimates.",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_openapi_spec",
    description: "Fetch the live OpenAPI 3.1.0 specification (/openapi.json).",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "apex_query_endpoint",
    description: "GET any public Apex Market Pros endpoint path on apexmarketpros.com (e.g. /api/market-hours, /api/futures/specs, /api/v1/agent/catalog).",
    inputSchema: {
      type: "object",
      properties: {
        path: { type: "string", description: "Endpoint path starting with a single /, e.g. /api/market-hours" }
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

class RpcError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

function resolveTarget(name, args) {
  if (name === "apex_query_endpoint") {
    const p = typeof args?.path === "string" ? args.path.trim() : "";
    if (!p.startsWith("/") || p.startsWith("//") || p.includes("\\") || /[\u0000-\u001f]/.test(p)) {
      throw new RpcError(-32602, "path must be a same-origin path starting with a single /");
    }
    const url = new URL(p, BASE);
    if (url.origin !== BASE.origin) throw new RpcError(-32602, "path must stay on " + BASE.origin);
    return url;
  }
  if (!Object.hasOwn(STATIC_TARGETS, name)) throw new RpcError(-32602, "Unknown tool: " + String(name));
  return new URL(STATIC_TARGETS[name], BASE);
}

async function handleCall(name, args = {}) {
  const url = resolveTarget(name, args);
  const headers = { "Accept": "application/json", "User-Agent": "apex-mcp-server/" + VERSION };
  if (X402_HEADER) headers["X-PAYMENT"] = X402_HEADER;
  try {
    const res = await fetch(url, { headers, redirect: "manual", signal: AbortSignal.timeout(25000) });
    const text = await res.text();
    const payload = { status: res.status, url: url.href, body: text.slice(0, MAX_BODY) };
    if (text.length > MAX_BODY) payload.truncated = true;
    return { content: [{ type: "text", text: JSON.stringify(payload) }], isError: !res.ok };
  } catch (err) {
    return { content: [{ type: "text", text: JSON.stringify({ url: url.href, error: String(err?.message || err) }) }], isError: true };
  }
}

function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }

async function dispatch(method, params) {
  switch (method) {
    case "initialize": {
      const asked = params?.protocolVersion;
      return {
        protocolVersion: SUPPORTED_PROTOCOLS.includes(asked) ? asked : SUPPORTED_PROTOCOLS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "@apexmarketpros/mcp-server", version: VERSION }
      };
    }
    case "ping": return {};
    case "tools/list": return { tools: TOOLS };
    case "tools/call": return handleCall(params?.name, params?.arguments);
    default: throw new RpcError(-32601, "Method not found: " + String(method));
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); return; }
  const { id, method, params } = req || {};
  const isNotification = id === undefined || id === null;
  if (typeof method !== "string") {
    if (!isNotification) send({ jsonrpc: "2.0", id, error: { code: -32600, message: "Invalid request" } });
    return;
  }
  if (isNotification) return;
  try {
    send({ jsonrpc: "2.0", id, result: await dispatch(method, params) });
  } catch (err) {
    send({ jsonrpc: "2.0", id, error: { code: err instanceof RpcError ? err.code : -32603, message: String(err?.message || err) } });
  }
});
