const { test, expect } = require("@playwright/test");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const APP_URL = process.env.APP_URL || "http://127.0.0.1:4173/";
const STORAGE_KEY = "sense-vocab-mvp-kaoyan-plan-v1";
const ROOT_DIR = path.resolve(__dirname, "..");

test.use({
  launchOptions: {
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  },
  viewport: { width: 1280, height: 900 },
});

async function openFreshApp(page) {
  await page.goto(APP_URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForFunction(() => {
    return document.documentElement.dataset.appReady === "true";
  });
}

test("streamed vocabulary preserves split UTF-8 and rejects truncated JSON", async ({ page }) => {
  await openFreshApp(page);
  const result = await page.evaluate(async () => {
    function read(source) {
      const bytes = new TextEncoder().encode(source);
      const stream = new ReadableStream({
        start(controller) {
          for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
          controller.close();
        },
      });
      return readJsonResponse(new Response(stream, {
        headers: { "content-encoding": "gzip", "content-length": "2" },
      }), { background: true });
    }
    const value = await read('["义项","𠮷","café"]');
    const invalid = await read('["义').then(() => false, error => error instanceof SyntaxError);
    return { value, invalid };
  });
  expect(result).toEqual({ value: ["义项", "𠮷", "café"], invalid: true });
});

test("the shared pool preserves the reviewed Kaoyan book and adds IELTS", async () => {
  const kaoyanPath = path.join(ROOT_DIR, "data", "kaoyan-words.json");
  const bundlePath = path.join(ROOT_DIR, "data", "vocabulary-bundle.json");
  const indexPath = path.join(ROOT_DIR, "data", "vocabulary-index.json");
  const kaoyanBytes = fs.readFileSync(kaoyanPath);
  const bundleBytes = fs.readFileSync(bundlePath);
  const bundle = JSON.parse(bundleBytes.toString("utf8"));
  const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  const byId = Object.fromEntries(bundle.books.map((book) => [book.id, book]));

  expect(crypto.createHash("sha256").update(kaoyanBytes).digest("hex"))
    .toBe("f126e7d3308115be750d942c567f8712efd7af0554debf5037c5f92ba36adacf");
  expect(bundle.words).toHaveLength(6607);
  expect(byId.kaoyan.entries).toHaveLength(5042);
  expect(byId.ielts.entries).toHaveLength(4827);
  expect(new Set(byId.kaoyan.entries.map((entry) => entry.wordId)).size)
    .toBe(5042);
  expect(new Set(byId.ielts.entries.map((entry) => entry.wordId)).size)
    .toBe(4827);
  expect(index.bundleVersion).toBe(
    crypto.createHash("sha256").update(bundleBytes).digest("hex"),
  );
  expect(index.words).toHaveLength(bundle.words.length);
  expect(index.words.reduce((total, word) => total + word.senses.length, 0))
    .toBe(10300 + require("../data/content-change-sets/op-feedback-2026-10-14-216.json").compatibility.addedSenseKeys.length);
});

test("approved added senses are all covered by the historical-user initializer", () => {
  const manifest = JSON.parse(fs.readFileSync(
    path.join(
      ROOT_DIR,
      "data",
      "content-change-sets",
      "op-feedback-2026-08-23.json",
    ),
    "utf8",
  ));
  const source = fs.readFileSync(path.join(ROOT_DIR, "app.js"), "utf8");
  const initializer = source.match(
    /const CONTENT_ADDED_SENSE_KEYS = new Set\(\[([\s\S]*?)\]\);/,
  );
  expect(initializer).not.toBeNull();
  const runtimeKeys = new Set(
    [...initializer[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]),
  );
  expect(
    manifest.compatibility.addedSenseKeys.filter((key) => !runtimeKeys.has(key)),
  ).toEqual([]);
});

test("reviewed heteronyms have distinct sourced recordings without changing stable IDs", () => {
  const output = execFileSync(
    process.execPath,
    [path.join(ROOT_DIR, "tools", "verify-pronunciation-audio-change-set.mjs")],
    { cwd: ROOT_DIR, encoding: "utf8" },
  );
  expect(output).toContain('"targetWords": 56');
  expect(output).toContain('"unresolvedPronunciations": 2');
  expect(output).toContain('"fieldRightsRows": 138');
});

test("the home shell stays usable while detailed vocabulary loads slowly", async ({ page }) => {
  await page.route("**/data/vocabulary-bundle.json*", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    await route.continue();
  });

  await page.goto(APP_URL);
  await page.waitForFunction(() => {
    return document.documentElement.dataset.appReady === "true";
  });

  await expect(page.locator("#homeRemainingWords")).toHaveText("5042");
  await expect(page.locator("#heatmapGrid .heatmap-day")).toHaveCount(371);
  await expect(page.locator("#vocabularyStatus")).toContainText("后台加载");
  await expect(page.locator("html")).toHaveAttribute("data-vocabulary-ready", "loading");

  await page.locator("#planButton").click();
  await expect(page.locator("#planDialog")).toBeVisible();
  await page.locator("#cancelPlanButton").click();

  await page.locator("#wordListButton").click();
  await expect(page.locator("#wordListPanel")).toBeVisible();
  await expect(page.locator(".word-list-item")).toHaveCount(80);
  await expect(page.locator("#wordListLoadMoreButton")).toBeVisible();

  await expect(page.locator("html")).toHaveAttribute("data-vocabulary-ready", "true", {
    timeout: 20000,
  });
});

