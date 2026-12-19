+++
title = "FreeBSD 4.10-RELEASE 待办事项"
template = "page.html"
weight = 689
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/4.10R/todo.md"
nav_key = "relnotes/4.10R/todo"
edit_path = "4.10R/todo.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 4.10-RELEASE 质量保证", path = "@/relnotes/4.10R/qa.md" }
next = { title = "FreeBSD 4.9-RELEASE i386 发行说明", path = "@/relnotes/4.9R/relnotes-i386.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 4.10-RELEASE 待办事项\nFreeBSD 4.10 RELEASE 待办事项 { freebsd 4 10 release 待办事项} 未决问题 { 未决问题} 这是需要为 FreeBSD 4.10 解决的未决问题列表。如果你对此列表有任何更新，请发送电子邮件至 re@FreeBSD.org。 由于其中许多未决问题涉及从 CURRENT 合并 bus dma 驱动变更，busdma 项目页面也很有用。 4.10 RC3 必须解决的问题 { 4 10 rc3 必须解决的问题} 问题 状态 负责人 描述 4.10 RELEASE 必须解决的问题 { 4 10 release 必须解决的问题} 问题 状态 负责人 描述 4.10 RELEASE 期望的功能 { 4 10 release 期望的功能} 问题 状态 负责人 描述 4.10 必须解决的文档事项 { 4 10 必须解决的文档事项} 问题 状态 负责人 描述 4.10 的测试重点 { 4 10 的测试重点} 问题 状态 负责人 描述 twe(4) 稳定性问题 需要测试 当大量小文件快速连续插入新目录树时， twe(4) 驱动存在稳定性问题。针对该问题的补丁集已在 4.10 RC3 之前提交。 vmspace 泄漏 需要测试 在 中将 复制到新的 vmspace，可能使其值变得非常高，永不降到 0 并被释放。这可能导致系统崩溃。针对该问题的补丁已在 4.10\nFreeBSD 4.10-RELEASE 待办事项 {#freebsd-4-10-release-待办事项}\n未决问题 {#未决问题}\n4.10-RC3 必须解决的问题 {#_4-10-rc3-必须解决的问题}\n4.10-RELEASE 必须解决的问题 {#_4-10-release-必须解决的问题}\n4.10-RELEASE 期望的功能 {#_4-10-release-期望的功能}\n4.10 必须解决的文档事项 {#_4-10-必须解决的文档事项}\n4.10 的测试重点 {#_4-10-的测试重点}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 4.10-RELEASE 待办事项 {#freebsd-4-10-release-待办事项}

## 未决问题 {#未决问题}

这是需要为 FreeBSD 4.10 解决的未决问题列表。如果你对此列表有任何更新，请发送电子邮件至 [re@FreeBSD.org](mailto:re@FreeBSD.org)。

由于其中许多未决问题涉及从 -CURRENT 合并 bus_dma 驱动变更，[busdma](https://www.freebsd.org/projects/busdma/) 项目页面也很有用。

### 4.10-RC3 必须解决的问题 {#_4-10-rc3-必须解决的问题}

| 问题 | 状态 | 负责人 | 描述 |
| :--- | :--- | :----- | :--- |

### 4.10-RELEASE 必须解决的问题 {#_4-10-release-必须解决的问题}

| 问题 | 状态 | 负责人 | 描述 |
| :--- | :--- | :----- | :--- |

### 4.10-RELEASE 期望的功能 {#_4-10-release-期望的功能}

| 问题 | 状态 | 负责人 | 描述 |
| :--- | :--- | :----- | :--- |

### 4.10 必须解决的文档事项 {#_4-10-必须解决的文档事项}

| 问题 | 状态 | 负责人 | 描述 |
| :--- | :--- | :----- | :--- |

### 4.10 的测试重点 {#_4-10-的测试重点}

| 问题 | 状态 | 负责人 | 描述 |
| :--- | :--- | :----- | :--- |
| **twe(4)** 稳定性问题 | 需要测试 | -- | 当大量小文件快速连续插入新目录树时，**twe(4)** 驱动存在稳定性问题。针对该问题的补丁集已在 4.10-RC3 之前提交。 |
| vmspace 泄漏 | 需要测试 | -- | 在 `vmspace_exec()` 中将 `vm_exitingcnt` 复制到新的 vmspace，可能使其值变得非常高，永不降到 0 并被释放。这可能导致系统崩溃。针对该问题的补丁已在 4.10-RC3 之前提交。 |
| **twa(4)** 在 sysinstall 中失败 | 需要测试 | -- | 当检测到没有 SCSI 控制器的系统中的 **twa(4)** 设备时，4.10-RC2 中的 sysinstall 无法识别所连接的磁盘。此问题似乎涉及 CAM 设备重新扫描与内核模块加载之间的不一致。针对该问题的补丁已在 4.10-RC3 之前提交。 |
