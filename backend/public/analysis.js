(function () {
  'use strict';

  var B = window.Bawsala;

  var ANALYSIS_TYPE_WIRE_VALUES = {
    compare: 'compare',
    yesno: 'single',
    prioritize: 'prioritize',
    explore: 'explore'
  };

  var typeGrid = document.getElementById('type-grid');
  var typeCards = document.querySelectorAll('.type-card');
  var forms = {
    compare: document.getElementById('form-compare'),
    yesno: document.getElementById('form-yesno'),
    prioritize: document.getElementById('form-prioritize'),
    explore: document.getElementById('form-explore')
  };

  var cmpQuestionInput = document.getElementById('cmp-question');
  var cmpOptionsEl = document.getElementById('cmp-options');
  var cmpAddOptionBtn = document.getElementById('cmp-add-option');

  var ynQuestionInput = document.getElementById('yn-question');
  var ynHesitationInput = document.getElementById('yn-hesitation');

  var prTopicInput = document.getElementById('pr-topic');
  var prItemsEl = document.getElementById('pr-items');
  var prAddItemBtn = document.getElementById('pr-add-item');

  var exProblemInput = document.getElementById('ex-problem');
  var exGoalInput = document.getElementById('ex-goal');
  var exConstraintsInput = document.getElementById('ex-constraints');

  var analyzeBtn = document.getElementById('analyze-btn');
  var analyzeBtnLabel = document.getElementById('analyze-btn-label');
  var btnSpinner = document.getElementById('btn-spinner');
  var errorBox = document.getElementById('error-box');

  var selectedType = B.getStoredType();
  var cmpOptions = [{ name: '', detail: '' }, { name: '', detail: '' }];
  var prItems = [{ name: '' }, { name: '' }, { name: '' }];
  var dragIndex = null;

  function selectType(type) {
    selectedType = type;
    B.setStoredType(type);
    typeCards.forEach(function (card) {
      var active = card.getAttribute('data-type') === type;
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    Object.keys(forms).forEach(function (key) {
      forms[key].classList.toggle('is-hidden', key !== type);
    });
  }

  typeGrid.addEventListener('click', function (event) {
    var card = event.target.closest('.type-card');
    if (!card) return;
    selectType(card.getAttribute('data-type'));
  });

  // --- Compare options -----------------------------------------------
  function renderCmpOptions() {
    var lang = B.currentLang();
    var dict = B.t(lang);
    cmpOptionsEl.textContent = '';
    cmpOptions.forEach(function (opt, i) {
      var card = document.createElement('div');
      card.className = 'option-card';

      var head = document.createElement('div');
      head.className = 'option-card-head';
      var label = document.createElement('span');
      label.className = 'option-card-label';
      label.textContent = dict.optionLabel + ' ' + (i + 1);
      head.appendChild(label);
      if (cmpOptions.length > 2) {
        var removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-btn';
        removeBtn.setAttribute('aria-label', dict.removePrefix + ' ' + dict.optionLabel + ' ' + (i + 1));
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', function () {
          cmpOptions.splice(i, 1);
          renderCmpOptions();
        });
        head.appendChild(removeBtn);
      }
      card.appendChild(head);

      var nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'text-input';
      nameInput.maxLength = 200;
      nameInput.placeholder = dict.optionNamePlaceholder;
      nameInput.value = opt.name;
      nameInput.addEventListener('input', function () {
        cmpOptions[i].name = nameInput.value;
      });
      card.appendChild(nameInput);

      var detailInput = document.createElement('textarea');
      detailInput.className = 'small-textarea';
      detailInput.maxLength = 400;
      detailInput.placeholder = dict.optionDetailPlaceholder;
      detailInput.value = opt.detail;
      detailInput.addEventListener('input', function () {
        cmpOptions[i].detail = detailInput.value;
      });
      card.appendChild(detailInput);

      cmpOptionsEl.appendChild(card);
    });
  }

  cmpAddOptionBtn.addEventListener('click', function () {
    if (cmpOptions.length >= 10) return;
    cmpOptions.push({ name: '', detail: '' });
    renderCmpOptions();
  });

  // --- Prioritize items -------------------------------------------------
  function renderPrItems() {
    var lang = B.currentLang();
    var dict = B.t(lang);
    prItemsEl.textContent = '';
    prItems.forEach(function (item, i) {
      var row = document.createElement('div');
      row.className = 'rank-row';
      row.draggable = true;

      row.addEventListener('dragstart', function () {
        dragIndex = i;
      });
      row.addEventListener('dragover', function (event) {
        event.preventDefault();
      });
      row.addEventListener('dragenter', function () {
        row.classList.add('is-drag-over');
      });
      row.addEventListener('dragleave', function () {
        row.classList.remove('is-drag-over');
      });
      row.addEventListener('drop', function (event) {
        event.preventDefault();
        row.classList.remove('is-drag-over');
        if (dragIndex === null || dragIndex === i) {
          dragIndex = null;
          return;
        }
        var moved = prItems.splice(dragIndex, 1)[0];
        prItems.splice(i, 0, moved);
        dragIndex = null;
        renderPrItems();
      });

      var handle = document.createElement('span');
      handle.className = 'drag-handle';
      handle.setAttribute('aria-hidden', 'true');
      handle.textContent = '⋮⋮';
      row.appendChild(handle);

      var index = document.createElement('span');
      index.className = 'rank-index';
      index.textContent = String(i + 1);
      row.appendChild(index);

      var nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'row-input';
      nameInput.maxLength = 200;
      nameInput.placeholder = dict.itemPlaceholder + ' ' + (i + 1);
      nameInput.value = item.name;
      nameInput.addEventListener('input', function () {
        prItems[i].name = nameInput.value;
      });
      row.appendChild(nameInput);

      if (prItems.length > 2) {
        var removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-btn';
        removeBtn.setAttribute('aria-label', dict.removePrefix + ' ' + dict.itemPlaceholder + ' ' + (i + 1));
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', function () {
          prItems.splice(i, 1);
          renderPrItems();
        });
        row.appendChild(removeBtn);
      }

      prItemsEl.appendChild(row);
    });
  }

  prAddItemBtn.addEventListener('click', function () {
    if (prItems.length >= 12) return;
    prItems.push({ name: '' });
    renderPrItems();
  });

  // --- Validation & submit ----------------------------------------------
  function setLoading(isLoading) {
    analyzeBtn.disabled = isLoading;
    btnSpinner.hidden = !isLoading;
    var dict = B.t(B.currentLang());
    analyzeBtnLabel.textContent = isLoading ? dict.analyzingLabel : dict.analyzeCta;
  }

  function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove('is-hidden');
  }

  function clearError() {
    errorBox.textContent = '';
    errorBox.classList.add('is-hidden');
  }

  // Builds the { analysisType, decision, options, factors, language } payload
  // the server expects, from whichever type-specific form is active.
  function collectInput() {
    var dict = B.t(B.currentLang());

    if (selectedType === 'compare') {
      var namedOptions = cmpOptions
        .map(function (o) {
          var name = o.name.trim();
          var detail = o.detail.trim();
          if (!name) return null;
          return detail ? (name + ' — ' + detail) : name;
        })
        .filter(Boolean);
      var question = cmpQuestionInput.value.trim();
      if (question.length < 3) return { error: dict.errorQuestionTooShort };
      if (namedOptions.length < 2) return { error: dict.errorNeedTwoOptions };
      return { decision: question, options: namedOptions, factors: [] };
    }

    if (selectedType === 'yesno') {
      var q = ynQuestionInput.value.trim();
      if (q.length < 3) return { error: dict.errorQuestionTooShort };
      var hesitation = ynHesitationInput.value.trim();
      return { decision: q, options: [], factors: hesitation ? [hesitation.slice(0, 300)] : [] };
    }

    if (selectedType === 'prioritize') {
      var namedItems = prItems.map(function (it) { return it.name.trim(); }).filter(Boolean);
      var topic = prTopicInput.value.trim();
      var decision = topic || namedItems.join(', ');
      if (decision.length < 3) return { error: dict.errorQuestionTooShort };
      if (namedItems.length < 2) return { error: dict.errorNeedTwoItems };
      return { decision: decision, options: namedItems, factors: [] };
    }

    // explore
    var problem = exProblemInput.value.trim();
    if (problem.length < 3) return { error: dict.errorQuestionTooShort };
    var goal = exGoalInput.value.trim();
    var constraints = exConstraintsInput.value.trim();
    var composed = problem;
    if (goal) composed += '\n' + (B.currentLang() === 'ar' ? 'الهدف: ' : 'Goal: ') + goal;
    if (constraints) composed += '\n' + (B.currentLang() === 'ar' ? 'القيود: ' : 'Constraints: ') + constraints;
    return { decision: composed.slice(0, 1000), options: [], factors: [] };
  }

  function handleAnalyzeClick() {
    clearError();
    var lang = B.currentLang();
    var collected = collectInput();
    if (collected.error) {
      showError(collected.error);
      return;
    }

    var input = {
      analysisType: ANALYSIS_TYPE_WIRE_VALUES[selectedType],
      decision: collected.decision,
      options: collected.options,
      factors: collected.factors,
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
          var dict = B.t(B.currentLang());
          var message = (result.payload && result.payload.error) || dict.errorGeneric;
          if (result.payload && Array.isArray(result.payload.details) && result.payload.details.length > 0) {
            message = message + ' ' + result.payload.details.join(' ');
          }
          showError(message);
          setLoading(false);
          return;
        }
        var entry = B.saveHistoryEntry(input, result.payload);
        B.setStoredResult(input, result.payload);
        B.setStoredEntryId(entry.id);
        window.location.href = 'result.html';
      })
      .catch(function () {
        showError(B.t(B.currentLang()).errorNetwork);
        setLoading(false);
      });
  }

  analyzeBtn.addEventListener('click', handleAnalyzeClick);

  B.onLanguageChange(function () {
    renderCmpOptions();
    renderPrItems();
  });

  B.initHeader();
  selectType(selectedType);
  renderCmpOptions();
  renderPrItems();
})();