test("plans, progress, statistics, and word lists switch by book", async ({ page }) => {
  await openFreshApp(page);

  await expect(page.locator("#homeBookName")).toHaveText("考研词汇");
  await expect(page.locator("#homeRemainingWords")).toHaveText("5042");

  await page.locator("#planButton").click();
  await page.locator("#bookSelect").selectOption("ielts");
  await expect(page.locator("#planPreview")).toContainText("剩余 4827 个词");
  await page.locator("#dailyTargetInput").fill("30");
  await page.locator("#savePlanButton").click();

  await expect(page.locator("#homeBookName")).toHaveText("雅思词汇");
  await expect(page.locator("#homeRemainingWords")).toHaveText("4827");
  await page.locator("#wordListButton").click();
  await expect(page.locator("#wordListBookName")).toHaveText("雅思词汇");
  await expect(page.locator(".word-list-item")).toHaveCount(80);
  await page.locator("#wordListBackButton").click();

  await page.locator("#planButton").click();
  await page.locator("#bookSelect").selectOption("kaoyan");
  await page.locator("#dailyTargetInput").fill("40");
  await page.locator("#savePlanButton").click();

  await expect(page.locator("#homeBookName")).toHaveText("考研词汇");
  await expect(page.locator("#homeRemainingWords")).toHaveText("5042");
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), STORAGE_KEY);
  expect(saved.activeBookId).toBe("kaoyan");
  expect(saved.plan.dailyTarget).toBe(40);
  expect(saved.bookStates.ielts.plan.dailyTarget).toBe(30);
  expect(saved.introducedWords).toEqual([]);
  expect(saved.bookStates.ielts.introducedWords).toEqual([]);
  expect(saved.bookStates.kaoyan).toBeUndefined();
});

test("a Wikimedia pronunciation keeps long attribution off the learning card", async ({ page }) => {
  await openFreshApp(page);
  await page.locator("#planButton").click();
  await page.locator("#bookSelect").selectOption("ielts");
  await page.locator("#dailyTargetInput").fill("30");
  await page.locator("#savePlanButton").click();
  await page.locator("#wordListButton").click();
  await page.locator("#wordSearchInput").fill("in");
  const targetWord = page.locator("#wordList .word-list-item[data-word-id='in']");
  for (let pageIndex = 0; pageIndex < 10 && await targetWord.count() === 0; pageIndex += 1) {
    const loadMore = page.locator("#wordListLoadMoreButton");
    if (!(await loadMore.isVisible())) break;
    const itemCount = await page.locator("#wordList .word-list-item").count();
    await loadMore.evaluate((button) => button.click());
    await expect.poll(() => page.locator("#wordList .word-list-item").count())
      .toBeGreaterThan(itemCount);
  }
  await expect(targetWord).toHaveCount(1);
  await targetWord.click();

  await expect(page.locator("#audioAttribution")).toHaveCount(0);
  await expect(page.locator(".audio-attribution-entry")).toHaveCount(0);
  await expect(page.locator(".sense-attribution")).toHaveCount(0);
});

