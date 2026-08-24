/*
 * Shared i18n dictionary, theme/language handling, and header/nav wiring
 * used by every page (home, analysis, result, sources, history).
 * Exposes a single `window.Bawsala` namespace so page-specific scripts can
 * stay small and focused on their own page's logic.
 */
(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'bawsala-lang';
  var STORAGE_THEME_KEY = 'bawsala-theme';
  var STORAGE_TYPE_KEY = 'bawsala-selected-type';
  var STORAGE_RESULT_KEY = 'bawsala-last-result';
  var STORAGE_ENTRY_ID_KEY = 'bawsala-last-entry-id';
  var STORAGE_HISTORY_KEY = 'bawsala-analysis-history';
  var HISTORY_MAX = 20;

  var translations = {
    ar: {
      title: 'بوصلة',
      subtitle: 'مساعدك الذكي لاتخاذ القرار',
      langToggleLabel: 'EN',
      themeToggleLabelDark: 'الوضع الليلي',
      themeToggleLabelLight: 'الوضع النهاري',

      navHome: 'الرئيسية',
      navAnalysis: 'تحليل جديد',
      navHistory: 'السجل',
      mainNavAriaLabel: 'التنقل الرئيسي',
      langToggleAriaLabel: 'تبديل اللغة',
      themeToggleAriaLabel: 'تبديل الوضع الليلي والنهاري',

      pageTitleHome: 'بوصلة — مساعدك الذكي لاتخاذ القرار',
      pageTitleAnalysis: 'بوصلة — تحليل القرار',
      pageTitleResult: 'بوصلة — النتيجة',
      pageTitleSources: 'بوصلة — أساس التوصية',
      pageTitleHistory: 'بوصلة — التحليلات السابقة',

      heroKicker: 'مرحبًا بك في بوصلة 👋',
      heroTitle: 'اجعل الذكاء الاصطناعي يرتّب أفكارك قبل أن تقرر',
      heroSubtitle: 'صف قرارك، وساعدك الذكاء الاصطناعي على رؤية خياراتك بوضوح والوصول إلى توصية مبنية على أولوياتك.',
      startAnalysisCta: 'ابدأ تحليلًا جديدًا',
      viewHistoryPrompt: 'لديك تحليلات سابقة؟ عرض السجل',

      featureBalancedTitle: 'تحليل متوازن',
      featureBalancedDesc: 'يقارن الذكاء الاصطناعي كل خيار بموضوعية.',
      featureSmartTitle: 'توصية ذكية',
      featureSmartDesc: 'توصيات مبنية على عوامل التردد الخاصة بك.',
      featurePrivacyTitle: 'خصوصية أولاً',
      featurePrivacyDesc: 'بياناتك تبقى محفوظة محليًا في متصفحك فقط.',

      analysisPageTitle: 'تحليل القرار',
      analysisPageSubtitle: 'تأكد من نوع القرار، ثم صف تفاصيله لنبدأ التحليل.',
      chooseTypeLabel: 'اختر نوع القرار',
      decisionTypeGroupLabel: 'نوع التحليل',

      typeCompareTitle: 'مقارنة خيارات',
      typeCompareDesc: 'قارن بين خيارين أو أكثر',
      typeYesNoTitle: 'قرار نعم / لا',
      typeYesNoDesc: 'قيّم قرارًا واحدًا',
      typePrioritizeTitle: 'ترتيب أولويات',
      typePrioritizeDesc: 'رتّب عدة خيارات',
      typeExploreTitle: 'استكشاف حلول',
      typeExploreDesc: 'اكتشف حلولًا ممكنة',

      cmpQuestionLabel: 'سؤال القرار',
      cmpQuestionPlaceholder: 'ما الذي تحاول الاختيار بينه؟',
      optionLabel: 'الخيار',
      optionNamePlaceholder: 'اسم الخيار',
      optionDetailPlaceholder: 'تفاصيل إضافية (اختياري)',
      addOption: '+ إضافة خيار',
      removePrefix: 'إزالة',

      ynQuestionLabel: 'ما القرار الذي تفكر في اتخاذه؟',
      ynQuestionPlaceholder: 'مثال: هل أقبل عرض العمل الجديد؟',
      ynHesitationLabel: 'ما الذي يجعلك مترددًا؟ (اختياري)',
      ynHesitationPlaceholder: 'اذكر العوامل التي تجعل القرار صعبًا عليك...',
      ynYes: 'نعم',
      ynNo: 'لا',
      ynSideHint: 'سيقيّم الذكاء الاصطناعي هذا الجانب',

      prQuestionLabel: 'ما الذي تريد ترتيب أولوياته؟',
      prTopicPlaceholder: 'مثال: مشاريع الفصل الدراسي (اختياري)',
      prOrderHint: 'الترتيب الذي تكتبه لا يحدد النتيجة — سيقوم الذكاء الاصطناعي بالترتيب النهائي.',
      itemPlaceholder: 'العنصر',
      addItem: '+ إضافة عنصر',

      exProblemLabel: 'صف المشكلة',
      exProblemPlaceholder: 'اشرح الموقف الذي تحاول إيجاد حل له...',
      exGoalLabel: 'الهدف (اختياري)',
      exGoalPlaceholder: 'ما النتيجة التي تريد الوصول إليها؟',
      exConstraintsLabel: 'القيود (اختياري)',
      exConstraintsPlaceholder: 'هل توجد ميزانية، وقت، موارد، أو شروط معينة؟',

      analyzeCta: 'حلّل الآن',
      analyzingLabel: 'جاري التحليل...',
      errorQuestionTooShort: 'يرجى كتابة 3 أحرف على الأقل.',
      errorNeedTwoOptions: 'يرجى إضافة خيارين مسمّيين على الأقل.',
      errorNeedTwoItems: 'يرجى إضافة عنصرين مسمّيين على الأقل.',
      errorGeneric: 'حدث خطأ غير متوقع. حاول مرة أخرى.',
      errorNetwork: 'تعذّر الاتصال بالخادم. تحقق من اتصالك وحاول مرة أخرى.',

      summaryLabel: 'ملخص القرار',
      viewSources: 'أساس التوصية',
      exportShare: 'تصدير / مشاركة',
      exportCopied: 'تم نسخ ملخص التحليل إلى الحافظة ✓',
      exportFailed: 'تعذّر النسخ إلى الحافظة.',
      rerun: 'إعادة التحليل',
      save: 'حفظ',
      saved: 'محفوظ ✓',
      recommendationLabel: 'التوصية',
      optionAnalysisLabel: 'تحليل الخيارات',
      prosLabel: 'الإيجابيات',
      consLabel: 'السلبيات',
      challengesLabel: 'التحديات المحتملة',
      comparisonLabel: 'مقارنة الخيارات',
      priorityLabel: 'الأولوية',
      itemColLabel: 'العنصر',
      reasonLabel: 'السبب',
      justNow: 'الآن',
      demoBadge: 'نتيجة تجريبية',
      noData: 'لا توجد بيانات',
      emptyResultText: 'لا توجد نتيجة محفوظة لعرضها. جرّب إجراء تحليل جديد.',

      sourcesTitle: 'أساس التوصية والمصادر',
      sourcesSubtitle: 'العوامل التي استند إليها التحليل وأوزانها النسبية.',
      backToResult: 'العودة إلى النتيجة',
      weightHigh: 'وزن مرتفع',
      weightMedium: 'وزن متوسط',
      weightLow: 'وزن منخفض',
      noExternalSourcesNote: 'لم يتم إنشاء أي استشهادات أو مصادر خارجية لهذه النتيجة؛ هذه العوامل مبنية على وصفك للقرار وتوصية الذكاء الاصطناعي.',

      historyTitle: 'التحليلات السابقة',
      historySubtitle: 'عرض ومتابعة القرارات التي قمت بتحليلها من قبل.',
      startNewFromHistory: 'بدء تحليل جديد',
      clearAllBtn: 'حذف الكل',
      historyEmpty: 'لا توجد تحليلات محفوظة بعد.',
      confirmClearAll: 'هل أنت متأكد من حذف كل التحليلات المحفوظة؟ لا يمكن التراجع عن هذا الإجراء.',
      deleteEntryLabel: 'حذف هذا التحليل',
    },
    en: {
      title: 'Bawsala',
      subtitle: 'Your smart decision-making assistant',
      langToggleLabel: 'AR',
      themeToggleLabelDark: 'Dark mode',
      themeToggleLabelLight: 'Light mode',

      navHome: 'Home',
      navAnalysis: 'New analysis',
      navHistory: 'History',
      mainNavAriaLabel: 'Main navigation',
      langToggleAriaLabel: 'Switch language',
      themeToggleAriaLabel: 'Toggle dark and light mode',

      pageTitleHome: 'Bawsala — Your smart decision-making assistant',
      pageTitleAnalysis: 'Bawsala — Analyze your decision',
      pageTitleResult: 'Bawsala — Result',
      pageTitleSources: 'Bawsala — Recommendation basis',
      pageTitleHistory: 'Bawsala — Previous analyses',

      heroKicker: '👋 Welcome to Bawsala',
      heroTitle: 'Let AI organize your thoughts before you decide',
      heroSubtitle: 'Describe your decision and let AI help you see your options clearly and reach a recommendation grounded in your priorities.',
      startAnalysisCta: 'Start a new analysis',
      viewHistoryPrompt: 'Have previous analyses? View history',

      featureBalancedTitle: 'Balanced analysis',
      featureBalancedDesc: 'AI compares every option objectively.',
      featureSmartTitle: 'Smart recommendation',
      featureSmartDesc: 'Recommendations are based on your hesitation factors.',
      featurePrivacyTitle: 'Privacy first',
      featurePrivacyDesc: 'Your data stays saved locally in your browser only.',

      analysisPageTitle: 'Analyze your decision',
      analysisPageSubtitle: "Confirm the decision type, then describe the details to start the analysis.",
      chooseTypeLabel: 'Choose a decision type',
      decisionTypeGroupLabel: 'Decision type',

      typeCompareTitle: 'Compare options',
      typeCompareDesc: 'Compare two or more choices',
      typeYesNoTitle: 'Yes / no decision',
      typeYesNoDesc: 'Evaluate a single decision',
      typePrioritizeTitle: 'Prioritize choices',
      typePrioritizeDesc: 'Rank several options',
      typeExploreTitle: 'Explore solutions',
      typeExploreDesc: 'Discover possible solutions',

      cmpQuestionLabel: 'Decision question',
      cmpQuestionPlaceholder: "What are you trying to choose between?",
      optionLabel: 'Option',
      optionNamePlaceholder: 'Option name',
      optionDetailPlaceholder: 'Additional details (optional)',
      addOption: '+ Add option',
      removePrefix: 'Remove',

      ynQuestionLabel: 'What decision are you considering?',
      ynQuestionPlaceholder: "e.g. Should I accept the new job offer?",
      ynHesitationLabel: "What's making you hesitate? (optional)",
      ynHesitationPlaceholder: 'Note the factors that make this decision hard...',
      ynYes: 'Yes',
      ynNo: 'No',
      ynSideHint: 'AI will weigh this side',

      prQuestionLabel: 'What do you want to prioritize?',
      prTopicPlaceholder: "e.g. This semester's projects (optional)",
      prOrderHint: "The order you type doesn't decide the result — the AI produces the final ranking.",
      itemPlaceholder: 'Item',
      addItem: '+ Add item',

      exProblemLabel: 'Describe the problem',
      exProblemPlaceholder: "Explain the situation you're trying to solve...",
      exGoalLabel: 'Goal (optional)',
      exGoalPlaceholder: 'What outcome are you trying to reach?',
      exConstraintsLabel: 'Constraints (optional)',
      exConstraintsPlaceholder: 'Any budget, time, resources, or specific conditions?',

      analyzeCta: 'Analyze now',
      analyzingLabel: 'Analyzing...',
      errorQuestionTooShort: 'Please write at least 3 characters.',
      errorNeedTwoOptions: 'Please add at least two named options.',
      errorNeedTwoItems: 'Please add at least two named items.',
      errorGeneric: 'Something went wrong. Please try again.',
      errorNetwork: 'Could not reach the server. Check your connection and try again.',

      summaryLabel: 'Decision summary',
      viewSources: 'Recommendation basis',
      exportShare: 'Export / Share',
      exportCopied: 'Analysis summary copied to clipboard ✓',
      exportFailed: 'Could not copy to clipboard.',
      rerun: 'Re-run analysis',
      save: 'Save',
      saved: 'Saved ✓',
      recommendationLabel: 'Recommendation',
      optionAnalysisLabel: 'Option analysis',
      prosLabel: 'Pros',
      consLabel: 'Cons',
      challengesLabel: 'Potential challenges',
      comparisonLabel: 'Comparing your options',
      priorityLabel: 'Priority',
      itemColLabel: 'Item',
      reasonLabel: 'Reason',
      justNow: 'just now',
      demoBadge: 'Demo result',
      noData: 'No data available',
      emptyResultText: 'No saved result to show. Try running a new analysis.',

      sourcesTitle: 'Recommendation basis & sources',
      sourcesSubtitle: 'The factors this analysis weighed, and how heavily.',
      backToResult: 'Back to result',
      weightHigh: 'High weight',
      weightMedium: 'Medium weight',
      weightLow: 'Low weight',
      noExternalSourcesNote: 'No external citations or sources were generated for this result; these factors are drawn from your own description and the AI recommendation.',

      historyTitle: 'Previous analyses',
      historySubtitle: "Review and revisit decisions you've analyzed before.",
      startNewFromHistory: 'Start new analysis',
      clearAllBtn: 'Clear all',
      historyEmpty: 'No saved analyses yet.',
      confirmClearAll: 'Are you sure you want to delete all saved analyses? This cannot be undone.',
      deleteEntryLabel: 'Delete this analysis',
    }
  };

  // Wire analysisType (as sent to/received from the server) -> label key.
  var ANALYSIS_TYPE_LABEL_KEYS = {
    compare: 'typeCompareTitle',
    single: 'typeYesNoTitle',
    prioritize: 'typePrioritizeTitle',
    explore: 'typeExploreTitle'
  };

  function getStoredLang() {
    var stored = localStorage.getItem(STORAGE_LANG_KEY);
    return stored === 'en' || stored === 'ar' ? stored : 'ar';
  }

  function getStoredTheme() {
    var stored = localStorage.getItem(STORAGE_THEME_KEY);
    return stored === 'dark' || stored === 'light' ? stored : 'light';
  }

  function getStoredType() {
    var stored = localStorage.getItem(STORAGE_TYPE_KEY);
    return ['compare', 'yesno', 'prioritize', 'explore'].indexOf(stored) !== -1 ? stored : 'compare';
  }

  function setStoredType(type) {
    try {
      localStorage.setItem(STORAGE_TYPE_KEY, type);
    } catch (e) {}
  }

  function currentLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }

  function t(lang) {
    return translations[lang] || translations.ar;
  }

  var pageTitleKeys = {
    home: 'pageTitleHome',
    analysis: 'pageTitleAnalysis',
    result: 'pageTitleResult',
    sources: 'pageTitleSources',
    history: 'pageTitleHistory'
  };

  var langToggleBtn, themeToggleBtn, themeIcon, themeLabelEl;
  var languageChangeListeners = [];

  function applyLanguage(lang) {
    var dict = t(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    var pageKey = document.body.getAttribute('data-page');
    var titleKey = pageTitleKeys[pageKey];
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key === 'themeToggleLabel') {
        return;
      }
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria-label');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    localStorage.setItem(STORAGE_LANG_KEY, lang);
    applyThemeLabel(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', lang);

    languageChangeListeners.forEach(function (fn) {
      try { fn(lang); } catch (e) {}
    });
  }

  function applyThemeLabel(theme, lang) {
    if (!themeLabelEl) return;
    var dict = t(lang);
    themeLabelEl.textContent = theme === 'dark' ? dict.themeToggleLabelLight : dict.themeToggleLabelDark;
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    applyThemeLabel(theme, currentLang());
  }

  function onLanguageChange(fn) {
    languageChangeListeners.push(fn);
  }

  // Highlights the matching nav-pill item based on the current page.
  function highlightNav() {
    var activeKey = document.body.getAttribute('data-active-nav');
    document.querySelectorAll('.nav-pill [data-nav-key]').forEach(function (el) {
      var isActive = el.getAttribute('data-nav-key') === activeKey;
      el.classList.toggle('is-active', isActive);
      if (isActive) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    });
  }

  // Wires up the shared header: language/theme toggles + nav-pill highlighting.
  // Call once per page after DOM is ready.
  function initHeader() {
    langToggleBtn = document.getElementById('lang-toggle');
    themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
      themeIcon = themeToggleBtn.querySelector('.theme-icon');
      themeLabelEl = themeToggleBtn.querySelector('[data-i18n="themeToggleLabel"]');
    }

    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', function () {
        var nextLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
        applyLanguage(nextLang);
      });
    }

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', function () {
        var nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
      });
    }

    highlightNav();
    applyTheme(getStoredTheme());
    applyLanguage(getStoredLang());
  }

  function formatRelativeDate(iso, lang) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      var now = new Date();
      var diffMs = now.getTime() - d.getTime();
      var diffDays = Math.round(diffMs / 86400000);

      if (diffDays <= 0) {
        var diffHours = Math.round(diffMs / 3600000);
        if (diffHours < 1) return t(lang).justNow;
      }

      if (typeof Intl !== 'undefined' && Intl.RelativeTimeFormat && Math.abs(diffDays) < 30) {
        var rtf = new Intl.RelativeTimeFormat(lang === 'ar' ? 'ar' : 'en', { numeric: 'auto' });
        return rtf.format(-diffDays, 'day');
      }

      return d.toLocaleDateString(lang === 'ar' ? 'ar' : 'en');
    } catch (e) {
      return '';
    }
  }

  function isStringArray(value) {
    return Array.isArray(value) && value.every(function (item) { return typeof item === 'string'; });
  }

  function isValidHistoryEntry(entry) {
    return !!entry
      && typeof entry === 'object'
      && typeof entry.id === 'string' && entry.id
      && typeof entry.decision === 'string'
      && typeof entry.analysisType === 'string'
      && typeof entry.savedAt === 'string'
      && typeof entry.isMock === 'boolean'
      && entry.input && typeof entry.input === 'object'
      && entry.result && typeof entry.result === 'object';
  }

  function readHistory() {
    try {
      var raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isValidHistoryEntry);
    } catch (e) {
      return [];
    }
  }

  function writeHistory(list) {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(list.slice(0, HISTORY_MAX)));
    } catch (e) {
      // storage unavailable or full: skip saving history rather than breaking the flow
    }
  }

  function saveHistoryEntry(input, result) {
    var entry = {
      id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8),
      decision: input.decision,
      analysisType: result.analysisType,
      language: input.language,
      isMock: !!result.isMock,
      savedAt: new Date().toISOString(),
      input: input,
      result: result
    };
    var history = readHistory();
    history.unshift(entry);
    writeHistory(history);
    return entry;
  }

  function getStoredResult() {
    try {
      var raw = sessionStorage.getItem(STORAGE_RESULT_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      if (!parsed.input || typeof parsed.input !== 'object') return null;
      if (!parsed.result || typeof parsed.result !== 'object') return null;
      if (typeof parsed.result.summary !== 'string') return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function setStoredResult(input, result) {
    try {
      sessionStorage.setItem(STORAGE_RESULT_KEY, JSON.stringify({ input: input, result: result }));
    } catch (e) {
      // sessionStorage unavailable: result.html will show the empty state
    }
  }

  function setStoredEntryId(id) {
    try {
      sessionStorage.setItem(STORAGE_ENTRY_ID_KEY, id);
    } catch (e) {}
  }

  function getStoredEntryId() {
    try {
      return sessionStorage.getItem(STORAGE_ENTRY_ID_KEY);
    } catch (e) {
      return null;
    }
  }

  function deleteHistoryEntry(id) {
    var list = readHistory().filter(function (entry) { return entry.id !== id; });
    writeHistory(list);
  }

  function getTypeLabel(wireType, lang) {
    var key = ANALYSIS_TYPE_LABEL_KEYS[wireType];
    return key ? t(lang)[key] : wireType;
  }

  /*
   * Builds the generic {kind:'list'|'cards'|'table', title, ...} sections the
   * result page renders, from the real backend response shape
   * ({ summary, results[], comparison, recommendation }). Keeping this in one
   * place means result.html's markup never needs to branch on analysisType.
   */
  function buildResultSections(wireType, apiResult, lang) {
    var dict = t(lang);
    var results = Array.isArray(apiResult.results) ? apiResult.results : [];
    var sections = [];

    function bulletsFor(item) {
      var bullets = [];
      (item.pros || []).forEach(function (text) { bullets.push({ text: text, tone: 'pro' }); });
      (item.cons || []).forEach(function (text) { bullets.push({ text: text, tone: 'con' }); });
      (item.challenges || []).forEach(function (text) { bullets.push({ text: text, tone: 'neutral' }); });
      return bullets;
    }

    if (wireType === 'compare' || wireType === 'explore') {
      sections.push({
        kind: 'cards',
        title: dict.optionAnalysisLabel,
        cards: results.map(function (item) {
          return { name: item.option || dict.noData, hasScore: false, bullets: bulletsFor(item) };
        })
      });
      if (typeof apiResult.comparison === 'string' && apiResult.comparison) {
        sections.push({ kind: 'list', title: dict.comparisonLabel, items: [{ text: apiResult.comparison, tone: 'neutral' }] });
      }
    } else if (wireType === 'prioritize') {
      var ranked = results.slice().sort(function (a, b) {
        var ra = typeof a.rank === 'number' ? a.rank : 999;
        var rb = typeof b.rank === 'number' ? b.rank : 999;
        return ra - rb;
      });
      sections.push({
        kind: 'table',
        title: dict.comparisonLabel,
        head: [dict.priorityLabel, dict.itemColLabel, dict.reasonLabel],
        rows: ranked.map(function (item, i) {
          var rank = typeof item.rank === 'number' ? item.rank : i + 1;
          return { cells: ['#' + rank, item.option || dict.noData, item.reasoning || ''] };
        })
      });
    } else {
      // single / yes-no: one result item, shown as three plain lists.
      var item = results[0] || {};
      if ((item.pros || []).length) sections.push({ kind: 'list', title: dict.prosLabel, items: item.pros.map(function (text) { return { text: text, tone: 'pro' }; }) });
      if ((item.cons || []).length) sections.push({ kind: 'list', title: dict.consLabel, items: item.cons.map(function (text) { return { text: text, tone: 'con' }; }) });
      if ((item.challenges || []).length) sections.push({ kind: 'list', title: dict.challengesLabel, items: item.challenges.map(function (text) { return { text: text, tone: 'neutral' }; }) });
    }

    return sections;
  }

  // Derives a qualitative weight for each recommendation reason: earlier
  // reasons are treated as more heavily weighted (the AI states its strongest
  // point first). No numeric scoring is fabricated beyond that ordering.
  function buildSourceFactors(apiResult, lang) {
    var dict = t(lang);
    var reasons = isStringArray(apiResult.recommendation && apiResult.recommendation.reasons)
      ? apiResult.recommendation.reasons
      : [];
    return reasons.map(function (reason, i) {
      var weight = i === 0 ? dict.weightHigh : (i === 1 ? dict.weightMedium : dict.weightLow);
      return { explanation: reason, weight: weight };
    });
  }

  window.Bawsala = {
    STORAGE_LANG_KEY: STORAGE_LANG_KEY,
    STORAGE_THEME_KEY: STORAGE_THEME_KEY,
    STORAGE_TYPE_KEY: STORAGE_TYPE_KEY,
    STORAGE_RESULT_KEY: STORAGE_RESULT_KEY,
    STORAGE_HISTORY_KEY: STORAGE_HISTORY_KEY,
    translations: translations,
    t: t,
    currentLang: currentLang,
    getStoredLang: getStoredLang,
    getStoredTheme: getStoredTheme,
    getStoredType: getStoredType,
    setStoredType: setStoredType,
    applyLanguage: applyLanguage,
    applyTheme: applyTheme,
    onLanguageChange: onLanguageChange,
    initHeader: initHeader,
    formatRelativeDate: formatRelativeDate,
    isStringArray: isStringArray,
    readHistory: readHistory,
    writeHistory: writeHistory,
    saveHistoryEntry: saveHistoryEntry,
    getStoredResult: getStoredResult,
    setStoredResult: setStoredResult,
    setStoredEntryId: setStoredEntryId,
    getStoredEntryId: getStoredEntryId,
    deleteHistoryEntry: deleteHistoryEntry,
    getTypeLabel: getTypeLabel,
    buildResultSections: buildResultSections,
    buildSourceFactors: buildSourceFactors,
    HISTORY_MAX: HISTORY_MAX
  };
})();
