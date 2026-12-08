/* zola-vitepress-theme interactions.
 *
 * Everything the reference site hydrates client-side, as plain ES2020 with no
 * build step: appearance switch, mobile nav screen, sidebar drawer, flyouts,
 * the nav-bar overflow engine, the outline scroll spy, code-block copy
 * buttons, last-updated formatting and image zoom. The server-rendered markup
 * is complete; this file only adds state and behaviour.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var APPEARANCE_KEY = 'zola-theme-appearance';
  var BREAKPOINT_MD = '(min-width: 48rem)';   /* sidebar / nav menu */
  var BREAKPOINT_LG = '(min-width: 60rem)';   /* xl outline aside  */
  var BREAKPOINT_XL = '(min-width: 80rem)';   /* outline visible   */

  function mq(query) {
    return window.matchMedia(query);
  }

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  /* ------------------------------------------------------------------------
   * Transition replay
   * --------------------------------------------------------------------- */

  function longestTransition(el) {
    var max = 0;
    var queue = [el];
    var count = 0;
    while (queue.length && count < 80) {
      var node = queue.shift();
      count++;
      var cs = getComputedStyle(node);
      var durations = (cs.transitionDuration || '0s').split(',');
      var delays = (cs.transitionDelay || '0s').split(',');
      for (var i = 0; i < durations.length; i++) {
        var d = parseFloat(durations[i]) * (durations[i].indexOf('ms') > -1 ? 1 : 1000);
        var delay = parseFloat(delays[Math.min(i, delays.length - 1)] || '0') * ((delays[Math.min(i, delays.length - 1)] || '').indexOf('ms') > -1 ? 1 : 1000);
        if (d + delay > max) max = d + delay;
      }
      for (var j = 0; j < node.children.length; j++) queue.push(node.children[j]);
    }
    return max;
  }

  function transition(el, name, show) {
    clearTimeout(el.__themeTransition);
    // A reversed transition must not leave the previous enter/leave classes
    // behind: the pending cleanup timer is cancelled below, so clear both
    // sides before starting the new one.
    el.classList.remove(
      name + '-enter-from', name + '-enter-active',
      name + '-leave-from', name + '-leave-active', name + '-leave-to'
    );
    if (show) {
      el.hidden = false;
      el.classList.add(name + '-enter-from', name + '-enter-active');
      void el.offsetWidth;
      el.classList.remove(name + '-enter-from');
      el.__themeTransition = setTimeout(function () {
        el.classList.remove(name + '-enter-active');
      }, longestTransition(el) || 250);
    } else {
      el.classList.add(name + '-leave-active');
      void el.offsetWidth;
      el.classList.add(name + '-leave-to');
      el.__themeTransition = setTimeout(function () {
        el.hidden = true;
        el.classList.remove(name + '-leave-active', name + '-leave-to');
      }, longestTransition(el) || 250);
    }
  }

  /* ------------------------------------------------------------------------
   * Body scroll lock (ported from the reference site)
   * --------------------------------------------------------------------- */

  var overflowLocks = 0;
  var initialOverflow;
  var initialGutter;

  function lockBody() {
    if (++overflowLocks > 1) return;
    var html = root;
    var scrollbarTakesSpace = window.innerWidth > html.clientWidth;
    if (scrollbarTakesSpace && !getComputedStyle(html).scrollbarGutter.includes('stable') && CSS.supports('scrollbar-gutter', 'stable')) {
      initialGutter = html.style.scrollbarGutter;
      html.style.scrollbarGutter = 'stable';
    }
    initialOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  function unlockBody() {
    if (--overflowLocks > 0) return;
    document.body.style.overflow = initialOverflow || '';
    if (initialGutter !== undefined) {
      root.style.scrollbarGutter = initialGutter;
      initialGutter = undefined;
    }
    initialOverflow = undefined;
  }

  /* ------------------------------------------------------------------------
   * Appearance
   * --------------------------------------------------------------------- */

  function storedAppearance() {
    try {
      return localStorage.getItem(APPEARANCE_KEY) || 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function isDark(value) {
    return value === 'dark' || (value !== 'light' && mq('(prefers-color-scheme: dark)').matches);
  }

  function applyAppearance(value) {
    var dark = isDark(value);
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
    each(document.querySelectorAll('[data-appearance-toggle]'), function (btn) {
      btn.setAttribute('aria-checked', String(dark));
      btn.setAttribute('title', dark ? btn.getAttribute('data-light-title') : btn.getAttribute('data-dark-title'));
    });
  }

  applyAppearance(storedAppearance());

  each(document.querySelectorAll('[data-appearance-toggle]'), function (btn) {
    btn.addEventListener('click', function () {
      var next = root.classList.contains('dark') ? 'light' : 'dark';
      try { localStorage.setItem(APPEARANCE_KEY, next); } catch (e) {}
      applyAppearance(next);
    });
  });

  var colorSchemeQuery = mq('(prefers-color-scheme: dark)');
  if (colorSchemeQuery.addEventListener) {
    colorSchemeQuery.addEventListener('change', function () {
      if (storedAppearance() === 'auto') applyAppearance('auto');
    });
  }

  /* ------------------------------------------------------------------------
   * Nav bar: `top` state, mobile screen, inert background, scroll lock
   * --------------------------------------------------------------------- */

  var navBar = document.querySelector('[data-nav-bar]');
  var navScreen = document.getElementById('VPNavScreen');
  var navToggle = document.querySelector('[data-nav-toggle]');
  var screenOpen = false;

  function setScrollState() {
    if (navBar) navBar.classList.toggle('top', window.scrollY <= 0);
  }
  window.addEventListener('scroll', setScrollState, { passive: true });
  setScrollState();

  var inertTargets = document.querySelectorAll('.VPSkipLink, .VPLocalNav, .VPSidebar, .VPContent, .VPBackdrop');

  function setInert(on) {
    each(inertTargets, function (el) {
      if (on) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
  }

  function setScreen(open) {
    if (!navScreen || !navToggle) return;
    if (open === screenOpen) return;
    screenOpen = open;
    navToggle.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', String(open));
    if (navBar) navBar.classList.toggle('screen-open', open);
    setInert(open);
    if (open) {
      lockBody();
      transition(navScreen, 'fade', true);
    } else {
      unlockBody();
      transition(navScreen, 'fade', false);
    }
  }

  if (navToggle && navScreen) {
    navToggle.addEventListener('click', function () { setScreen(!screenOpen); });
    navScreen.addEventListener('click', function (event) {
      if (event.target.closest('a')) setScreen(false);
    });
    mq(BREAKPOINT_MD).addEventListener('change', function (event) {
      if (event.matches) setScreen(false);
    });
  }

  /* Language accordion inside the nav screen. */
  var screenLangs = document.querySelector('[data-translations-screen]');
  if (screenLangs) {
    var screenLangButton = screenLangs.querySelector('[data-translations-screen-toggle]');
    var screenLangList = screenLangs.querySelector('.list');
    if (screenLangButton && screenLangList) {
      screenLangButton.addEventListener('click', function () {
        var open = screenLangList.hidden;
        screenLangList.hidden = !open;
        screenLangs.classList.toggle('open', open);
        screenLangButton.setAttribute('aria-expanded', String(open));
      });
      screenLangList.addEventListener('click', function (event) {
        if (event.target.closest('a')) setScreen(false);
      });
    }
  }

  /* Nav groups inside the mobile screen (VPNavScreenMenuGroup). */
  each(document.querySelectorAll('[data-nav-screen-group]'), function (group) {
    var groupButton = group.querySelector(':scope > .button');
    var groupItems = group.querySelector(':scope > .items');
    if (!groupButton || !groupItems) return;
    groupButton.addEventListener('click', function () {
      var open = groupItems.hidden;
      groupItems.hidden = !open;
      group.classList.toggle('open', open);
      groupButton.setAttribute('aria-expanded', String(open));
    });
  });

  /* ------------------------------------------------------------------------
   * Sidebar drawer
   * --------------------------------------------------------------------- */

  var sidebar = document.querySelector('[data-sidebar]');
  var backdrop = document.querySelector('.VPBackdrop');
  var sidebarToggles = document.querySelectorAll('[data-sidebar-toggle]');
  var sidebarOpen = false;
  var backdropShown = false;

  function setSidebar(open) {
    if (!sidebar || open === sidebarOpen) return;
    sidebarOpen = open;
    sidebar.classList.toggle('open', open);
    each(sidebarToggles, function (btn) { btn.setAttribute('aria-expanded', String(open)); });
    if (backdrop) {
      if (open && !backdropShown) {
        backdropShown = true;
        transition(backdrop, 'fade', true);
      } else if (!open && backdropShown) {
        backdropShown = false;
        transition(backdrop, 'fade', false);
      }
    }
    if (open) lockBody();
    else unlockBody();
  }

  each(sidebarToggles, function (btn) {
    btn.addEventListener('click', function () { setSidebar(!sidebarOpen); });
  });
  if (backdrop) {
    backdrop.addEventListener('click', function () { setSidebar(false); });
  }
  mq(BREAKPOINT_LG).addEventListener('change', function (event) {
    if (event.matches) setSidebar(false);
  });

  /* Sidebar item collapse / active trail. */
  each(document.querySelectorAll('.VPSidebarItem.collapsible > .item'), function (item) {
    var box = item.parentElement;
    var caret = item.querySelector(':scope > .caret');
    function toggle(event) {
      if (event && event.target.closest('a')) return;
      var collapsed = box.classList.toggle('collapsed');
      if (caret) caret.setAttribute('aria-expanded', String(!collapsed));
    }
    if (caret) {
      caret.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        toggle();
      });
    }
    if (!box.classList.contains('is-link')) item.addEventListener('click', toggle);
  });

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      each(document.querySelectorAll('.no-transition'), function (el) { el.classList.remove('no-transition'); });
    });
  });

  /* ------------------------------------------------------------------------
   * Escape handling (screen, sidebar, outline, flyouts)
   * --------------------------------------------------------------------- */

  function closeOutline() {
    var panel = document.querySelector('[data-outline-toggle]');
    if (!panel) return;
    var items = document.getElementById('vp-local-outline');
    if (items) items.hidden = true;
    panel.classList.remove('open');
    panel.setAttribute('aria-expanded', 'false');
  }

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (screenOpen) {
      setScreen(false);
      if (navToggle) navToggle.focus();
    }
    if (sidebarOpen) setSidebar(false);
    closeOutline();
  });

  /* ------------------------------------------------------------------------
   * Local nav outline dropdown
   * --------------------------------------------------------------------- */

  var outlineToggle = document.querySelector('[data-outline-toggle]');
  var outlinePanel = outlineToggle && document.getElementById('vp-local-outline');
  if (outlineToggle && outlinePanel) {
    outlineToggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var open = outlinePanel.hidden;
      if (open) {
        var dropdown = document.querySelector('.VPLocalNavOutlineDropdown');
        if (dropdown) dropdown.style.setProperty('--vp-vh', window.innerHeight + 'px');
        transition(outlinePanel, 'flyout', true);
      } else {
        transition(outlinePanel, 'flyout', false);
      }
      outlineToggle.classList.toggle('open', open);
      outlineToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (event) {
      if (!outlinePanel.hidden && !outlinePanel.contains(event.target) && event.target !== outlineToggle) closeOutline();
    });
    outlinePanel.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeOutline();
    });
  }

  each(document.querySelectorAll('[data-return-top]'), function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* ------------------------------------------------------------------------
   * Flyouts (VPFlyout: nav language switch and the `⋯` menu)
   * --------------------------------------------------------------------- */

  each(document.querySelectorAll('.VPFlyout'), function (flyout) {
    var button = flyout.querySelector(':scope > .button');
    var menu = flyout.querySelector(':scope > .menu');
    if (!button || !menu) return;
    var openedByHover = false;

    function open() {
      button.setAttribute('aria-expanded', 'true');
    }
    function close() {
      button.setAttribute('aria-expanded', 'false');
      openedByHover = false;
    }

    button.addEventListener('pointerenter', function (event) {
      if (event.pointerType !== 'mouse' || button.getAttribute('aria-expanded') === 'true') return;
      open();
      openedByHover = true;
    });
    function leave(event) {
      if (event.pointerType !== 'mouse') return;
      var to = event.relatedTarget;
      if (to && (button.contains(to) || menu.contains(to))) return;
      close();
    }
    button.addEventListener('pointerleave', leave);
    menu.addEventListener('pointerleave', leave);
    button.addEventListener('click', function (event) {
      event.stopPropagation();
      if (button.getAttribute('aria-expanded') === 'true' && openedByHover) {
        openedByHover = false;
        return;
      }
      openedByHover = false;
      if (button.getAttribute('aria-expanded') === 'true') close();
      else open();
    });
    document.addEventListener('pointerdown', function (event) {
      if (button.getAttribute('aria-expanded') === 'true' && !flyout.contains(event.target)) close();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || button.getAttribute('aria-expanded') !== 'true') return;
      var restoreFocus = flyout.contains(document.activeElement);
      close();
      if (restoreFocus) button.focus();
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) close();
    });
  });

  /* ------------------------------------------------------------------------
   * Nav-bar priority+ overflow (port of composables/nav-overflow.ts)
   *
   * Collapse order under space pressure: social links → appearance switch →
   * translations → menu items right-to-left. Collapsed units move into the
   * `⋯` flyout instead of being clipped. They stay mounted but hidden
   * (visibility: hidden + absolute), so their natural widths stay measurable.
   * --------------------------------------------------------------------- */

  var navContent = document.querySelector('[data-nav-content]');
  var navExtra = document.querySelector('[data-nav-extra]');
  if (navContent && navExtra) {
    var navMenu = navContent.querySelector('.VPNavBarMenu');
    var navItems = Array.prototype.slice.call(navContent.querySelectorAll('[data-nav-item]'));
    var clusterEls = {
      translations: navContent.querySelector('[data-nav-cluster="translations"]'),
      appearance: navContent.querySelector('[data-nav-cluster="appearance"]'),
      socialLinks: navContent.querySelector('[data-nav-cluster="socialLinks"]')
    };
    var CLUSTER_ORDER = ['translations', 'appearance', 'socialLinks'];
    var SLACK = 24;
    var EXTRA_WIDTH_ESTIMATE = 48;

    var extraToggle = navExtra.querySelector('[data-nav-extra-toggle]');
    var extraMenu = navExtra.querySelector('[data-nav-extra-menu]');
    var overflowItems = navContent.ownerDocument.querySelector('[data-nav-overflow-items]');
    var overflowItemEls = Array.prototype.slice.call(navExtra.querySelectorAll('[data-overflow-index]'));
    var overflowGroups = {
      translations: navExtra.querySelector('[data-nav-overflow-translations]'),
      appearance: navExtra.querySelector('[data-nav-overflow-appearance]'),
      socialLinks: navExtra.querySelector('[data-nav-overflow-social]')
    };
    var extraWidth = EXTRA_WIDTH_ESTIMATE;

    function allVisible() {
      return { visibleItemCount: Infinity, translations: true, appearance: true, socialLinks: true };
    }

    function computeNavFit(input) {
      var itemsTotal = input.itemWidths.reduce(function (sum, w) { return sum + w; }, 0);
      var clusterTotal = (input.translations || 0) + (input.appearance || 0) + (input.socialLinks || 0);
      if (itemsTotal + clusterTotal <= input.available) return allVisible();
      var budget = input.available - input.extraWidth;
      if (itemsTotal > budget) {
        var used = 0;
        var visibleItemCount = 0;
        for (var i = 0; i < input.itemWidths.length; i++) {
          if (used + input.itemWidths[i] > budget) break;
          used += input.itemWidths[i];
          visibleItemCount++;
        }
        return {
          visibleItemCount: visibleItemCount,
          translations: input.translations == null,
          appearance: input.appearance == null,
          socialLinks: input.socialLinks == null
        };
      }
      var result = allVisible();
      var usedClusters = itemsTotal;
      var dropRest = false;
      CLUSTER_ORDER.forEach(function (unit) {
        var width = input[unit];
        if (width == null) return;
        if (dropRest || usedClusters + width > budget) {
          dropRest = true;
          result[unit] = false;
        } else {
          usedClusters += width;
        }
      });
      return result;
    }

    function applyNavFit(result) {
      var anything = result.visibleItemCount !== Infinity || !result.translations || !result.appearance || !result.socialLinks;
      navItems.forEach(function (el, index) {
        el.classList.toggle('collapsed', index >= result.visibleItemCount);
      });
      CLUSTER_ORDER.forEach(function (unit) {
        if (clusterEls[unit]) clusterEls[unit].classList.toggle('collapsed', !result[unit]);
      });
      var firstOverflow = result.visibleItemCount === Infinity ? navItems.length : result.visibleItemCount;
      overflowItemEls.forEach(function (el, index) {
        el.hidden = index < firstOverflow;
      });
      if (overflowItems) overflowItems.hidden = firstOverflow >= navItems.length;
      if (overflowGroups.translations) overflowGroups.translations.hidden = result.translations || !clusterEls.translations;
      if (overflowGroups.appearance) overflowGroups.appearance.hidden = result.appearance;
      if (overflowGroups.socialLinks) overflowGroups.socialLinks.hidden = result.socialLinks || !clusterEls.socialLinks;
      navExtra.hidden = !anything;
    }

    function measure(el) {
      return Math.max(el.offsetWidth, el.scrollWidth);
    }

    function updateNavOverflow() {
      if (!mq(BREAKPOINT_MD).matches) {
        applyNavFit(allVisible());
        return;
      }
      if (navExtra.offsetWidth > 0) extraWidth = navExtra.offsetWidth;
      var fixed = 0;
      Array.prototype.forEach.call(navContent.children, function (child) {
        if (child === navMenu || child === navExtra) return;
        for (var unit in clusterEls) {
          if (clusterEls[unit] === child) return;
        }
        // The site's search box carries a left margin so its visible edge lines
        // up with the H1. The upstream engine only measures offsetWidth, which
        // would leave that margin out of the budget and let the menu overflow
        // into the search field; include the horizontal margins.
        var style = getComputedStyle(child);
        fixed += child.offsetWidth +
          (parseFloat(style.marginLeft) || 0) +
          (parseFloat(style.marginRight) || 0);
      });
      var itemWidths = navItems.map(function (el) { return measure(el); });
      var clusterWidth = function (unit) {
        var el = clusterEls[unit];
        return el ? measure(el) : null;
      };
      applyNavFit(computeNavFit({
        itemWidths: itemWidths,
        translations: clusterWidth('translations'),
        appearance: clusterWidth('appearance'),
        socialLinks: clusterWidth('socialLinks'),
        available: navContent.clientWidth - fixed - SLACK,
        extraWidth: extraWidth
      }));
    }

    var navOverflowScheduled = false;
    function scheduleNavOverflow() {
      if (navOverflowScheduled) return;
      navOverflowScheduled = true;
      requestAnimationFrame(function () {
        navOverflowScheduled = false;
        updateNavOverflow();
      });
    }

    window.addEventListener('resize', scheduleNavOverflow);
    var navObserver = new ResizeObserver(scheduleNavOverflow);
    navObserver.observe(navContent);
    navItems.forEach(function (el) { navObserver.observe(el); });
    CLUSTER_ORDER.forEach(function (unit) {
      if (clusterEls[unit]) navObserver.observe(clusterEls[unit]);
    });
    mq(BREAKPOINT_MD).addEventListener('change', scheduleNavOverflow);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleNavOverflow).catch(function () {});
    }
    updateNavOverflow();
  }

  /* ------------------------------------------------------------------------
   * Outline scroll spy (port of composables/outline.ts useActiveAnchor)
   * --------------------------------------------------------------------- */

  var outlineLinks = Array.prototype.slice.call(document.querySelectorAll('.VPDocAside .outline-link'));
  var marker = document.querySelector('.VPDocAside .outline-marker');
  var prevActiveLink = null;
  var ignoreScrollOnce = false;

  function absoluteTop(element) {
    var top = 0;
    while (element && element !== document.body) {
      if (!element) return NaN;
      top += element.offsetTop;
      element = element.offsetParent;
    }
    return element ? top : NaN;
  }

  function outlineHeadings() {
    return Array.prototype.slice.call(document.querySelectorAll('.VPDoc h1[id], .VPDoc h2[id], .VPDoc h3[id], .VPDoc h4[id], .VPDoc h5[id], .VPDoc h6[id]'))
      .filter(function (el) { return el.id && el.hasChildNodes(); })
      .map(function (el) {
        return {
          link: '#' + el.id,
          top: absoluteTop(el),
          scrollMarginTop: parseFloat(getComputedStyle(el).scrollMarginTop) || 0
        };
      })
      .filter(function (item) { return !isNaN(item.top); })
      .sort(function (a, b) { return a.top - b.top; });
  }

  function activateOutlineLink(hash) {
    var activeLink = null;
    if (hash != null) {
      var id = hash.replace(/^#/, '');
      try { id = decodeURIComponent(id); } catch (e) { /* keep the raw fragment */ }
      for (var i = 0; i < outlineLinks.length; i++) {
        if (outlineLinks[i].getAttribute('href') === '#' + id) {
          activeLink = outlineLinks[i];
          break;
        }
      }
    }
    if (activeLink === prevActiveLink) return;
    if (prevActiveLink) prevActiveLink.classList.remove('active');
    prevActiveLink = activeLink;
    if (activeLink) {
      activeLink.classList.add('active');
      if (marker) {
        var parentTop = activeLink.offsetParent ? activeLink.offsetParent.offsetTop : 0;
        marker.style.top = (activeLink.offsetTop + parentTop + (activeLink.offsetHeight - marker.offsetHeight) / 2) + 'px';
        marker.style.opacity = '1';
      }
      activeLink.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } else if (marker) {
      marker.style.top = '';
      marker.style.opacity = '0';
    }
  }

  function updateOutline() {
    if (!outlineLinks.length) return;
    if (!mq(BREAKPOINT_XL).matches) return;
    if (ignoreScrollOnce) {
      ignoreScrollOnce = false;
      return;
    }
    var scrollY = window.scrollY;
    var innerHeight = window.innerHeight;
    var offsetHeight = document.body.offsetHeight;
    var isBottom = scrollY + innerHeight - offsetHeight >= 0;
    var headings = outlineHeadings();
    if (!headings.length) { activateOutlineLink(null); return; }
    if (scrollY < 1) { activateOutlineLink(null); return; }
    if (isBottom) { activateOutlineLink(headings[headings.length - 1].link); return; }
    var active = null;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].top > scrollY + headings[i].scrollMarginTop + 4) break;
      active = headings[i].link;
    }
    activateOutlineLink(active);
  }

  if (outlineLinks.length) {
    var outlineTimer = null;
    function scheduleOutline() {
      if (outlineTimer) return;
      outlineTimer = window.setTimeout(function () {
        outlineTimer = null;
        updateOutline();
      }, 100);
    }
    window.addEventListener('scroll', scheduleOutline, { passive: true });
    var aside = document.querySelector('.VPDocAside');
    if (aside) {
      aside.addEventListener('click', function (event) {
        if (!mq(BREAKPOINT_XL).matches) return;
        var link = event.target instanceof Element ? event.target.closest('a') : null;
        if (link && link.hash) {
          ignoreScrollOnce = true;
          activateOutlineLink(link.hash);
        }
      });
    }
    requestAnimationFrame(updateOutline);
  }

  /* ------------------------------------------------------------------------
   * Last updated
   * --------------------------------------------------------------------- */

  var lastUpdatedEls = document.querySelectorAll('time[data-last-updated]');
  if (lastUpdatedEls.length) {
    // The theme passes Intl date/time styles and an optional forced locale via
    // data attributes; the browser locale is only the fallback.
    var pageLang = root.lang || 'en';
    each(lastUpdatedEls, function (el) {
      var date = new Date(el.getAttribute('datetime'));
      if (isNaN(date.getTime())) return;
      var formatLang = el.getAttribute('data-locale') || navigator.language || pageLang;
      var options = {};
      var dateStyle = el.getAttribute('data-date-style') || 'full';
      var timeStyle = el.getAttribute('data-time-style') || 'full';
      if (dateStyle && dateStyle !== 'none') options.dateStyle = dateStyle;
      if (timeStyle && timeStyle !== 'none') options.timeStyle = timeStyle;
      var formatter;
      try {
        formatter = new Intl.DateTimeFormat(formatLang, options);
      } catch (e) {
        try { formatter = new Intl.DateTimeFormat(formatLang, { dateStyle: 'full', timeStyle: 'full' }); } catch (e2) { /* keep server value */ }
      }
      if (!formatter) return;
      el.textContent = formatter.format(date);
      if (formatLang !== pageLang) el.setAttribute('lang', formatLang);
    });
  }

  /* ------------------------------------------------------------------------
   * Search hotkey label ("⌘ K" on Apple platforms, "Ctrl K" elsewhere)
   * --------------------------------------------------------------------- */

  var metaKeyLabel = /Mac|iPhone|iPod|iPad/i.test(navigator.platform) ? '⌘' : 'Ctrl';
  each(document.querySelectorAll('[data-meta-key]'), function (el) {
    el.textContent = metaKeyLabel + ' K ';
  });

  /* ------------------------------------------------------------------------
   * Code blocks: copy button and alias label
   *
   * Zola renders `pre.giallo > code > span.giallo-l`; vp-doc.css expects the
   * reference theme's wrapper around it, which sass/_zola.scss emulates. The
   * copy button is the only element the reference theme injects, and `label=`
   * fence metadata (written by the GitBook converter) wins over the
   * grammar-name fallback.
   * --------------------------------------------------------------------- */

  var LANG_LABELS = {
    shellscript: 'sh',
    shellsession: 'console',
    viml: 'vim',
    plain: 'text',
    markdown: 'md',
    javascript: 'js',
    typescript: 'ts',
    yaml: 'yaml',
    powershell: 'powershell'
  };
  var copyLabel = root.getAttribute('data-copy-code-label') || 'Copy code';
  var copiedLabel = root.getAttribute('data-copied-label') || 'Copied';

  if (root.getAttribute('data-copy-code') !== 'false') {
    each(document.querySelectorAll('.vp-doc pre.giallo'), function (pre) {
      var code = pre.querySelector(':scope > code');
      if (!code) return;
      var grammar = pre.getAttribute('data-lang') || '';
      if (!pre.hasAttribute('data-label') && LANG_LABELS[grammar]) {
        pre.setAttribute('data-label', LANG_LABELS[grammar]);
      }
      if (pre.querySelector(':scope > button.copy')) return;
      var copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'copy';
      copy.title = copyLabel;
      copy.setAttribute('data-copied', copiedLabel);
      copy.setAttribute('aria-label', copyLabel);
      pre.appendChild(copy);
      copy.addEventListener('click', function () {
        var clone = code.cloneNode(true);
        each(clone.querySelectorAll('.giallo-ln'), function (ln) { ln.remove(); });
        var text = clone.textContent;
        var done = function () {
          copy.classList.add('copied');
          setTimeout(function () { copy.classList.remove('copied'); }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var area = document.createElement('textarea');
          area.value = text;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(area);
          done();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
   * Image zoom (mediumZoom on standalone prose images; linked images keep
   * their link, and `data-no-zoom` opts a figure out)
   * --------------------------------------------------------------------- */

  if (typeof window.mediumZoom === 'function') {
    window.mediumZoom('.vp-doc img:not(a img):not([data-no-zoom])', { background: 'transparent' });
  }
})();
