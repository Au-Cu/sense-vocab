const { test, expect } = require("@playwright/test");
const wordData = require("../data/kaoyan-words.json");

const STORAGE_KEY = "sense-vocab-mvp-kaoyan-plan-v1";
const APP_URL = process.env.APP_URL || "http://127.0.0.1:4173/";
const CONTENT_ADDED_SENSE_KEYS = [
  "volunteer:n-3",
  "prepare:v-2",
  "pension:n-2",
  "port:n-4",
  "pose:n-4",
  "deposit:v-6",
  "deposit:v-7",
  "positive:adj-3",
  "prime:adj-2",
  "resume:n-3",
  "soil:n-2",
  "sanction:n-2",
  "sanction:n-3",
  "consent:n-2",
  "prescribe:v-2",
  "aside:adv-2",
  "solid:adj-5",
  "solo:adv-3",
  "solution:n-3",
  "insult:v-2",
  "specify:v-2",
  "terminal:n-3",
  "revenge:v-2",
  "suspect:v-2",
  "spectrum:n-2",
  "vacant:adj-2",
  "entertain:v-2",
  "resolution:n-2",
  "shiver:n-2",
  "silver:adj-3",
  "versatile:adj-3",
  "turn:v-3",
  "writing:n-2",
  "class:n-3",
  "difference:n-3",
  "site:n-2",
  "remain:v-4",
  "rise:n-6",
  "rise:v-3",
  "network:v-1",
  "mass:n-3",
  "apply:v-4",
  "growth:n-3",
  "stand:n-4",
  "stand:v-3",
  "return:v-3",
  "exercise:v-2",
  "force:n-2",
  "negative:adj-3",
  "range:v-5",
  "guide:n-2",
  "epidemic:adj-1",
  "measure:v-4",
  "story:n-3",
  "global:adj-2",
  "stop:v-2",
  "statement:n-2",
  "charge:v-6",
  "charge:v-7",
  "appeal:n-7",
  "step:n-2",
  "sight:n-2",
  "image:n-3",
  "mention:n-1",
  "stick:v-2",
  "saving:n-1",
  "upset:adj-1",
  "understanding:adj-1",
  "energy:n-2",
  "drive:v-2",
  "pursue:v-4",
  "wear:v-3",
  "north:adj-1",
  "draw:v-4",
  ...require("../data/content-change-sets/op-feedback-2026-10-14-216.json").compatibility.addedSenseKeys,
];

test.use({
  launchOptions: {
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  },
  viewport: { width: 1100, height: 850 },
});

async function reveal(page) {
  await page.locator("#revealButton").click();
  await expect(page.locator("#senseArea")).toBeVisible();
}

async function completeAndAdvance(page) {
  const button = page.locator("#nextButton");
  const initialLabel = (await button.textContent()) ?? "";
  if (!/^(下一词|返回主页)$/.test(initialLabel)) {
    await button.click();
    await expect(button).toHaveText(/^(下一词|返回主页)$/);
  }
  if ((await button.textContent()) === "下一词") {
    await button.click();
  }
}

async function readState(page) {
  return page.evaluate(() => {
    const root = window.SenseVocabApp.getGuestState();
    const activeBook = root?.bookStates?.[root.activeBookId] ?? {};
    return { ...root, ...activeBook };
  });
}

async function waitForState(page, predicate) {
  let saved = null;
  await expect.poll(async () => {
    saved = await readState(page);
    return Boolean(saved && predicate(saved));
  }).toBe(true);
  return saved;
}

async function confirmEveryVisibleSense(page) {
  const senseList = page.locator("#studyPanel #senseList");
  const actionable = senseList.locator(".sense-item:not(:disabled):not(.is-collapsible):visible");
  while (await actionable.count()) {
    await expect(senseList).not.toHaveClass(/is-reordering/);
    await actionable.first().click();
    await expect(senseList).not.toHaveClass(/is-reordering/);
  }
}

async function setStudyDate(page, date) {
  await page.evaluate((value) => localStorage.setItem("sense-vocab-test-date", value), date);
  await page.reload();
}

test("study progress separates stage words from combined sense progress", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.addInitScript(() => {
    window.__vibrationCalls = [];
    Object.defineProperty(Navigator.prototype, "vibrate", {
      configurable: true,
      value(pattern) {
        window.__vibrationCalls.push(pattern);
        return true;
      },
    });
    class RejectedAudioContext {
      constructor() {
        throw new Error("audio blocked by test");
      }
    }
    Object.defineProperty(window, "AudioContext", {
      configurable: true,
      value: RejectedAudioContext,
    });
    Object.defineProperty(window, "webkitAudioContext", {
      configurable: true,
      value: RejectedAudioContext,
    });
  });

  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();

  await expect(page.locator("#queueProgress")).toHaveText("1 / 1");
  await expect(page.locator("#senseProgressLabel")).toHaveText("0 / 4");
  await expect(page.locator("#senseProgressBar")).toHaveAttribute("aria-valuenow", "0");
  await expect(page.locator("#senseProgressBar")).toHaveAttribute("aria-valuemax", "4");
  expect(await page.locator("#studyCompletionFeedback").count()).toBe(0);

  await reveal(page);
  await confirmEveryVisibleSense(page);
  await expect(page.locator("#nextButton")).toBeEnabled();
  await page.locator("#nextButton").click();

  await expect(page.locator("#queueProgress")).toHaveText("1 / 1");
  await expect(page.locator("#senseProgressLabel")).toHaveText("4 / 4");
  await expect(page.locator("#senseProgressBar")).toHaveAttribute("aria-valuenow", "4");
  await expect(page.locator("#senseProgressBar")).toHaveAttribute("aria-valuemax", "4");
  const animationDuration = await page.locator("#studyPanel .word-card-wrap").evaluate(
    (element) => getComputedStyle(element).animationDuration,
  );
  expect(animationDuration).toBe("0.42s");

  await expect(page.locator("#nextButton")).toBeEnabled();
  await expect(page.locator("#nextButton")).toHaveText("返回主页");
  expect(await page.evaluate(() => window.__vibrationCalls)).toEqual([15]);

  await page.locator("#resetButton").click();
  await page.locator("#resetMarkingButton").click();
  expect(await page.locator("#studyCompletionFeedback").count()).toBe(0);
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  expect(await page.evaluate(() => window.__vibrationCalls)).toEqual([15]);
  expect(pageErrors).toEqual([]);
});

for (const reviewedToday of [false, true]) {
test(`home review demand matches both due states (${reviewedToday ? "after first stage" : "before study"})`, async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.clear();
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
  });
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.vocabularyReady === "true");
  await page.evaluate((reviewed) => {
    const root = window.SenseVocabApp.getState();
    const scope = root.bookStates.kaoyan;
    const date = new Date().toLocaleDateString("sv-SE");
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("sv-SE");
    const pending = (status, dueLearningDay, seen = yesterday, day = 4) => ({
      status, dueLearningDay, lastLearningDay: day,
      firstSeen: yesterday, firstSeenActual: yesterday,
      lastSeen: seen, lastSeenActual: seen,
    });
    scope.plan = { dailyTarget: 1, startedOn: yesterday, createdOn: yesterday };
    scope.learningDayCounter = 5;
    scope.introducedWords = ["act", "action", "ability"];
    scope.progress = {
      "act:v-1": pending("reinforce", 5),
      "act:n-3": pending("review", 5),
      "action:n-1": pending("reinforce", 5, reviewed ? date : yesterday, reviewed ? 5 : 4),
      "ability:n-1": pending("review", 6),
      "not-a-known-word:n-1": pending("review", 5),
    };
    scope.session = {
      date, activePlanDate: date, activeLearningDay: 5, baseLearningDay: 5,
      queue: [], currentIndex: 0, baseNewAdded: false, baseCompleted: false,
    };
    Object.assign(root, scope);
    if (!window.SenseVocabApp.replaceActiveState(root, { notify: false })) {
      throw new Error("Cannot persist review-demand fixture");
    }
  }, reviewedToday);
  await expect(page.locator("#todayReviewCount")).toHaveText(reviewedToday ? "1" : "2");
  await page.locator("#startStudyButton").click();
  const reviewWords = await page.evaluate(() => window.SenseVocabApp.getState().session.queue
    .filter((card) => card.type === "review").map((card) => card.wordId));
  expect(reviewWords.sort()).toEqual(reviewedToday ? ["act"] : ["act", "action"]);
});
}

for (const action of ["marking", "relearn"]) {
test(`reset actions keep full storage out of the input frame (${action})`, async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
  });
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await reveal(page);
  await page.locator('.sense-item[data-key="act:v-1"]').click();
  await expect(page.locator("#senseList")).not.toHaveClass(/is-reordering/);
  await page.locator("#resetButton").click();
  if (action === "relearn") await page.locator("#relearnWordButton").click();
  const timing = await page.evaluate(({ key, selector }) => {
    const original = Storage.prototype.setItem;
    let rootWrites = 0;
    Storage.prototype.setItem = function slowRootWrite(name, value) {
      if (name === key) {
        rootWrites += 1;
        const end = performance.now() + 220;
        while (performance.now() < end) {}
      }
      return original.call(this, name, value);
    };
    window.__restoreRootWriter = () => { Storage.prototype.setItem = original; };
    const start = performance.now();
    document.querySelector(selector).click();
    return { elapsed: performance.now() - start, rootWrites };
  }, { key: STORAGE_KEY, selector: action === "relearn" ? "#confirmResetButton" : "#resetMarkingButton" });
  expect(timing.rootWrites).toBe(0);
  expect(timing.elapsed).toBeLessThan(150);
  await page.evaluate(() => {
    window.__restoreRootWriter();
    window.dispatchEvent(new Event("pagehide"));
  });
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const restored = await page.evaluate(() => {
    const scope = window.SenseVocabApp.getState();
    return { status: scope.progress["act:v-1"]?.status ?? "new", phase: scope.session.cardPhase };
  });
  expect(restored).toEqual({ status: "new", phase: action === "relearn" ? "hidden" : "select" });
  if (await page.locator("#homePanel").isVisible()) await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("act");
});
}

test("relearning journals remove persisted progress and can record learning again", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
  });
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.vocabularyReady === "true");
  await page.evaluate(() => {
    const root = window.SenseVocabApp.getState();
    const scope = root.bookStates.kaoyan;
    const date = new Date().toLocaleDateString("sv-SE");
    scope.plan = { dailyTarget: 1, startedOn: date, createdOn: date };
    scope.learningDayCounter = 1;
    scope.introducedWords = ["act", "ability"];
    scope.progress = {
      "act:v-1": { status: "review", dueLearningDay: 2, lastLearningDay: 1 },
      "ability:n-1": { status: "mastered", lastLearningDay: 1 },
    };
    scope.session = null;
    Object.assign(root, scope);
    if (!window.SenseVocabApp.replaceActiveState(root, { notify: false })) throw new Error("Cannot seed reset");
  });
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("act");
  await page.locator("#resetButton").click();
  await page.locator("#relearnWordButton").click();
  await page.locator("#confirmResetButton").click();
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  let saved = await readState(page);
  expect(saved.introducedWords).not.toContain("act");
  expect(saved.progress["act:v-1"]?.status ?? "new").toBe("new");
  expect(saved.progress["ability:n-1"].status).toBe("mastered");
  if (await page.locator("#homePanel").isVisible()) await page.locator("#startStudyButton").click();
  await reveal(page);
  await page.locator('.sense-item[data-key="act:v-1"]').click();
  await expect(page.locator("#senseList")).not.toHaveClass(/is-reordering/);
  await completeAndAdvance(page);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  saved = await readState(page);
  expect(saved.introducedWords).toContain("act");
  expect(saved.progress["act:v-1"].status).toBe("mastered");
  expect(saved.progress["ability:n-1"].status).toBe("mastered");
});

test("study interactions do not block input frames on learning-journal storage", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await reveal(page);
  await page.waitForTimeout(900);

  await page.evaluate(() => {
    const originalGetItem = Storage.prototype.getItem;
    const originalSetItem = Storage.prototype.setItem;
    window.__learningJournalAccesses = 0;
    const blockJournalAccess = (key) => {
      if (!String(key).includes(":learning-journal-v1:")) return;
      window.__learningJournalAccesses += 1;
      const blockedUntil = performance.now() + 250;
      while (performance.now() < blockedUntil) {
        // Simulate a large journal encode/decode on a slower mobile browser.
      }
    };
    Storage.prototype.getItem = function getItemWithoutBlockingInput(key) {
      blockJournalAccess(key);
      return originalGetItem.call(this, key);
    };
    Storage.prototype.setItem = function setItemWithoutBlockingInput(key, value) {
      blockJournalAccess(key);
      return originalSetItem.call(this, key, value);
    };
  });

  const senseTiming = await page.evaluate(() => new Promise((resolve) => {
    const item = document.querySelector(
      "#senseList .sense-item:not(:disabled):not(.is-collapsible)",
    );
    const accessesBefore = window.__learningJournalAccesses;
    const startedAt = performance.now();
    item.click();
    const clickElapsed = performance.now() - startedAt;
    requestAnimationFrame(() => requestAnimationFrame(() => resolve({
      clickElapsed,
      twoFramesElapsed: performance.now() - startedAt,
      accesses: window.__learningJournalAccesses - accessesBefore,
    })));
  }));

  expect(senseTiming.clickElapsed).toBeLessThan(150);
  expect(senseTiming.twoFramesElapsed).toBeLessThan(150);
  expect(senseTiming.accesses).toBe(0);
  await expect(page.locator("#senseList")).not.toHaveClass(/is-reordering/);
  await page.locator("#nextButton").click();
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  await page.waitForTimeout(1200);

  const nextTiming = await page.evaluate(() => {
    const accessesBefore = window.__learningJournalAccesses;
    const startedAt = performance.now();
    document.querySelector("#nextButton").click();
    return {
      elapsed: performance.now() - startedAt,
      accesses: window.__learningJournalAccesses - accessesBefore,
    };
  });

  expect(nextTiming.elapsed).toBeLessThan(150);
  expect(nextTiming.accesses).toBe(0);
  await expect(page.locator("#wordText")).not.toHaveText("act");
});

