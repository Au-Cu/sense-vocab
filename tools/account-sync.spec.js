const { test, expect } = require("@playwright/test");
const path = require("node:path");

const STORAGE_KEY = "sense-vocab-mvp-kaoyan-plan-v1";
const ACCOUNT_KEY = `${STORAGE_KEY}:account:user-1`;
const APP_URL = process.env.APP_URL || "http://127.0.0.1:4173/";
const FEEDBACK_IMAGE_PATH = path.resolve(
  __dirname,
  "../assets/app-icon-zoomed.png",
);

test.use({
  launchOptions: {
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  },
  viewport: { width: 1100, height: 850 },
});

function makeState(dailyTarget) {
  return {
    view: "home",
    plan: {
      dailyTarget,
      createdDate: "2026-07-17",
      startDate: "2026-07-17",
      advancedDays: 0,
      progressBaseWords: 0,
      progressBaseDays: 0,
    },
    session: null,
    introducedWords: [],
    progress: {},
    activityLog: {},
    studyWindows: [],
    confusionLinks: {},
    learningDayCounter: 0,
    wordListSort: "mastery",
    wordBrowse: null,
    dataVersion: 8,
  };
}

async function waitForAccount(page) {
  await page.waitForFunction(() => {
    return document.documentElement.dataset.appReady === "true" &&
      document.documentElement.dataset.accountReady === "true";
  });
}

async function installFakeCloud(page, remote = null, options = {}) {
  await page.addInitScript(({ initialRemote, persistedSession, loadStateDelayMs, holdStateLoads, getSessionFailures, loadStateFailures, deltaTransport, stagedTransport, stagedFailureIndex }) => {
    window.__fakeCloud = {
      remote: initialRemote,
      session: persistedSession,
      loadStateDelayMs,
      holdStateLoads,
      heldStateLoads: [],
      failHeldStateLoad: false,
      holdStateSaves: false,
      heldStateSaves: [],
      resolvedStateSaves: 0,
      getSessionFailures,
      loadStateFailures,
      deltaTransport,
      stagedTransport,
      stagedFailureIndex,
      stagedFailureConsumed: false,
      saves: [],
      deltaSaves: [],
      stagedBegins: [],
      stagedParts: [],
      stagedFinalizes: [],
      stagedUploads: {},
      signOuts: 0,
      signUps: [],
      signupOtpVerifications: [],
      signupOtpResends: [],
      recoveryRequests: [],
      recoveryOtpVerifications: [],
      passwordUpdates: [],
      deleted: false,
      feedbacks: [],
      legalComplete: true,
      loadStateCalls: 0,
      loadStateManifestCalls: 0,
      loadStateExpectedBytes: [],
      activeLoadStateCalls: 0,
      maxActiveLoadStateCalls: 0,
      abortedLoadStateCalls: 0,
      profile: {
        registrationNumber: 42,
        membershipExpiresAt: "2026-12-31T16:00:00.000Z",
        memberActive: true,
        remainingDays: 155,
        inviteCode: "A1B2C3D4E5F6",
        inviteUsedAt: null,
      },
      holdProfileLoads: false,
      heldProfileLoads: [],
      loadAccountProfileCalls: 0,
      notifications: {
        authenticated: true,
        unreadCount: 1,
        items: [{
          id: "notice-1",
          kind: "direct",
          type: "feedback_reply",
          title: "你的反馈收到了答复",
          body: "问题已经修复，请刷新后重试。",
          images: [{
            path: "notice-1/1.jpg",
            url: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2Q==",
          }],
          createdAt: "2026-07-29T10:00:00.000Z",
          readAt: null,
        }],
      },
      markedNotifications: [],
      blockNextDestructiveWrite: false,
    };
    window.__SENSE_VOCAB_CLOUD_FACTORY__ = () => ({
      async getSession() {
        if (window.__fakeCloud.getSessionFailures > 0) {
          window.__fakeCloud.getSessionFailures -= 1;
          throw new Error("session temporarily unavailable");
        }
        return window.__fakeCloud.session;
      },
      onAuthStateChange(callback) {
        window.__fakeCloud.authCallback = callback;
        return { data: { subscription: { unsubscribe() {} } } };
      },
      async signUp(email, password, invitationCode = "") {
        const user = { id: "user-1", email };
        window.__fakeCloud.signUps.push({
          email,
          password,
          ...(invitationCode ? { invitationCode } : {}),
        });
        return {
          user,
          session: null,
        };
      },
      async verifySignupOtp(email, token) {
        window.__fakeCloud.signupOtpVerifications.push({ email, token });
        if (token !== "123456") throw new Error("验证码错误");
        const user = { id: "user-1", email };
        return {
          user,
          session: { user },
        };
      },
      async resendSignupOtp(email) {
        window.__fakeCloud.signupOtpResends.push(email);
        return {};
      },
      async signIn(email) {
        window.__fakeCloud.session = {
          user: { id: "user-1", email },
        };
        return { session: window.__fakeCloud.session };
      },
      async sendPasswordRecoveryOtp(email) {
        window.__fakeCloud.recoveryRequests.push(email);
        return {};
      },
      async verifyRecoveryOtp(email, token) {
        window.__fakeCloud.recoveryOtpVerifications.push({ email, token });
        if (token !== "654321") throw new Error("验证码错误");
        const user = { id: "user-1", email };
        return {
          user,
          session: { user },
        };
      },
      async updatePassword(password) {
        window.__fakeCloud.passwordUpdates.push(password);
        return { user: { id: "user-1" } };
      },
      async signOut() {
        window.__fakeCloud.signOuts += 1;
        window.__fakeCloud.session = null;
      },
      async loadLegalConsents() {
        return { complete: window.__fakeCloud.legalComplete };
      },
      async recordLegalConsents() {
        window.__fakeCloud.legalComplete = true;
        return { complete: true };
      },
      async validateInvitationCode(code) {
        return code !== "USED0000";
      },
      async loadRegistrationWelcome() {
        return {
          registrationNumber: window.__fakeCloud.profile.registrationNumber,
          membershipExpiresAt: window.__fakeCloud.profile.membershipExpiresAt,
        };
      },
      async loadAccountProfile() {
        window.__fakeCloud.loadAccountProfileCalls += 1;
        const profile = { ...window.__fakeCloud.profile };
        if (window.__fakeCloud.holdProfileLoads) {
          await new Promise((resolve, reject) => {
            window.__fakeCloud.heldProfileLoads.push({ resolve, reject });
          });
        }
        return profile;
      },
      async loadNotifications() {
        return JSON.parse(JSON.stringify(window.__fakeCloud.notifications));
      },
      async markNotificationRead(kind, id) {
        window.__fakeCloud.markedNotifications.push({ kind, id });
        return { ok: true };
      },
      async loadStateManifest(signal) {
        if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
        window.__fakeCloud.loadStateManifestCalls += 1;
        const remote = window.__fakeCloud.remote;
        if (!remote?.found || !remote.state) {
          return { found: false, revision: 0, bytes: 0 };
        }
        return {
          found: true,
          revision: remote.revision,
          bytes: new TextEncoder().encode(JSON.stringify(remote)).byteLength,
        };
      },
      async loadState(signal, expectedBytes = null) {
        window.__fakeCloud.loadStateCalls += 1;
        window.__fakeCloud.loadStateExpectedBytes.push(expectedBytes);
        window.__fakeCloud.activeLoadStateCalls += 1;
        window.__fakeCloud.maxActiveLoadStateCalls = Math.max(
          window.__fakeCloud.maxActiveLoadStateCalls,
          window.__fakeCloud.activeLoadStateCalls,
        );
        try {
          if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
          if (window.__fakeCloud.loadStateFailures > 0) {
            window.__fakeCloud.loadStateFailures -= 1;
            throw new Error("cloud state temporarily unavailable");
          }
          if (window.__fakeCloud.holdStateLoads) {
            await new Promise((resolve, reject) => {
              window.__fakeCloud.heldStateLoads.push(resolve);
              signal?.addEventListener("abort", () => {
                reject(new DOMException("Aborted", "AbortError"));
              }, { once: true });
            });
            if (window.__fakeCloud.failHeldStateLoad) {
              throw new Error("cloud state temporarily unavailable");
            }
          }
          if (window.__fakeCloud.loadStateDelayMs > 0) {
            await new Promise((resolve, reject) => {
              const timer = setTimeout(resolve, window.__fakeCloud.loadStateDelayMs);
              signal?.addEventListener("abort", () => {
                window.__fakeCloud.abortedLoadStateCalls += 1;
                clearTimeout(timer);
                reject(new DOMException("Aborted", "AbortError"));
              }, { once: true });
            });
          }
          return window.__fakeCloud.remote ?? {
            found: false,
            revision: 0,
            state: null,
          };
        } finally {
          window.__fakeCloud.activeLoadStateCalls -= 1;
        }
      },
      async saveState(state, expectedRevision, force = false, signal) {
        if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
        window.__fakeCloud.saves.push({
          state: JSON.parse(JSON.stringify(state)),
          expectedRevision,
          force,
        });
        if (window.__fakeCloud.holdStateSaves) {
          await new Promise((resolve) => window.__fakeCloud.heldStateSaves.push(resolve));
        }
        window.__fakeCloud.resolvedStateSaves += 1;
        const currentRevision = window.__fakeCloud.remote?.revision ?? 0;
        if (expectedRevision !== currentRevision) {
          return {
            ok: false,
            conflict: true,
            revision: currentRevision,
          };
        }
        if (window.__fakeCloud.blockNextDestructiveWrite && !force) {
          window.__fakeCloud.blockNextDestructiveWrite = false;
          return {
            ok: false,
            conflict: false,
            destructiveBlocked: true,
            reason: "undeclared_deletions",
            revision: currentRevision,
          };
        }
        const revision = currentRevision + 1;
        window.__fakeCloud.remote = {
          found: true,
          revision,
          state: JSON.parse(JSON.stringify(state)),
        };
        return { ok: true, conflict: false, revision };
      },
      saveStateDelta: deltaTransport ? async (patch, expectedRevision, force = false, signal) => {
        if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
        const bytes = new TextEncoder().encode(JSON.stringify(patch)).byteLength;
        window.__fakeCloud.deltaSaves.push({
          patch: JSON.parse(JSON.stringify(patch)),
          bytes,
          expectedRevision,
          force,
        });
        const currentRevision = window.__fakeCloud.remote?.revision ?? 0;
        if (expectedRevision !== currentRevision) {
          return {
            ok: false,
            conflict: true,
            revision: currentRevision,
          };
        }
        const revision = currentRevision + 1;
        window.__fakeCloud.remote = {
          ...(window.__fakeCloud.remote ?? { found: true, state: {} }),
          found: true,
          revision,
        };
        return { ok: true, conflict: false, revision };
      } : undefined,
      prepareStateUpload: stagedTransport ? (state, maxBytes = 1000000) => {
        const serialized = JSON.stringify(state);
        const bytes = new TextEncoder().encode(serialized);
        const chunks = [];
        for (let offset = 0; offset < bytes.length;) {
          let end = Math.min(offset + maxBytes, bytes.length);
          while (end < bytes.length && (bytes[end] & 0xc0) === 0x80) end -= 1;
          const data = new TextDecoder().decode(bytes.slice(offset, end));
          chunks.push({ data, bytes: end - offset });
          offset = end;
        }
        return {
          chunks,
          totalBytes: bytes.length,
          manifest: `${bytes.length}:${chunks.length}:fake`,
        };
      } : undefined,
      beginStateUpload: stagedTransport ? async (uploadId, expectedRevision, force, manifest, chunkCount, totalBytes) => {
        window.__fakeCloud.stagedBegins.push({ uploadId, expectedRevision, force, manifest, chunkCount, totalBytes });
        const currentRevision = window.__fakeCloud.remote?.revision ?? 0;
        if (expectedRevision !== currentRevision) {
          return { ok: false, conflict: true, revision: currentRevision };
        }
        const existing = window.__fakeCloud.stagedUploads[uploadId] ?? {
          expectedRevision, force, manifest, chunkCount, totalBytes, parts: {},
        };
        window.__fakeCloud.stagedUploads[uploadId] = existing;
        const indexes = Object.keys(existing.parts).map(Number).sort((a, b) => a - b);
        return {
          ok: true,
          conflict: false,
          uploadId,
          revision: currentRevision,
          chunkCount,
          totalBytes,
          // Reproduce the old LEFT JOIN aggregate response. The browser must
          // never coerce this null sentinel into the valid chunk index zero.
          receivedIndexes: indexes.length ? indexes : [null],
          receivedChunks: indexes.length,
          receivedBytes: indexes.reduce((sum, index) => sum + existing.parts[index].bytes, 0),
        };
      } : undefined,
      saveStateUploadPart: stagedTransport ? async (uploadId, index, chunkCount, data) => {
        if (
          window.__fakeCloud.stagedFailureIndex === index &&
          !window.__fakeCloud.stagedFailureConsumed
        ) {
          window.__fakeCloud.stagedFailureConsumed = true;
          if (window.__fakeCloud.stagedFailureAsNetwork) throw new TypeError("Load failed");
          throw new Error("simulated staged part interruption");
        }
        const upload = window.__fakeCloud.stagedUploads[uploadId];
        upload.parts[index] = { data, bytes: new TextEncoder().encode(data).byteLength };
        window.__fakeCloud.stagedParts.push({ uploadId, index, chunkCount });
        const indexes = Object.keys(upload.parts).map(Number);
        return {
          ok: true,
          conflict: false,
          uploadId,
          receivedIndexes: indexes,
          receivedChunks: indexes.length,
          receivedBytes: indexes.reduce((sum, item) => sum + upload.parts[item].bytes, 0),
          chunkCount: upload.chunkCount,
          totalBytes: upload.totalBytes,
        };
      } : undefined,
      finalizeStateUpload: stagedTransport ? async (uploadId) => {
        const upload = window.__fakeCloud.stagedUploads[uploadId];
        window.__fakeCloud.stagedFinalizes.push(uploadId);
        const indexes = Object.keys(upload.parts).map(Number).sort((a, b) => a - b);
        if (indexes.length !== upload.chunkCount) {
          return { ok: false, incomplete: true, receivedChunks: indexes.length };
        }
        const state = JSON.parse(indexes.map((index) => upload.parts[index].data).join(""));
        const revision = (window.__fakeCloud.remote?.revision ?? 0) + 1;
        window.__fakeCloud.remote = { found: true, revision, state };
        delete window.__fakeCloud.stagedUploads[uploadId];
        return { ok: true, conflict: false, revision, staged: true };
      } : undefined,
      async deleteAccount() {
        window.__fakeCloud.deleted = true;
        return { ok: true };
      },
      async submitFeedback(message, files, context, attachmentCompliance) {
        const feedback = {
          message,
          files: files.map((file) => ({
            name: file.name,
            size: file.size,
            type: file.type,
          })),
        };
        if (context) feedback.context = JSON.parse(JSON.stringify(context));
        if (attachmentCompliance) {
          feedback.attachmentCompliance = JSON.parse(
            JSON.stringify(attachmentCompliance),
          );
        }
        window.__fakeCloud.feedbacks.push(feedback);
        return { ok: true, id: "feedback-1" };
      },
    });
  }, {
    initialRemote: remote,
    persistedSession: options.session ?? null,
    loadStateDelayMs: options.loadStateDelayMs ?? 0,
    holdStateLoads: Boolean(options.holdStateLoads),
    getSessionFailures: options.getSessionFailures ?? 0,
    loadStateFailures: options.loadStateFailures ?? 0,
    deltaTransport: Boolean(options.deltaTransport),
    stagedTransport: Boolean(options.stagedTransport),
    stagedFailureIndex: options.stagedFailureIndex ?? null,
  });
}

async function openAccount(page) {
  if (await page.locator("#accountDialog").isVisible()) return;
  if (await page.locator("#dataPanel").isVisible()) {
    await page.locator("#dataBackButton").click();
  }
  await page.locator("#globalSettingsNavButton").click();
  await page.locator("#accountButton").click();
}

async function openData(page) {
  if (await page.locator("#dataPanel").isVisible()) return;
  if (await page.locator("#accountDialog").isVisible()) {
    await page.locator("#closeAccountButton").click();
  }
  await page.locator("#globalSettingsNavButton").click();
  await page.locator("#dataButton").click();
}

async function login(page, email = "learner@example.com") {
  await openAccount(page);
  await page.locator("#accountEmail").fill(email);
  await page.locator("#accountPassword").fill("password123");
  await page.locator("#accountSubmitButton").click();
}

