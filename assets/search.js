'use strict';

{{ $searchDataFile := printf "%s.search-data.json" .Language.Name }}
{{ $searchData := resources.Get "search-data.json" | resources.ExecuteAsTemplate $searchDataFile . | resources.Minify | resources.Fingerprint }}
{{ $searchConfig := i18n "bookSearchConfig" | default "{}" }}

(function () {
  const searchDataURL = '{{ partial "docs/links/resource-precache" $searchData }}';
  const indexConfig = Object.assign({
    includeScore: true,
    useExtendedSearch: true,
    fieldNormWeight: 1.5,
    threshold: 0.25,
    ignoreLocation: true,
    keys: [
      { name: 'title', weight: 0.7 },
      { name: 'content', weight: 0.3 }
    ]
  }, {{ $searchConfig }});

  const input = document.querySelector('#book-search-input');
  const results = document.querySelector('#book-search-results');

  if (!input || !results) {
    return;
  }

  let initPromise = null;
  let searchTimer = null;
  let isComposing = false;

  input.addEventListener('focus', init);
  input.addEventListener('compositionstart', function () {
    isComposing = true;
  });
  input.addEventListener('compositionend', function () {
    isComposing = false;
    scheduleSearch();
  });
  input.addEventListener('input', function () {
    if (!isComposing) {
      scheduleSearch();
    }
  });
  document.addEventListener('keydown', focusSearchFieldOnKeyDown);

  function scheduleSearch() {
    clearTimeout(searchTimer);
    if (!input.value.trim()) {
      results.textContent = '';
      return;
    }
    searchTimer = setTimeout(search, 120);
  }

  function focusSearchFieldOnKeyDown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const tag = event.target && event.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (event.target && event.target.isContentEditable)) {
      return;
    }
    if (input === document.activeElement) {
      return;
    }
    const dataHotkeys = input.getAttribute('data-hotkeys') || '';
    if (event.key && event.key.length === 1 && dataHotkeys.indexOf(event.key) >= 0) {
      input.focus();
      event.preventDefault();
    }
  }

  function init() {
    if (initPromise) {
      return initPromise;
    }
    input.required = true;
    initPromise = fetch(searchDataURL)
      .then((res) => res.json())
      .then((pages) => {
        window.bookSearchIndex = new Fuse(pages, indexConfig);
      })
      .finally(() => {
        input.required = false;
      })
      .then(search);
    return initPromise;
  }

  function search() {
    const query = input.value.trim();
    if (!query) {
      results.textContent = '';
      return;
    }

    if (!window.bookSearchIndex) {
      init();
      return;
    }

    const searchHits = window.bookSearchIndex.search(query).slice(0, 10);
    const fragment = document.createDocumentFragment();
    searchHits.forEach(function (page) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      const small = document.createElement('small');

      a.href = page.item.href;
      a.textContent = page.item.title;
      small.textContent = page.item.section;

      li.appendChild(a);
      li.appendChild(small);
      fragment.appendChild(li);
    });
    results.textContent = '';
    results.appendChild(fragment);
  }
})();