test("pagehide restores a completed card phase before advancing", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("act");
  await reveal(page);
  await page.waitForTimeout(900);

  await page.locator("#nextButton").click();
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");

  const recovered = await page.evaluate(() => {
    const root = window.SenseVocabApp.getState();
    const session = root.bookStates[root.activeBookId].session;
    return {
      cardPhase: session.cardPhase,
      currentIndex: session.currentIndex,
      queueLength: session.queue.length,
    };
  });
  expect(recovered).toMatchObject({ cardPhase: "examples", currentIndex: 0 });
  expect(recovered.queueLength).toBeGreaterThan(1);

  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("act");
  await expect(page.locator("#nextButton")).toHaveText("下一词");
});

test("advancing stamps the session so a stale completed cloud session cannot win", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#queueProgress")).toHaveText("1 / 2");
  const baseline = await page.evaluate(() => window.SenseVocabApp.getState());

  await reveal(page);
  await page.locator("#nextButton").click();
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  await page.locator("#nextButton").click();
  await expect(page.locator("#queueProgress")).toHaveText("2 / 2");
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const advanced = await waitForState(page, (saved) => saved.session?.currentIndex === 1);

  const result = await page.evaluate(({ baselineState, advancedState }) => {
    const bookId = advancedState.activeBookId;
    const staleCloud = structuredClone(baselineState);
    const staleSession = staleCloud.session;
    staleSession.currentIndex = staleSession.queue.length;
    staleSession.baseCompleted = true;
    const merged = window.SenseVocabSync.mergeStates(advancedState, staleCloud);
    return {
      baselineVector: baselineState._sync.records.session.vector,
      advancedVector: advancedState._sync.records.session.vector,
      mergedIndex: merged.bookStates[bookId].session.currentIndex,
    };
  }, { baselineState: baseline, advancedState: advanced });

  expect(result.advancedVector).not.toEqual(result.baselineVector);
  expect(result.mergedIndex).toBe(1);
});

test("journal recovery keeps the full history beyond the bounded journal window", async ({ page }) => {
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.evaluate((key) => {
    localStorage.clear();
    const root = window.SenseVocabApp.getState();
    const scope = root.bookStates[root.activeBookId];
    scope.studyWindows = Array.from({ length: 50 }, (_, index) => ({
      id: `history-${index}`,
      startedAt: `2026-08-01T08:${String(index).padStart(2, "0")}:00.000Z`,
      endedAt: `2026-08-01T08:${String(index).padStart(2, "0")}:30.000Z`,
      activityDate: "2026-08-01",
      endedDate: "2026-08-01",
      endedReason: "return-home",
    }));
    Object.assign(root, scope);
    localStorage.setItem(key, JSON.stringify(root));
    localStorage.setItem(`${key}:learning-journal-v1:`, JSON.stringify({
      version: 1,
      bookId: root.activeBookId,
      studyWindows: [{
        id: "interrupted-round",
        startedAt: new Date().toISOString(),
        endedAt: null,
        activityDate: new Date().toLocaleDateString("sv-SE"),
      }],
    }));
  }, STORAGE_KEY);
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const windows = await page.evaluate(() => window.SenseVocabApp.getGuestState().bookStates.kaoyan.studyWindows);
  expect(windows).toHaveLength(51);
  expect(windows[0].id).toBe("history-0");
  expect(windows.at(-1).id).toBe("interrupted-round");
});

test("pagehide keeps an active round in the compact journal without a full-state save", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.evaluate(() => {
    window.__roundSaveEvents = [];
    window.addEventListener("sensevocab:state-saved", (event) => {
      window.__roundSaveEvents.push({
        persisted: event.detail?.persisted,
        syncRelevant: event.detail?.syncRelevant,
      });
    });
  });

  await page.locator("#startStudyButton").click();
  await reveal(page);
  await page.locator("#nextButton").click();
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  await page.locator("#nextButton").click();
  await expect(page.locator("#queueProgress")).toHaveText("2 / 2");
  await page.waitForTimeout(1400);

  const beforeSeal = await page.evaluate(() => ({
    events: window.__roundSaveEvents,
    journalKeys: Object.keys(localStorage).filter((key) => (
      key.includes(":learning-journal-v1:")
    )).length,
  }));
  expect(beforeSeal.events.filter((event) => event.syncRelevant !== false)).toEqual([]);
  expect(beforeSeal.journalKeys).toBe(1);

  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  const afterSeal = await page.evaluate(() => ({
    events: window.__roundSaveEvents,
    journalKeys: Object.keys(localStorage).filter((key) => (
      key.includes(":learning-journal-v1:")
    )).length,
  }));
  expect(afterSeal.events.filter((event) => event.syncRelevant !== false)).toEqual([]);
  expect(afterSeal.journalKeys).toBe(1);

  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  expect((await readState(page)).session.currentIndex).toBe(1);
});

test("quota-blocked journals survive repeated cold page reopens", async ({ page, context }) => {
  test.setTimeout(90000);
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("3");
  await page.locator("#savePlanButton").click();
  await context.addInitScript((key) => {
    const originalSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function setItemWithFullLearningStorage(name, value) {
      if (name === key || String(name).startsWith(`${key}:`)) {
        throw new DOMException("Learning storage is full", "QuotaExceededError");
      }
      return originalSet.call(this, name, value);
    };
  }, STORAGE_KEY);
  await page.reload();
  let current = page;
  const completedWords = [];
  for (let round = 0; round < 2; round += 1) {
    await current.waitForFunction(() => document.documentElement.dataset.appReady === "true");
    await current.locator("#startStudyButton").click();
    await expect(current.locator("#queueProgress")).toHaveText(`${round + 1} / 3`);
    completedWords.push(await current.locator("#wordText").textContent());
    await reveal(current);
    await current.locator("#nextButton").click();
    await expect(current.locator("#nextButton")).toHaveText("下一词");
    await current.locator("#nextButton").click();
    await expect(current.locator("#queueProgress")).toHaveText(`${round + 2} / 3`);
    await current.evaluate(() => window.dispatchEvent(new Event("pagehide")));
    await expect.poll(() => current.evaluate(async () => {
      const backend = window.SenseVocabDurableStorage.createIndexedDbBackend({
        databaseName: "sense-vocab-learning-journal-v1",
        storeName: "journals",
      });
      const record = await backend.get(window.SenseVocabApp.getActiveStorageKey());
      return record?.journal?.session?.currentIndex;
    })).toBe(round + 1);
    await current.close();
    current = await context.newPage();
    await current.goto(APP_URL);
  }
  await current.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const restored = await current.evaluate(() => window.SenseVocabApp.getState());
  expect(restored.session.currentIndex).toBe(2);
  expect(restored.activityLog[restored.session.activePlanDate].newWords).toEqual(
    expect.arrayContaining(completedWords),
  );
  expect(Object.keys(restored.progress).some((key) => key.startsWith(`${completedWords[0]}:`))).toBe(true);
  await current.locator("#startStudyButton").click();
  await expect(current.locator("#queueProgress")).toHaveText("3 / 3");
  await expect(current.locator("#nextButton")).not.toHaveText("返回主页");
});

test("an obsolete backup cannot roll back a successfully committed root", async ({ page }) => {
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.evaluate(async (key) => {
    const raw = localStorage.getItem(key);
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw ?? ""));
    const backend = window.SenseVocabDurableStorage.createIndexedDbBackend({
      databaseName: "sense-vocab-learning-journal-v1", storeName: "journals",
    });
    await backend.set(key, {
      version: 1, storageKey: key,
      baseHash: [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join(""),
      journal: { version: 1, bookId: "kaoyan", progress: { "act:v-1": { status: "reinforce" } } },
    });
    const next = window.SenseVocabApp.getState();
    next.bookStates.kaoyan.progress["act:v-1"] = { status: "mastered" };
    Object.assign(next, next.bookStates.kaoyan);
    window.SenseVocabApp.replaceActiveState(next, { notify: false });
  }, STORAGE_KEY);
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  expect(await page.evaluate(() => window.SenseVocabApp.getState().progress["act:v-1"].status)).toBe("mastered");
});

test("production-sized chart history does not block input or lose the interrupted tail", async ({ page }) => {
  test.setTimeout(120000);
  const catalog = require("../data/vocabulary-index.json").books
    .find((book) => book.id === "kaoyan").entries;
  const queue = catalog.filter((entry) => ["act", "action", "activate"].includes(entry.wordId))
    .map((entry) => ({
      wordId: entry.wordId, type: "new",
      activeSenseKeys: entry.senseIds.map((id) => `${entry.wordId}:${id}`),
      senseKeys: entry.senseIds.map((id) => `${entry.wordId}:${id}`),
    }));
  const keys = catalog.filter((entry) => !queue.some((card) => card.wordId === entry.wordId))
    .flatMap((entry) => entry.senseIds.map((id) => `${entry.wordId}:${id}`)).slice(0, 4450);
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const size = await page.evaluate(({ keys: senseKeys, key, queue }) => {
    const app = window.SenseVocabApp;
    const root = app.getState();
    const scope = root.bookStates.kaoyan;
    scope.plan = { dailyTarget: 3, startedOn: "2026-08-01", createdOn: "2026-08-01" };
    scope.dataVersion = 10;
    scope.introducedWords = [...new Set(senseKeys.map((senseKey) => senseKey.split(":")[0]))];
    scope.progress = Object.fromEntries(senseKeys.map((senseKey) => [senseKey, {
      status: "mastered", firstSeenActual: "2026-08-01", lastSeenActual: "2026-08-01",
      statusEnteredAt: "2026-08-01T08:00:00.000Z", updatedAt: "2026-08-01T08:00:00.000Z",
    }]));
    const today = new Date().toLocaleDateString("sv-SE");
    scope.session = {
      date: today, activePlanDate: today, currentIndex: 0, cardPhase: "hidden", baseCompleted: false,
      queue,
    };
    for (let index = 0; index < 65; index += 1) {
      const date = new Date(Date.UTC(2026, 6, 1 + index)).toISOString().slice(0, 10);
      scope.studyWindows.push({
        id: `historical-${index}`, startedAt: `${date}T08:00:00.000Z`,
        endedAt: `${date}T09:00:00.000Z`, activityDate: date, endedDate: date,
      });
      scope.activityLog[date] = { newWords: ["ability"], newCount: 1, target: 1, reviewWords: [] };
      scope.dashboardSnapshots[`kaoyan:${date}`] = {
        date, version: 1,
        statuses: Object.fromEntries(senseKeys.map((senseKey) => [senseKey, "mastered"])),
        enteredAt: Object.fromEntries(senseKeys.map((senseKey) => [senseKey, `${date}T08:00:00.000Z`])),
      };
    }
    Object.assign(root, scope);
    const bytes = new TextEncoder().encode(JSON.stringify(root)).byteLength;
    if (!app.replaceActiveState(root, { notify: false })) throw new Error("Fixture could not be persisted");
    const originalSet = Storage.prototype.setItem;
    Storage.prototype.setItem = function failFullRoot(name, value) {
      if (name === key) throw new DOMException("Root quota is full", "QuotaExceededError");
      return originalSet.call(this, name, value);
    };
    return bytes;
  }, { keys, queue, key: STORAGE_KEY });
  expect(size).toBeGreaterThan(15_000_000);
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#queueProgress")).toHaveText("1 / 3");
  const word = await page.locator("#wordText").textContent();
  await page.locator("#audioButton").click();
  const inputFrame = async (selector) => page.evaluate(async (target) => {
    const started = performance.now();
    document.querySelector(target).click();
    return new Promise((resolve) => requestAnimationFrame(() => resolve(performance.now() - started)));
  }, selector);
  expect(await inputFrame("#revealButton")).toBeLessThan(200);
  await expect(page.locator("#nextButton")).toHaveText("完成");
  expect(await inputFrame("#nextButton")).toBeLessThan(200);
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  expect(await inputFrame("#nextButton")).toBeLessThan(200);
  await expect(page.locator("#queueProgress")).toHaveText("2 / 3");
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const restored = await page.evaluate((wordId) => {
    const root = window.SenseVocabApp.getState();
    return {
      index: root.session.currentIndex,
      introduced: root.introducedWords.includes(wordId),
      tail: root.activityLog[root.session.activePlanDate]?.newWords,
      windows: root.studyWindows.filter((entry) => entry.id.startsWith("historical-")).length,
      snapshots: Object.keys(root.dashboardSnapshots).length,
      progress: Object.keys(root.progress).length,
    };
  }, word);
  expect(restored).toMatchObject({ index: 1, introduced: true, windows: 65 });
  expect(restored.tail).toContain(word);
  expect(restored.snapshots).toBeGreaterThanOrEqual(65);
  expect(restored.progress).toBeGreaterThanOrEqual(4450);
});

test("vocabulary loading removes redundant owned caches without deleting learning records", async ({ page }) => {
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.waitForFunction(() => document.documentElement.dataset.vocabularyReady === "true");
  await page.evaluate(async () => {
    const root = window.SenseVocabApp.getState();
    root.bookStates.kaoyan.progress["act:v-1"] = { status: "mastered" };
    Object.assign(root, root.bookStates.kaoyan);
    if (!window.SenseVocabApp.replaceActiveState(root, { notify: false })) {
      throw new Error("Learning fixture could not be persisted");
    }
    const owned = await caches.open("sense-vocab-vocabulary-obsolete");
    await owned.put("./obsolete-vocabulary", new Response("obsolete"));
    const unrelated = await caches.open("other-app-test");
    await unrelated.put("./other-resource", new Response("retain"));
  });
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.vocabularyReady === "true");
  await expect.poll(() => page.evaluate(async () => (
    (await caches.keys()).filter((name) => name.startsWith("sense-vocab-vocabulary-"))
  ))).toEqual([]);
  expect(await page.evaluate(async () => caches.has("other-app-test"))).toBe(true);
  expect(await page.evaluate(() => window.SenseVocabApp.getState().progress["act:v-1"].status))
    .toBe("mastered");
});

