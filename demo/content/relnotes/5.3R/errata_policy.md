+++
title = "FreeBSD 5.3-RELEASE 勘误政策"
template = "page.html"
weight = 562
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/5.3R/errata_policy.md"
nav_key = "relnotes/5.3R/errata_policy"
edit_path = "5.3R/errata_policy.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 5.3-RELEASE 发布计划", path = "@/relnotes/5.3R/schedule.md" }
next = { title = "FreeBSD 5.3-RELEASE 迁移指南", path = "@/relnotes/5.3R/migration-guide.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 5.3-RELEASE 勘误政策\nFreeBSD 5.3 RELEASE 勘误政策 { freebsd 5 3 release 勘误政策} 引言 { 引言} 以下是为 FreeBSD 5.3 应用勘误修复而提交请求的一般政策。 流程 { 流程} 勘误修复将由发行工程团队的某位成员应用，并与拥有该分支的安全官协调修复。还会发布勘误公告。如果多个勘误在大致相同的时间被处理，发行工程团队可以选择通过一份勘误公告一并处理多项勘误。 策略 { 策略} 勘误候选 { 勘误候选} 勘误候选的判定标准是：那些严重破坏服务且没有已知规避方法的缺陷。例如，影响设备驱动程序预期功能的缺陷、可导致内核 panic的缺陷等。 初始补丁 { 初始补丁} 在初始阶段，勘误修复的处理方式应当与任何其他修复完全相同。它应当首先提交到 ，并在那里经历正常的测试期。然后该修复应当照常进行 。此时，如果你认为某项修复是勘误公告的候选，请联系发行工程团队，让他们知晓此事。 之后该修复应在 中停留一到两周。在此期间，请尽量让另一位熟悉你所用代码部分的资深开发者审阅该修复。你还应从报告该问题的人那里获得确认，说明该修复解决了问题。假设测试期间没有出现问题，然后向 re@FreeBSD.org 发送正式请求。请在请求中包含需要应用到 5.3 的补丁，以及由谁审阅了该修复。\nFreeBSD 5.3-RELEASE 勘误政策 {#freebsd-5-3-release-勘误政策}\n引言 {#引言}\n流程 {#流程}\n策略 {#策略}\n勘误候选 {#勘误候选}\n初始补丁 {#初始补丁}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 5.3-RELEASE 勘误政策 {#freebsd-5-3-release-勘误政策}

## 引言 {#引言}

以下是为 FreeBSD 5.3 应用勘误修复而提交请求的一般政策。

## 流程 {#流程}

勘误修复将由发行工程团队的某位成员应用，并与拥有该分支的安全官协调修复。还会发布勘误公告。如果多个勘误在大致相同的时间被处理，发行工程团队可以选择通过一份勘误公告一并处理多项勘误。

## 策略 {#策略}

### 勘误候选 {#勘误候选}

勘误候选的判定标准是：那些严重破坏服务且没有已知规避方法的缺陷。例如，影响设备驱动程序预期功能的缺陷、可导致内核 panic的缺陷等。

### 初始补丁 {#初始补丁}

在初始阶段，勘误修复的处理方式应当与任何其他修复完全相同。它应当首先提交到 `HEAD`，并在那里经历正常的测试期。然后该修复应当照常进行 `MFC`。此时，如果你认为某项修复是勘误公告的候选，请联系发行工程团队，让他们知晓此事。

之后该修复应在 `RELENG_5` 中停留一到两周。在此期间，请尽量让另一位熟悉你所用代码部分的资深开发者审阅该修复。你还应从报告该问题的人那里获得确认，说明该修复解决了问题。假设测试期间没有出现问题，然后向 [re@FreeBSD.org](mailto:re@FreeBSD.org) 发送正式请求。请在请求中包含需要应用到 5.3 的补丁，以及由谁审阅了该修复。
