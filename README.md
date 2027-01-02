# FreeBSD 中文文档

FreeBSD 中文社区的多文档聚合站：把分散在不同仓库的中文文档转换成统一的 Zola 站点，共享顶部导航、侧栏与全站搜索。

- 正式站点：<https://doc.bsdcn.org>（Vercel，生产分支 `zola-site`）
- 旧地址：<https://docs.bsdcn.org>（GitHub Pages，静态跳转层：覆盖 254 条旧路径的 `pages/<旧路径>/index.html` 与 `.html` 形式，未知深链由 `pages/404.html` 按 `.`→`-`、`/book/` 前缀规则兜底跳转到 Vercel）

**请勿向本仓库的子模块直接提交 PR。** 每份文档的编辑入口仍是各自的 GitHub 仓库；本仓库只负责聚合、构建与发布。

## 部署

整条流水线在主题仓库的可复用工作流里；本仓库的工作流只有触发器和站点参数：

```yaml
# .github/workflows/sync_deploy.yml
jobs:
  deploy:
    uses: FreeBSD-Ask/zola-vitepress-theme/.github/workflows/deploy-multidoc.yml@aa1edd563196f7f7052b1392cb81793ab777dc27 # v1.3.1
    with:
      base-url: https://doc.bsdcn.org
      site-config: site.toml
      site-assets: static
```

该工作流依次完成：

1. **同步**：逐个 `git fetch` 子模块，按 `.gitmodules` 的跟踪分支强制检出，只把变动的 gitlink 提交并以 `github-actions[bot]` 推送到 `main`。
2. **构建**：检出同步后的提交，用主题的 `gitbook2zola build --config` 生成 `demo/`，跑 `zola check --skip-external-links`、`sh build.sh`（含 Pagefind 索引与 `rss.xml`/`feed.xml` 兼容别名），再运行阻断式 `zola-sep-audit`（缺二进制或审计失败即中止），上传站点源码制品。
3. **发布**：独立作业，把 `demo/` 与重新生成的 `vercel.json`、`vercel-install.sh`、`vercel-build.sh` 强推到 `zola-site`（`vercel.json` 由主题的 `cargo xtask gen-vercel-json` 从 `_headers.pagefind.analytics` 派生，重定向取自 `vercel.redirects.json`，防配置漂移）；主题以子模块 gitlink 记录在部署分支，Vercel 检出时自动初始化。生成的树与部署分支一致时，上次 Vercel 为 `success` 则跳过，为 `failure`/`error` 则重推同树新提交以重试。

构建与发布阶段都不安装 Node、Bun、Python；Zola、Pagefind 与转换器/审计器（`zola-sep-audit`）默认使用主题仓库校验过 SHA-256 的 Release 资产，资产不可用或 `GITBOOK2ZOLA_FROM_SOURCE=1` 时用 Rust 从主题源码构建。

### 固定工作流版本

`uses:` 固定到主题仓库 `v1.3.1` 的完整提交 SHA `aa1edd563196f7f7052b1392cb81793ab777dc27`，行尾注释记录对应版本（**禁止回选 `v1.1.0`**：它早于 2026-12-30 审计修复，会撤销阻断审计与 CSP/Atom 修复）。原因有两点：

- 可复用工作流是外部代码，标签（包括 `v1` 与 `v1.x.y`）在服务端都可以被移动；只有 40 位提交 SHA 与实际执行的工作流文件一一对应，可以避免标签被移动或误指带来的供应链风险。
- GitHub 代码扫描的 `actions/unpinned-tag` 规则只接受完整提交 SHA，写成 `@v1` 会持续产生告警。

固定的 SHA 约束的是可复用工作流文件本身（触发条件、权限、同步/构建/发布步骤及其引用的 Action）；站点实际使用的主题代码来自 `themes/zola-vitepress-theme` 子模块，仍由同步作业按 `.gitmodules` 的 `branch = main` 每 30 分钟跟随上游 `main`。因此主题模板、样式与构建脚本的更新随子模块同步生效，不需要为日常发版修改 SHA；只有新版本改动了可复用工作流本身（步骤、权限、输入）或需要采用其中的修复时，才按下面的步骤升级。

升级步骤：

1. 在主题仓库的 Releases 页面或 `CHANGELOG.md` 选定目标版本 `vX.Y.Z`。
2. 解析并核对发布标签对应的完整提交 SHA（`gh api` 的 `commits/<ref>` 会把标签解析为提交，对轻量标签与附注标签都适用）：

   ```sh
   gh api repos/FreeBSD-Ask/zola-vitepress-theme/commits/v1.3.1 --jq .sha
   # aa1edd563196f7f7052b1392cb81793ab777dc27
   ```

   把 `v1.3.1` 换成目标版本，确认输出与主题仓库 Tags 页面一致；也可以用 `git ls-remote https://github.com/FreeBSD-Ask/zola-vitepress-theme.git refs/tags/<版本>` 复核。
3. 修改 `.github/workflows/sync_deploy.yml` 中 `uses:` 的 40 位 SHA 与行尾 `# vX.Y.Z` 注释，提交并推送。
4. 在 Actions 手动运行一次“同步文档并重新生成站点”（`workflow_dispatch`）确认构建与发布通过；推送后代码扫描会重新分析，告警随之关闭。