test("a failed cloud replacement rolls back the live learning round", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#queueProgress")).toHaveText("1 / 2");

  const result = await page.evaluate(() => {
    const app = window.SenseVocabApp;
    const before = app.getState();
    const bookId = before.activeBookId;
    const replacement = structuredClone(before);
    const replacementSession = replacement.bookStates[bookId].session;
    replacementSession.currentIndex = replacementSession.queue.length;
    replacementSession.baseCompleted = true;
    Object.assign(replacement, replacement.bookStates[bookId]);
    const activeKey = app.getActiveStorageKey();
    const nativeSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function setItemWithQuota(key, value) {
      if (key === activeKey) {
        throw new DOMException("The quota has been exceeded.", "QuotaExceededError");
      }
      return nativeSetItem.call(this, key, value);
    };
    try {
      const persisted = app.replaceActiveState(replacement, {
        notify: false,
        stampSync: false,
        preserveNavigation: true,
      });
      const after = app.getState();
      return {
        persisted,
        beforeIndex: before.bookStates[bookId].session.currentIndex,
        afterIndex: after.bookStates[bookId].session.currentIndex,
        queueLength: after.bookStates[bookId].session.queue.length,
      };
    } finally {
      Storage.prototype.setItem = nativeSetItem;
    }
  });

  expect(result.persisted).toBe(false);
  expect(result.beforeIndex).toBe(0);
  expect(result.afterIndex).toBe(0);
  expect(result.afterIndex).toBeLessThan(result.queueLength);
  await expect(page.locator("#studyPanel")).toBeVisible();
  await expect(page.locator("#nextButton")).not.toHaveText("返回主页");
});

test("returning home renders the sealed round immediately and emits one sync save", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();
  await page.evaluate(() => {
    window.__roundSaveEvents = [];
    window.addEventListener("sensevocab:state-saved", (event) => {
      window.__roundSaveEvents.push({
        persisted: event.detail?.persisted,
        syncRelevant: event.detail?.syncRelevant,
      });
    });
  });

  await page.locator("#startStudyButton").click();
  await reveal(page);
  await page.locator('[data-key="act:v-1"]').click();
  await expect(page.locator("#senseList")).not.toHaveClass(/is-reordering/);
  await completeAndAdvance(page);

  // The reinforcement queue must use the live statuses before the round is sealed.
  await expect(page.locator("#cardMode")).toHaveText("强化");
  expect(await page.evaluate(() => (
    window.__roundSaveEvents.filter((event) => event.syncRelevant !== false).length
  ))).toBe(0);

  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  await expect(page.locator("#homeCompletedWords")).toHaveText("1");
  await expect(page.locator("#todayReinforceCount")).toHaveText("1");
  await expect.poll(() => page.evaluate(() => (
    window.__roundSaveEvents.filter((event) => event.syncRelevant !== false).length
  ))).toBe(1);

  const sealed = await page.evaluate(() => ({
    syncEvents: window.__roundSaveEvents.filter((event) => event.syncRelevant !== false),
    journalKeys: Object.keys(localStorage).filter((key) => (
      key.includes(":learning-journal-v1:")
    )).length,
  }));
  expect(sealed.syncEvents).toHaveLength(1);
  expect(sealed.journalKeys).toBe(0);
});

test("mobile completion feedback stays within the viewport without vibration support", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    try {
      delete Navigator.prototype.vibrate;
    } catch {
      // Older browsers may expose a non-configurable property.
    }
  });

  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await page.locator("#audioButton").click();

  const layout = await page.evaluate(() => {
    const progress = document.querySelector(".study-sense-progress").getBoundingClientRect();
    const bar = document.querySelector("#senseProgressBar").getBoundingClientRect();
    return {
      progressRight: progress.right,
      barRight: bar.right,
      viewport: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    };
  });
  expect(layout.progressRight).toBeLessThanOrEqual(layout.viewport + 1);
  expect(layout.barRight).toBeLessThanOrEqual(layout.viewport + 1);
  expect(layout.scrollWidth).toBeLessThanOrEqual(layout.viewport + 1);

  await reveal(page);
  await confirmEveryVisibleSense(page);
  await page.locator("#nextButton").click();
  await expect(page.locator("#senseProgressLabel")).toHaveText("4 / 4");
  expect(pageErrors).toEqual([]);
});

test("sense states follow new, reinforcement, review, and double-check mastery", async ({ page }) => {
  await page.addInitScript(() => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super(localStorage.getItem("sense-vocab-test-date") || "2026-07-16T12:00:00Z");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
  });

  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("act");
  await expect(page.locator("#reviewCount")).toHaveText("0/0");
  await expect(page.locator("#newCount")).toHaveText("0/4");
  await expect(page.locator("#learningCount")).toHaveText("0/0");
  await expect(page.locator("#queueProgress")).toHaveText("1 / 1");

  // Day 1: one sense is familiar immediately; the other three need reinforcement.
  await reveal(page);
  await page.locator('[data-key="act:v-1"]').click();
  await expect(page.locator("#newCount")).toHaveText("1/4");
  await completeAndAdvance(page);
  await expect(page.locator("#cardMode")).toHaveText("强化");
  await expect(page.locator("#wordText")).toHaveText("act");
  await expect(page.locator("#newCount")).toHaveText("4/4");
  await expect(page.locator("#learningCount")).toHaveText("0/3");
  await expect(page.locator("#queueProgress")).toHaveText("1 / 1");

  // One reinforcement confirmation becomes pending review; two misses stay pending reinforcement.
  await reveal(page);
  await page.locator('[data-key="act:v-2"]').click();
  await completeAndAdvance(page);
  let state = await waitForState(page, (saved) => saved.progress["act:v-2"]?.status === "review");
  expect(state.progress["act:v-1"].status).toBe("mastered");
  expect(state.progress["act:v-2"].status).toBe("review");
  expect(state.progress["act:n-3"].status).toBe("reinforce");
  expect(state.progress["act:n-4"].status).toBe("reinforce");

  // Keep the next days focused on review by marking the full word list as introduced.
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await page.evaluate(async ({ key, addedSenseKeys }) => {
    const entries = await fetch("./data/kaoyan-words.json", { cache: "no-store" }).then((response) => response.json());
    const saved = JSON.parse(localStorage.getItem(key));
    saved.introducedWords = entries.map((entry) => entry.id);
    addedSenseKeys.forEach((senseKey) => {
      saved.progress[senseKey] ??= { status: "mastered" };
    });
    localStorage.setItem(key, JSON.stringify(saved));
  }, { key: STORAGE_KEY, addedSenseKeys: CONTENT_ADDED_SENSE_KEYS });

  // Day 2 morning: review + familiar => mastered; reinforce + familiar => review;
  // an unconfirmed sense remains reinforce and must appear again at the end of the day.
  await setStudyDate(page, "2026-07-17T12:00:00Z");
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("复习");
  await expect(page.locator("#queueProgress")).toHaveText("1 / 1");
  await reveal(page);
  await expect(page.locator('[data-key="act:v-1"]')).toHaveClass(/is-mastered/);
  await expect(page.locator(".sense-item").last()).toHaveAttribute("data-key", "act:v-1");
  await expect(page.locator('[data-key="act:v-2"]')).not.toHaveClass(/is-mastered|is-confirmed/);
  await page.locator('[data-key="act:v-2"]').click();
  await page.locator('[data-key="act:n-3"]').click();
  await completeAndAdvance(page);
  await expect(page.locator("#cardMode")).toHaveText("强化");
  await reveal(page);
  await expect(page.locator('[data-key="act:n-3"]')).toHaveClass(/is-confirmed/);
  await expect(page.locator('[data-key="act:n-3"]')).toBeDisabled();
  await expect(page.locator('.sense-item[data-key="act:n-4"]')).toBeVisible();
  await expect(page.locator('[data-key="act:n-4"]')).toBeEnabled();
  await page.locator('[data-key="act:n-4"]').click();
  await completeAndAdvance(page);

  state = await waitForState(page, (saved) => saved.progress["act:n-4"]?.status === "review");
  expect(state.progress["act:v-2"].status).toBe("mastered");
  expect(state.progress["act:n-3"].status).toBe("review");
  expect(state.progress["act:n-4"].status).toBe("review");

  // Day 3: an unconfirmed pending-review sense falls back to reinforcement that same day.
  await setStudyDate(page, "2026-07-18T12:00:00Z");
  await page.locator("#startStudyButton").click();
  await reveal(page);
  await page.locator('[data-key="act:n-4"]').click();
  await completeAndAdvance(page);
  await expect(page.locator("#cardMode")).toHaveText("强化");
  await reveal(page);
  await expect(page.locator('[data-key="act:n-3"]')).toBeEnabled();
  await expect(page.locator('[data-key="act:n-3"]')).not.toHaveClass(/is-confirmed|is-mastered/);
  await page.locator('[data-key="act:n-3"]').click();
  await completeAndAdvance(page);

  state = await waitForState(page, (saved) => (
    saved.progress["act:n-3"]?.status === "review" &&
    saved.progress["act:n-4"]?.status === "mastered"
  ));
  expect(state.progress["act:n-3"].status).toBe("review");
  expect(state.progress["act:n-4"].status).toBe("mastered");

  // Day 4: the second morning confirmation finally moves the sense into mastery.
  await setStudyDate(page, "2026-07-19T12:00:00Z");
  await page.locator("#startStudyButton").click();
  await reveal(page);
  await page.locator('[data-key="act:n-3"]').click();
  await completeAndAdvance(page);

  state = await waitForState(page, (saved) => saved.progress["act:n-3"]?.status === "mastered");
  expect(state.progress["act:n-3"].status).toBe("mastered");
  expect(Object.values(state.progress).filter((item) => item.status !== "mastered")).toEqual([]);
});