test("a retried account script restores the authenticated scope before unlocking", async ({ page }) => {
  const local = makeState(45);
  local.introducedWords = ["act"];
  local.progress["act:v-1"] = { status: "mastered", lastSeenActual: "2026-09-27" };
  await installFakeCloud(page, { found: true, revision: 10, state: local }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.addInitScript(({ key, state }) => {
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: ACCOUNT_KEY, state: local });
  let requests = 0;
  await page.route("**/account.js?*", async (route) => {
    requests += 1;
    if (requests === 1) await route.abort("failed");
    else await route.continue();
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  const state = await page.evaluate(() => ({
    key: window.SenseVocabApp.getActiveStorageKey(),
    target: window.SenseVocabApp.getState().plan.dailyTarget,
    progress: window.SenseVocabApp.getState().progress["act:v-1"]?.status,
  }));
  expect(requests).toBe(2);
  expect(state).toEqual({ key: ACCOUNT_KEY, target: 45, progress: "mastered" });
});

test("account startup retains a learned tail even when the dirty flag was lost", async ({ page }) => {
  const remote = makeState(20);
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = { status: "mastered" };
  const local = JSON.parse(JSON.stringify(remote));
  local.introducedWords.push("ability");
  local.progress["ability:n-1"] = {
    status: "mastered", lastSeenActual: "2026-09-03", lastLearningDay: 20,
    updatedAt: "2026-09-03T12:00:00.000Z",
  };
  await installFakeCloud(page, { found: true, revision: 10, state: remote }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.addInitScript(({ key, local }) => {
    localStorage.setItem(key, JSON.stringify(local));
    localStorage.setItem("sense-vocab-cloud-sync-v1:user-1", JSON.stringify({ revision: 10, dirty: false }));
  }, { key: ACCOUNT_KEY, local });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await expect.poll(() => page.evaluate(() => window.SenseVocabApp.getState().progress["ability:n-1"]?.status)).toBe("mastered");
  await expect.poll(() => page.evaluate(() => window.__fakeCloud.remote.state.progress["ability:n-1"]?.status)).toBe("mastered");
});

test("account startup shows the authenticated local scope before a slow cloud read finishes", async ({ page }) => {
  const remote = makeState(20);
  const local = makeState(45);
  local.introducedWords = ["act"];
  local.progress["act:v-1"] = {
    status: "mastered",
    lastSeenActual: "2026-09-27",
    updatedAt: "2026-09-27T12:00:00.000Z",
  };
  await installFakeCloud(page, { found: true, revision: 10, state: remote }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
    loadStateDelayMs: 5000,
  });
  await page.addInitScript(({ key, state }) => {
    localStorage.setItem(key, JSON.stringify(state));
    window.__accountRootWritesBeforeReady = 0;
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (this === localStorage && name === key && !window.__accountReadyElapsed) {
        window.__accountRootWritesBeforeReady++;
      }
      return setItem.call(this, name, value);
    };
    window.addEventListener("sensevocab:account-ready", () => {
      window.__accountReadyElapsed = performance.now();
    }, { once: true });
  }, { key: ACCOUNT_KEY, state: local });

  await page.goto(APP_URL);
  await expect(page.locator("html")).toHaveAttribute("data-account-ready", "true", {
    timeout: 3000,
  });
  const startup = await page.evaluate(() => ({
    elapsed: window.__accountReadyElapsed,
    target: window.SenseVocabApp.getState().plan.dailyTarget,
    status: window.SenseVocabApp.getState().progress["act:v-1"]?.status,
    cloudReads: window.__fakeCloud.loadStateCalls,
  }));
  expect(startup.elapsed).toBeLessThan(3000);
  expect(startup.target).toBe(45);
  expect(startup.status).toBe("mastered");
  expect(await page.evaluate(() => window.__accountRootWritesBeforeReady)).toBe(0);
  expect(startup.cloudReads).toBe(1);
});

test("cloud state reads use the manifest byte count for determinate progress", async ({ page }) => {
  const remote = makeState(20);
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = { status: "mastered" };
  await installFakeCloud(page, {
    found: true,
    revision: 12,
    state: remote,
  }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);

  const progressInput = await page.evaluate(() => ({
    manifestCalls: window.__fakeCloud.loadStateManifestCalls,
    loadCalls: window.__fakeCloud.loadStateCalls,
    expectedBytes: window.__fakeCloud.loadStateExpectedBytes,
  }));
  expect(progressInput.manifestCalls).toBeGreaterThan(0);
  expect(progressInput.loadCalls).toBe(1);
  expect(progressInput.expectedBytes).toHaveLength(1);
  expect(progressInput.expectedBytes[0]).toBeGreaterThan(0);
});

test("large account changes upload as ordered sub-4MB delta chunks", async ({ page }) => {
  test.setTimeout(180000);
  const remote = makeState(20);
  await installFakeCloud(page, {
    found: true,
    revision: 20,
    state: remote,
  }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
    deltaTransport: true,
  });
  await page.addInitScript(({ key, state }) => {
    localStorage.setItem(key, JSON.stringify(state));
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem("sense-vocab-tutorial-complete-v1:user-1", "completed");
    localStorage.setItem(
      "sense-vocab-cloud-sync-v1:user-1",
      JSON.stringify({ revision: 20, dirty: false }),
    );
  }, { key: ACCOUNT_KEY, state: remote });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.waitForFunction(() => window.SenseVocabApp.isPersistenceSafe(), null, {
    timeout: 120000,
  });

  await page.evaluate(async () => {
    const app = window.SenseVocabApp;
    const next = app.getState();
    const vocabulary = await fetch("./data/vocabulary-index.json").then((response) => response.json());
    const book = vocabulary.books.find((entry) => entry.id === next.activeBookId);
    const progress = Object.fromEntries(book.entries.flatMap((entry) => {
      return entry.senseIds.map((senseId) => [
        `${entry.wordId}:${senseId}`,
        {
          status: "mastered",
          lastSeenActual: "2026-10-01",
          updatedAt: "2026-10-01T12:00:00.000Z",
          lastLearningDay: 1,
          transportPadding: "x".repeat(520),
        },
      ]);
    }));
    next.progress = progress;
    next.bookStates[next.activeBookId].progress = progress;
    app.replaceActiveState(next);
  });

  await page.locator("#globalSettingsNavButton").click();
  await page.locator("#dataButton").click();
  await expect(page.locator("#syncNowButton")).toBeVisible();
  await page.locator("#syncNowButton").click({ force: true });

  await expect.poll(
    () => page.evaluate(() => window.__fakeCloud.deltaSaves.length),
    { timeout: 120000 },
  ).toBeGreaterThan(1);
  const chunks = await page.evaluate(() => window.__fakeCloud.deltaSaves);
  expect(chunks.every((entry) => entry.bytes < 3500000)).toBe(true);
  expect(chunks.every((entry) => entry.patch.version === 1)).toBe(true);
  expect(chunks.map((entry) => entry.expectedRevision)).toEqual(
    chunks.map((_, index) => 20 + index),
  );
  expect(chunks.at(-1).bytes).toBeGreaterThan(0);
});

test("large staged uploads resume confirmed parts and finalize once", async ({ page }) => {
  test.setTimeout(180000);
  const remote = makeState(20);
  await installFakeCloud(page, {
    found: true,
    revision: 20,
    state: remote,
  }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
    stagedTransport: true,
    stagedFailureIndex: 1,
  });
  await page.addInitScript(({ key, state }) => {
    localStorage.setItem(key, JSON.stringify(state));
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem("sense-vocab-tutorial-complete-v1:user-1", "completed");
    localStorage.setItem(
      "sense-vocab-cloud-sync-v1:user-1",
      JSON.stringify({ revision: 20, dirty: false }),
    );
  }, { key: ACCOUNT_KEY, state: remote });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.waitForFunction(() => window.SenseVocabApp.isPersistenceSafe(), null, {
    timeout: 120000,
  });

  await page.evaluate(async () => {
    window.__fakeCloud.stagedFailureAsNetwork = true;
    const app = window.SenseVocabApp;
    const next = app.getState();
    const vocabulary = await fetch("./data/vocabulary-index.json").then((response) => response.json());
    const progress = Object.fromEntries(vocabulary.books
      .find((entry) => entry.id === next.activeBookId)
      .entries.flatMap((entry) => entry.senseIds.map((senseId) => [
        `${entry.wordId}:${senseId}`,
        {
          status: "mastered",
          lastSeenActual: "2026-10-01",
          updatedAt: "2026-10-01T12:00:00.000Z",
          lastLearningDay: 1,
          transportPadding: "x".repeat(520),
        },
      ])));
    next.progress = progress;
    next.bookStates[next.activeBookId].progress = progress;
    app.replaceActiveState(next);
  });

  await page.locator("#globalSettingsNavButton").click();
  await page.locator("#dataButton").click();
  await expect(page.locator("#syncNowButton")).toBeVisible();
  await page.locator("#syncNowButton").click();
  await expect.poll(
    () => page.evaluate(() => window.__fakeCloud.stagedFailureConsumed),
    { timeout: 120000 },
  ).toBe(true);

  const failure = await page.evaluate(() => {
    const events = JSON.parse(localStorage.getItem("sense-vocab-sync-diagnostics-v1:user-1") || "[]");
    return events.find((entry) => entry.operation === "cloud-operation-failed");
  });
  expect(failure.networkFailure).toBe(true);
  expect(failure.kind).toBe("save-state");
  expect(failure.phase).toMatch(/^正在上传本机记录分段 2\//);
  expect(failure.elapsedMs).toBeGreaterThanOrEqual(0);

  // The first attempt leaves the server session and the local cursor intact.
  // A second click must skip the already acknowledged first part.
  await expect(page.locator("#syncNowButton")).toBeVisible();
  await page.locator("#syncNowButton").click();
  await expect.poll(
    () => page.evaluate(() => window.__fakeCloud.stagedFinalizes.length),
    { timeout: 120000 },
  ).toBe(1);
  const result = await page.evaluate(() => ({
    parts: window.__fakeCloud.stagedParts,
    delta: window.__fakeCloud.deltaSaves,
    remoteRevision: window.__fakeCloud.remote.revision,
  }));
  expect(result.delta).toHaveLength(0);
  expect(result.remoteRevision).toBe(21);
  expect(result.parts.filter((part) => part.index === 0)).toHaveLength(1);
  expect(result.parts.length).toBeGreaterThan(2);
});

test("staged upload chunks preserve UTF-8 JSON when reassembled", async () => {
  const { compactStateUpload, splitStateUpload } = await import("./state-upload.mjs");
  const original = {
    activeBookId: "kaoyan",
    plan: { dailyTarget: 45 },
    progress: { "词义:测试": { status: "mastered", note: "中文内容".repeat(400) } },
  };
  const prepared = splitStateUpload(original, 1024);
  expect(prepared.chunks.length).toBeGreaterThan(1);
  expect(prepared.chunks.every((chunk) => chunk.bytes <= 1024)).toBe(true);
  expect(JSON.parse(prepared.chunks.map((chunk) => chunk.data).join("")))
    .toEqual(compactStateUpload(original));
});

test("timed-out cloud reads are aborted once without a blind retry", async ({ page }) => {
  await page.addInitScript(() => {
    window.__SENSE_VOCAB_ACCOUNT_REMOTE_STATE_TIMEOUT_MS__ = 100;
  });
  await installFakeCloud(page, {
    found: true,
    revision: 4,
    state: makeState(20),
  }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
    loadStateDelayMs: 2_000,
  });
  await page.goto(APP_URL);
  await waitForAccount(page);

  await expect.poll(async () => page.evaluate(() => {
    return window.__fakeCloud.loadStateCalls;
  })).toBe(1);
  await expect.poll(async () => page.evaluate(() => {
    return window.__fakeCloud.activeLoadStateCalls;
  })).toBe(0);
  const calls = await page.evaluate(() => ({
    aborted: window.__fakeCloud.abortedLoadStateCalls,
    maxActive: window.__fakeCloud.maxActiveLoadStateCalls,
  }));
  expect(calls).toEqual({ aborted: 1, maxActive: 1 });
});

test("a transient session read failure is retried without leaving the user in guest mode", async ({ page }) => {
  const remote = makeState(28);
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = { status: "mastered" };
  await installFakeCloud(page, {
    found: true,
    revision: 4,
    state: remote,
  }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
    getSessionFailures: 1,
  });
  await page.goto(APP_URL);
  await waitForAccount(page);

  expect(await page.evaluate(() => window.SenseVocabApp.getActiveStorageKey()))
    .toBe(STORAGE_KEY);
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect.poll(async () => (
    page.evaluate((key) => window.SenseVocabApp.getActiveStorageKey() === key, ACCOUNT_KEY)
  )).toBe(true);
  await expect.poll(async () => (
    page.evaluate(() => document.querySelector("#accountButton")?.getAttribute("aria-label"))
  )).toBe("账户，已登录");
  expect(await page.evaluate(() => window.__fakeCloud.getSessionFailures)).toBe(0);
});

test("a failed cloud read keeps guest progress and exposes a read-only comparison path", async ({ page }) => {
  const remote = makeState(40);
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = {
    status: "review",
    lastSeenActual: "2026-09-28",
    updatedAt: "2026-09-28T12:00:00.000Z",
  };
  const guest = makeState(45);
  guest.introducedWords = ["act", "ability"];
  guest.progress["act:v-1"] = {
    status: "review",
    lastSeenActual: "2026-09-28",
    updatedAt: "2026-09-28T12:00:00.000Z",
  };
  guest.progress["ability:n-1"] = {
    status: "mastered",
    lastSeenActual: "2026-09-29",
    updatedAt: "2026-09-29T12:00:00.000Z",
  };
  guest.activityLog["2026-09-29"] = {
    newWords: ["ability"],
    reviewWords: [],
    newCount: 1,
    reviewCount: 0,
  };
  await installFakeCloud(page, {
    found: true,
    revision: 6,
    state: remote,
  }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
    // The client now makes one authoritative request per read. Leave one
    // failed request for the startup path, then let the explicit comparison
    // verify the recovery path.
    loadStateFailures: 1,
  });
  await page.addInitScript(({ key, state }) => {
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: guest });
  await page.goto(APP_URL);
  await waitForAccount(page);

  await expect(page.locator("#dataPanel")).toBeVisible();
  await expect(page.locator("#dataMessage")).toContainText("云端暂不可读");
  await expect(page.locator("#recoverGuestDataButton")).toBeEnabled();
  expect(await page.evaluate(() => ({
    activeKey: window.SenseVocabApp.getActiveStorageKey(),
    guestRoot: window.SenseVocabApp.getGuestState(),
    accountWords: window.SenseVocabApp.getState().introducedWords,
  }))).toMatchObject({
    activeKey: ACCOUNT_KEY,
    guestRoot: {
      bookStates: {
        kaoyan: {
          introducedWords: ["act", "ability"],
        },
      },
    },
    accountWords: [],
  });

  await page.locator("#compareDataButton").click();
  await expect(page.locator("#dataComparison")).toBeVisible();
  await expect(page.locator("#dataComparisonStatus")).toContainText("已学");
  await expect(page.locator("#resolveDataDifferenceButton")).toBeVisible();
});

