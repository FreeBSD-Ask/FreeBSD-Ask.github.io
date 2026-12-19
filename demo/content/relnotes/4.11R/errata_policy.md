+++
title = "FreeBSD 4.11-RELEASE 勘误政策"
template = "page.html"
weight = 674
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/4.11R/errata_policy.md"
nav_key = "relnotes/4.11R/errata_policy"
edit_path = "4.11R/errata_policy.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 4.11-RELEASE 发布计划", path = "@/relnotes/4.11R/schedule.md" }
next = { title = "FreeBSD 4.11-RELEASE 待办事项", path = "@/relnotes/4.11R/todo.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 4.11-RELEASE 勘误政策\nFreeBSD 4.11 RELEASE 勘误政策 { freebsd 4 11 release 勘误政策} 引言 { 引言} 以下是将勘误修复应用到 FreeBSD 4.11 的请求提交的一般政策。 程序 { 程序} 勘误修复由发布工程团队成员应用，该成员会与拥有该分支的安全官协调修复工作。同时还将发布勘误通知。如果多个勘误在大致相同的时间处理，发布工程团队可以选择用一份勘误通知处理多个勘误。 政策 { 政策} 勘误候选 { 勘误候选} 属于勘误候选的事项，是指那些严重的服务中断型 bug，且没有已知的规避方法。例如损害设备驱动预期功能的 bug、可能导致内核 panic 的 bug 等。 初始补丁 { 初始补丁} 在初始阶段，勘误的修复应像任何其他修复一样处理。如果可能，应先提交至 HEAD，并在那里经历正常的测试期。然后应按常规合并（MFC）。由于 HEAD 和 RELENG 5 在许多方面已与 RELENG 4 截然不同，这可能无法做到，初始提交可能需要直接应用到 RELENG 4。此时，如果你认为某项修复是勘误通知的候选，请联系发布工程团队，让他们知悉。 随后该修复应在 RELENG 4 中停留一到两周。在此期间，请尽量让另一位熟悉你所处理代码部分的资深开发者审查该修复。你还应从报告该问题的人那里确认该修复解决了问题。假设测试期间没有出现问题，请向 re@FreeBSD.\nFreeBSD 4.11-RELEASE 勘误政策 {#freebsd-4-11-release-勘误政策}\n引言 {#引言}\n程序 {#程序}\n政策 {#政策}\n勘误候选 {#勘误候选}\n初始补丁 {#初始补丁}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 4.11-RELEASE 勘误政策 {#freebsd-4-11-release-勘误政策}

## 引言 {#引言}

以下是将勘误修复应用到 FreeBSD 4.11 的请求提交的一般政策。

## 程序 {#程序}

勘误修复由发布工程团队成员应用，该成员会与拥有该分支的安全官协调修复工作。同时还将发布勘误通知。如果多个勘误在大致相同的时间处理，发布工程团队可以选择用一份勘误通知处理多个勘误。

## 政策 {#政策}

### 勘误候选 {#勘误候选}

属于勘误候选的事项，是指那些严重的服务中断型 bug，且没有已知的规避方法。例如损害设备驱动预期功能的 bug、可能导致内核 panic 的 bug 等。

### 初始补丁 {#初始补丁}

在初始阶段，勘误的修复应像任何其他修复一样处理。如果可能，应先提交至 HEAD，并在那里经历正常的测试期。然后应按常规合并（MFC）。由于 HEAD 和 RELENG_5 在许多方面已与 RELENG_4 截然不同，这可能无法做到，初始提交可能需要直接应用到 RELENG_4。此时，如果你认为某项修复是勘误通知的候选，请联系发布工程团队，让他们知悉。

随后该修复应在 RELENG_4 中停留一到两周。在此期间，请尽量让另一位熟悉你所处理代码部分的资深开发者审查该修复。你还应从报告该问题的人那里确认该修复解决了问题。假设测试期间没有出现问题，请向 [re@FreeBSD.org](mailto:re@FreeBSD.org) 发送正式请求。请附上需要应用到 4.11 的补丁，以及审查过该修复的人员。