test("legacy learning progress migrates to pending reinforcement", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.setItem(storageKey, JSON.stringify({
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-07-01",
        createdOn: "2026-07-01",
        updatedOn: "2026-07-01",
      },
      session: null,
      introducedWords: ["act"],
      progress: {
        "act:v-1": {
          status: "learning",
          misses: 1,
          dueDate: "2000-01-01",
          firstSeen: "2026-07-01",
          lastSeen: "2026-07-01",
          masteredOn: null,
        },
      },
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await expect(page.locator("#startStudyButton")).toBeEnabled();
  const state = await readState(page);
  expect(state.progress["act:v-1"].status).toBe("reinforce");
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("复习");
  await expect(page.locator("#wordText")).toHaveText("act");
});

test("home shows all three parts of today's plan without duplicate totals", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.setItem(storageKey, JSON.stringify({
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-07-01",
        createdOn: "2026-07-01",
        updatedOn: "2026-07-01",
      },
      session: null,
      introducedWords: ["act"],
      progress: {
        "act:v-1": {
          status: "reinforce",
          misses: 1,
          dueDate: "2000-01-01",
          firstSeen: "2026-07-01",
          lastSeen: "2026-07-01",
          masteredOn: null,
        },
        "act:v-2": {
          status: "review",
          misses: 0,
          dueDate: "2000-01-01",
          firstSeen: "2026-07-01",
          lastSeen: "2026-07-01",
          masteredOn: null,
        },
        "act:n-3": {
          status: "reinforce",
          misses: 1,
          dueDate: "2000-01-01",
          firstSeen: "2026-07-01",
          lastSeen: "2026-07-01",
          masteredOn: null,
        },
        "act:n-4": {
          status: "review",
          misses: 0,
          dueDate: "2000-01-01",
          firstSeen: "2026-07-01",
          lastSeen: "2026-07-01",
          masteredOn: null,
        },
      },
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await expect(page.locator("#todayPlanHeading")).toHaveText("今日计划");
  await expect(page.locator("#todayNewCount")).toHaveText("1");
  await expect(page.locator("#todayReinforceCount")).toHaveText("1");
  await expect(page.locator("#todayReviewCount")).toHaveText("1");
  await expect(page.locator(".today-plan-item small")).toHaveText([
    "待新学单词",
    "待强化单词",
    "待复习单词",
  ]);
  await expect(page.locator("#homePlanMeta")).not.toContainText("剩余");
  await expect(page.locator("#homePlanMeta")).not.toContainText("预计");
});

test("advance runs the full next plan day while incremental only adds new words", async ({ page }) => {
  await page.addInitScript(() => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-16T12:00:00Z");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
  });

  const seedState = {
    view: "home",
    plan: {
      dailyTarget: 1,
      startedOn: "2026-07-16",
      createdOn: "2026-07-16",
      updatedOn: "2026-07-16",
      advancedDays: 0,
    },
    session: {
      date: "2026-07-16",
      queue: [],
      currentIndex: 0,
      revealed: false,
      cardPhase: "hidden",
      baseNewAdded: true,
      baseCompleted: true,
      activeBatchType: "planned",
      activePlanDate: "2026-07-16",
      extraBatches: 0,
      advanceBatches: 0,
      advanceShiftCommitted: false,
      reinforcementAdded: true,
      reinforcedKeys: [],
    },
    introducedWords: ["act"],
    progress: {
      "act:v-1": {
        status: "reinforce",
        misses: 1,
        dueDate: "2026-07-17",
        firstSeen: "2026-07-16",
        lastSeen: "2026-07-16",
        masteredOn: null,
      },
      "act:v-2": {
        status: "review",
        misses: 0,
        dueDate: "2026-07-17",
        firstSeen: "2026-07-16",
        lastSeen: "2026-07-16",
        masteredOn: null,
      },
    },
  };

  async function restoreSeed() {
    await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
    const persisted = await page.evaluate((value) => {
      return window.SenseVocabApp.replaceActiveState(value, {
        notify: false,
        stampSync: false,
        syncRelevant: false,
      });
    }, seedState);
    expect(persisted).toBe(true);
    await page.waitForFunction((key) => {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved?.introducedWords?.includes("act");
    }, STORAGE_KEY);
  }

  await page.goto(APP_URL);
  await restoreSeed();

  // Incremental learning must ignore words whose review is only due tomorrow.
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("增量");
  let saved = await waitForState(page, (state) => state.session?.queue?.length > 0);
  expect(saved.introducedWords).toContain("act");
  expect(saved.session.queue[0].wordId).not.toBe("act");
  await expect(page.locator("#wordText")).not.toHaveText("act");
  expect(saved.progress["act:v-1"].status).toBe("reinforce");
  expect(saved.progress["act:v-2"].status).toBe("review");

  await restoreSeed();

  // Advance learning must reproduce tomorrow's review -> new -> reinforcement flow.
  await page.locator("#advanceStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("复习");
  await expect(page.locator("#wordText")).toHaveText("act");
  await expect(page.locator("#studyDate")).toHaveCount(0);
  await expect(page.locator(".study-progress-row")).not.toContainText("实际日期");
  await reveal(page);
  await page.locator('[data-key="act:v-1"]').click();
  await page.locator('[data-key="act:v-2"]').click();
  await completeAndAdvance(page);

  await expect(page.locator("#cardMode")).toHaveText("提前");
  await expect(page.locator("#wordText")).not.toHaveText("act");
  const advancedWord = await page.locator("#wordText").textContent();
  await reveal(page);
  await completeAndAdvance(page);

  await expect(page.locator("#cardMode")).toHaveText("强化");
  await expect(page.locator("#wordText")).toHaveText(advancedWord);
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);
  await expect(page.locator("#cardMode")).toHaveText("提前学习完成");

  saved = await waitForState(page, (state) => (
    state.session?.activePlanDate === "2026-07-17" && state.plan?.advancedDays === 1
  ));
  expect(saved.session.activePlanDate).toBe("2026-07-17");
  expect(saved.plan.advancedDays).toBe(1);
  expect(saved.progress["act:v-1"].status).toBe("review");
  expect(saved.progress["act:v-1"].dueDate).toBe("2026-07-18");
  expect(saved.progress["act:v-2"].status).toBe("mastered");
});

test("advance learning shifts the remaining plan forward by one day", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();
  await expect(page.locator("#advanceStudyButton")).toBeHidden();

  await page.locator("#startStudyButton").click();
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();

  await expect(page.locator("#startStudyButton")).toHaveText("增量学习");
  await expect(page.locator("#advanceStudyButton")).toBeVisible();
  await expect(page.locator("#advanceStudyButton")).toHaveText("提前学习");
  await page.screenshot({ path: "test-results/advance-study-home-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator("#advanceStudyButton")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  await page.screenshot({ path: "test-results/advance-study-home-mobile.png", fullPage: true });
  const completionBefore = await page.locator("#homeCompletionDate").textContent();

  await page.locator("#advanceStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("提前");
  await expect(page.locator("#wordText")).not.toHaveText("act");
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);
  await expect(page.locator("#cardMode")).toHaveText("提前学习完成");
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();

  await expect(page.locator("#homePanel")).toBeVisible();
  const completionAfter = await page.locator("#homeCompletionDate").textContent();
  const dayShift = Math.round((new Date(completionBefore) - new Date(completionAfter)) / 86400000);
  expect(dayShift).toBe(1);
  const state = await waitForState(page, (saved) => saved.plan?.advancedDays === 1);
  expect(state.plan.advancedDays).toBe(1);
  expect(state.introducedWords.length).toBe(2);
  await expect(page.locator("#homePlanMeta")).toContainText("计划已提前 1 天");
  await expect(page.locator("#advanceStudyButton")).toBeHidden();

  // Incremental learning remains a separate entry and does not change the advance counter.
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("增量");
  expect((await readState(page)).plan.advancedDays).toBe(1);
});

test("familiar senses move to the bottom and word-level resets restore the right snapshot", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("act");
  await reveal(page);

  const first = page.locator(".sense-item").first();
  const firstKey = await first.getAttribute("data-key");
  await page.evaluate(() => {
    window.__senseReorderDurations = [];
    const nativeAnimate = Element.prototype.animate;
    Element.prototype.animate = function trackSenseReorder(keyframes, options) {
      const duration = typeof options === "number" ? options : options?.duration;
      if (this.classList?.contains("sense-item")) {
        window.__senseReorderDurations.push(duration);
      }
      return nativeAnimate.call(this, keyframes, options);
    };
  });
  const tapFeedback = await first.evaluate((item) => {
    item.click();
    const animation = item.getAnimations().find((entry) => entry.effect.getTiming().duration === 64);
    return {
      confirming: item.classList.contains("is-confirming"),
      duration: animation?.effect.getTiming().duration ?? null,
    };
  });
  expect(tapFeedback).toEqual({ confirming: true, duration: 64 });
  await expect.poll(() => page.evaluate(() => (
    window.__senseReorderDurations.filter((duration) => duration === 220).length
  ))).toBeGreaterThanOrEqual(2);
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  expect((await readState(page)).progress[firstKey].status).toBe("mastered");
  await page.screenshot({ path: "test-results/familiar-sense-reordering.png", fullPage: true });
  await page.waitForTimeout(550);
  await expect(page.locator(`.sense-item[data-key="${firstKey}"]`)).toHaveClass(/is-mastered/);
  await expect(page.locator(".sense-item").last()).toHaveAttribute("data-key", firstKey);
  await expect(page.locator("#senseList")).not.toHaveClass(/is-reordering/);
  await page.screenshot({ path: "test-results/familiar-sense-bottom.png", fullPage: true });

  await page.locator("#resetButton").click();
  await page.locator("#resetMarkingButton").click();
  await expect(page.locator("#resetDialog")).toBeHidden();
  await expect(page.locator(`.sense-item[data-key="${firstKey}"]`)).not.toHaveClass(/is-mastered|is-confirmed/);
  let saved = await waitForState(page, (candidate) => !candidate.progress[firstKey]);
  expect(saved.progress[firstKey]).toBeUndefined();

  await page.locator(`.sense-item[data-key="${firstKey}"]`).click();
  await page.waitForTimeout(950);
  await completeAndAdvance(page);
  await expect(page.locator("#cardMode")).toHaveText("强化");
  await reveal(page);
  const reinforcementSense = page.locator(".sense-item:not(:disabled)").first();
  const reinforcementKey = await reinforcementSense.getAttribute("data-key");
  await reinforcementSense.click();
  await page.waitForTimeout(950);
  let reinforcementState = await readState(page);
  expect(reinforcementState.progress[reinforcementKey].status).toBe("review");

  // The snapshot belongs to this reinforcement encounter, not the start of the day.
  await page.locator("#resetButton").click();
  await page.locator("#resetMarkingButton").click();
  await expect(page.locator("#resetDialog")).toBeHidden();
  reinforcementState = await readState(page);
  expect(reinforcementState.progress[firstKey].status).toBe("mastered");
  expect(reinforcementState.progress[reinforcementKey].status).toBe("reinforce");

  await page.locator("#resetButton").click();
  await page.locator("#relearnWordButton").click();
  await expect(page.locator("#resetConfirmCopy")).toContainText("待新学状态");
  await page.locator("#confirmResetButton").click();
  await expect(page.locator("#senseArea")).toBeHidden();
  saved = await waitForState(page, (candidate) => !candidate.introducedWords.includes("act"));
  expect(saved.introducedWords).not.toContain("act");
  expect(Object.keys(saved.progress).filter((key) => key.startsWith("act:"))).toEqual([]);
});

test("reinforcement reset preserves senses promoted during the morning review", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-08-03T12:00:00+08:00");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.clear();
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 10,
      view: "study",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-08-01",
        createdOn: "2026-08-01",
        updatedOn: "2026-08-01",
      },
      introducedWords: ["act"],
      progress: {
        "act:v-1": { status: "review", dueDate: "2026-08-04", dueLearningDay: 3 },
        "act:v-2": { status: "reinforce", dueDate: "2026-08-03", dueLearningDay: 2 },
        "act:n-3": { status: "mastered", masteredOn: "2026-08-02" },
        "act:n-4": { status: "mastered", masteredOn: "2026-08-02" },
      },
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 2,
      wordListSort: "mastery",
      session: {
        date: "2026-08-03",
        queue: [{
          type: "reinforcement",
          wordId: "act",
          activeSenseKeys: ["act:v-2"],
          senseKeys: ["act:v-1", "act:v-2", "act:n-3", "act:n-4"],
          confirmedKeys: ["act:v-1"],
          expandedMasteredKeys: [],
        }],
        currentIndex: 0,
        revealed: true,
        cardPhase: "select",
        baseNewAdded: true,
        baseCompleted: false,
        activeBatchType: "planned",
        activePlanDate: "2026-08-03",
        reinforcementAdded: true,
        reinforcedKeys: [],
        reviewPromotedKeys: ["act:v-1"],
        activeLearningDay: 2,
        baseLearningDay: 2,
        snapshotTimingVersion: 2,
      },
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("强化");
  await expect(page.locator('[data-key="act:v-1"]')).toHaveClass(/is-confirmed/);
  await expect(page.locator('[data-key="act:v-2"]')).toBeEnabled();

  await page.locator('[data-key="act:v-2"]').click();
  let saved = await waitForState(page, (state) => (
    Array.isArray(state.session?.queue?.[0]?.encounterSnapshot?.confirmedKeys)
  ));
  expect(saved.session.queue[0].encounterSnapshot.confirmedKeys).toEqual(["act:v-1"]);

  // Simulate a card snapshot persisted by the previous release.
  await page.evaluate((storageKey) => {
    const savedState = JSON.parse(localStorage.getItem(storageKey));
    delete savedState.session.queue[0].encounterSnapshot.confirmedKeys;
    localStorage.setItem(storageKey, JSON.stringify(savedState));
  }, STORAGE_KEY);
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#cardMode")).toHaveText("强化");
  await page.locator("#resetButton").click();
  await page.locator("#resetMarkingButton").click();

  await expect(page.locator('[data-key="act:v-1"]')).toHaveClass(/is-confirmed/);
  await expect(page.locator('[data-key="act:v-1"]')).toBeDisabled();
  await expect(page.locator('[data-key="act:v-2"]')).toBeEnabled();
  saved = await readState(page);
  expect(saved.progress["act:v-1"].status).toBe("review");
  expect(saved.progress["act:v-2"].status).toBe("reinforce");
});

test("long words stay inside the word card on desktop and mobile", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(async ({ key, addedSenseKeys }) => {
    const now = new Date();
    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
    const progress = Object.fromEntries(
      addedSenseKeys.map((senseKey) => [senseKey, { status: "mastered" }]),
    );
    localStorage.setItem(key, JSON.stringify({
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: date,
        createdOn: date,
        updatedOn: date,
        advancedDays: 0,
      },
      session: null,
      introducedWords: (await fetch("./data/kaoyan-words.json").then((response) => response.json()))
        .filter((entry) => entry.id !== "semiconductor")
        .map((entry) => entry.id),
      progress,
    }));
  }, { key: STORAGE_KEY, addedSenseKeys: CONTENT_ADDED_SENSE_KEYS });
  await page.reload();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("semiconductor");

  async function expectWordInsideCard() {
    await page.waitForTimeout(100);
    const boxes = await page.evaluate(() => {
      const word = document.querySelector("#wordText").getBoundingClientRect();
      const card = document.querySelector("#revealButton").getBoundingClientRect();
      const panelElement = document.querySelector("#studyPanel");
      const panel = panelElement.getBoundingClientRect();
      const shellElement = document.querySelector(".app-shell");
      const shell = shellElement.getBoundingClientRect();
      const viewport = document.documentElement.clientWidth;
      const overflowing = [...document.querySelectorAll("body *")]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            tag: element.tagName,
            id: element.id,
            className: element.className,
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          };
        })
        .filter((item) => item.right > viewport + 1 || item.left < -1)
        .slice(0, 12);
      return {
        word,
        card,
        panel,
        shell,
        panelStyle: {
          width: getComputedStyle(panelElement).width,
          minWidth: getComputedStyle(panelElement).minWidth,
        },
        shellStyle: {
          width: getComputedStyle(shellElement).width,
          columns: getComputedStyle(shellElement).gridTemplateColumns,
        },
        scrollWidth: document.documentElement.scrollWidth,
        viewport,
        overflowing,
      };
    });
    expect(boxes.word.left).toBeGreaterThanOrEqual(boxes.card.left);
    expect(boxes.word.right).toBeLessThanOrEqual(boxes.card.right);
    expect(boxes.scrollWidth, JSON.stringify(boxes)).toBeLessThanOrEqual(boxes.viewport);
  }

  await expectWordInsideCard();
  await page.screenshot({ path: "test-results/long-word-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await expectWordInsideCard();
  await page.screenshot({ path: "test-results/long-word-mobile.png", fullPage: true });
});