test("cloud comparison includes the top-level active book from compact transport", async ({ page }) => {
  const remote = makeState(55);
  remote.activeBookId = "kaoyan";
  remote.bookStates = {
    ielts: makeState(18),
  };
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = { status: "mastered" };
  remote.progress["act:v-2"] = { status: "review" };
  remote.activityLog["2026-10-04"] = {
    newWords: ["act"],
    reviewWords: [],
    newCount: 1,
    reviewCount: 0,
    target: 55,
  };

  await installFakeCloud(page, {
    found: true,
    revision: 9,
    state: remote,
    updatedAt: "2026-10-04T04:43:16.000Z",
  }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.evaluate(() => {
    const local = window.SenseVocabApp.getState();
    const activeBookId = local.activeBookId;
    const inactiveBooks = Object.fromEntries(
      Object.entries(local.bookStates).filter(([bookId]) => bookId !== activeBookId),
    );
    window.__fakeCloud.remote.state = {
      ...local.bookStates[activeBookId],
      schemaVersion: local.schemaVersion,
      activeBookId,
      bookStates: inactiveBooks,
    };
  });
  await openData(page);
  await page.locator("#compareDataButton").click();

  await expect(page.locator("#dataComparison")).toBeVisible();
  await expect(page.locator("#dataCloudRecordSummary")).toContainText("1已学单词");
  await expect(page.locator("#dataCloudRecordSummary")).toContainText("1掌握义项");
  await expect(page.locator("#dataCloudRecordSummary")).toContainText("1待巩固义项");
  await expect(page.locator("#dataCloudRecordSummary")).toContainText("1学习天数");
  await expect(page.locator("#dataCloudRecordPlan")).toContainText("考研词汇：每天 55 词");
  await expect(page.locator("#dataComparisonStatus")).toHaveText(
    "本机账户记录与云端记录一致。",
  );
  await expect(page.locator("#resolveDataDifferenceButton")).toBeHidden();
});

test("data comparison detects progress differences in an inactive book", async ({ page }) => {
  await installFakeCloud(page, { found: true, revision: 10, state: makeState(3) }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.waitForFunction(() => window.__fakeCloud.activeLoadStateCalls === 0);
  await openData(page);
  await page.evaluate(() => {
    const remote = window.SenseVocabApp.getState();
    remote.bookStates.ielts.progress["act:v-1"] = { status: "mastered" };
    remote.bookStates.ielts.introducedWords = ["act"];
    window.__fakeCloud.remote.state = remote;
  });
  await page.locator("#compareDataButton").click();
  await expect(page.locator("#dataComparison")).toBeVisible();
  await expect(page.locator("#resolveDataDifferenceButton")).toBeVisible();
  await expect(page.locator("#dataComparisonStatus")).not.toContainText("记录一致");
});

test("manual sync applies cloud updates in an inactive book", async ({ page }) => {
  await installFakeCloud(page, { found: true, revision: 10, state: makeState(3) }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.waitForFunction(() => window.__fakeCloud.activeLoadStateCalls === 0);
  await openData(page);
  await page.evaluate(() => {
    const remote = window.SenseVocabApp.getState();
    remote.bookStates.ielts.progress["act:v-1"] = { status: "mastered" };
    remote.bookStates.ielts.introducedWords = ["act"];
    window.__fakeCloud.remote.state = remote;
    window.__fakeCloud.remote.revision += 1;
  });
  await page.locator("#syncNowButton").click();
  await expect(page.locator("#syncNowButton")).toBeEnabled();
  expect(await page.evaluate(() => window.SenseVocabApp.getState().bookStates.ielts.progress["act:v-1"]?.status))
    .toBe("mastered");
});

test("data comparison is invalidated when the account signs out", async ({ page }) => {
  await installFakeCloud(page, { found: true, revision: 10, state: makeState(3) }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await openData(page);
  await page.locator("#compareDataButton").click();
  await expect(page.locator("#dataComparison")).toBeVisible();
  await page.evaluate(() => {
    window.__fakeCloud.session = null;
    window.__fakeCloud.authCallback("SIGNED_OUT", null);
  });
  await expect(page.locator("#dataComparison")).toBeHidden();
  await expect(page.locator("#dataAccountState")).toHaveText("游客");
});

test("invalid data imports report the error on the visible data page", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await waitForAccount(page);
  await openData(page);
  await page.locator("#importDataInput").setInputFiles({ name: "invalid.json", mimeType: "application/json",
    buffer: Buffer.from("{") });
  await expect(page.locator("#dataMessage")).toHaveClass(/is-error/);
  await expect(page.locator("#dataMessage")).not.toHaveText("");
  await expect(page.locator("#dataPanel")).toBeVisible();
});

test("large learning history remains durable under a local storage quota", async ({ page }) => {
  const keys = require("../data/vocabulary-bundle.json").books.find((book) => book.id === "kaoyan")
    .entries.flatMap((entry) => entry.senseIds.map((id) => `${entry.wordId}:${id}`)).slice(0, 4000);
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await waitForAccount(page);
  const result = await page.evaluate((keys) => {
    const app = window.SenseVocabApp;
    const candidate = app.getState();
    const scope = candidate.bookStates[candidate.activeBookId];
    scope.progress = Object.fromEntries(keys.map((key) => [
      key, { status: "mastered", firstSeen: "2026-09-03", lastSeen: "2026-09-18", updatedAt: "2026-09-18T12:00:00.000Z", hits: 3, misses: 0 },
    ]));
    Object.assign(candidate, scope);
    const originalSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key === app.getActiveStorageKey() && value.length > 600000) throw new DOMException("quota", "QuotaExceededError");
      return originalSet.call(this, key, value);
    };
    try {
      const persisted = app.replaceActiveState(candidate);
      const restored = app.decodeStorageValue(localStorage.getItem(app.getActiveStorageKey()));
      return { persisted, count: Object.keys(restored.progress).length, tail: restored.progress[keys.at(-1)], size: localStorage.getItem(app.getActiveStorageKey()).length };
    } finally { Storage.prototype.setItem = originalSet; }
  }, keys);
  expect(result.persisted).toBe(true);
  expect(result.count).toBe(4000);
  expect(result.tail.status).toBe("mastered");
  expect(result.size).toBeLessThan(600000);
  await page.reload();
  await waitForAccount(page);
  expect(await page.evaluate((key) => window.SenseVocabApp.getState().progress[key]?.status, keys.at(-1)))
    .toBe("mastered");
});

test("quota compaction preserves account journals and snapshot envelopes", async ({ page }) => {
  const keys = require("../data/vocabulary-index.json").books.find((book) => book.id === "kaoyan")
    .entries.flatMap((entry) => entry.senseIds.map((id) => `${entry.wordId}:${id}`)).slice(0, 2400);
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await waitForAccount(page);
  const result = await page.evaluate(({ accountKey, keys }) => {
    const app = window.SenseVocabApp;
    app.activateAccount("user-1", app.getState());
    const progress = Object.fromEntries(keys.map((key) => [key, {
      status: "mastered", lastSeenActual: "2026-10-17", updatedAt: "2026-10-17T12:00:00.000Z",
    }]));
    const journalKey = `${accountKey}:learning-journal-v1:`;
    const journal = { version: 1, sequence: 7, bookId: "kaoyan", progress };
    const snapshotId = "kaoyan:2026-10-16";
    const snapshotKey = `${accountKey}:dashboard-snapshot-v1:kaoyan:${encodeURIComponent(snapshotId)}`;
    const snapshot = { bookId: "kaoyan", snapshotId, snapshot: {
      id: snapshotId, bookId: "kaoyan", date: "2026-10-16",
      statuses: Object.fromEntries(keys.map((key) => [key, "review"])),
      enteredAt: Object.fromEntries(keys.map((key) => [key, "2026-10-01T12:00:00.000Z"])),
    } };
    const extensionKey = `${accountKey}:unrecognized-extension-v1:test`;
    const extension = JSON.stringify({ futureRecord: progress });
    localStorage.setItem(journalKey, JSON.stringify(journal));
    localStorage.setItem(snapshotKey, JSON.stringify(snapshot));
    localStorage.setItem(extensionKey, extension);
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function failRootCommit(key, value) {
      if (key === accountKey) throw new DOMException("Account root quota exceeded", "QuotaExceededError");
      return setItem.call(this, key, value);
    };
    let persisted;
    try {
      persisted = app.replaceActiveState(app.getState(), { notify: false });
      app.replaceActiveState(app.getState(), { notify: false });
    }
    finally { Storage.prototype.setItem = setItem; }
    return { persisted,
      journal: app.decodeStorageValue(localStorage.getItem(journalKey)), expectedJournal: journal,
      snapshot: app.decodeStorageValue(localStorage.getItem(snapshotKey)), expectedSnapshot: snapshot,
      extensionUnchanged: localStorage.getItem(extensionKey) === extension };
  }, { accountKey: ACCOUNT_KEY, keys });
  expect(result.persisted).toBe(false);
  expect(result.journal).toEqual(result.expectedJournal);
  expect(result.snapshot).toEqual(result.expectedSnapshot);
  expect(result.extensionUnchanged).toBe(true);
});

test("compact cloud roots retain active-book learning evidence", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await waitForAccount(page);
  const evidence = await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const compact = {
      schemaVersion: 2, activeBookId: "kaoyan", bookStates: { ielts: { progress: {} } },
      progress: { "act:v-1": { status: "mastered" } },
    };
    return { active: app.hasLearningData(compact),
      inactive: app.hasLearningData({ ...compact, progress: {}, bookStates: { ielts: { progress: compact.progress } } }),
      empty: app.hasLearningData({ ...compact, progress: {} }) };
  });
  expect(evidence).toEqual({ active: true, inactive: true, empty: false });
});

test("guest conflict merge accepts compact cloud roots and verifies both sides", async ({ page }) => {
  const remote = { ...makeState(3), schemaVersion: 2, activeBookId: "kaoyan",
    bookStates: { ielts: makeState(3) } };
  remote.bookStates.ielts.plan = null;
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = { status: "mastered", lastSeenActual: "2026-10-16" };
  remote.activityLog["2026-10-16"] = { newWords: ["act"], reviewWords: [], target: 3, baseCompleted: true };
  const guest = makeState(3);
  guest.introducedWords = ["abandon"];
  guest.progress["abandon:v-1"] = { status: "review", lastSeenActual: "2026-10-17" };
  guest.activityLog["2026-10-17"] = { newWords: ["abandon"], reviewWords: [], target: 3, baseCompleted: true };
  await installFakeCloud(page, { found: true, revision: 12, state: remote });
  await page.goto(APP_URL);
  await page.evaluate(({ storageKey, guest }) => {
    localStorage.clear();
    localStorage.setItem(storageKey, JSON.stringify(guest));
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem("sense-vocab-tutorial-complete-v1:user-1", "completed");
  }, { storageKey: STORAGE_KEY, guest });
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountConflictView")).toBeVisible();
  await page.evaluate(() => {
    window.__mergeProgress = [];
    new MutationObserver(() => {
      const label = document.querySelector("#syncProgressLabel").textContent;
      const bar = document.querySelector("#syncProgressBar");
      if (/合并/.test(label)) window.__mergeProgress.push({ label, value: bar.getAttribute("aria-valuenow") });
    }).observe(document.querySelector("#syncProgress"), { subtree: true, childList: true, attributes: true });
  });
  await page.locator("#mergeStateButton").click();
  await expect.poll(() => page.evaluate(() => window.__fakeCloud.saves.length), { timeout: 6000 }).toBeGreaterThan(0);
  await expect(page.locator("#syncProgressLabel")).toHaveText("两端记录已合并并核验保存");
  await expect(page.locator("#syncProgress")).toBeVisible();
  await expect(page.locator("#syncProgressText")).toHaveText("100.00%");
  const result = await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const remote = window.__fakeCloud.remote.state;
    const active = remote.bookStates?.[remote.activeBookId] ?? remote;
    const local = app.getState();
    return { remoteAct: active.progress["act:v-1"]?.status,
      remoteAbandon: active.progress["abandon:v-1"]?.status,
      dates: Object.keys(active.activityLog), persisted: app.isActiveStatePersisted(),
      localAct: local.progress["act:v-1"]?.status, localAbandon: local.progress["abandon:v-1"]?.status };
  });
  expect(result).toMatchObject({ remoteAct: "mastered", remoteAbandon: "review",
    localAct: "mastered", localAbandon: "review", persisted: true });
  expect(result.dates).toEqual(expect.arrayContaining(["2026-10-16", "2026-10-17"]));
  const progress = await page.evaluate(() => window.__mergeProgress);
  expect(progress.some((entry) => /合并账户与云端 \d+\/\d+ 条记录/.test(entry.label) && entry.value !== null)).toBe(true);
  expect(progress.some((entry) => /合并两端记录 \d+\/\d+ 条记录/.test(entry.label) && entry.value !== null)).toBe(true);
});

test("quota pressure keeps other account backup bases intact and scoped", async ({ page }) => {
  await installFakeCloud(page, { found: false }, {});
  await page.goto(APP_URL);
  await waitForAccount(page);
  const result = await page.evaluate(async ({ key, original }) => {
    localStorage.setItem(key, original);
    queueLearningJournalFallback(key, { version: 1, sequence: 1 });
    await window.SenseVocabApp.flushLearningJournalBackup();
    compactKnownStateCaches();
    return {
      intact: localStorage.getItem(key) === original,
      durable: window.SenseVocabApp.getLearningJournalStorageStatus().activeBackupDurable,
    };
  }, { key: ACCOUNT_KEY + "-other", original: JSON.stringify(makeState(3), null, 2) });
  expect(result).toEqual({ intact: true, durable: false });
  await expect(page.locator("#journalStatus")).toHaveText("");
  const messages = await page.evaluate(async () => {
    const key = window.SenseVocabApp.getActiveStorageKey();
    const label = document.querySelector("#journalStatus");
    learningJournalFallbackStore = {
      ...learningJournalFallbackStore,
      async set() { throw new Error("test failure"); },
    };
    queueLearningJournalFallback(key, { version: 1, sequence: 2 });
    const pending = label.textContent;
    await window.SenseVocabApp.flushLearningJournalBackup();
    return [pending, label.textContent];
  });
  expect(messages[0]).toContain("正在保存");
  expect(messages[1]).toContain("立即导出");
});

test("quota-blocked account rounds survive cold reopens and sync the recovered tail", async ({ page, context }) => {
  test.setTimeout(120000);
  const remote = { found: true, revision: 10, state: makeState(3) };
  const options = { session: { user: { id: "user-1", email: "learner@example.com" } } };
  await context.addInitScript(() => {
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem("sense-vocab-tutorial-complete-v1:user-1", "completed");
  });
  await installFakeCloud(page, remote, options);
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.waitForFunction(() => window.SenseVocabApp.getActiveStorageKey().endsWith(":account:user-1"));
  const blockAccountWrites = (key) => {
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function accountStorageFull(name, value) {
      if (!window.__allowLearningWrites && (name === key || name === `${key}:learning-journal-v1:`)) {
        throw new DOMException("Account learning storage is full", "QuotaExceededError");
      }
      return setItem.call(this, name, value);
    };
  };
  await context.addInitScript(blockAccountWrites, ACCOUNT_KEY);
  await page.evaluate(blockAccountWrites, ACCOUNT_KEY);
  let current = page;
  const completedWords = [];
  for (let round = 0; round < 2; round += 1) {
    await waitForAccount(current);
    await current.locator("#startStudyButton").click();
    await expect(current.locator("#queueProgress")).toHaveText(`${round + 1} / 3`);
    completedWords.push(await current.locator("#wordText").textContent());
    await current.locator("#revealButton").click();
    await expect(current.locator("#senseArea")).toBeVisible();
    await current.locator("#nextButton").click();
    await expect(current.locator("#nextButton")).toHaveText("下一词");
    await current.locator("#nextButton").click();
    await expect(current.locator("#queueProgress")).toHaveText(`${round + 2} / 3`);
    await current.evaluate(() => window.dispatchEvent(new Event("pagehide")));
    await current.evaluate(() => window.SenseVocabApp.flushLearningJournalBackup());
    expect(await current.evaluate(() =>
      window.SenseVocabApp.getLearningJournalStorageStatus().activeBackupDurable
    )).toBe(true);
    await expect(current.locator("#journalStatus")).toHaveText(/已存入本机备用日志/);
    await expect.poll(() => current.evaluate(async (key) => {
      const store = window.SenseVocabDurableStorage.createIndexedDbBackend({
        databaseName: "sense-vocab-learning-journal-v1", storeName: "journals",
      });
      return (await store.get(key))?.journal?.session?.currentIndex;
    }, ACCOUNT_KEY)).toBe(round + 1);
    await current.close();
    current = await context.newPage();
    await installFakeCloud(current, remote, options);
    await current.goto(APP_URL);
  }
  await waitForAccount(current);
  await current.locator("#startStudyButton").click();
  await expect(current.locator("#queueProgress")).toHaveText("3 / 3");
  await expect(current.locator("#wordText")).not.toHaveText("本轮已完成");
  await current.evaluate(() => { window.__allowLearningWrites = true; });
  await current.locator("#exitStudyButton").click();
  await current.locator("#returnHomeButton").click();
  await expect(current.locator("#homePanel")).toBeVisible();
  await openData(current);
  await current.locator("#syncNowButton").click();
  await expect(current.locator("#syncNowButton")).toBeEnabled();
  await expect.poll(() => current.evaluate((words) => {
    const remote = window.__fakeCloud.remote.state;
    const scope = remote.bookStates?.[remote.activeBookId] ?? remote;
    return words.every((word) => scope.activityLog[window.SenseVocabApp.getState().session.activePlanDate]?.newWords?.includes(word));
  }, completedWords), { timeout: 15000 }).toBe(true);
  const persistence = await current.evaluate((key) => {
    const app = window.SenseVocabApp;
    const persisted = app.isActiveStatePersisted();
    if (persisted) return { persisted };
    const raw = app.decodeStorageValue(localStorage.getItem(key));
    const root = app.getState();
    const stored = raw.bookStates?.[raw.activeBookId] ?? raw;
    const live = root.bookStates[root.activeBookId];
    const differences = [];
    const compare = (left, right, path = "") => {
      if (differences.length >= 40 || JSON.stringify(left) === JSON.stringify(right)) return;
      if (left && right && typeof left === "object" && typeof right === "object") {
        new Set([...Object.keys(left), ...Object.keys(right)]).forEach((name) => {
          if (!["dashboardSnapshots", "view", "wordBrowse", "bookStates", "schemaVersion", "activeBookId"].includes(name)) compare(left[name], right[name], `${path}.${name}`);
        });
      } else differences.push({ path, stored: left, live: right });
    };
    compare(stored, live);
    return { persisted, differences,
      diagnostics: JSON.parse(localStorage.getItem("sense-vocab-sync-diagnostics-v1:user-1") || "[]"),
      message: document.querySelector("#dataMessage").textContent };
  }, ACCOUNT_KEY);
  if (!persistence.persisted) {
    const fs = require("node:fs");
    fs.mkdirSync(".op-cache/evidence/account-recovery-20261017", { recursive: true });
    fs.writeFileSync(".op-cache/evidence/account-recovery-20261017/quota-recovery-debug.json", JSON.stringify(persistence, null, 2));
  }
  await current.reload();
  await waitForAccount(current);
  const recovered = await current.evaluate(() => window.SenseVocabApp.getState());
  expect(recovered.session.currentIndex).toBe(2);
  expect(recovered.activityLog[recovered.session.activePlanDate].newWords).toEqual(expect.arrayContaining(completedWords));
  expect(persistence.persisted || persistence.differences.length === 0).toBe(true);
});

test("a cooperative manual merge cannot replace a newly started learning round", async ({ page }) => {
  const remote = makeState(3);
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = { status: "mastered", lastSeenActual: "2026-10-16" };
  remote.activityLog["2026-10-16"] = { newWords: ["act"], reviewWords: [], target: 3, baseCompleted: true };
  const guest = makeState(3);
  guest.introducedWords = ["ability"];
  guest.progress["ability:n-1"] = { status: "mastered", lastSeenActual: "2026-10-17" };
  guest.activityLog["2026-10-17"] = { newWords: ["ability"], reviewWords: [], target: 3, baseCompleted: true };
  await installFakeCloud(page, { found: true, revision: 12, state: remote });
  await page.goto(APP_URL);
  await page.evaluate(({ key, guest }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(guest));
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem("sense-vocab-tutorial-complete-v1:user-1", "completed");
  }, { key: STORAGE_KEY, guest });
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountConflictView")).toBeVisible();
  await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const merge = app.mergeStatesAsync;
    app.mergeStatesAsync = async (...args) => {
      window.__mergeEntered = true;
      await new Promise((resolve) => { window.__releaseManualMerge = resolve; });
      return merge(...args);
    };
  });
  await page.locator("#mergeStateButton").click();
  await page.waitForFunction(() => window.__mergeEntered === true);
  await page.locator("#dataBackButton").click();
  await page.locator("#globalHomeNavButton").click();
  await page.locator("#startStudyButton").click();
  const word = await page.locator("#wordText").textContent();
  await page.evaluate(() => window.__releaseManualMerge());
  await expect(page.locator("#dataMessage")).toContainText("学习轮次已经变化");
  await expect(page.locator("#studyPanel")).toBeVisible();
  await expect(page.locator("#wordText")).not.toHaveText("本轮已完成");
  expect(await page.evaluate(() => window.__fakeCloud.saves.length)).toBe(0);
});

