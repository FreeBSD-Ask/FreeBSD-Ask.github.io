+++
title = "FreeBSD 5.4 勘误处理策略"
template = "page.html"
weight = 535
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/5.4R/errata_policy.md"
nav_key = "relnotes/5.4R/errata_policy"
edit_path = "5.4R/errata_policy.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 5.4-RELEASE 发布计划", path = "@/relnotes/5.4R/schedule.md" }
next = { title = "FreeBSD 5.4-RELEASE 迁移指南", path = "@/relnotes/5.4R/migration-guide.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 5.4 勘误处理策略\nFreeBSD 5.4 勘误处理策略 { freebsd 5 4 勘误处理策略} 引言 { 引言} 以下是为 FreeBSD 5.4 提交勘误修复请求的一般策略。 流程 { 流程} 勘误修复将由发行工程团队的一名成员应用，并与负责该分支的安全官协调。同时会发布勘误公告。如果多项勘误在大致相同的时间处理，发行工程团队可以选择用一份勘误公告一并处理。 策略 { 策略} 勘误候选 { 勘误候选} 勘误候选的分类对象是那些严重破坏服务、且没有已知变通方法的缺陷。例如影响设备驱动预期功能的缺陷、可能导致内核panic的缺陷等。 初始补丁 { 初始补丁} 在初始阶段，勘误修复的处理应与任何其他修复完全相同。它应先提交到 ，并在那里经历正常的测试期。然后照常进行 。此时如果你认为某项修复是勘误公告的候选，请联系发行工程团队让他们知晓。 随后该修复应在 中停留一至两周。在此期间，请尽量让熟悉你所改动代码部分的另一位资深开发者审查该修复。你还应从报告过该问题的人那里获得修复确实解决问题的确认。假设测试期间未出现问题，请向 re@FreeBSD.org 发送正式请求。请附上需要应用到 5.4 的补丁以及审查过该修复的人员。 本文件及其他与发行相关的文档可从 ftp://ftp.FreeBSD.org/ 下载。 有关 FreeBSD 的问题，请先阅读 文档，再联系 questions@FreeBSD.o\nFreeBSD 5.4 勘误处理策略 {#freebsd-5-4-勘误处理策略}\n引言 {#引言}\n流程 {#流程}\n策略 {#策略}\n勘误候选 {#勘误候选}\n初始补丁 {#初始补丁}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 5.4 勘误处理策略 {#freebsd-5-4-勘误处理策略}

## 引言 {#引言}

以下是为 FreeBSD 5.4 提交勘误修复请求的一般策略。

## 流程 {#流程}

勘误修复将由发行工程团队的一名成员应用，并与负责该分支的安全官协调。同时会发布勘误公告。如果多项勘误在大致相同的时间处理，发行工程团队可以选择用一份勘误公告一并处理。

## 策略 {#策略}

### 勘误候选 {#勘误候选}

勘误候选的分类对象是那些严重破坏服务、且没有已知变通方法的缺陷。例如影响设备驱动预期功能的缺陷、可能导致内核panic的缺陷等。

### 初始补丁 {#初始补丁}

在初始阶段，勘误修复的处理应与任何其他修复完全相同。它应先提交到 `HEAD`，并在那里经历正常的测试期。然后照常进行 `MFC`。此时如果你认为某项修复是勘误公告的候选，请联系发行工程团队让他们知晓。

随后该修复应在 `RELENG_5` 中停留一至两周。在此期间，请尽量让熟悉你所改动代码部分的另一位资深开发者审查该修复。你还应从报告过该问题的人那里获得修复确实解决问题的确认。假设测试期间未出现问题，请向 [re@FreeBSD.org](mailto:re@FreeBSD.org) 发送正式请求。请附上需要应用到 5.4 的补丁以及审查过该修复的人员。

---

本文件及其他与发行相关的文档可从 [ftp://ftp.FreeBSD.org/](ftp://ftp.FreeBSD.org/) 下载。

有关 FreeBSD 的问题，请先阅读 [文档](http://www.FreeBSD.org/docs.html)，再联系 [questions@FreeBSD.org](mailto:questions@FreeBSD.org)。

有关本文档的问题，请发送邮件至 [doc@FreeBSD.org](mailto:doc@FreeBSD.org)。
