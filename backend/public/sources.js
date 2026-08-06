(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'bawsala-lang';
  var STORAGE_THEME_KEY = 'bawsala-theme';
  var STORAGE_RESULT_KEY = 'bawsala-last-result';

  var translations = {
    ar: {
      title: 'بوصلة',
      subtitle: 'مساعدك الذكي لاتخاذ القرار',
      langToggleLabel: 'EN',
      themeToggleLabelDark: 'الوضع الليلي',
      themeToggleLabelLight: 'الوضع النهاري',
      pageTitle: 'بوصلة — الأدلة والمصادر',
      crumbHome: 'الرئيسية',
      crumbResult: 'النتيجة',
      crumbSources: 'الأدلة والمصادر',
      backResultBtn: 'العودة إلى النتيجة',
      sourcesHeading: 'الأدلة والمصادر',
      sourcesExplanation: 'توضح هذه الصفحة الأسباب والعوامل التي استند إليها التحليل في توصيته، وليست روابط أو مصادر خارجية من الإنترنت.',
      decisionHeading: 'القرار',
      analysisTypeHeading: 'نوع التحليل',
      factorsHeading: 'عوامل التردد',
      noFactorsText: 'لم يتم تحديد أي عوامل تردد لهذا التحليل.',
      recommendationHeading: 'التوصية',
      evidenceHeading: 'الأدلة الداعمة للتوصية',
      noExternalSourcesNote: 'لم يتم إنشاء أي استشهادات أو مصادر خارجية لهذه النتيجة.',
      emptyResultText: 'لا توجد نتيجة محفوظة لعرضها. جرّب إجراء تحليل جديد.',
      noData: 'لا توجد بيانات',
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
      pageTitle: 'Bawsala — Sources',
      crumbHome: 'Home',
      crumbResult: 'Result',
      crumbSources: 'Sources',
      backResultBtn: 'Back to result',
      sourcesHeading: 'Sources',
      sourcesExplanation: 'This page shows the reasoning and factors the analysis relied on for its recommendation — not external web links or sources.',
      decisionHeading: 'Decision',
      analysisTypeHeading: 'Analysis type',
      factorsHeading: 'Decision factors',
      noFactorsText: 'No hesitation factors were specified for this analysis.',
      recommendationHeading: 'Recommendation',
      evidenceHeading: 'Evidence behind the recommendation',
      noExternalSourcesNote: 'No external citations or sources were generated for this result.',
      emptyResultText: 'No saved result to show. Try running a new analysis.',
      noData: 'No data available',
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

  var sourcesSection = document.getElementById('sources-section');
  var emptyState = document.getElementById('empty-state');
  var sourcesDecision = document.getElementById('sources-decision');
  var sourcesAnalysisType = document.getElementById('sources-analysis-type');
  var sourcesFactors = document.getElementById('sources-factors');
  var sourcesRecommendationText = document.getElementById('sources-recommendation-text');
  var sourcesReasons = document.getElementById('sources-reasons');
  var backResultBtn = document.getElementById('back-result-btn');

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
    renderSources();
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

  function renderSources() {
    var stored = getStoredResult();
    if (!stored) {
      sourcesSection.classList.add('is-hidden');
      emptyState.classList.remove('is-hidden');
      return;
    }

    var lang = currentLang();
    var dict = translations[lang];
    var fallback = dict.noData;
    var input = stored.input;
    var data = stored.result;

    sourcesDecision.textContent = (typeof input.decision === 'string' && input.decision) ? input.decision : fallback;

    var typeKey = ANALYSIS_TYPE_LABEL_KEYS[data.analysisType] || ANALYSIS_TYPE_LABEL_KEYS[input.analysisType];
    sourcesAnalysisType.textContent = typeKey ? dict[typeKey] : fallback;

    sourcesFactors.textContent = '';
    var factors = isStringArray(input.factors) ? input.factors : [];
    if (factors.length > 0) {
      factors.forEach(function (factor) {
        var chip = document.createElement('li');
        chip.className = 'chip';
        var label = document.createElement('span');
        label.textContent = factor;
        chip.appendChild(label);
        sourcesFactors.appendChild(chip);
      });
    } else {
      var noFactors = document.createElement('li');
      noFactors.textContent = dict.noFactorsText;
      sourcesFactors.appendChild(noFactors);
    }

    var recommendation = (data.recommendation && typeof data.recommendation === 'object') ? data.recommendation : {};
    sourcesRecommendationText.textContent = (typeof recommendation.text === 'string' && recommendation.text) ? recommendation.text : fallback;

    sourcesReasons.textContent = '';
    var reasons = isStringArray(recommendation.reasons) ? recommendation.reasons : [];
    if (reasons.length > 0) {
      reasons.forEach(function (reason) {
        var li = document.createElement('li');
        li.textContent = reason;
        sourcesReasons.appendChild(li);
      });
    } else {
      var emptyReason = document.createElement('li');
      emptyReason.textContent = fallback;
      sourcesReasons.appendChild(emptyReason);
    }

    sourcesSection.classList.remove('is-hidden');
    emptyState.classList.add('is-hidden');
  }

  backResultBtn.addEventListener('click', function () {
    window.location.href = 'result.html';
  });

  applyTheme(getStoredTheme());
  applyLanguage(getStoredLang());
  renderSources();
})();