test("learning recorded during the startup cloud read survives reconciliation", async ({ page }) => {
  const remote = makeState(20);
  remote.introducedWords = ["act"];
  remote.progress["act:v-1"] = { status: "mastered" };
  await installFakeCloud(page, { found: true, revision: 10, state: remote }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
    loadStateDelayMs: 1500,
  });
  await page.goto(APP_URL);
  await page.waitForFunction(() => window.__fakeCloud.loadStateCalls > 0);
  await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const next = app.getState();
    const scope = next.bookStates[next.activeBookId];
    scope.introducedWords.push("ability");
    scope.progress["ability:n-1"] = { status: "mastered", updatedAt: new Date().toISOString() };
    Object.assign(next, scope);
    app.replaceActiveState(next, { notify: false });
  });
  await waitForAccount(page);
  await expect.poll(() => page.evaluate(() => window.__fakeCloud.remote.state.progress["ability:n-1"]?.status))
    .toBe("mastered");
  expect(await page.evaluate(() => window.SenseVocabApp.getState().progress["ability:n-1"]?.status))
    .toBe("mastered");
});

test("cloud uploads omit identical supplemental mirrors without changing decoded state", async ({ page }) => {
  const { compactStateUpload } = await import("./state-upload.mjs");
  await page.goto(APP_URL);
  await waitForAccount(page);
  const original = await page.evaluate(() => {
    const candidate = window.SenseVocabApp.getState();
    const active = candidate.bookStates[candidate.activeBookId];
    active.dashboardEvents = { event: { senseId: "act:v-1", from: "review", to: "mastered" } };
    active.confusionLinks = { "act|action": { left: "act", right: "action" } };
    Object.assign(candidate, active);
    return candidate;
  });
  const payload = compactStateUpload(original);
  expect(payload).not.toHaveProperty("dashboardEvents");
  expect(payload).toHaveProperty("bookStates");
  const signatures = await page.evaluate(({ original, payload }) => [
    window.SenseVocabApp.stateSignature(original), window.SenseVocabApp.stateSignature(payload),
  ], { original, payload });
  expect(signatures[0]).toBe(signatures[1]);
  expect(original).toHaveProperty("dashboardEvents");
  const detached = await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const candidate = app.getState();
    const scope = candidate.bookStates[candidate.activeBookId];
    const sharedMirror = candidate.dashboardSnapshots === scope.dashboardSnapshots;
    candidate.progress["act:v-1"] = { status: "mastered" };
    return { sharedMirror, liveChanged: app.getState().progress["act:v-1"]?.status === "mastered" };
  });
  expect(detached).toEqual({ sharedMirror: true, liveChanged: false });
});

test("a localStorage quota error does not abort an authenticated cloud sync", async ({ page }) => {
  await page.addInitScript(() => {
    const nativeSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function setItemWithQuota(key, value) {
      if (
        window.__forceAccountQuota && (
          String(key).includes(":account:") ||
          String(key).startsWith("sense-vocab-cloud-sync-v1:")
        )
      ) {
        throw new DOMException("The quota has been exceeded.", "QuotaExceededError");
      }
      return nativeSetItem.call(this, key, value);
    };
  });
  await installFakeCloud(page, {
    found: true,
    revision: 1,
    state: makeState(20),
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();
  await expect(page.locator("#accountSyncStatus")).toHaveText("云端记录已同步");
  await page.locator("#closeAccountButton").click();
  await page.locator("#globalHomeNavButton").click();

  await page.evaluate(() => {
    window.__forceAccountQuota = true;
  });
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("27");
  await page.locator("#savePlanButton").click();

  await expect(page.locator("#todayNewCount")).toHaveText("27");
  expect(await page.evaluate(() => window.SenseVocabApp.isActiveStatePersisted())).toBe(false);
  await expect.poll(() => page.evaluate(() => {
    return window.__fakeCloud.remote?.state?.plan?.dailyTarget ?? null;
  })).toBe(27);
  await expect.poll(() => page.evaluate(() => {
    return window.__fakeCloud.saves.at(-1)?.state?.plan?.dailyTarget ?? null;
  })).toBe(27);
  await openAccount(page);
  await expect(page.locator("#accountStorageCard")).toHaveCount(0);
});

test("guest mode remains the default when cloud credentials are absent", async ({ page }) => {
  await page.addInitScript(() => {
    window.SENSE_VOCAB_CLOUD_CONFIG = {
      supabaseUrl: "",
      supabaseAnonKey: "",
    };
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await expect(page.locator("#accountHomeStatus")).toHaveCount(0);
  await expect(page.locator("#accountButton")).toHaveAttribute(
    "aria-label",
    "账户，游客",
  );
  await openAccount(page);
  await expect(page.locator("#accountStateBadge")).toHaveText("游客");
  await expect(page.locator("#accountMessage")).toContainText("云端账户尚未配置");
  await expect(page.locator("#accountSubmitButton")).toBeDisabled();
});

test("account page does not expose an unreliable local storage capacity estimate", async ({ page }) => {
  await page.addInitScript(() => {
    window.__storageEstimateCalls = 0;
    Object.defineProperty(navigator, "storage", {
      configurable: true,
      value: {
        estimate: async () => {
          window.__storageEstimateCalls += 1;
          return {
            usage: 25 * 1024 * 1024,
            quota: 100 * 1024 * 1024,
          };
        },
      },
    });
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await openAccount(page);
  await expect(page.locator("#accountDialog")).toBeVisible();
  await expect(page.locator("#accountDialog")).toHaveClass(/is-modal-open/);
  await expect(page.locator("#accountStorageCard")).toHaveCount(0);
  expect(await page.evaluate(() => window.__storageEstimateCalls)).toBe(0);

  for (const viewport of [
    { width: 1100, height: 850 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    const layout = await page.evaluate(() => {
      const dialog = document.querySelector(".account-dialog").getBoundingClientRect();
      return {
        documentOverflow: document.documentElement.scrollWidth > window.innerWidth,
        dialogFitsViewport: dialog.left >= 0 && dialog.right <= window.innerWidth,
      };
    });
    expect(layout.documentOverflow).toBe(false);
    expect(layout.dialogFitsViewport).toBe(true);
  }
});

test("data repair rebuilds derived history and keeps settings controls aligned", async ({ page }) => {
  await page.addInitScript(() => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        super(...(args.length ? args : ["2026-09-30T12:00:00+08:00"]));
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.clear();
  });
  await page.goto(APP_URL);
  await waitForAccount(page);

  await page.evaluate(() => {
    const next = window.SenseVocabApp.getState();
    const scope = next.bookStates[next.activeBookId];
    scope.introducedWords = ["ability"];
    scope.progress["ability:n-1"] = {
      status: "mastered",
      firstSeenActual: "2026-09-29",
      lastSeenActual: "2026-09-29",
      masteredOnActual: "2026-09-29",
      statusEnteredAt: "2026-09-29T12:00:00+08:00",
      updatedAt: "2026-09-29T12:00:00+08:00",
    };
    scope.activityLog = {};
    scope.dashboardEvents = {};
    scope.dashboardSnapshots = {};
    window.SenseVocabApp.replaceActiveState(next, {
      notify: false,
      stampSync: false,
    });
  });

  await page.locator("#globalSettingsNavButton").click();
  await expect(page.locator(".settings-action-copy small")).toHaveCount(0);
  const settingAlignment = await page.evaluate(() => {
    const account = document.querySelector("#accountButton strong").getBoundingClientRect();
    const notifications = document.querySelector("#notificationsButton strong").getBoundingClientRect();
    return Math.abs(account.left - notifications.left);
  });
  expect(settingAlignment).toBeLessThan(1);

  await page.locator("#dataButton").click();
  await page.locator("#repairDataButton").click();
  await expect(page.locator("#dataMessage")).toContainText("已按当前学习记录重建");
  const repaired = await page.evaluate(() => {
    const root = window.SenseVocabApp.getState();
    const scope = root.bookStates[root.activeBookId];
    return {
      activity: scope.activityLog["2026-09-29"],
      snapshot: scope.dashboardSnapshots[`${root.activeBookId}:2026-09-29`],
    };
  });
  expect(repaired.activity.newWords).toContain("ability");
  expect(repaired.snapshot.statuses["ability:n-1"]).toBe("mastered");

  const actionWidths = await page.evaluate(() => {
    return ["syncNowButton", "repairDataButton", "dataBackButton"].map((id) => (
      document.querySelector(`#${id}`).getBoundingClientRect().width
    ));
  });
  expect(Math.max(...actionWidths) - Math.min(...actionWidths)).toBeLessThan(1);
});

test("registration uses one email, one password, and an emailed OTP", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await openAccount(page);
  await page.locator("#accountRegisterTab").click();
  await expect(page.locator("#accountEmailConfirmField")).toHaveCount(0);
  await expect(page.locator("#accountPasswordConfirmField")).toHaveCount(0);
  await expect(page.locator("#invitationCodeField")).toBeVisible();

  await page.locator("#accountEmail").fill("learner@example.com");
  await page.locator("#accountPassword").fill("password123");
  await page.locator("#registerTermsConsent").check();
  await page.locator("#registerCrossBorderConsent").check();
  await page.locator("#registerAgeConsent").check();
  await page.locator("#invitationCode").fill("a1b2c3d4e5f6");
  await page.locator("#accountSubmitButton").click();
  await expect.poll(async () => page.evaluate(() => window.__fakeCloud.signUps.length))
    .toBe(1);
  expect(await page.evaluate(() => window.__fakeCloud.signUps[0])).toEqual({
    email: "learner@example.com",
    password: "password123",
    invitationCode: "A1B2C3D4E5F6",
  });
  await expect(page.locator("#accountOtpField")).toBeVisible();
  await expect(page.locator("#accountEmail")).toHaveAttribute("readonly", "");
  await expect(page.locator("#accountPasswordField")).toBeHidden();
  await expect(page.locator("#accountMessage")).toContainText("10 分钟");
  await page.locator("#accountOtp").fill("123456");
  await page.locator("#accountSubmitButton").click();
  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.signupOtpVerifications);
  }).toEqual([{ email: "learner@example.com", token: "123456" }]);
  await expect(page.locator("#registrationWelcomeDialog")).toBeVisible();
  await expect(page.locator("#registrationWelcomeMessage")).toHaveText(
    "恭喜你成为第 42 位注册用户",
  );
});

test("password recovery verifies an email OTP before changing the password", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await openAccount(page);
  await page.locator("#forgotPasswordButton").click();
  await expect(page.locator("#accountPasswordField")).toBeHidden();
  await page.locator("#accountEmail").fill("learner@example.com");
  await page.locator("#accountSubmitButton").click();
  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.recoveryRequests);
  }).toEqual(["learner@example.com"]);

  await expect(page.locator("#accountOtpField")).toBeVisible();
  await expect(page.locator("#accountPasswordField")).toBeVisible();
  await expect(page.locator("#accountPasswordLabel")).toHaveText("新密码");
  await page.locator("#accountOtp").fill("654321");
  await page.locator("#accountPassword").fill("new-password-123");
  await page.locator("#accountSubmitButton").click();

  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.recoveryOtpVerifications);
  }).toEqual([{ email: "learner@example.com", token: "654321" }]);
  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.passwordUpdates);
  }).toEqual(["new-password-123"]);
  await expect(page.locator("#accountStateBadge")).toHaveText("已登录");
});

test("account membership, invite code, and two-way notifications are visible without duplicate menu entries", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await expect(page.locator("#accountMembershipExpiry")).toContainText("2027");
  await expect(page.locator("#accountInviteCode")).toHaveText("A1B2C3D4E5F6");
  await expect(page.locator("#accountDataActions")).not.toContainText("反馈问题");
  await expect(page.locator("#accountDataActions")).not.toContainText("条款");
  await page.locator("#closeAccountButton").click();

  await expect(page.locator("#globalSettingsNavButton")).toHaveClass(/has-unread/);
  await expect(page.locator("#globalSettingsNavButton")).toHaveAttribute(
    "aria-label",
    /1 .*未读消息/,
  );
  await page.locator("#globalSettingsNavButton").click();
  await expect(page.locator("#notificationBadge")).toHaveText("1");
  await page.locator("#notificationsButton").click();
  await expect(page.locator("#notificationsDialog")).toBeVisible();
  await expect(page.locator(".notification-item")).toContainText("问题已经修复");
  await expect(page.locator(".notification-images img")).toHaveCount(1);
  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.markedNotifications);
  }).toEqual([{ kind: "direct", id: "notice-1" }]);
  await expect(page.locator("#globalSettingsNavButton")).not.toHaveClass(/has-unread/);
  await expect(page.locator("#notificationBadge")).toBeHidden();
});

test("announcements show only title and date until explicitly expanded", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await page.evaluate(() => {
    window.__fakeCloud.notifications = {
      authenticated: false,
      unreadCount: 0,
      items: [{
        id: "22222222-2222-4222-8222-222222222222",
        kind: "announcement",
        type: "announcement",
        title: "置顶公告",
        body: "这段正文默认不应显示。",
        isPinned: true,
        images: [{
          path: "22222222-2222-4222-8222-222222222222/1.jpg",
          url: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2Q==",
        }],
        createdAt: "2026-08-03T10:00:00.000Z",
        readAt: null,
      }],
    };
  });

  await page.locator("#globalSettingsNavButton").click();
  await page.locator("#notificationsButton").click();
  const announcement = page.locator(".notification-item");
  await expect(announcement.locator(".notification-item-heading")).toContainText(
    "置顶公告",
  );
  await expect(announcement.locator(".notification-item-content")).toBeHidden();
  await expect(announcement.locator(".notification-expand-button")).toHaveText("展开");

  await announcement.locator(".notification-expand-button").click();
  await expect(announcement.locator(".notification-item-content")).toBeVisible();
  await expect(announcement).toContainText("这段正文默认不应显示。");
  await expect(announcement.locator(".notification-images img")).toHaveCount(1);
  await expect(announcement.locator(".notification-expand-button")).toHaveText("收起");

  await announcement.locator(".notification-expand-button").click();
  await expect(announcement.locator(".notification-item-content")).toBeHidden();
});

