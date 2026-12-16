(() => {
  const app = window.SenseVocabApp;
  if (!app) return;

  const accountButton = document.querySelector("#accountButton");
  const accountDialog = document.querySelector("#accountDialog");
  const accountStateBadge = document.querySelector("#accountStateBadge");
  const accountAuthView = document.querySelector("#accountAuthView");
  const accountIntro = document.querySelector("#accountIntro");
  const accountConsentView = document.querySelector("#accountConsentView");
  const accountUserView = document.querySelector("#accountUserView");
  const accountConflictView = document.querySelector("#accountConflictView");
  const accountDeleteConfirm = document.querySelector("#accountDeleteConfirm");
  const accountFeedbackView = document.querySelector("#accountFeedbackView");
  const accountDataActions = document.querySelector("#accountDataActions");
  const dataPanel = document.querySelector("#dataPanel");
  const dataAccountState = document.querySelector("#dataAccountState");
  const dataScopeStatus = document.querySelector("#dataScopeStatus");
  const dataMessage = document.querySelector("#dataMessage");
  const syncProgress = document.querySelector("#syncProgress");
  const syncProgressLabel = document.querySelector("#syncProgressLabel");
  const syncProgressText = document.querySelector("#syncProgressText");
  const syncProgressBar = document.querySelector("#syncProgressBar");
  const compareDataButton = document.querySelector("#compareDataButton");
  const repairDataButton = document.querySelector("#repairDataButton");
  const dataComparison = document.querySelector("#dataComparison");
  const closeDataComparisonButton = document.querySelector("#closeDataComparisonButton");
  const dataComparisonStatus = document.querySelector("#dataComparisonStatus");
  const dataCloudRecordLatest = document.querySelector("#dataCloudRecordLatest");
  const dataCloudRecordSummary = document.querySelector("#dataCloudRecordSummary");
  const dataCloudRecordPlan = document.querySelector("#dataCloudRecordPlan");
  const dataLocalRecordLatest = document.querySelector("#dataLocalRecordLatest");
  const dataLocalRecordSummary = document.querySelector("#dataLocalRecordSummary");
  const dataLocalRecordPlan = document.querySelector("#dataLocalRecordPlan");
  const dataGuestStatus = document.querySelector("#dataGuestStatus");
  const resolveDataDifferenceButton = document.querySelector(
    "#resolveDataDifferenceButton",
  );
  const accountLoginTab = document.querySelector("#accountLoginTab");
  const accountRegisterTab = document.querySelector("#accountRegisterTab");
  const accountForm = document.querySelector("#accountForm");
  const accountEmail = document.querySelector("#accountEmail");
  const accountPasswordField = document.querySelector("#accountPasswordField");
  const accountPasswordLabel = document.querySelector("#accountPasswordLabel");
  const accountPassword = document.querySelector("#accountPassword");
  const accountOtpField = document.querySelector("#accountOtpField");
  const accountOtp = document.querySelector("#accountOtp");
  const invitationCodeField = document.querySelector("#invitationCodeField");
  const invitationCode = document.querySelector("#invitationCode");
  const registrationConsents = document.querySelector("#registrationConsents");
  const registerTermsConsent = document.querySelector("#registerTermsConsent");
  const registerCrossBorderConsent = document.querySelector("#registerCrossBorderConsent");
  const registerAgeConsent = document.querySelector("#registerAgeConsent");
  const existingTermsConsent = document.querySelector("#existingTermsConsent");
  const existingCrossBorderConsent = document.querySelector("#existingCrossBorderConsent");
  const existingAgeConsent = document.querySelector("#existingAgeConsent");
  const acceptLegalConsentButton = document.querySelector("#acceptLegalConsentButton");
  const declineLegalConsentButton = document.querySelector("#declineLegalConsentButton");
  const accountSubmitButton = document.querySelector("#accountSubmitButton");
  const forgotPasswordButton = document.querySelector("#forgotPasswordButton");
  const backToLoginButton = document.querySelector("#backToLoginButton");
  const resendOtpButton = document.querySelector("#resendOtpButton");
  const accountEmailLabel = document.querySelector("#accountEmailLabel");
  const accountSyncStatus = document.querySelector("#accountSyncStatus");
  const accountMembershipExpiry = document.querySelector("#accountMembershipExpiry");
  const accountInviteCode = document.querySelector("#accountInviteCode");
  const accountMessage = document.querySelector("#accountMessage");
  const syncNowButton = document.querySelector("#syncNowButton");
  const logoutButton = document.querySelector("#logoutButton");
  const deleteAccountButton = document.querySelector("#deleteAccountButton");
  const confirmDeleteAccountButton = document.querySelector("#confirmDeleteAccountButton");
  const cancelDeleteAccountButton = document.querySelector("#cancelDeleteAccountButton");
  const deleteAccountConfirmation = document.querySelector("#deleteAccountConfirmation");
  const mergeStateButton = document.querySelector("#mergeStateButton");
  const exportConflictLocalButton = document.querySelector(
    "#exportConflictLocalButton",
  );
  const useCloudStateButton = document.querySelector("#useCloudStateButton");
  const useLocalStateButton = document.querySelector("#useLocalStateButton");
  const cloudRecordLatest = document.querySelector("#cloudRecordLatest");
  const cloudRecordSummary = document.querySelector("#cloudRecordSummary");
  const cloudRecordPlan = document.querySelector("#cloudRecordPlan");
  const localRecordHeading = document.querySelector("#localRecordHeading");
  const localRecordLatest = document.querySelector("#localRecordLatest");
  const localRecordSummary = document.querySelector("#localRecordSummary");
  const localRecordPlan = document.querySelector("#localRecordPlan");
  const accountConflictDifference = document.querySelector(
    "#accountConflictDifference",
  );
  const exportDataButton = document.querySelector("#exportDataButton");
  const importDataButton = document.querySelector("#importDataButton");
  const recoverGuestDataButton = document.querySelector("#recoverGuestDataButton");
  const importDataInput = document.querySelector("#importDataInput");
  const feedbackContext = document.querySelector("#feedbackContext");
  const feedbackContextWord = document.querySelector("#feedbackContextWord");
  const feedbackIntro = document.querySelector("#feedbackIntro");
  const feedbackStructuredFields = document.querySelector("#feedbackStructuredFields");
  const feedbackIssueSelect = document.querySelector("#feedbackIssueSelect");
  const feedbackSenseField = document.querySelector("#feedbackSenseField");
  const feedbackSenseSelect = document.querySelector("#feedbackSenseSelect");
  const feedbackMissingSenseField = document.querySelector("#feedbackMissingSenseField");
  const feedbackMissingSense = document.querySelector("#feedbackMissingSense");
  const feedbackMessageLabel = document.querySelector("#feedbackMessageLabel");
  const feedbackMessage = document.querySelector("#feedbackMessage");
  const feedbackImageInput = document.querySelector("#feedbackImageInput");
  const feedbackImageCount = document.querySelector("#feedbackImageCount");
  const feedbackImagePreview = document.querySelector("#feedbackImagePreview");
  const feedbackAttachmentCompliance = document.querySelector(
    "#feedbackAttachmentCompliance",
  );
  const feedbackAttachmentRightsConsent = document.querySelector(
    "#feedbackAttachmentRightsConsent",
  );
  const feedbackAttachmentAiDisclosure = document.querySelector(
    "#feedbackAttachmentAiDisclosure",
  );
  const submitFeedbackButton = document.querySelector("#submitFeedbackButton");
  const closeAccountButton = document.querySelector("#closeAccountButton");
  const globalSettingsNavButton = document.querySelector("#globalSettingsNavButton");
  const notificationsButton = document.querySelector("#notificationsButton");
  const notificationBadge = document.querySelector("#notificationBadge");
  const notificationsDialog = document.querySelector("#notificationsDialog");
  const notificationsAccountState = document.querySelector("#notificationsAccountState");
  const notificationsIntro = document.querySelector("#notificationsIntro");
  const notificationsList = document.querySelector("#notificationsList");
  const notificationsMessage = document.querySelector("#notificationsMessage");
  const closeNotificationsButton = document.querySelector("#closeNotificationsButton");
  const registrationWelcomeDialog = document.querySelector("#registrationWelcomeDialog");
  const registrationWelcomeMessage = document.querySelector("#registrationWelcomeMessage");
  const closeRegistrationWelcomeButton = document.querySelector(
    "#closeRegistrationWelcomeButton",
  );

  const SYNC_META_PREFIX = "sense-vocab-cloud-sync-v1:";
  const GUEST_MIGRATION_PREFIX = "sense-vocab-guest-migration-v1:";
  // A retry is only safe after the server explicitly reports a revision
  // conflict. Network failures and timeouts must not silently fan out into a
  // second (or third) full state download.
  const MAX_SYNC_RETRIES = 3;
  const MISSING_SENSE_ISSUE = "missing-sense";
  const OTHER_FEEDBACK_ISSUE = "other";
  const ACCOUNT_BOOTSTRAP_TIMEOUT_MS = Number.isFinite(
    window.__SENSE_VOCAB_ACCOUNT_BOOTSTRAP_TIMEOUT_MS__,
  )
    ? Math.max(0, window.__SENSE_VOCAB_ACCOUNT_BOOTSTRAP_TIMEOUT_MS__)
    : 8000;
  const ACCOUNT_REMOTE_STATE_TIMEOUT_MS = Number.isFinite(
    window.__SENSE_VOCAB_ACCOUNT_REMOTE_STATE_TIMEOUT_MS__,
  )
    ? Math.max(0, window.__SENSE_VOCAB_ACCOUNT_REMOTE_STATE_TIMEOUT_MS__)
    : 600000;
  const ACCOUNT_REMOTE_STATE_STALL_TIMEOUT_MS = Number.isFinite(
    window.__SENSE_VOCAB_ACCOUNT_REMOTE_STATE_STALL_TIMEOUT_MS__,
  )
    ? Math.max(0, window.__SENSE_VOCAB_ACCOUNT_REMOTE_STATE_STALL_TIMEOUT_MS__)
    : 300000;
  const ACCOUNT_OPERATION_TIMEOUT_MS = 120000;
  // The database accepts a 4 MB delta, but leave room for JSON/request
  // overhead so a browser never hands the RPC a boundary-sized payload.
  const MAX_DELTA_PATCH_BYTES = 3500000;
  // Staged parts are deliberately much smaller than the database limit. Each
  // request only inserts one text row; the expensive full-state rebuild is
  // deferred to the single finalize call.
  const STAGED_UPLOAD_CHUNK_BYTES = 1000000;
  const SYNC_DIAGNOSTICS_PREFIX = "sense-vocab-sync-diagnostics-v1:";
  const SYNC_DIAGNOSTICS_LIMIT = 40;
  const CLOUD_LOAD_CACHE_MS = 4000;
  const CLOUD_LOAD_MANIFEST_TIMEOUT_MS = 30000;
  const SYNC_DEBOUNCE_MS = 3000;
  const SYNC_MIN_INTERVAL_MS = 15000;
  const REFRESH_INTERVAL_MS = Number.isFinite(
    window.__SENSE_VOCAB_REFRESH_INTERVAL_MS__,
  )
    ? Math.max(100, window.__SENSE_VOCAB_REFRESH_INTERVAL_MS__)
    : 45000;
  const config = window.SENSE_VOCAB_CLOUD_CONFIG ?? {};
  const factory = window.__SENSE_VOCAB_CLOUD_FACTORY__ ??
    window.SenseVocabCloud?.create;
  const cloud = typeof factory === "function" ? factory(config) : null;

  function withAccountTimeout(task, timeoutMs, message, onTimeout = null) {
    let timeoutId = null;
    return Promise.race([
      Promise.resolve(task),
      new Promise((_, reject) => {
        timeoutId = window.setTimeout(() => {
          reject(new Error(message));
          onTimeout?.();
        }, timeoutMs);
      }),
    ]).finally(() => {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
    });
  }

  function withCloudProgressTimeout(
    task,
    {
      hardTimeoutMs,
      stallTimeoutMs,
      operation,
      message,
      onTimeout = null,
    },
  ) {
    let hardTimeoutId = null;
    let stallTimeoutId = null;
    let timedOut = false;
    let rejectTimeout = null;
    const finishTimeout = () => {
      if (timedOut) return;
      timedOut = true;
      onTimeout?.();
      rejectTimeout?.(new Error(message));
    };
    const resetStallTimeout = () => {
      if (stallTimeoutId !== null) window.clearTimeout(stallTimeoutId);
      stallTimeoutId = window.setTimeout(finishTimeout, stallTimeoutMs);
    };
    const onProgress = (event) => {
      if (event.detail?.operation === operation) resetStallTimeout();
    };
    const timeoutPromise = new Promise((_, reject) => {
      rejectTimeout = reject;
      hardTimeoutId = window.setTimeout(() => {
        finishTimeout();
      }, hardTimeoutMs);
      window.addEventListener("sensevocab:cloud-progress", onProgress);
      resetStallTimeout();
    });
    return Promise.race([Promise.resolve(task), timeoutPromise]).finally(() => {
      window.removeEventListener("sensevocab:cloud-progress", onProgress);
      if (hardTimeoutId !== null) window.clearTimeout(hardTimeoutId);
      if (stallTimeoutId !== null) window.clearTimeout(stallTimeoutId);
    });
  }

  function showFloatingDialog(dialog, originTarget = null) {
    if (window.senseVocabModalMotion?.open) {
      window.senseVocabModalMotion.open(dialog, originTarget);
      return;
    }
    dialog.hidden = false;
    document.documentElement.classList.add("has-floating-dialog");
  }

  function hideFloatingDialog(dialog, options = {}) {
    if (window.senseVocabModalMotion?.close) {
      window.senseVocabModalMotion.close(dialog, options);
      return;
    }
    dialog.hidden = true;
    const hasOpenDialog = [...document.querySelectorAll(".modal-backdrop")]
      .some((candidate) => !candidate.hidden);
    document.documentElement.classList.toggle("has-floating-dialog", hasOpenDialog);
  }

  let mode = "login";
  let authStep = "credentials";
  let pendingAuth = null;
  let currentUser = null;
  let cloudRevision = null;
  let pendingConflict = null;
  let conflictBusy = false;
  let syncTimer = null;
  let syncPromise = null;
  let syncRequestedWhileBusy = false;
  let lastSyncStartedAt = 0;
  let refreshPromise = null;
  let cloudLoadPromise = null;
  let cloudLoadUserId = null;
  let cloudLoadCache = null;
  // The last successful remote state is the base for incremental writes. It
  // is treated as immutable; all merge/normalization paths clone their
  // inputs before changing them.
  let cloudBaselineState = null;
  let activeCloudOperation = null;
  let refreshTimer = null;
  let authBusy = false;
  let deleting = false;
  let feedbackBusy = false;
  let feedbackFiles = [];
  let activeFeedbackContext = null;
  let pendingFeedbackRequest = false;
  let pendingConsentSession = null;
  let consentBusy = false;
  let accountProfile = null;
  let accountProfileUserId = null;
  let profileRefreshRequest = null;
  let notificationsBusy = false;
  let notificationSnapshot = { authenticated: false, unreadCount: 0, items: [] };
  let localQuotaWarning = false;
  let sessionResolvePromise = null;
  let establishSessionPromise = null;
  let establishingUserId = null;
  let accountResolutionPending = false;
  let sessionResolutionUncertain = false;
  let dataComparePromise = null;
  let lastDataComparison = null;
  const volatileSyncMeta = new Map();
  const volatileGuestDecisions = new Map();
  const dataButtonDisabledStates = new Map();

  function tutorialActive() {
    return typeof app.isTutorialActive === "function" && app.isTutorialActive();
  }

  function diagnosticsKey(userId) {
    return `${SYNC_DIAGNOSTICS_PREFIX}${userId}`;
  }

  function captureReconciliationContext() {
    return {
      userId: currentUser?.id,
      storageKey: app.getActiveStorageKey(),
      learningRevision: app.getLearningTransactionRevision?.(),
    };
  }

  function reconciliationScopeIsCurrent(context) {
    return currentUser?.id === context.userId &&
      app.getActiveStorageKey() === context.storageKey &&
      context.storageKey === app.accountStorageKey(context.userId) &&
      !tutorialActive();
  }

  function deferChangedLearningRound(context, operation) {
    if (!reconciliationScopeIsCurrent(context)) return true;
    const active = app.hasActiveLearningTransaction?.();
    if (!active && context.learningRevision === app.getLearningTransactionRevision?.()) {
      return false;
    }
    // Home requests may finish after a round begins or seals. Never let that
    // response replace the live cursor or clear the compact recovery journal.
    cloudRevision = null;
    saveSyncMeta(context.userId, { dirty: true });
    recordSyncDiagnostic("deferred-round-reconciliation", null, {
      operation,
      active: Boolean(active),
      startedRevision: context.learningRevision ?? null,
      currentRevision: app.getLearningTransactionRevision?.() ?? null,
    });
    setSyncStatus("本轮记录已保留，退出学习后核对云端", "pending");
    setOperationProgress(null, "本轮学习结束后继续核对云端");
    if (!active) scheduleSync();
    return true;
  }

  function recordSyncDiagnostic(operation, error = null, detail = {}) {
    if (!currentUser?.id) return;
    const entry = {
      at: new Date().toISOString(),
      operation: String(operation ?? "sync").slice(0, 80),
      code: error?.code ? String(error.code).slice(0, 40) : null,
      message: error ? String(error?.message ?? error).slice(0, 240) : null,
      ...Object.fromEntries(Object.entries(detail).filter(([, value]) => {
        return ["string", "number", "boolean"].includes(typeof value) || value === null;
      })),
    };
    try {
      const key = diagnosticsKey(currentUser.id);
      const previous = readJson(key, []);
      const entries = Array.isArray(previous) ? previous : [];
      entries.push(entry);
      localStorage.setItem(key, JSON.stringify(entries.slice(-SYNC_DIAGNOSTICS_LIMIT)));
    } catch {
      // Diagnostics must never compete with learning data for local quota.
    }
  }

  function jsonByteLength(value) {
    const text = JSON.stringify(value);
    return typeof TextEncoder === "function"
      ? new TextEncoder().encode(text).byteLength
      : text.length;
  }

  function cloneJson(value) {
    return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  }

  function makeDeltaChunk(activeBookId, bookId, bookPatch) {
    return {
      version: 1,
      activeBookId,
      books: { [bookId]: bookPatch },
    };
  }

  function splitSyncDelta(delta, maxBytes = MAX_DELTA_PATCH_BYTES) {
    if (!delta?.books || typeof delta.books !== "object") return [];
    const chunks = [];
    const activeBookId = delta.activeBookId ?? app.getState()?.activeBookId ?? "kaoyan";
    // Serialize each value once and keep an upper-bound byte estimate while a
    // chunk is growing. Re-serializing the whole accumulated map for every
    // entry makes a large account O(n^2) on the browser main thread.
    const memberUpperBound = (key, value) => {
      return jsonByteLength(String(key)) + 2 + jsonByteLength(value);
    };
    const arrayItemUpperBound = (key) => jsonByteLength(String(key)) + 1;
    const pushChecked = (bookId, patch) => {
      if (!patch || !Object.keys(patch).length) return;
      const chunk = makeDeltaChunk(activeBookId, bookId, patch);
      const bytes = jsonByteLength(chunk);
      if (bytes > maxBytes) {
        throw new Error(`单个同步记录仍超过 ${Math.round(maxBytes / 1000)} KB，已停止上传以保护本机记录。`);
      }
      chunks.push({ chunk, bytes });
    };

    Object.entries(delta.books).forEach(([bookId, sourceBook]) => {
      const book = sourceBook && typeof sourceBook === "object" ? sourceBook : {};
      const base = {};
      if (book.scalars && Object.keys(book.scalars).length) {
        base.scalars = cloneJson(book.scalars);
      }
      if (book.replacements && Object.keys(book.replacements).length) {
        base.replacements = cloneJson(book.replacements);
      }
      const scalarNames = new Set([
        ...Object.keys(book.scalars ?? {}),
        ...Object.keys(book.replacements ?? {}),
      ]);
      const baseSync = {};
      if (book.sync?.counters && Object.keys(book.sync.counters).length) {
        baseSync.counters = cloneJson(book.sync.counters);
      }
      Object.entries(book.sync?.records ?? {}).forEach(([name, records]) => {
        if (!scalarNames.has(name) || !records || typeof records !== "object") return;
        baseSync.records ??= {};
        baseSync.records[name] = cloneJson(records);
      });
      if (Object.keys(baseSync).length) base.sync = baseSync;
      pushChecked(bookId, base);

      const syncRecords = book.sync?.records ?? {};
      Object.entries(book.maps ?? {}).forEach(([domain, mapPatch]) => {
        if (!mapPatch || typeof mapPatch !== "object") return;
        const upserts = mapPatch.upsert && typeof mapPatch.upsert === "object"
          ? mapPatch.upsert
          : {};
        const deletes = Array.isArray(mapPatch.delete) ? mapPatch.delete : [];
        const records = syncRecords[domain] && typeof syncRecords[domain] === "object"
          ? syncRecords[domain]
          : {};
        let upsert = {};
        let upsertCount = 0;
        let deleted = [];
        let recordEntries = {};
        let recordEntryCount = 0;
        const emptyDomainPatch = {
          maps: { [domain]: { upsert: {}, delete: [] } },
          sync: { records: { [domain]: {} } },
        };
        let estimatedBytes = jsonByteLength(
          makeDeltaChunk(activeBookId, bookId, emptyDomainPatch),
        );
        const flush = () => {
          if (!upsertCount && !deleted.length && !recordEntryCount) return;
          const patch = { maps: { [domain]: { upsert, delete: deleted } } };
          if (recordEntryCount) {
            patch.sync = { records: { [domain]: recordEntries } };
          }
          pushChecked(bookId, patch);
          upsert = {};
          upsertCount = 0;
          deleted = [];
          recordEntries = {};
          recordEntryCount = 0;
          estimatedBytes = jsonByteLength(
            makeDeltaChunk(activeBookId, bookId, emptyDomainPatch),
          );
        };
        const add = (key, value, isDelete) => {
          const record = records[key];
          const addition = isDelete
            ? arrayItemUpperBound(key)
            : memberUpperBound(key, value);
          const recordAddition = record === undefined
            ? 0
            : memberUpperBound(key, record);
          if (estimatedBytes + addition + recordAddition > maxBytes &&
              (upsertCount || deleted.length || recordEntryCount)) {
            flush();
          }
          if (estimatedBytes + addition + recordAddition > maxBytes) {
            throw new Error(`同步记录 ${domain}/${key} 单项过大，已停止上传。`);
          }
          if (isDelete) deleted.push(key);
          else {
            upsert[key] = value;
            upsertCount += 1;
          }
          if (record !== undefined) {
            recordEntries[key] = cloneJson(record);
            recordEntryCount += 1;
          }
          estimatedBytes += addition + recordAddition;
        };
        Object.entries(upserts).forEach(([key, value]) => add(key, cloneJson(value), false));
        deletes.forEach((key) => add(String(key), undefined, true));
        flush();

        // A record vector can change without a corresponding value mutation.
        const emitted = new Set([
          ...Object.keys(upserts),
          ...deletes.map(String),
        ]);
        let syncOnly = {};
        let syncOnlyCount = 0;
        const emptySyncOnlyPatch = { sync: { records: { [domain]: {} } } };
        let syncOnlyEstimatedBytes = jsonByteLength(
          makeDeltaChunk(activeBookId, bookId, emptySyncOnlyPatch),
        );
        Object.entries(records).forEach(([key, record]) => {
          if (emitted.has(key)) return;
          const addition = memberUpperBound(key, record);
          if (syncOnlyEstimatedBytes + addition > maxBytes && syncOnlyCount) {
            pushChecked(bookId, { sync: { records: { [domain]: syncOnly } } });
            syncOnly = {};
            syncOnlyCount = 0;
            syncOnlyEstimatedBytes = jsonByteLength(
              makeDeltaChunk(activeBookId, bookId, emptySyncOnlyPatch),
            );
          }
          if (syncOnlyEstimatedBytes + addition > maxBytes) {
            throw new Error(`同步记录 ${domain}/${key} 单项过大，已停止上传。`);
          }
          syncOnly[key] = cloneJson(record);
          syncOnlyCount += 1;
          syncOnlyEstimatedBytes += addition;
        });
        if (syncOnlyCount) {
          pushChecked(bookId, { sync: { records: { [domain]: syncOnly } } });
        }
      });

      Object.entries(syncRecords).forEach(([domain, records]) => {
        if (scalarNames.has(domain) || Object.hasOwn(book.maps ?? {}, domain)) return;
        if (!records || typeof records !== "object") return;
        let group = {};
        let groupCount = 0;
        const emptySyncPatch = { sync: { records: { [domain]: {} } } };
        let estimatedBytes = jsonByteLength(
          makeDeltaChunk(activeBookId, bookId, emptySyncPatch),
        );
        Object.entries(records).forEach(([key, record]) => {
          const addition = memberUpperBound(key, record);
          if (estimatedBytes + addition > maxBytes && groupCount) {
            pushChecked(bookId, { sync: { records: { [domain]: group } } });
            group = {};
            groupCount = 0;
            estimatedBytes = jsonByteLength(
              makeDeltaChunk(activeBookId, bookId, emptySyncPatch),
            );
          }
          if (estimatedBytes + addition > maxBytes) {
            throw new Error(`同步记录 ${domain}/${key} 单项过大，已停止上传。`);
          }
          group[key] = cloneJson(record);
          groupCount += 1;
          estimatedBytes += addition;
        });
        if (groupCount) {
          pushChecked(bookId, { sync: { records: { [domain]: group } } });
        }
      });
    });
    return chunks;
  }

  function clearCloudLoadCache() {
    cloudLoadCache = null;
    cloudBaselineState = null;
    invalidateDataComparison();
  }

  function invalidateDataComparison() {
    lastDataComparison = null;
    dataComparison.hidden = true;
  }

  function rememberCloudBaseline(result) {
    cloudBaselineState = result?.found && result?.state
      ? result.state
      : null;
  }

  function syncMetaKey(userId) {
    return `${SYNC_META_PREFIX}${userId}`;
  }

  function migrationKey(userId) {
    return `${GUEST_MIGRATION_PREFIX}${userId}`;
  }

  function readJson(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  function createUploadId() {
    if (typeof crypto?.randomUUID === "function") return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (token) => {
      const value = Math.floor(Math.random() * 16);
      const nibble = token === "x" ? value : (value & 0x3) | 0x8;
      return nibble.toString(16);
    });
  }

  function loadSyncMeta(userId) {
    return {
      revision: null,
      dirty: false,
      lastSyncedAt: null,
      ...readJson(syncMetaKey(userId), {}),
      ...(volatileSyncMeta.get(userId) ?? {}),
    };
  }

  function saveSyncMeta(userId, next) {
    const merged = {
      ...loadSyncMeta(userId),
      ...next,
    };
    try {
      localStorage.setItem(syncMetaKey(userId), JSON.stringify(merged));
      volatileSyncMeta.delete(userId);
    } catch (error) {
      volatileSyncMeta.set(userId, merged);
      window.dispatchEvent(new CustomEvent("sensevocab:storage-error", {
        detail: {
          error,
          storageKey: syncMetaKey(userId),
          quotaExceeded: /quota|storage.*full|exceeded/i.test(
            `${error?.name ?? ""} ${error?.message ?? ""}`,
          ),
        },
      }));
    }
  }

  function rememberGuestDecision(userId) {
    const guestState = app.getGuestState();
    const signature = app.recoveryStateSignature(guestState);
    try {
      localStorage.setItem(migrationKey(userId), signature);
      volatileGuestDecisions.delete(userId);
    } catch {
      volatileGuestDecisions.set(userId, signature);
      // The in-memory decision remains valid for this login session.
    }
  }

  function hasUnconsideredGuestState(userId, guestState, baselineState) {
    if (!app.hasLearningData(guestState)) return false;
    const remembered = volatileGuestDecisions.get(userId) ??
      localStorage.getItem(migrationKey(userId));
    return remembered !== app.recoveryStateSignature(guestState) &&
      app.hasIndependentChanges(guestState, baselineState);
  }

  function isGuestConflictSource(source) {
    return source === "guest" ||
      source === "guest-recovery" ||
      source === "guest-offline";
  }

  function hasBlockingConflict() {
    return Boolean(pendingConflict && !isGuestConflictSource(
      pendingConflict.localSource,
    ));
  }

  function hasRecoverableGuestState() {
    if (!currentUser || pendingConsentSession) return false;
    const guestState = app.getGuestState();
    return app.hasLearningData(guestState) &&
      app.hasIndependentChanges(guestState, app.getState());
  }

  function setMessage(message = "", type = "") {
    accountMessage.textContent = message;
    accountMessage.classList.toggle("is-error", type === "error");
  }

  function setDataMessage(message = "", type = "") {
    dataMessage.textContent = message;
    dataMessage.classList.toggle("is-error", type === "error");
  }

  function setOperationProgress(value, label, state = "active") {
    const numericValue = Number(value);
    const determinate = value !== null && value !== undefined &&
      Number.isFinite(numericValue);
    syncProgressLabel.textContent = label;
    syncProgress.dataset.state = state;
    syncProgressBar.classList.remove("is-indeterminate");
    syncProgressBar.dataset.mode = determinate ? "determinate" : "unknown";

    if (determinate) {
      const normalized = Math.max(
        0,
        Math.min(100, Math.round(numericValue * 100) / 100),
      );
      const formatted = normalized.toFixed(2);
      syncProgressText.textContent = `${formatted}%`;
      syncProgressBar.setAttribute("aria-valuenow", formatted);
      syncProgressBar.setAttribute("aria-valuetext", `${label} ${formatted}%`);
      syncProgressBar.querySelector("span").style.width = `${normalized}%`;
      return;
    }

    syncProgressBar.removeAttribute("aria-valuenow");
    syncProgressBar.setAttribute("aria-valuetext", `${label}，总量未知`);
    if (state !== "active") {
      syncProgressText.textContent = state === "error" ? "未完成" : "已完成";
      syncProgressBar.querySelector("span").style.width = "0%";
      return;
    }
    // A chunked response has no truthful denominator. Keep the bar static and
    // expose the limitation instead of showing a fake animated percentage.
    syncProgressText.textContent = "总量未知";
    syncProgressBar.querySelector("span").style.width = "0%";
  }

  window.addEventListener("sensevocab:cloud-progress", (event) => {
    const detail = event.detail ?? {};
    const operation = activeCloudOperation;
    if (!operation || detail.operation !== operation.kind) return;
    const received = Number(detail.received);
    const total = Number(detail.total);
    if (Number.isFinite(total) && total > 0 && Number.isFinite(received)) {
      const percent = Math.min(100, Math.max(0, received / total * 100));
      setOperationProgress(percent, `${operation.label} ${percent.toFixed(2)}%`);
      return;
    }
    if (Number.isFinite(received) && received > 0) {
      setOperationProgress(
        null,
        `${operation.label}，已接收 ${(received / 1024 / 1024).toFixed(2)} MB`,
      );
    }
  });

  function announceBootProgress(value, label) {
    window.dispatchEvent(new CustomEvent("sensevocab:boot-progress", {
      detail: { value, label },
    }));
  }

  function requestDataPage() {
    window.dispatchEvent(new CustomEvent("sensevocab:open-data", {
      detail: { immediate: true, reason: "account-recovery" },
    }));
  }

  function focusDataOperationSurface() {
    hideFloatingDialog(accountDialog, { force: true });
    requestDataPage();
  }

  function updateJournalStatus() {
    const label = document.querySelector("#journalStatus");
    const status = app.getLearningJournalStorageStatus?.();
    if (!label) return;
    label.hidden = !status?.activeBackup;
    label.textContent = label.hidden ? "" : status.activeBackupFailed
      ? "本机保存失败，请勿关闭页面，立即导出学习数据。"
      : status.activeBackupDurable
        ? "最新进度已存入本机备用日志。"
        : "正在保存备用日志，请暂勿关闭页面。";
  }

  window.addEventListener("sensevocab:journal-status", updateJournalStatus);

  function updateDataScopeStatus() {
    updateJournalStatus();
    const hasGuestRecovery = hasRecoverableGuestState();
    dataAccountState.textContent = accountResolutionPending
      ? "核对中"
      : sessionResolutionUncertain
        ? "待重试"
      : currentUser
        ? "已登录"
        : "游客";
    dataAccountState.classList.toggle("is-online", Boolean(currentUser));
    dataScopeStatus.textContent = accountResolutionPending
      ? "正在重新确认浏览器中保存的账户会话"
      : sessionResolutionUncertain
        ? "账户服务暂不可用；当前游客记录会原样保留，恢复网络后自动重试"
      : currentUser
        ? hasGuestRecovery
          ? "账户记录已启用，并发现一份独立的本机游客记录"
          : "当前使用本机账户记录，并可与云端双向同步"
        : "当前使用游客记录；登录后才能读取和对比云端记录";
    recoverGuestDataButton.disabled = !currentUser || !hasGuestRecovery;
  }

  function setNotificationsMessage(message = "", type = "") {
    notificationsMessage.textContent = message;
    notificationsMessage.classList.toggle("is-error", type === "error");
  }

  function formatAccountDate(value) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);
  }

  function formatStudyDate(value) {
    const match = String(value ?? "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return "—";
    return `${Number(match[2])}月${Number(match[3])}日`;
  }

  function stateActiveBook(candidate) {
    const activeBookId = candidate?.activeBookId || "kaoyan";
    const bookStates = candidate?.bookStates;
    if (
      bookStates &&
      typeof bookStates === "object" &&
      !Array.isArray(bookStates) &&
      Object.prototype.hasOwnProperty.call(bookStates, activeBookId)
    ) {
      return bookStates[activeBookId] ?? {};
    }
    return candidate ?? {};
  }

  function stateBookEntries(candidate) {
    const activeBookId = candidate?.activeBookId || "kaoyan";
    const bookStates = candidate?.bookStates;
    if (!bookStates || typeof bookStates !== "object" || Array.isArray(bookStates)) {
      return [[activeBookId, stateActiveBook(candidate)]];
    }

    const entries = Object.entries(bookStates);
    if (Object.prototype.hasOwnProperty.call(bookStates, activeBookId)) {
      return entries;
    }

    // Compact cloud transport keeps the active book at the top level and only
    // stores inactive books under bookStates.
    return [[activeBookId, stateActiveBook(candidate)], ...entries];
  }

  function bookLabel(bookId) {
    return {
      kaoyan: "考研词汇",
      ielts: "雅思词汇",
    }[bookId] ?? bookId;
  }

  function stateSummary(candidate, updatedAt = null) {
    const learnedWords = new Set();
    const studyDates = new Set();
    const plans = [];
    let masteredSenses = 0;
    let pendingSenses = 0;

    stateBookEntries(candidate).forEach(([bookId, bookState]) => {
      const introducedWords = Array.isArray(bookState?.introducedWords)
        ? bookState.introducedWords
        : [];
      introducedWords.forEach((wordId) => learnedWords.add(`${bookId}:${wordId}`));

      Object.values(bookState?.progress ?? {}).forEach((progress) => {
        if (progress?.status === "mastered") {
          masteredSenses += 1;
        } else if (progress?.status && progress.status !== "new") {
          pendingSenses += 1;
        }
      });

      Object.entries(bookState?.activityLog ?? {})
        .filter(([date, activity]) => {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
          return (Array.isArray(activity?.newWords) && activity.newWords.length > 0) ||
            (Array.isArray(activity?.reviewWords) && activity.reviewWords.length > 0) ||
            (Array.isArray(activity?.learningDays) && activity.learningDays.length > 0) ||
            Number(activity?.newCount) > 0 ||
            Number(activity?.reviewCount) > 0 ||
            activity?.baseCompleted === true ||
            activity?.overtime === true;
        })
        .forEach(([date]) => studyDates.add(date));
      (Array.isArray(bookState?.studyWindows) ? bookState.studyWindows : [])
        .forEach((studyWindow) => {
          if (/^\d{4}-\d{2}-\d{2}$/.test(studyWindow?.activityDate ?? "")) {
            studyDates.add(studyWindow.activityDate);
          }
        });

      const dailyTarget = Number(bookState?.plan?.dailyTarget);
      if (Number.isFinite(dailyTarget) && dailyTarget > 0) {
        plans.push(`${bookLabel(bookId)}：每天 ${dailyTarget} 词`);
      }
    });

    const latestStudyDate = [...studyDates].sort().at(-1) ?? null;
    return {
      learnedWords,
      learnedWordCount: learnedWords.size,
      masteredSenses,
      pendingSenses,
      studyDayCount: studyDates.size,
      latestStudyDate,
      fallbackUpdatedAt: updatedAt,
      planCopy: plans.length ? plans.join("；") : "尚未选择计划",
    };
  }

  function renderStateSummary(container, summary) {
    const stats = [
      [summary.learnedWordCount, "已学单词"],
      [summary.masteredSenses, "掌握义项"],
      [summary.pendingSenses, "待巩固义项"],
      [summary.studyDayCount, "学习天数"],
    ];
    container.replaceChildren(...stats.map(([value, label]) => {
      const item = document.createElement("div");
      item.className = "sync-record-stat";
      const number = document.createElement("strong");
      number.textContent = String(value);
      const copy = document.createElement("span");
      copy.textContent = label;
      item.append(number, copy);
      return item;
    }));
  }

  function countStatusDifferences(leftState, rightState) {
    const statusByKey = (candidate) => {
      const result = new Map();
      stateBookEntries(candidate).forEach(([bookId, bookState]) => {
        Object.entries(bookState?.progress ?? {}).forEach(([senseKey, progress]) => {
          result.set(`${bookId}:${senseKey}`, progress?.status ?? "new");
        });
      });
      return result;
    };
    const left = statusByKey(leftState);
    const right = statusByKey(rightState);
    const keys = new Set([...left.keys(), ...right.keys()]);
    return [...keys].filter((key) => left.get(key) !== right.get(key)).length;
  }

  function renderConflictComparison() {
    if (!pendingConflict) return;
    const guestConflict = isGuestConflictSource(pendingConflict.localSource);
    const cloudSummary = stateSummary(
      pendingConflict.remote?.state,
      pendingConflict.remote?.updatedAt,
    );
    const localSummary = stateSummary(pendingConflict.localState);
    localRecordHeading.textContent = guestConflict
      ? "本机历史游客记录"
      : "本机账户记录";
    exportConflictLocalButton.textContent = guestConflict
      ? "先导出历史游客记录"
      : "先导出本机账户记录";
    useCloudStateButton.textContent = guestConflict
      ? "忽略游客记录，保留账号记录"
      : "只使用云端记录";
    useLocalStateButton.hidden = guestConflict;
    renderStateSummary(cloudRecordSummary, cloudSummary);
    renderStateSummary(localRecordSummary, localSummary);
    cloudRecordPlan.textContent = cloudSummary.planCopy;
    localRecordPlan.textContent = localSummary.planCopy;
    cloudRecordLatest.textContent = cloudSummary.latestStudyDate
      ? `最近学习 ${formatStudyDate(cloudSummary.latestStudyDate)}`
      : cloudSummary.fallbackUpdatedAt
        ? `云端更新 ${formatAccountDate(cloudSummary.fallbackUpdatedAt)}`
        : "暂无学习日期";
    localRecordLatest.textContent = localSummary.latestStudyDate
      ? `最近学习 ${formatStudyDate(localSummary.latestStudyDate)}`
      : "暂无学习日期";

    const localOnly = [...localSummary.learnedWords]
      .filter((key) => !cloudSummary.learnedWords.has(key)).length;
    const cloudOnly = [...cloudSummary.learnedWords]
      .filter((key) => !localSummary.learnedWords.has(key)).length;
    const statusDifferences = countStatusDifferences(
      pendingConflict.localState,
      pendingConflict.remote?.state,
    );
    if (localOnly || cloudOnly) {
      accountConflictDifference.textContent =
        `${guestConflict ? "历史游客记录" : "本机账户记录"}独有 ${localOnly} 个已学单词，` +
        `账号记录独有 ${cloudOnly} 个；建议合并经时间证据确认的新进度。`;
    } else if (statusDifferences) {
      accountConflictDifference.textContent =
        `两边已学单词范围相同，但有 ${statusDifferences} 个义项状态不同；` +
        "建议合并后按较谨慎状态继续学习。";
    } else {
      accountConflictDifference.textContent =
        "两边的核心学习进度基本一致；合并不会遗漏记录，也无需判断哪份更新。";
    }
  }

  function renderDataStateCard(summary, latest, stats, plan) {
    renderStateSummary(stats, summary);
    plan.textContent = summary.planCopy;
    latest.textContent = summary.latestStudyDate
      ? `最近学习 ${formatStudyDate(summary.latestStudyDate)}`
      : summary.fallbackUpdatedAt
        ? `更新于 ${formatAccountDate(summary.fallbackUpdatedAt)}`
        : "暂无学习日期";
  }

  function renderDataComparisonSnapshot({ remote, localState, guestState }) {
    const normalized = normalizedRemote(remote);
    const remoteState = normalized.state ?? {};
    const cloudSummary = stateSummary(remoteState, normalized.updatedAt);
    const localSummary = stateSummary(localState);
    renderDataStateCard(
      cloudSummary,
      dataCloudRecordLatest,
      dataCloudRecordSummary,
      dataCloudRecordPlan,
    );
    renderDataStateCard(
      localSummary,
      dataLocalRecordLatest,
      dataLocalRecordSummary,
      dataLocalRecordPlan,
    );

    const localDiffers = cloudStateSignature(localState) !== cloudStateSignature(remoteState);
    const guestDiffers = app.hasLearningData(guestState) &&
      app.hasIndependentChanges(guestState, app.mergeStates(localState, remoteState));
    const statusDifferences = countStatusDifferences(localState, remoteState);
    const localOnly = [...localSummary.learnedWords]
      .filter((key) => !cloudSummary.learnedWords.has(key)).length;
    const cloudOnly = [...cloudSummary.learnedWords]
      .filter((key) => !localSummary.learnedWords.has(key)).length;

    if (!normalized.found && !app.hasLearningData(remoteState)) {
      dataComparisonStatus.textContent = app.hasLearningData(localState)
        ? "云端暂时没有学习记录；本机记录尚未上传。"
        : "本机与云端都没有学习记录。";
    } else if (!localDiffers) {
      dataComparisonStatus.textContent = "本机账户记录与云端记录一致。";
    } else if (localOnly || cloudOnly) {
      dataComparisonStatus.textContent =
        `本机独有 ${localOnly} 个已学单词，云端独有 ${cloudOnly} 个。`;
    } else if (statusDifferences) {
      dataComparisonStatus.textContent =
        `已学范围相同，但有 ${statusDifferences} 个义项状态不同。`;
    } else {
      dataComparisonStatus.textContent = "两端存在计划、活动或学习窗口差异。";
    }
    dataGuestStatus.textContent = guestDiffers
      ? "另检测到一份包含独立进度的本机游客记录，处理差异时会单独保留并参与安全合并。"
      : app.hasLearningData(guestState)
        ? "本机游客副本没有当前账户缺少的新进度。"
        : "本机没有历史游客学习记录。";
    resolveDataDifferenceButton.hidden = !localDiffers && !guestDiffers;
    dataComparison.hidden = false;
    lastDataComparison = {
      userId: currentUser?.id,
      storageKey: app.getActiveStorageKey(),
      remote: normalized,
      localState,
      guestState,
      localDiffers,
      guestDiffers,
    };
  }

  function setConflictBusy(busy) {
    conflictBusy = busy;
    [
      mergeStateButton,
      exportConflictLocalButton,
      useCloudStateButton,
      useLocalStateButton,
    ].forEach((button) => {
      button.disabled = busy;
    });
    [syncNowButton, compareDataButton, repairDataButton, importDataButton,
      recoverGuestDataButton, resolveDataDifferenceButton].forEach(button => {
      if (busy) {
        if (!dataButtonDisabledStates.has(button)) dataButtonDisabledStates.set(button, button.disabled);
        button.disabled = true;
      } else if (dataButtonDisabledStates.has(button)) {
        button.disabled = dataButtonDisabledStates.get(button);
        dataButtonDisabledStates.delete(button);
      }
    });
  }

  function formatNotificationTime(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Hong_Kong",
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date);
  }

  function announceMembership(profile = null, options = {}) {
    const loggedIn = Boolean(currentUser);
    const pending = Boolean(options.pending);
    const active = !loggedIn || pending || profile?.memberActive !== false;
    document.documentElement.dataset.membershipActive = String(active);
    window.dispatchEvent(new CustomEvent("sensevocab:membership", {
      detail: {
        loggedIn,
        pending,
        active,
        expiresAt: profile?.membershipExpiresAt ?? null,
        remainingDays: Number(profile?.remainingDays) || 0,
      },
    }));
  }

  function applyAccountProfile(profile = null) {
    accountProfile = profile && typeof profile === "object" ? profile : null;
    accountProfileUserId = accountProfile ? currentUser?.id ?? null : null;
    if (!accountProfile) profileRefreshRequest = null;
    accountMembershipExpiry.textContent = accountProfile
      ? formatAccountDate(accountProfile.membershipExpiresAt)
      : currentUser
        ? "暂时无法读取"
        : "—";
    accountInviteCode.textContent = !currentUser
      ? "—"
      : accountProfile?.inviteCode
        ? accountProfile.inviteCode
        : accountProfile?.inviteUsedAt
          ? "已使用"
          : "暂时无法读取";
    accountMembershipExpiry.classList.toggle(
      "is-expired",
      Boolean(currentUser && accountProfile?.memberActive === false),
    );
    announceMembership(accountProfile);
  }

  async function refreshAccountProfile(options = {}) {
    if (!currentUser || typeof cloud?.loadAccountProfile !== "function") {
      applyAccountProfile(null);
      return null;
    }
    const userId = currentUser.id;
    if (profileRefreshRequest?.userId === userId) return profileRefreshRequest.promise;
    if (accountProfile && accountProfileUserId !== userId) applyAccountProfile(null);
    const request = { userId, promise: null };
    profileRefreshRequest = request;
    request.promise = (async () => {
      // Refresh an already confirmed profile without changing study access or
      // replacing the active card while the network request is outstanding.
      announceMembership(accountProfile, { pending: !accountProfile });
      try {
        const profile = await cloud.loadAccountProfile();
        if (currentUser?.id !== userId || profileRefreshRequest !== request) return null;
        applyAccountProfile(profile);
        return profile;
      } catch (error) {
        if (currentUser?.id !== userId || profileRefreshRequest !== request) return null;
        if (!options.silent) {
          setMessage(error?.message ?? "会员信息读取失败。", "error");
        }
        if (accountProfile) announceMembership(accountProfile);
        else applyAccountProfile(null);
        return null;
      } finally {
        if (profileRefreshRequest === request) profileRefreshRequest = null;
      }
    })();
    return request.promise;
  }

  function showRegistrationWelcome(receipt) {
    const registrationNumber = Number(receipt?.registrationNumber);
    registrationWelcomeMessage.textContent = Number.isFinite(registrationNumber)
      ? `恭喜你成为第 ${registrationNumber} 位注册用户`
      : "恭喜你注册成功";
    showFloatingDialog(registrationWelcomeDialog);
  }

  function updateNotificationBadge(snapshot = notificationSnapshot) {
    const unreadCount = Math.max(0, Number(snapshot?.unreadCount) || 0);
    notificationBadge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
    notificationBadge.hidden = unreadCount === 0;
    notificationsButton.classList.toggle("has-unread", unreadCount > 0);
    globalSettingsNavButton.classList.toggle("has-unread", unreadCount > 0);
    globalSettingsNavButton.setAttribute(
      "aria-label",
      unreadCount > 0 ? `设置，${unreadCount} 条未读消息` : "设置",
    );
  }

  function renderNotifications(snapshot = notificationSnapshot) {
    notificationSnapshot = {
      authenticated: Boolean(snapshot?.authenticated),
      unreadCount: Math.max(0, Number(snapshot?.unreadCount) || 0),
      items: Array.isArray(snapshot?.items) ? snapshot.items : [],
    };
    updateNotificationBadge(notificationSnapshot);
    notificationsAccountState.textContent = currentUser ? "账户消息" : "公告";
    notificationsAccountState.classList.toggle("is-online", Boolean(currentUser));
    notificationsIntro.textContent = currentUser
      ? "这里会显示公告、反馈答复与会员消息。"
      : "公告会在这里发布。登录后还可以查看反馈答复与账户消息。";
    notificationsList.replaceChildren();

    if (!notificationSnapshot.items.length) {
      const empty = document.createElement("p");
      empty.className = "notifications-empty";
      empty.textContent = "暂时没有消息";
      notificationsList.append(empty);
      return;
    }

    notificationSnapshot.items.forEach((notification, index) => {
      const item = document.createElement("article");
      item.className = "notification-item";
      item.classList.toggle("is-unread", !notification.readAt && Boolean(currentUser));
      item.classList.toggle(
        "is-pinned",
        notification.kind === "announcement" && Boolean(notification.isPinned),
      );

      const heading = document.createElement("div");
      heading.className = "notification-item-heading";
      const title = document.createElement("strong");
      title.textContent = notification.title || "消息";
      const headingMeta = document.createElement("div");
      headingMeta.className = "notification-item-heading-meta";
      const time = document.createElement("span");
      time.textContent = formatNotificationTime(notification.createdAt);
      headingMeta.append(time);

      const isAnnouncement = notification.kind === "announcement";
      const content = document.createElement("div");
      content.className = "notification-item-content";
      content.id = `notification-content-${index}-${notification.id || "item"}`;
      content.hidden = isAnnouncement;
      if (isAnnouncement) {
        const expandButton = document.createElement("button");
        expandButton.className = "notification-expand-button";
        expandButton.type = "button";
        expandButton.textContent = "展开";
        expandButton.setAttribute("aria-expanded", "false");
        expandButton.setAttribute("aria-controls", content.id);
        expandButton.addEventListener("click", () => {
          const shouldExpand = content.hidden;
          content.hidden = !shouldExpand;
          expandButton.textContent = shouldExpand ? "收起" : "展开";
          expandButton.setAttribute("aria-expanded", String(shouldExpand));
        });
        headingMeta.append(expandButton);
      }
      heading.append(title, headingMeta);

      const body = document.createElement("p");
      body.textContent = notification.body || "";
      content.append(body);
      const aiGenerated = ["ai-assisted", "ai-generated"].includes(
        notification.contentProvenance?.textOrigin,
      ) ||
        notification.rightsMetadata?.some((entry) =>
          entry?.rightsBasis === "ai-generated");
      if (aiGenerated) {
        const aiLabel = document.createElement("p");
        aiLabel.className = "notification-ai-label";
        aiLabel.textContent = "此公告包含 AI 生成或合成内容，已由人工复核。";
        content.append(aiLabel);
      }
      if (notification.images?.length) {
        const images = document.createElement("div");
        images.className = "notification-images";
        notification.images.forEach((entry, index) => {
          if (!entry?.url) return;
          const link = document.createElement("a");
          link.href = entry.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          const image = document.createElement("img");
          image.src = entry.url;
          image.alt = `${notification.title || "公告"} 图片 ${index + 1}`;
          image.loading = "lazy";
          image.decoding = "async";
          link.append(image);
          images.append(link);
        });
        if (images.childElementCount) content.append(images);
      }
      item.append(heading, content);
      notificationsList.append(item);
    });
  }

  async function refreshNotifications(options = {}) {
    if (!cloud || typeof cloud.loadNotifications !== "function") {
      renderNotifications({ authenticated: false, unreadCount: 0, items: [] });
      return notificationSnapshot;
    }
    if (notificationsBusy) return notificationSnapshot;
    notificationsBusy = true;
    if (!options.silent) setNotificationsMessage("正在读取消息……");
    try {
      const snapshot = await cloud.loadNotifications(100);
      renderNotifications(snapshot);
      setNotificationsMessage();
      return notificationSnapshot;
    } catch (error) {
      if (!options.silent) {
        setNotificationsMessage(error?.message ?? "消息读取失败。", "error");
      }
      return notificationSnapshot;
    } finally {
      notificationsBusy = false;
    }
  }

  async function markVisibleNotificationsRead() {
    if (!currentUser || typeof cloud?.markNotificationRead !== "function") return;
    const unread = notificationSnapshot.items.filter((item) => !item.readAt);
    if (!unread.length) return;
    const readAt = new Date().toISOString();
    notificationSnapshot.items = notificationSnapshot.items.map((item) => {
      return unread.some((candidate) => candidate.id === item.id)
        ? { ...item, readAt }
        : item;
    });
    notificationSnapshot.unreadCount = 0;
    renderNotifications(notificationSnapshot);
    await Promise.allSettled(
      unread.map((item) => cloud.markNotificationRead(item.kind, item.id)),
    );
  }

  async function openNotificationsDialog(event) {
    showFloatingDialog(notificationsDialog, event?.currentTarget);
    await refreshNotifications();
    await markVisibleNotificationsRead();
  }

  function closeNotificationsDialog() {
    hideFloatingDialog(notificationsDialog, { force: true });
    setNotificationsMessage();
  }

  function setSyncStatus(message, type = "") {
    accountSyncStatus.textContent = message;
    accountSyncStatus.classList.toggle("is-error", type === "error");
    accountSyncStatus.classList.toggle("is-pending", type === "pending");
    dataPanel.dataset.syncState = type || "synced";
    if (message) setDataMessage(message, type);
    updateHomeStatus(type);
  }

  function updateHomeStatus(syncType = "") {
    const syncLabel = syncType === "error"
      ? "，同步失败"
      : syncType === "pending"
        ? "，待同步"
        : "";
    const stateLabel = currentUser ? "已登录" : "游客";
    accountButton.setAttribute("aria-label", `账户，${stateLabel}${syncLabel}`);
    accountButton.title = `${stateLabel}${syncLabel}`;
    accountButton.classList.toggle("has-account", Boolean(currentUser));
    accountButton.classList.toggle("has-sync-warning", Boolean(syncType));
    globalSettingsNavButton.classList.toggle("has-sync-warning", Boolean(syncType));
    updateDataScopeStatus();
  }

  function announceAccountScope(user = null) {
    if (user?.id) {
      document.documentElement.dataset.accountUserId = user.id;
    } else {
      delete document.documentElement.dataset.accountUserId;
    }
    window.dispatchEvent(new CustomEvent("sensevocab:account-scope", {
      detail: { userId: user?.id ?? null },
    }));
  }

  function announceAccountReady() {
    announceBootProgress(100, "学习空间已就绪");
    const appShell = document.querySelector("#appShell");
    appShell?.removeAttribute("hidden");
    appShell?.removeAttribute("inert");
    appShell?.removeAttribute("aria-hidden");
    document.querySelector("#bootScreen")?.setAttribute("hidden", "");
    document.body.removeAttribute("aria-busy");
    document.documentElement.dataset.accountReady = "true";
    document.querySelector("#homePanel")?.setAttribute("aria-busy", "false");
    window.dispatchEvent(new CustomEvent("sensevocab:account-ready"));
  }

  function renderAuthForm() {
    const registering = mode === "register";
    const recovering = mode === "recover";
    const verifying = authStep === "otp";
    const loginSelected = mode === "login";

    accountLoginTab.classList.toggle("is-active", loginSelected);
    accountLoginTab.setAttribute("aria-selected", String(loginSelected));
    accountRegisterTab.classList.toggle("is-active", registering);
    accountRegisterTab.setAttribute("aria-selected", String(registering));

    accountEmail.readOnly = verifying;
    accountEmail.autocomplete = "email";
    accountPasswordField.hidden = recovering ? !verifying : verifying;
    accountPassword.required = !accountPasswordField.hidden;
    accountPassword.autocomplete = recovering
      ? "new-password"
      : registering
        ? "new-password"
        : "current-password";
    accountPasswordLabel.textContent = recovering ? "新密码" : "密码";
    accountOtpField.hidden = !verifying;
    accountOtp.required = verifying;
    invitationCodeField.hidden = !(registering && !verifying);
    registrationConsents.hidden = !(registering && !verifying);
    forgotPasswordButton.hidden = !(mode === "login" && !verifying);
    backToLoginButton.hidden = mode === "login" && !verifying;
    resendOtpButton.hidden = !verifying;

    registerTermsConsent.required = false;
    registerCrossBorderConsent.required = false;
    registerAgeConsent.required = false;

    if (mode === "login") {
      accountIntro.textContent =
        "游客数据保存在当前浏览器。登录后可将进度同步到其他浏览器和设备。";
      accountSubmitButton.textContent = "登录";
    } else if (registering && !verifying) {
      accountIntro.textContent = "输入邮箱和密码后，我们会向该邮箱发送一次性验证码。";
      accountSubmitButton.textContent = "发送验证码";
    } else if (registering) {
      accountIntro.textContent = `验证码已发送至 ${pendingAuth?.email ?? accountEmail.value}，验证后即可完成注册。`;
      accountSubmitButton.textContent = "验证并注册";
    } else if (!verifying) {
      accountIntro.textContent = "输入注册邮箱，我们会发送一次性验证码用于重设密码。";
      accountSubmitButton.textContent = "发送验证码";
    } else {
      accountIntro.textContent = `验证码已发送至 ${pendingAuth?.email ?? accountEmail.value}，请输入验证码和新密码。`;
      accountSubmitButton.textContent = "验证并重设密码";
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    authStep = "credentials";
    pendingAuth = null;
    accountEmail.readOnly = false;
    accountOtp.value = "";
    accountPassword.value = "";
    if (mode !== "register") invitationCode.value = "";
    renderAuthForm();
    setMessage();
  }

  function beginOtpStep(nextMode, email) {
    mode = nextMode;
    authStep = "otp";
    pendingAuth = {
      mode: nextMode,
      email,
      requestedAt: Date.now(),
    };
    accountEmail.value = email;
    accountOtp.value = "";
    accountPassword.value = "";
    renderAuthForm();
    accountOtp.focus();
  }

  function updateLegalConsentButton() {
    acceptLegalConsentButton.disabled = consentBusy ||
      !existingTermsConsent.checked ||
      !existingCrossBorderConsent.checked ||
      !existingAgeConsent.checked;
  }

  function resetDeleteConfirmation() {
    deleteAccountConfirmation.value = "";
    confirmDeleteAccountButton.disabled = true;
  }

  function feedbackFormValidation() {
    const message = feedbackMessage.value.trim();
    if (feedbackFiles.length && !feedbackAttachmentRightsConsent.checked) {
      return {
        message: "请确认你有权提交所选图片。",
        field: feedbackAttachmentRightsConsent,
      };
    }
    if (feedbackFiles.length && !feedbackAttachmentAiDisclosure.value) {
      return {
        message: "请选择图片是否含 AI 生成或合成内容。",
        field: feedbackAttachmentAiDisclosure,
      };
    }
    if (!activeFeedbackContext) {
      return message.length >= 3
        ? null
        : { message: "请至少输入 3 个字符的问题描述。", field: feedbackMessage };
    }

    const issue = feedbackIssueSelect.value;
    if (!issue) {
      return { message: "请选择问题类型。", field: feedbackIssueSelect };
    }
    if (issue === MISSING_SENSE_ISSUE && !feedbackMissingSense.value.trim()) {
      return { message: "请填写缺少的义项。", field: feedbackMissingSense };
    }
    if (issue === OTHER_FEEDBACK_ISSUE && message.length < 3) {
      return { message: "请至少输入 3 个字符的问题描述。", field: feedbackMessage };
    }
    if (
      issue !== MISSING_SENSE_ISSUE &&
      issue !== OTHER_FEEDBACK_ISSUE &&
      !feedbackSenseSelect.value
    ) {
      return { message: "请选择问题所在的义项。", field: feedbackSenseSelect };
    }
    return null;
  }

  function updateFeedbackSubmitState() {
    submitFeedbackButton.disabled = feedbackBusy ||
      !currentUser ||
      Boolean(pendingConsentSession) ||
      Boolean(feedbackFormValidation());
    feedbackImageCount.textContent = `${feedbackFiles.length} / 4`;
  }

  function renderFeedbackFiles() {
    feedbackImagePreview.replaceChildren();
    feedbackFiles.forEach((entry, index) => {
      const item = document.createElement("div");
      item.className = "feedback-image-item";

      const image = document.createElement("img");
      image.src = entry.url;
      image.alt = `反馈图片 ${index + 1}`;

      const removeButton = document.createElement("button");
      removeButton.className = "feedback-image-remove";
      removeButton.type = "button";
      removeButton.textContent = "×";
      removeButton.title = "移除图片";
      removeButton.setAttribute("aria-label", `移除反馈图片 ${index + 1}`);
      removeButton.addEventListener("click", () => {
        URL.revokeObjectURL(entry.url);
        feedbackFiles.splice(index, 1);
        renderFeedbackFiles();
      });

      item.append(image, removeButton);
      feedbackImagePreview.append(item);
    });
    feedbackAttachmentCompliance.hidden = feedbackFiles.length === 0;
    if (!feedbackFiles.length) {
      feedbackAttachmentRightsConsent.checked = false;
      feedbackAttachmentAiDisclosure.value = "";
    }
    updateFeedbackSubmitState();
  }

  function clearFeedbackFiles() {
    feedbackFiles.forEach((entry) => URL.revokeObjectURL(entry.url));
    feedbackFiles = [];
    feedbackImageInput.value = "";
    renderFeedbackFiles();
  }

  function resetFeedbackForm() {
    feedbackIssueSelect.value = "";
    feedbackSenseSelect.value = "";
    feedbackMissingSense.value = "";
    feedbackMessage.value = "";
    renderFeedbackIssueFields();
    clearFeedbackFiles();
  }

  function normalizeFeedbackContext(context) {
    if (!context || typeof context !== "object") return null;
    const wordId = String(context.wordId ?? "").trim().slice(0, 160);
    const wordText = String(context.wordText ?? "").trim().slice(0, 160);
    if (context.source !== "study" || !wordId || !wordText) return null;
    const senses = Array.isArray(context.senses)
      ? context.senses.slice(0, 80).map((sense, index) => ({
        id: String(sense?.id ?? "").trim().slice(0, 80),
        index: Number.isInteger(sense?.index) && sense.index > 0
          ? sense.index
          : index + 1,
        pos: String(sense?.pos ?? "").trim().slice(0, 40),
        meaning: String(sense?.meaning ?? "").trim().slice(0, 300),
      })).filter((sense) => sense.id && sense.meaning)
      : [];
    return {
      source: "study",
      bookId: String(context.bookId ?? "").trim().slice(0, 80),
      bookName: String(context.bookName ?? "").trim().slice(0, 160),
      wordId,
      wordText,
      senses,
      cardType: String(context.cardType ?? "").trim().slice(0, 40),
      capturedAt: typeof context.capturedAt === "string"
        ? context.capturedAt.slice(0, 40)
        : new Date().toISOString(),
    };
  }

  function feedbackContextForSubmission() {
    if (!activeFeedbackContext) return null;
    const issueType = feedbackIssueSelect.value || null;
    const senseId = issueType &&
      issueType !== MISSING_SENSE_ISSUE &&
      issueType !== OTHER_FEEDBACK_ISSUE
      ? feedbackSenseSelect.value || null
      : null;
    return {
      source: activeFeedbackContext.source,
      bookId: activeFeedbackContext.bookId,
      bookName: activeFeedbackContext.bookName,
      wordId: activeFeedbackContext.wordId,
      wordText: activeFeedbackContext.wordText,
      issueType,
      senseId,
      cardType: activeFeedbackContext.cardType,
      capturedAt: activeFeedbackContext.capturedAt,
    };
  }

  function renderFeedbackIssueFields() {
    const issue = feedbackIssueSelect.value;
    const missingSense = activeFeedbackContext && issue === MISSING_SENSE_ISSUE;
    const otherIssue = activeFeedbackContext && issue === OTHER_FEEDBACK_ISSUE;
    const senseSpecific = Boolean(
      activeFeedbackContext && issue && !missingSense && !otherIssue,
    );
    feedbackMissingSenseField.hidden = !missingSense;
    feedbackSenseField.hidden = !senseSpecific;
    feedbackMessageLabel.textContent = otherIssue
      ? "问题描述"
      : activeFeedbackContext
        ? "补充说明（可选）"
        : "问题描述";
    feedbackMessage.placeholder = otherIssue
      ? "请描述遇到的其他问题"
      : activeFeedbackContext
        ? "如有需要，可补充更具体的情况"
        : "";
    feedbackMessage.maxLength = activeFeedbackContext ? 3000 : 4000;
    updateFeedbackSubmitState();
  }

  function renderFeedbackContext() {
    feedbackContext.hidden = !activeFeedbackContext;
    feedbackContextWord.textContent = activeFeedbackContext?.wordText ?? "";
    feedbackIntro.textContent = activeFeedbackContext
      ? "请选择问题类型，并可补充说明或附上最多 4 张截图。"
      : "请描述遇到的问题，并可附上最多 4 张截图。";
    feedbackStructuredFields.hidden = !activeFeedbackContext;
    feedbackSenseSelect.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "请选择义项";
    feedbackSenseSelect.append(placeholder);
    (activeFeedbackContext?.senses ?? []).forEach((sense) => {
      const option = document.createElement("option");
      option.value = sense.id;
      option.textContent = [`义项 ${sense.index}`, sense.pos, sense.meaning]
        .filter(Boolean)
        .join(" · ");
      feedbackSenseSelect.append(option);
    });
    renderFeedbackIssueFields();
  }

  function buildFeedbackMessage() {
    const detail = feedbackMessage.value.trim();
    if (!activeFeedbackContext) return detail;

    const issueOption = feedbackIssueSelect.selectedOptions[0];
    const lines = [`问题类型：${issueOption?.textContent?.trim() ?? ""}`];
    if (feedbackIssueSelect.value === MISSING_SENSE_ISSUE) {
      lines.push(`缺少义项：${feedbackMissingSense.value.trim()}`);
      if (detail) lines.push(`补充说明：${detail}`);
      return lines.join("\n");
    }
    if (feedbackIssueSelect.value === OTHER_FEEDBACK_ISSUE) {
      lines.push(`问题描述：${detail}`);
      return lines.join("\n");
    }

    const sense = activeFeedbackContext.senses.find((entry) => {
      return entry.id === feedbackSenseSelect.value;
    });
    const senseLabel = sense
      ? [`义项 ${sense.index}`, sense.pos, sense.meaning].filter(Boolean).join(" · ")
      : feedbackSenseSelect.selectedOptions[0]?.textContent?.trim() ?? "";
    lines.push(`相关义项：${senseLabel}`);
    if (detail) lines.push(`补充说明：${detail}`);
    return lines.join("\n");
  }

  function clearFeedbackRequest() {
    pendingFeedbackRequest = false;
    activeFeedbackContext = null;
    renderFeedbackContext();
  }

  async function decodeFeedbackImage(file) {
    if (typeof createImageBitmap === "function") {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        close: () => bitmap.close(),
      };
    }

    const sourceUrl = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.decoding = "async";
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error("图片无法解码。"));
        image.src = sourceUrl;
      });
      return {
        source: image,
        width: image.naturalWidth,
        height: image.naturalHeight,
        close: () => {},
      };
    } finally {
      URL.revokeObjectURL(sourceUrl);
    }
  }

  async function sanitizeFeedbackImage(file, index) {
    const decoded = await decodeFeedbackImage(file);
    try {
      if (
        !Number.isFinite(decoded.width) ||
        !Number.isFinite(decoded.height) ||
        decoded.width < 1 ||
        decoded.height < 1
      ) {
        throw new Error("图片尺寸无效。");
      }

      const maxDimension = 2560;
      const maxPixels = 6_000_000;
      const dimensionScale = Math.min(
        1,
        maxDimension / Math.max(decoded.width, decoded.height),
      );
      const pixelScale = Math.min(
        1,
        Math.sqrt(maxPixels / (decoded.width * decoded.height)),
      );
      const scale = Math.min(dimensionScale, pixelScale);
      const width = Math.max(1, Math.round(decoded.width * scale));
      const height = Math.max(1, Math.round(decoded.height * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { alpha: false });
      if (!context) throw new Error("当前浏览器无法安全处理图片。");
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(decoded.source, 0, 0, width, height);

      const blob = await new Promise((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", 0.86);
      });
      canvas.width = 1;
      canvas.height = 1;
      if (!blob || blob.size < 1 || blob.size > 5 * 1024 * 1024) {
        throw new Error("图片重新编码失败或编码后仍超过 5 MB。");
      }
      return new File(
        [blob],
        `feedback-${Date.now()}-${index + 1}.jpg`,
        { type: "image/jpeg", lastModified: Date.now() },
      );
    } finally {
      decoded.close();
    }
  }

  async function addFeedbackFiles(fileList) {
    const selected = Array.from(fileList ?? []);
    const allowedTypes = new Set([
      "image/jpeg",
      "image/png",
      "image/webp",
    ]);
    if (feedbackFiles.length + selected.length > 4) {
      setMessage("每次最多添加 4 张图片。", "error");
      feedbackImageInput.value = "";
      return;
    }
    const invalidType = selected.find((file) => !allowedTypes.has(file.type));
    if (invalidType) {
      setMessage("仅支持 JPG、PNG 或 WebP 图片。", "error");
      feedbackImageInput.value = "";
      return;
    }
    const oversized = selected.find((file) => file.size > 5 * 1024 * 1024);
    if (oversized) {
      setMessage("每张图片不能超过 5 MB。", "error");
      feedbackImageInput.value = "";
      return;
    }

    feedbackImageInput.disabled = true;
    setMessage("正在安全处理图片……");
    try {
      const sanitized = [];
      for (const [index, file] of selected.entries()) {
        const safeFile = await sanitizeFeedbackImage(file, index);
        sanitized.push({
          file: safeFile,
          url: URL.createObjectURL(safeFile),
        });
      }
      feedbackFiles.push(...sanitized);
      setMessage();
      renderFeedbackFiles();
    } catch (error) {
      setMessage(error?.message ?? "图片处理失败。", "error");
    } finally {
      feedbackImageInput.value = "";
      feedbackImageInput.disabled = false;
    }
  }

  async function openFeedbackView(context = null) {
    activeFeedbackContext = normalizeFeedbackContext(context);
    pendingFeedbackRequest = true;
    renderFeedbackContext();
    if (currentUser && !pendingConsentSession && !pendingConflict) {
      pendingFeedbackRequest = false;
      accountAuthView.hidden = true;
      accountUserView.hidden = true;
      accountConflictView.hidden = true;
      accountConsentView.hidden = true;
      accountDeleteConfirm.hidden = true;
      accountFeedbackView.hidden = false;
      closeAccountButton.hidden = false;
      resetFeedbackForm();
      setMessage();
      showFloatingDialog(accountDialog);
      window.requestAnimationFrame(() => feedbackMessage.focus());
      return;
    }

    showPrimaryAccountView();
    showFloatingDialog(accountDialog);
    if (!currentUser && cloud) {
      setMessage("正在确认浏览器中保存的账户会话……");
      await resolvePersistedSession({ reason: "feedback", silent: true, force: true });
      showPrimaryAccountView();
    }
    if (!currentUser) {
      showPrimaryAccountView();
      setMessage("登录账户后才能提交问题反馈。", "error");
      accountEmail.focus();
      return;
    }
    if (pendingConsentSession) {
      showPrimaryAccountView();
      setMessage("请先确认账户数据处理方式，再提交问题反馈。", "error");
      return;
    }
    if (pendingConflict) {
      showPrimaryAccountView();
      setMessage("请先选择要保留的学习记录，再提交反馈。", "error");
      return;
    }
    pendingFeedbackRequest = false;
    accountAuthView.hidden = true;
    accountUserView.hidden = true;
    accountConflictView.hidden = true;
    accountConsentView.hidden = true;
    accountDeleteConfirm.hidden = true;
    accountFeedbackView.hidden = false;
    closeAccountButton.hidden = false;
    resetFeedbackForm();
    setMessage();
    window.requestAnimationFrame(() => feedbackMessage.focus());
  }

  function resumePendingFeedback() {
    if (
      !pendingFeedbackRequest ||
      !currentUser ||
      pendingConflict ||
      pendingConsentSession
    ) return false;
    openFeedbackView(activeFeedbackContext);
    return true;
  }

  function showPrimaryAccountView() {
    const hasConflict = Boolean(pendingConflict);
    const needsConsent = Boolean(pendingConsentSession);
    accountDialog.classList.toggle("has-conflict", hasConflict);
    accountConflictView.hidden = !hasConflict;
    accountConsentView.hidden = !needsConsent;
    accountAuthView.hidden = hasConflict || needsConsent || Boolean(currentUser);
    accountUserView.hidden = hasConflict || needsConsent || !currentUser;
    accountDeleteConfirm.hidden = true;
    accountFeedbackView.hidden = true;
    closeAccountButton.hidden = false;
    accountDataActions.inert = needsConsent;
    updateDataScopeStatus();
    if (!deleting) resetDeleteConfirmation();
    if (hasConflict) renderConflictComparison();
    if (!hasConflict && conflictBusy) setConflictBusy(false);

    accountStateBadge.textContent = needsConsent
      ? "待确认"
      : currentUser
        ? "已登录"
        : "游客";
    accountStateBadge.classList.toggle("is-online", Boolean(currentUser));
    accountEmailLabel.textContent = currentUser?.email ?? "";
    if (!currentUser) {
      applyAccountProfile(null);
    } else if (!accountProfile) {
      accountMembershipExpiry.textContent = "读取中";
      accountInviteCode.textContent = "读取中";
    }
    accountSubmitButton.disabled = !cloud || authBusy;
    accountLoginTab.disabled = !cloud || authBusy;
    accountRegisterTab.disabled = !cloud || authBusy;
    if (!cloud && !currentUser) {
      setMessage("云端账户尚未配置，游客学习和数据导入导出仍可正常使用。", "error");
    }
    updateHomeStatus(
      hasConflict || loadSyncMeta(currentUser?.id ?? "").dirty ? "pending" : "",
    );
  }

  async function openAccountDialog(event) {
    showPrimaryAccountView();
    showFloatingDialog(accountDialog, event?.currentTarget);
    if (!currentUser && !pendingConsentSession && cloud) {
      setMessage("正在确认浏览器中保存的账户会话……");
      await resolvePersistedSession({ reason: "account", silent: true, force: true });
      showPrimaryAccountView();
      if (!currentUser) accountEmail.focus();
    }
  }

  function closeAccountDialog({ preserveMessage = false } = {}) {
    hideFloatingDialog(accountDialog, { force: true });
    window.requestAnimationFrame(() => {
      clearFeedbackFiles();
      clearFeedbackRequest();
      showPrimaryAccountView();
      if (!preserveMessage) setMessage();
    });
  }

  function activateAccountState(
    user,
    nextState,
    revision,
    dirty = false,
    { showAccount = true } = {},
  ) {
    if (currentUser?.id !== user.id) clearCloudLoadCache();
    currentUser = user;
    pendingConsentSession = null;
    const numericRevision = Number(revision);
    cloudRevision = revision === null || revision === undefined
      ? null
      : Number.isFinite(numericRevision)
        ? numericRevision
        : null;
    pendingConflict = null;
    const persisted = app.activateAccount(user.id, nextState);
    saveSyncMeta(user.id, {
      revision: cloudRevision,
      dirty,
      lastSyncedAt: dirty ? null : new Date().toISOString(),
    });
    setSyncStatus(dirty ? "本机记录等待上传" : "云端记录已同步", dirty ? "pending" : "");
    if (showAccount) showPrimaryAccountView();
    announceAccountScope(user);
    return persisted;
  }

  function normalizedRemote(result) {
    return {
      found: Boolean(result?.found),
      revision: Number(result?.revision) || 0,
      state: result?.state && typeof result.state === "object"
        ? result.state
        : null,
      updatedAt: result?.updatedAt ?? null,
    };
  }

  function cloudStateSignature(candidate) {
    // A read or upload acknowledges the whole account, not just the open book.
    return JSON.stringify(stateBookEntries(candidate)
      .filter(([, scope]) => app.hasLearningData(scope) ||
        (scope?.wordListSort ?? "mastery") !== "mastery")
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([bookId, scope]) => [bookId, cloudScopeSignature(scope)]));
  }

  function cloudScopeSignature(candidate) {
    const scope = stateActiveBook(candidate);
    const dateKey = (value) => String(value ?? "").match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? "";
    const progressEvidenceDate = (progress) => {
      const dates = [
        progress?.updatedAt,
        progress?.lastSeenActual,
        progress?.lastSeen,
        progress?.firstSeenActual,
        progress?.firstSeen,
      ].map(dateKey).filter(Boolean).sort();
      return dates[dates.length - 1] ?? "";
    };
    const progressEvidenceByWord = new Map();
    Object.entries(scope.progress ?? {}).forEach(([key, progress]) => {
      const wordId = String(key).split(":", 1)[0];
      const evidenceDate = progressEvidenceDate(progress);
      if (!wordId || !evidenceDate) return;
      const previous = progressEvidenceByWord.get(wordId) ?? "";
      if (evidenceDate > previous) progressEvidenceByWord.set(wordId, evidenceDate);
    });
    const activityHasEvidence = (date, entry) => {
      if (!entry || typeof entry !== "object") return false;
      if (entry.newCountLocked || entry.baseCompleted || entry.overtime) return true;
      const record = scope._sync?.records?.activityLog?.[date];
      if (Object.keys(record?.vector ?? {}).length > 0) return true;
      if ((entry.learningDays?.length ?? 0) > 0) return true;
      const words = [
        ...(Array.isArray(entry.newWords) ? entry.newWords : []),
        ...(Array.isArray(entry.reviewWords) ? entry.reviewWords : []),
      ];
      if (words.some((wordId) => {
        return (progressEvidenceByWord.get(String(wordId)) ?? "") >= dateKey(date);
      })) return true;
      if (dateKey(scope.session?.date) === dateKey(date) &&
          Number(scope.session?.currentIndex) > 0) return true;
      return (Array.isArray(scope.studyWindows) ? scope.studyWindows : [])
        .some((studyWindow) => dateKey(studyWindow?.activityDate) === dateKey(date));
    };
    const activityLog = Object.fromEntries(
      Object.entries(scope.activityLog ?? {}).filter(([date, entry]) => {
        const meaningful = (Array.isArray(entry?.newWords) && entry.newWords.length > 0) ||
          (Array.isArray(entry?.reviewWords) && entry.reviewWords.length > 0) ||
          Number(entry?.newCount) > 0 || Number(entry?.reviewCount) > 0;
        return meaningful && activityHasEvidence(date, entry);
      }),
    );
    const hongKongToday = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Hong_Kong",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    const planTargetHistory = Object.fromEntries(
      Object.entries(scope.planTargetHistory ?? {}).filter(([date]) => {
        // A current-day entry can be created while rendering an otherwise
        // untouched plan. It becomes durable sync evidence only after the
        // corresponding day has actual activity; historical entries are
        // retained because they define the target used for old heatmap days.
        return date < hongKongToday || activityLog[date] !== undefined;
      }),
    );
    const plan = scope.plan && typeof scope.plan === "object"
      ? { ...scope.plan, advancedDays: undefined }
      : null;
    // Compare durable learning sources only. Session/UI state and dashboard
    // snapshots are reconstructed after a merge; schedule drift is derived
    // from the plan and current date, so it must not trigger a full upload.
    return app.stateSignature({
      plan,
      introducedWords: scope.introducedWords ?? [],
      progress: scope.progress ?? {},
      activityLog,
      planTargetHistory,
      studyWindows: scope.studyWindows ?? [],
      confusionLinks: scope.confusionLinks ?? {},
      wordListSort: scope.wordListSort ?? "mastery",
    });
  }

  async function runTransientCloudOperation(
    operation,
    label,
    timeoutMs = ACCOUNT_REMOTE_STATE_TIMEOUT_MS,
    kind = "cloud",
    { completeProgress = true, preserveProgress = false } = {},
  ) {
    const controller = new AbortController();
    const operationContext = { kind, label };
    const operationUserId = currentUser?.id;
    const startedAt = Date.now();
    activeCloudOperation = operationContext;
    if (!preserveProgress) setOperationProgress(null, label);
    try {
      const task = operation(controller.signal);
      const result = kind === "load-state"
        ? await withCloudProgressTimeout(task, {
          hardTimeoutMs: timeoutMs,
          stallTimeoutMs: Math.min(timeoutMs, ACCOUNT_REMOTE_STATE_STALL_TIMEOUT_MS),
          operation: kind,
          message: `${label}超时，本机记录未改动。`,
          onTimeout: () => controller.abort(),
        })
        : await withAccountTimeout(
          task,
          timeoutMs,
          `${label}超时，本机记录未改动。`,
          () => controller.abort(),
        );
      if (completeProgress) setOperationProgress(100, `${label}完成`);
      return result;
    } catch (error) {
      if (currentUser?.id === operationUserId) {
        recordSyncDiagnostic("cloud-operation-failed", error, {
          kind,
          phase: label,
          elapsedMs: Date.now() - startedAt,
          readRpc: error?.syncReadRpc ?? null,
          readAttempts: error?.syncReadAttempts ?? null,
          readChunkIndex: error?.syncReadChunkIndex ?? null,
          networkFailure: /(?:TypeError.*(?:load failed|failed to fetch)|networkerror)/i
            .test(`${error?.name ?? ""}: ${error?.message ?? error}`),
        });
      }
      throw error;
    } finally {
      if (activeCloudOperation === operationContext) {
        activeCloudOperation = null;
      }
    }
  }

  async function ensureLegalConsent(session) {
    const user = session?.user;
    if (!user?.id) return false;
    if (currentUser?.id !== user.id) clearCloudLoadCache();
    currentUser = user;
    if (typeof cloud.loadLegalConsents !== "function") {
      pendingConsentSession = null;
      return true;
    }

    try {
      const consent = await withAccountTimeout(
        cloud.loadLegalConsents(),
        ACCOUNT_BOOTSTRAP_TIMEOUT_MS,
        "账户隐私状态核验超时。",
      );
      if (consent?.complete) {
        pendingConsentSession = null;
        return true;
      }
      pendingConsentSession = session;
      pendingConflict = null;
      app.activateGuest({ preserveNavigation: true });
      announceAccountScope();
      showFloatingDialog(accountDialog);
      showPrimaryAccountView();
      setMessage("确认数据处理方式后才会读取原有云端学习记录。");
      return false;
    } catch (error) {
      pendingConsentSession = session;
      pendingConflict = null;
      app.activateGuest({ preserveNavigation: true });
      announceAccountScope();
      showFloatingDialog(accountDialog);
      showPrimaryAccountView();
      setMessage(
        error?.message ?? "暂时无法核验隐私同意，云端记录尚未读取。",
        "error",
      );
      return false;
    }
  }

  async function loadCloudState(
    label = "正在读取云端记录",
    { force = false, maxAgeMs = CLOUD_LOAD_CACHE_MS, manifest = undefined } = {},
  ) {
    if (tutorialActive()) {
      return { found: false, revision: 0, state: null, skipped: true };
    }
    const userId = currentUser?.id ?? null;
    if (!userId) throw new Error("当前账户尚未确认，无法读取云端记录。");
    if (
      !force &&
      cloudLoadCache?.userId === userId &&
      Date.now() - cloudLoadCache.completedAt <= maxAgeMs
    ) {
      rememberCloudBaseline(cloudLoadCache.result);
      setOperationProgress(100, `${label}已确认`, "success");
      return cloudLoadCache.result;
    }
    if (cloudLoadPromise && cloudLoadUserId === userId) {
      // A focus refresh and a manual sync may arrive together. Share the same
      // response instead of stacking another 10 MB RPC behind it.
      if (activeCloudOperation) {
        activeCloudOperation.label = label;
      }
      return cloudLoadPromise;
    }

    cloudLoadUserId = userId;
    const request = runTransientCloudOperation(
      async (signal) => {
        let expectedBytes = null;
        if (manifest !== undefined) {
          const bytes = Number(manifest?.bytes);
          if (manifest?.found && Number.isFinite(bytes) && bytes > 0) {
            expectedBytes = Math.round(bytes);
            setOperationProgress(
              0,
              `${label} 0.00%（预计 ${(expectedBytes / 1024 / 1024).toFixed(2)} MB）`,
            );
          }
        } else if (typeof cloud.loadStateManifest === "function") {
          const manifestController = new AbortController();
          const relayAbort = () => manifestController.abort();
          signal.addEventListener("abort", relayAbort, { once: true });
          setOperationProgress(null, `${label}，正在计算云端记录总量`);
          try {
            const manifest = await withAccountTimeout(
              cloud.loadStateManifest(manifestController.signal),
              CLOUD_LOAD_MANIFEST_TIMEOUT_MS,
              "云端记录总量读取超时。",
              () => manifestController.abort(),
            );
            const bytes = Number(manifest?.bytes);
            if (manifest?.found && Number.isFinite(bytes) && bytes > 0) {
              expectedBytes = Math.round(bytes);
              setOperationProgress(
                0,
                `${label} 0.00%（预计 ${(expectedBytes / 1024 / 1024).toFixed(2)} MB）`,
              );
            } else {
              setOperationProgress(null, `${label}，总量未知，正在读取`);
            }
          } catch (error) {
            if (signal.aborted) throw error;
            // Older deployments may not have the manifest RPC yet. Continue
            // with the state read and state the missing denominator honestly.
            setOperationProgress(null, `${label}，总量未知，正在读取`);
          } finally {
            signal.removeEventListener("abort", relayAbort);
          }
        }
        return cloud.loadState(signal, expectedBytes);
      },
      label,
      ACCOUNT_REMOTE_STATE_TIMEOUT_MS,
      "load-state",
    );
    cloudLoadPromise = request.then((result) => {
      if (currentUser?.id === userId) {
        cloudLoadCache = { userId, completedAt: Date.now(), result };
        rememberCloudBaseline(result);
      }
      return result;
    }).finally(() => {
      if (cloudLoadUserId === userId) {
        cloudLoadPromise = null;
        cloudLoadUserId = null;
      }
    });
    return cloudLoadPromise;
  }

  function isDeltaRpcUnavailable(error) {
    const code = String(error?.code ?? "");
    const message = String(error?.message ?? error ?? "");
    return code === "42883" || code === "PGRST202" ||
      /save_user_state_delta|function .*does not exist|404/.test(message);
  }

  function stagedUploadMatches(candidate, prepared, revision, force) {
    return Boolean(candidate) &&
      candidate.expectedRevision === Number(revision) &&
      candidate.force === Boolean(force) &&
      candidate.manifest === prepared.manifest &&
      candidate.chunkCount === prepared.chunks.length &&
      candidate.totalBytes === prepared.totalBytes &&
      typeof candidate.uploadId === "string" &&
      candidate.uploadId.length > 0;
  }

  async function saveStateStaged(state, revision, force = false) {
    if (
      typeof cloud?.prepareStateUpload !== "function" ||
      typeof cloud?.beginStateUpload !== "function" ||
      typeof cloud?.saveStateUploadPart !== "function" ||
      typeof cloud?.finalizeStateUpload !== "function"
    ) {
      return null;
    }
    const expectedRevision = Number(revision);
    if (!Number.isInteger(expectedRevision) || expectedRevision < 0) {
      throw new Error("云端版本号尚未确认，暂不能开始分段上传。");
    }
    const prepared = cloud.prepareStateUpload(state, STAGED_UPLOAD_CHUNK_BYTES);
    if (!prepared?.chunks?.length || !Number.isFinite(prepared.totalBytes)) {
      throw new Error("本机记录分段准备失败，未执行云端写入。");
    }
    const userId = currentUser?.id;
    if (!userId) throw new Error("当前账户尚未确认，未执行云端写入。");

    const previous = loadSyncMeta(userId).pendingUpload;
    const pending = stagedUploadMatches(previous, prepared, expectedRevision, force)
      ? previous
      : {
        uploadId: createUploadId(),
        expectedRevision,
        force: Boolean(force),
        manifest: prepared.manifest,
        chunkCount: prepared.chunks.length,
        totalBytes: prepared.totalBytes,
      };
    // Persist only the small cursor. The payload stays in the current state
    // and is regenerated on retry, so local storage is not doubled.
    saveSyncMeta(userId, { pendingUpload: pending, dirty: true });
    recordSyncDiagnostic("staged-upload-start", null, {
      revision: expectedRevision,
      chunks: prepared.chunks.length,
      uploadBytes: prepared.totalBytes,
      resumed: pending === previous,
    });

    const begun = await runTransientCloudOperation(
      (signal) => cloud.beginStateUpload(
        pending.uploadId,
        expectedRevision,
        force,
        prepared.manifest,
        prepared.chunks.length,
        prepared.totalBytes,
        signal,
      ),
      "正在准备分段上传",
      ACCOUNT_OPERATION_TIMEOUT_MS,
      "save-state",
      { completeProgress: false, preserveProgress: true },
    );
    if (begun?.conflict) {
      saveSyncMeta(userId, { pendingUpload: null });
      return begun;
    }
    if (!begun?.ok) {
      throw new Error("云端未能建立分段上传会话，本机记录已保留。");
    }

    const receivedIndexes = new Set(
      Array.isArray(begun.receivedIndexes)
        ? begun.receivedIndexes
          .filter((index) => Number.isInteger(index) &&
            index >= 0 && index < prepared.chunks.length)
        : [],
    );
    let receivedBytes = Number(begun.receivedBytes);
    if (!Number.isFinite(receivedBytes) || receivedBytes < 0) {
      receivedBytes = 0;
      receivedIndexes.forEach((index) => {
        receivedBytes += Number(prepared.chunks[index]?.bytes) || 0;
      });
    }
    const showUploadProgress = (label = "正在上传本机记录") => {
      const percent = prepared.totalBytes > 0
        ? Math.min(100, Math.max(0, receivedBytes / prepared.totalBytes * 100))
        : 0;
      setOperationProgress(
        percent,
        `${label} ${receivedBytes}/${prepared.totalBytes} 字节（${percent.toFixed(2)}%）`,
      );
    };
    showUploadProgress();

    for (let index = 0; index < prepared.chunks.length; index += 1) {
      if (receivedIndexes.has(index)) continue;
      if (currentUser?.id !== userId) {
        throw new Error("账户已切换，分段上传已暂停，本机记录已保留。");
      }
      const part = prepared.chunks[index];
      const result = await runTransientCloudOperation(
        (signal) => cloud.saveStateUploadPart(
          pending.uploadId,
          index,
          prepared.chunks.length,
          part.data,
          signal,
        ),
        `正在上传本机记录分段 ${index + 1}/${prepared.chunks.length}`,
        ACCOUNT_OPERATION_TIMEOUT_MS,
        "save-state",
        { completeProgress: false, preserveProgress: true },
      );
      if (result?.conflict) {
        saveSyncMeta(userId, { pendingUpload: null });
        return result;
      }
      if (!result?.ok) {
        throw new Error("云端未确认本机记录分段，本机记录已保留。");
      }
      receivedIndexes.add(index);
      const serverBytes = Number(result.receivedBytes);
      receivedBytes = Number.isFinite(serverBytes)
        ? serverBytes
        : receivedBytes + part.bytes;
      recordSyncDiagnostic("staged-upload-part", null, {
        chunk: index + 1,
        chunks: prepared.chunks.length,
        bytes: part.bytes,
      });
      showUploadProgress();
    }

    // The database validates the complete byte set and performs the one
    // authoritative save here. There is intentionally no fake percentage for
    // this short server-side commit phase.
    setOperationProgress(null, "正在提交完整学习记录，服务端正在一次性校验");
    const result = await runTransientCloudOperation(
      (signal) => cloud.finalizeStateUpload(pending.uploadId, signal),
      "正在提交完整学习记录",
      ACCOUNT_OPERATION_TIMEOUT_MS,
      "save-state",
      { completeProgress: false, preserveProgress: true },
    );
    if (result?.conflict) {
      saveSyncMeta(userId, { pendingUpload: null });
      return result;
    }
    if (result?.incomplete) {
      throw new Error("云端仍缺少部分本机记录分段，请继续重试上传。");
    }
    if (result?.ok) {
      saveSyncMeta(userId, { pendingUpload: null });
      setOperationProgress(100, "完整学习记录已提交", "success");
    }
    return result;
  }

  async function saveCloudState(
    state,
    revision,
    force = false,
    delta = null,
  ) {
    const userId = currentUser?.id;
    if (tutorialActive()) {
      throw new Error("教程演示记录不会上传到云端。");
    }
    if (!force && cloudBaselineState && app.hasLearningData(cloudBaselineState) &&
        !app.hasLearningData(state)) {
      recordSyncDiagnostic("blocked-empty-upload", null, {
        revision: Number(revision) || 0,
        deltaBytes: delta ? jsonByteLength(delta) : 0,
      });
      return {
        ok: false,
        conflict: false,
        destructiveBlocked: true,
        revision: Number(revision) || 0,
        reason: "learning_evidence_would_be_deleted",
      };
    }
    const useDelta = Boolean(delta) &&
      typeof cloud.saveStateDelta === "function";
    let result;
    let chunks = [];
    try {
      chunks = useDelta ? splitSyncDelta(delta) : [];
    } catch (error) {
      recordSyncDiagnostic("upload-prepare-failed", error, {
        revision: Number(revision) || 0,
        deltaBytes: delta ? jsonByteLength(delta) : 0,
      });
      throw error;
    }
    if (useDelta && !chunks.length) {
      cloudBaselineState = state;
      return {
        ok: true,
        conflict: false,
        revision: Number(revision) || 0,
        unchanged: true,
      };
    }
    const totalBytes = chunks.reduce((sum, entry) => sum + entry.bytes, 0);
    const canStage = typeof cloud?.prepareStateUpload === "function" &&
      typeof cloud?.beginStateUpload === "function" &&
      typeof cloud?.saveStateUploadPart === "function" &&
      typeof cloud?.finalizeStateUpload === "function";
    const useStaged = canStage && (
      force ||
      !useDelta ||
      chunks.length > 1
    );
    let sentBytes = 0;
    recordSyncDiagnostic("upload-start", null, {
      revision: Number(revision) || 0,
      deltaBytes: delta ? jsonByteLength(delta) : 0,
      chunks: useDelta ? chunks.length : 1,
      uploadBytes: useDelta ? totalBytes : jsonByteLength(state),
    });
    try {
      if (useStaged) {
        result = await saveStateStaged(state, revision, force);
      } else if (useDelta) {
        let expectedRevision = revision;
        for (let index = 0; index < chunks.length; index += 1) {
          const entry = chunks[index];
          const progress = totalBytes > 0 ? sentBytes / totalBytes * 100 :
            index / chunks.length * 100;
          setOperationProgress(
            progress,
            `云端写入 ${index + 1}/${chunks.length}（${progress.toFixed(2)}%）`,
          );
          result = await runTransientCloudOperation(
            (signal) => cloud.saveStateDelta(
              entry.chunk,
              expectedRevision,
              force,
              signal,
            ),
            "云端写入",
            ACCOUNT_OPERATION_TIMEOUT_MS,
            "save-state",
            { completeProgress: false, preserveProgress: true },
          );
          recordSyncDiagnostic("upload-chunk", null, {
            chunk: index + 1,
            chunks: chunks.length,
            bytes: entry.bytes,
            revision: Number(result?.revision) || Number(expectedRevision) || 0,
          });
          if (!result?.ok || result.conflict || result.destructiveBlocked) return result;
          expectedRevision = Number(result.revision) || Number(expectedRevision) + 1;
          sentBytes += entry.bytes;
          setOperationProgress(
            totalBytes > 0 ? sentBytes / totalBytes * 100 :
              (index + 1) / chunks.length * 100,
            `云端写入 ${index + 1}/${chunks.length}`,
          );
        }
      } else {
        result = await runTransientCloudOperation(
          (signal) => cloud.saveState(state, revision, force, signal),
          "云端写入",
          ACCOUNT_OPERATION_TIMEOUT_MS,
          "save-state",
        );
      }
    } catch (error) {
      recordSyncDiagnostic("upload-failed", error, {
        chunks: useDelta ? chunks.length : 1,
        sentBytes,
        totalBytes: useDelta ? totalBytes : jsonByteLength(state),
      });
      // A rolling deployment may expose the new client before the RPC is
      // present. Fall back once to the audited full writer; never turn a
      // network/timeout failure into an unbounded retry loop.
      if (useStaged || !useDelta || !isDeltaRpcUnavailable(error) || sentBytes > 0) {
        throw error;
      }
      result = await runTransientCloudOperation(
        (signal) => cloud.saveState(state, revision, false, signal),
        "云端写入",
        ACCOUNT_OPERATION_TIMEOUT_MS,
        "save-state",
      );
    }
    if (currentUser?.id === userId && result?.ok && !result.conflict && !result.destructiveBlocked) {
      cloudBaselineState = state;
    }
    if (currentUser?.id === userId) cloudLoadCache = null;
    return result;
  }

  async function compareLocalCloudData() {
    if (dataComparePromise) return dataComparePromise;
    if (conflictBusy) return null;
    let comparisonScope = null;
    dataComparePromise = (async () => {
      setConflictBusy(true);
      invalidateDataComparison();
      setDataMessage();
      setOperationProgress(null, "正在确认账户会话");
      try {
        if (!currentUser) {
          await resolvePersistedSession({ reason: "data-compare", silent: true });
        }
        if (!currentUser) {
          throw new Error("请先登录账户，再对比本机与云端记录。");
        }
        setOperationProgress(null, "本机账户记录已读取，正在准备对比");
        comparisonScope = captureReconciliationContext();
        setOperationProgress(null, "正在只读读取云端记录");
        const remote = await loadCloudState("云端记录读取", { force: true });
        if (!reconciliationScopeIsCurrent(comparisonScope)) return null;
        const localState = app.getState();
        const guestState = app.getGuestState();
        setOperationProgress(null, "正在计算两端差异");
        renderDataComparisonSnapshot({ remote, localState, guestState });
        setOperationProgress(100, "数据对比完成", "success");
        setDataMessage("本次对比只读取记录，尚未执行合并或覆盖。");
        return lastDataComparison;
      } catch (error) {
        if (comparisonScope && !reconciliationScopeIsCurrent(comparisonScope)) return null;
        setOperationProgress(null, "数据对比未完成", "error");
        setDataMessage(error?.message ?? "数据对比失败，本机记录未改动。", "error");
        return null;
      } finally {
        setConflictBusy(false);
        dataComparePromise = null;
      }
    })();
    return dataComparePromise;
  }

  function resolveDataDifference() {
    if (!lastDataComparison || !currentUser || conflictBusy) return;
    if (lastDataComparison.userId !== currentUser.id ||
        lastDataComparison.storageKey !== app.getActiveStorageKey()) {
      invalidateDataComparison();
      return;
    }
    const {
      remote,
      localState,
      guestState,
      localDiffers,
      guestDiffers,
    } = lastDataComparison;
    if (guestDiffers) {
      const accountBaseline = app.mergeStates(localState, remote.state ?? {});
      pendingConflict = {
        remote: { ...remote, state: accountBaseline },
        remoteNeedsUpload: cloudStateSignature(accountBaseline) !==
          cloudStateSignature(remote.state ?? {}),
        localState: guestState,
        localSource: "guest-recovery",
      };
    } else if (localDiffers) {
      pendingConflict = {
        remote,
        localState,
        localSource: "account-replace",
      };
    } else {
      return;
    }
    showPrimaryAccountView();
    showFloatingDialog(accountDialog, resolveDataDifferenceButton);
  }

  async function establishAccountSessionInternal(session) {
    const user = session?.user;
    if (!user?.id) return;
    announceBootProgress(null, "账户已识别，正在核对本机记录");
    if (!await ensureLegalConsent(session)) return;

    if (currentUser?.id !== user.id) clearCloudLoadCache();
    currentUser = user;
    const sameAccount = app.getActiveStorageKey() === app.accountStorageKey(user.id);
    if (!sameAccount && !app.loadAccountScope(user.id)) {
      throw new Error("Could not open the local account scope");
    }
    const reconciliation = captureReconciliationContext();
    announceAccountScope(user);
    setSyncStatus("本机账户记录已加载，正在核对云端…", "pending");
    setMessage("正在读取云端记录……");
    showPrimaryAccountView();
    // Profile state affects whether study controls are available. Start the
    // request before the cloud read, but settle it before declaring the
    // account session ready; otherwise an expired account can briefly render
    // as active and the result depends on endpoint timing.
    const profilePromise = refreshAccountProfile({ silent: true });
    await profilePromise;
    announceAccountReady();
    refreshNotifications({ silent: true }).catch(() => {});

    if (!reconciliationScopeIsCurrent(reconciliation)) return;
    if (deferChangedLearningRound(reconciliation, "account-bootstrap")) {
      setMessage();
      return;
    }

    try {
      const remoteResult = await loadCloudState(
        "云端学习记录读取",
        { force: true },
      );
      if (currentUser?.id !== user.id) return;
      if (deferChangedLearningRound(reconciliation, "account-bootstrap-read")) return;
      const remote = normalizedRemote(remoteResult);
      const guestState = app.getGuestState({ startupRead: true, trackSnapshots: false });
      // The dirty marker is a separate write and can be lost on quota failure
      // or page termination. Learning evidence must not depend on that hint.
      const liveAccountState = app.getState();
      const accountHasUnsyncedData = app.hasLearningData(liveAccountState);

      if (remote.found) {
        const accountState = accountHasUnsyncedData
          ? await app.mergeStatesAsync(liveAccountState, remote.state)
          : remote.state;
        if (deferChangedLearningRound(reconciliation, "account-bootstrap-merge")) return;
        const accountNeedsUpload = cloudStateSignature(accountState) !==
          cloudStateSignature(remote.state);
        const guestNeedsDecision = hasUnconsideredGuestState(
          user.id,
          guestState,
          accountState,
        );
        if (guestNeedsDecision) {
          cloudRevision = remote.revision;
          app.activateAccount(user.id, accountState);
          saveSyncMeta(user.id, {
            revision: remote.revision,
            dirty: accountNeedsUpload,
          });
          pendingConflict = {
            remote: {
              ...remote,
              state: accountState,
            },
            remoteNeedsUpload: accountNeedsUpload,
            localState: guestState,
            localSource: "guest",
          };
          setMessage();
          showPrimaryAccountView();
          return;
        }

        rememberGuestDecision(user.id);
        activateAccountState(
          user,
          accountState,
          remote.revision,
          accountNeedsUpload,
        );
        if (accountNeedsUpload) await syncNow();
        return;
      }

      const localState = accountHasUnsyncedData
        ? liveAccountState
        : app.hasLearningData(guestState)
          ? guestState
          : liveAccountState;
      activateAccountState(user, localState, 0, true);
      rememberGuestDecision(user.id);
      await syncNow();
    } catch (error) {
      if (!reconciliationScopeIsCurrent(reconciliation)) return;
      recordSyncDiagnostic("account-bootstrap-failed", error);
      if (deferChangedLearningRound(reconciliation, "account-bootstrap-error")) return;
      const accountCache = app.getState();
      const guestState = app.getGuestState();
      const syncMeta = loadSyncMeta(user.id);
      activateAccountState(
        user,
        accountCache,
        syncMeta.revision,
        syncMeta.dirty,
      );
      setSyncStatus("云端暂不可用，本机记录会继续保存", "error");
      if (hasUnconsideredGuestState(user.id, guestState, accountCache)) {
        pendingConflict = {
          remote: {
            found: false,
            revision: Number(syncMeta.revision) || 0,
            state: accountCache,
            updatedAt: null,
            unavailable: true,
          },
          localState: guestState,
          localSource: "guest-offline",
        };
        showPrimaryAccountView();
        requestDataPage();
        setDataMessage(
          "云端暂不可读；已保留并识别本机游客进度，恢复连接后可继续对比和合并。",
          "error",
        );
      }
      setMessage(error?.message ?? "读取云端记录失败。", "error");
    }
  }

  async function establishAccountSession(session) {
    const userId = session?.user?.id;
    if (!userId) return null;
    if (establishSessionPromise && establishingUserId === userId) {
      return establishSessionPromise;
    }
    establishingUserId = userId;
    establishSessionPromise = establishAccountSessionInternal(session)
      .finally(() => {
        if (establishingUserId === userId) {
          establishingUserId = null;
          establishSessionPromise = null;
        }
      });
    return establishSessionPromise;
  }

  function scheduleSync() {
    if (!currentUser || tutorialActive() || hasBlockingConflict() || pendingConsentSession) return;
    if (app.hasActiveLearningTransaction?.()) {
      clearTimeout(syncTimer);
      syncTimer = null;
      return;
    }
    if (syncPromise) {
      syncRequestedWhileBusy = true;
      return;
    }
    clearTimeout(syncTimer);
    const elapsed = Date.now() - lastSyncStartedAt;
    const delay = Math.max(SYNC_DEBOUNCE_MS, SYNC_MIN_INTERVAL_MS - elapsed);
    syncTimer = setTimeout(() => {
      syncTimer = null;
      syncNow();
    }, delay);
  }

  function queueRemoteConflict(remote, localState, source = "account-replace") {
    pendingConflict = {
      remote,
      localState,
      localSource: source,
    };
    setSyncStatus("云端记录刚刚发生变化，请重新选择", "pending");
    showPrimaryAccountView();
  }

  async function syncNow(options = {}) {
    if (!cloud || !currentUser || tutorialActive() || hasBlockingConflict() || pendingConsentSession) {
      return null;
    }
    if (app.hasActiveLearningTransaction?.() && options.allowDuringLearning !== true) {
      setSyncStatus("本轮学习结束后同步云端记录", "pending");
      return {
        ok: false,
        skipped: true,
        reason: "active_learning",
      };
    }
    if (typeof app.isPersistenceSafe === "function" && !app.isPersistenceSafe()) {
      setSyncStatus("完整词库尚未载入，云端同步已暂停", "pending");
      return {
        ok: false,
        skipped: true,
        reason: "vocabulary_not_authoritative",
      };
    }
    if (syncPromise) return syncPromise;

    clearTimeout(syncTimer);
    syncTimer = null;
    lastSyncStartedAt = Date.now();
    const syncUserId = currentUser.id;
    const reconciliation = captureReconciliationContext();
    const syncMeta = loadSyncMeta(syncUserId);
    // A manual sync must re-read the authoritative remote revision even when
    // the local dirty marker is clear. The old path trusted the marker and
    // could leave guest progress out of the account while showing "synced".
    let expectedRevision = options.refreshRemote ? null : cloudRevision;
    const replaceRemote = Boolean(options.replace);
    if (!replaceRemote && !syncMeta.dirty && !options.refreshRemote) {
      setOperationProgress(100, "本机记录已确认");
      if (
        options.verifyPersistence &&
        typeof app.isActiveStatePersisted === "function" &&
        !app.isActiveStatePersisted()
      ) {
        const persisted = app.replaceActiveState(app.getState(), {
          notify: false,
          stampSync: false,
          preserveNavigation: true,
        });
        if (persisted === false || !app.isActiveStatePersisted()) {
          setSyncStatus("本机记录写入失败，请保留当前页面并重试。", "error");
          setOperationProgress(null, "本机记录确认失败", "error");
          return { ok: false, localPersistenceFailed: true };
        }
      }
      setSyncStatus("云端记录已同步");
      setOperationProgress(100, "本机与云端记录已同步", "success");
      return {
        ok: true,
        skipped: true,
        revision: cloudRevision,
      };
    }
    setSyncStatus("正在同步……", "pending");
    setOperationProgress(null, "正在准备本机记录");

    syncPromise = (async () => {
      try {
        const initialSnapshot = app.getState();
        setOperationProgress(null, "本机记录已准备，等待云端确认");
        if (!app.hasLearningData(initialSnapshot) && expectedRevision !== null) {
          setOperationProgress(null, "正在检查云端是否已有记录");
          const remote = normalizedRemote(await loadCloudState(undefined, { force: true }));
          if (currentUser?.id !== syncUserId) return null;
          if (deferChangedLearningRound(reconciliation, "sync-empty-read")) return null;
          if (remote.found && app.hasLearningData(remote.state) &&
              !app.hasLearningData(app.getState())) {
            cloudRevision = remote.revision;
            if (replaceRemote) {
              queueRemoteConflict(remote, initialSnapshot, "empty-local-blocked");
              setMessage(
                "已阻止空白本机记录覆盖云端学习数据。请选择使用云端记录。",
                "error",
              );
              return {
                ok: false,
                conflict: true,
                blockedEmptyReplacement: true,
                revision: remote.revision,
              };
            }

            app.replaceActiveState(remote.state, {
              notify: false,
              stampSync: false,
              preserveNavigation: true,
            });
            saveSyncMeta(syncUserId, {
              revision: remote.revision,
              dirty: false,
              lastSyncedAt: new Date().toISOString(),
            });
            setSyncStatus("已从云端恢复学习记录");
            setOperationProgress(100, "已从云端恢复学习记录", "success");
            return {
              ok: true,
              restoredRemote: true,
              revision: remote.revision,
            };
          }
        }

        for (let attempt = 0; attempt < MAX_SYNC_RETRIES; attempt += 1) {
          if (currentUser?.id !== syncUserId) return null;
          if (deferChangedLearningRound(reconciliation, "sync-attempt")) return null;
          let snapshot = app.getState();

          if (expectedRevision === null) {
            setOperationProgress(null, "正在读取最新云端版本");
            const remote = normalizedRemote(await loadCloudState(undefined, { force: true }));
            if (currentUser?.id !== syncUserId) return null;
            if (deferChangedLearningRound(reconciliation, "sync-read")) return null;
            if (remote.found) {
              cloudRevision = remote.revision;
              expectedRevision = remote.revision;
              if (replaceRemote) {
                queueRemoteConflict(remote, snapshot);
                return {
                  ok: false,
                  conflict: true,
                  revision: remote.revision,
                };
              }
              const merged = app.mergeStates(app.getState(), remote.state);
              const localSignature = cloudStateSignature(app.getState());
              const mergedSignature = cloudStateSignature(merged);
              const mergedIsRemote = cloudStateSignature(merged) ===
                cloudStateSignature(remote.state);
              if (mergedSignature !== localSignature) {
                const persisted = app.replaceActiveState(merged, {
                  notify: false,
                  stampSync: false,
                  preserveNavigation: true,
                });
                if (persisted === false) {
                  throw new Error("合并结果未能写入本机存储。");
                }
              }
              snapshot = app.getState();
              if (mergedIsRemote) {
                cloudRevision = remote.revision;
                saveSyncMeta(syncUserId, {
                  revision: remote.revision,
                  dirty: false,
                  lastSyncedAt: new Date().toISOString(),
                });
                setSyncStatus("云端记录已同步");
                setOperationProgress(100, "同步完成", "success");
                return {
                  ok: true,
                  refreshed: true,
                  revision: remote.revision,
                };
              }
              setSyncStatus("正在合并另一台设备的记录……", "pending");
              setOperationProgress(null, "两端记录已合并，准备写入");
            } else {
              expectedRevision = 0;
              cloudRevision = 0;
            }
          }

          const snapshotSignature = cloudStateSignature(snapshot);
          setOperationProgress(null, "正在上传合并后的记录");
          const deltaBaseline = cloudBaselineState ??
            (Number(expectedRevision) === 0 ? {} : null);
          const delta = deltaBaseline &&
            typeof app.buildSyncDelta === "function"
            ? app.buildSyncDelta(
              deltaBaseline,
              snapshot,
              { includeSession: true },
            )
            : null;
          const result = await saveCloudState(
            snapshot,
            expectedRevision,
            replaceRemote,
            delta,
          );
          if (deferChangedLearningRound(reconciliation, "sync-write")) return null;
          if (result?.conflict) {
            setOperationProgress(null, "检测到其他设备更新，正在重新读取");
            const remote = normalizedRemote(await loadCloudState(undefined, { force: true }));
            if (deferChangedLearningRound(reconciliation, "sync-conflict-read")) return null;
            if (replaceRemote) {
              queueRemoteConflict(remote, app.getState());
              return result;
            }
            if (!remote.found) {
              expectedRevision = 0;
              cloudRevision = 0;
              continue;
            }
            const merged = app.mergeStates(app.getState(), remote.state);
            app.replaceActiveState(merged, {
              notify: false,
              stampSync: false,
              preserveNavigation: true,
            });
            cloudRevision = remote.revision;
            expectedRevision = remote.revision;
            saveSyncMeta(syncUserId, {
              revision: cloudRevision,
              dirty: true,
            });
            setSyncStatus("已合并另一台设备的更新，正在重试……", "pending");
            setOperationProgress(null, "已合并其他设备更新，准备重试");
            continue;
          }

          if (result?.destructiveBlocked) {
            setOperationProgress(null, "检测到异常缩减，正在恢复云端记录");
            const remote = normalizedRemote(await loadCloudState(undefined, { force: true }));
            if (deferChangedLearningRound(reconciliation, "sync-recovery-read")) return null;
            if (!remote.found) {
              throw new Error("云端拒绝了异常缩减，但未能重新读取原记录。");
            }
            const merged = app.mergeStates(app.getState(), remote.state);
            const needsUpload = cloudStateSignature(merged) !==
              cloudStateSignature(remote.state);
            app.replaceActiveState(merged, {
              notify: false,
              stampSync: false,
              preserveNavigation: true,
            });
            cloudRevision = remote.revision;
            expectedRevision = remote.revision;
            saveSyncMeta(syncUserId, {
              revision: remote.revision,
              dirty: needsUpload,
              lastSyncedAt: needsUpload
                ? loadSyncMeta(syncUserId).lastSyncedAt
                : new Date().toISOString(),
            });
            setSyncStatus(
              needsUpload
                ? "已拦截异常缩减并恢复云端记录，新增内容等待上传"
                : "已拦截异常缩减并恢复云端记录",
              needsUpload ? "pending" : "",
            );
            setMessage("检测到本机记录异常缩减，已自动恢复云端学习数据。");
            if (needsUpload) scheduleSync();
            setOperationProgress(
              needsUpload ? null : 100,
              needsUpload ? "已恢复记录，新增进度等待上传" : "异常缩减已拦截",
              needsUpload ? "active" : "success",
            );
            return {
              ...result,
              restoredRemote: true,
              revision: remote.revision,
            };
          }

          cloudRevision = Number(result?.revision) || cloudRevision || 1;
          if (pendingConflict && isGuestConflictSource(pendingConflict.localSource)) {
            pendingConflict.remote = {
              found: true,
              revision: cloudRevision,
              state: snapshot,
              updatedAt: result?.updatedAt ?? new Date().toISOString(),
            };
            if (!accountDialog.hidden) renderConflictComparison();
          }
          if (options.verifyPersistence) {
            setOperationProgress(null, "正在回读云端并核验完整性");
            const verifiedRemote = normalizedRemote(await loadCloudState(undefined, { force: true }));
            if (deferChangedLearningRound(reconciliation, "sync-verify-read")) return null;
            if (!verifiedRemote.found || verifiedRemote.revision < cloudRevision) {
              throw new Error("云端回读未确认刚刚保存的学习记录。");
            }
            const converged = app.mergeStates(app.getState(), verifiedRemote.state);
            const needsAnotherUpload = cloudStateSignature(converged) !==
              cloudStateSignature(verifiedRemote.state);
            const persisted = app.replaceActiveState(converged, {
              notify: false,
              stampSync: false,
              preserveNavigation: true,
            });
            const localPersistence = persisted === false
              ? await confirmLocalPersistenceOrJournal()
              : { persisted: true, journaled: false };
            if (persisted === false) {
              if (deferChangedLearningRound(reconciliation, "sync-verify-backup")) return null;
              // A failed replacement restores the pre-merge state. Its durable
              // backup cannot acknowledge changes found only on readback.
              if (cloudStateSignature(app.getState()) !== cloudStateSignature(converged)) {
                saveSyncMeta(syncUserId, { dirty: true });
                throw new Error("云端回读有新增记录，本机未能保存合并结果，请释放空间后重新同步。");
              }
            }
            if (!localPersistence.persisted && !localPersistence.journaled) {
              throw new Error("合并结果未能写入本机存储。");
            }
            if (localPersistence.journaled) {
              localQuotaWarning = true;
              recordSyncDiagnostic("local-verify-deferred-to-journal", null, {
                revision: Number(verifiedRemote.revision) || 0,
              });
            }
            cloudRevision = verifiedRemote.revision;
            if (needsAnotherUpload) {
              expectedRevision = verifiedRemote.revision;
              saveSyncMeta(syncUserId, {
                revision: cloudRevision,
                dirty: true,
              });
              continue;
            }
            if (localPersistence.journaled) {
              saveSyncMeta(syncUserId, {
                revision: cloudRevision,
                dirty: false,
                lastSyncedAt: new Date().toISOString(),
              });
              setSyncStatus("云端记录已同步，本机恢复日志已保留", "pending");
              setOperationProgress(100, "云端记录已同步，本机恢复日志已保留", "success");
              return {
                ...result,
                ok: true,
                localPersistenceDeferred: true,
                revision: cloudRevision,
              };
            }
          }
          const stillUsingAccount = currentUser?.id === syncUserId &&
            app.getActiveStorageKey() === app.accountStorageKey(syncUserId);
          const changedDuringSync = stillUsingAccount &&
            cloudStateSignature(app.getState()) !== snapshotSignature;
          saveSyncMeta(syncUserId, {
            revision: cloudRevision,
            dirty: changedDuringSync,
            lastSyncedAt: new Date().toISOString(),
          });
          setSyncStatus(
            changedDuringSync ? "本机有新的记录等待同步" : "云端记录已同步",
            changedDuringSync ? "pending" : "",
          );
          if (localQuotaWarning && !changedDuringSync) {
            localQuotaWarning = false;
            setMessage();
          }
          if (changedDuringSync) scheduleSync();
          setOperationProgress(
            changedDuringSync ? null : 100,
            changedDuringSync ? "同步期间产生了新记录，正在继续上传" : "同步完成",
            changedDuringSync ? "active" : "success",
          );
          return result;
        }
        throw new Error("多台设备更新过于频繁，请稍后再次同步。");
      } catch (error) {
        if (!reconciliationScopeIsCurrent(reconciliation)) return null;
        recordSyncDiagnostic("sync-failed", error, {
          revision: Number(cloudRevision) || 0,
          dirty: true,
        });
        if (deferChangedLearningRound(reconciliation, "sync-error")) return null;
        saveSyncMeta(syncUserId, { dirty: true });
        setSyncStatus(
          localQuotaWarning
            ? "同步失败，请勿关闭当前页面并再次重试"
            : "同步失败，本机记录已保留",
          "error",
        );
        setMessage(error?.message ?? "同步失败，请稍后重试。", "error");
        if (app.getState()?.view === "data") {
          setDataMessage(error?.message ?? "同步失败，本机记录已保留。", "error");
        }
        setOperationProgress(null, "同步失败，本机记录已保留", "error");
        return null;
      } finally {
        syncPromise = null;
        if (syncRequestedWhileBusy) {
          syncRequestedWhileBusy = false;
          scheduleSync();
        }
      }
    })();

    return syncPromise;
  }

  async function refreshFromCloud(options = {}) {
    if (!cloud || !currentUser || tutorialActive() || hasBlockingConflict() || pendingConsentSession) {
      return null;
    }
    if (app.hasActiveLearningTransaction?.()) {
      return null;
    }
    if (refreshPromise) return refreshPromise;
    const refreshUserId = currentUser.id;
    const reconciliation = captureReconciliationContext();

    refreshPromise = (async () => {
      try {
        if (syncPromise) await syncPromise;
        if (deferChangedLearningRound(reconciliation, "refresh-wait")) return null;
        if (
          currentUser?.id !== refreshUserId ||
          hasBlockingConflict() ||
          pendingConsentSession
        ) return null;
        let remote;
        let manifest;
        if (!options.force && typeof cloud.loadStateManifest === "function") {
          try {
            const manifestController = new AbortController();
            manifest = await withAccountTimeout(
              cloud.loadStateManifest(manifestController.signal),
              CLOUD_LOAD_MANIFEST_TIMEOUT_MS,
              "云端记录版本读取超时。",
              () => manifestController.abort(),
            );
            if (deferChangedLearningRound(reconciliation, "refresh-manifest")) return null;
            const manifestRevision = Number(manifest?.revision) || 0;
            if (!manifest?.found || manifestRevision <= (cloudRevision ?? -1)) {
              cloudRevision = manifestRevision;
              return normalizedRemote({
                found: Boolean(manifest?.found),
                revision: manifestRevision,
                updatedAt: manifest?.updatedAt ?? null,
                state: null,
              });
            }
          } catch (manifestError) {
            // A pre-migration deployment may not have the cheap manifest RPC.
            // Fall back to one full read rather than silently hiding updates.
            manifest = undefined;
          }
        }
        remote = normalizedRemote(await loadCloudState(undefined, {
          force: Boolean(options.force) || manifest !== undefined,
          manifest,
        }));
        if (deferChangedLearningRound(reconciliation, "refresh-read")) return null;
        if (!remote.found || remote.revision <= (cloudRevision ?? -1)) {
          return remote;
        }

        const localState = app.getState();
        const merged = app.mergeStates(localState, remote.state);
        const localSignature = cloudStateSignature(localState);
        const mergedSignature = cloudStateSignature(merged);
        const remoteSignature = cloudStateSignature(remote.state);
        const needsUpload = mergedSignature !== remoteSignature;
        if (mergedSignature !== localSignature) {
          const persisted = app.replaceActiveState(merged, {
            notify: false,
            stampSync: false,
            preserveNavigation: true,
          });
          if (
            persisted === false ||
            (typeof app.isActiveStatePersisted === "function" &&
              !app.isActiveStatePersisted())
          ) {
            throw new Error("合并结果未能写入本机存储。");
          }
        }
        cloudRevision = remote.revision;
        if (pendingConflict && isGuestConflictSource(pendingConflict.localSource)) {
          pendingConflict.remote = remote;
          if (!accountDialog.hidden) renderConflictComparison();
        }
        saveSyncMeta(refreshUserId, {
          revision: remote.revision,
          dirty: needsUpload,
          lastSyncedAt: needsUpload
            ? loadSyncMeta(refreshUserId).lastSyncedAt
            : new Date().toISOString(),
        });
        setSyncStatus(
          needsUpload ? "已合并其他设备的记录，等待上传" : "已获取其他设备的更新",
          needsUpload ? "pending" : "",
        );
        if (needsUpload) scheduleSync();
        return remote;
      } catch (error) {
        if (!options.silent) {
          setSyncStatus("读取其他设备更新失败，本机记录已保留", "error");
          setMessage(error?.message ?? "读取云端记录失败。", "error");
        }
        return null;
      } finally {
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  }

  function startRefreshTimer() {
    clearInterval(refreshTimer);
    refreshTimer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      if (currentUser && !pendingConsentSession) {
        refreshFromCloud({ silent: true });
        refreshAccountProfile({ silent: true });
      }
      refreshNotifications({ silent: true });
    }, REFRESH_INTERVAL_MS);
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();
    if (!cloud || authBusy) return;

    const email = accountEmail.value.trim();
    const password = accountPassword.value;
    const normalizedInvitationCode = invitationCode.value.trim().toUpperCase();
    const registering = mode === "register";
    const recovering = mode === "recover";
    const verifying = authStep === "otp";
    const otp = accountOtp.value.replace(/\s+/g, "");
    const passwordRequired = mode === "login" ||
      (registering && !verifying) ||
      (recovering && verifying);

    if (!email) {
      setMessage("请输入有效邮箱。", "error");
      return;
    }
    if (passwordRequired && password.length < 6) {
      setMessage(recovering
        ? "请输入至少 6 位的新密码。"
        : "请输入至少 6 位密码。", "error");
      return;
    }
    if (verifying && !/^\d{6,8}$/.test(otp)) {
      setMessage("请输入邮件中的 6 位验证码。", "error");
      return;
    }
    if (
      registering &&
      !verifying &&
      (
        !registerTermsConsent.checked ||
        !registerCrossBorderConsent.checked ||
        !registerAgeConsent.checked
      )
    ) {
      setMessage("注册前需要分别确认条款、跨境处理和已满 14 周岁。", "error");
      return;
    }

    authBusy = true;
    accountSubmitButton.disabled = true;
    resendOtpButton.disabled = true;
    showPrimaryAccountView();
    setMessage(
      verifying
        ? "正在验证邮箱验证码……"
        : registering || recovering
          ? "正在发送邮箱验证码……"
          : "正在登录……",
    );

    try {
      if (verifying && registering) {
        const result = await cloud.verifySignupOtp(email, otp);
        if (!result?.session) throw new Error("验证码验证失败，请重新获取后再试。");
        if (typeof cloud.recordLegalConsents === "function") {
          await cloud.recordLegalConsents();
        }
        const registrationReceipt = result?.user?.id &&
            typeof cloud.loadRegistrationWelcome === "function"
          ? await cloud.loadRegistrationWelcome(result.user.id)
          : null;
        await establishAccountSession(result.session);
        invitationCode.value = "";
        registerTermsConsent.checked = false;
        registerCrossBorderConsent.checked = false;
        registerAgeConsent.checked = false;
        setMode("login");
        setMessage();
        showRegistrationWelcome(registrationReceipt);
      } else if (verifying && recovering) {
        const result = await cloud.verifyRecoveryOtp(email, otp);
        if (!result?.session) throw new Error("验证码验证失败，请重新获取后再试。");
        await cloud.updatePassword(password);
        await establishAccountSession(result.session);
        setMode("login");
        setMessage("密码已重设，账户已登录。");
      } else if (registering) {
        if (
          normalizedInvitationCode &&
          typeof cloud.validateInvitationCode === "function" &&
          !await cloud.validateInvitationCode(normalizedInvitationCode)
        ) {
          throw new Error("邀请码无效或已经被使用。");
        }
        const result = await cloud.signUp(email, password, normalizedInvitationCode);
        if (result?.session) {
          if (typeof cloud.recordLegalConsents === "function") {
            await cloud.recordLegalConsents();
          }
          const registrationReceipt = result?.user?.id &&
              typeof cloud.loadRegistrationWelcome === "function"
            ? await cloud.loadRegistrationWelcome(result.user.id)
            : null;
          await establishAccountSession(result.session);
          setMode("login");
          setMessage();
          showRegistrationWelcome(registrationReceipt);
        } else {
          beginOtpStep("register", email);
          setMessage("验证码已发送，请在 10 分钟内完成验证。");
        }
      } else if (recovering) {
        await cloud.sendPasswordRecoveryOtp(email);
        beginOtpStep("recover", email);
        setMessage("验证码已发送，请在 10 分钟内完成验证。");
      } else {
        const result = await cloud.signIn(email, password);
        accountPassword.value = "";
        if (result?.session) {
          await establishAccountSession(result.session);
          setMessage();
        }
      }
    } catch (error) {
      setMessage(error?.message ?? "账户操作失败。", "error");
    } finally {
      authBusy = false;
      accountSubmitButton.disabled = !cloud;
      resendOtpButton.disabled = false;
      showPrimaryAccountView();
      resumePendingFeedback();
    }
  }

  async function resendOtp() {
    if (!cloud || authBusy || authStep !== "otp" || !pendingAuth?.email) return;
    authBusy = true;
    accountSubmitButton.disabled = true;
    resendOtpButton.disabled = true;
    setMessage("正在重新发送验证码……");
    try {
      if (mode === "register") {
        await cloud.resendSignupOtp(pendingAuth.email);
      } else {
        await cloud.sendPasswordRecoveryOtp(pendingAuth.email);
      }
      pendingAuth.requestedAt = Date.now();
      setMessage("新的验证码已发送，请在 10 分钟内完成验证。");
    } catch (error) {
      setMessage(error?.message ?? "验证码发送失败，请稍后重试。", "error");
    } finally {
      authBusy = false;
      accountSubmitButton.disabled = false;
      resendOtpButton.disabled = false;
    }
  }

  async function acceptLegalConsents() {
    if (!cloud || !pendingConsentSession || consentBusy) return;
    if (
      !existingTermsConsent.checked ||
      !existingCrossBorderConsent.checked ||
      !existingAgeConsent.checked
    ) {
      setMessage("请逐项确认后继续。", "error");
      return;
    }

    consentBusy = true;
    updateLegalConsentButton();
    setMessage("正在保存你的选择……");
    const session = pendingConsentSession;
    try {
      if (typeof cloud.recordLegalConsents !== "function") {
        throw new Error("当前账户服务不支持保存隐私同意，请刷新后重试。");
      }
      await cloud.recordLegalConsents();
      pendingConsentSession = null;
      existingTermsConsent.checked = false;
      existingCrossBorderConsent.checked = false;
      existingAgeConsent.checked = false;
      await establishAccountSession(session);
      setMessage();
      resumePendingFeedback();
    } catch (error) {
      pendingConsentSession = session;
      setMessage(error?.message ?? "保存失败，云端记录尚未读取。", "error");
    } finally {
      consentBusy = false;
      updateLegalConsentButton();
      showPrimaryAccountView();
    }
  }

  async function declineLegalConsents() {
    if (!cloud || consentBusy) return;
    consentBusy = true;
    acceptLegalConsentButton.disabled = true;
    try {
      await cloud.signOut();
    } catch {
      // Local guest mode is still safe even when the remote sign-out request fails.
    }
    pendingConsentSession = null;
    clearCloudLoadCache();
    currentUser = null;
    applyAccountProfile(null);
    cloudRevision = null;
    pendingConflict = null;
    app.activateGuest({ preserveNavigation: true });
    announceAccountScope();
    await refreshNotifications({ silent: true });
    showPrimaryAccountView();
    setMessage("已退出账户，云端记录未被读取或更改。");
    consentBusy = false;
    updateLegalConsentButton();
  }

  function withoutDeletionTombstones(candidate) {
    const cleaned = JSON.parse(JSON.stringify(candidate ?? {}));
    const cleanScope = (scope) => {
      const records = scope?._sync?.records;
      if (!records || typeof records !== "object") return;
      Object.entries(records).forEach(([domain, recordOrMap]) => {
        if (!recordOrMap || typeof recordOrMap !== "object") return;
        if (Object.prototype.hasOwnProperty.call(recordOrMap, "deleted")) {
          if (recordOrMap.deleted) delete records[domain];
          return;
        }
        Object.entries(recordOrMap).forEach(([key, record]) => {
          if (record?.deleted) delete recordOrMap[key];
        });
      });
    };
    cleanScope(cleaned);
    Object.values(cleaned.bookStates ?? {}).forEach(cleanScope);
    return cleaned;
  }

  async function mergeDataOperationRecords(left, right, label, context) {
    setOperationProgress(null, `${label}：正在准备记录`);
    await new Promise((resolve) => window.setTimeout(resolve, 0));
    return app.mergeStatesAsync(left, right, ({ phase, completed, total }) => {
      if (!reconciliationScopeIsCurrent(context) ||
          app.getLearningTransactionRevision?.() !== context.learningRevision ||
          app.hasActiveLearningTransaction?.()) {
        throw new Error("账户或学习轮次已经变化，合并已暂停，未覆盖当前记录。");
      }
      if (phase === "records") {
        setOperationProgress(total > 0 ? completed / total * 100 : 100,
          `${label} ${completed}/${total} 条记录`);
      } else {
        setOperationProgress(null, `${label}：正在核对学习队列与统计数据`);
      }
    });
  }

  async function confirmLocalPersistenceOrJournal() {
    const scope = app.getActiveStorageKey();
    if (typeof app.isActiveStatePersisted === "function" && app.isActiveStatePersisted()) {
      return { persisted: true, journaled: false };
    }
    try {
      await app.flushLearningJournalBackup?.();
    } catch {
      // The status below distinguishes a durable journal from an in-memory fallback.
    }
    const status = app.getLearningJournalStorageStatus?.() ?? {};
    return {
      persisted: false,
      journaled: scope === app.getActiveStorageKey() && status.activeBackupDurable === true,
    };
  }

  async function mergeConflictStates() {
    if (!pendingConflict || !currentUser || conflictBusy) return;
    const originalConflict = pendingConflict;
    const { localState, localSource } = originalConflict;
    const reconciliation = captureReconciliationContext();
    setConflictBusy(true);
    focusDataOperationSurface();
    setDataMessage("正在合并两边的学习记录……");
    setMessage("正在合并两边的学习记录……");
    setOperationProgress(null, "正在重新读取最新云端记录");
    try {
      if (syncPromise) await syncPromise;
      const latestRemote = normalizedRemote(await loadCloudState(undefined, { force: true }));
      if (!latestRemote.found || !app.hasLearningData(latestRemote.state)) {
        throw new Error("无法重新读取最新云端记录，未执行合并或覆盖。");
      }
      const liveAccountState = app.getState();
      const accountBaseline = await mergeDataOperationRecords(
        liveAccountState,
        latestRemote.state,
        "合并账户与云端",
        reconciliation,
      );
      const safeLocalState = isGuestConflictSource(localSource)
        ? app.prepareIndependentMergeState(
          withoutDeletionTombstones(localState),
          accountBaseline,
        )
        : await mergeDataOperationRecords(localState, liveAccountState, "合并本机记录", reconciliation);
      const merged = await mergeDataOperationRecords(safeLocalState, accountBaseline, "合并两端记录", reconciliation);
      if (deferChangedLearningRound(reconciliation, "manual-merge")) {
        throw new Error("账户或学习轮次已经变化，合并已暂停，未覆盖当前记录。");
      }
      setOperationProgress(null, "正在保存合并后的本机记录");
      await new Promise((resolve) => window.setTimeout(resolve, 0));
      if (deferChangedLearningRound(reconciliation, "manual-merge-save")) {
        throw new Error("账户或学习轮次已经变化，合并已暂停，未覆盖当前记录。");
      }
      const persisted = activateAccountState(
        currentUser,
        merged,
        latestRemote.revision,
        true,
        { showAccount: false },
      );
      if (persisted === false) {
        pendingConflict = {
          ...originalConflict,
          remote: latestRemote,
        };
        throw new Error("合并结果未能写入本机存储，云端记录尚未更改。");
      }
      if (isGuestConflictSource(localSource)) rememberGuestDecision(currentUser.id);
      const result = await syncNow({ verifyPersistence: true });
      if (!result?.ok) {
        throw new Error("合并结果尚未同时写入本机和云端，请重试。");
      }
      setMessage("两边记录已合并，云端与本机新增进度均已保留。");
      setDataMessage("两边记录已合并，云端与本机新增进度均已保留。");
      setOperationProgress(100, "两端记录已合并并核验保存", "success");
      resumePendingFeedback();
    } catch (error) {
      if (!reconciliationScopeIsCurrent(reconciliation)) return;
      setMessage(error?.message ?? "合并失败，两边原记录均未删除。", "error");
      setDataMessage(error?.message ?? "合并失败，两边原记录均未删除。", "error");
      setOperationProgress(null, "合并未完成，两端原记录已保留", "error");
      if (app.getLearningTransactionRevision?.() === reconciliation.learningRevision &&
          !app.hasActiveLearningTransaction?.()) focusDataOperationSurface();
    } finally {
      setConflictBusy(false);
    }
  }

  async function openGuestRecovery() {
    if (!cloud || !currentUser || conflictBusy || pendingConsentSession) return;
    const guestState = app.getGuestState();
    if (
      !app.hasLearningData(guestState) ||
      !app.hasIndependentChanges(guestState, app.getState())
    ) {
      setMessage("本机只有较旧的游客记录，没有可恢复到当前账号的新进度。");
      showPrimaryAccountView();
      return;
    }

    recoverGuestDataButton.disabled = true;
    setMessage("正在只读核对本机保留记录与云端记录……");
    try {
      if (syncPromise) await syncPromise;
      const remote = normalizedRemote(await loadCloudState(undefined, { force: true }));
      if (!remote.found || !app.hasLearningData(remote.state)) {
        throw new Error("暂时无法读取云端学习记录，未执行恢复或覆盖。");
      }
      const accountBaseline = app.mergeStates(app.getState(), remote.state);
      if (!app.hasIndependentChanges(guestState, accountBaseline)) {
        rememberGuestDecision(currentUser.id);
        setMessage("本机游客记录早于当前账号记录，无需合并。");
        showPrimaryAccountView();
        return;
      }
      cloudRevision = remote.revision;
      pendingConflict = {
        remote: {
          ...remote,
          state: accountBaseline,
        },
        localState: guestState,
        localSource: "guest-recovery",
      };
      setMessage();
      showPrimaryAccountView();
      showFloatingDialog(accountDialog, recoverGuestDataButton);
    } catch (error) {
      setMessage(error?.message ?? "核对失败，未执行恢复或覆盖。", "error");
      showPrimaryAccountView();
    } finally {
      recoverGuestDataButton.disabled = false;
    }
  }

  async function useCloudState() {
    if (!pendingConflict || !currentUser || conflictBusy) return;
    const { remoteNeedsUpload, localSource } = pendingConflict;
    setConflictBusy(true);
    focusDataOperationSurface();
    setDataMessage("正在使用云端学习记录……");
    try {
      if (syncPromise) await syncPromise;
      const latestRemote = normalizedRemote(await loadCloudState(undefined, { force: true }));
      if (!latestRemote.found || !app.hasLearningData(latestRemote.state)) {
        throw new Error("无法重新读取最新云端记录，未执行覆盖。");
      }
      if (isGuestConflictSource(localSource)) {
        rememberGuestDecision(currentUser.id);
      }
      const nextState = isGuestConflictSource(localSource)
        ? app.mergeStates(app.getState(), latestRemote.state)
        : latestRemote.state;
      const needsUpload = Boolean(remoteNeedsUpload) ||
        cloudStateSignature(nextState) !== cloudStateSignature(latestRemote.state);
      activateAccountState(
        currentUser,
        nextState,
        latestRemote.revision,
        needsUpload,
        { showAccount: false },
      );
      if (needsUpload) await syncNow({ verifyPersistence: true });
      setMessage(isGuestConflictSource(localSource)
        ? "已忽略历史游客记录；当前账号的本机与云端进度均已保留。"
        : "已只使用云端学习记录。");
      setDataMessage(isGuestConflictSource(localSource)
        ? "已忽略历史游客记录，账户进度已保留。" : "已只使用云端学习记录。");
      resumePendingFeedback();
    } catch (error) {
      setMessage(error?.message ?? "读取云端记录失败，请稍后重试。", "error");
      setDataMessage(error?.message ?? "读取云端记录失败，请稍后重试。", "error");
      focusDataOperationSurface();
    } finally {
      setConflictBusy(false);
    }
  }

  async function useLocalState() {
    if (!pendingConflict || !currentUser || conflictBusy) return;
    const { localState, localSource, remote } = pendingConflict;
    if (isGuestConflictSource(localSource)) {
      await mergeConflictStates();
      return;
    }
    if (
      app.hasLearningData(remote?.state) &&
      !app.hasLearningData(localState)
    ) {
      setMessage(
        "空白本机记录不能覆盖已有的云端学习数据，请使用云端记录。",
        "error",
      );
      return;
    }
    setConflictBusy(true);
    focusDataOperationSurface();
    setDataMessage("正在将本机学习记录上传到云端……");
    try {
      if (isGuestConflictSource(localSource)) {
        rememberGuestDecision(currentUser.id);
      }
      activateAccountState(
        currentUser,
        localState,
        remote.revision,
        true,
        { showAccount: false },
      );
      setMessage("正在将本机学习记录上传到云端……");
      await syncNow({ replace: true });
      resumePendingFeedback();
    } catch (error) {
      setMessage(error?.message ?? "上传本机记录失败，请稍后重试。", "error");
      setDataMessage(error?.message ?? "上传本机记录失败，请稍后重试。", "error");
      focusDataOperationSurface();
    } finally {
      setConflictBusy(false);
    }
  }

  async function logout() {
    if (!cloud || !currentUser) return;
    logoutButton.disabled = true;
    await syncNow();
    try {
      await cloud.signOut();
    } catch (error) {
      setMessage(error?.message ?? "退出失败。", "error");
    }
    clearCloudLoadCache();
    currentUser = null;
    applyAccountProfile(null);
    cloudRevision = null;
    pendingConflict = null;
    pendingConsentSession = null;
    app.activateGuest({ preserveNavigation: true });
    announceAccountScope();
    await refreshNotifications({ silent: true });
    logoutButton.disabled = false;
    setMessage("已退出账户，当前恢复为游客记录。");
    showPrimaryAccountView();
  }

  async function deleteAccount() {
    if (!cloud || !currentUser || deleting) return;
    if (deleteAccountConfirmation.value.trim() !== "删除账户") {
      setMessage("请输入“删除账户”后再确认。", "error");
      deleteAccountConfirmation.focus();
      return;
    }
    deleting = true;
    confirmDeleteAccountButton.disabled = true;
    setMessage("正在删除账户……");
    const userId = currentUser.id;
    try {
      await cloud.deleteAccount();
      app.removeAccountCache(userId);
      localStorage.removeItem(syncMetaKey(userId));
      localStorage.removeItem(migrationKey(userId));
      try {
        await cloud.signOut();
      } catch {
        // The server-side deletion may invalidate the session before sign-out.
      }
      clearCloudLoadCache();
      currentUser = null;
      applyAccountProfile(null);
      cloudRevision = null;
      pendingConflict = null;
      pendingConsentSession = null;
      app.activateGuest({ preserveNavigation: true });
      announceAccountScope();
      await refreshNotifications({ silent: true });
      setMessage("账户及云端学习记录已删除。");
      showPrimaryAccountView();
    } catch (error) {
      setMessage(error?.message ?? "账户删除失败。", "error");
      showPrimaryAccountView();
    } finally {
      deleting = false;
      resetDeleteConfirmation();
    }
  }

  async function submitFeedback() {
    if (!cloud || !currentUser || pendingConsentSession || feedbackBusy) return;
    const validation = feedbackFormValidation();
    if (validation) {
      setMessage(validation.message, "error");
      validation.field.focus();
      return;
    }
    const message = buildFeedbackMessage();

    feedbackBusy = true;
    updateFeedbackSubmitState();
    setMessage("正在提交反馈……");
    try {
      await cloud.submitFeedback(
        message,
        feedbackFiles.map((entry) => entry.file),
        feedbackContextForSubmission(),
        {
          rightsConfirmed: feedbackFiles.length === 0 ||
            feedbackAttachmentRightsConsent.checked,
          aiDisclosure: feedbackFiles.length
            ? feedbackAttachmentAiDisclosure.value
            : "not_applicable",
        },
      );
      resetFeedbackForm();
      clearFeedbackRequest();
      closeAccountDialog({ preserveMessage: true });
      setMessage("反馈已提交。");
    } catch (error) {
      setMessage(error?.message ?? "反馈提交失败，请稍后重试。", "error");
    } finally {
      feedbackBusy = false;
      updateFeedbackSubmitState();
    }
  }

  function downloadStateBackup(state, options = {}) {
    const payload = {
      format: "sense-vocab-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      account: options.account ?? null,
      state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `sense-vocab-${options.label ?? "backup"}-${date}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportData() {
    downloadStateBackup(app.getState(), {
      account: currentUser?.email ?? null,
    });
    setMessage("学习数据已导出。");
    setDataMessage("学习数据已导出。");
  }

  function exportConflictLocalData() {
    if (!pendingConflict?.localState) return;
    downloadStateBackup(pendingConflict.localState, {
      account: isGuestConflictSource(pendingConflict.localSource)
        ? null
        : currentUser?.email ?? null,
      label: "local-recovery",
    });
    setMessage("本机原始记录已导出，尚未执行合并或覆盖。");
  }

  async function importData(file) {
    if (!file || conflictBusy) return;
    const scope = captureReconciliationContext();
    setConflictBusy(true);
    try {
      const parsed = JSON.parse(await file.text());
      if (scope.userId !== currentUser?.id || scope.storageKey !== app.getActiveStorageKey() ||
          scope.learningRevision !== app.getLearningTransactionRevision?.() || tutorialActive()) {
        throw new Error("账户或学习轮次已变化，未导入或覆盖任何记录。");
      }
      const importedState = parsed?.format === "sense-vocab-backup"
        ? parsed.state
        : parsed;
      if (!importedState || typeof importedState !== "object" || Array.isArray(importedState) ||
          !["bookStates", "plan", "progress", "introducedWords", "activityLog", "session"]
            .some(key => Object.prototype.hasOwnProperty.call(importedState, key))) {
        throw new Error("文件中没有有效的学习数据。");
      }
      if (app.replaceActiveState(importedState) === false) {
        throw new Error("导入记录未能完整保存，本机原记录未改动。请先导出数据，不要清除浏览器数据。");
      }
      setMessage(currentUser
        ? "数据已导入，正在同步到云端。"
        : "数据已导入当前游客记录。");
      setDataMessage(currentUser ? "数据已导入，正在同步到云端。" : "数据已导入当前游客记录。");
      if (currentUser) await syncNow({ replace: true });
    } catch (error) {
      setMessage(error?.message ?? "导入失败。", "error");
      setDataMessage(error?.message ?? "导入失败。", "error");
    } finally {
      importDataInput.value = "";
      setConflictBusy(false);
    }
  }

  async function resolvePersistedSession(options = {}) {
    if (!cloud) return null;
    if (sessionResolvePromise) return sessionResolvePromise;
    if (
      currentUser &&
      app.getActiveStorageKey() === app.accountStorageKey(currentUser.id) &&
      !options.force
    ) {
      return { user: currentUser };
    }

    accountResolutionPending = true;
    updateDataScopeStatus();
    announceBootProgress(null, "正在确认浏览器中的账户会话");
    sessionResolvePromise = (async () => {
      try {
        const session = await withAccountTimeout(
          cloud.getSession(),
          ACCOUNT_BOOTSTRAP_TIMEOUT_MS,
          "账户会话读取超时。",
        );
        sessionResolutionUncertain = false;
        if (session?.user) {
          if (
            currentUser?.id !== session.user.id ||
            app.getActiveStorageKey() !== app.accountStorageKey(session.user.id)
          ) {
            await establishAccountSession(session);
          } else {
            currentUser = session.user;
          }
          return session;
        }
        if (!currentUser) {
          app.activateGuest({ preserveNavigation: true });
          announceAccountScope();
        }
        return null;
      } catch (error) {
        sessionResolutionUncertain = true;
        if (!options.silent) {
          setMessage(
            "账户服务暂不可用；当前记录继续保存在游客空间，联网后会自动重新确认账户。",
            "error",
          );
        }
        setDataMessage(
          error?.message ?? "账户会话暂时无法确认，稍后会自动重试。",
          "error",
        );
        return null;
      } finally {
        accountResolutionPending = false;
        updateDataScopeStatus();
        sessionResolvePromise = null;
      }
    })();
    return sessionResolvePromise;
  }

  async function initializeAccount() {
    setMode("login");
    showPrimaryAccountView();
    if (!cloud) {
      applyAccountProfile(null);
      renderNotifications({ authenticated: false, unreadCount: 0, items: [] });
      announceAccountScope();
      announceAccountReady();
      return;
    }

    cloud.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" && currentUser) {
        clearCloudLoadCache();
        currentUser = null;
        sessionResolutionUncertain = false;
        applyAccountProfile(null);
        cloudRevision = null;
        pendingConflict = null;
        pendingConsentSession = null;
        app.activateGuest({ preserveNavigation: true });
        announceAccountScope();
        showPrimaryAccountView();
        refreshNotifications({ silent: true });
      }
      if (["INITIAL_SESSION", "SIGNED_IN"].includes(event) && session?.user) {
        sessionResolutionUncertain = false;
        if (event === "SIGNED_IN" && currentUser?.id === session.user.id &&
            app.getActiveStorageKey() === app.accountStorageKey(session.user.id) &&
            !pendingConsentSession) {
          currentUser = session.user;
          refreshFromCloud({ silent: true });
          refreshAccountProfile({ silent: true });
          refreshNotifications({ silent: true });
          return;
        }
        establishAccountSession(session)
          .then(() => {
            refreshAccountProfile({ silent: true });
            refreshNotifications({ silent: true });
          })
          .catch((error) => {
            setMessage(error?.message ?? "账户记录载入失败。", "error");
          });
      } else if (event === "TOKEN_REFRESHED" && session?.user) {
        sessionResolutionUncertain = false;
        if (currentUser?.id === session.user.id) {
          currentUser = session.user;
          showPrimaryAccountView();
          refreshAccountProfile({ silent: true });
          refreshNotifications({ silent: true });
        } else {
          establishAccountSession(session).catch(() => {});
        }
      }
    });

    await resolvePersistedSession({ reason: "startup", silent: true });
    if (sessionResolutionUncertain) {
      setMessage(
        "账户服务响应较慢；本机游客记录已安全保留，恢复连接后会自动重新确认账户。",
        "error",
      );
    }
    startRefreshTimer();
    if (currentUser && !pendingConflict && !pendingConsentSession) {
      announceAccountScope(currentUser);
    }
    if (!currentUser) announceAccountScope();
    announceAccountReady();
    refreshNotifications({ silent: true });
  }

  accountButton.addEventListener("click", openAccountDialog);
  closeAccountButton.addEventListener("click", closeAccountDialog);
  accountDialog.addEventListener("click", (event) => {
    if (event.target === accountDialog) closeAccountDialog();
  });
  accountLoginTab.addEventListener("click", () => setMode("login"));
  accountRegisterTab.addEventListener("click", () => setMode("register"));
  forgotPasswordButton.addEventListener("click", () => setMode("recover"));
  backToLoginButton.addEventListener("click", () => setMode("login"));
  resendOtpButton.addEventListener("click", resendOtp);
  accountForm.addEventListener("submit", handleAuthSubmit);
  [
    existingTermsConsent,
    existingCrossBorderConsent,
    existingAgeConsent,
  ].forEach((input) => {
    input.addEventListener("change", updateLegalConsentButton);
  });
  acceptLegalConsentButton.addEventListener("click", acceptLegalConsents);
  declineLegalConsentButton.addEventListener("click", declineLegalConsents);
  syncNowButton.addEventListener("click", async () => {
    if (conflictBusy) return;
    setConflictBusy(true);
    setOperationProgress(null, "正在准备同步");
    try {
      if (!currentUser) {
        await resolvePersistedSession({ reason: "manual-sync", force: true });
      }
      if (!currentUser) {
        setOperationProgress(null, "需要先登录账户", "error");
        setDataMessage("请先在设置的账户页面登录，再执行云端同步。", "error");
        return;
      }
      // syncNow performs one authoritative read and merges it before the CAS
      // write. Calling refreshFromCloud first used to download the same large
      // document twice for every manual sync.
      await syncNow({ verifyPersistence: true, refreshRemote: true });
    } finally {
      setConflictBusy(false);
    }
  });
  logoutButton.addEventListener("click", logout);
  deleteAccountButton.addEventListener("click", () => {
    accountAuthView.hidden = true;
    accountUserView.hidden = true;
    accountConflictView.hidden = true;
    accountConsentView.hidden = true;
    accountFeedbackView.hidden = true;
    accountDeleteConfirm.hidden = false;
    closeAccountButton.hidden = true;
    resetDeleteConfirmation();
    setMessage();
    deleteAccountConfirmation.focus();
  });
  cancelDeleteAccountButton.addEventListener("click", showPrimaryAccountView);
  deleteAccountConfirmation.addEventListener("input", () => {
    confirmDeleteAccountButton.disabled = deleting ||
      deleteAccountConfirmation.value.trim() !== "删除账户";
  });
  confirmDeleteAccountButton.addEventListener("click", deleteAccount);
  mergeStateButton.addEventListener("click", mergeConflictStates);
  exportConflictLocalButton.addEventListener("click", exportConflictLocalData);
  useCloudStateButton.addEventListener("click", useCloudState);
  useLocalStateButton.addEventListener("click", useLocalState);
  exportDataButton.addEventListener("click", exportData);
  importDataButton.addEventListener("click", () => importDataInput.click());
  recoverGuestDataButton.addEventListener("click", openGuestRecovery);
  compareDataButton.addEventListener("click", compareLocalCloudData);
  repairDataButton.addEventListener("click", async () => {
    if (conflictBusy) return;
    setConflictBusy(true);
    setDataMessage();
    setOperationProgress(0, "正在重建热力图与统计数据");
    try {
      const result = await app.repairDerivedData((value, completed, total) => {
        setOperationProgress(value, `正在重建数据 ${completed}/${total}`);
      });
      if (result?.persisted === false) {
        throw new Error("本机存储空间不足，修复结果尚未完整保存。请先导出学习数据，不要清除浏览器数据。");
      }
      if (currentUser) {
        saveSyncMeta(currentUser.id, { dirty: true });
        setOperationProgress(null, "正在将修复结果同步到云端");
        const syncResult = await syncNow({ verifyPersistence: true });
        if (!syncResult?.ok && !syncResult?.skipped && !syncResult?.revision) {
          throw new Error("本机数据已修复，但云端同步尚未完成，请再次点击立即同步。");
        }
      }
      const activityDates = (result?.reports ?? [])
        .reduce((sum, report) => sum + (Number(report.activityDates) || 0), 0);
      const snapshotDates = (result?.reports ?? [])
        .reduce((sum, report) => sum + (Number(report.snapshotDates) || 0), 0);
      setOperationProgress(100, "数据修复完成", "success");
      setDataMessage(
        `已按当前学习记录重建 ${activityDates} 个活动日期和 ${snapshotDates} 个统计快照。`,
      );
    } catch (error) {
      setOperationProgress(null, "数据修复未完成", "error");
      setDataMessage(error?.message ?? "数据修复失败，请稍后重试。", "error");
    } finally {
      setConflictBusy(false);
    }
  });
  closeDataComparisonButton.addEventListener("click", () => {
    dataComparison.hidden = true;
  });
  resolveDataDifferenceButton.addEventListener("click", resolveDataDifference);
  importDataInput.addEventListener("change", () => importData(importDataInput.files[0]));
  notificationsButton.addEventListener("click", openNotificationsDialog);
  closeNotificationsButton.addEventListener("click", closeNotificationsDialog);
  notificationsDialog.addEventListener("click", (event) => {
    if (event.target === notificationsDialog) closeNotificationsDialog();
  });
  closeRegistrationWelcomeButton.addEventListener("click", () => {
    hideFloatingDialog(registrationWelcomeDialog, { force: true });
  });
  registrationWelcomeDialog.addEventListener("click", (event) => {
    if (event.target === registrationWelcomeDialog) {
      hideFloatingDialog(registrationWelcomeDialog, { force: true });
    }
  });
  feedbackIssueSelect.addEventListener("change", () => {
    feedbackSenseSelect.value = "";
    feedbackMissingSense.value = "";
    renderFeedbackIssueFields();
  });
  feedbackSenseSelect.addEventListener("change", updateFeedbackSubmitState);
  feedbackMissingSense.addEventListener("input", updateFeedbackSubmitState);
  feedbackMessage.addEventListener("input", updateFeedbackSubmitState);
  feedbackAttachmentRightsConsent.addEventListener(
    "change",
    updateFeedbackSubmitState,
  );
  feedbackAttachmentAiDisclosure.addEventListener(
    "change",
    updateFeedbackSubmitState,
  );
  feedbackImageInput.addEventListener("change", async () => {
    await addFeedbackFiles(feedbackImageInput.files);
  });
  submitFeedbackButton.addEventListener("click", submitFeedback);

  window.addEventListener("sensevocab:open-feedback", (event) => {
    openFeedbackView(event.detail?.context ?? app.getCurrentWordContext());
  });

  window.addEventListener("sensevocab:open-data", () => {
    updateDataScopeStatus();
    if (sessionResolutionUncertain && cloud) {
      resolvePersistedSession({ reason: "data-page", silent: true, force: true });
    }
  });

  window.addEventListener("sensevocab:state-saved", (event) => {
    if (!currentUser || tutorialActive() || pendingConsentSession) return;
    if (event.detail?.storageKey !== app.accountStorageKey(currentUser.id)) return;
    // Only presentation/reconciliation writes explicitly marked as irrelevant
    // may bypass the dirty marker. `stampSync:false` alone is also used by
    // callers that replace local data and still need a cloud verification pass.
    if (event.detail?.syncRelevant === false) return;
    invalidateDataComparison();
    saveSyncMeta(currentUser.id, { dirty: true });
    setSyncStatus(
      event.detail?.persisted === false
        ? "本地空间已满，正在将更新保存到云端"
        : "本机有尚未同步的更新",
      "pending",
    );
    scheduleSync();
  });

  window.addEventListener("sensevocab:scope-changed", invalidateDataComparison);

  window.addEventListener("sensevocab:storage-error", (event) => {
    if (event.detail?.backupFailed) {
      if (event.detail.storageKey !== app.getActiveStorageKey()) return;
      setMessage("学习日志的备用存储也未能写入，请勿关闭页面，请立即导出学习数据。", "error");
      return;
    }
    if (!event.detail?.quotaExceeded) {
      setMessage("浏览器存储写入失败，请立即导出学习数据。", "error");
      return;
    }
    if (currentUser) {
      localQuotaWarning = true;
      setMessage(
        "浏览器本地空间已满，本次更新将优先同步到云端。请保持登录，等待状态显示“云端记录已同步”。",
        "error",
      );
      return;
    }
    setMessage(
      "浏览器本地空间已满，本次更新暂未写入本机。请先导出学习数据，再清理该网站的旧缓存。",
      "error",
    );
  });

  window.addEventListener("sensevocab:journal-durable", (event) => {
    if (event.detail?.storageKey !== app.getActiveStorageKey()) return;
    setMessage("本机普通存储已满，本轮记录已保存到备用学习日志。", "pending");
  });

  window.addEventListener("sensevocab:tutorial-finished", () => {
    if (!currentUser || pendingConsentSession) return;
    saveSyncMeta(currentUser.id, { dirty: true });
    scheduleSync();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      if (currentUser && !tutorialActive() && !app.hasActiveLearningTransaction?.()) {
        syncNow();
      }
    } else {
      if (tutorialActive()) return;
      if (!currentUser || sessionResolutionUncertain) {
        resolvePersistedSession({ reason: "visible", silent: true, force: true });
      } else {
        refreshFromCloud({ silent: true });
        refreshAccountProfile({ silent: true });
      }
      refreshNotifications({ silent: true });
    }
  });
  window.addEventListener("focus", () => {
    if (tutorialActive()) return;
    if (!currentUser || sessionResolutionUncertain) {
      resolvePersistedSession({ reason: "focus", silent: true, force: true });
    } else {
      refreshFromCloud({ silent: true });
      refreshAccountProfile({ silent: true });
    }
    refreshNotifications({ silent: true });
  });
  window.addEventListener("online", async () => {
    if (tutorialActive()) return;
    if (!currentUser || sessionResolutionUncertain) {
      await resolvePersistedSession({ reason: "online", silent: true, force: true });
    }
    if (currentUser) {
      await Promise.all([
        refreshFromCloud({ silent: true }),
        refreshAccountProfile({ silent: true }),
      ]);
      syncNow();
    }
    refreshNotifications({ silent: true });
  });
  window.addEventListener("storage", (event) => {
    if (!currentUser || tutorialActive() || event.key !== app.accountStorageKey(currentUser.id)) return;
    if (!event.newValue) return;
    if (deferChangedLearningRound(captureReconciliationContext(), "other-tab")) return;
    try {
      const incoming = typeof app.getAccountState === "function"
        ? app.getAccountState(currentUser.id)
        : (typeof app.decodeStorageValue === "function"
          ? app.decodeStorageValue(event.newValue)
          : JSON.parse(event.newValue));
      const localState = app.getState();
      const merged = app.mergeStates(localState, incoming);
      if (cloudStateSignature(merged) === cloudStateSignature(localState)) return;
      app.replaceActiveState(merged, {
        notify: false,
        stampSync: false,
        preserveNavigation: true,
      });
      saveSyncMeta(currentUser.id, { dirty: true });
      setSyncStatus("已合并另一个页面的学习记录", "pending");
      scheduleSync();
    } catch {
      // Ignore incomplete writes from another browser context.
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!registrationWelcomeDialog.hidden) {
      hideFloatingDialog(registrationWelcomeDialog, { force: true });
    } else if (!notificationsDialog.hidden) {
      closeNotificationsDialog();
    } else if (!accountDialog.hidden) {
      closeAccountDialog();
    }
  });

  if (document.documentElement.dataset.appReady === "true") {
    initializeAccount();
  } else {
    window.addEventListener("sensevocab:app-ready", initializeAccount, { once: true });
  }
})();
