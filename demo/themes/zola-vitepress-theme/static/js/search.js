/* Pagefind search dialog, ported from the reference site's search plugin. The
 * markup lives in templates/partials/search-modal.html, the stylesheet in
 * sass/vendor/_search.scss (lifted from the site's CSS bundle). */
(function () {
  'use strict';

  var modal = document.getElementById('VPSearchModal');
  var input = document.getElementById('VPSearchInput');
  if (!modal || !input) return;

  var emptyText = modal.getAttribute('data-search-empty-text') || 'No results found.';
  var headingTemplate = modal.getAttribute('data-search-heading') || 'Total: {{searchResult}} search results.';
  var pagefindPath = modal.getAttribute('data-search-pagefind') || '/pagefind/pagefind.js';

  var list = modal.querySelector('[data-search-list]');
  var sizer = modal.querySelector('[command-list-sizer]');
  var emptyBox = modal.querySelector('[data-search-empty]');
  var groupBox = modal.querySelector('[data-search-group]');
  var headingBox = modal.querySelector('[data-search-heading]');
  var itemsBox = modal.querySelector('[data-search-items]');
  var footer = modal.querySelector('[data-search-footer]');
  var clearBtn = modal.querySelector('[data-search-clear]');
  var detailBtn = modal.querySelector('[data-search-detail]');
  var dialog = modal.querySelector('[data-search-dialog]');
  var mask = modal.querySelector('[data-search-mask]');

  var pagefind = null;
  var pagefindLoading = null;
  var results = [];
  var active = -1;
  var query = '';
  var timer = null;
  var detail = false;
  try { detail = localStorage.getItem('pagefind-search-showDetail') === 'true'; } catch (e) {}

  var segmenter = null;
  var pageLang = document.documentElement.lang || undefined;
  try {
    if (window.Intl && Intl.Segmenter) segmenter = new Intl.Segmenter(pageLang, { granularity: 'word' });
  } catch (e) { /* optional */ }

  /* Segment in the page's own language: Pagefind indexes each language
     separately and CJK queries need word segmentation, while spaced
     languages pass through unchanged. */
  function optimizeQuery(text) {
    if (!segmenter) return text;
    var words = [];
    var iter = segmenter.segment(text);
    for (var item of iter) words.push(item.segment);
    return words.join(' ').replace(/\s+/g, ' ').trim() || text;
  }

  /* Port of formatPagefindResult() from the plugin's search.ts: keep the
     highest-weighted sub-result of each page, build its heading trail from the
     anchors and use the excerpt as the description. */
  function decodeBase64AndDeserialize(value) {
    if (!value) return {};
    try {
      return JSON.parse(decodeURIComponent(atob(value)));
    } catch (e) {
      return {};
    }
  }

  function parseSubResult(sub, anchors, result) {
    var route = (sub && sub.url) || result.url;
    var description = (sub && sub.excerpt) || result.excerpt;
    var locationsAnchors = (anchors || []).filter(function (anchor) {
      if (!sub || !sub.anchor) return false;
      try {
        return anchor.location <= sub.anchor.location && anchor.element <= sub.anchor.element;
      } catch (e) {
        return false;
      }
    });
    locationsAnchors.reverse();
    var seen = {};
    var filtered = [];
    locationsAnchors.forEach(function (anchor) {
      if (seen[anchor.element]) return;
      seen[anchor.element] = true;
      filtered.unshift(anchor);
    });
    var title = filtered.length
      ? filtered.map(function (t) { return t.text.trim(); }).filter(Boolean).join(' > ')
      : result.meta.title;
    var meta = result.meta || {};
    var extra = decodeBase64AndDeserialize(meta.base64);
    delete meta.base64;
    return {
      route: route,
      meta: Object.assign({}, meta, extra, { title: title, description: description })
    };
  }

  function formatPagefindResult(result, count) {
    var subResults = result.sub_results || [];
    var anchors = result.anchors || [];
    var weighted = (result.weighted_locations || []).slice().sort(function (a, b) {
      if (b.weight === a.weight) return a.location - b.location;
      return b.weight - a.weight;
    });
    var picked = [];
    for (var i = 0; i < weighted.length && picked.length < count; i++) {
      var location = weighted[i].location;
      var candidates = subResults.filter(function (sub) {
        var locations = sub.locations || [];
        if (typeof locations[0] !== 'number') return false;
        var max = locations.length === 1 ? Number.POSITIVE_INFINITY : locations[locations.length - 1];
        return locations[0] <= location && location <= max;
      });
      var best = null;
      candidates.forEach(function (sub) {
        if (!best || (sub.locations || []).length > (best.locations || []).length) best = sub;
      });
      if (best) picked.push(best);
    }
    picked.sort(function (a, b) {
      var minA = (a.locations || [])[0];
      var minB = (b.locations || [])[0];
      if (!minA || !minB) return 0;
      return minA - minB;
    });
    var seenTitles = {};
    return picked.map(function (sub) { return parseSubResult(sub, anchors, result); }).filter(function (item) {
      if (seenTitles[item.meta.title]) return false;
      seenTitles[item.meta.title] = true;
      return true;
    });
  }

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Pagefind's excerpt is HTML with <mark> tags. Walk the parsed tree and
     rebuild only escaped text plus attribute-free <mark> wrappers instead of
     serialising the DOM back through innerHTML: an unexpected index value must
     not be able to inject elements or event handlers (including mutation-XSS
     forms that survive a parse/serialise round trip). */
  function sanitizeExcerpt(value) {
    var template = document.createElement('template');
    template.innerHTML = String(value || '');
    var out = '';
    function walk(node, inMark) {
      if (node.nodeType === 3) {
        var text = escapeHtml(node.nodeValue);
        out += inMark ? '<mark>' + text + '</mark>' : text;
        return;
      }
      if (node.nodeType !== 1 && node.nodeType !== 11) return;
      var mark = inMark || (node.nodeType === 1 && node.tagName === 'MARK');
      for (var child = node.firstChild; child; child = child.nextSibling) {
        walk(child, mark);
      }
    }
    walk(template.content, false);
    return out;
  }

  function safeRoute(value) {
    if (typeof value !== 'string') return '';
    try {
      var url = new URL(value, location.href);
      if (url.origin !== location.origin) return '';
      return url.pathname + url.search + url.hash;
    } catch (e) {
      return '';
    }
  }

  function loadPagefind() {
    if (pagefind) return Promise.resolve(pagefind);
    if (pagefindLoading) return pagefindLoading;
    pagefindLoading = import(pagefindPath).then(function (module) {
      pagefind = module;
      if (typeof module.init === 'function') {
        return module.init().then(function () { return module; });
      }
      return module;
    }).catch(function (error) {
      pagefindLoading = null;
      throw error;
    });
    return pagefindLoading;
  }

  function setEmpty(message) {
    results = [];
    active = -1;
    emptyBox.textContent = message;
    emptyBox.hidden = false;
    groupBox.hidden = true;
    footer.hidden = true;
    clearBtn.disabled = !input.value;
  }

  function render() {
    if (!results.length) {
      setEmpty(emptyText);
      return;
    }
    emptyBox.hidden = true;
    groupBox.hidden = false;
    footer.hidden = false;
    headingBox.textContent = headingTemplate.replace('{{searchResult}}', String(results.length));
    var html = '';
    results.forEach(function (item, index) {
      var title = escapeHtml(item.meta.title || '');
      var description = sanitizeExcerpt(item.meta.description || '');
      html += '<div command-item role="option" aria-selected="' + (index === active) + '" aria-disabled="false" command-item-key="' + index + '" data-value="' + escapeHtml(item.route) + '" data-index="' + index + '">';
      html += '<div class="link"><div class="title"><span class="headings"><i class="prefix"># </i>' + title + '</span></div>';
      if (description) html += '<div class="des">' + description + '</div>';
      html += '</div></div>';
    });
    itemsBox.innerHTML = html;
    if (list) list.scrollTop = 0;
    Array.prototype.forEach.call(itemsBox.querySelectorAll('[command-item]'), function (el) {
      el.addEventListener('mouseenter', function () { setActive(Number(el.getAttribute('data-index'))); });
      el.addEventListener('click', function () {
        var target = safeRoute(el.getAttribute('data-value'));
        close();
        if (target && target !== location.pathname) location.href = target;
      });
    });
    if (active >= 0) setActive(active, false);
  }

  function setActive(index, scroll) {
    if (index < 0 || index >= results.length) return;
    active = index;
    Array.prototype.forEach.call(itemsBox.querySelectorAll('[command-item]'), function (el, i) {
      el.setAttribute('aria-selected', String(i === index));
    });
    var current = itemsBox.querySelector('[command-item][aria-selected="true"]');
    if (!current || !list) return;
    if (scroll === false) return;
    // Only scroll when the item is actually outside the scroll container.
    // An unconditional scrollIntoView also scrolls the "N results" heading
    // out of view on the first render.
    var listRect = list.getBoundingClientRect();
    var itemRect = current.getBoundingClientRect();
    if (itemRect.top < listRect.top || itemRect.bottom > listRect.bottom) {
      current.scrollIntoView({ block: 'nearest' });
    }
  }

  function search(text) {
    query = text;
    if (!text.trim()) {
      setEmpty(emptyText);
      return;
    }
    loadPagefind().then(function (module) {
      var call = typeof module.debouncedSearch === 'function'
        ? module.debouncedSearch(optimizeQuery(text), {}, 300)
        : module.search(optimizeQuery(text));
      return Promise.resolve(call);
    }).then(function (response) {
      if (text !== query) return null;
      if (!response || !response.results || !response.results.length) return [];
      return Promise.all(response.results.map(function (item) {
        return item.data().then(function (data) { return formatPagefindResult(data, 1); });
      }));
    }).then(function (items) {
      if (text !== query || items === null) return;
      results = items.reduce(function (all, page) { return all.concat(page); }, []);
      active = results.length ? 0 : -1;
      render();
    }).catch(function () {
      if (text !== query) return;
      setEmpty('搜索索引尚未生成。请先运行 zola build 与 pagefind --site public。');
    });
  }

  function applyDetail() {
    dialog.classList.toggle('detail-list', detail);
    detailBtn.classList.toggle('active', detail);
  }

  var lastFocus = null;

  function open() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    applyDetail();
    input.focus();
    if (!input.value) setEmpty(emptyText);
    loadPagefind().catch(function () {
      setEmpty('搜索索引尚未生成。请先运行 zola build 与 pagefind --site public。');
    });
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  if (sizer && list) {
    var observer = new ResizeObserver(function () {
      list.style.setProperty('--command-list-height', sizer.offsetHeight.toFixed(1) + 'px');
    });
    observer.observe(sizer);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-search-open]'), function (btn) {
    btn.addEventListener('click', open);
    btn.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
  Array.prototype.forEach.call(modal.querySelectorAll('[data-search-close]'), function (btn) {
    btn.addEventListener('click', close);
  });

  var lastMouseDownTarget = null;
  if (mask) {
    mask.addEventListener('mousedown', function (event) { lastMouseDownTarget = event.target; });
    mask.addEventListener('click', function (event) {
      if (event.target === mask && lastMouseDownTarget === mask) close();
    });
  }

  input.addEventListener('input', function () {
    clearBtn.disabled = !input.value;
    clearTimeout(timer);
    timer = setTimeout(function () { search(input.value); }, 120);
  });

  clearBtn.addEventListener('click', function () {
    input.value = '';
    clearBtn.disabled = true;
    input.focus();
    setEmpty(emptyText);
  });

  detailBtn.addEventListener('click', function () {
    detail = !detail;
    try { localStorage.setItem('pagefind-search-showDetail', String(detail)); } catch (e) {}
    applyDetail();
  });

  itemsBox.addEventListener('click', function () { close(); });

  document.addEventListener('keydown', function (event) {
    var key = event.key;
    if ((event.ctrlKey || event.metaKey) && (key === 'k' || key === 'K')) {
      event.preventDefault();
      if (modal.hidden) open();
      else close();
      return;
    }
    if (modal.hidden) return;
    if (key === 'ArrowDown') {
      event.preventDefault();
      setActive(Math.min(active + 1, results.length - 1));
    } else if (key === 'ArrowUp') {
      event.preventDefault();
      setActive(Math.max(active - 1, 0));
    } else if (key === 'Enter') {
      event.preventDefault();
      var current = itemsBox.querySelector('[command-item][aria-selected="true"]');
      if (current) current.click();
    } else if (key === 'Escape') {
      close();
    }
  });

  setEmpty(emptyText);
})();