test("background profile refreshes preserve the active card and share one pending request", async ({ page }) => {
  await installFakeCloud(page, { found: true, revision: 10, state: makeState(2) }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await expect(page.locator("#accountInviteCode")).toHaveText("A1B2C3D4E5F6");
  await page.locator("#startStudyButton").click();
  await page.locator("#revealButton").click();
  await expect(page.locator("#senseArea")).toBeVisible();
  const result = await page.evaluate(() => {
    const button = document.querySelector("#studyPanel #senseList .sense-item");
    window.__profileSenseButton = button;
    window.__fakeCloud.holdProfileLoads = true;
    const before = window.__fakeCloud.loadAccountProfileCalls;
    window.dispatchEvent(new Event("focus"));
    window.dispatchEvent(new Event("focus"));
    return { retained: button.isConnected, calls: window.__fakeCloud.loadAccountProfileCalls - before };
  });
  expect(result).toEqual({ retained: true, calls: 1 });
  await page.evaluate(async () => {
    window.__fakeCloud.heldProfileLoads.forEach((request) => request.resolve());
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  expect(await page.evaluate(() => window.__profileSenseButton.isConnected)).toBe(true);
});

test("an expired cached membership survives a failed background profile refresh", async ({ page }) => {
  await installFakeCloud(page, { found: true, revision: 10, state: makeState(2) }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.evaluate(() => {
    window.__fakeCloud.profile.memberActive = false;
    window.dispatchEvent(new Event("focus"));
  });
  await expect(page.locator("#startStudyButton")).toBeDisabled();
  const duringRefresh = await page.evaluate(() => {
    window.__fakeCloud.holdProfileLoads = true;
    window.dispatchEvent(new Event("focus"));
    return document.querySelector("#startStudyButton").disabled;
  });
  expect(duringRefresh).toBe(true);
  await page.evaluate(async () => {
    window.__fakeCloud.heldProfileLoads.forEach((request) => request.reject(new Error("profile temporarily unavailable")));
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await expect(page.locator("#startStudyButton")).toBeDisabled();
});

test("a delayed profile response cannot replace a different account's profile", async ({ page }) => {
  await installFakeCloud(page, { found: true, revision: 10, state: makeState(2) }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await expect(page.locator("#accountInviteCode")).toHaveText("A1B2C3D4E5F6");
  await page.evaluate(() => {
    window.__fakeCloud.holdProfileLoads = true;
    window.dispatchEvent(new Event("focus"));
    window.__fakeCloud.profile.inviteCode = "ACCOUNT-TWO";
    window.__fakeCloud.session = { user: { id: "user-2", email: "second@example.com" } };
    window.__fakeCloud.authCallback("SIGNED_IN", window.__fakeCloud.session);
  });
  await page.waitForFunction(() => window.__fakeCloud.heldProfileLoads.length >= 2);
  await page.evaluate(() => window.__fakeCloud.heldProfileLoads[1].resolve());
  await expect(page.locator("#accountInviteCode")).toHaveText("ACCOUNT-TWO");
  await page.evaluate(async () => {
    window.__fakeCloud.heldProfileLoads[0].resolve();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  await expect(page.locator("#accountInviteCode")).toHaveText("ACCOUNT-TWO");
});

test("an expired signed-in membership disables study while guest mode stays available", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: makeState(20) });
  await page.reload();
  await waitForAccount(page);
  await page.evaluate(() => {
    window.__fakeCloud.profile = {
      ...window.__fakeCloud.profile,
      membershipExpiresAt: "2026-07-01T00:00:00.000Z",
      memberActive: false,
      remainingDays: 0,
    };
  });

  await expect(page.locator("#startStudyButton")).toBeEnabled();
  await login(page);
  await page.locator("#closeAccountButton").click();
  await page.locator("#globalHomeNavButton").click();
  await expect(page.locator("#startStudyButton")).toHaveText("会员已到期");
  await expect(page.locator("#startStudyButton")).toBeDisabled();
});

test("existing accounts do not read cloud learning data before legal consent", async ({ page }) => {
  await installFakeCloud(page, {
    found: true,
    revision: 7,
    state: makeState(88),
  });
  await page.addInitScript(() => {
    window.addEventListener("DOMContentLoaded", () => {
      window.__fakeCloud.legalComplete = false;
    }, { once: true });
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await expect(page.locator("#accountConsentView")).toBeVisible();
  expect(await page.evaluate(() => window.__fakeCloud.loadStateCalls)).toBe(0);
  await expect(page.locator("#accountStateBadge")).toHaveText("待确认");

  await page.locator("#existingTermsConsent").check();
  await page.locator("#existingCrossBorderConsent").check();
  await page.locator("#existingAgeConsent").check();
  await page.locator("#acceptLegalConsentButton").click();
  await expect.poll(async () => page.evaluate(() => window.__fakeCloud.loadStateCalls))
    .toBe(1);
  await expect(page.locator("#accountStateBadge")).toHaveText("已登录");
});

test("background cloud refresh preserves an active study page on mobile", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: makeState(7) });
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await page.locator("#closeAccountButton").click();
  await page.locator("#globalHomeNavButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#studyPanel")).toBeVisible();
  const currentWord = await page.locator("#wordText").textContent();
  const cloudReadsBeforeFocus = await page.evaluate(() => window.__fakeCloud.loadStateCalls);

  await page.waitForTimeout(1_000);
  await page.evaluate(() => {
    const state = window.SenseVocabApp.getState();
    const revision = (window.__fakeCloud.remote?.revision ?? 0) + 1;
    window.__fakeCloud.remote = {
      found: true,
      revision,
      state,
    };
    window.dispatchEvent(new Event("focus"));
  });

  await page.waitForTimeout(250);
  await expect(page.locator("#studyPanel")).toBeVisible();
  await expect(page.locator("#homePanel")).toBeHidden();
  await expect(page.locator("#wordText")).toHaveText(currentWord);
  expect(await page.evaluate(() => window.__fakeCloud.loadStateCalls))
    .toBe(cloudReadsBeforeFocus);
});

for (const outcome of ["completed-cloud-round", "cloud-read-error"]) {
  test(`a pending account bootstrap cannot replace a newly started round: ${outcome}`, async ({ page }) => {
    await installFakeCloud(page, null, {
      session: { user: { id: "user-1", email: "learner@example.com" } },
      holdStateLoads: true,
    });
    await page.addInitScript(({ key, state }) => {
      localStorage.setItem(key, JSON.stringify(state));
    }, { key: ACCOUNT_KEY, state: makeState(2) });
    await page.goto(APP_URL);
    await waitForAccount(page);
    await expect.poll(() => page.evaluate(() => window.__fakeCloud.heldStateLoads.length)).toBe(1);
    await page.locator("#startStudyButton").click();
    await expect(page.locator("#studyPanel")).toBeVisible();
    const word = await page.locator("#wordText").textContent();
    const before = await page.evaluate((outcome) => {
      const active = window.SenseVocabApp.getState();
      const completed = JSON.parse(JSON.stringify(active));
      const scope = completed.bookStates[completed.activeBookId];
      scope.session.currentIndex = scope.session.queue.length;
      scope.session.baseCompleted = true;
      scope.studyWindows.forEach((entry) => { entry.endedAt = new Date().toISOString(); });
      Object.assign(completed, scope);
      window.SenseVocabSync.stampChanges(completed, active, "other-device");
      window.__fakeCloud.remote = { found: true, revision: 8, state: completed };
      window.__fakeCloud.failHeldStateLoad = outcome === "cloud-read-error";
      window.__fakeCloud.holdStateLoads = false;
      window.__fakeCloud.heldStateLoads.splice(0).forEach((release) => release());
      return {
        index: active.session.currentIndex,
        queue: active.session.queue,
        windowId: active.studyWindows.at(-1).id,
      };
    }, outcome);
    await expect.poll(() => page.evaluate(() => window.__fakeCloud.activeLoadStateCalls)).toBe(0);
    await page.waitForTimeout(250);
    await expect(page.locator("#studyPanel")).toBeVisible();
    await expect(page.locator("#wordText")).toHaveText(word);
    const after = await page.evaluate(() => window.SenseVocabApp.getState());
    expect(after.session.currentIndex).toBe(before.index);
    expect(after.session.queue).toEqual(before.queue);
    expect(after.studyWindows.find((entry) => entry.id === before.windowId)?.endedAt).toBeNull();
    expect(await page.evaluate(() => window.__fakeCloud.saves.length)).toBe(0);
  });
}

for (const operation of ["refresh-read", "blocked-upload"]) {
  test(`a home ${operation} response cannot replace a round entered while waiting`, async ({ page }) => {
    await installFakeCloud(page);
    await page.goto(APP_URL);
    await page.evaluate(({ key, state }) => {
      localStorage.clear();
      localStorage.setItem(key, JSON.stringify(state));
    }, { key: STORAGE_KEY, state: makeState(2) });
    await page.reload();
    await waitForAccount(page);
    await login(page);
    await expect(page.locator("#accountSyncStatus")).toHaveText("云端记录已同步");
    await page.locator("#closeAccountButton").click();
    await page.locator("#globalHomeNavButton").click();
    await page.evaluate((operation) => {
      const fake = window.__fakeCloud;
      if (operation === "refresh-read") {
        fake.remote.revision += 1;
        fake.holdStateLoads = true;
        window.dispatchEvent(new Event("focus"));
      } else {
        fake.holdStateSaves = true;
        fake.blockNextDestructiveWrite = true;
        window.dispatchEvent(new CustomEvent("sensevocab:state-saved", {
          detail: { storageKey: window.SenseVocabApp.getActiveStorageKey(), persisted: true, syncRelevant: true },
        }));
      }
    }, operation);
    await expect.poll(() => page.evaluate((operation) => (
      operation === "refresh-read" ? window.__fakeCloud.heldStateLoads.length : window.__fakeCloud.heldStateSaves.length
    ), operation), { timeout: 20000 }).toBe(1);
    await page.locator("#startStudyButton").click();
    await expect(page.locator("#studyPanel")).toBeVisible();
    await expect(page.locator("#wordText")).not.toHaveText("本轮已完成");
    const word = await page.locator("#wordText").textContent();
    const before = await page.evaluate((operation) => {
      const active = window.SenseVocabApp.getState();
      const completed = JSON.parse(JSON.stringify(active));
      const scope = completed.bookStates[completed.activeBookId];
      scope.session.currentIndex = scope.session.queue.length;
      scope.session.baseCompleted = true;
      scope.studyWindows.forEach((entry) => { entry.endedAt = new Date().toISOString(); });
      Object.assign(completed, scope);
      window.SenseVocabSync.stampChanges(completed, active, "other-device");
      window.__fakeCloud.remote.state = completed;
      window.__fakeCloud.holdStateLoads = false;
      window.__fakeCloud.holdStateSaves = false;
      const releases = operation === "refresh-read" ? window.__fakeCloud.heldStateLoads : window.__fakeCloud.heldStateSaves;
      releases.splice(0).forEach((release) => release());
      return { reads: window.__fakeCloud.loadStateCalls, windowId: active.studyWindows.at(-1).id };
    }, operation);
    await expect.poll(() => page.evaluate((operation) => (
      operation === "refresh-read" ? window.__fakeCloud.activeLoadStateCalls === 0 : window.__fakeCloud.resolvedStateSaves > 1
    ), operation)).toBe(true);
    await page.waitForTimeout(250);
    await expect(page.locator("#wordText")).toHaveText(word);
    const after = await page.evaluate(() => window.SenseVocabApp.getState());
    expect(after.studyWindows.find((entry) => entry.id === before.windowId)?.endedAt).toBeNull();
    expect(await page.evaluate(() => window.__fakeCloud.loadStateCalls)).toBe(before.reads);
  });
}

test("a repeated sign-in keeps live confirmations before their journal write", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: makeState(2) });
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await page.locator("#closeAccountButton").click();
  await page.locator("#globalHomeNavButton").click();
  await page.locator("#startStudyButton").click();
  await page.locator("#revealButton").click();
  await expect(page.locator("#senseArea")).toBeVisible();
  await page.evaluate(() => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function blockPendingJournal(key, value) {
      if (String(key).includes(":learning-journal-v1:")) {
        throw new DOMException("quota exhausted", "QuotaExceededError");
      }
      return originalSetItem.call(this, key, value);
    };
    document.querySelector("#senseList .sense-item:not(:disabled):not(.is-collapsible)").click();
  });
  await expect.poll(() => page.evaluate(() => {
    const active = window.SenseVocabApp.getState();
    return active.session.queue[active.session.currentIndex].confirmedKeys?.length ?? 0;
  })).toBeGreaterThan(0);
  const before = await page.evaluate(() => {
    const active = window.SenseVocabApp.getState();
    const confirmed = active.session.queue[active.session.currentIndex].confirmedKeys;
    window.__fakeCloud.authCallback("SIGNED_IN", window.__fakeCloud.session);
    return { confirmed, progress: active.progress };
  });
  expect(before.confirmed.length).toBeGreaterThan(0);
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => window.SenseVocabApp.getState());
  expect(after.session.queue[after.session.currentIndex].confirmedKeys).toEqual(before.confirmed);
  expect(after.progress).toEqual(before.progress);
});

test("account home can restore newer cloud data with an interrupted round still open", async ({ page }) => {
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Hong_Kong" });
  const local = makeState(2);
  local.session = {
    date: today,
    activePlanDate: today,
    queue: [{ wordId: "act", type: "new", senseKeys: ["act:v-1"], activeSenseKeys: ["act:v-1"] }],
    currentIndex: 0,
    cardPhase: "hidden",
    baseCompleted: false,
  };
  local.studyWindows = [{ id: "interrupted", startedAt: `${today}T08:00:00.000Z`, activityDate: today, endedAt: null }];
  const remote = structuredClone(local);
  remote.progress["ability:n-1"] = { status: "mastered", updatedAt: `${today}T09:00:00.000Z` };
  remote.introducedWords = ["ability"];
  await installFakeCloud(page, { found: true, revision: 8, state: remote }, {
    session: { user: { id: "user-1", email: "learner@example.com" } },
  });
  await page.addInitScript(({ key, state }) => {
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: ACCOUNT_KEY, state: local });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await expect(page.locator("#homePanel")).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.SenseVocabApp.getState().progress["ability:n-1"]?.status)).toBe("mastered");
  expect(await page.evaluate(() => window.__fakeCloud.loadStateCalls)).toBeGreaterThan(0);
});

test("sync merge rebuilds a stale current-day planned queue even when progress is unchanged", async ({ page }) => {
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const act = require("../data/vocabulary-bundle.json").words.find((word) => word.id === "act");
  const result = await page.evaluate((actKeys) => {
    const app = window.SenseVocabApp;
    const left = app.getState();
    const right = structuredClone(left);
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Hong_Kong" });
    const staleSession = {
      date: today,
      activePlanDate: "2000-01-01",
      activeBatchType: "planned",
      baseNewAdded: true,
      baseCompleted: false,
      queue: [{
        wordId: "act",
        type: "new",
        senseKeys: ["act:v-1"],
        activeSenseKeys: ["act:v-1"],
      }],
      currentIndex: 0,
      revealed: false,
      cardPhase: "hidden",
    };
    const apply = (candidate) => {
      const scope = candidate.bookStates[candidate.activeBookId];
      scope.plan = { dailyTarget: 1, startedOn: "2000-01-01" };
      scope.session = structuredClone(staleSession);
      scope.studyWindows = [];
      scope.introducedWords = ["act"];
      scope.progress = Object.fromEntries(actKeys.map((key) => [key, { status: "mastered" }]));
      scope.activityLog = {};
      delete scope._sync;
      delete candidate._sync;
      candidate.plan = scope.plan;
      candidate.session = scope.session;
      candidate.studyWindows = [];
      candidate.introducedWords = scope.introducedWords;
      candidate.progress = scope.progress;
      candidate.activityLog = {};
    };
    apply(left);
    apply(right);
    const merged = app.mergeStates(left, right);
    const scope = merged.bookStates[merged.activeBookId];
    return {
      activePlanDate: scope.session.activePlanDate,
      activeBatchType: scope.session.activeBatchType,
      queueLength: scope.session.queue.length,
      dailyTarget: scope.plan?.dailyTarget,
      actStatus: scope.progress[actKeys[0]]?.status,
      staleWordStillFirst: scope.session.queue[0]?.wordId === "act",
    };
  }, act.senses.map((sense) => `act:${sense.id}`));
  expect(result).toMatchObject({
    activePlanDate: expect.any(String),
    activeBatchType: "planned",
    staleWordStillFirst: false,
    queueLength: 1,
    dailyTarget: 1,
    actStatus: "mastered",
  });
  expect(result.activePlanDate).toBe(new Date().toLocaleDateString("sv-SE", {
    timeZone: "Asia/Hong_Kong",
  }));
});

test("account bootstrap keeps a journaled active round ahead of a stale completed cloud round", async ({ page }) => {
  const today = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Asia/Hong_Kong",
  });
  const queue = [
    {
      wordId: "act",
      type: "review",
      senseKeys: ["act:v-1"],
      activeSenseKeys: ["act:v-1"],
    },
    {
      wordId: "ability",
      type: "review",
      senseKeys: ["ability:n-1"],
      activeSenseKeys: ["ability:n-1"],
    },
  ];
  const local = makeState(2);
  local.view = "study";
  local.session = {
    date: today,
    activePlanDate: today,
    activeLearningDay: 1,
    baseLearningDay: 1,
    activeBatchType: "planned",
    queue,
    currentIndex: 0,
    revealed: false,
    cardPhase: "hidden",
    baseCompleted: false,
  };
  local.studyWindows = [{
    id: "round-1",
    startedAt: `${today}T08:00:00.000Z`,
    activityDate: today,
    endedAt: null,
  }];
  const recoveredSession = {
    ...local.session,
    currentIndex: 1,
  };
  const staleCloud = structuredClone(local);
  staleCloud.session.currentIndex = queue.length;
  staleCloud.session.baseCompleted = true;
  staleCloud.studyWindows[0].endedAt = `${today}T08:05:00.000Z`;

  await installFakeCloud(page, {
    found: true,
    revision: 8,
    state: staleCloud,
    updatedAt: `${today}T08:05:00.000Z`,
  });
  await page.addInitScript(({ accountKey, mainState, session }) => {
    if (sessionStorage.getItem("journal-bootstrap-seeded") === "true") return;
    localStorage.clear();
    localStorage.setItem(accountKey, JSON.stringify(mainState));
    const journalKey = `${accountKey}:learning-journal-v1:`;
    localStorage.setItem(journalKey, JSON.stringify({
      version: 1,
      updatedAt: `${mainState.session.date}T08:06:00.000Z`,
      bookId: "kaoyan",
      session,
      progress: {},
      activityLog: {},
      dashboardEvents: {},
      introducedWords: [],
      studyWindows: mainState.studyWindows,
      learningDayCounter: 1,
      plan: mainState.plan,
      planTargetHistory: {},
    }));
    sessionStorage.setItem("journal-bootstrap-seeded", "true");
  }, { accountKey: ACCOUNT_KEY, mainState: local, session: recoveredSession });
  await page.goto(APP_URL);
  await waitForAccount(page);
  const preLoginState = await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const state = app.getAccountState("user-1");
    const active = state.bookStates[state.activeBookId];
    return {
      currentIndex: active.session.currentIndex,
      studyWindows: active.studyWindows,
      queueLength: active.session.queue.length,
    };
  });
  expect(preLoginState).toMatchObject({
    currentIndex: 1,
    queueLength: 2,
  });
  expect(preLoginState.studyWindows.at(-1)?.endedAt).toBeNull();
  await login(page);
  await expect(page.locator("#accountStateBadge")).toHaveText("已登录");
  await page.waitForTimeout(300);

  const result = await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const active = app.getState();
    const bookId = active.activeBookId;
    const merged = app.mergeStates(active, window.__fakeCloud.remote.state);
    const stored = app.decodeStorageValue(localStorage.getItem(app.getActiveStorageKey()));
    return {
      currentIndex: active.bookStates[bookId].session.currentIndex,
      queueLength: active.bookStates[bookId].session.queue.length,
      mergedIndex: merged.bookStates[bookId].session.currentIndex,
      cloudReads: window.__fakeCloud.loadStateCalls,
      storedIndex: stored?.bookStates?.[bookId]?.session?.currentIndex ?? stored?.session?.currentIndex,
      journalKeys: Object.keys(localStorage).filter((key) => (
        key.includes(":learning-journal-v1:")
      )),
    };
  });

  expect(result).toMatchObject({
    currentIndex: 1,
    mergedIndex: 1,
    cloudReads: 1,
    storedIndex: 1,
    journalKeys: [],
  });
  expect(result.currentIndex).toBeLessThan(result.queueLength);

  const savesBeforeCompletion = await page.evaluate(() => window.__fakeCloud.saves.length);
  await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const completed = app.getState();
    const bookId = completed.activeBookId;
    const scope = completed.bookStates[bookId];
    scope.session.currentIndex = scope.session.queue.length;
    scope.session.baseCompleted = true;
    scope.studyWindows = scope.studyWindows.map((window) => ({
      ...window,
      endedAt: window.endedAt ?? new Date().toISOString(),
    }));
    Object.assign(completed, scope);
    app.replaceActiveState(completed, { preserveNavigation: true });
  });
  await expect.poll(() => page.evaluate(() => window.__fakeCloud.saves.length), { timeout: 20000 })
    .toBeGreaterThan(savesBeforeCompletion);
  const uploaded = await page.evaluate(() => {
    const remote = window.__fakeCloud.remote.state;
    const scope = remote.bookStates?.[remote.activeBookId] ?? remote;
    return {
      currentIndex: scope.session.currentIndex,
      queueLength: scope.session.queue.length,
    };
  });
  expect(uploaded.currentIndex).toBe(uploaded.queueLength);
});

