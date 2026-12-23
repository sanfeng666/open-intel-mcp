#!/usr/bin/env node
/**
 * Zero-dependency live demo for OpenIntel Remote MCP Server.
 * Run: node examples/live-demo.mjs
 */

const ENDPOINT = process.env.OPEN_INTEL_MCP_URL || "https://rapidapi-edge-hub.rapidapi-edge-hub.workers.dev/mcp";

async function rpc(id, method, params = {}) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

async function main() {
  console.log(`Connecting to ${ENDPOINT} ...\n`);
  const init = await rpc(1, "initialize", {
    protocolVersion: "2025-03-26",
    capabilities: {},
    clientInfo: { name: "open-intel-live-demo", version: "1.0.0" },
  });
  console.log(`Connected: ${init.result.serverInfo.name}@${init.result.serverInfo.version} (${init.result.protocolVersion})`);

  const { result: list } = await rpc(2, "tools/list");
  console.log(`Tools (${list.tools.length}): ${list.tools.map((t) => t.name).join(", ")}\n`);

  console.log("--- 1. Top 3 Kalshi + Polymarket Live Markets ---");
  const pm = await rpc(3, "tools/call", {
    name: "query_prediction_markets",
    arguments: { platforms: "kalshi,polymarket", sortBy: "volume24h", limit: 3 },
  });
  const pmJson = JSON.parse(pm.result.content[0].text);
  for (const m of pmJson.markets || []) {
    console.log(`  [${m.platform}] ${m.title} | Yes=${m.impliedProbabilityPct}% | Vol24h=$${m.volume24h}`);
  }

  console.log("\n--- 2. Live Direct ATS Jobs (OpenAI via Ashby) ---");
  const jobs = await rpc(4, "tools/call", {
    name: "search_direct_ats_jobs",
    arguments: { companies: "ashby:openai", limit: 3 },
  });
  const jobsJson = JSON.parse(jobs.result.content[0].text);
  for (const j of jobsJson.jobs || []) {
    console.log(`  [${j.company}/${j.ats}] ${j.title} (${j.location || j.workplaceType || "N/A"}) -> ${j.applyUrl}`);
  }

  console.log("\n--- 3. Pure-HTTP B2B Domain Enrichment (stripe.com) ---");
  const enr = await rpc(5, "tools/call", {
    name: "enrich_b2b_domain",
    arguments: { domain: "stripe.com" },
  });
  const enrJson = JSON.parse(enr.result.content[0].text);
  console.log(
    `  ${enrJson.domain} | Mail: ${enrJson.emailProvider || "Unknown"} (DMARC=${enrJson.dmarcPolicy}) | Techs (${(enrJson.technologies || []).length}): ${(enrJson.technologies || []).slice(0, 8).join(", ")}`
  );
}

main().catch((err) => {
  console.error("Demo failed:", err.message);
  process.exit(1);
});
