+++
title = "编辑日志"
template = "page.html"
weight = 3
date = 2026-12-17T07:09:23+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/CHANGELOG.md"
nav_key = "netbsd-guide/CHANGELOG"
edit_path = "CHANGELOG.md"
updated = "2026-12-17T07:09:23+08:00"
prev = { title = "译者说明", path = "@/netbsd-guide/yi-zhe-shuo-ming.md" }
next = { title = "目录", path = "@/netbsd-guide/mu-lu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "编辑日志\n编辑日志 { 编辑日志} 2026 12 17 { 2026 12 17} 完成全书翻译：前言 + 36 章 + 附录 A–E，共 290 个内容文件。 补齐 GitBook CI： 、 、 、 、 、 、 、 、 （PDF 仅手动触发）。 新增 ：手册页首现必链/后续纯文本的规范化与自动修复。 修复 ：CVSweb 使用 原始端点，增加重试、300 秒超时、 断点续传； 实测通过。 Q A 递归校对连续 3 轮全绿（ ）。 补回缺失图片 ，正文引用图片全部本地化。 修正源文错误并加译注：PPPoE 漏接口名、VLAN 父接口顺序、dhcpd 、PAM 描述、PAM 旧版本语境。 统一术语： 小写、邮件“暂存区”、CARP“主用主机”；新增 、 、 、 、 。 消除转换残迹：占位符斜体、 、 、 等。 质量门通过：markdownlint 0 问题；SUMMARY/图片/链接/脚注/围栏/手册页链接均 0 问题；弯引号配对完整。 2026 12 15 { 2026 12 15} 立项：确定读者、范围、质量等级、语域、许可、术语、结构、更新机制等 20 项决议。 获取并归档英文 DocBook 源快照（CVS ，43 个内容文件 + 实体文件）。 建立源修订钉 ，记录 修订、日期、作者与 sha256。 图片本地化：下载正文引用的 PNG/GIF 到 。 结构转换：43 个源文件转换\n编辑日志 {#编辑日志}\n2026-12-17 {#_2026-12-17}\n2026-12-15 {#_2026-12-15}\n待办 {#待办}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 编辑日志 {#编辑日志}

## 2026-12-17 {#_2026-12-17}

- 完成全书翻译：前言 + 36 章 + 附录 A–E，共 290 个内容文件。
- 补齐 GitBook CI：`sync-headers`、`mulu`、`markdown-lint2`、`Markdown-lint2-pr`、`md-padding`、`AutoCorrect`、`links`、`file-name-check`、`create-pdf`（PDF 仅手动触发）。
- 新增 `nbguide-qa`：手册页首现必链/后续纯文本的规范化与自动修复。
- 修复 `nbguide-sync`：CVSweb 使用 `~checkout~` 原始端点，增加重试、300 秒超时、`--resume` 断点续传；`fetch/status/diff/report` 实测通过。
- Q-A 递归校对连续 3 轮全绿（`.work/review/qa-round-*.md`）。
- 补回缺失图片 `images/inst-ftp-if.png`，正文引用图片全部本地化。
- 修正源文错误并加译注：PPPoE `ifconfig` 漏接口名、VLAN 父接口顺序、dhcpd `subnet-mask`、PAM `pam_close_session` 描述、PAM 旧版本语境。
- 统一术语：`disklabel` 小写、邮件“暂存区”、CARP“主用主机”；新增 `subnet mask`、`logout`、`master host`、`backup host`、`spool area`。
- 消除转换残迹：占位符斜体、`*MYKERNEL*`、`ff0*X*::1`、`cli*X*` 等。
- 质量门通过：markdownlint 0 问题；SUMMARY/图片/链接/脚注/围栏/手册页链接均 0 问题；弯引号配对完整。

## 2026-12-15 {#_2026-12-15}

- 立项：确定读者、范围、质量等级、语域、许可、术语、结构、更新机制等 20 项决议。
- 获取并归档英文 DocBook 源快照（CVS `htdocs/docs/guide/en/`，43 个内容文件 + 实体文件）。
- 建立源修订钉 `source-lock.toml`，记录 `$NetBSD$` 修订、日期、作者与 sha256。
- 图片本地化：下载正文引用的 PNG/GIF 到 `images/`。
- 结构转换：43 个源文件转换为 248 个逐节 Markdown 文件，生成 `structure-map.toml`。
- 建立术语表 `yi-zhe-shuo-ming.md`、项目规范 `AGENTS.md`、目录 `SUMMARY.md`。
- 完成第 1 章翻译与首轮双语修订。

## 待办 {#待办}

- 用户终审与签收。
- 上游变化时按 `nbguide-sync` 手动更新并修订对应译文。
