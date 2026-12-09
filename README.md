# FreeBSD 中文文档

FreeBSD 中文社区的多文档聚合站，把分散在不同仓库的中文文档转换、合并为一个站点，统一顶部导航与搜索。

- 正式站点：<https://doc.bsdcn.org>（Vercel）
- 旧镜像：<https://docs.bsdcn.org>（原 VitePress 站，已由本仓库的 Zola 构建取代）

**请勿直接向本项目的子模块提交 PR。** 各文档的编辑入口仍是各自的 GitHub 仓库；GitBook 与 GitHub 双向同步，本仓库只负责聚合、构建和发布。

## 架构

```sh
GitBook <===> 各文档 GitHub 仓库（sources/*）
                    |
                    v
              docs.json 文档清单
                    |
                    v
      bin/build.ts -> zola-vitepress-theme 转换器
                    |
                    v
        demo/（Zola 站点）-> Pagefind 索引
                    |
                    v
          Vercel（Git 集成自动构建）
```

- `sources/<slug>/`：各文档仓库的 git 子模块，包含 `SUMMARY.md`。
- `themes/zola-vitepress-theme/`：Zola 主题子模块，提供转换器、样式与搜索。
- `docs.json`：参与聚合的文档清单（`slug`、目录、标题、仓库、静态资源模式）。
- `static/`：站点品牌资源（`logo.svg`、`favicon.ico`），构建时写入生成站点的 `static/` 根目录；各书稿仓库不再保存站点图标。
- `bin/build.ts`：按清单逐本转换，合并 `content/<slug>/`、`static/<slug>/`，生成每本书独立的侧栏与全站首页。
- `demo/`：生成的 Zola 站点源码（`content/`、`static/`、`zola.toml`、`toc.doc.*.json`、`build.sh`），由工作流在 `main` 上重新生成并提交；Vercel 直接构建它，构建阶段不需要 Bun 或 Node.js。
- `vercel.json`：按 Zola 官方文档使用自备的 musl 二进制——Install Command 下载 Zola 0.23.6，Build Command 执行 `zola build` 并下载 Pagefind 1.6.0 生成索引；已开启 `cleanUrls` 与 `trailingSlash`。
- Vercel 的 Zola 预设只会下载 glibc 版 Zola，在它的构建镜像上跑不了 0.23.6，因此固定 `framework: null`。
- Google Analytics 由主题预设 `presets/freebsd.json` 提供（加载脚本 `G-GKTJ5MJJ58`、配置 `G-31WQ8W3FF6`），多文档构建会写入聚合站根 `zola.toml`。

## 收录文档

当前收录 17 个中文文档：

- FreeBSD 从入门到跑路
- FreeBSD 中文手册
- FreeBSD 期刊
- FreeBSD Port 开发者手册
- FreeBSD 中文翻译文章
- FreeBSD 状态报告
- FreeBSD 中文发行说明
- OpenZFS 中文文档
- OpenBSD 手册
- FreeBSD 架构手册
- FreeBSD 12.x/13.x FAQ
- UEFI/BIOS 注解
- UNIX 生活：写给每个人的指南
- 4.3BSD UNIX 操作系统设计与实现
- 4.4BSD 操作系统设计与实现
- Unix 痛恨者手册
- UNIX 四分之一世纪

## 本地构建

要求 Zola 0.23.6、Bun 与 Pagefind 1.6.0（独立二进制，放进 `PATH` 即可）。子模块未初始化时，`bin/build.ts` 会自动浅克隆清单中的仓库。

```sh
bun run bin/build.ts
cd demo
sh build.sh
```

构建产物在 `demo/public/`。本地预览：

```sh
cd demo
zola serve
```

## CI 与发布

只有一个工作流 `sync_deploy.yml`，它负责子模块同步、站点生成与发布：

- **触发条件**：`main` 上任何影响站点生成的改动（`.gitmodules`、`docs.json`、`vercel.json`、`bin/`、`static/`、`sources/`、`themes/`）、每天 01:30 UTC 的定时任务，以及手动 `workflow_dispatch`。`sources/`、`themes/` 的路径过滤同时覆盖子模块指针变化。
- **构建作业**：`git submodule update --remote` 把主题与 17 份文档切到各自跟踪分支（`main`；上游只有 `master` 的仓库保留默认分支）的最新提交，用 Bun 重新生成 `demo/`；`zola check` 与 `sh build.sh` 都通过后，只把站点源码（不含 `public/`）作为制品上传。这个作业不持有写入凭据。
- **发布作业**：独立作业，不检出子模块、不运行任何构建代码，只下载制品并把 `demo/`、`bin/`、`vercel.json` 推送到 `zola-site` 分支；令牌只在最后一次 `git push` 出现。部署分支每次用单个提交覆盖，提交说明记录本次使用的主题与各文档提交号。
- **发布**：Vercel 项目的生产分支是 `zola-site`。该分支上的 `vercel.json` 通过 `bin/install-zola.sh` 下载 Zola 0.23.6 的 musl 二进制（校验 sha256），`bin/vercel-build.sh` 执行 `zola build` 并用 Pagefind 1.6.0 建索引——构建阶段不安装 Bun/Node.js。Bun 只出现在 GitHub Actions 的构建作业里。
- **子模块指针不在 `main` 回写**：`main` 始终由 `git submodule update --remote` 取最新上游，避免“部署内容与 `main` 记录不一致”。
- **在 PR 分支手动触发**：只跑构建作业，不发布。并发组按分支区分，验证运行不会顶掉 `main` 上等待中的运行。
- **不再构建 PDF/EPUB**：电子书的生成与发布不属于本仓库 CI 的职责。
- **不使用 GitHub Pages**：聚合站约 1.1 GB，超过 GitHub Pages 的 1 GB 上限；`docs.bsdcn.org` 仍是旧 VitePress 站，正式站是 `doc.bsdcn.org`。

## 许可

本仓库为 BSD-2-Clause。各子模块文档保留其原有许可证；聚合站不改变原文档版权。