test("first login copies guest history into an isolated account cache and uploads it", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: makeState(37) });
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await expect(page.locator("#accountEmailLabel")).toHaveText("learner@example.com");
  await expect(page.locator("#accountButton")).toHaveAttribute(
    "aria-label",
    "账户，已登录",
  );
  await expect(page.locator(".home-actions")).not.toContainText("learner@example.com");

  const result = await page.evaluate(({ guestKey, accountKey }) => ({
    activeKey: window.SenseVocabApp.getActiveStorageKey(),
    guest: JSON.parse(localStorage.getItem(guestKey)),
    account: JSON.parse(localStorage.getItem(accountKey)),
    saves: window.__fakeCloud.saves,
  }), { guestKey: STORAGE_KEY, accountKey: ACCOUNT_KEY });

  expect(result.activeKey).toBe(ACCOUNT_KEY);
  expect(result.guest.plan.dailyTarget).toBe(37);
  expect(result.account.plan.dailyTarget).toBe(37);
  expect(result.saves).toHaveLength(1);
  expect(result.saves[0].state.plan.dailyTarget).toBe(37);
  expect(result.saves[0].expectedRevision).toBe(0);
  expect(result.saves[0].force).toBe(false);

  await page.locator("#logoutButton").click();
  await expect(page.locator("#accountButton")).toHaveAttribute(
    "aria-label",
    "账户，游客",
  );
  expect(await page.evaluate(() => window.SenseVocabApp.getActiveStorageKey())).toBe(STORAGE_KEY);
});

test("existing cloud history is never overwritten silently by guest history", async ({ page }) => {
  const remoteState = makeState(55);
  remoteState.introducedWords = ["act"];
  remoteState.progress["act:v-1"] = { status: "mastered" };
  remoteState.activityLog["2026-07-28"] = {
    newWords: ["act"],
    reviewWords: [],
    newCount: 1,
    reviewCount: 0,
    target: 55,
    learningDays: [1],
  };
  const localState = makeState(23);
  localState.introducedWords = ["abandon"];
  localState.progress["abandon:v-1"] = { status: "reinforce" };
  localState.activityLog["2026-07-29"] = {
    newWords: ["abandon"],
    reviewWords: [],
    newCount: 1,
    reviewCount: 0,
    target: 23,
    learningDays: [1],
  };
  await installFakeCloud(page, {
    found: true,
    revision: 4,
    state: remoteState,
    updatedAt: "2026-07-28T00:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: localState });
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await expect(page.locator("#accountConflictView")).toBeVisible();
  await expect(page.locator("#mergeStateButton")).toContainText("合并两边记录");
  await expect(page.locator("#cloudRecordSummary")).toContainText("1");
  await expect(page.locator("#cloudRecordPlan")).toContainText("每天 55 词");
  await expect(page.locator("#localRecordSummary")).toContainText("1");
  await expect(page.locator("#localRecordPlan")).toContainText("每天 23 词");
  await expect(page.locator("#accountConflictDifference")).toHaveText(
    /历史游客记录独有 1 个已学单词，账号记录独有 1 个/,
  );
  await page.screenshot({
    path: "test-results/account-conflict-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#accountConflictView")).toBeVisible();
  const mobileLayout = await page.locator("#accountDialog .account-dialog").evaluate((dialog) => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
    dialogRight: dialog.getBoundingClientRect().right,
  }));
  expect(mobileLayout.documentWidth).toBeLessThanOrEqual(mobileLayout.viewportWidth);
  expect(mobileLayout.dialogRight).toBeLessThanOrEqual(mobileLayout.viewportWidth);
  await page.screenshot({
    path: "test-results/account-conflict-mobile.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 1100, height: 850 });
  expect(await page.evaluate(() => window.__fakeCloud.saves.length)).toBe(0);

  await page.locator("#closeAccountButton").click();
  await openAccount(page);
  await expect(page.locator("#accountConflictView")).toBeVisible();

  await page.locator(".sync-conflict-advanced summary").click();
  await page.locator("#useCloudStateButton").click();
  const result = await page.evaluate(({ guestKey, accountKey }) => ({
    activeKey: window.SenseVocabApp.getActiveStorageKey(),
    guest: JSON.parse(localStorage.getItem(guestKey)),
    account: JSON.parse(localStorage.getItem(accountKey)),
    saves: window.__fakeCloud.saves.length,
    remoteWords: window.__fakeCloud.remote.state.introducedWords,
  }), { guestKey: STORAGE_KEY, accountKey: ACCOUNT_KEY });

  expect(result.activeKey).toBe(ACCOUNT_KEY);
  expect(result.guest.plan.dailyTarget).toBe(23);
  expect(result.account.plan.dailyTarget).toBe(55);
  expect(result.guest.introducedWords).toContain("abandon");
  expect(result.account.introducedWords).toContain("act");
  expect(result.saves).toBe(1);
  expect(result.remoteWords).toEqual(["act"]);
});

test("recommended conflict merge persists the converged state locally and remotely", async ({ page, browser }) => {
  const remoteState = makeState(40);
  remoteState.introducedWords = ["act", "ability"];
  remoteState.progress["act:v-1"] = { status: "mastered" };
  remoteState.progress["ability:n-1"] = {
    status: "reinforce",
    lastLearningDay: 3,
    lastSeenActual: "2026-07-28",
    updatedAt: "2026-07-28T09:00:00.000Z",
    dueLearningDay: 3,
  };
  const localState = makeState(30);
  localState.introducedWords = ["abandon", "ability"];
  localState.progress["abandon:v-1"] = { status: "reinforce" };
  localState.progress["ability:n-1"] = {
    status: "mastered",
    lastLearningDay: 3,
    lastSeenActual: "2026-07-28",
    masteredOnActual: "2026-07-28",
    updatedAt: "2026-07-28T10:00:00.000Z",
  };
  await installFakeCloud(page, {
    found: true,
    revision: 7,
    state: remoteState,
    updatedAt: "2026-07-28T00:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: localState });
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await expect(page.locator("#accountConflictView")).toBeVisible();
  await page.locator("#mergeStateButton").click();
  await expect(page.locator("#dataPanel")).toBeVisible();
  await expect(page.locator("#accountUserView")).toBeHidden();
  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.remote.revision);
  }).toBe(8);

  const result = await page.evaluate(({ guestKey, accountKey }) => ({
    activeWords: window.SenseVocabApp.getState().introducedWords,
    remoteWords: window.__fakeCloud.remote.state.introducedWords,
    guestWords: JSON.parse(localStorage.getItem(guestKey)).introducedWords,
    accountWords: JSON.parse(localStorage.getItem(accountKey)).introducedWords,
    activeStatus: window.SenseVocabApp.getState().progress["ability:n-1"].status,
    remoteStatus: window.__fakeCloud.remote.state.progress["ability:n-1"].status,
    accountStatus: JSON.parse(localStorage.getItem(accountKey))
      .progress["ability:n-1"].status,
    lastSave: window.__fakeCloud.saves.at(-1),
    remote: JSON.parse(JSON.stringify(window.__fakeCloud.remote)),
    storage: Object.fromEntries(Object.entries(localStorage)),
  }), { guestKey: STORAGE_KEY, accountKey: ACCOUNT_KEY });
  expect(result.activeWords.sort()).toEqual(["abandon", "ability", "act"]);
  expect(result.remoteWords.sort()).toEqual(["abandon", "ability", "act"]);
  expect(result.accountWords.sort()).toEqual(["abandon", "ability", "act"]);
  expect(result.guestWords).toEqual(["abandon", "ability"]);
  expect(result.activeStatus).toBe("mastered");
  expect(result.remoteStatus).toBe("mastered");
  expect(result.accountStatus).toBe("mastered");
  expect(result.lastSave.force).toBe(false);

  const reloadedContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  try {
    const reloadedPage = await reloadedContext.newPage();
    await installFakeCloud(reloadedPage, result.remote);
    await reloadedPage.addInitScript((storage) => {
      Object.entries(storage).forEach(([key, value]) => localStorage.setItem(key, value));
    }, result.storage);
    await reloadedPage.goto(APP_URL);
    await waitForAccount(reloadedPage);
    await login(reloadedPage);
    await expect(reloadedPage.locator("#accountUserView")).toBeVisible();
    const restored = await reloadedPage.evaluate(({ accountKey }) => ({
      activeWords: window.SenseVocabApp.getState().introducedWords,
      localWords: JSON.parse(localStorage.getItem(accountKey)).introducedWords,
      remoteWords: window.__fakeCloud.remote.state.introducedWords,
      activeStatus: window.SenseVocabApp.getState().progress["ability:n-1"].status,
      localStatus: JSON.parse(localStorage.getItem(accountKey))
        .progress["ability:n-1"].status,
      remoteStatus: window.__fakeCloud.remote.state.progress["ability:n-1"].status,
    }), { accountKey: ACCOUNT_KEY });
    expect(restored.activeWords.sort()).toEqual(["abandon", "ability", "act"]);
    expect(restored.localWords.sort()).toEqual(["abandon", "ability", "act"]);
    expect(restored.remoteWords.sort()).toEqual(["abandon", "ability", "act"]);
    expect(restored.activeStatus).toBe("mastered");
    expect(restored.localStatus).toBe("mastered");
    expect(restored.remoteStatus).toBe("mastered");
  } finally {
    await reloadedContext.close();
  }
});

test("retained guest recovery survives same-device cloud vectors", async ({ page }) => {
  await installFakeCloud(page);
  await page.clock.install({ time: new Date("2026-08-22T12:00:00+08:00") });
  await page.goto(APP_URL);
  await waitForAccount(page);
  await page.evaluate(({ guestKey, migrationKey }) => {
    const sync = window.SenseVocabSync;
    const empty = {
      view: "home",
      plan: null,
      session: null,
      introducedWords: [],
      progress: {},
      activityLog: {},
      studyWindows: [],
      confusionLinks: {},
      learningDayCounter: 0,
      wordListSort: "mastery",
      wordBrowse: null,
      dataVersion: 8,
    };
    const remote = structuredClone(empty);
    remote.session = {
      date: "2026-08-21",
      activePlanDate: "2026-08-21",
      activeLearningDay: 42,
      queue: Array.from({ length: 214 }, (_, index) => ({ id: index })),
      currentIndex: 214,
      baseCompleted: true,
    };
    remote.progress["act:v-1"] = {
      status: "review",
      lastLearningDay: 42,
      lastSeenActual: "2026-08-21",
      updatedAt: "2026-08-21T12:00:00.000Z",
    };
    sync.stampChanges(remote, empty, "same-device");
    remote._sync.counters["same-device"] = 100;
    Object.values(remote._sync.records).forEach((recordOrMap) => {
      if (!recordOrMap || typeof recordOrMap !== "object") return;
      if (Object.prototype.hasOwnProperty.call(recordOrMap, "vector")) {
        recordOrMap.vector = { "same-device": 100 };
        return;
      }
      Object.values(recordOrMap).forEach((record) => {
        record.vector = { "same-device": 100 };
      });
    });

    const guest = structuredClone(empty);
    guest.session = {
      date: "2026-08-22",
      activePlanDate: "2026-08-22",
      activeLearningDay: 43,
      queue: Array.from({ length: 128 }, (_, index) => ({ id: index })),
      currentIndex: 120,
      baseCompleted: false,
    };
    guest.introducedWords = ["act"];
    guest.progress["act:v-1"] = {
      status: "mastered",
      lastLearningDay: 43,
      lastSeenActual: "2026-08-22",
      masteredOnActual: "2026-08-22",
      updatedAt: "2026-08-22T05:20:00.000Z",
    };
    guest.activityLog["2026-08-22"] = {
      newWords: ["act"],
      reviewWords: [],
      newCount: 1,
      reviewCount: 0,
      learningDays: [43],
    };
    sync.stampChanges(guest, empty, "same-device");

    localStorage.clear();
    localStorage.setItem("sense-vocab-device-v1", "same-device");
    localStorage.setItem(guestKey, JSON.stringify(guest));
    window.__fakeCloud.remote = {
      found: true,
      revision: 7,
      state: remote,
      updatedAt: "2026-08-22T05:21:00.000Z",
    };
    window.SenseVocabApp.activateGuest();
    localStorage.setItem(
      migrationKey,
      window.SenseVocabApp.recoveryStateSignature(
        window.SenseVocabApp.getGuestState(),
      ),
    );
  }, {
    guestKey: STORAGE_KEY,
    migrationKey: "sense-vocab-guest-migration-v1:user-1",
  });
  await login(page);
  await openData(page);
  await expect(page.locator("#dataPanel")).toBeVisible();
  await expect(page.locator("#recoverGuestDataButton")).toBeVisible();

  await page.locator("#recoverGuestDataButton").click();
  await expect(page.locator("#accountConflictView")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.locator("#exportConflictLocalButton").click();
  expect((await download).suggestedFilename()).toContain("local-recovery");
  await page.locator("#mergeStateButton").click();
  await expect(page.locator("#dataPanel")).toBeVisible();
  await expect(page.locator("#accountUserView")).toBeHidden();
  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.remote.revision);
  }).toBe(8);

  const result = await page.evaluate(() => {
    const active = window.SenseVocabApp.getState();
    const remote = window.__fakeCloud.remote.state;
    const guest = window.SenseVocabApp.getGuestState();
    const scope = (state) => state.session
      ? state
      : state.bookStates?.[state.activeBookId ?? "kaoyan"] ?? {};
    const activeScope = scope(active);
    const remoteScope = scope(remote);
    const guestScope = scope(guest);
    return {
      activeDate: activeScope.session?.date,
      remoteDate: remoteScope.session?.date,
      activeStatus: activeScope.progress?.["act:v-1"]?.status,
      remoteStatus: remoteScope.progress?.["act:v-1"]?.status,
      todayNewWords: remoteScope.activityLog?.["2026-08-22"]?.newWords,
      guestDate: guestScope.session?.date,
    };
  });
  expect(result.activeDate).toBe("2026-08-22");
  expect(result.remoteDate).toBe("2026-08-22");
  expect(result.activeStatus).toBe("mastered");
  expect(result.remoteStatus).toBe("mastered");
  expect(result.todayNewWords).toEqual(["act"]);
  expect(result.guestDate).toBe("2026-08-22");
});

