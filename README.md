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
- `demo/`：提交进仓库的生成结果（`content/`、`static/`、`zola.toml`、`toc.doc.*.json`、`build.sh`）。Vercel 直接构建它，构建阶段不需要 Bun 或 Node.js。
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

`sync_deploy.yml`/`no-book_sync_deploy.yml` 定时更新子模块、重新生成 `demo/` 并提交，`push_deploy.yml`/`no-book_push_deploy.yml` 使用锁定版本手动构建；含电子书的两个工作流会额外生成主书的 PDF/EPUB。Vercel 的 Git 集成按 `vercel.json` 构建已提交的 `demo/`，构建阶段只使用 musl Zola 与 Pagefind，不安装 Bun/Node.js。

四个工作流还会把构建结果上传并发布到 GitHub Pages（docs.bsdcn.org）；主题仓库自己的 Pages 只保留《FreeBSD 从入门到跑路》单书，用于主题测试。

## 许可

本仓库为 BSD-2-Clause。各子模块文档保留其原有许可证；聚合站不改变原文档版权。
