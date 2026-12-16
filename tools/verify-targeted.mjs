import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  cleanupCache,
  compactLogPath,
  computeSourceManifest,
  emit,
  failureSummary,
  logDir,
  rootDir,
  runCaptured,
  timestampToken,
  writeReceipt,
} from "./op-verification-lib.mjs";

const selectors = process.argv.slice(2);
if (selectors[0] === "--") selectors.shift();
const fullLayout = selectors.length === 1 && selectors[0] === "--layout-matrix";
if (fullLayout) selectors.splice(0, 1, "tools/responsive-layout.spec.js");
if (!selectors.length || selectors.some((value) => value.startsWith("--reporter"))) {
  emit({
    status: "blocked",
    reason: "Provide at least one spec, grep, project, or line selector; reporter overrides are not allowed.",
  });
  process.exitCode = 2;
} else {
  await cleanupCache();
  const source = await computeSourceManifest();
  const summaryPath = path.join(logDir, `${timestampToken()}-targeted-summary.json`);
  const playwrightCli = path.join(rootDir, "node_modules", "@playwright", "test", "cli.js");
  const command = [
    playwrightCli,
    "test",
    ...selectors,
    "--reporter=dot,./tools/compact-playwright-reporter.cjs",
  ];
  const result = await runCaptured(process.execPath, command, {
    gate: "targeted",
    env: {
      SENSE_VOCAB_TEST_SUMMARY_PATH: summaryPath,
      ...(fullLayout ? { SENSE_VOCAB_LAYOUT_MATRIX: "all" } : {}),
    },
  });
  let summary = { counts: {}, tests: [] };
  try {
    summary = JSON.parse(await readFile(summaryPath, "utf8"));
  } catch {
    // Missing structured output is treated as a failed verification below.
  }
  const passedTests = summary.tests.filter((test) => test.status === "passed");
  const failedTests = summary.tests.filter((test) => test.status !== "passed" && test.status !== "skipped");
  const quick = process.env.npm_lifecycle_event === "check";
  const receipt = {
    schemaVersion: 1,
    gate: "playwright-targeted",
    inputHash: source.hash,
    inputs: source,
    command: [process.execPath, ...command],
    startedAt: new Date(Date.now() - result.durationMs).toISOString(),
    finishedAt: new Date().toISOString(),
    result: result.exitCode === 0 && summary.tests.length &&
      (!quick || passedTests.length === 5) ? "passed" : "failed",
    passedTests: passedTests.map((test) => test.id),
    // A grep, line or shard run cannot certify the entire failed file.
    passedFiles: selectors.every(value => /^(?:tools[\\/])?[\w.-]+\.spec\.js$/.test(value))
      ? [...new Set(passedTests.map(test => test.file))]
      : [],
    failedTests: failedTests.map((test) => test.id),
    failedFiles: [...new Set(failedTests.map((test) => test.file))],
    counts: summary.counts,
    log: compactLogPath(result.logPath),
  };
  await writeReceipt("targeted", `${source.hash}-${Date.now()}`, receipt);
  if (receipt.result !== "passed") {
    emit(failureSummary(result, {
      gate: "playwright-targeted",
      inputHash: source.hash,
      counts: summary.counts,
      failed: receipt.failedTests,
      ...(quick ? { expectedPassed: 5 } : {}),
    }));
    process.exitCode = result.exitCode || 1;
  } else {
    emit({
      gate: "playwright-targeted",
      status: "passed",
      inputHash: source.hash,
      counts: summary.counts,
      durationMs: result.durationMs,
      log: receipt.log,
    });
  }
}