test("study navigation, IPA, and reset entry points follow the revised UI", async ({ page }) => {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("3");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();

  await expect(page.locator("#studyDate")).toHaveCount(0);
  await expect(page.locator(".study-progress-row")).not.toContainText("实际日期");
  await expect(page.locator("#exitStudyButton")).toHaveText("返回");

  await reveal(page);
  const senseCount = await page.locator(".sense-item").count();
  expect(senseCount).toBeGreaterThan(0);
  await expect(page.locator(".sense-ipa")).toHaveCount(senseCount);
  for (const value of await page.locator(".sense-ipa").allTextContents()) {
    expect(value).toMatch(/^\/.+\/$/);
  }

  const firstSenseKey = await page.locator(".sense-item").first().getAttribute("data-key");
  const firstSense = page.locator(`.sense-item[data-key="${firstSenseKey}"]`);
  await firstSense.click();
  await expect(firstSense).toHaveClass(/is-mastered/);
  await page.locator("#resetButton").click();
  await expect(page.locator("#resetDialog")).toBeVisible();
  await expect(page.locator("#resetDialog")).toContainText("重置本次标记");
  await expect(page.locator("#resetDialog")).toContainText("重学该单词");
  await expect(page.locator("#resetDialog")).not.toContainText("重置全部进度");
  await page.locator("#resetMarkingButton").click();
  await expect(page.locator("#resetDialog")).toBeHidden();
  await expect(firstSense).not.toHaveClass(/is-mastered/);

  await page.locator("#exitStudyButton").click();
  await expect(page.locator("#returnDialog")).toBeVisible();
  await expect(page.locator("#previousWordButton")).toBeDisabled();
  await page.locator("#cancelReturnButton").click();

  const firstWord = await page.locator("#wordText").textContent();
  await completeAndAdvance(page);
  await expect(page.locator("#wordText")).not.toHaveText(firstWord);
  const secondWord = await page.locator("#wordText").textContent();
  expect(secondWord).not.toBe(firstWord);
  await reveal(page);
  await completeAndAdvance(page);
  await expect(page.locator("#wordText")).not.toHaveText(secondWord);
  const currentWord = await page.locator("#wordText").textContent();
  expect(currentWord).not.toBe(secondWord);

  await page.locator("#exitStudyButton").click();
  await expect(page.locator("#previousWordButton")).toBeEnabled();
  await expect(page.locator("#nextHistoryWordButton")).toBeDisabled();
  await page.locator("#previousWordButton").click();
  await expect(page.locator("#cardMode")).toHaveText("回看");
  await expect(page.locator("#senseHint")).toHaveText("上一词义项");
  await expect(page.locator("#wordText")).toHaveText(secondWord);
  await expect(page.locator("#nextButton")).toHaveText("回到当前词");

  await page.locator("#exitStudyButton").click();
  await expect(page.locator("#nextHistoryWordButton")).toBeEnabled();
  await page.locator("#previousWordButton").click();
  await expect(page.locator("#wordText")).toHaveText(firstWord);

  await page.locator("#exitStudyButton").click();
  await expect(page.locator("#previousWordButton")).toBeDisabled();
  await expect(page.locator("#nextHistoryWordButton")).toBeEnabled();
  await page.screenshot({ path: "test-results/study-history-return-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => {
    return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
  })).toBe(true);
  await page.screenshot({ path: "test-results/study-history-return-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 1100, height: 850 });
  await page.locator("#nextHistoryWordButton").click();
  await expect(page.locator("#wordText")).toHaveText(secondWord);
  await expect(page.locator("#cardMode")).toHaveText("回看");

  await page.locator("#exitStudyButton").click();
  await page.locator("#nextHistoryWordButton").click();
  await expect(page.locator("#wordText")).toHaveText(currentWord);

  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  await expect(page.locator("#planButton")).toHaveText("修改计划");

  await page.locator("#planButton").click();
  await expect(page.locator("#resetAllPlanButton")).toBeVisible();
  await page.locator("#resetAllPlanButton").click();
  await expect(page.locator("#planResetConfirm")).toBeVisible();
  await page.locator("#backPlanResetButton").click();
  expect((await readState(page)).plan).not.toBeNull();

  await page.locator("#resetAllPlanButton").click();
  await page.locator("#confirmResetAllPlanButton").click();
  await expect(page.locator("#planButton")).toHaveText("选择计划");
  const resetState = await readState(page);
  expect(resetState.plan).toBeNull();
  expect(resetState.introducedWords).toEqual([]);
  expect(resetState.bookStates.kaoyan.progress).toEqual({});
  expect(resetState.bookStates.kaoyan.activityLog).toEqual({});
});

for (const resetCase of [{ mode: "marking" }, { mode: "relearn" }, { mode: "marking", restored: true }]) {
  const resetMode = resetCase.mode;
  test(`historical ${resetCase.restored ? "restored " : ""}${resetMode} acts on the displayed word and keeps later learning intact`, async ({ page }) => {
    await page.goto(APP_URL);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
    await page.locator("#planButton").click();
    await page.locator("#dailyTargetInput").fill("4");
    await page.locator("#savePlanButton").click();
    await page.locator("#startStudyButton").click();
    for (let index = 0; index < 3; index += 1) {
      await reveal(page);
      await confirmEveryVisibleSense(page);
      await completeAndAdvance(page);
    }
    await reveal(page);
    await page.locator("#senseList .sense-item:not(:disabled)").first().click();
    await expect(page.locator("#senseList")).not.toHaveClass(/is-reordering/);
    const before = await page.evaluate(() => {
      const root = window.SenseVocabApp.getState();
      return root.bookStates[root.activeBookId];
    });
    const target = before.session.queue[1];
    const laterWordId = before.session.queue[2].wordId;
    const currentWordId = before.session.queue[3].wordId;
    const currentWord = await page.locator("#wordText").textContent();
    if (resetCase.restored) {
      await page.reload();
      await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
      if (await page.locator("#homePanel").isVisible()) await page.locator("#startStudyButton").click();
      await expect(page.locator("#wordText")).toHaveText(currentWord);
      const restored = await readState(page);
      expect(restored.session.queue[1].undoSnapshot).toBeTruthy();
      expect(restored.session.queue[1].undoSnapshot.activity).toBeUndefined();
    }
    for (let index = 0; index < 2; index += 1) {
      await page.locator("#exitStudyButton").click();
      await page.locator("#previousWordButton").click();
    }
    const reviewedWord = await page.locator("#wordText").textContent();
    await page.locator("#resetButton").click();
    await expect(page.locator("#resetWordLabel")).toContainText(reviewedWord);
    // A late queue update must not retarget a dialog that already names a word.
    await page.evaluate(() => {
      state.session.currentIndex = state.session.historyView.originIndex;
    });
    if (resetMode === "marking") {
      await page.locator("#resetMarkingButton").click();
    } else {
      await page.locator("#relearnWordButton").click();
      await expect(page.locator("#resetConfirmCopy")).toContainText(reviewedWord);
      await page.locator("#confirmResetButton").click();
      await reveal(page);
    }
    await expect(page.locator("#wordText")).toHaveText(reviewedWord);
    await expect(page.locator("#nextButton")).toHaveText("完成");
    const afterReset = await page.evaluate(() => {
      const root = window.SenseVocabApp.getState();
      return root.bookStates[root.activeBookId];
    });
    expect(afterReset.session.queue.every((card) => !card.undoSnapshot && !card.encounterSnapshot)).toBe(true);
    for (const id of [laterWordId, currentWordId]) {
      const select = (progress) => Object.fromEntries(Object.entries(progress).filter(([key]) => key.startsWith(`${id}:`)));
      expect(select(afterReset.progress)).toEqual(select(before.progress));
    }
    expect(afterReset.activityLog[before.session.date].newWords).toContain(laterWordId);
    expect(afterReset.activityLog[before.session.date].newCount).toBe(before.activityLog[before.session.date].newCount);
    expect(target.activeSenseKeys.some((key) => afterReset.progress[key]?.status === "mastered")).toBe(false);
    const active = page.locator(`#senseList .sense-item[data-key="${target.activeSenseKeys[0]}"]`);
    await expect(active).toBeEnabled();
    await active.click();
    await expect(active).toHaveClass(/is-mastered/);
    await expect(page.locator("#senseList")).not.toHaveClass(/is-reordering/);
    await page.locator("#nextButton").click();
    await expect(page.locator("#nextButton")).toHaveText("回到当前词");
    await page.locator("#nextButton").click();
    await expect(page.locator("#wordText")).toHaveText(currentWord);
    await expect(page.locator("#cardMode")).not.toHaveText("回看");
    const resumed = await page.evaluate(() => {
      const root = window.SenseVocabApp.getState();
      return root.bookStates[root.activeBookId];
    });
    expect(resumed.session.queue[resumed.session.currentIndex].wordId).toBe(currentWordId);
    expect(resumed.progress[target.activeSenseKeys[0]].status).toBe("mastered");
  });
}

test("a scrolled mobile study card returns to the top when the word changes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();

  const firstWord = await page.locator("#wordText").textContent();
  await reveal(page);
  const cardViewport = page.locator("#studyCardViewport");
  await expect.poll(() => cardViewport.evaluate((element) => element.scrollHeight - element.clientHeight))
    .toBeGreaterThan(100);
  await cardViewport.evaluate((element) => { element.scrollTop = element.scrollHeight; });
  await expect.poll(() => cardViewport.evaluate((element) => element.scrollTop)).toBeGreaterThan(100);
  await page.locator("#nextButton").click();
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  await expect(page.locator("#nextButton")).toBeEnabled();

  await page.evaluate(() => {
    window.__studyCardAnimations = [];
    const nativeAnimate = Element.prototype.animate;
    Element.prototype.animate = function traceStudyCardAnimation(frames, options) {
      if (this.classList?.contains("study-card-viewport") || this.id === "senseArea") {
        window.__studyCardAnimations.push({
          live: this.id === "studyCardViewport",
          frames: Array.from(frames, (frame) => ({
            opacity: frame.opacity,
            transform: frame.transform,
          })),
          duration: options.duration,
          easing: options.easing,
        });
      }
      return nativeAnimate.call(this, frames, options);
    };
  });

  await page.locator("#nextButton").click();
  const transitionEvidence = await page.evaluate(() => ({
    scope: document.documentElement.dataset.uiTransitionScope,
    overlays: document.querySelectorAll(".ui-transition-fallback-overlay.is-card").length,
    animations: window.__studyCardAnimations,
  }));
  expect(transitionEvidence.scope).toBe("card");
  expect(transitionEvidence.overlays).toBe(1);
  expect(transitionEvidence.animations).toHaveLength(2);
  expect(transitionEvidence.animations.some((animation) => animation.live)).toBe(true);
  expect(transitionEvidence.animations.some((animation) => !animation.live)).toBe(true);
  expect(transitionEvidence.animations.every((animation) => animation.duration === 400)).toBe(true);
  expect(transitionEvidence.animations.every((animation) => (
    animation.easing === "cubic-bezier(0.22, 0.61, 0.36, 1)"
  ))).toBe(true);
  expect(transitionEvidence.animations.every((animation) => (
    animation.frames[0].opacity !== animation.frames.at(-1).opacity &&
    animation.frames[0].transform !== animation.frames.at(-1).transform
  ))).toBe(true);
  await expect(page.locator("#wordText")).not.toHaveText(firstWord);
  await expect.poll(() => cardViewport.evaluate((element) => element.scrollTop)).toBe(0);
  await expect.poll(() => page.locator(".ui-transition-fallback-overlay.is-card").count()).toBe(0);
  const panelTop = await page.locator("#studyPanel").evaluate((panel) => (
    panel.getBoundingClientRect().top
  ));
  expect(panelTop).toBeGreaterThanOrEqual(0);
  expect(panelTop).toBeLessThanOrEqual(16);
});

test("a multi-pronunciation card keeps IPA in senses and sequentially plays every available recording", async ({ page }) => {
  const bundle = require("../data/vocabulary-bundle.json");
  const record = bundle.words.find((word) => word.id === "record");
  const fixture = {
    schemaVersion: 1,
    defaultBookId: "kaoyan",
    bundleVersion: "multi-pronunciation-test-v1",
    books: [{
      id: "kaoyan",
      name: "考研词汇",
      displayName: "《考研词汇》",
      entries: [{ wordId: record.id, senseIds: record.senses.map((sense) => sense.id) }],
    }],
    words: [record],
  };
  const indexFixture = {
    ...fixture,
    words: [{
      id: record.id,
      word: record.word,
      senses: record.senses.map((sense, index) => ({
        id: sense.id,
        importance: Math.max(1, 100 - index * 3),
      })),
    }],
  };

  await page.route("**/data/vocabulary-index.json*", (route) => route.fulfill({ json: indexFixture }));
  await page.route("**/data/vocabulary-bundle.json*", (route) => route.fulfill({ json: fixture }));
  await page.addInitScript(() => {
    window.__playedPronunciations = [];
    window.Audio = class PronunciationAudio {
      constructor(src) {
        this.src = src;
        this.listeners = new Map();
      }

      addEventListener(type, listener) {
        this.listeners.set(type, listener);
      }

      removeEventListener(type, listener) {
        if (this.listeners.get(type) === listener) this.listeners.delete(type);
      }

      play() {
        window.__playedPronunciations.push(this.src);
        setTimeout(() => this.listeners.get("ended")?.(), 0);
        return Promise.resolve();
      }

      pause() {}
    };
  });

  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.vocabularyReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();

  await expect(page.locator("#wordText")).toHaveText("record");
  await expect(page.locator("#wordPronunciations")).toHaveCount(0);
  await expect(page.locator("#audioButton")).toHaveAttribute(
    "aria-label",
    "依次播放全部 2 条可用录音",
  );
  await expect.poll(() => page.evaluate(() => window.__playedPronunciations)).toEqual([
    record.senses[0].audio,
    record.senses[1].audio,
  ]);
  await expect(page.locator(".audio-attribution-entry")).toHaveCount(0);
  await expect(page.locator("#audioAttribution")).toHaveCount(0);

  await page.locator("#revealButton").click();
  await expect(page.locator(".sense-ipa")).toHaveText([
    "/ˈrɛkərd/",
    "/rɪˈkɔrd/",
    "/ˈrɛkərd/",
  ]);

  await page.locator("#audioButton").click();
  await expect.poll(() => page.evaluate(() => window.__playedPronunciations)).toEqual([
    record.senses[0].audio,
    record.senses[1].audio,
    record.senses[0].audio,
    record.senses[1].audio,
  ]);

  await page.screenshot({ path: "test-results/multi-pronunciation-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => (
    document.documentElement.scrollWidth <= document.documentElement.clientWidth
  ))).toBe(true);
  await page.screenshot({ path: "test-results/multi-pronunciation-mobile.png", fullPage: true });
});

