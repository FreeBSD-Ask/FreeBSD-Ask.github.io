+++
title = "FreeBSD 13.5-RELEASE 发布计划"
template = "page.html"
weight = 89
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/13.5R/schedule.md"
nav_key = "relnotes/13.5R/schedule"
edit_path = "13.5R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 13.5-RELEASE 签名校验文件", path = "@/relnotes/13.5R/signatures.md" }
next = { title = "FreeBSD 13.4-RELEASE 发行说明", path = "@/relnotes/13.4R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 13.5-RELEASE 发布计划\nFreeBSD 13.5 RELEASE 发布计划 { freebsd 13 5 release 发布计划} 引言 { 引言} 这是 FreeBSD 13.5 的发布计划。有关发布工程流程的更多信息，请参阅网站上的发布工程部分。 关于待发布版本和已知问题的一般性讨论，请发送至公开的 freebsd stable 邮件列表。 计划 { 计划} 操作 预期 实际 说明 初始发布计划公告 2024 年 10 月 7 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2025 年 1 月 13 日 2025 年 1 月 10 日 发布工程师向开发者发送包含更新计划的提醒公告邮件。 代码冻结开始 2025 年 1 月 24 日 2025 年 1 月 24 日 发布工程师宣布，此后提交至 分支的所有提交都不再需要明确批准，但应避免新增功能。 分支 2025 年 2 月 7 日 2025 年 2 月 7 日 创建 分支；后续发布工程在此分支上进行。 BETA1 构建开始 2025 年 2 月 7 日 2025 年 2 月 7 日 第一个 beta 测试快照。 BETA2 构建开始 2025 年 2 月 14 日 2025 年 2 月 14 日 第二个 beta 测试快照。 BETA3 构建开始 2025 年 2 月 21 日 2025 年 2 月 21 日 第三个 beta 测试\nFreeBSD 13.5-RELEASE 发布计划 {#freebsd-13-5-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n附加信息 {#附加信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 13.5-RELEASE 发布计划 {#freebsd-13-5-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 13.5 的发布计划。有关发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于待发布版本和已知问题的一般性讨论，请发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 说明 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2024 年 10 月 7 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2025 年 1 月 13 日 | 2025 年 1 月 10 日 | 发布工程师向开发者发送包含更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2025 年 1 月 24 日 | 2025 年 1 月 24 日 | 发布工程师宣布，此后提交至 `stable/13` 分支的所有提交都不再需要明确批准，但应避免新增功能。 |
| `releng/13.5` 分支 | 2025 年 2 月 7 日 | 2025 年 2 月 7 日 | 创建 `releng/13.5` 分支；后续发布工程在此分支上进行。 |
| BETA1 构建开始 | 2025 年 2 月 7 日 | 2025 年 2 月 7 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2025 年 2 月 14 日 | 2025 年 2 月 14 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2025 年 2 月 21 日 | 2025 年 2 月 21 日 | 第三个 beta 测试快照。 |
| RC1 构建开始 | 2025 年 2 月 28 日 | 2025 年 2 月 28 日 | 第一个发行候选版本。 |
| RELEASE 构建开始 | 2025 年 3 月 7 日 | 2025 年 3 月 7 日 | 13.5-RELEASE 构建开始。 |
| RELEASE 公告 | 2025 年 3 月 11 日 | 2025 年 3 月 11 日 | 13.5-RELEASE 新闻稿。 |
| 13.4 EoL | 2025 年 6 月 30 日 | - | 13.4-RELEASE 不再受支持。 |
| 13.5 EoL | 2026 年 4 月 30 日 | - | 13.5-RELEASE 不再受支持。 |
| `stable/13` EoL | 2026 年 4 月 30 日 | - | `stable/13` 不再受支持。 |

“*”表示“按需”项目。

## 附加信息 {#附加信息}

- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
