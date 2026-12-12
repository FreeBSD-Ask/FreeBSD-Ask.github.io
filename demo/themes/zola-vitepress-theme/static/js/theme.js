/* zola-vitepress-theme interactions.
 *
 * Everything the reference site hydrates client-side, as plain ES2020 with no
 * build step: appearance switch, mobile nav screen, sidebar drawer, flyouts,
 * the nav-bar overflow engine, the outline scroll spy, code-block copy
 * buttons, last-updated formatting, image captions and zoom. The
 * server-rendered markup is complete; this file only adds state and behaviour.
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

  // Only the element that carries the enter/leave classes decides when the
  // transition is over. Walking its subtree used to call getComputedStyle on
  // up to 80 nodes per open/close, which forced a full style recalculation
  // just to read durations the root already reports.
  function longestTransition(el) {
    var max = 0;
    var cs = getComputedStyle(el);
    var durations = (cs.transitionDuration || '0s').split(',');
    var delays = (cs.transitionDelay || '0s').split(',');
    for (var i = 0; i < durations.length; i++) {
      var d = parseFloat(durations[i]) * (durations[i].indexOf('ms') > -1 ? 1 : 1000);
      var delay = parseFloat(delays[Math.min(i, delays.length - 1)] || '0') * ((delays[Math.min(i, delays.length - 1)] || '').indexOf('ms') > -1 ? 1 : 1000);
      if (d + delay > max) max = d + delay;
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
   * 外观（浅色 / 跟随系统 / 深色）
   *
   * 存储值只认 light、auto、dark，其余一律按 auto 处理，与 base.html 内联脚本
   * 的规则相同。auto 跟随 prefers-color-scheme，并在系统主题变化时实时更新；
   * 显式选择的 light / dark 不受系统影响。
   * --------------------------------------------------------------------- */

  var systemDark = mq('(prefers-color-scheme: dark)');
  var appearanceTriggers = document.querySelectorAll('[data-appearance-toggle]');
  var appearanceOptions = document.querySelectorAll('[data-appearance-option]');
  var currentAppearance = 'auto';

  function optionLabel(value) {
    var option = document.querySelector('[data-appearance-option="' + value + '"]');
    return option ? option.textContent.trim() : '';
  }

  var appearanceLabels = {
    light: optionLabel('light'),
    auto: optionLabel('auto'),
    dark: optionLabel('dark')
  };
  // 触发按钮的名字由控件名与当前模式拼成，如“主题：跟随系统”。
  // 中日文用全角冒号，其余语言用半角冒号加空格。
  var appearanceSeparator = /^(zh|ja)/i.test(root.lang || '') ? '：' : ': ';

  function storedAppearance() {
    try {
      var value = localStorage.getItem(APPEARANCE_KEY);
      return value === 'light' || value === 'dark' ? value : 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function isDark(value) {
    return value === 'dark' || (value === 'auto' && systemDark.matches);
  }

  // 开关滑块显示的是生效的主题（日或月）；模式本身写在按钮的名字里，
  // 并在菜单项、分段按钮上以 aria-checked 标出。
  function renderAppearance() {
    var state = appearanceLabels[currentAppearance] || '';
    each(appearanceTriggers, function (button) {
      var label = button.getAttribute('data-appearance-label');
      var name = label ? (state ? label + appearanceSeparator + state : label) : state;
      if (name) {
        button.setAttribute('aria-label', name);
        button.setAttribute('title', name);
      }
    });
    each(appearanceOptions, function (option) {
      var checked = option.getAttribute('data-appearance-option') === currentAppearance;
      option.setAttribute('aria-checked', String(checked));
      // 分段按钮（role="radio"）是漫游 Tab 位：只有当前项留在 Tab 序列里
      if (option.getAttribute('role') === 'radio') option.tabIndex = checked ? 0 : -1;
    });
  }

  function applyAppearance(value) {
    currentAppearance = value;
    var dark = isDark(value);
    root.classList.toggle('dark', dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
    renderAppearance();
  }

  function setAppearance(value) {
    try { localStorage.setItem(APPEARANCE_KEY, value); } catch (e) {}
    applyAppearance(value);
  }

  // base.html 的内联脚本已在首次绘制前应用过存储值；这里重新读一次，让各个
  // 控件与之一致，其间系统主题若已变化也一并跟上。
  applyAppearance(storedAppearance());

  if (systemDark.addEventListener) {
    systemDark.addEventListener('change', function () {
      // 只有跟随系统时才跟着变，显式选择不受影响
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
  // The server renders the bar with `top`; reading scrollY here would force a
  // synchronous layout of the whole nav before first paint. Scroll events
  // (including the one fired after scroll restoration) keep the state in sync.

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
    // The screen fills the viewport, so the only way back used to be the
    // hamburger. Treat a tap on blank screen space as a dismissal, while
    // leaving controls (links, buttons, inputs, the appearance switch) alone.
    // A pointer that moved means the user was scrolling the screen, not
    // tapping it; ignore that click.
    var screenTap = null;
    navScreen.addEventListener('pointerdown', function (event) {
      screenTap = { x: event.clientX, y: event.clientY };
    });
    navScreen.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setScreen(false);
        return;
      }
      if (event.target.closest('button, input, select, textarea, label, [role="button"], .VPSwitch')) return;
      if (screenTap && Math.hypot(event.clientX - screenTap.x, event.clientY - screenTap.y) > 10) return;
      setScreen(false);
    });
    // Anything outside the screen (the rest of the nav bar, the inert page)
    // also dismisses it. The toggle is handled by its own listener.
    document.addEventListener('click', function (event) {
      if (!screenOpen) return;
      if (navScreen.contains(event.target) || (navToggle && navToggle.contains(event.target))) return;
      setScreen(false);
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
   * Flyouts (VPFlyout: nav language switch, the `⋯` menu and the appearance
   * trigger)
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
   * 第二行分类下拉在窄屏的定位
   *
   * 窄屏的分类行要横向滚动，`overflow-x: auto` 同时裁掉纵向溢出的绝对定位
   * 面板，所以样式表把它改成 fixed 通栏面板。顶栏在 60rem 以下不吸顶，
   * `top: 109px` 只在页面顶部正确；展开时按分类行的实际底边重算一次，
   * 页面滚动过也能贴住按钮。
   * --------------------------------------------------------------------- */

  each(document.querySelectorAll('.VPNavBarSections .VPFlyout'), function (flyout) {
    var button = flyout.querySelector(':scope > .button');
    var menu = flyout.querySelector(':scope > .menu');
    if (!button || !menu) return;
    function place() {
      if (window.matchMedia('(min-width: 48rem)').matches) {
        menu.style.removeProperty('top');
        return;
      }
      var bottom = flyout.getBoundingClientRect().bottom;
      menu.style.top = Math.max(0, Math.round(bottom)) + 'px';
    }
    button.addEventListener('pointerenter', place);
    button.addEventListener('focus', place);
    button.addEventListener('click', place);
  });

  /* ------------------------------------------------------------------------
   * 外观菜单与分段按钮
   *
   * 触发按钮与面板是上面那段弹出层逻辑处理的 VPFlyout，悬停、点击、Escape 与
   * 点击外部收起都已经生效，这里不再重复。补的是 menubutton 的键盘约定
   * （WAI-ARIA APG）：键盘展开后焦点落在当前项，方向键在各项间移动，Enter 或
   * 空格选中焦点所在项，Tab 离开时收起，收起后焦点回到触发按钮。
   *
   * 本段必须排在上面那段 VPFlyout 循环之后：触发按钮的 click 监听依赖那边的
   * 监听先执行，读到 aria-expanded 的最新值再决定是否移动焦点。
   * --------------------------------------------------------------------- */

  function focusedIndex(list) {
    var index = -1;
    each(list, function (el, i) {
      if (el === document.activeElement) index = i;
    });
    return index;
  }

  each(document.querySelectorAll('[data-appearance-menu]'), function (flyout) {
    var button = flyout.querySelector(':scope > .button');
    var menu = flyout.querySelector(':scope > .menu');
    var items = menu ? menu.querySelectorAll('[data-appearance-option]') : [];
    if (!button || !items.length) return;

    function isOpen() {
      return button.getAttribute('aria-expanded') === 'true';
    }

    function checkedIndex() {
      var index = 0;
      each(items, function (item, i) {
        if (item.getAttribute('aria-checked') === 'true') index = i;
      });
      return index;
    }

    function moveTo(index) {
      items[(index + items.length) % items.length].focus();
    }

    button.addEventListener('click', function (event) {
      // 键盘触发的 click（Enter、空格）没有坐标：菜单展开后把焦点交给当前项。
      // 鼠标点开时焦点留在按钮上，按方向键再进入菜单。
      if (event.detail === 0 && isOpen()) moveTo(checkedIndex());
    });

    button.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      // 方向键在按钮上直接展开菜单：向下进入当前项，向上进入最后一项
      event.preventDefault();
      button.setAttribute('aria-expanded', 'true');
      moveTo(event.key === 'ArrowDown' ? checkedIndex() : items.length - 1);
    });

    menu.addEventListener('keydown', function (event) {
      var index = focusedIndex(items);
      var target = null;
      if (event.key === 'ArrowDown') target = index < 0 ? 0 : index + 1;
      else if (event.key === 'ArrowUp') target = index < 0 ? items.length - 1 : index - 1;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = items.length - 1;
      if (target === null) return;
      event.preventDefault();
      moveTo(target);
    });

    // Tab 离开按钮与面板时收起菜单（菜单项不在 Tab 序列里）
    flyout.addEventListener('focusout', function (event) {
      if (!flyout.contains(event.relatedTarget)) button.setAttribute('aria-expanded', 'false');
    });

    // 悬停展开的面板在指针移出时由上面的通用逻辑收起；若此时焦点还在菜单项
    // 上，随 visibility 隐藏的项会丢焦点，把它交还触发按钮。
    flyout.addEventListener('pointerleave', function () {
      if (!isOpen() && menu.contains(document.activeElement)) button.focus();
    });

    each(items, function (item) {
      item.addEventListener('click', function () {
        setAppearance(item.getAttribute('data-appearance-option'));
        // 选完收起菜单，焦点回到触发按钮
        button.setAttribute('aria-expanded', 'false');
        button.focus();
      });
    });
  });

  // 导航屏幕里的分段按钮（radiogroup）：方向键在选项间移动并直接切换，当前项
  // 独占 Tab 位，与原生单选按钮的键盘行为一致。
  each(document.querySelectorAll('[data-appearance-group]'), function (group) {
    var radios = group.querySelectorAll('[data-appearance-option]');
    if (!radios.length) return;

    group.addEventListener('keydown', function (event) {
      var index = focusedIndex(radios);
      // 焦点不在任何一项上时，以当前项为起点
      if (index < 0) {
        each(radios, function (radio, i) {
          if (radio.getAttribute('aria-checked') === 'true') index = i;
        });
      }
      // 从右到左书写的页面里，左右方向键的含义对调
      var rtl = root.dir === 'rtl';
      var forward = event.key === 'ArrowDown' || event.key === (rtl ? 'ArrowLeft' : 'ArrowRight');
      var backward = event.key === 'ArrowUp' || event.key === (rtl ? 'ArrowRight' : 'ArrowLeft');
      var target = null;
      if (forward) target = index + 1;
      else if (backward) target = index - 1;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = radios.length - 1;
      if (target === null) return;
      event.preventDefault();
      var radio = radios[(target + radios.length) % radios.length];
      radio.focus();
      setAppearance(radio.getAttribute('data-appearance-option'));
    });

    each(radios, function (radio) {
      radio.addEventListener('click', function () {
        setAppearance(radio.getAttribute('data-appearance-option'));
      });
    });
  });

  /* ------------------------------------------------------------------------
   * Nav-bar priority+ overflow (port of composables/nav-overflow.ts)
   *
   * Collapse order under space pressure: translations → menu items
   * right-to-left. The appearance switch and social links (RSS among them)
   * are fixed bar utilities: their widths count as fixed occupancy and they
   * never move into the `⋯` flyout. Collapsed units stay mounted but hidden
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
    // Only the language switch may collapse; appearance and social links are
    // pinned to the bar.
    var COLLAPSIBLE_CLUSTERS = ['translations'];
    var PINNED_CLUSTERS = ['appearance', 'socialLinks'];
    var SLACK = 24;
    var EXTRA_WIDTH_ESTIMATE = 48;

    var extraToggle = navExtra.querySelector('[data-nav-extra-toggle]');
    var extraMenu = navExtra.querySelector('[data-nav-extra-menu]');
    var overflowItems = navContent.ownerDocument.querySelector('[data-nav-overflow-items]');
    var overflowItemEls = Array.prototype.slice.call(navExtra.querySelectorAll('[data-overflow-index]'));
    var overflowTranslations = navExtra.querySelector('[data-nav-overflow-translations]');
    var extraWidth = EXTRA_WIDTH_ESTIMATE;

    function allVisible() {
      return { visibleItemCount: Infinity, translations: true };
    }

    function computeNavFit(input) {
      var itemsTotal = input.itemWidths.reduce(function (sum, w) { return sum + w; }, 0);
      var translationsWidth = input.translations || 0;
      if (itemsTotal + translationsWidth <= input.available) return allVisible();
      var budget = input.available - input.extraWidth;
      if (itemsTotal > budget) {
        var used = 0;
        var visibleItemCount = 0;
        for (var i = 0; i < input.itemWidths.length; i++) {
          if (used + input.itemWidths[i] > budget) break;
          used += input.itemWidths[i];
          visibleItemCount++;
        }
        // Once menu items overflow, the language switch joins them.
        return { visibleItemCount: visibleItemCount, translations: input.translations == null };
      }
      return { visibleItemCount: Infinity, translations: itemsTotal + translationsWidth <= budget };
    }

    function applyNavFit(result) {
      var anything = result.visibleItemCount !== Infinity || !result.translations;
      navItems.forEach(function (el, index) {
        el.classList.toggle('collapsed', index >= result.visibleItemCount);
      });
      if (clusterEls.translations) clusterEls.translations.classList.toggle('collapsed', !result.translations);
      var firstOverflow = result.visibleItemCount === Infinity ? navItems.length : result.visibleItemCount;
      overflowItemEls.forEach(function (el, index) {
        el.hidden = index < firstOverflow;
      });
      if (overflowItems) overflowItems.hidden = firstOverflow >= navItems.length;
      if (overflowTranslations) overflowTranslations.hidden = result.translations || !clusterEls.translations;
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
      // Pinned clusters never collapse, so subtract their natural widths
      // from the space the menu and the language switch can use.
      PINNED_CLUSTERS.forEach(function (unit) {
        if (clusterEls[unit]) fixed += measure(clusterEls[unit]);
      });
      var itemWidths = navItems.map(function (el) { return measure(el); });
      applyNavFit(computeNavFit({
        itemWidths: itemWidths,
        translations: clusterEls.translations ? measure(clusterEls.translations) : null,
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
    COLLAPSIBLE_CLUSTERS.concat(PINNED_CLUSTERS).forEach(function (unit) {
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
    // At the top of the page nothing can be active. Return before reading
    // innerHeight/offsetHeight or measuring headings: those reads force a
    // synchronous layout during load, which browsers report as a reflow
    // warning (and the startup frame otherwise pays for a full layout).
    if (scrollY < 1) { activateOutlineLink(null); return; }
    var innerHeight = window.innerHeight;
    var offsetHeight = document.body.offsetHeight;
    var isBottom = scrollY + innerHeight - offsetHeight >= 0;
    var headings = outlineHeadings();
    if (!headings.length) { activateOutlineLink(null); return; }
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

  // The language tag and the copy button live inside the block's horizontal
  // scroll container, so scrolling the code drags them away from the border.
  // Publish the offset; the stylesheet translates both back (sass/_zola.scss).
  each(document.querySelectorAll('.vp-doc pre.giallo'), function (pre) {
    if (pre.hasAttribute('data-scroll-sync')) return;
    pre.setAttribute('data-scroll-sync', '');
    var sync = function () {
      pre.style.setProperty('--giallo-scroll-x', pre.scrollLeft + 'px');
    };
    pre.addEventListener('scroll', sync, { passive: true });
    sync();
  });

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
      copy.textContent = copyLabel;
      copy.setAttribute('data-copied', copiedLabel);
      copy.setAttribute('aria-label', copyLabel);
      pre.appendChild(copy);
      copy.addEventListener('click', function () {
        var clone = code.cloneNode(true);
        each(clone.querySelectorAll('.giallo-ln'), function (ln) { ln.remove(); });
        var text = clone.textContent;
        var done = function () {
          copy.classList.add('copied');
          copy.textContent = copiedLabel;
          setTimeout(function () {
            copy.classList.remove('copied');
            copy.textContent = copyLabel;
          }, 1500);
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
   * 图片题注
   *
   * 正文里独立成段的图片，只要 alt 非空，就包成 <figure class="vp-figure">，
   * 题注取 alt。以下图片保持原样：链接里的图片、作者已经放进 <figure> 的
   * 图片、声明了 data-no-caption 的图片，以及行内表情、徽标这类小图。
   * 必须排在下面的 mediumZoom 初始化之前，放大才作用到包好的图片上。
   * --------------------------------------------------------------------- */

  var CAPTION_MIN_WIDTH = 64;
  // 这些容器只允许短语内容，或者图片必须留在原位（链接的点击区域、
  // <picture> 的 source 兄弟节点），其中的图片不改成 figure
  var CAPTION_EXCLUDES = 'a, figure, figcaption, picture, button, label, summary, h1, h2, h3, h4, h5, h6';

  // 段落里只有图片与空白：这些图片各占一行，可以整体改成 figure
  function isImageParagraph(p) {
    for (var node = p.firstChild; node; node = node.nextSibling) {
      if (node.nodeType === 8) continue;
      if (node.nodeType === 3 && !node.nodeValue.trim()) continue;
      if (node.nodeType === 1 && node.tagName === 'IMG') continue;
      return false;
    }
    return true;
  }

  // 渲染宽度优先：原图很大、被缩成行内表情大小的图片不算插图
  function captionWidth(img) {
    var rendered = img.getBoundingClientRect().width;
    if (rendered > 0) return rendered;
    if (img.naturalWidth) return img.naturalWidth;
    // 图片未加载时用 width 属性兜底
    var declared = parseInt(img.getAttribute('width') || '', 10);
    return isNaN(declared) ? 0 : declared;
  }

  // true / false 表示现在就能判断，null 表示要等图片加载后再量
  function captionSized(img) {
    // 加载失败的图片（complete 为真却没有固有尺寸）浏览器会直接显示 alt 文字，
    // 再加题注就是重复一遍
    if (img.complete && !img.naturalWidth) return false;
    var width = captionWidth(img);
    if (width > 0) return width >= CAPTION_MIN_WIDTH;
    return img.complete ? false : null;
  }

  // 段落里的图片换成了 figure，而 <p> 不允许包含 figure 这样的块级元素：
  // 用这些块级节点顶替整个段落，没得到题注的图片原样包回 <p>
  function splitImageParagraph(p) {
    var parent = p.parentNode;
    if (!parent) return;
    var fragment = document.createDocumentFragment();
    var rest = null;
    function flush() {
      if (rest && rest.querySelector('img')) fragment.appendChild(rest);
      rest = null;
    }
    var paragraphClass = p.getAttribute('class');
    while (p.firstChild) {
      var node = p.firstChild;
      p.removeChild(node);
      if (node.nodeType === 1 && node.tagName === 'FIGURE') {
        if (paragraphClass) node.className += ' ' + paragraphClass;
        flush();
        fragment.appendChild(node);
      } else {
        if (!rest) rest = p.cloneNode(false);
        rest.appendChild(node);
      }
    }
    flush();
    // 整个段落只变成一个 figure 时，段落上的其余属性（锚点 id、data-* 等）
    // 一并移交，原始 HTML 里指向段落的锚点不至于失效
    var only = fragment.firstChild;
    if (only && only === fragment.lastChild) {
      each(p.attributes, function (attr) {
        if (attr.name !== 'class') only.setAttribute(attr.name, attr.value);
      });
    }
    parent.replaceChild(fragment, p);
  }

  function wrapInFigure(img) {
    // 等待加载的图片可能在加载前就被别的脚本移走了
    if (!img.parentNode) return;
    var figure = document.createElement('figure');
    figure.className = 'vp-figure';
    var caption = document.createElement('figcaption');
    caption.textContent = img.alt;
    img.parentNode.insertBefore(figure, img);
    figure.appendChild(img);
    figure.appendChild(caption);
    var p = figure.parentNode;
    if (p && p.tagName === 'P') splitImageParagraph(p);
  }

  // 先把所有图片量完再动手改文档，避免每包一张图都强制一次重排
  var captionReady = [];
  var captionPending = [];
  each(document.querySelectorAll('.vp-doc img'), function (img) {
    if (img.closest(CAPTION_EXCLUDES) || !img.alt.trim() || img.hasAttribute('data-no-caption')) return;
    // 与文字或其它元素同处一个段落的图片是行内插图，块级题注会把句子拆开
    var parent = img.parentElement;
    if (parent && parent.tagName === 'P' && !isImageParagraph(parent)) return;
    var sized = captionSized(img);
    if (sized === true) captionReady.push(img);
    else if (sized === null) captionPending.push(img);
  });
  each(captionReady, wrapInFigure);
  // 图片还没加载，也没有 width 属性可用：等加载完再量
  each(captionPending, function (img) {
    img.addEventListener('load', function onLoad() {
      img.removeEventListener('load', onLoad);
      if (captionWidth(img) >= CAPTION_MIN_WIDTH) wrapInFigure(img);
    });
  });

  /* ------------------------------------------------------------------------
   * Image zoom (mediumZoom on standalone prose images; linked images keep
   * their link, and `data-no-zoom` opts a figure out)
   * --------------------------------------------------------------------- */

  if (typeof window.mediumZoom === 'function') {
    window.mediumZoom('.vp-doc img:not(a img):not([data-no-zoom])', { background: 'transparent' });
  }
})();
