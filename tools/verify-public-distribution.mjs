import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(toolsDir, "..");
const read = (name) => readFile(path.join(rootDir, name), "utf8");
const blockers = [];

const [bundleBytes, ledgerText, sbomText, licenseBundle,
  legalConfig, legalHtml, migration, edgeFunction,
  securityAuditText] = await Promise.all([
  readFile(path.join(rootDir, "data", "vocabulary-bundle.json")),
  read("data/content-rights-ledger.jsonl"),
  read("SBOM.cdx.json"),
  read("THIRD_PARTY_LICENSES.md"),
  read("legal-config.js"),
  read("legal.html"),
  read("supabase/migrations/20260809060413_compliance_release_controls.sql"),
  read("supabase/functions/process-feedback-retention/index.ts"),
  read("data/supabase-security-audit.json"),
]);

const bundle = JSON.parse(bundleBytes.toString("utf8"));
const senseCount = bundle.words.reduce((sum, word) => sum + word.senses.length, 0);
const ledgerHeader = JSON.parse(ledgerText.split(/\r?\n/, 1)[0]);
const sbom = JSON.parse(sbomText);
const securityAudit = JSON.parse(securityAuditText);
const bundleHash = createHash("sha256").update(bundleBytes).digest("hex");

if (ledgerHeader.senseCount !== senseCount ||
  ledgerHeader.bundleSha256 !== bundleHash) {
  blockers.push("The rights ledger is missing or does not match the current bundle.");
}
if (!sbom.components?.some((component) => component.name === "three" && component.version === "0.185.1")) {
  blockers.push("SBOM does not contain Three.js 0.185.1.");
}
if (!licenseBundle.includes("three@0.185.1")) {
  blockers.push("Third-party license bundle does not contain the Three.js license artifact.");
}
const directUnverifiedLicenseEvidence = Number(
  sbom.metadata?.properties?.find((property) =>
    property.name === "sense-vocab:direct-unverified-license-evidence-count"
  )?.value ?? 0,
);
if (directUnverifiedLicenseEvidence > 0) {
  blockers.push(
    `${directUnverifiedLicenseEvidence} direct npm dependencies still lack verified version-specific license evidence.`,
  );
}
const registry = await read("supabase/migrations/20261228013335_free_learning_consent.sql");
const version = "2026-12-28-v1";
if (!legalHtml.includes("版本：" + version) ||
    !["terms", "privacy", "crossBorder", "age"].every(key => legalConfig.includes(key + 'Version: "' + version + '"'))) {
  blockers.push("Legal page and client legal configuration are not aligned.");
}
const legalHash = createHash("sha256").update(legalHtml).digest("hex");
for (const kind of ["terms_privacy", "cross_border", "age_14_or_over"]) {
  if (!registry.split("\n").some(line => line.trimStart().startsWith(`('${kind}', '${version}',`) &&
      line.includes(`'${legalHash}', true, true)`))) {
    blockers.push("Consent registry mismatch: " + kind);
  }
}
if ((securityAudit.errors ?? []).length > 0) {
  blockers.push("The Supabase security audit contains unresolved errors.");
}
for (const expected of [
  "alter default privileges for role postgres in schema public",
  "sense-vocab-feedback-retention-daily",
  "admin_begin_announcement_takedown",
  "retention_claim_feedback_batch",
]) {
  if (!migration.includes(expected)) blockers.push(`Compliance migration is missing ${expected}.`);
}
if (!edgeFunction.includes("retention_finalize_feedback_batch") ||
  !edgeFunction.includes('auth: ["secret"]')) {
  blockers.push("Feedback retention worker is not configured for secret-only two-phase deletion.");
}

if (blockers.length) {
  console.error("Public distribution technical checks: BLOCKED");
  blockers.forEach((blocker) => console.error(`- ${blocker}`));
  process.exit(1);
}
console.log("Public distribution technical checks: CLEARED for the audited artifacts.");