test("major study navigation uses directional transitions with safe fallbacks", async ({ page }) => {
  test.setTimeout(60_000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.addInitScript(() => {
    window.__uiTransitionKinds = [];
    window.__uiTransitionScopes = [];
    window.__uiTransitionOrigins = [];
    window.__uiTransitionCallbacks = [];
    window.__uiTransitionStyles = [];
    window.__manualCardTransitions = [];
    const nativeAnimate = Element.prototype.animate;
    Element.prototype.animate = function traceManualCardTransition(frames, options) {
      if (this.classList?.contains("study-card-viewport") || this.id === "senseArea") {
        window.__manualCardTransitions.push({
          scope: document.documentElement.dataset.uiTransitionScope || "",
          kind: document.documentElement.dataset.uiTransition || "",
          live: this.id === "studyCardViewport",
          duration: options?.duration,
        });
      }
      return nativeAnimate.call(this, frames, options);
    };
    const nativeStart = document.startViewTransition?.bind(document);
    if (nativeStart) {
      Object.defineProperty(document, "startViewTransition", {
        configurable: true,
        value(callback) {
          window.__uiTransitionKinds.push(document.documentElement.dataset.uiTransition || "");
          window.__uiTransitionScopes.push(document.documentElement.dataset.uiTransitionScope || "");
          window.__uiTransitionOrigins.push({
            x: document.documentElement.style.getPropertyValue("--ui-transition-x"),
            y: document.documentElement.style.getPropertyValue("--ui-transition-y"),
            radius: document.documentElement.style.getPropertyValue("--ui-transition-radius"),
          });
          const transition = nativeStart(async () => {
            const visibleBefore = [...document.querySelectorAll("#homePanel, #studyPanel, #wordListPanel, #confusionPanel")]
              .find((element) => !element.hidden)?.id ?? "";
            const result = await callback();
            const visibleAfter = [...document.querySelectorAll("#homePanel, #studyPanel, #wordListPanel, #confusionPanel")]
              .find((element) => !element.hidden)?.id ?? "";
            window.__uiTransitionCallbacks.push({ visibleBefore, visibleAfter });
            return result;
          });
          Promise.resolve(transition.ready).then(() => {
            window.__uiTransitionStyles.push({
              kind: document.documentElement.dataset.uiTransition || "",
              scope: document.documentElement.dataset.uiTransitionScope || "",
              appNew: getComputedStyle(
                document.documentElement,
                "::view-transition-new(app-surface)",
              ).animationName,
              cardOld: getComputedStyle(
                document.documentElement,
                "::view-transition-old(study-card-surface)",
              ).animationName,
              cardNew: getComputedStyle(
                document.documentElement,
                "::view-transition-new(study-card-surface)",
              ).animationName,
            });
          });
          return transition;
        },
      });
    }
  });

  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#studyPanel")).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransitionScope || ""))
    .toBe("");
  const studyEnterOrigin = await page.evaluate(() => window.__uiTransitionOrigins.at(-1));
  expect(studyEnterOrigin).toEqual(expect.objectContaining({ x: expect.any(String), y: expect.any(String) }));
  expect(await page.evaluate(() => ({
    app: getComputedStyle(document.querySelector("#appShell")).viewTransitionName,
    card: getComputedStyle(document.querySelector(".word-card-wrap")).viewTransitionName,
    details: getComputedStyle(document.querySelector("#senseArea")).viewTransitionName,
  }))).toEqual({ app: "app-surface", card: "none", details: "none" });
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransition || ""))
    .toBe("");

  await page.locator("#exitStudyButton").click();
  await page.locator("#previousWordButton").click();
  await page.locator("#exitStudyButton").click();
  await page.locator("#nextHistoryWordButton").click();
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  expect(await page.evaluate(() => window.__uiTransitionOrigins.at(-1))).toEqual(studyEnterOrigin);
  await page.locator("#wordListButton").click();
  await expect(page.locator("#wordListPanel")).toBeVisible();
  const wordListEnterOrigin = await page.evaluate(() => window.__uiTransitionOrigins.at(-1));
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransition || ""))
    .toBe("");
  await page.locator("#wordListBackButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  expect(await page.evaluate(() => window.__uiTransitionOrigins.at(-1))).toEqual(wordListEnterOrigin);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransition || ""))
    .toBe("");

  const transitionKinds = await page.evaluate(() => window.__uiTransitionKinds);
  expect(transitionKinds).toEqual(expect.arrayContaining(["forward", "backward"]));
  const transitionScopes = await page.evaluate(() => window.__uiTransitionScopes);
  const manualCardTransitions = await page.evaluate(() => window.__manualCardTransitions);
  expect(manualCardTransitions).toEqual(expect.arrayContaining([
    expect.objectContaining({ scope: "reveal", kind: "reveal" }),
  ]));
  expect([...transitionScopes, ...manualCardTransitions.map((entry) => entry.scope)])
    .toEqual(expect.arrayContaining(["hierarchy", "reveal", "card"]));
  expect(manualCardTransitions).toEqual(expect.arrayContaining([
    expect.objectContaining({ scope: "card", live: true, duration: 400 }),
    expect.objectContaining({ scope: "card", live: false, duration: 400 }),
  ]));
  const transitionOrigins = await page.evaluate(() => window.__uiTransitionOrigins);
  expect(transitionOrigins.filter((origin) => origin.x && origin.y && origin.radius).length)
    .toBeGreaterThanOrEqual(4);
  const transitionCallbacks = await page.evaluate(() => window.__uiTransitionCallbacks);
  expect(transitionCallbacks)
    .toContainEqual({ visibleBefore: "homePanel", visibleAfter: "studyPanel" });
  expect(transitionCallbacks)
    .toContainEqual({ visibleBefore: "homePanel", visibleAfter: "wordListPanel" });
  expect(transitionCallbacks)
    .toContainEqual({ visibleBefore: "wordListPanel", visibleAfter: "homePanel" });
  // Reveals animate the live content rather than waiting for a full-page snapshot.
  expect(manualCardTransitions.filter((entry) => entry.scope === "reveal").length)
    .toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransition || ""))
    .toBe("");

  await page.evaluate(() => {
    delete document.startViewTransition;
    try {
      Object.defineProperty(Document.prototype, "startViewTransition", {
        configurable: true,
        value: undefined,
      });
    } catch {
      // The fallback assertion remains valid when the browser exposes no native API.
    }
    window.__fallbackAnimations = 0;
    window.__fallbackScopes = [];
    window.__fallbackTargets = [];
    const nativeAnimate = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      window.__fallbackAnimations += 1;
      window.__fallbackScopes.push(document.documentElement.dataset.uiTransitionScope || "");
      window.__fallbackTargets.push(typeof this.className === "string" ? this.className : "");
      return nativeAnimate.apply(this, args);
    };
  });
  await page.locator("#wordListButton").click();
  await expect(page.locator("#wordListPanel")).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.__fallbackAnimations)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__fallbackScopes)).toContain("hierarchy");
  expect(await page.evaluate(() => window.__fallbackTargets))
    .toContainEqual(expect.stringContaining("app-shell"));
  await expect(page.locator(".ui-transition-fallback-overlay")).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransition || ""))
    .toBe("");

  await page.locator("#wordListBackButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransition || ""))
    .toBe("");
  expect(await page.evaluate(() => window.__fallbackTargets))
    .toContainEqual(expect.stringContaining("app-shell"));


  await page.locator("#wordListButton").click();
  await expect(page.locator("#wordListPanel")).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.uiTransition || ""))
    .toBe("");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const fallbackCount = await page.evaluate(() => window.__fallbackAnimations);
  await page.locator("#wordListBackButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  expect(await page.evaluate(() => window.__fallbackAnimations)).toBe(fallbackCount);
  expect(pageErrors).toEqual([]);
});

test("partial new learning advances the sliding word window only by completed words", async ({ page }) => {
  await page.addInitScript(() => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super(localStorage.getItem("sense-vocab-test-date") || "2026-07-26T12:00:00Z");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
  });

  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  const firstWords = await page.evaluate(() => {
    return fetch("./data/kaoyan-words.json")
      .then((response) => response.json())
      .then((entries) => entries.slice(0, 3).map((entry) => entry.word));
  });

  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("2");
  await page.locator("#savePlanButton").click();
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText(firstWords[0]);
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);

  await expect.poll(async () => (await readState(page)).introducedWords)
    .toEqual([firstWords[0]]);
  let saved = await readState(page);
  expect(saved.introducedWords).toEqual([firstWords[0]]);
  expect(saved.plan.advancedDays).toBe(-0.5);

  await setStudyDate(page, "2026-07-27T12:00:00Z");
  await expect(page.locator("#homePlanMeta")).toHaveText("计划已落后 1.5 天");
  await expect(page.locator("#progressCompare")).toHaveText("进度 0.5 天 / 实际 2 天");
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText(firstWords[1]);
  saved = await waitForState(page, (state) => (
    state.session?.queue?.filter((card) => card.type === "new").length === 2
  ));
  expect(saved.session.queue.filter((card) => card.type === "new").map((card) => card.wordId))
    .toEqual(["action", "activate"]);
});

test("an advanced day and a missed calendar day use the same shared progress clock", async ({ page }) => {
  await page.addInitScript(() => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super(localStorage.getItem("sense-vocab-test-date") || "2026-07-26T12:00:00Z");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
  });

  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator("#planButton").click();
  await page.locator("#dailyTargetInput").fill("1");
  await page.locator("#savePlanButton").click();

  await page.locator("#startStudyButton").click();
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();

  await page.locator("#advanceStudyButton").click();
  await reveal(page);
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePlanMeta")).toHaveText("计划已提前 1 天");
  await expect(page.locator("#progressCompare")).toHaveText("进度 2 天 / 实际 1 天");

  await setStudyDate(page, "2026-07-27T12:00:00Z");
  await expect(page.locator("#homePlanMeta")).toHaveText("计划进度同步");
  await expect(page.locator("#progressCompare")).toHaveText("进度 2 天 / 实际 2 天");
  expect((await readState(page)).plan.advancedDays).toBe(0);
});

test("legacy progress backfills the heatmap and word list, whose rows open read-only cards", async ({ page }) => {
  test.setTimeout(60_000);
  const resizeAppViewport = async (viewport) => {
    await page.setViewportSize(viewport);
    // The browser can acknowledge a viewport before the app handles its resize event.
    await page.waitForFunction(() => {
      const root = document.documentElement;
      const height = Number.parseFloat(getComputedStyle(root).getPropertyValue("--app-viewport-height"));
      return Math.abs(height - window.innerHeight) <= 1 && !root.dataset.uiTransition;
    });
  };
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-26T12:00:00Z");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem(storageKey, JSON.stringify({
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-07-24",
        createdOn: "2026-07-24",
        updatedOn: "2026-07-24",
      },
      session: null,
      introducedWords: ["act", "action"],
      progress: {
        "act:v-1": {
          status: "reinforce",
          misses: 1,
          dueDate: "2026-07-26",
          firstSeen: "2026-07-24",
          lastSeen: "2026-07-25",
          masteredOn: null,
        },
        "act:v-2": {
          status: "review",
          misses: 0,
          dueDate: "2026-07-26",
          firstSeen: "2026-07-24",
          lastSeen: "2026-07-25",
          masteredOn: null,
        },
        "act:n-3": {
          status: "mastered",
          misses: 0,
          dueDate: null,
          firstSeen: "2026-07-24",
          lastSeen: "2026-07-25",
          masteredOn: "2026-07-25",
        },
        "act:n-4": {
          status: "mastered",
          misses: 0,
          dueDate: null,
          firstSeen: "2026-07-24",
          lastSeen: "2026-07-25",
          masteredOn: "2026-07-25",
        },
        "action:n-1": {
          status: "mastered",
          misses: 0,
          dueDate: null,
          firstSeen: "2026-07-25",
          lastSeen: "2026-07-25",
          masteredOn: "2026-07-25",
        },
        "action:n-2": {
          status: "mastered",
          misses: 0,
          dueDate: null,
          firstSeen: "2026-07-25",
          lastSeen: "2026-07-25",
          masteredOn: "2026-07-25",
        },
      },
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => (
    document.documentElement.dataset.appReady === "true" &&
    document.documentElement.dataset.accountReady === "true"
  ));
  const migrated = await readState(page);
  expect(migrated.dataVersion).toBeGreaterThanOrEqual(3);
  expect(migrated.activityLog["2026-07-24"].newWords).toContain("act");
  expect(migrated.activityLog["2026-07-25"].newWords).toContain("action");

  const july24 = page.locator('.heatmap-day[data-date="2026-07-24"]');
  await july24.hover();
  await expect(page.locator("#heatmapTooltip")).toHaveText("7月24日，新学 1 词，复习 0 词");
  await expect(page.locator(".heatmap-month-label").first()).toHaveText("8月");
  const heatmapAlignment = await page.evaluate(() => {
    const scroll = document.querySelector(".heatmap-scroll").getBoundingClientRect();
    const grid = document.querySelector(".heatmap-grid").getBoundingClientRect();
    return {
      leftGap: grid.left - scroll.left,
      rightGap: scroll.right - grid.right,
    };
  });
  expect(Math.abs(heatmapAlignment.leftGap - heatmapAlignment.rightGap)).toBeLessThanOrEqual(2);

  await page.locator("#wordListButton").click();
  await expect(page.locator("#wordListPanel")).toBeVisible();
  const firstRow = page.locator(".word-list-item").first();
  await expect(firstRow.locator(".word-list-name")).toHaveText("act");
  await expect(firstRow.locator(".is-duration")).toHaveText("学习2天");
  await expect(firstRow.locator(".is-reinforce")).toHaveText("待强化");
  await expect(firstRow.locator(".is-review")).toHaveText("待复习");
  await expect(firstRow.locator(".is-mastered")).toHaveCount(0);
  await page.locator('.word-list-filter[data-status="review"]').click();
  await expect(page.locator(".word-list-item")).toHaveCount(1);
  await expect(page.locator(".word-list-name")).toHaveText("act");
  await page.locator("#wordSortSelect").selectOption("time-desc");
  await expect(page.locator(".word-list-item")).toHaveCount(1);
  await expect(page.locator(".word-list-name")).toHaveText("act");
  await page.locator('.word-list-filter[data-status="all"]').click();
  await page.screenshot({ path: "test-results/word-list-desktop.png", fullPage: true });
  await resizeAppViewport({ width: 390, height: 844 });
  expect(await page.evaluate(() => {
    return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
  })).toBe(true);
  expect(await page.locator(".word-list-filter-bar").evaluate((bar) => {
    const filters = bar.querySelector(".word-list-filters");
    return Math.abs(bar.getBoundingClientRect().width - filters.getBoundingClientRect().width);
  })).toBeLessThanOrEqual(1);
  const mobileListLayout = await page.evaluate(() => {
    const panel = document.querySelector("#wordListPanel").getBoundingClientRect();
    const backButton = document.querySelector("#wordListBackButton");
    const back = backButton.getBoundingClientRect();
    return {
      documentFits: document.documentElement.scrollHeight <= window.innerHeight + 1,
      panelFits: panel.top >= 0 && panel.bottom <= window.innerHeight,
      backVisible: back.top >= 0 && back.bottom <= window.innerHeight,
      backFixed: getComputedStyle(backButton.parentElement).position === "fixed",
      bottomClearance: Math.round(window.innerHeight - panel.bottom),
    };
  });
  expect(mobileListLayout.documentFits).toBe(true);
  expect(mobileListLayout.panelFits).toBe(true);
  expect(mobileListLayout.backVisible).toBe(true);
  expect(mobileListLayout.backFixed).toBe(true);
  expect(mobileListLayout.bottomClearance).toBeGreaterThanOrEqual(48);
  await page.screenshot({ path: "test-results/word-list-mobile.png", fullPage: true });
  await resizeAppViewport({ width: 1100, height: 850 });

  await page.locator("#wordSortSelect").selectOption("time-desc");
  await expect(page.locator(".word-list-item").first().locator(".word-list-name")).toHaveText("action");
  await expect(page.locator(".word-list-item").first().locator(".is-mastered")).toHaveText("已掌握");
  await page.locator(".word-list-item").first().click();
  await expect(page.locator("#cardMode")).toHaveText("单词卡片");
  await expect(page.locator("#wordText")).toHaveText("action");
  await expect(page.locator("#senseArea")).toBeVisible();
  await expect(page.locator("#nextButton")).toBeHidden();
  await expect(page.locator("#exitStudyButton")).toHaveText("返回");
  await page.locator("#exitStudyButton").click();
  await expect(page.locator("#wordListPanel")).toBeVisible();

  await page.locator("#wordSortSelect").selectOption("alpha-asc");
  await page.locator("#wordSearchInput").fill("acti");
  expect(await page.locator(".word-list-item").count()).toBeGreaterThan(2);
  const firstListWord = await page.locator(".word-list-name").nth(0).textContent();
  const secondListWord = await page.locator(".word-list-name").nth(1).textContent();
  const thirdListWord = await page.locator(".word-list-name").nth(2).textContent();
  await page.locator(".word-list-item").nth(1).click();
  await expect(page.locator("#wordText")).toHaveText(secondListWord);
  await expect(page.locator("#browsePreviousWordButton")).toBeVisible();
  await expect(page.locator("#browseNextWordButton")).toBeVisible();
  await page.locator("#browsePreviousWordButton").click();
  await expect(page.locator("#wordText")).toHaveText(firstListWord);
  await expect(page.locator("#browsePreviousWordButton")).toBeDisabled();
  await page.locator("#browseNextWordButton").click();
  await expect(page.locator("#wordText")).toHaveText(secondListWord);
  await page.locator("#browseNextWordButton").click();
  await expect(page.locator("#wordText")).toHaveText(thirdListWord);

  await page.screenshot({ path: "test-results/word-card-navigation-desktop.png", fullPage: true });
  await resizeAppViewport({ width: 390, height: 844 });
  const navigationFits = await page.locator(".study-primary-actions").evaluate((actions) => {
    const actionRect = actions.getBoundingClientRect();
    return [...actions.querySelectorAll("button:not([hidden])")].every((button) => {
      const rect = button.getBoundingClientRect();
      return rect.left >= actionRect.left && rect.right <= actionRect.right;
    });
  });
  expect(navigationFits).toBe(true);
  await expect(page.locator(".study-primary-actions button:not([hidden])")).toHaveCount(3);
  await page.screenshot({ path: "test-results/word-card-navigation-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 1100, height: 850 });
  await page.locator("#exitStudyButton").click();
  await expect(page.locator("#wordListPanel")).toBeVisible();
});

