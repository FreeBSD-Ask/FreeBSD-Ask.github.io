+++
title = "FreeBSD 14.2-RELEASE 发布计划"
template = "page.html"
weight = 65
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/14.2R/schedule.md"
nav_key = "relnotes/14.2R/schedule"
edit_path = "14.2R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 14.2-RELEASE 签名校验文件", path = "@/relnotes/14.2R/signatures.md" }
next = { title = "FreeBSD 14.1-RELEASE 发行说明", path = "@/relnotes/14.1R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 14.2-RELEASE 发布计划\nFreeBSD 14.2 RELEASE 发布计划 { freebsd 14 2 release 发布计划} 引言 { 引言} 这是 FreeBSD 14.2 的发布日程。关于发行工程流程的更多信息，请参见网站上的发行工程部分。 关于即将发布的版本和已知问题的常规讨论，请发送至公开的 freebsd stable 邮件列表。 日程表 { 日程表} 操作 预期 实际 描述 初始发布日程公告 2024 年 7 月 29 日 发布工程师向开发者发送附有粗略日程的公告邮件。 发布日程提醒 2024 年 10 月 7 日 2024 年 10 月 7 日 发布工程师向开发者发送附有更新日程的提醒公告邮件。 代码冻结开始 2024 年 10 月 18 日 2024 年 10 月 18 日 发布工程师宣布，此后提交到 stable/14 分支的所有变更不再需要明确批准，但应避免新增功能。 创建 releng/14.2 分支 2024 年 11 月 1 日 2024 年 11 月 1 日 创建 releng/14.2 分支；后续发行工程工作在该分支上进行。 BETA1 构建开始 2024 年 11 月 1 日 2024 年 11 月 1 日 第一个 beta 测试快照。 BETA2 构建开始 2024 年 11 月 8 日 2024 年 11 月 8 日 第二个 beta 测试快照。 BETA3 构\nFreeBSD 14.2-RELEASE 发布计划 {#freebsd-14-2-release-发布计划}\n引言 {#引言}\n日程表 {#日程表}\n附加信息 {#附加信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 14.2-RELEASE 发布计划 {#freebsd-14-2-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 14.2 的发布日程。关于发行工程流程的更多信息，请参见网站上的[发行工程](https://www.freebsd.org/releng/)部分。

关于即将发布的版本和已知问题的常规讨论，请发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。

## 日程表 {#日程表}

| 操作 | 预期 | 实际 | 描述 |
| :--- | :--- | :--- | :--- |
| 初始发布日程公告 | - | 2024 年 7 月 29 日 | 发布工程师向开发者发送附有粗略日程的公告邮件。 |
| 发布日程提醒 | 2024 年 10 月 7 日 | 2024 年 10 月 7 日 | 发布工程师向开发者发送附有更新日程的提醒公告邮件。 |
| 代码冻结开始 | 2024 年 10 月 18 日 | 2024 年 10 月 18 日 | 发布工程师宣布，此后提交到 stable/14 分支的所有变更不再需要明确批准，但应避免新增功能。 |
| 创建 releng/14.2 分支 | 2024 年 11 月 1 日 | 2024 年 11 月 1 日 | 创建 releng/14.2 分支；后续发行工程工作在该分支上进行。 |
| BETA1 构建开始 | 2024 年 11 月 1 日 | 2024 年 11 月 1 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2024 年 11 月 8 日 | 2024 年 11 月 8 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2024 年 11 月 15 日 | 2024 年 11 月 16 日 | 第三个 beta 测试快照。 |
| RC1 构建开始 | 2024 年 11 月 22 日 | 2024 年 11 月 22 日 | 第一个发行候选版本。 |
| RELEASE 构建开始 | 2024 年 11 月 29 日 | 2024 年 11 月 29 日 | 14.2-RELEASE 构建开始。 |
| RELEASE 公告 | 2024 年 12 月 3 日 | 2024 年 12 月 3 日 | 14.2-RELEASE 新闻稿。 |
| 14.1 EoL | 2025 年 3 月 31 日 | - | 14.1-RELEASE 不再受支持。 |
| 14.2 EoL | 2025 年 9 月 30 日 | - | 14.2-RELEASE 不再受支持。 |
| stable/14 EoL | 2028 年 11 月 30 日 | - | stable/14 不再受支持。 |

“*” 表示“按需”项目。

## 附加信息 {#附加信息}

- [FreeBSD 发行工程网站](https://www.freebsd.org/releng/)
