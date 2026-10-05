/**
 * Digital Twin OrgCore Component
 * Simulates Organization Core DOQL situation reports and constitutional invariants.
 */

export function validatePortfolioIntegrity(projects = []) {
  const ids = new Set();
  const domains = new Set();
  const duplicates = [];

  for (const p of projects) {
    if (ids.has(p.id)) duplicates.push(`duplicate_id:${p.id}`);
    ids.add(p.id);

    if (p.domain) {
      if (domains.has(p.domain)) duplicates.push(`duplicate_domain:${p.domain}`);
      domains.add(p.domain);
    }
  }

  return {
    ok: duplicates.length === 0,
    projectCount: projects.length,
    uniqueDomains: domains.size,
    duplicates
  };
}

export function runOrgCoreSmokeTest() {
  console.log("[twin-orgcore] Running OrgCore Digital Twin smoke test...");
  const sample = validatePortfolioIntegrity([
    { id: "contracts-subactor-com", domain: "contracts.subactor.com" },
    { id: "founder-subactor-com", domain: "founder.subactor.com" }
  ]);
  console.log(`[twin-orgcore] Portfolio Integrity Check: ${sample.ok ? "PASS" : "FAIL"}`);
  return { ok: sample.ok, sample };
}

if (process.argv.includes("--test") || process.argv.includes("--smoke")) {
  const res = runOrgCoreSmokeTest();
  process.exit(res.ok ? 0 : 1);
}
