(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'bawsala-lang';
  var STORAGE_THEME_KEY = 'bawsala-theme';
  var STORAGE_RESULT_KEY = 'bawsala-last-result';

  var translations = {
    ar: {
      title: 'بوصلة',
      subtitle: 'مساعدك الذكي لاتخاذ القرار',
      langToggleLabel: 'English',
      themeToggleLabelDark: 'الوضع الليلي',
      themeToggleLabelLight: 'الوضع النهاري',
      pageTitle: 'بوصلة — النتيجة',
      decisionHeading: 'القرار',
      resultsHeading: 'النتيجة',
      mockBadge: 'نتيجة تجريبية',
      recommendationHeading: 'التوصية',
      backHomeBtn: 'العودة للرئيسية',
      newAnalysisBtn: 'تحليل جديد',
      previousAnalysesBtn: 'التحليلات السابقة',
      emptyResultText: 'لا توجد نتيجة محفوظة لعرضها. جرّب إجراء تحليل جديد.',
      noData: 'لا توجد بيانات'
    },
    en: {
      title: 'Bawsala',
      subtitle: 'Your smart decision-making assistant',
      langToggleLabel: 'العربية',
      themeToggleLabelDark: 'Dark mode',
      themeToggleLabelLight: 'Light mode',
      pageTitle: 'Bawsala — Result',
      decisionHeading: 'Decision',
      resultsHeading: 'Result',
      mockBadge: 'Demo result',
      recommendationHeading: 'Recommendation',
      backHomeBtn: 'Back to home',
      newAnalysisBtn: 'New analysis',
      previousAnalysesBtn: 'Previous analyses',
      emptyResultText: 'No saved result to show. Try running a new analysis.',
      noData: 'No data available'
    }
  };

  var langToggleBtn = document.getElementById('lang-toggle');
  var themeToggleBtn = document.getElementById('theme-toggle');
  var themeIcon = themeToggleBtn.querySelector('.theme-icon');
  var themeLabelEl = themeToggleBtn.querySelector('[data-i18n="themeToggleLabel"]');

  var resultsSection = document.getElementById('results-section');
  var emptyState = document.getElementById('empty-state');
  var mockBadge = document.getElementById('mock-badge');
  var resultsDecision = document.getElementById('results-decision');
  var resultsSummary = document.getElementById('results-summary');
  var resultsList = document.getElementById('results-list');
  var resultsComparison = document.getElementById('results-comparison');
  var recommendationText = document.getElementById('recommendation-text');
  var recommendationReasons = document.getElementById('recommendation-reasons');
  var advisoryNote = document.getElementById('advisory-note');

  var backHomeBtn = document.getElementById('back-home-btn');
  var newAnalysisBtn = document.getElementById('new-analysis-btn');
  var historyBtn = document.getElementById('history-btn');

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
  });

  themeToggleBtn.addEventListener('click', function () {
    var nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  function isStringArray(value) {
    return Array.isArray(value) && value.every(function (item) { return typeof item === 'string'; });
  }

  function getStoredResult() {
    try {
      var raw = sessionStorage.getItem(STORAGE_RESULT_KEY);
      if (!raw) {
        return null;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') {
        return null;
      }
      if (!parsed.input || typeof parsed.input !== 'object') {
        return null;
      }
      if (!parsed.result || typeof parsed.result !== 'object') {
        return null;
      }
      if (typeof parsed.result.summary !== 'string') {
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function appendResultItem(item, fallback) {
    if (!item || typeof item !== 'object') {
      return;
    }

    var card = document.createElement('div');
    card.className = 'result-item';

    var title = document.createElement('h3');
    title.className = 'result-item-title';
    title.textContent = (typeof item.option === 'string' && item.option) ? item.option : fallback;
    card.appendChild(title);

    if (typeof item.rank === 'number') {
      var rankEl = document.createElement('p');
      rankEl.className = 'result-item-rank';
      rankEl.textContent = '#' + item.rank;
      card.appendChild(rankEl);
    }

    if (typeof item.reasoning === 'string' && item.reasoning) {
      var reasoningEl = document.createElement('p');
      reasoningEl.textContent = item.reasoning;
      card.appendChild(reasoningEl);
    }

    ['pros', 'cons', 'challenges'].forEach(function (key) {
      if (Array.isArray(item[key]) && item[key].length > 0) {
        var listEl = document.createElement('ul');
        listEl.className = 'result-item-' + key;
        item[key].forEach(function (text) {
          if (typeof text === 'string') {
            var li = document.createElement('li');
            li.textContent = text;
            listEl.appendChild(li);
          }
        });
        card.appendChild(listEl);
      }
    });

    resultsList.appendChild(card);
  }

  function renderResult(stored) {
    var lang = currentLang();
    var fallback = translations[lang].noData;
    var input = stored.input;
    var data = stored.result;

    resultsDecision.textContent = (typeof input.decision === 'string' && input.decision) ? input.decision : fallback;
    resultsSummary.textContent = data.summary ? data.summary : fallback;

    resultsList.textContent = '';
    var items = Array.isArray(data.results) ? data.results : [];
    if (items.length > 0) {
      items.forEach(function (item) { appendResultItem(item, fallback); });
    } else {
      var emptyItem = document.createElement('p');
      emptyItem.textContent = fallback;
      resultsList.appendChild(emptyItem);
    }

    if (typeof data.comparison === 'string' && data.comparison) {
      resultsComparison.textContent = data.comparison;
      resultsComparison.classList.remove('is-hidden');
    } else {
      resultsComparison.textContent = '';
      resultsComparison.classList.add('is-hidden');
    }

    var recommendation = (data.recommendation && typeof data.recommendation === 'object') ? data.recommendation : {};
    recommendationText.textContent = (typeof recommendation.text === 'string' && recommendation.text) ? recommendation.text : fallback;

    recommendationReasons.textContent = '';
    var reasons = isStringArray(recommendation.reasons) ? recommendation.reasons : [];
    if (reasons.length > 0) {
      reasons.forEach(function (reason) {
        var li = document.createElement('li');
        li.textContent = reason;
        recommendationReasons.appendChild(li);
      });
    } else {
      var emptyReason = document.createElement('li');
      emptyReason.textContent = fallback;
      recommendationReasons.appendChild(emptyReason);
    }

    advisoryNote.textContent = (typeof data.advisoryNote === 'string' && data.advisoryNote) ? data.advisoryNote : fallback;
    mockBadge.hidden = !data.isMock;

    resultsSection.classList.remove('is-hidden');
    emptyState.classList.add('is-hidden');
  }

  function showEmptyState() {
    resultsSection.classList.add('is-hidden');
    emptyState.classList.remove('is-hidden');
  }

  backHomeBtn.addEventListener('click', function () {
    window.location.href = 'index.html';
  });

  newAnalysisBtn.addEventListener('click', function () {
    window.location.href = 'index.html';
  });

  historyBtn.addEventListener('click', function () {
    window.location.href = 'history.html';
  });

  applyTheme(getStoredTheme());
  applyLanguage(getStoredLang());

  var storedResult = getStoredResult();
  if (storedResult) {
    renderResult(storedResult);
  } else {
    showEmptyState();
  }
})();
