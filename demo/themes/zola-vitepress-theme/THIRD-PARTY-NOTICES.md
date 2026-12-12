# 第三方资源与许可

本主题包含或改编了以下第三方作品。完整许可文本位于 `licenses/`。

## VitePress 默认主题

- 项目：<https://github.com/vuejs/vitepress>
- 许可：MIT，见 `licenses/VITEPRESS-MIT.txt`
- 使用范围：`sass/vendor/` 是 VitePress 2.0.0-alpha.21 `src/client/theme-default/styles/` 中无作用域样式表（`vars.css`、`base.css`、`icons.css`、`utils.css`、`components/vp-doc.css`、`components/vp-code.css`）的逐字副本；`sass/_nav.scss` 等组件样式与 `templates/` 的页面结构改编自同一版本的默认主题。

## vitepress-plugin-pagefind 搜索界面

- 项目：<https://github.com/ATQQ/vitepress-plugin-pagefind>
- 许可：MIT
- 使用范围：`sass/vendor/_search.scss` 取自 docs.bsdcn.org 构建产物中该插件的样式（部署版本早于最新 npm 发布）；`templates/partials/search-modal.html`、`static/js/search.js` 与 `templates/partials/pagefind-logo.html` 改编自 0.4.22 版；Pagefind 标志版权归 Pagefind 项目所有。

## Inter

- 项目：<https://github.com/rsms/inter>
- 许可：SIL Open Font License 1.1，见 `licenses/INTER-OFL.txt`
- 使用范围：`static/fonts/inter/` 与 `static/css/fonts.css` 中的 `Inter`、`Inter Core` 字体面，来自 VitePress 2.0.0-alpha.21 npm 包自带的字体子集。

## 霞鹜文楷屏幕阅读版（LXGW WenKai Screen）

- 项目：<https://github.com/lxgw/LxgwWenKai-Screen>
- 许可：SIL Open Font License 1.1，见 `licenses/LXGW-OFL.txt`
- 使用范围：`static/fonts/lxgw-wenkai-gb-screen/` 与 `static/fonts/lxgw-wenkai-mono-gb-screen/`，来自 npm 包 `lxgw-wenkai-screen-web` 1.530.0。
- 版权：Copyright 2021-2026 LXGW；Copyright 2022-2026 LXGW（LXGW WenKai GB），保留字体名“霞鹜”“霞鶩”“落霞孤鹜”“落霞孤鶩”“LXGW”。

## MathJax

- 项目：<https://www.mathjax.org/>
- 许可：Apache License 2.0，见 `licenses/MATHJAX-APACHE-2.0.txt`
- 使用范围：`static/js/mathjax/`，来自 npm 包 `mathjax` 4.1.3 的 `tex-svg.js` 与 TeX 扩展，以及 `@mathjax/mathjax-newcm-font` 4.1.3 的 SVG 字体动态范围（`mathjax-newcm-font/svg/dynamic/`）。

## medium-zoom

- 项目：<https://github.com/francoischalifour/medium-zoom>
- 许可：MIT，见 `licenses/MEDIUM-ZOOM-MIT.txt`
- 使用范围：`static/js/medium-zoom.min.js`，来自 npm 包 `medium-zoom` 1.1.0。

## Pagefind

- 项目：<https://pagefind.app/>
- 许可：MIT
- 使用范围：搜索索引与运行时由站点构建时通过 `pagefind` 生成，不随主题仓库分发。

## Simple Icons

- 项目：<https://simpleicons.org/>
- 许可：CC0 1.0，见 `licenses/SIMPLE-ICONS-CC0.md`
- 使用范围：`sass/vendor/_simple-icons.scss` 中的 `vpi-simple-icons-*` 图标，由 `bin/build-icons.ts` 从 `@iconify-json/simple-icons` 1.2.99（VitePress 2.0.0-alpha.21 使用的图标集）生成。

## Lucide

- 项目：<https://lucide.dev/>
- 许可：ISC，见 `licenses/LUCIDE-ISC.txt`
- 使用范围：`sass/vendor/_icons.scss` 中的界面图标（经 VitePress 的图标样式转引）。
