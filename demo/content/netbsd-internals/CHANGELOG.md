+++
title = "变更记录"
template = "page.html"
weight = 0
date = 2026-12-17T09:54:25+08:00
updated = 2026-12-17T09:54:25+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/CHANGELOG.md"
nav_key = "netbsd-internals/CHANGELOG.md"
edit_path = "CHANGELOG.md"
updated = "2026-12-17T09:54:25+08:00"
font_preload = [5, 6, 7, 8, 9, 11, 13, 27, 28, 29, 30, 31, 257]
+++
# 变更记录 {#变更记录}

本文件记录译文版本、上游修订号变化与结构性改动。

## v0.1.3 — 2026-12-17 {#v0-1-3-—-2026-12-17}

全项目欧化汉语倒装句专项审校（三轮逐段遍历）后的修订版本。

### 修正 {#修正}

- 23 个文件、191 处表述，消除欧化倒装与翻译腔：状语错位后置、被动直译、长定语堆叠、`the way to` / `so that` / `that is` 直译、名词化冗余、无主悬垂句、修饰语语序不当等。
- 分布：前言 1 处、第 1 章 3 处、第 2 章 59 处、第 3 章 72 处、第 4 章 51 处、第 5 章 5 处。
- 术语、代码清单、源文 `XXX`、译者注、锚点、表题与 man 链接均未改动；段落一一对应关系不变。
- 顺带修正 `CHANGELOG.md` 中 2 处英文直引号，改用弯引号。

### 说明 {#说明}

- 三轮方法：逐句标记 → 逐条修订（拿不准者保守保留）→ 逐句通读与 diff 逐处确认收口。
- 修订力度为“全面优化”：可合并的松散分句、冗余虚词一并精简，但不跨段落、不增删观点。
- 规范表达予以保留：“由……完成”“就……而言”“从……角度看”、技术语境中自然的“被”字句，以及贴合源文的嵌套“的”字结构。
- `check-md`（0 警告）、`coverage`（144/144）、`check-code`（35 个清单保真）全部通过。

## v0.1.2 — 2026-12-17 {#v0-1-2-—-2026-12-17}

全项目欧化汉语专项审校（三轮逐段遍历）后的修订版本。

### 修正 {#修正-1}

- 14 个正文文件、20 处表述，消除翻译腔：长定语堆叠、被动连用、名词化冗余、“……的方式是”判断句、`so that` 与 `the way to` 直译等。
- 分布：第 1 章 1 处、第 2 章 8 处、第 3 章 4 处、第 4 章 4 处、第 5 章 3 处。
- 术语、代码清单、源文 `XXX`、锚点、表题与 man 链接均未改动；段落一一对应关系不变。

### 说明 {#说明-1}

- 三轮方法：逐段通读（8 处）→ 模式扫描与长句精读（12 处，含 1 处二次编辑）→ diff 逐处确认与收口。
- 规范表达予以保留：“由……完成”“就……而言”“从……角度看”、技术语境中的“被”字句等。
- `check-md`、`coverage`、`check-code`、`check`、`fmt`、`clippy`、`test` 全部通过。

## v0.1.1 — 2026-12-17 {#v0-1-1-—-2026-12-17}

第二审校（第 2、3 章逐段遍历）后的修正版本。

### 修正 {#修正-2}

- `2.3-vfs-interface.md`：把脚注定义移至文件末尾，符合 `AGENTS.md` 第 11 条。
- `2.16-writing-a-file-system.md`：第 23 步的 `getmntopts(3)` 补 man 页链接。
- `3.1-process-startup.md`：恢复源文 `es_priority` 写法并加译者注；该名称与 `struct execsw` 字段 `es_prio` 不一致，属源文笔误，不静默改写。

### 说明 {#说明-2}

- 复核第 2、3 章共 36 项，34 项通过，2 项修正；未发现 Critical 缺陷。
- 源文 `XXX`、拼写与其余疑似错误继续原样保留。

## v0.1.0 — 2026-12-16 {#v0-1-0-—-2026-12-16}

首次完整中文翻译。

### 新增 {#新增}

- 前言、第 1 至 5 章、附录 A/B 的完整译文。
- Handbook 式目录结构：每章一个目录、每节一个 Markdown 文件、`SUMMARY.md` 总目录。
- 源文版本钉：`upstream/SOURCES.lock.json` 与 `upstream/en/` 快照。
- Rust 工具 `nbup`：`lock`、`check`、`diff`、`check-md`、`coverage`、`check-code`。
- 项目治理文件：`AGENTS.md`、`CONTRIBUTING.md`、`TERMINOLOGY.md`、`COPYRIGHT`、`LICENSE`。
- 书名定为《NetBSD 内部机制》。
- 许可分层：原文与译文按四条款 BSD（见 `COPYRIGHT`），`tools/` 与治理文件按 BSD-2-Clause（见 `LICENSE`）。
- `.github/workflows/upstream-check.yml`：仅 `workflow_dispatch` 的手动上游检查，不设定时任务。
- `TODO-UPSTREAM.md`：源文 56 处可见 `XXX` / `TODO` 的汇总清单。
- `images/README.md`：图片本地化规则（源文当前无插图）。
- 版本控制调整：取消 `.gitignore` 对 `tools/` 与 `upstream/` 的忽略，源快照与工具随仓库分发。

### 上游版本 {#上游版本}

| 文件 | 修订 |
| ---- | ---- |
| `preface.xml` | 1.2 |
| `chap-memory.xml` | 1.2 |
| `chap-file-system.xml` | 1.6 |
| `chap-processes.xml` | 1.6 |
| `chap-networking-core.xml` | 1.1 |
| `chap-networking-services.xml` | 1.3 |
| `ap-ack.xml` | 1.5 |
| `ap-biblio.xml` | 1.2 |

### 说明 {#说明-3}

- 源文含 51 处可见 `XXX` 标记与 5 处 `TODO`，共 56 处编辑占位；译文原样保留并加译者注。
- 源文第 1 章自述极不完整，译文未补写。
