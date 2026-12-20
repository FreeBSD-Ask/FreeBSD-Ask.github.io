# FreeBSD 中文文档

FreeBSD 中文社区的多文档聚合站：把分散在不同仓库的中文文档转换成统一的 Zola 站点，共享顶部导航、侧栏与全站搜索。

- 正式站点：<https://doc.bsdcn.org>（Vercel，生产分支 `zola-site`）
- 旧地址：<https://docs.bsdcn.org>（GitHub Pages，只保留一个跳转页）

**请勿向本仓库的子模块直接提交 PR。** 每份文档的编辑入口仍是各自的 GitHub 仓库；本仓库只负责聚合、构建与发布。

## 与主题的关系

站点外壳（模板、样式、搜索、转换器）来自子模块 `themes/zola-vitepress-theme`，该仓库不包含任何 FreeBSD 专属内容。凡是站点自己的信息——标题、描述、导航、社交链接、站点图标、统计代码与首页正文——都写在根目录的 `site.toml`（项目配置）里，由主题的多文档构建器（`gitbook2zola build --config`）读取，最终生成为 `demo/zola.toml` 的 `[extra]`。

项目配置与主题配置分离：主题的模板默认值与全部主题选项在主题仓库的 `theme.toml`，本项目的 `site.toml` 顶层只写站点身份与构建输入，主题选项的覆盖写在 `[extra]` 表里（当前只有 `site_title`、`logo`、`favicon`、`pagefind = true` 与站点自己的 `not_found`；其余继承主题默认值）。`[extra]` 是通用透传表：以后主题新增的选项、`i18n`、`language_names`、`font_preload` 等嵌套表都可以直接写在这里，不需要改转换器；需要覆盖 Zola 顶层设置（`minify_html`、`feed_limit`、`markdown.highlighting` 等）时在 `site.toml` 增加可选的 `[zola]` 表。站点品牌文件放在 `static/`，由 `--site-assets static` 整目录安全复制到生成站点的 `static/` 根（拒绝符号链接与越界路径），图标名由 `[extra]` 的 `logo`/`favicon` 显式指定。换主题或换部署壳时，只需要改 `site.toml` 与 `docs.json`，不需要改主题仓库。

## 目录

| 路径 | 作用 |
| ---- | ---- |
| `docs.json` | 参与聚合的文档清单（`slug`、目录、标题、仓库、静态资源模式） |
| `site.toml` | 项目配置：站点身份、导航、社交链接、统计与首页正文；主题选项覆盖写在 `[extra]` |
| `sources/<dir>/` | 各文档仓库的源码，全部登记为 git 子模块 |
| `themes/zola-vitepress-theme/` | 主题子模块：转换器、Zola 模板、Sass、Pagefind 搜索与统一的安装/构建脚本 |
| `static/` | 站点品牌资源（`logo.svg`、`favicon.ico`）；`--site-assets` 整目录复制进生成站点的 `static/` 根 |
| 主题的 `gitbook2zola` | 按 `docs.json` 逐本调用主题的转换器，合并内容并生成 `demo/`；本仓库不再有自己的构建脚本 |
| `pages/` | GitHub Pages 的跳转页（根路径与 404 深链接） |
| `vercel.json` | Vercel 构建配置：调用主题的 `scripts/install-zola.sh`、`scripts/install-pagefind.sh` 与 `scripts/build-site.sh`，输出 `demo/public` |
| `demo/` | 生成的 Zola 站点源码，由工作流重建并推送到 `zola-site` 分支 |

统计配置（Google Analytics 的加载脚本与配置 ID）只存在于 `site.toml`，本文档与其他仓库不再重复记录具体值。

## 收录的文档

当前收录 27 个中文文档：

- FreeBSD 从入门到跑路
- FreeBSD 期刊
- FreeBSD 状态报告
- FreeBSD 发行说明
- FreeBSD 手册
- FreeBSD 文档项目新贡献者入门
- FreeBSD 项目模型：开发模式
- FreeBSD Port 开发者手册
- FreeBSD 开发者手册
- FreeBSD 架构手册
- FreeBSD 项目文章
- FreeBSD 项目书籍
- 4.3 BSD UNIX 操作系统设计与实现
- UNIX 四分之一世纪
- Unix 痛恨者手册
- UNIX 生活
- 网络文章集锦
- OpenZFS 文档
- 树莓派中文文档
- UEFI/BIOS 注解
- BSD 家族导论
- OpenBSD 手册
- DragonFlyBSD 中文文档
- NetBSD 指南
- NetBSD 文档：常见问题与操作指南
- NetBSD 内部机制
- pkgsrc 指南

