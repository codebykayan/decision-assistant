(function () {
  'use strict';

  var B = window.Bawsala;

  var resultsSection = document.getElementById('results-section');
  var emptyState = document.getElementById('empty-state');
  var typeBadge = document.getElementById('type-badge');
  var mockBadge = document.getElementById('mock-badge');
  var resultTitle = document.getElementById('result-title');
  var resultMeta = document.getElementById('result-meta');
  var resultSummary = document.getElementById('result-summary');
  var saveBtn = document.getElementById('save-btn');
  var exportBtn = document.getElementById('export-btn');
  var recommendTitle = document.getElementById('recommend-title');
  var recommendReason = document.getElementById('recommend-reason');
  var resultSections = document.getElementById('result-sections');
  var advisoryNote = document.getElementById('advisory-note');

  var current = null; // { input, result }
  var saved = false;

  function buildTitle(input, wireType) {
    if (wireType === 'compare' && Array.isArray(input.options) && input.options.length) {
      return input.decision || input.options.join(' / ');
    }
    return input.decision;
  }

  function renderSectionList(container, section) {
    var wrap = document.createElement('div');
    wrap.className = 'list-card';
    var h3 = document.createElement('h3');
    h3.textContent = section.title;
    wrap.appendChild(h3);
    section.items.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'list-row';
      var dot = document.createElement('span');
      dot.className = 'list-dot ' + (item.tone || '');
      row.appendChild(dot);
      var text = document.createElement('span');
      text.textContent = item.text;
      row.appendChild(text);
      wrap.appendChild(row);
    });
    container.appendChild(wrap);
  }

  function renderSectionCards(container, section) {
    var wrap = document.createElement('div');
    wrap.className = 'list-card';
    var h3 = document.createElement('h3');
    h3.textContent = section.title;
    wrap.appendChild(h3);

    var grid = document.createElement('div');
    grid.className = 'cards-grid';
    section.cards.forEach(function (cardData) {
      var card = document.createElement('div');
      card.className = 'option-card';

      var head = document.createElement('div');
      head.className = 'option-card-head';
      var label = document.createElement('span');
      label.className = 'option-card-label';
      label.textContent = cardData.name;
      head.appendChild(label);
      if (cardData.hasScore) {
        var score = document.createElement('span');
        score.className = 'weight-badge';
        score.textContent = cardData.score;
        head.appendChild(score);
      }
      card.appendChild(head);

      cardData.bullets.forEach(function (b) {
        var row = document.createElement('div');
        row.className = 'list-row';
        var dot = document.createElement('span');
        dot.className = 'list-dot ' + (b.tone || '');
        row.appendChild(dot);
        var text = document.createElement('span');
        text.textContent = b.text;
        row.appendChild(text);
        card.appendChild(row);
      });

      grid.appendChild(card);
    });
    wrap.appendChild(grid);
    container.appendChild(wrap);
  }

  function renderSectionTable(container, section) {
    var wrap = document.createElement('div');
    wrap.className = 'list-card';
    var h3 = document.createElement('h3');
    h3.textContent = section.title;
    wrap.appendChild(h3);

    var scroll = document.createElement('div');
    scroll.className = 'overflow-x-auto';
    var table = document.createElement('div');
    table.className = 'result-table';

    var headRow = document.createElement('div');
    headRow.className = 'result-table-row head';
    section.head.forEach(function (h) {
      var cell = document.createElement('span');
      cell.className = 'result-table-cell';
      cell.textContent = h;
      headRow.appendChild(cell);
    });
    table.appendChild(headRow);

    section.rows.forEach(function (row) {
      var rowEl = document.createElement('div');
      rowEl.className = 'result-table-row';
      row.cells.forEach(function (cellText) {
        var cell = document.createElement('span');
        cell.className = 'result-table-cell';
        cell.textContent = cellText;
        rowEl.appendChild(cell);
      });
      table.appendChild(rowEl);
    });

    scroll.appendChild(table);
    wrap.appendChild(scroll);
    container.appendChild(wrap);
  }

  function renderSections(sections) {
    resultSections.textContent = '';
    sections.forEach(function (section) {
      if (section.kind === 'list') renderSectionList(resultSections, section);
      else if (section.kind === 'cards') renderSectionCards(resultSections, section);
      else if (section.kind === 'table') renderSectionTable(resultSections, section);
    });
  }

  function refreshSaveButton() {
    var dict = B.t(B.currentLang());
    saveBtn.textContent = saved ? dict.saved : dict.save;
    saveBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
  }

  function toggleSave() {
    if (!current) return;
    var entryId = B.getStoredEntryId();
    if (saved && entryId) {
      B.deleteHistoryEntry(entryId);
      saved = false;
    } else {
      var entry = B.saveHistoryEntry(current.input, current.result);
      B.setStoredEntryId(entry.id);
      saved = true;
    }
    refreshSaveButton();
  }

  function buildPlainTextSummary(lang) {
    var dict = B.t(lang);
    var input = current.input;
    var data = current.result;
    var lines = [
      input.decision,
      '',
      dict.summaryLabel + ': ' + data.summary,
      '',
      dict.recommendationLabel + ': ' + data.recommendation.text
    ];
    if (B.isStringArray(data.recommendation.reasons)) {
      data.recommendation.reasons.forEach(function (r) { lines.push('- ' + r); });
    }
    return lines.join('\n');
  }

  function handleExport() {
    var lang = B.currentLang();
    var dict = B.t(lang);
    var text = buildPlainTextSummary(lang);

    if (navigator.share) {
      navigator.share({ title: dict.title, text: text }).catch(function () {});
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        window.alert(dict.exportCopied);
      }, function () {
        window.alert(dict.exportFailed);
      });
    } else {
      window.alert(dict.exportFailed);
    }
  }

  function render() {
    var lang = B.currentLang();
    var dict = B.t(lang);
    var input = current.input;
    var data = current.result;
    var wireType = data.analysisType || input.analysisType;

    typeBadge.textContent = B.getTypeLabel(wireType, lang);
    resultTitle.textContent = buildTitle(input, wireType);

    var entryId = B.getStoredEntryId();
    var history = B.readHistory();
    var matchedEntry = entryId ? history.filter(function (e) { return e.id === entryId; })[0] : null;
    resultMeta.textContent = matchedEntry ? B.formatRelativeDate(matchedEntry.savedAt, lang) : dict.justNow;
    saved = !!matchedEntry;
    refreshSaveButton();

    resultSummary.textContent = data.summary || dict.noData;

    var recommendation = (data.recommendation && typeof data.recommendation === 'object') ? data.recommendation : {};
    recommendTitle.textContent = recommendation.text || dict.noData;
    var reasons = B.isStringArray(recommendation.reasons) ? recommendation.reasons : [];
    recommendReason.textContent = reasons.join(' ');

    renderSections(B.buildResultSections(wireType, data, lang));

    advisoryNote.textContent = data.advisoryNote || '';
    mockBadge.hidden = !data.isMock;

    resultsSection.classList.remove('is-hidden');
    emptyState.classList.add('is-hidden');
  }

  saveBtn.addEventListener('click', toggleSave);
  exportBtn.addEventListener('click', handleExport);

  B.onLanguageChange(function () {
    if (current) render();
  });

  B.initHeader();

  var stored = B.getStoredResult();
  if (stored) {
    current = stored;
    render();
  } else {
    resultsSection.classList.add('is-hidden');
    emptyState.classList.remove('is-hidden');
  }
})();