## 添加一本书

1. 把书稿仓库添加为子模块，并用 `-b main` 把跟踪分支写进 `.gitmodules`：

   ```sh
   git submodule add -b main https://github.com/FreeBSD-Ask/<repo>.git sources/<dir>
   ```

   同步作业只读 `.gitmodules` 里的 `submodule.<name>.branch`；没有这个字段时只能回退到 `origin/HEAD` 并打印告警。已有子模块漏写时用 `git submodule set-branch -b main sources/<dir>` 补上并提交 `.gitmodules`。主题子模块 `themes/zola-vitepress-theme` 同样必须写 `branch = main`。

2. 在 `docs.json` 登记一项：

   ```json
   { "slug": "handbook", "dir": "handbook", "title": "FreeBSD 中文手册",
     "group": "FreeBSD 文档", "repo": "FreeBSD-Ask/Handbook" }
   ```

   `slug` 是小写安全标识（决定 URL 前缀与侧栏文件名），`dir` 是 `sources/` 下的目录名，`group` 决定顶栏第二行的分类；可选 `subtitle`、`assets`（`referenced`/`all`）、`branch`。

3. 提交并推送。同步作业会在 30 分钟内把指针写回 `main` 并触发构建；要立刻上线就手动运行一次 `sync_deploy`。

SHA-256 对象格式的仓库不能登记为 SHA-1 超级工程的 gitlink；`dev-model`、`fdp-primer` 已转为 SHA-1 并登记为子模块。

## 站点配置

`site.toml` 是**项目配置**，只保存本站的值；主题的默认值与全部主题选项在主题仓库的 `theme.toml`。

- 顶层：`title`、`description`、`default_language`、`analytics_google`、`nav_extra`、`social_links`、`[footer]` 与首页 Markdown。
- `[extra]`：主题选项覆盖，构建器**通用透传**到生成的 `zola.toml [extra]`（包括 `i18n`、`language_names`、`font_preload` 等嵌套表与主题以后新增的选项），未写出的键由 Zola 递归合并主题默认值。
- `[zola]`（可选）：按白名单覆盖 Zola 顶层设置（`minify_html`、`feed_limit`、`markdown.highlighting` 等）；`base_url`/`title`/`description`/`default_language`/`theme`/`extra` 不可覆盖。
- `static/`：站点品牌资源，`--site-assets` 整目录安全复制到生成站点 `static/` 根（拒绝符号链接与越界）；图标名由 `[extra]` 的 `logo`/`favicon` 显式指定。

换主题或换部署壳时只需要改 `site.toml`、`docs.json` 与工作流的 `with:`，不需要改主题仓库。

## 目录

| 路径 | 作用 |
| ---- | ---- |
| `docs.json` | 参与聚合的文档清单（`slug`、`dir`、标题、仓库、分组） |
| `site.toml` | 项目配置：站点身份、导航、社交链接、统计与首页正文 |
| `sources/<dir>/` | 各文档仓库的源码，全部登记为 git 子模块 |
| `themes/zola-vitepress-theme/` | 主题子模块：转换器、模板、样式、搜索与安装/构建脚本 |
| `static/` | 站点品牌资源（`logo.svg`、`favicon.ico`） |
| `pages/` | GitHub Pages 的跳转页（根路径与旧书深链接） |
| `vercel.json` | Vercel 构建配置与响应头：调用主题的安装与构建脚本，输出 `demo/public`；全站安全头（CSP、HSTS、X-Content-Type-Options、X-Frame-Options、Referrer-Policy、Permissions-Policy）与分级缓存策略 |
| `demo/` | 生成的 Zola 站点源码（忽略入库，由工作流重建） |

统计配置（Google Analytics 的加载脚本与配置 ID）只存在于 `site.toml`。

## 本地构建

需要 Zola 0.23.6 与 Pagefind 1.6.0；转换器可以直接用主题的安装脚本取预编译二进制，不必装 Rust：

```sh
git submodule update --init --recursive
THEME=themes/zola-vitepress-theme
INSTALL_DIR="$PWD/.local/bin" bash "$THEME/scripts/install-zola.sh"
INSTALL_DIR="$PWD/.local/bin" bash "$THEME/scripts/install-pagefind.sh"
INSTALL_DIR="$PWD/.local/bin" bash "$THEME/scripts/install-gitbook2zola.sh"
export PATH="$PWD/.local/bin:$PATH"
gitbook2zola build --config docs.json --sources sources --output demo \
  --base-url http://127.0.0.1:1111 --theme-path "$THEME" \
  --site-config site.toml --site-assets static --force
cd demo && sh build.sh && zola serve
```

页面的 `date`/`updated` 来自 Git 提交时间，书稿子模块必须是完整克隆；只有显式加 `--auto-clone` 时构建器才会按 `repo` 克隆缺失的书稿。

## 许可

本仓库 BSD-2-Clause。各子模块文档保留其原有许可证；聚合站不改变原文档版权。
