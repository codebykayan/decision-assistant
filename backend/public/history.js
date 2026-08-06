(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'bawsala-lang';
  var STORAGE_THEME_KEY = 'bawsala-theme';
  var STORAGE_RESULT_KEY = 'bawsala-last-result';
  var STORAGE_HISTORY_KEY = 'bawsala-analysis-history';
  var HISTORY_MAX = 20;

  var translations = {
    ar: {
      title: 'بوصلة',
      subtitle: 'مساعدك الذكي لاتخاذ القرار',
      langToggleLabel: 'EN',
      themeToggleLabelDark: 'الوضع الليلي',
      themeToggleLabelLight: 'الوضع النهاري',
      pageTitle: 'بوصلة — التحليلات السابقة',
      crumbHome: 'الرئيسية',
      crumbHistory: 'التحليلات السابقة',
      startNewFromHistory: 'بدء تحليل جديد',
      historyHeading: 'التحليلات السابقة',
      clearAllBtn: 'حذف الكل',
      historyEmpty: 'لا توجد تحليلات محفوظة بعد.',
      openBtn: 'فتح',
      deleteBtn: 'حذف',
      realBadge: 'نتيجة حقيقية',
      demoBadge: 'نتيجة تجريبية',
      confirmClearAll: 'هل أنت متأكد من حذف كل التحليلات المحفوظة؟ لا يمكن التراجع عن هذا الإجراء.',
      compareTitle: 'قارن بين خيارات',
      evaluateTitle: 'قيّم خيارًا واحدًا',
      prioritizeTitle: 'رتّب حسب الأهمية',
      exploreTitle: 'استكشف أفكارًا',
      navHistory: 'التحليلات السابقة',
      navNew: 'تحليل جديد'
    },
    en: {
      title: 'Bawsala',
      subtitle: 'Your smart decision-making assistant',
      langToggleLabel: 'AR',
      themeToggleLabelDark: 'Dark mode',
      themeToggleLabelLight: 'Light mode',
      pageTitle: 'Bawsala — Previous analyses',
      crumbHome: 'Home',
      crumbHistory: 'Previous analyses',
      startNewFromHistory: 'Start new analysis',
      historyHeading: 'Previous analyses',
      clearAllBtn: 'Clear all',
      historyEmpty: 'No saved analyses yet.',
      openBtn: 'Open',
      deleteBtn: 'Delete',
      realBadge: 'Real result',
      demoBadge: 'Demo result',
      confirmClearAll: 'Are you sure you want to delete all saved analyses? This cannot be undone.',
      compareTitle: 'Compare options',
      evaluateTitle: 'Evaluate one option',
      prioritizeTitle: 'Prioritize',
      exploreTitle: 'Explore ideas',
      navHistory: 'Previous analyses',
      navNew: 'New analysis'
    }
  };

  var ANALYSIS_TYPE_LABEL_KEYS = {
    compare: 'compareTitle',
    single: 'evaluateTitle',
    prioritize: 'prioritizeTitle',
    explore: 'exploreTitle'
  };

  var langToggleBtn = document.getElementById('lang-toggle');
  var themeToggleBtn = document.getElementById('theme-toggle');
  var themeIcon = themeToggleBtn.querySelector('.theme-icon');
  var themeLabelEl = themeToggleBtn.querySelector('[data-i18n="themeToggleLabel"]');

  var clearAllBtn = document.getElementById('clear-all-btn');
  var historyEmptyEl = document.getElementById('history-empty');
  var historyListEl = document.getElementById('history-list');

  function getStoredLang() {
    var stored = localStorage.getItem(STORAGE_LANG_KEY);
    return stored === 'en' || stored === 'ar' ? stored : 'ar';
  }

  function getStoredTheme() {
    var stored = localStorage.getItem(STORAGE_THEME_KEY);
    return stored === 'dark' || stored === 'light' ? stored : 'light';
  }

  function currentLang() {
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }

  function applyLanguage(lang) {
    var dict = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key === 'themeToggleLabel') {
        return;
      }
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    localStorage.setItem(STORAGE_LANG_KEY, lang);
    applyThemeLabel(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', lang);
  }

  function applyThemeLabel(theme, lang) {
    var dict = translations[lang];
    themeLabelEl.textContent = theme === 'dark' ? dict.themeToggleLabelLight : dict.themeToggleLabelDark;
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggleBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    applyThemeLabel(theme, currentLang());
  }

  langToggleBtn.addEventListener('click', function () {
    var nextLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
    applyLanguage(nextLang);
    renderList();
  });

  themeToggleBtn.addEventListener('click', function () {
    var nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  function isValidEntry(entry) {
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
      if (!raw) {
        return [];
      }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(isValidEntry);
    } catch (e) {
      return [];
    }
  }

  function writeHistory(list) {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(list.slice(0, HISTORY_MAX)));
    } catch (e) {
      // storage unavailable or full: nothing more we can safely do
    }
  }

  function formatDateTime(iso, lang) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) {
        return '';
      }
      return d.toLocaleString(lang === 'ar' ? 'ar' : 'en');
    } catch (e) {
      return '';
    }
  }

  function buildHistoryItem(entry, lang) {
    var li = document.createElement('li');
    li.className = 'history-item';

    var main = document.createElement('div');
    main.className = 'history-item-main';

    var topRow = document.createElement('div');
    topRow.className = 'history-item-top';

    var typeKey = ANALYSIS_TYPE_LABEL_KEYS[entry.analysisType];
    var typeLabel = typeKey ? translations[lang][typeKey] : entry.analysisType;
    var typeBadgeEl = document.createElement('span');
    typeBadgeEl.className = 'badge';
    typeBadgeEl.textContent = typeLabel;
    topRow.appendChild(typeBadgeEl);

    var statusLabel = entry.isMock ? translations[lang].demoBadge : translations[lang].realBadge;
    var statusBadgeEl = document.createElement('span');
    statusBadgeEl.className = 'badge';
    statusBadgeEl.textContent = statusLabel;
    topRow.appendChild(statusBadgeEl);

    var dateLabel = formatDateTime(entry.savedAt, lang);
    if (dateLabel) {
      var dateEl = document.createElement('span');
      dateEl.className = 'history-item-date';
      dateEl.textContent = dateLabel;
      topRow.appendChild(dateEl);
    }

    main.appendChild(topRow);

    var decisionEl = document.createElement('p');
    decisionEl.className = 'history-item-decision';
    decisionEl.textContent = entry.decision;
    main.appendChild(decisionEl);

    li.appendChild(main);

    var actions = document.createElement('div');
    actions.className = 'history-item-actions';

    var openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'control-btn';
    openBtn.textContent = translations[lang].openBtn;
    openBtn.addEventListener('click', function () {
      openEntry(entry);
    });
    actions.appendChild(openBtn);

    var deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'control-btn';
    deleteBtn.textContent = translations[lang].deleteBtn;
    deleteBtn.addEventListener('click', function () {
      deleteEntry(entry.id);
    });
    actions.appendChild(deleteBtn);

    li.appendChild(actions);
    return li;
  }

  function openEntry(entry) {
    try {
      sessionStorage.setItem(STORAGE_RESULT_KEY, JSON.stringify({ input: entry.input, result: entry.result }));
    } catch (e) {
      // sessionStorage unavailable: result.html will show its own empty state
    }
    window.location.href = 'result.html';
  }

  function deleteEntry(id) {
    var list = readHistory().filter(function (entry) { return entry.id !== id; });
    writeHistory(list);
    renderList();
  }

  function renderList() {
    var lang = currentLang();
    var list = readHistory();

    historyListEl.textContent = '';

    if (list.length === 0) {
      historyEmptyEl.classList.remove('is-hidden');
      clearAllBtn.hidden = true;
      return;
    }

    historyEmptyEl.classList.add('is-hidden');
    clearAllBtn.hidden = false;

    list.forEach(function (entry) {
      historyListEl.appendChild(buildHistoryItem(entry, lang));
    });
  }

  clearAllBtn.addEventListener('click', function () {
    var lang = currentLang();
    if (window.confirm(translations[lang].confirmClearAll)) {
      writeHistory([]);
      renderList();
    }
  });

  applyTheme(getStoredTheme());
  applyLanguage(getStoredLang());
  renderList();
})();