test("completed activity counts survive relearning and repair previously shortened history", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-26T12:00:00Z");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 6,
      view: "home",
      plan: {
        dailyTarget: 40,
        startedOn: "2026-07-24",
        createdOn: "2026-07-24",
        updatedOn: "2026-07-24",
      },
      introducedWords: ["act", "action"],
      progress: {
        "act:v-1": {
          status: "review",
          misses: 0,
          dueDate: "2026-07-26",
          firstSeen: "2026-07-24",
          lastSeen: "2026-07-25",
          masteredOn: null,
        },
      },
      activityLog: {
        "2026-07-24": {
          newWords: ["act", "action"],
          reviewWords: [],
          baseCompleted: true,
          overtime: false,
          target: 40,
          learningDays: [1],
        },
      },
      learningDayCounter: 1,
      session: {
        date: "2026-07-26",
        queue: [{
          type: "review",
          wordId: "act",
          activeSenseKeys: ["act:v-1"],
          senseKeys: ["act:v-1"],
          confirmedKeys: [],
        }],
        currentIndex: 0,
        revealed: false,
        cardPhase: "hidden",
        baseNewAdded: true,
        baseCompleted: false,
        activeBatchType: "planned",
        activePlanDate: "2026-07-26",
        reinforcementAdded: false,
        reinforcedKeys: [],
        snapshotTimingVersion: 2,
      },
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  let saved = await readState(page);
  expect(saved.activityLog["2026-07-24"].newCount).toBe(40);
  await page.locator('.heatmap-day[data-date="2026-07-24"]').hover();
  await expect(page.locator("#heatmapTooltip")).toHaveText("7月24日，新学 40 词，复习 0 词");

  await page.locator("#startStudyButton").click();
  await page.locator("#resetButton").click();
  await page.locator("#relearnWordButton").click();
  await page.locator("#confirmResetButton").click();
  saved = await waitForState(page, (candidate) => !candidate.introducedWords.includes("act"));
  expect(saved.introducedWords).not.toContain("act");
  expect(saved.activityLog["2026-07-24"].newCount).toBe(40);
  expect(saved.activityLog["2026-07-24"].newWords).toContain("act");
});

test("pending-new words use their recorded encounter span even after relearning", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-30T12:00:00Z");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 6,
      view: "home",
      plan: {
        dailyTarget: 40,
        startedOn: "2026-07-24",
        createdOn: "2026-07-24",
        updatedOn: "2026-07-24",
      },
      introducedWords: [],
      progress: {
        "act:v-1": {
          status: "new",
          misses: 0,
          dueDate: null,
          firstSeen: "2026-07-24",
          lastSeen: "2026-07-24",
          masteredOn: null,
          firstSeenActual: "2026-07-24",
          lastSeenActual: "2026-07-24",
          masteredOnActual: null,
        },
      },
      activityLog: {
        "2026-07-24": {
          newWords: ["act"],
          reviewWords: [],
          newCount: 1,
          reviewCount: 0,
          baseCompleted: false,
          overtime: false,
          target: 40,
          learningDays: [1],
        },
      },
      learningDayCounter: 1,
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#wordListButton").click();
  await page.locator("#wordSearchInput").fill("act");

  const row = page.locator('.word-list-item[data-word-id="act"]');
  await expect(row.locator(".is-duration")).toHaveText("学习1天");
  await expect(row.locator(".is-new")).toHaveText("待新学");

  const saved = await readState(page);
  expect(saved.activityLog["2026-07-24"].newWords).toContain("act");
  expect(saved.progress["act:v-1"].firstSeenActual).toBe("2026-07-24");
});

test("word learning duration counts only distinct recorded encounter days", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 10,
      view: "home",
      plan: {
        dailyTarget: 40,
        startedOn: "2026-08-01",
        createdOn: "2026-08-01",
        updatedOn: "2026-08-01",
      },
      introducedWords: ["act"],
      progress: {
        "act:v-1": {
          status: "mastered",
          firstSeenActual: "2026-08-01",
          lastSeenActual: "2026-08-03",
          masteredOnActual: "2026-08-03",
        },
      },
      activityLog: {
        "2026-08-01": {
          newWords: ["act"],
          reviewWords: [],
          newCount: 1,
          reviewCount: 0,
          target: 40,
        },
        "2026-08-02": {
          newWords: [],
          reviewWords: ["ability"],
          newCount: 0,
          reviewCount: 1,
          target: 40,
        },
        "2026-08-03": {
          newWords: [],
          reviewWords: ["act"],
          newCount: 0,
          reviewCount: 1,
          target: 40,
        },
      },
      learningDayCounter: 3,
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#wordListButton").click();
  await page.locator("#wordSearchInput").fill("act");

  const row = page.locator('.word-list-item[data-word-id="act"]');
  await expect(row.locator(".is-duration")).toHaveText("学习2天");
});

test("newly added senses without progress rejoin tomorrow's new queue", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.clear();
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 9,
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-08-01",
        createdOn: "2026-08-01",
        updatedOn: "2026-08-01",
      },
      introducedWords: ["prepare"],
      progress: {
        "prepare:v-1": { status: "mastered", firstSeenActual: "2026-07-17", lastSeenActual: "2026-07-18", masteredOnActual: "2026-07-18", masteredOn: "2026-07-18" },
      },
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 1,
      wordListSort: "mastery",
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await expect(page.locator("#todayNewCount")).toHaveText("1");
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("prepare");
  await page.locator("#revealButton").click();
  await expect(page.locator(".sense-item")).toHaveCount(2);
  await expect(page.locator('.sense-item[data-key="prepare:v-2"]')).toBeEnabled();
  await expect(page.locator(".sense-item.is-mastered")).toHaveCount(1);
  await page.locator('.sense-item[data-key="prepare:v-2"]').click();
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  await page.locator("#nextButton").click();

  const saved = await readState(page);
  expect(saved.introducedWords.filter((wordId) => wordId === "prepare")).toHaveLength(1);
  expect(saved.activityLog["2026-08-03"]?.newWords ?? []).not.toContain("prepare");
});

test("approved feedback senses initialize for previously introduced words", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.clear();
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 10,
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-08-12",
        createdOn: "2026-08-12",
        updatedOn: "2026-08-12",
      },
      introducedWords: ["versatile", "volunteer"],
      progress: {
        "versatile:adj-1": { status: "mastered" },
        "versatile:adj-2": { status: "review", dueLearningDay: 2 },
        "volunteer:v-1": { status: "mastered" },
        "volunteer:adj-2": { status: "review", dueLearningDay: 2 },
      },
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 1,
      wordListSort: "mastery",
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const saved = await readState(page);
  expect(saved.progress["versatile:adj-1"].status).toBe("mastered");
  expect(saved.progress["versatile:adj-2"].status).toBe("review");
  expect(saved.progress["versatile:adj-3"].status).toBe("new");
  expect(saved.progress["volunteer:v-1"].status).toBe("mastered");
  expect(saved.progress["volunteer:adj-2"].status).toBe("review");
  expect(saved.progress["volunteer:n-3"].status).toBe("new");

  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("versatile");
  await page.locator("#revealButton").click();
  await expect(page.locator('.sense-item[data-key="versatile:adj-3"]')).toBeEnabled();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.sense-item[data-key="versatile:adj-3"]')).toBeEnabled();
  await expect.poll(() => page.evaluate(() => (
    document.documentElement.scrollWidth <= document.documentElement.clientWidth
  ))).toBe(true);
  await page.locator('.sense-item[data-key="versatile:adj-3"]').click();
  expect((await waitForState(page, (state) => (
    state.progress["versatile:adj-3"]?.status === "mastered"
  ))).progress["versatile:adj-3"].status).toBe("mastered");
});

test("current approved senses initialize and enter the queue for historical users", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    localStorage.clear();
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 10,
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-08-23",
        createdOn: "2026-08-23",
        updatedOn: "2026-08-23",
      },
      introducedWords: ["turn"],
      progress: {
        "turn:v-1": { status: "mastered" },
        "turn:v-2": { status: "mastered" },
        "turn:n-3": { status: "mastered" },
      },
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 1,
      wordListSort: "mastery",
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  expect((await readState(page)).progress["turn:v-3"].status).toBe("new");

  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText("turn");
  await page.locator("#revealButton").click();
  await expect(page.locator('.sense-item[data-key="turn:v-3"]')).toBeEnabled();
});

test("reinforcement cards keep inactive mastered senses visible before and after marking", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-08-03T12:00:00+08:00");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.clear();
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 10,
      view: "study",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-08-01",
        createdOn: "2026-08-01",
        updatedOn: "2026-08-01",
      },
      introducedWords: ["act"],
      progress: {
        "act:v-1": { status: "reinforce", dueDate: "2026-08-03", dueLearningDay: 2 },
        "act:v-2": { status: "mastered", masteredOn: "2026-08-02" },
        "act:n-3": { status: "mastered", masteredOn: "2026-08-02" },
        "act:n-4": { status: "mastered", masteredOn: "2026-08-02" },
      },
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 2,
      wordListSort: "mastery",
      session: {
        date: "2026-08-03",
        queue: [{
          type: "reinforcement",
          wordId: "act",
          activeSenseKeys: ["act:v-1"],
          senseKeys: ["act:v-1"],
          confirmedKeys: [],
          expandedMasteredKeys: [],
        }],
        currentIndex: 0,
        revealed: true,
        cardPhase: "select",
        baseNewAdded: true,
        baseCompleted: false,
        activeBatchType: "planned",
        activePlanDate: "2026-08-03",
        reinforcementAdded: true,
        reinforcedKeys: [],
        activeLearningDay: 2,
        baseLearningDay: 2,
        snapshotTimingVersion: 2,
      },
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#startStudyButton").click();
  await expect(page.locator(".sense-item")).toHaveCount(4);
  await expect(page.locator(".sense-item.is-mastered")).toHaveCount(3);
  await expect(page.locator('.sense-item[data-key="act:v-1"]')).toBeEnabled();

  await page.locator('.sense-item[data-key="act:v-1"]').click();
  await page.waitForTimeout(500);
  await page.locator("#nextButton").click();
  await expect(page.locator(".sense-item")).toHaveCount(4);
  await expect(page.locator(".sense-item.is-mastered, .sense-item.is-confirmed")).toHaveCount(4);
});

test("legacy calendar dates migrate back once and preserve corrected July totals", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-26T12:00:00+08:00");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 5,
      view: "home",
      plan: {
        dailyTarget: 40,
        startedOn: "2026-07-18",
        createdOn: "2026-07-18",
        updatedOn: "2026-07-24",
      },
      introducedWords: ["act", "action"],
      progress: {
        "act:v-1": {
          status: "review",
          dueDate: "2026-07-27",
          firstSeen: "2026-07-18",
          lastSeen: "2026-07-26",
          masteredOn: null,
        },
      },
      activityLog: {
        "2026-07-18": {
          newWords: ["act"],
          newCount: 37,
          reviewWords: [],
          reviewCount: 0,
          baseCompleted: false,
          target: 40,
        },
        "2026-07-19": {
          newWords: ["action"],
          newCount: 1,
          reviewWords: [],
          reviewCount: 0,
          baseCompleted: false,
          target: 40,
        },
        "2026-07-21": {
          newWords: [],
          newCount: 41,
          reviewWords: [],
          reviewCount: 0,
          baseCompleted: true,
          overtime: true,
          target: 40,
        },
        "2026-07-22": {
          newWords: [],
          newCount: 38,
          reviewWords: [],
          reviewCount: 0,
          baseCompleted: false,
          target: 40,
        },
        "2026-07-23": {
          newWords: ["act", "action"],
          newCount: 44,
          reviewWords: [],
          reviewCount: 0,
          baseCompleted: true,
          overtime: true,
          target: 40,
        },
        "2026-07-24": {
          newWords: [],
          newCount: 39,
          reviewWords: [],
          reviewCount: 0,
          baseCompleted: false,
          target: 40,
        },
        "2026-07-26": {
          newWords: [],
          newCount: 0,
          reviewWords: ["act"],
          reviewCount: 10,
          baseCompleted: false,
          target: 40,
        },
      },
      learningDayCounter: 6,
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");

  let saved = await readState(page);
  expect(saved.dataVersion).toBe(10);
  expect(saved.activityLog["2026-07-17"].newCount).toBe(40);
  expect(saved.activityLog["2026-07-18"].newCount).toBe(0);
  expect(saved.activityLog["2026-07-20"].newCount).toBe(40);
  expect(saved.activityLog["2026-07-21"].newCount).toBe(40);
  expect(saved.activityLog["2026-07-22"].newCount).toBe(40);
  expect(saved.activityLog["2026-07-23"].newCount).toBe(40);
  expect(saved.activityLog["2026-07-25"].reviewCount).toBe(10);
  expect(saved.activityLog["2026-07-26"]).toBeUndefined();
  expect(saved.progress["act:v-1"].firstSeenActual).toBe("2026-07-17");
  expect(saved.progress["act:v-1"].lastSeenActual).toBe("2026-07-25");

  await page.locator('.heatmap-day[data-date="2026-07-25"]').hover();
  await expect(page.locator("#heatmapTooltip"))
    .toHaveText("7月25日，新学 0 词，复习 10 词");
  await page.locator('.heatmap-day[data-date="2026-07-26"]').hover();
  await expect(page.locator("#heatmapTooltip"))
    .toHaveText("7月26日，新学 0 词，复习 0 词");

  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  saved = await readState(page);
  expect(saved.activityLog["2026-07-25"].reviewCount).toBe(10);
  expect(saved.activityLog["2026-07-24"]?.reviewCount ?? 0).toBe(0);
  expect(saved.activityLog["2026-07-26"]).toBeUndefined();
});

