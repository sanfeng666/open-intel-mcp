#!/usr/bin/env node
/**
 * Zero-dependency stdio-to-Streamable-HTTP bridge for OpenIntel Remote MCP Server.
 * Reads newline-delimited JSON-RPC 2.0 messages from stdin and forwards to the live /mcp endpoint.
 */

import readline from "node:readline";

const ENDPOINT = process.env.OPEN_INTEL_MCP_URL || "https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp";

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: trimmed,
    });
    if (res.status === 202 || res.status === 204) return;
    const text = await res.text();
    if (text.trim()) {
      process.stdout.write(text.trim() + "\n");
    }
  } catch (err) {
    let id = null;
    try {
      id = JSON.parse(trimmed)?.id ?? null;
    } catch {}
    if (id !== null) {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id,
          error: { code: -32603, message: `Remote MCP bridge error: ${err.message}` },
        }) + "\n"
      );
    }
  }
});
