(function () {
  'use strict';

  var B = window.Bawsala;

  var clearAllBtn = document.getElementById('clear-all-btn');
  var historyEmptyEl = document.getElementById('history-empty');
  var historyListEl = document.getElementById('history-list');

  function buildHistoryCard(entry, lang) {
    var dict = B.t(lang);
    var li = document.createElement('li');

    var card = document.createElement('div');
    card.className = 'history-card';

    var link = document.createElement('a');
    link.href = 'result.html';
    link.className = 'history-card-link';
    link.addEventListener('click', function (event) {
      event.preventDefault();
      openEntry(entry);
    });

    var topRow = document.createElement('div');
    topRow.className = 'history-card-top';

    var typeBadge = document.createElement('span');
    typeBadge.className = 'badge';
    typeBadge.textContent = B.getTypeLabel(entry.analysisType, lang);
    topRow.appendChild(typeBadge);

    if (entry.isMock) {
      var demoBadge = document.createElement('span');
      demoBadge.className = 'mock-badge';
      demoBadge.textContent = dict.demoBadge;
      topRow.appendChild(demoBadge);
    }

    var dateEl = document.createElement('span');
    dateEl.className = 'history-card-date';
    dateEl.textContent = B.formatRelativeDate(entry.savedAt, lang);
    topRow.appendChild(dateEl);

    link.appendChild(topRow);

    var titleEl = document.createElement('span');
    titleEl.className = 'history-card-title';
    titleEl.textContent = entry.decision;
    link.appendChild(titleEl);

    var recText = entry.result && entry.result.recommendation && entry.result.recommendation.text;
    if (recText) {
      var snippetEl = document.createElement('span');
      snippetEl.className = 'history-card-snippet';
      snippetEl.textContent = dict.recommendationLabel + ': ' + recText;
      link.appendChild(snippetEl);
    }

    card.appendChild(link);

    var deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'history-card-delete';
    deleteBtn.setAttribute('aria-label', dict.deleteEntryLabel);
    deleteBtn.textContent = '×';
    deleteBtn.addEventListener('click', function () {
      B.deleteHistoryEntry(entry.id);
      renderList();
    });
    card.appendChild(deleteBtn);

    li.appendChild(card);
    return li;
  }

  function openEntry(entry) {
    B.setStoredResult(entry.input, entry.result);
    B.setStoredEntryId(entry.id);
    window.location.href = 'result.html';
  }

  function renderList() {
    var lang = B.currentLang();
    var list = B.readHistory();

    historyListEl.textContent = '';

    if (list.length === 0) {
      historyEmptyEl.classList.remove('is-hidden');
      clearAllBtn.hidden = true;
      return;
    }

    historyEmptyEl.classList.add('is-hidden');
    clearAllBtn.hidden = false;

    list.forEach(function (entry) {
      historyListEl.appendChild(buildHistoryCard(entry, lang));
    });
  }

  clearAllBtn.addEventListener('click', function () {
    var lang = B.currentLang();
    if (window.confirm(B.t(lang).confirmClearAll)) {
      B.writeHistory([]);
      renderList();
    }
  });

  B.onLanguageChange(renderList);
  B.initHeader();
  renderList();
})();