test("a stale guest archive does not interrupt account bootstrap", async ({ page }) => {
  const remoteState = makeState(40);
  remoteState.session = {
    date: "2026-08-21",
    activeLearningDay: 42,
    queue: [{ wordId: "act", type: "review", senseKeys: ["act:v-1"] }],
    currentIndex: 1,
    baseCompleted: true,
  };
  remoteState.introducedWords = ["act", "ability"];
  remoteState.progress["act:v-1"] = {
    status: "mastered",
    lastLearningDay: 42,
    lastSeenActual: "2026-08-21",
    updatedAt: "2026-08-21T12:00:00.000Z",
  };
  remoteState.activityLog["2026-08-21"] = {
    newWords: ["ability"],
    reviewWords: ["act"],
    newCount: 1,
    reviewCount: 1,
    learningDays: [42],
  };
  const staleGuest = makeState(30);
  staleGuest.session = {
    date: "2026-08-22",
    activeLearningDay: 43,
    queue: [],
    currentIndex: 0,
    baseCompleted: false,
  };
  staleGuest.introducedWords = ["act"];
  staleGuest.progress["act:v-1"] = {
    status: "review",
    lastLearningDay: 35,
    lastSeenActual: "2026-08-13",
    updatedAt: "2026-08-13T12:00:00.000Z",
  };
  staleGuest.activityLog["2026-08-13"] = {
    newWords: [],
    reviewWords: ["act"],
    newCount: 0,
    reviewCount: 1,
    learningDays: [35],
  };
  await installFakeCloud(page, {
    found: true,
    revision: 7,
    state: remoteState,
    updatedAt: "2026-08-22T05:21:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: staleGuest });
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await openData(page);
  await expect(page.locator("#dataPanel")).toBeVisible();
  await expect(page.locator("#accountConflictView")).toBeHidden();
  await expect(page.locator("#recoverGuestDataButton")).toBeDisabled();
  expect(await page.evaluate(() => ({
    words: window.SenseVocabApp.getState().introducedWords,
    saves: window.__fakeCloud.saves.length,
  }))).toEqual({
    words: ["act", "ability"],
    saves: 0,
  });
});

test("guest conflict merge preserves account learning completed after the prompt", async ({ page }) => {
  const remoteState = makeState(40);
  remoteState.session = {
    date: "2026-08-21",
    activeLearningDay: 42,
    queue: [{ wordId: "act", type: "review", senseKeys: ["act:v-1"] }],
    currentIndex: 1,
    baseCompleted: true,
  };
  remoteState.introducedWords = ["act"];
  remoteState.progress["act:v-1"] = {
    status: "review",
    lastLearningDay: 42,
    lastSeenActual: "2026-08-21",
    updatedAt: "2026-08-21T12:00:00.000Z",
  };
  remoteState.activityLog["2026-08-21"] = {
    newWords: [],
    reviewWords: ["act"],
    newCount: 0,
    reviewCount: 1,
    learningDays: [42],
  };
  const guestState = makeState(30);
  guestState.session = {
    date: "2026-08-22",
    activeLearningDay: 43,
    queue: [{ wordId: "abandon", type: "new", senseKeys: ["abandon:v-1"] }],
    currentIndex: 1,
    baseCompleted: false,
  };
  guestState.introducedWords = ["abandon"];
  guestState.progress["abandon:v-1"] = {
    status: "mastered",
    lastLearningDay: 43,
    lastSeenActual: "2026-08-22",
    updatedAt: "2026-08-22T05:00:00.000Z",
  };
  guestState.activityLog["2026-08-22"] = {
    newWords: ["abandon"],
    reviewWords: [],
    newCount: 1,
    reviewCount: 0,
    learningDays: [43],
  };
  await installFakeCloud(page, {
    found: true,
    revision: 7,
    state: remoteState,
    updatedAt: "2026-08-22T05:21:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(({ guestKey, accountKey, guest, account }) => {
    localStorage.clear();
    localStorage.setItem(guestKey, JSON.stringify(guest));
    localStorage.setItem(accountKey, JSON.stringify(account));
  }, {
    guestKey: STORAGE_KEY,
    accountKey: ACCOUNT_KEY,
    guest: guestState,
    account: remoteState,
  });
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await expect(page.locator("#accountConflictView")).toBeVisible();
  await expect(page.locator("#localRecordHeading")).toHaveText("本机历史游客记录");
  await page.locator("#closeAccountButton").click();
  await page.evaluate(() => {
    const next = window.SenseVocabApp.getState();
    next.introducedWords = [...new Set([...next.introducedWords, "ability"])];
    next.progress["ability:n-1"] = {
      status: "mastered",
      lastLearningDay: 43,
      lastSeenActual: "2026-08-22",
      updatedAt: "2026-08-22T06:00:00.000Z",
    };
    next.activityLog["2026-08-22"] = {
      newWords: ["ability"],
      reviewWords: [],
      newCount: 1,
      reviewCount: 0,
      learningDays: [43],
    };
    next.bookStates[next.activeBookId] = {
      ...next.bookStates[next.activeBookId],
      introducedWords: next.introducedWords,
      progress: next.progress,
      activityLog: next.activityLog,
    };
    window.SenseVocabApp.replaceActiveState(next);
  });
  await openAccount(page);
  await page.locator("#mergeStateButton").click();
  await expect(page.locator("#dataPanel")).toBeVisible();
  await expect(page.locator("#accountUserView")).toBeHidden();
  await expect.poll(async () => page.evaluate(() => {
    return window.__fakeCloud.remote.state.introducedWords.slice().sort();
  })).toEqual(["abandon", "ability", "act"]);

  const result = await page.evaluate(({ accountKey }) => ({
    activeWords: window.SenseVocabApp.getState().introducedWords.slice().sort(),
    accountWords: JSON.parse(localStorage.getItem(accountKey))
      .introducedWords.slice().sort(),
    remoteWords: window.__fakeCloud.remote.state.introducedWords.slice().sort(),
    abilityStatus: window.__fakeCloud.remote.state.progress["ability:n-1"]?.status,
    abandonStatus: window.__fakeCloud.remote.state.progress["abandon:v-1"]?.status,
  }), { accountKey: ACCOUNT_KEY });
  expect(result.activeWords).toEqual(["abandon", "ability", "act"]);
  expect(result.accountWords).toEqual(result.activeWords);
  expect(result.remoteWords).toEqual(result.activeWords);
  expect(result.abilityStatus).toBe("mastered");
  expect(result.abandonStatus).toBe("mastered");
});

test("reload exposes only the account cache while cloud convergence continues", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const guestState = makeState(10);
  guestState.introducedWords = ["abandon"];
  const accountState = makeState(40);
  accountState.introducedWords = ["act", "ability"];
  await installFakeCloud(page, {
    found: true,
    revision: 8,
    state: accountState,
  }, {
    session: { user: { id: "user-1", email: "member@example.com" } },
    loadStateDelayMs: 800,
  });
  await page.addInitScript(({ guestKey, accountKey, guest, account }) => {
    localStorage.setItem(guestKey, JSON.stringify(guest));
    localStorage.setItem(accountKey, JSON.stringify(account));
  }, {
    guestKey: STORAGE_KEY,
    accountKey: ACCOUNT_KEY,
    guest: guestState,
    account: accountState,
  });

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await expect.poll(() => page.evaluate(() => {
    return window.SenseVocabApp.getActiveStorageKey();
  }), { timeout: 500 }).toBe(ACCOUNT_KEY);

  const duringBootstrap = await page.evaluate(() => ({
    accountReady: document.documentElement.dataset.accountReady ?? null,
    activeWords: window.SenseVocabApp.getState().introducedWords,
    bootDisplay: getComputedStyle(document.querySelector("#bootScreen")).display,
    appShellDisplay: getComputedStyle(document.querySelector("#appShell")).display,
    planButtonExposed: document.querySelector("#planButton").getClientRects().length > 0,
    planButtonDisabled: document.querySelector("#planButton").disabled,
    appShellHidden: document.querySelector("#appShell").hidden,
    appShellInert: document.querySelector("#appShell").inert,
    appShellAriaHidden: document.querySelector("#appShell").getAttribute("aria-hidden"),
    studyPanelInert: document.querySelector("#studyPanel").inert,
    homeBusy: document.querySelector("#homePanel").getAttribute("aria-busy"),
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(duringBootstrap.accountReady).toBe("true");
  expect(duringBootstrap.activeWords.sort()).toEqual(["ability", "act"]);
  expect(duringBootstrap.bootDisplay).toBe("none");
  expect(duringBootstrap.appShellDisplay).not.toBe("none");
  expect(duringBootstrap.planButtonExposed).toBe(true);
  expect(duringBootstrap.planButtonDisabled).toBe(false);
  expect(duringBootstrap.appShellHidden).toBe(false);
  expect(duringBootstrap.appShellInert).toBe(false);
  expect(duringBootstrap.appShellAriaHidden).toBeNull();
  expect(duringBootstrap.studyPanelInert).toBe(false);
  expect(duringBootstrap.homeBusy).toBe("false");
  expect(duringBootstrap.documentWidth).toBeLessThanOrEqual(duringBootstrap.viewportWidth);

  await waitForAccount(page);
  await expect(page.locator("#bootScreen")).toBeHidden();
  await expect(page.locator("#appShell")).toBeVisible();
  await expect(page.locator("#appShell")).not.toHaveAttribute("hidden", "");
  await expect(page.locator("#appShell")).not.toHaveAttribute("inert", "");
  await expect(page.locator("#appShell")).not.toHaveAttribute("aria-hidden", "true");
  await expect(page.locator(".home-summary")).toBeVisible();
  await expect(page.locator("#homeCompletedWords")).toHaveText("2");
  await expect(page.locator("#homePanel")).toHaveAttribute("aria-busy", "false");
  await expect(page.locator("#planButton")).toBeEnabled();
  await expect(page.locator("#studyPanel")).not.toHaveAttribute("inert", "");
  const persisted = await page.evaluate((accountKey) => {
    return JSON.parse(localStorage.getItem(accountKey)).introducedWords;
  }, ACCOUNT_KEY);
  expect(persisted.sort()).toEqual(["ability", "act"]);
});

test("a CAS conflict automatically merges independent device learning", async ({ page }) => {
  await installFakeCloud(page, {
    found: true,
    revision: 1,
    state: makeState(40),
    updatedAt: "2026-07-28T00:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();

  await page.evaluate(() => {
    const base = structuredClone(window.__fakeCloud.remote.state);
    const remote = structuredClone(base);
    remote.introducedWords = ["ability"];
    remote.activityLog["2026-07-28"] = {
      newWords: ["ability"],
      reviewWords: [],
      newCount: 1,
      reviewCount: 0,
      target: 40,
      learningDays: [1],
    };
    window.SenseVocabSync.stampChanges(remote, base, "remote-device");
    window.__fakeCloud.remote = {
      found: true,
      revision: 2,
      state: remote,
      updatedAt: "2026-07-28T00:01:00.000Z",
    };

    const local = window.SenseVocabApp.getState();
    local.introducedWords = ["abandon"];
    local.activityLog["2026-07-28"] = {
      newWords: ["abandon"],
      reviewWords: [],
      newCount: 1,
      reviewCount: 0,
      target: 40,
      learningDays: [1],
    };
    window.SenseVocabApp.replaceActiveState(local);
  });

  await expect.poll(async () => {
    return page.evaluate(() => window.__fakeCloud.remote.revision);
  }).toBe(3);
  const result = await page.evaluate(() => ({
    introducedWords: window.__fakeCloud.remote.state.introducedWords,
    newWords: window.__fakeCloud.remote.state
      .activityLog["2026-07-28"].newWords,
    saves: window.__fakeCloud.saves.map((entry) => entry.expectedRevision),
    conflictVisible: !document.querySelector("#accountConflictView").hidden,
  }));

  expect(result.introducedWords.sort()).toEqual(["abandon", "ability"]);
  expect(result.newWords.sort()).toEqual(["abandon", "ability"]);
  expect(result.saves).toEqual([1, 2]);
  expect(result.conflictVisible).toBe(false);
});

test("guest history merge rebuilds charts and recomputes today's planned queue", async ({ page }) => {
  await page.addInitScript(() => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        super(...(args.length ? args : ["2026-09-30T12:00:00+08:00"]));
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.clear();
  });
  await page.goto(APP_URL);
  await waitForAccount(page);

  const result = await page.evaluate(() => {
    const base = window.SenseVocabApp.getState();
    const activeBookId = base.activeBookId;
    const mirroredKeys = [
      "view", "plan", "session", "introducedWords", "progress",
      "activityLog", "studyWindows", "dashboardEvents", "dashboardSnapshots",
      "confusionLinks", "learningDayCounter", "wordListSort", "wordBrowse",
      "dataVersion", "_sync",
    ];
    const rootWithScope = (scope) => {
      const root = structuredClone(base);
      root.bookStates[activeBookId] = scope;
      mirroredKeys.forEach((key) => delete root[key]);
      return root;
    };
    const accountScope = structuredClone(base.bookStates[activeBookId]);
    delete accountScope._sync;
    accountScope.plan = {
      ...(accountScope.plan ?? {}),
      dailyTarget: 2,
      startedOn: "2026-09-29",
    };
    accountScope.introducedWords = ["act"];
    accountScope.progress = {
      "act:v-1": {
        status: "mastered",
        firstSeenActual: "2026-09-30",
        lastSeenActual: "2026-09-30",
        masteredOnActual: "2026-09-30",
        statusEnteredAt: "2026-09-30T09:00:00+08:00",
        updatedAt: "2026-09-30T09:00:00+08:00",
      },
    };
    accountScope.activityLog = {
      "2026-09-30": {
        newWords: ["act"],
        reviewWords: [],
        newCount: 1,
        reviewCount: 0,
        target: 2,
        learningDays: [2],
      },
    };
    accountScope.studyWindows = [];
    accountScope.dashboardEvents = {};
    accountScope.dashboardSnapshots = {};
    accountScope.learningDayCounter = 2;
    accountScope.session = {
      date: "2026-09-30",
      queue: [
        {
          type: "new",
          wordId: "ability",
          activeSenseKeys: ["ability:n-1"],
          newSenseKeys: ["ability:n-1"],
          senseKeys: ["ability:n-1"],
          confirmedKeys: [],
          expandedMasteredKeys: [],
        },
        {
          type: "new",
          wordId: "abandon",
          activeSenseKeys: ["abandon:v-1"],
          newSenseKeys: ["abandon:v-1"],
          senseKeys: ["abandon:v-1"],
          confirmedKeys: [],
          expandedMasteredKeys: [],
        },
      ],
      currentIndex: 0,
      revealed: false,
      cardPhase: "hidden",
      baseNewAdded: true,
      baseCompleted: false,
      activeBatchType: "planned",
      activePlanDate: "2026-09-30",
      activeLearningDay: 2,
      baseLearningDay: 2,
      reinforcementAdded: false,
      reinforcedKeys: [],
      reviewPromotedKeys: [],
      historyView: null,
    };

    const guestScope = structuredClone(accountScope);
    delete guestScope._sync;
    guestScope.session = null;
    guestScope.introducedWords = ["ability"];
    guestScope.progress = {
      "ability:n-1": {
        status: "mastered",
        firstSeenActual: "2026-09-29",
        lastSeenActual: "2026-09-29",
        masteredOnActual: "2026-09-29",
        statusEnteredAt: "2026-09-29T20:00:00+08:00",
        updatedAt: "2026-09-29T20:00:00+08:00",
      },
    };
    guestScope.activityLog = {
      "2026-09-29": {
        newWords: ["ability"],
        reviewWords: [],
        newCount: 1,
        reviewCount: 0,
        target: 1,
        baseCompleted: true,
        learningDays: [1],
      },
    };
    guestScope.studyWindows = [{
      id: "guest-2026-09-29",
      activityDate: "2026-09-29",
      startedAt: "2026-09-29T19:55:00+08:00",
      endedAt: "2026-09-29T20:05:00+08:00",
      endedDate: "2026-09-29",
      endedReason: "completed",
    }];
    guestScope.dashboardEvents = {};
    guestScope.dashboardSnapshots = {};
    guestScope.learningDayCounter = 1;

    const merged = window.SenseVocabApp.mergeStates(
      rootWithScope(accountScope),
      rootWithScope(guestScope),
    );
    window.SenseVocabApp.replaceActiveState(merged, {
      notify: false,
      stampSync: false,
    });
    const mergedRoot = window.SenseVocabApp.getState();
    const scope = mergedRoot.bookStates[activeBookId];
    return {
      activityDates: Object.keys(scope.activityLog).sort(),
      yesterday: scope.activityLog["2026-09-29"],
      yesterdaySnapshot: scope.dashboardSnapshots[`${activeBookId}:2026-09-29`],
      todayQueue: scope.session.queue.map((card) => card.wordId),
      todayQueueLength: scope.session.queue.length,
      todayActivity: scope.activityLog["2026-09-30"],
      dailyTarget: scope.plan.dailyTarget,
      sessionMeta: {
        activeBatchType: scope.session.activeBatchType,
        baseNewAdded: scope.session.baseNewAdded,
        baseCompleted: scope.session.baseCompleted,
      },
      abilityStatus: scope.progress["ability:n-1"]?.status,
    };
  });

  expect(result.activityDates).toEqual(["2026-09-29", "2026-09-30"]);
  expect(result.yesterday.newWords).toContain("ability");
  expect(result.yesterday.baseCompleted).toBe(true);
  expect(result.yesterdaySnapshot.statuses["ability:n-1"]).toBe("mastered");
  expect(result.abilityStatus).toBe("mastered");
  expect(result.todayQueue).not.toContain("ability");
  expect(result).toMatchObject({ todayQueueLength: 1 });

  const heatColor = await page.locator('.heatmap-day[data-date="2026-09-29"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(heatColor).toBe("#49a96d");
});

test("confusing-word links follow the account to a fresh mobile device", async ({ page, browser }) => {
  test.setTimeout(45000);
  await installFakeCloud(page, {
    found: true,
    revision: 1,
    state: makeState(1),
    updatedAt: "2026-08-08T00:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();
  await page.locator("#closeAccountButton").click();
  await page.locator("#globalHomeNavButton").click();

  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("act");
  await page.locator("#revealButton").click();
  await expect(page.locator("#senseArea")).toBeVisible();
  await page.locator("#revealButton").click();
  await expect(page.locator("#confusionPanel")).toBeVisible();
  await page.locator("#confusionSearchInput").fill("abandon");
  await page.locator('.confusion-search-action[data-word-id="abandon"]').click();

  const linkStatusDuringRound = await page.evaluate(() => {
    const snapshot = window.SenseVocabApp.getState();
    const active = snapshot?.bookStates?.[snapshot.activeBookId] ?? snapshot;
    const localHasLink = Object.values(active?.confusionLinks ?? {}).some((link) => {
      return new Set([link.left, link.right]).has("act") &&
        new Set([link.left, link.right]).has("abandon");
    });
    const remoteSnapshot = window.__fakeCloud.remote?.state;
    const remoteActive = remoteSnapshot?.bookStates?.[remoteSnapshot.activeBookId] ?? remoteSnapshot;
    const remoteHasLink = Object.values(remoteActive?.confusionLinks ?? {}).some((link) => {
      return new Set([link.left, link.right]).has("act") &&
        new Set([link.left, link.right]).has("abandon");
    });
    return { localHasLink, remoteHasLink };
  });
  expect(linkStatusDuringRound).toEqual({ localHasLink: true, remoteHasLink: false });

  await page.locator("#confusionBackButton").click();
  await expect(page.locator("#studyPanel")).toBeVisible();
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  await expect.poll(async () => page.evaluate(() => {
    const snapshot = window.__fakeCloud.remote?.state;
    const active = snapshot?.bookStates?.[snapshot.activeBookId] ?? snapshot;
    return Object.values(active?.confusionLinks ?? {}).some((link) => {
      return new Set([link.left, link.right]).has("act") &&
        new Set([link.left, link.right]).has("abandon");
    });
  })).toBe(true);
  await page.screenshot({
    path: "test-results/confusion-sync-desktop.png",
    fullPage: true,
  });
  const remote = await page.evaluate(() => {
    return JSON.parse(JSON.stringify(window.__fakeCloud.remote));
  });

  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  try {
    const mobilePage = await mobileContext.newPage();
    await installFakeCloud(mobilePage, remote);
    await mobilePage.goto(APP_URL);
    await mobilePage.evaluate(() => localStorage.clear());
    await mobilePage.reload();
    await waitForAccount(mobilePage);
    await login(mobilePage);
    await expect(mobilePage.locator("#accountUserView")).toBeVisible();
    await mobilePage.locator("#closeAccountButton").click();
    await mobilePage.locator("#globalHomeNavButton").click();

    await mobilePage.locator("#wordListButton").click();
    await mobilePage.locator("#wordSearchInput").fill("act");
    await mobilePage.locator('.word-list-item[data-word-id="act"]').click();
    await mobilePage.locator("#revealButton").click();
    await expect(mobilePage.locator("#confusionPanel")).toBeVisible();
    await expect(mobilePage.locator("#confusionCount")).toContainText("2");
    await expect(
      mobilePage.locator('.confusion-globe-word[data-word-id="abandon"]'),
    ).toBeVisible();
    await mobilePage.screenshot({
      path: "test-results/confusion-sync-mobile.png",
      fullPage: true,
    });

    const restored = await mobilePage.evaluate(() => {
      const snapshot = window.SenseVocabApp.getState();
      const active = snapshot.bookStates[snapshot.activeBookId];
      return {
        activeBookId: snapshot.activeBookId,
        activeLinks: Object.keys(active.confusionLinks ?? {}),
        inactiveLinks: Object.keys(
          snapshot.bookStates.ielts?.confusionLinks ?? {},
        ),
        storageKey: window.SenseVocabApp.getActiveStorageKey(),
      };
    });
    expect(restored.activeBookId).toBe("kaoyan");
    expect(restored.activeLinks).toHaveLength(1);
    expect(restored.inactiveLinks).toHaveLength(0);
    expect(restored.storageKey).toBe(ACCOUNT_KEY);
  } finally {
    await mobileContext.close();
  }
});

test("backup import/export and account deletion preserve the separate guest record", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: makeState(19) });
  await page.reload();
  await waitForAccount(page);

  await openData(page);
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#exportDataButton").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^sense-vocab-backup-\d{4}-\d{2}-\d{2}\.json$/);

  await page.locator("#importDataInput").setInputFiles({
    name: "backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify({
      format: "sense-vocab-backup",
      version: 1,
      state: makeState(21),
    })),
  });
  await expect.poll(async () => {
    return page.evaluate((key) => JSON.parse(localStorage.getItem(key)).plan.dailyTarget, STORAGE_KEY);
  }).toBe(21);

  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();
  await page.locator("#deleteAccountButton").click();
  await expect(page.locator("#accountDeleteConfirm")).toBeVisible();
  await expect(page.locator("#confirmDeleteAccountButton")).toBeDisabled();
  await page.locator("#deleteAccountConfirmation").fill("删除");
  await expect(page.locator("#confirmDeleteAccountButton")).toBeDisabled();
  await page.locator("#deleteAccountConfirmation").fill("删除账户");
  await expect(page.locator("#confirmDeleteAccountButton")).toBeEnabled();
  await page.locator("#confirmDeleteAccountButton").click();
  await expect(page.locator("#accountButton")).toHaveAttribute(
    "aria-label",
    "账户，游客",
  );

  const result = await page.evaluate(({ guestKey, accountKey }) => ({
    activeKey: window.SenseVocabApp.getActiveStorageKey(),
    guest: JSON.parse(localStorage.getItem(guestKey)),
    account: localStorage.getItem(accountKey),
    deleted: window.__fakeCloud.deleted,
  }), { guestKey: STORAGE_KEY, accountKey: ACCOUNT_KEY });
  expect(result.activeKey).toBe(STORAGE_KEY);
  expect(result.guest.plan.dailyTarget).toBe(21);
  expect(result.account).toBeNull();
  expect(result.deleted).toBe(true);
});

test("signed-in users can submit text and up to four private feedback images", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await page.locator("#closeAccountButton").click();
  await page.locator("#globalSettingsNavButton").click();
  await page.locator("#homeFeedbackButton").click();
  await expect(page.locator("#accountFeedbackView")).toBeVisible();
  await page.locator("#feedbackMessage").fill("热力图日期显示不正确。");
  await page.locator("#feedbackImageInput").setInputFiles([
    FEEDBACK_IMAGE_PATH,
    FEEDBACK_IMAGE_PATH,
  ]);
  await expect(page.locator("#feedbackImageCount")).toHaveText("2 / 4");
  await expect(page.locator("#feedbackImagePreview img")).toHaveCount(2);
  await expect(page.locator("#submitFeedbackButton")).toBeDisabled();
  await page.locator("#feedbackAttachmentRightsConsent").check();
  await page.locator("#feedbackAttachmentAiDisclosure").selectOption("not_ai");
  await expect(page.locator("#submitFeedbackButton")).toBeEnabled();
  await page.locator("#submitFeedbackButton").click();
  await expect(page.locator("#accountMessage")).toHaveText("反馈已提交。");
  await expect(page.locator("#accountDialog")).toBeHidden();

  const feedbacks = await page.evaluate(() => window.__fakeCloud.feedbacks);
  expect(feedbacks).toHaveLength(1);
  expect(feedbacks[0].message).toBe("热力图日期显示不正确。");
  expect(feedbacks[0].files).toHaveLength(2);
  expect(feedbacks[0].attachmentCompliance).toEqual({
    rightsConfirmed: true,
    aiDisclosure: "not_ai",
  });
  feedbacks[0].files.forEach((file, index) => {
    expect(file.name).toMatch(
      new RegExp(`^feedback-\\d+-${index + 1}\\.jpg$`),
    );
    expect(file.type).toBe("image/jpeg");
    expect(file.size).toBeGreaterThan(0);
    expect(file.size).toBeLessThanOrEqual(5 * 1024 * 1024);
  });
});

test("study feedback binds the current word and stays a compact secondary action", async ({ page }) => {
  await installFakeCloud(page);
  await page.goto(APP_URL);
  await page.evaluate(({ key, state }) => {
    localStorage.clear();
    localStorage.setItem(key, JSON.stringify(state));
  }, { key: STORAGE_KEY, state: makeState(1) });
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await page.locator("#closeAccountButton").click();
  await page.locator("#globalHomeNavButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#studyPanel")).toBeVisible();
  const word = await page.locator("#wordText").textContent();
  const feedbackBox = await page.locator("#studyFeedbackButton").boundingBox();
  const progressBox = await page.locator("#queueProgress").boundingBox();
  expect(feedbackBox.width).toBeLessThanOrEqual(40);
  expect(feedbackBox.height).toBeLessThanOrEqual(40);
  expect(Math.abs(feedbackBox.y - progressBox.y)).toBeLessThan(16);
  await expect(page.locator("#studyFeedbackButton").locator("xpath=.."))
    .toHaveClass(/study-progress-tools/);

  await page.locator("#studyFeedbackButton").click();
  await expect(page.locator("#accountFeedbackView")).toBeVisible();
  await expect(page.locator("#feedbackContext")).toBeVisible();
  await expect(page.locator("#feedbackContextWord")).toHaveText(word);
  await expect(page.locator("#feedbackStructuredFields")).toBeVisible();
  await expect(page.locator("#feedbackIssueSelect option")).toHaveCount(12);
  await expect(page.locator("#submitFeedbackButton")).toBeDisabled();

  await page.locator("#feedbackIssueSelect").selectOption("missing-sense");
  await expect(page.locator("#feedbackMissingSenseField")).toBeVisible();
  await expect(page.locator("#feedbackSenseField")).toBeHidden();
  await page.locator("#feedbackMissingSense").fill("n. 行动的结果");
  await expect(page.locator("#submitFeedbackButton")).toBeEnabled();

  await page.locator("#feedbackIssueSelect").selectOption("other");
  await expect(page.locator("#feedbackMissingSenseField")).toBeHidden();
  await expect(page.locator("#feedbackSenseField")).toBeHidden();
  await expect(page.locator("#feedbackMessageLabel")).toHaveText("问题描述");
  await expect(page.locator("#submitFeedbackButton")).toBeDisabled();
  await page.locator("#feedbackMessage").fill("这个单词还有其他问题。");
  await expect(page.locator("#submitFeedbackButton")).toBeEnabled();

  await page.locator("#feedbackIssueSelect").selectOption("redundant-sense");
  await expect(page.locator("#feedbackSenseField")).toBeVisible();
  await expect(page.locator("#feedbackMessageLabel")).toHaveText("补充说明（可选）");
  await expect(page.locator("#submitFeedbackButton")).toBeDisabled();
  await page.locator("#feedbackSenseSelect").selectOption({ index: 1 });
  await page.locator("#feedbackMessage").fill("这个义项与同词另一义项重复。");
  await expect(page.locator("#submitFeedbackButton")).toBeEnabled();
  await page.screenshot({ path: "test-results/study-feedback-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => {
    return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
  })).toBe(true);
  await expect(page.locator("#feedbackIssueSelect")).toBeVisible();
  await expect(page.locator("#feedbackSenseSelect")).toBeVisible();
  await page.locator("#feedbackMessage").focus();
  const mobileFeedbackViewport = await page.evaluate(() => ({
    controlFontSizes: [
      document.querySelector("#feedbackIssueSelect"),
      document.querySelector("#feedbackSenseSelect"),
      document.querySelector("#feedbackMessage"),
    ].map((control) => Number.parseFloat(getComputedStyle(control).fontSize)),
    scale: window.visualViewport?.scale ?? 1,
  }));
  expect(mobileFeedbackViewport.controlFontSizes.every((size) => size >= 16)).toBe(true);
  expect(mobileFeedbackViewport.scale).toBe(1);
  await page.screenshot({ path: "test-results/study-feedback-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 1100, height: 850 });
  await page.locator("#submitFeedbackButton").click();

  await expect(page.locator("#accountDialog")).toBeHidden();
  await expect(page.locator("#studyPanel")).toBeVisible();
  await expect(page.locator("#wordText")).toHaveText(word);

  const feedback = await page.evaluate(() => window.__fakeCloud.feedbacks.at(-1));
  expect(feedback.message).toContain("问题类型：义项冗余");
  expect(feedback.message).toContain("相关义项：义项 1");
  expect(feedback.message).toContain("补充说明：这个义项与同词另一义项重复。");
  expect(feedback.context).toMatchObject({
    source: "study",
    wordText: word,
    issueType: "redundant-sense",
  });
  expect(feedback.context.wordId).toBeTruthy();
  expect(feedback.context.senseId).toBeTruthy();
  expect(feedback.context.senses).toBeUndefined();
});

test("blank guest mode cannot overwrite a non-empty account after logout and login", async ({ page }) => {
  const remoteState = makeState(55);
  remoteState.introducedWords = ["ability"];
  remoteState.progress["ability:n-1"] = {
    status: "review",
    misses: 0,
    firstSeen: "2026-07-28",
    lastSeen: "2026-07-28",
  };
  await installFakeCloud(page, {
    found: true,
    revision: 7,
    state: remoteState,
    updatedAt: "2026-07-28T00:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);

  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();
  expect(await page.evaluate(() => window.SenseVocabApp.getState().plan.dailyTarget)).toBe(55);

  await page.locator("#logoutButton").click();
  expect(await page.evaluate(() => ({
    activeKey: window.SenseVocabApp.getActiveStorageKey(),
    guestHasData: window.SenseVocabApp.hasLearningData(window.SenseVocabApp.getState()),
  }))).toEqual({
    activeKey: STORAGE_KEY,
    guestHasData: false,
  });

  const savesBeforeLogin = await page.evaluate(() => window.__fakeCloud.saves.length);
  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();
  const result = await page.evaluate(() => ({
    activeKey: window.SenseVocabApp.getActiveStorageKey(),
    dailyTarget: window.SenseVocabApp.getState().plan.dailyTarget,
    introducedWords: window.SenseVocabApp.getState().introducedWords,
    remoteTarget: window.__fakeCloud.remote.state.plan.dailyTarget,
    remoteWords: window.__fakeCloud.remote.state.introducedWords,
    saves: window.__fakeCloud.saves.length,
  }));

  expect(result.activeKey).toBe(ACCOUNT_KEY);
  expect(result.dailyTarget).toBe(55);
  expect(result.introducedWords).toContain("ability");
  expect(result.remoteTarget).toBe(55);
  expect(result.remoteWords).toContain("ability");
  expect(result.saves).toBeGreaterThanOrEqual(savesBeforeLogin);
  expect(await page.evaluate(() => window.__fakeCloud.saves.every((save) =>
    save.state.introducedWords.includes("ability") && save.state.plan.dailyTarget === 55))).toBe(true);
});

test("automatic sync restores cloud data instead of uploading an empty account cache", async ({ page }) => {
  const remoteState = makeState(61);
  remoteState.introducedWords = ["abandon"];
  await installFakeCloud(page, {
    found: true,
    revision: 9,
    state: remoteState,
    updatedAt: "2026-07-28T00:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();

  const savesBefore = await page.evaluate(() => window.__fakeCloud.saves.length);
  await page.evaluate(() => {
    window.SenseVocabApp.replaceActiveState({});
  });

  await expect.poll(async () => page.evaluate(() => {
    return window.SenseVocabApp.getState().plan?.dailyTarget ?? null;
  })).toBe(61);
  const result = await page.evaluate(() => ({
    introducedWords: window.SenseVocabApp.getState().introducedWords,
    remoteTarget: window.__fakeCloud.remote.state.plan.dailyTarget,
    remoteWords: window.__fakeCloud.remote.state.introducedWords,
    saves: window.__fakeCloud.saves.length,
  }));

  expect(result.introducedWords).toContain("abandon");
  expect(result.remoteTarget).toBe(61);
  expect(result.remoteWords).toContain("abandon");
  expect(result.saves).toBe(savesBefore);
});

test("fallback vocabulary freezes account persistence and cloud writes", async ({ page }) => {
  const remoteState = makeState(40);
  remoteState.introducedWords = ["abandon"];
  remoteState.progress["abandon:v-1"] = {
    status: "review",
    misses: 0,
    firstSeen: "2026-07-30",
    lastSeen: "2026-07-30",
  };
  await installFakeCloud(page, {
    found: true,
    revision: 12,
    state: remoteState,
    updatedAt: "2026-07-30T12:00:00.000Z",
  });
  await page.route("**/data/vocabulary-index.json*", (route) => route.abort());
  await page.route("**/data/vocabulary-bundle.json*", (route) => route.abort());
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();

  await page.evaluate(() => {
    localStorage.setItem(
      "sense-vocab-cloud-sync-v1:user-1",
      JSON.stringify({ revision: 12, dirty: true }),
    );
    window.dispatchEvent(new Event("online"));
  });
  await page.waitForTimeout(900);

  const result = await page.evaluate(() => {
    const snapshot = window.SenseVocabApp.getState();
    const active = snapshot.bookStates[snapshot.activeBookId];
    return {
      persistenceSafe: window.SenseVocabApp.isPersistenceSafe(),
      introducedWords: active.introducedWords,
      progress: active.progress,
      saves: window.__fakeCloud.saves.length,
      remoteWords: window.__fakeCloud.remote.state.introducedWords,
    };
  });
  expect(result.persistenceSafe).toBe(false);
  expect(result.introducedWords).toContain("abandon");
  expect(result.progress["abandon:v-1"]?.status).toBe("review");
  expect(result.saves).toBe(0);
  expect(result.remoteWords).toContain("abandon");
  await expect(page.locator("#planButton")).toBeDisabled();
  await expect(page.locator("#wordListButton")).toBeDisabled();
});

test("clean visibility and online events do not rewrite the cloud snapshot", async ({ page }) => {
  const remoteState = makeState(44);
  remoteState.introducedWords = ["abandon"];
  await installFakeCloud(page, {
    found: true,
    revision: 20,
    state: remoteState,
    updatedAt: "2026-07-30T12:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await openData(page);
  await expect(page.locator("#dataPanel")).toBeVisible();

  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await page.locator("#syncNowButton").click();
  await page.waitForTimeout(900);

  expect(await page.evaluate(() => window.__fakeCloud.saves.length)).toBe(0);
});

test("a blocked destructive shrink restores remote records before retrying", async ({ page }) => {
  const remoteState = makeState(52);
  remoteState.introducedWords = ["abandon"];
  remoteState.progress["abandon:v-1"] = {
    status: "review",
    misses: 0,
    firstSeen: "2026-07-30",
    lastSeen: "2026-07-30",
  };
  await installFakeCloud(page, {
    found: true,
    revision: 30,
    state: remoteState,
    updatedAt: "2026-07-30T12:00:00.000Z",
  });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForAccount(page);
  await login(page);
  await expect(page.locator("#accountUserView")).toBeVisible();

  await page.evaluate(() => {
    window.__fakeCloud.blockNextDestructiveWrite = true;
    const next = window.SenseVocabApp.getState();
    next.introducedWords = [];
    next.progress = {};
    next.bookStates[next.activeBookId].introducedWords = [];
    next.bookStates[next.activeBookId].progress = {};
    window.SenseVocabApp.replaceActiveState(next, {
      stampSync: false,
      notify: true,
    });
  });

  await expect.poll(async () => page.evaluate(() => {
    return window.SenseVocabApp.getState().introducedWords.includes("abandon");
  })).toBe(true);
  const result = await page.evaluate(() => ({
    progress: window.SenseVocabApp.getState().progress,
    remoteWords: window.__fakeCloud.remote.state.introducedWords,
    forceFlags: window.__fakeCloud.saves.map((save) => save.force),
  }));
  expect(result.progress["abandon:v-1"]?.status).toBe("review");
  expect(result.remoteWords).toContain("abandon");
  expect(result.forceFlags.every((force) => force === false)).toBe(true);
});
