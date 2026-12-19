+++
title = "FreeBSD 5.1-RELEASE 待办事项"
template = "page.html"
weight = 638
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/5.1R/todo.md"
nav_key = "relnotes/5.1R/todo"
edit_path = "5.1R/todo.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 5.1-RELEASE 早期采用者说明", path = "@/relnotes/5.1R/early-adopter.md" }
next = { title = "FreeBSD 5.0-RELEASE i386 发行说明", path = "@/relnotes/5.0R/relnotes-i386.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 5.1-RELEASE 待办事项\nFreeBSD 5.1 RELEASE 待办事项 { freebsd 5 1 release 待办事项} 本列表列出需要为 FreeBSD 5.1 解决的未决问题。如果你对此列表有任何更新，请发送邮件至 re@FreeBSD.org。 5.1 RELEASE 必须解决的问题 { 5 1 release 必须解决的问题} 问题 状态 负责人 描述 5.1 RELEASE 期望的功能 { 5 1 release 期望的功能} 问题 状态 负责人 描述 5.1 必须解决的文档事项 { 5 1 必须解决的文档事项} 问题 状态 负责人 描述 需要立即测试的领域 { 需要立即测试的领域} 问题 状态 负责人 描述 最新 ACPI CA 导入 已导入 20030228 的厂商源码。欢迎进一步测试。 Lucent 硬件上的 if wi 问题 最近升级的 if wi 驱动针对 Prism 硬件的优化多于 Lucent 硬件，导致使用 Lucent 硬件时系统死锁、性能不佳。据信这些问题已修复，但欢迎进一步测试。 NSSwitch 支持 Jacques Vidrine 使用 NSS 支持可插拔目录服务，包括对现有目录服务（本地数据库、NIS）的适配，以及对新服务（LDAP、Active Directory 等）的支持。此更改已提交，需要更广泛的测试。\nFreeBSD 5.1-RELEASE 待办事项 {#freebsd-5-1-release-待办事项}\n5.1-RELEASE 必须解决的问题 {#_5-1-release-必须解决的问题}\n5.1-RELEASE 期望的功能 {#_5-1-release-期望的功能}\n5.1 必须解决的文档事项 {#_5-1-必须解决的文档事项}\n需要立即测试的领域 {#需要立即测试的领域}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 5.1-RELEASE 待办事项 {#freebsd-5-1-release-待办事项}

本列表列出需要为 FreeBSD 5.1 解决的未决问题。如果你对此列表有任何更新，请发送邮件至 [re@FreeBSD.org](mailto:re@FreeBSD.org)。

## 5.1-RELEASE 必须解决的问题 {#_5-1-release-必须解决的问题}

| 问题 | 状态 | 负责人 | 描述 |
| :--: | :--: | :----: | :--: |

## 5.1-RELEASE 期望的功能 {#_5-1-release-期望的功能}

| 问题 | 状态 | 负责人 | 描述 |
| :--: | :--: | :----: | :--: |

## 5.1 必须解决的文档事项 {#_5-1-必须解决的文档事项}

| 问题 | 状态 | 负责人 | 描述 |
| :--: | :--: | :----: | :--: |

## 需要立即测试的领域 {#需要立即测试的领域}

| 问题 | 状态 | 负责人 | 描述 |
| :--: | :--: | :----: | :--: |
| 最新 ACPI-CA 导入 | -- | -- | 已导入 20030228 的厂商源码。欢迎进一步测试。 |
| :---------------: | :-: | :-: | :------------------------------------------: |
| Lucent 硬件上的 if_wi 问题 | -- | -- | 最近升级的 if_wi 驱动针对 Prism 硬件的优化多于 Lucent 硬件，导致使用 Lucent 硬件时系统死锁、性能不佳。据信这些问题已修复，但欢迎进一步测试。 |
| :------------------------: | :-: | :-: | :------------------------------------------------------------------------------------------------------------------------------------------: |
| NSSwitch 支持 | -- | Jacques Vidrine | 使用 NSS 支持可插拔目录服务，包括对现有目录服务（本地数据库、NIS）的适配，以及对新服务（LDAP、Active Directory 等）的支持。此更改已提交，需要更广泛的测试。 |
| :-----------: | :-: | :-------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------: |
