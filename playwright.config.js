const { defineConfig } = require("@playwright/test");

const requestedPort = Number(process.env.SENSE_VOCAB_TEST_PORT);
const testPort = Number.isInteger(requestedPort) && requestedPort > 0 && requestedPort <= 65535
  ? requestedPort
  : 4173;
const testUrl = `http://127.0.0.1:${testPort}/`;
process.env.APP_URL ||= testUrl;

module.exports = defineConfig({
  testDir: "./tools",
  testMatch: [
    "morphology-ui.spec.js",
    "translation-ui.spec.js",
    "learning-flow.spec.js",
    "recovery-invariants.spec.js",
    "queue-continuation.spec.js",
    "account-sync.spec.js",
    "sync-concurrency.spec.js",
    "sync-invariants.spec.js",
    "cloud-client-chunk.spec.js",
    "book-scope.spec.js",
    "admin-ui.spec.js",
    "mobile-tutorial.spec.js",
    "security-hardening.spec.js",
    "confusion-globe.spec.js",
    "vocabulary-feedback.spec.js",
    "feedback-content-20261014.spec.js",
    "compliance-rights.spec.js",
    "public-attribution.spec.js",
    "dashboard.spec.js",
    "ui-theme.spec.js",
    "word-universe.spec.js",
    "responsive-layout.spec.js",
  ],
  fullyParallel: false,
  workers: 2,
  webServer: {
    // Parallel browsers open bursts of connections on cold navigation.
    command: `${process.env.SENSE_VOCAB_PYTHON || "py -3"} -c "import http.server as h; h.ThreadingHTTPServer.request_queue_size=128; h.ThreadingHTTPServer(('127.0.0.1',${testPort}),h.SimpleHTTPRequestHandler).serve_forever()"`,
    url: testUrl,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