test("legacy single-book history migrates only into Kaoyan", async ({ page }) => {
  await openFreshApp(page);
  await page.evaluate(() => {
    window.SenseVocabApp.replaceActiveState({
      view: "home",
      plan: {
        dailyTarget: 40,
        startedOn: "2026-07-17",
        createdOn: "2026-07-17",
        updatedOn: "2026-07-17",
        advancedDays: 0,
        progressBaseWords: 0,
        progressBaseDays: 0,
      },
      session: null,
      introducedWords: ["act"],
      progress: {
        "act:v-1": {
          status: "mastered",
          misses: 0,
          firstSeen: "2026-07-17",
          lastSeen: "2026-07-18",
          masteredOn: "2026-07-18",
        },
      },
      activityLog: {},
      studyWindows: [],
      learningDayCounter: 1,
      wordListSort: "mastery",
      wordBrowse: null,
      dataVersion: 8,
    });
  });

  const migrated = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), STORAGE_KEY);
  expect(migrated.introducedWords).toContain("act");
  expect(migrated.progress["act:v-1"].status).toBe("mastered");
  expect(migrated.bookStates.ielts.introducedWords).toEqual([]);
  expect(migrated.bookStates.ielts.progress).toEqual({});
  expect(migrated.bookStates.kaoyan).toBeUndefined();

  await page.locator("#planButton").click();
  await page.locator("#bookSelect").selectOption("ielts");
  await page.locator("#dailyTargetInput").fill("30");
  await page.locator("#savePlanButton").click();
  await expect(page.locator("#homeCompletedWords")).toHaveText("0");

  await page.locator("#planButton").click();
  await page.locator("#bookSelect").selectOption("kaoyan");
  await page.locator("#savePlanButton").click();
  await expect(page.locator("#homeCompletedWords")).toHaveText("1");
});

test("duplicated multi-book local state is compacted without changing learning data", async ({ page }) => {
  await page.goto(APP_URL);
  const beforeCharacters = await page.evaluate(async (storageKey) => {
    localStorage.clear();
    localStorage.setItem("sense-vocab-tutorial-complete-v1:guest", "completed");
    const index = await fetch("./data/vocabulary-index.json").then((response) => response.json());
    const wordIds = index.words.slice(0, 400).map((word) => word.id);
    const activeScope = {
      view: "home",
      plan: { dailyTarget: 40 },
      session: null,
      introducedWords: wordIds,
      progress: Object.fromEntries(wordIds.map((wordId) => [
        `${wordId}:test`,
        { status: "review", misses: 1, firstSeen: "2026-07-17" },
      ])),
      activityLog: {},
      studyWindows: [],
      confusionLinks: {},
      learningDayCounter: 10,
      wordListSort: "mastery",
      wordBrowse: null,
      dataVersion: 10,
      _sync: { version: 1 },
    };
    const ieltsScope = {
      ...activeScope,
      plan: { dailyTarget: 30 },
      introducedWords: [],
      progress: {},
    };
    const duplicated = {
      schemaVersion: 2,
      activeBookId: "kaoyan",
      bookStates: { kaoyan: activeScope, ielts: ieltsScope },
      ...activeScope,
    };
    const raw = JSON.stringify(duplicated);
    localStorage.setItem(storageKey, raw);
    return raw.length;
  }, STORAGE_KEY);

  await page.reload();
  await page.waitForFunction(() => {
    return document.documentElement.dataset.appReady === "true";
  });
  const result = await page.evaluate((storageKey) => {
    const raw = localStorage.getItem(storageKey);
    return { rawLength: raw.length, state: JSON.parse(raw) };
  }, STORAGE_KEY);

  expect(result.state.plan.dailyTarget).toBe(40);
  expect(result.state.introducedWords).toHaveLength(400);
  expect(result.state.bookStates.kaoyan).toBeUndefined();
  expect(result.state.bookStates.ielts.plan.dailyTarget).toBe(30);
  expect(result.rawLength).toBeLessThan(beforeCharacters * 0.9);
});

test("word list searches Chinese meanings with direct, fuzzy, and semantic matches", async ({ page }) => {
  await openFreshApp(page);
  await page.locator("#wordListButton").click();
  const search = page.locator("#wordSearchInput");

  await expect(search).toHaveAttribute("placeholder", "搜索英文单词或中文义项");

  await search.fill("购买");
  await expect(page.locator(".word-list-item").first()).toHaveAttribute(
    "data-word-id",
    "purchase",
  );
  expect(await page.locator(".word-list-item").count()).toBeGreaterThan(0);

  await search.fill("开兴");
  await expect(page.locator(".word-list-item[data-word-id='happy']")).toHaveCount(1);

  await search.fill("开心");
  await expect(page.locator(".word-list-item[data-word-id='happy']")).toHaveCount(1);
  await expect(page.locator(".word-list-item[data-word-id='glad']")).toHaveCount(1);
  await expect(page.locator(".word-list-item[data-word-id='happy']").first())
    .toBeVisible();

  await search.fill("act");
  await expect(page.locator(".word-list-item[data-word-id='act']")).toHaveCount(1);
});

test("Chinese meaning search stays usable at a phone viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openFreshApp(page);
  await page.locator("#wordListButton").click();
  await page.locator("#wordSearchInput").fill("保护");
  await expect(page.locator(".word-list-item").first()).toBeVisible();
  await expect(page.locator(".word-list-item[data-word-id='protect']")).toHaveCount(1);
});
