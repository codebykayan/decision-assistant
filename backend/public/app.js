(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'bawsala-lang';
  var STORAGE_THEME_KEY = 'bawsala-theme';

  var translations = {
    ar: {
      title: 'بوصلة',
      subtitle: 'مساعدك الذكي لاتخاذ القرار',
      langToggleLabel: 'EN',
      themeToggleLabelDark: 'الوضع الليلي',
      themeToggleLabelLight: 'الوضع النهاري',
      pageTitle: 'بوصلة — مساعدك الذكي لاتخاذ القرار',
      crumbHome: 'الرئيسية',
      welcomeGreeting: 'مرحبًا بك 👋',
      welcomeDesc: 'اكتب قرارك، اختر نوع التحليل، ودعنا نساعدك على رؤية الصورة كاملة.',
      decisionHeading: 'القرار',
      decisionLabel: 'ما القرار الذي تفكر فيه؟',
      decisionPlaceholder: 'مثال: هل أقبل عرض العمل الجديد؟',
      analysisHeading: 'نوع التحليل',
      compareTitle: 'قارن بين خيارات',
      compareDesc: 'قارن بين خيارين أو أكثر بشكل موضوعي',
      evaluateTitle: 'قيّم خيارًا واحدًا',
      evaluateDesc: 'حلّل قرارًا واحدًا بنعم أو لا',
      prioritizeTitle: 'رتّب حسب الأهمية',
      prioritizeDesc: 'رتّب عدة خيارات حسب أولويتك',
      exploreTitle: 'استكشف أفكارًا',
      exploreDesc: 'احصل على اقتراحات لحلول ممكنة',
      factorsHeading: 'عوامل التردد',
      factorInputLabel: 'أضف عامل تردد',
      factorPlaceholder: 'مثال: الراتب',
      addFactorBtn: '+ إضافة عامل',
      removeFactorLabel: 'إزالة',
      analyzeBtn: 'حلّل القرار',
      disclaimer: 'هذا التحليل استشاري فقط، والقرار النهائي يبقى لك.',
      optionsHeading: 'الخيارات',
      optionsHintCompare: 'أضف خيارين على الأقل للمقارنة بينهما.',
      optionsHintPrioritize: 'أضف عنصرين على الأقل لترتيبهما حسب الأهمية.',
      optionInputLabel: 'أضف خيارًا',
      optionPlaceholder: 'مثال: الخيار الأول',
      addOptionBtn: '+ إضافة خيار',
      analyzingLabel: 'جارٍ التحليل...',
      errorSelectType: 'يرجى اختيار نوع التحليل أولاً.',
      errorDecisionTooShort: 'يرجى كتابة القرار (3 أحرف على الأقل).',
      errorNeedTwoOptions: 'يرجى إضافة خيارين على الأقل لهذا النوع من التحليل.',
      errorGeneric: 'حدث خطأ غير متوقع. حاول مرة أخرى.',
      errorNetwork: 'تعذّر الاتصال بالخادم. تحقق من اتصالك وحاول مرة أخرى.',
      navHistory: 'التحليلات السابقة',
      navNew: 'تحليل جديد',
      featureBalancedTitle: 'تحليل متوازن',
      featureBalancedDesc: 'يقارن الذكاء الاصطناعي كل خيار بموضوعية.',
      featureSmartTitle: 'توصية ذكية',
      featureSmartDesc: 'توصيات مبنية على عوامل التردد الخاصة بك.',
      featurePrivacyTitle: 'خصوصية أولاً',
      featurePrivacyDesc: 'بياناتك تبقى محفوظة محليًا في متصفحك فقط.',
      viewHistoryPrompt: 'لديك تحليلات سابقة؟ عرض السجل'
    },
    en: {
      title: 'Bawsala',
      subtitle: 'Your smart decision-making assistant',
      langToggleLabel: 'AR',
      themeToggleLabelDark: 'Dark mode',
      themeToggleLabelLight: 'Light mode',
      pageTitle: 'Bawsala — Your smart decision-making assistant',
      crumbHome: 'Home',
      welcomeGreeting: 'Welcome 👋',
      welcomeDesc: 'Write your decision, pick an analysis type, and let us help you see the full picture.',
      decisionHeading: 'Decision',
      decisionLabel: 'What decision are you thinking about?',
      decisionPlaceholder: 'e.g. Should I accept the new job offer?',
      analysisHeading: 'Analysis type',
      compareTitle: 'Compare options',
      compareDesc: 'Objectively compare two or more options',
      evaluateTitle: 'Evaluate one option',
      evaluateDesc: 'Analyze a single yes/no decision',
      prioritizeTitle: 'Prioritize',
      prioritizeDesc: 'Rank several options by your priorities',
      exploreTitle: 'Explore ideas',
      exploreDesc: 'Get suggestions for possible solutions',
      factorsHeading: 'Decision factors',
      factorInputLabel: 'Add a hesitation factor',
      factorPlaceholder: 'e.g. Salary',
      addFactorBtn: '+ Add factor',
      removeFactorLabel: 'Remove',
      analyzeBtn: 'Analyze decision',
      disclaimer: 'This analysis is advisory only — the final decision is always yours.',
      optionsHeading: 'Options',
      optionsHintCompare: 'Add at least two options to compare.',
      optionsHintPrioritize: 'Add at least two items to prioritize.',
      optionInputLabel: 'Add an option',
      optionPlaceholder: 'e.g. First option',
      addOptionBtn: '+ Add option',
      analyzingLabel: 'Analyzing...',
      errorSelectType: 'Please select an analysis type first.',
      errorDecisionTooShort: 'Please write the decision (at least 3 characters).',
      errorNeedTwoOptions: 'Please add at least two options for this analysis type.',
      errorGeneric: 'Something went wrong. Please try again.',
      errorNetwork: 'Could not reach the server. Check your connection and try again.',
      navHistory: 'Previous analyses',
      navNew: 'New analysis',
      featureBalancedTitle: 'Balanced analysis',
      featureBalancedDesc: 'AI compares every option objectively.',
      featureSmartTitle: 'Smart recommendation',
      featureSmartDesc: 'Recommendations are based on your hesitation factors.',
      featurePrivacyTitle: 'Privacy first',
      featurePrivacyDesc: 'Your data stays saved locally in your browser only.',
      viewHistoryPrompt: 'Have previous analyses? View history'
    }
  };

  var MULTI_ITEM_TYPES = ['compare', 'prioritize'];

  // Maps the UI's internal analysis-type values (from data-analysis-type) to the
  // API's wire enum, which uses "single" instead of "evaluate".
  var ANALYSIS_TYPE_WIRE_VALUES = {
    compare: 'compare',
    evaluate: 'single',
    prioritize: 'prioritize',
    explore: 'explore'
  };

  var langToggleBtn = document.getElementById('lang-toggle');
  var themeToggleBtn = document.getElementById('theme-toggle');
  var themeIcon = themeToggleBtn.querySelector('.theme-icon');
  var themeLabelEl = themeToggleBtn.querySelector('[data-i18n="themeToggleLabel"]');

  var analysisCards = document.querySelectorAll('.analysis-card');
  var factorInput = document.getElementById('factor-input');
  var addFactorBtn = document.getElementById('add-factor-btn');
  var factorList = document.getElementById('factor-list');

  var optionsSection = document.getElementById('options-section');
  var optionsHint = document.getElementById('options-hint');
  var optionInput = document.getElementById('option-input');
  var addOptionBtn = document.getElementById('add-option-btn');
  var optionsList = document.getElementById('options-list');

  var decisionInput = document.getElementById('decision-input');
  var analyzeBtn = document.getElementById('analyze-btn');
  var analyzeBtnLabel = document.getElementById('analyze-btn-label');
  var btnSpinner = document.getElementById('btn-spinner');
  var errorBox = document.getElementById('error-box');

  var STORAGE_RESULT_KEY = 'bawsala-last-result';
  var STORAGE_HISTORY_KEY = 'bawsala-analysis-history';
  var HISTORY_MAX = 20;

  var selectedAnalysisType = null;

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

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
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

  function updateOptionsVisibility() {
    var needsOptions = MULTI_ITEM_TYPES.indexOf(selectedAnalysisType) !== -1;
    optionsSection.classList.toggle('is-hidden', !needsOptions);
    if (needsOptions) {
      var key = selectedAnalysisType === 'prioritize' ? 'optionsHintPrioritize' : 'optionsHintCompare';
      optionsHint.setAttribute('data-i18n', key);
      optionsHint.textContent = translations[currentLang()][key];
    }
  }

  // Analysis type cards: single-select, UI state only.
  analysisCards.forEach(function (card) {
    card.addEventListener('click', function () {
      analysisCards.forEach(function (other) {
        other.setAttribute('aria-pressed', other === card ? 'true' : 'false');
      });
      selectedAnalysisType = card.getAttribute('data-analysis-type');
      updateOptionsVisibility();
    });
  });

  // Reusable removable-chip component: used by both the factors list and the options list.
  function createChip(text) {
    var chip = document.createElement('li');
    chip.className = 'chip';

    var label = document.createElement('span');
    label.textContent = text;

    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'chip-remove';
    removeBtn.setAttribute('aria-label', translations[currentLang()].removeFactorLabel + ': ' + text);
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', function () {
      chip.remove();
    });

    chip.appendChild(label);
    chip.appendChild(removeBtn);
    return chip;
  }

  function setupChipInput(inputEl, addBtnEl, listEl, maxItems) {
    function addFromInput() {
      var value = inputEl.value.trim();
      if (!value || listEl.children.length >= maxItems) {
        return;
      }
      listEl.appendChild(createChip(value));
      inputEl.value = '';
      inputEl.focus();
    }

    addBtnEl.addEventListener('click', addFromInput);
    inputEl.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        addFromInput();
      }
    });
  }

  function collectChipValues(listEl) {
    return Array.prototype.map.call(listEl.querySelectorAll('.chip span'), function (el) {
      return el.textContent;
    });
  }

  setupChipInput(factorInput, addFactorBtn, factorList, 10);
  setupChipInput(optionInput, addOptionBtn, optionsList, 10);

  // Analyze flow: collects form state and calls the mock backend endpoint.
  function setLoading(isLoading) {
    analyzeBtn.disabled = isLoading;
    btnSpinner.hidden = !isLoading;
    analyzeBtnLabel.textContent = isLoading
      ? translations[currentLang()].analyzingLabel
      : translations[currentLang()].analyzeBtn;
  }

  function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove('is-hidden');
  }

  function clearError() {
    errorBox.textContent = '';
    errorBox.classList.add('is-hidden');
  }

  function readHistory() {
    try {
      var raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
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
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_MAX)));
    } catch (e) {
      // storage unavailable or full: skip saving history rather than breaking the flow
    }
  }

  function saveResultAndRedirect(input, result) {
    try {
      sessionStorage.setItem(STORAGE_RESULT_KEY, JSON.stringify({ input: input, result: result }));
    } catch (e) {
      // sessionStorage unavailable: still proceed, result.html will show the empty state
    }
    saveHistoryEntry(input, result);
    window.location.href = 'result.html';
  }

  function handleAnalyzeClick() {
    clearError();

    var lang = currentLang();

    if (!selectedAnalysisType) {
      showError(translations[lang].errorSelectType);
      return;
    }

    var decision = decisionInput.value.trim();
    if (decision.length < 3) {
      showError(translations[lang].errorDecisionTooShort);
      return;
    }

    var options = collectChipValues(optionsList);
    if (MULTI_ITEM_TYPES.indexOf(selectedAnalysisType) !== -1 && options.length < 2) {
      showError(translations[lang].errorNeedTwoOptions);
      return;
    }

    var factors = collectChipValues(factorList);

    var input = {
      analysisType: ANALYSIS_TYPE_WIRE_VALUES[selectedAnalysisType] || selectedAnalysisType,
      decision: decision,
      options: options,
      factors: factors,
      language: lang
    };

    setLoading(true);

    fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input)
    })
      .then(function (response) {
        return response.json().then(function (payload) {
          return { ok: response.ok, payload: payload };
        });
      })
      .then(function (result) {
        if (!result.ok) {
          var message = (result.payload && result.payload.error) || translations[currentLang()].errorGeneric;
          if (result.payload && Array.isArray(result.payload.details) && result.payload.details.length > 0) {
            message = message + ' ' + result.payload.details.join(' ');
          }
          showError(message);
          setLoading(false);
          return;
        }
        saveResultAndRedirect(input, result.payload);
      })
      .catch(function () {
        showError(translations[currentLang()].errorNetwork);
        setLoading(false);
      });
  }

  analyzeBtn.addEventListener('click', handleAnalyzeClick);

  applyTheme(getStoredTheme());
  applyLanguage(getStoredLang());
})();