test("359 learned words reconcile to the complete July history without inventing reviews", async ({ page }) => {
  const introducedWords = wordData.slice(0, 359).map((word) => word.id);
  await page.addInitScript(({ storageKey, introducedWords: ids }) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-26T12:00:00+08:00");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 6,
      view: "home",
      plan: {
        dailyTarget: 40,
        startedOn: "2026-07-16",
        createdOn: "2026-07-16",
        updatedOn: "2026-07-24",
      },
      introducedWords: ids,
      progress: {},
      activityLog: {
        "2026-07-16": {
          newCount: 41,
          newWords: [],
          reviewCount: 0,
          reviewWords: [],
          target: 40,
        },
        "2026-07-17": {
          newCount: 40,
          newWords: [],
          reviewCount: 17,
          reviewWords: [],
          target: 40,
        },
        "2026-07-18": {
          newCount: 0,
          newWords: [],
          reviewCount: 0,
          reviewWords: [],
          target: 40,
        },
        "2026-07-25": {
          newCount: 0,
          newWords: [],
          reviewCount: 10,
          reviewWords: [],
          target: 40,
        },
      },
      learningDayCounter: 9,
    }));
  }, { storageKey: STORAGE_KEY, introducedWords });

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");

  const saved = await readState(page);
  const expected = {
    "2026-07-16": 0,
    "2026-07-17": 79,
    "2026-07-18": 40,
    "2026-07-19": 40,
    "2026-07-20": 40,
    "2026-07-21": 40,
    "2026-07-22": 40,
    "2026-07-23": 40,
    "2026-07-24": 40,
    "2026-07-25": 0,
  };
  Object.entries(expected).forEach(([date, count]) => {
    expect(saved.activityLog[date].newCount).toBe(count);
  });
  const totalNew = Object.values(saved.activityLog)
    .reduce((sum, activity) => sum + activity.newCount, 0);
  expect(totalNew).toBe(359);
  expect(saved.activityLog["2026-07-17"].reviewCount).toBe(17);
  expect(saved.activityLog["2026-07-25"].reviewCount).toBe(10);

  const todayColor = await page.locator('.heatmap-day[data-date="2026-07-26"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(todayColor).toBe("#ecefeb");
});

test("a study window crossing midnight stays on its start date and requires return confirmation", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super(localStorage.getItem("sense-vocab-test-clock"));
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem("sense-vocab-test-clock", "2026-07-26T23:55:00+08:00");
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 7,
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-07-26",
        createdOn: "2026-07-26",
        updatedOn: "2026-07-26",
      },
      introducedWords: [],
      progress: {},
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 0,
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await expect(page.locator("#startStudyButton")).toBeEnabled();
  let todayColor = await page.locator('.heatmap-day[data-date="2026-07-26"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(todayColor).toBe("#ecefeb");

  await page.locator("#startStudyButton").click();
  await expect.poll(async () => (await readState(page)).studyWindows.length).toBe(1);
  let saved = await readState(page);
  expect(saved.studyWindows).toHaveLength(1);
  expect(saved.studyWindows[0].activityDate).toBe("2026-07-26");
  expect(saved.studyWindows[0].endedAt).toBeNull();

  await reveal(page);
  await page.locator("#revealButton").click();
  await expect(page.locator("#confusionPanel")).toBeVisible();
  await expect(page.locator("#confusionPanel")).not.toHaveClass(/is-transitioning/);
  await page.evaluate(() => {
    localStorage.setItem("sense-vocab-test-clock", "2026-07-27T00:05:00+08:00");
  });
  await page.locator("#confusionBackButton").click();
  await expect(page.locator("#studyPanel")).toBeVisible();
  saved = await readState(page);
  expect(saved.session.date).toBe("2026-07-26");
  expect(saved.studyWindows[0].endedAt).toBeNull();
  await confirmEveryVisibleSense(page);
  await completeAndAdvance(page);

  await expect.poll(async () => (
    (await readState(page)).activityLog["2026-07-26"]?.newCount ?? 0
  )).toBe(1);
  saved = await readState(page);
  expect(saved.session.date).toBe("2026-07-26");
  expect(saved.activityLog["2026-07-26"].newCount).toBe(1);
  expect(saved.activityLog["2026-07-27"]).toBeUndefined();
  expect(saved.studyWindows[0].endedAt).toBeNull();

  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#returnCrossDayWarning")).toBeVisible();
  await expect(page.locator("#returnCrossDayWarning"))
    .toContainText("当前时间返回首页将进入下一日学习");
  await expect(page.locator("#studyPanel")).toBeVisible();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();

  saved = await waitForState(page, (candidate) => {
    return candidate.studyWindows[0]?.endedReason === "return-home";
  });
  expect(saved.studyWindows[0].endedReason).toBe("return-home");
  expect(saved.studyWindows[0].endedDate).toBe("2026-07-27");
  expect(saved.studyWindows[0].crossedMidnight).toBe(true);

  const previousDayColor = await page.locator('.heatmap-day[data-date="2026-07-26"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(previousDayColor).not.toBe("#ecefeb");
  todayColor = await page.locator('.heatmap-day[data-date="2026-07-27"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(todayColor).toBe("#ecefeb");
});

for (const sameDay of [false, true]) {
test(`current progress repairs an obsolete learning frontier (${sameDay ? "today's remaining quota" : "earlier days"})`, async ({ page }) => {
  const bundle = require("../data/vocabulary-bundle.json");
  const learned = bundle.books.find((book) => book.id === "kaoyan").entries.slice(0, 3).map((entry) => {
    const word = bundle.words.find((word) => word.id === entry.wordId);
    return { ...word, senses: word.senses.filter((sense) => entry.senseIds.includes(sense.id)) };
  });
  await page.addInitScript(({ storageKey, learned, sameDay }) => {
    if (localStorage.getItem(storageKey)) return;
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Hong_Kong" });
    const learnedOn = sameDay ? today : "2026-07-25";
    const progress = Object.fromEntries(learned.flatMap((word) => word.senses.map((sense) => [
      `${word.id}:${sense.id}`,
      { status: "mastered", firstSeenActual: "2026-07-20", lastSeenActual: learnedOn,
        firstSeen: "2026-07-20", lastSeen: learnedOn, lastLearningDay: 8,
        updatedAt: "2026-07-25T10:00:00.000Z", dueLearningDay: null },
    ])));
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 8,
      plan: { dailyTarget: sameDay ? 5 : 2, startedOn: "2026-07-20" },
      introducedWords: [learned[0].id],
      progress,
      learningDayCounter: 2,
      activityLog: { [learnedOn]: { newWords: learned.map((word) => word.id), newCount: 3,
        reviewWords: [], reviewCount: 0, target: sameDay ? 5 : 2,
        baseCompleted: !sameDay, learningDays: [8] } },
      studyWindows: [],
      session: { date: today, activePlanDate: today, activeBatchType: "planned",
        activeLearningDay: 2, baseLearningDay: 2, baseNewAdded: true,
        queue: learned.slice(1).map((word) => ({ wordId: word.id, type: "new",
          senseKeys: word.senses.map((sense) => `${word.id}:${sense.id}`) })),
        currentIndex: 0, cardPhase: "hidden" },
    }));
  }, { storageKey: STORAGE_KEY, learned, sameDay });
  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const restored = await waitForState(page, (candidate) => candidate.introducedWords.length === 3);
  expect(restored.learningDayCounter).toBe(8);
  expect(Object.values(restored.activityLog).some((activity) => activity.newCount === 3)).toBe(true);
  expect(Object.values(restored.progress).every((value) => value.status === "mastered")).toBe(true);
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText(wordData[3].word);
  const started = await waitForState(page, (candidate) => candidate.session.activeLearningDay === (sameDay ? 8 : 9));
  expect(started.session.queue.filter((card) => card.type === "new")).toHaveLength(2);
  expect(started.session.queue.some((card) => learned.some((word) => word.id === card.wordId))).toBe(false);
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  await page.locator("#startStudyButton").click();
  await expect(page.locator("#wordText")).toHaveText(wordData[3].word);
});
}

test("an expired planned queue is rebuilt from today's plan instead of replayed", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    class TestDate extends Date {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-27T12:00:00+08:00");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 7,
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-07-20",
        createdOn: "2026-07-20",
        updatedOn: "2026-07-27",
      },
      session: {
        date: "2026-07-27",
        activePlanDate: "2026-07-22",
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
      },
      introducedWords: [],
      progress: {},
      activityLog: {},
      studyWindows: [{
        id: "stale-round",
        startedAt: "2026-07-27T10:00:00+08:00",
        activityDate: "2026-07-27",
        endedAt: null,
      }],
      learningDayCounter: 1,
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  const before = await readState(page);
  expect(before.session.activePlanDate).toBe("2026-07-27");
  expect(before.session.queue).toHaveLength(0);
  expect(before.studyWindows[0]).toMatchObject({
    id: "stale-round",
    endedReason: "stale-plan-recovery",
  });

  await page.locator("#startStudyButton").click();
  await expect(page.locator("#studyPanel")).toBeVisible();
  const started = await waitForState(page, (candidate) => {
    return candidate.session.activeBatchType === "planned";
  });
  expect(started.session.activePlanDate).toBe("2026-07-27");
  expect(started.session.activeBatchType).toBe("planned");
});

test("mastered senses collapse, expand on demand, and fully mastered words advance directly", async ({ page }) => {
  await page.addInitScript((storageKey) => {
    const NativeDate = Date;
    class TestDate extends NativeDate {
      constructor(...args) {
        if (args.length) {
          super(...args);
          return;
        }
        super("2026-07-26T12:00:00+08:00");
      }

      static now() {
        return new TestDate().getTime();
      }
    }
    window.Date = TestDate;
    localStorage.setItem(storageKey, JSON.stringify({
      dataVersion: 7,
      view: "home",
      plan: {
        dailyTarget: 1,
        startedOn: "2026-07-26",
        createdOn: "2026-07-26",
        updatedOn: "2026-07-26",
      },
      introducedWords: [],
      progress: {},
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 0,
    }));
  }, STORAGE_KEY);

  await page.goto(APP_URL);
  await page.waitForFunction(() => document.documentElement.dataset.appReady === "true");
  let currentDayColor = await page.locator('.heatmap-day[data-date="2026-07-26"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(currentDayColor).toBe("#ecefeb");

  await page.locator("#startStudyButton").click();
  await page.locator("#exitStudyButton").click();
  await page.locator("#returnHomeButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  currentDayColor = await page.locator('#homePanel .heatmap-day[data-date="2026-07-26"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(currentDayColor).toBe("#dc6a63");

  await page.locator("#startStudyButton").click();
  await expect(page.locator("#studyPanel")).toBeVisible();

  const modeBox = await page.locator("#cardMode").boundingBox();
  const progressBox = await page.locator("#queueProgress").boundingBox();
  expect(Math.abs(
    (modeBox.y + modeBox.height / 2) -
    (progressBox.y + progressBox.height / 2),
  )).toBeLessThan(3);

  await reveal(page);
  await confirmEveryVisibleSense(page);
  await expect(page.locator("#nextButton")).toHaveText("下一词");
  await expect(page.locator("#revealButton")).toHaveClass(/is-mastered/);

  const collapsed = page.locator(".sense-item.is-collapsible");
  expect(await collapsed.count()).toBeGreaterThan(0);
  await expect(collapsed.first()).toHaveAttribute("aria-expanded", "false");
  await expect(collapsed.first().locator(".sense-detail-group")).toHaveCount(0);
  await page.screenshot({
    path: "test-results/mastered-word-collapsed.png",
    fullPage: true,
  });

  const originalButton = await collapsed.first().elementHandle();
  await collapsed.first().click();
  expect(await originalButton.evaluate(node => node.isConnected)).toBe(true);
  const expanded = page.locator(".sense-item.is-collapsible").first();
  await expect(expanded).toHaveAttribute("aria-expanded", "true");
  await expect(expanded.locator(".sense-detail-group")).toHaveCount(2);
  await expanded.click();
  expect(await originalButton.evaluate(node => node.isConnected)).toBe(true);
  await expect(page.locator(".sense-item.is-collapsible").first())
    .toHaveAttribute("aria-expanded", "false");

  await page.locator("#nextButton").click();
  await expect(page.locator("#wordText")).toHaveText("今日任务已完成");
  await expect(page.locator("#nextButton")).toHaveText("返回主页");
  await expect(page.locator("#nextButton")).toBeEnabled();
  await page.locator("#nextButton").click();
  await expect(page.locator("#homePanel")).toBeVisible();
  currentDayColor = await page.locator('#homePanel .heatmap-day[data-date="2026-07-26"]')
    .evaluate((element) => element.style.getPropertyValue("--heat-color"));
  expect(currentDayColor).toBe("#49a96d");
});
