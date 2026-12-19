+++
title = "pkgsrc 指南"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-17T11:01:24+08:00"
next = { title = "编辑日志", path = "@/netbsd-pkgsrc/CHANGELOG.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "pkgsrc 指南\npkgsrc 指南 { pkgsrc 指南} The pkgsrc guide 的简体中文译本项目，按 GitBook 兼容的 Markdown 结构组织，目录以 为唯一数据源。 英文原址： 上游源码：pkgsrc CVS （GitHub 镜像 ） 版本钉： （2026 08 03），逐文件修订号见 源文归档： 项目状态 { 项目状态} 源文取回与版本钉：完成（39 个文件，位级核验） 目录与骨架：完成（142 个节文件、28 章、6 附录、3 个部分页） 术语表：完成 正文翻译：完成（142 个节文件与 34 个章／附录首页） 审校：三校完成（校 1 语义与事实、校 2 语言与语体、校 3 格式与标点）， 与 markdownlint 均为 0 错误 目录结构 { 目录结构} 维护 { 维护} 常用命令（在仓库根目录执行）： 上游有更新时，按 的“同步更新方法”执行。 许可 { 许可} 英文原文版权归 The NetBSD Foundation，BSD 2 条款，见 。 中文译文按 BSD 2 条款发布，见 。 本译本是民间译本，不是 The NetBSD Foundation 的官方版本。\npkgsrc 指南 {#pkgsrc-指南}\n项目状态 {#项目状态}\n目录结构 {#目录结构}\n维护 {#维护}\n校验目录、文件、H1 与源文覆盖\n审计源文并核对版本钉\n手动触发：比较上游最新提交与版本钉\n许可 {#许可}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# pkgsrc 指南 {#pkgsrc-指南}

The pkgsrc guide 的简体中文译本项目，按 GitBook 兼容的 Markdown 结构组织，目录以 `SUMMARY.md` 为唯一数据源。

- 英文原址：<https://www.netbsd.org/docs/pkgsrc/index.html>
- 上游源码：pkgsrc CVS `doc/guide/files/`（GitHub 镜像 `NetBSD/pkgsrc`）
- 版本钉：`875dbc2057fdcbea95d3758606228e05a7c86d24`（2026-08-03），逐文件修订号见 `AGENTS.md`
- 源文归档：`en/doc/guide/files/`

## 项目状态 {#项目状态}

- 源文取回与版本钉：完成（39 个文件，位级核验）
- 目录与骨架：完成（142 个节文件、28 章、6 附录、3 个部分页）
- 术语表：完成
- 正文翻译：完成（142 个节文件与 34 个章／附录首页）
- 审校：三校完成（校 1 语义与事实、校 2 语言与语体、校 3 格式与标点），`guide-sync check` 与 markdownlint 均为 0 错误

## 目录结构 {#目录结构}

```sh,label=sh
NetBSD-pkgsrc/
├── SUMMARY.md            # 全书目录（唯一数据源）
├── mu-lu.md              # 目录（由 SUMMARY.md 生成）
├── CHANGELOG.md          # 编辑日志
├── AGENTS.md             # 供 AI 代理与贡献者遵守的项目规范
├── yi-zhe-shuo-ming.md   # 译者说明与术语表
├── README.md             # 本文件
├── COPYRIGHT             # 上游版权声明
├── LICENSE               # 译文许可
├── source-pin.json       # 版本钉（机器可读）
├── di-N-zhang-<slug>/    # 章节目录：index.md 为章首页，节文件为 N.M.-<slug>.md
├── fu-lu-X-<slug>/       # 附录目录：index.md 为附录首页与节文件
├── di-*-bu-fen-*.md      # 三个部分的介绍页
├── en/doc/guide/files/   # 英文源文归档，只读
├── tools/guide-sync/     # 维护工具（Rust）
└── .github/workflows/    # CI 工作流
```

## 维护 {#维护}

常用命令（在仓库根目录执行）：

```sh,label=sh
# 校验目录、文件、H1 与源文覆盖
cargo run -q --manifest-path tools/guide-sync/Cargo.toml -- check

# 审计源文并核对版本钉
cargo run -q --manifest-path tools/guide-sync/Cargo.toml -- audit --check-pin source-pin.json

# 手动触发：比较上游最新提交与版本钉
cargo run -q --manifest-path tools/guide-sync/Cargo.toml -- upstream
```

上游有更新时，按 `AGENTS.md` 的“同步更新方法”执行。

## 许可 {#许可}

- 英文原文版权归 The NetBSD Foundation，BSD 2 条款，见 `COPYRIGHT`。
- 中文译文按 BSD 2 条款发布，见 `LICENSE`。
- 本译本是民间译本，不是 The NetBSD Foundation 的官方版本。
