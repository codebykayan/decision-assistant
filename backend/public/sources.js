(function () {
  'use strict';

  var B = window.Bawsala;

  var sourcesSection = document.getElementById('sources-section');
  var emptyState = document.getElementById('empty-state');
  var sourcesFactors = document.getElementById('sources-factors');

  var current = null;

  function render() {
    var lang = B.currentLang();
    var dict = B.t(lang);
    var data = current.result;

    sourcesFactors.textContent = '';
    var factors = B.buildSourceFactors(data, lang);

    if (factors.length === 0) {
      var card = document.createElement('div');
      card.className = 'factor-card';
      var p = document.createElement('p');
      p.className = 'factor-text';
      p.textContent = dict.noData;
      card.appendChild(p);
      sourcesFactors.appendChild(card);
    } else {
      factors.forEach(function (factor, i) {
        var card = document.createElement('div');
        card.className = 'factor-card';

        var head = document.createElement('div');
        head.className = 'factor-head';
        var h3 = document.createElement('h3');
        h3.textContent = dict.reasonLabel + ' ' + (i + 1);
        head.appendChild(h3);
        var weight = document.createElement('span');
        weight.className = 'weight-badge';
        weight.textContent = factor.weight;
        head.appendChild(weight);
        card.appendChild(head);

        var p = document.createElement('p');
        p.className = 'factor-text';
        p.textContent = factor.explanation;
        card.appendChild(p);

        sourcesFactors.appendChild(card);
      });
    }

    sourcesSection.classList.remove('is-hidden');
    emptyState.classList.add('is-hidden');
  }

  B.onLanguageChange(function () {
    if (current) render();
  });

  B.initHeader();

  var stored = B.getStoredResult();
  if (stored) {
    current = stored;
    render();
  } else {
    sourcesSection.classList.add('is-hidden');
    emptyState.classList.remove('is-hidden');
  }
})();