新增文档：在 `docs.json` 里登记 `slug`、`dir`、`title` 与 `repo`，把书稿仓库添加为 `sources/<dir>` 子模块，然后推送即可触发重建。SHA-256 对象格式的仓库无法登记为 SHA-1 超级工程的 gitlink；`dev-model`、`fdp-primer` 已转为 SHA-1 并登记为子模块。

## 本地构建

需要 Zola 0.23.6、Rust 1.100.1 与 Pagefind 1.6.0（独立二进制，放进 `PATH`）。先执行 `git submodule update --init --recursive` 检出各文档仓库。构建器不会自动克隆书稿：只有显式加 `--auto-clone` 时才按 `docs.json` 的 `repo` 完整克隆，页面的日期依赖完整提交历史，不能用浅克隆。

```sh
cargo run --release --manifest-path themes/zola-vitepress-theme/tools/Cargo.toml \
  -p gitbook2zola -- build \
  --config docs.json --sources sources --output demo \
  --base-url https://doc.bsdcn.org \
  --theme-path themes/zola-vitepress-theme \
  --site-config site.toml \
  --site-assets static
cd demo
sh build.sh
```

产物在 `demo/public/`。只预览 Zola 输出可以执行 `cd demo && zola serve`；完整搜索需要先跑 `sh build.sh` 生成 Pagefind 索引。

## CI 与发布

### `sync_deploy.yml` —— 同步文档并重新生成站点

- **触发**：影响站点生成的改动（`.gitmodules`、`docs.json`、`site.toml`、`vercel.json`、`static/`、`sources/`、`themes/`）、每 30 分钟的定时任务，以及手动 `workflow_dispatch`。
- **同步作业**（`sync`）：逐个子模块 `fetch` 后按 `.gitmodules` 配置的跟踪分支强制检出；只把发生变动的子模块指针提交并以 `github-actions[bot]` 推送到 `main`，没有变动就不产生提交。`main` 始终记录实际参与构建的主题与文档提交。
- **构建作业**（`build`）：检出同步作业输出的提交（非 `main` 的手动触发回退到 `github.sha`），直接使用其中已提交的子模块指针，用主题的 Rust 构建器生成 `demo/`；`zola check` 与 `sh build.sh` 通过后删除主题符号链接并上传站点源码（不含 `public/`）。该作业不持有写入凭据。构建作业在每次触发时都无条件执行，因此上次构建失败后，下一次定时运行即使没有新的子模块变动也会重试。
- **发布作业**（`publish`）：独立作业，只下载制品并把 `demo/` 与 `vercel.json` 强推到 `zola-site` 分支；令牌只在最后一次 `git push` 出现。主题以子模块 gitlink 记录在部署分支的 `demo/themes/zola-vitepress-theme`，不再复制主题文件。部署分支每次用单个提交覆盖，提交说明记录本次使用的主仓库、主题与各文档提交号；生成的树与当前部署分支一致时，若上次 Vercel 部署为 `success` 则跳过推送，若为 `failure`/`error` 则用相同树重推一个新提交以触发重试。
- **发布**：Vercel 的生产分支是 `zola-site`。`vercel.json` 的安装命令调用主题子模块的 `scripts/install-zola.sh`（Zola 0.23.6 musl，校验 sha256）与 `scripts/install-pagefind.sh`（Pagefind 1.6.0 扩展版），构建命令调用 `scripts/build-site.sh` 执行 `zola build`、复制 `/feed.rss` 别名并用 Pagefind 建索引——构建阶段不安装 Bun、Node.js 或 Python。Vercel 检出时会初始化部署分支里的主题子模块，并检出到 gitlink 指定的提交。
- **非 `main` 的手动触发**：跳过同步作业，按所选 ref 已提交的子模块指针只跑构建作业，不发布；并发组按分支区分。

### `pages.yml` —— GitHub Pages 跳转

聚合站的 `public/` 约 1.6 GB，超过 GitHub Pages 的 1 GB 上限，因此不在 Pages 上构建文档，只发布一个极小的跳转页：

- 根路径跳到 <https://doc.bsdcn.org/>；
- 404 页把旧书路径 `/di-…` 映射到聚合站的 `/book/di-…`，保留旧书签。

## 许可

本仓库为 BSD-2-Clause。各子模块文档保留其原有许可证；聚合站不改变原文档版权。
