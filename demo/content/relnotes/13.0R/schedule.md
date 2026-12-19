+++
title = "FreeBSD 13.0-RELEASE 发布计划"
template = "page.html"
weight = 129
date = 2026-12-17T11:16:43+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/13.0R/schedule.md"
nav_key = "relnotes/13.0R/schedule"
edit_path = "13.0R/schedule.md"
updated = "2026-12-17T11:16:43+08:00"
prev = { title = "FreeBSD 13.0-RELEASE 签名校验文件", path = "@/relnotes/13.0R/signatures.md" }
next = { title = "FreeBSD 12.4-RELEASE 发行说明", path = "@/relnotes/12.4R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 13.0-RELEASE 发布计划\nFreeBSD 13.0 RELEASE 发布计划 { freebsd 13 0 release 发布计划} 引言 { 引言} 这是 FreeBSD 13.0 的发布计划。有关发布工程流程的更多信息，请参阅网站上的发布工程部分。 关于待发布版本和已知问题的一般性讨论，请发送至公共邮件列表 freebsd current@FreeBSD.org。 计划 { 计划} 在 冻结期间，发布工程团队可能会创建 ALPHA 快照以供测试。ALPHA 快照的频率和总数取决于 分支冻结时间的长短，因此不提供正式计划。 有关 ALPHA 快照可用性的公告将发送至 freebsd current@FreeBSD.org 和 freebsd snapshots@FreeBSD.org 邮件列表。 操作 预期 实际 说明 初始发布计划公告 2020 年 7 月 21 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2020 年 12 月 3 日 2020 年 12 月 3 日 发布工程师向开发者发送包含更新计划的提醒公告邮件。 代码冻结开始 2021 年 1 月 8 日 2021 年 1 月 8 日 发布工程师宣布，此后提交至 分支的所有提交都不再需要明确批准，但应避免新增功能。此外，在 分支分出 之前，不得更改 KBI。 分支 2021 年 1 月 22 日 2021 年 1 月 22\nFreeBSD 13.0-RELEASE 发布计划 {#freebsd-13-0-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n附加信息 {#附加信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 13.0-RELEASE 发布计划 {#freebsd-13-0-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 13.0 的发布计划。有关发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于待发布版本和已知问题的一般性讨论，请发送至公共邮件列表 [freebsd-current@FreeBSD.org](mailto:FreeBSD-current@FreeBSD.org)。

## 计划 {#计划}

在 `head` 冻结期间，发布工程团队可能会创建 ALPHA 快照以供测试。ALPHA 快照的频率和总数取决于 `head` 分支冻结时间的长短，因此不提供正式计划。

有关 ALPHA 快照可用性的公告将发送至 [freebsd-current@FreeBSD.org](mailto:freebsd-current@FreeBSD.org) 和 [freebsd-snapshots@FreeBSD.org](mailto:freebsd-snapshots@FreeBSD.org) 邮件列表。

| 操作 | 预期 | 实际 | 说明 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2020 年 7 月 21 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2020 年 12 月 3 日 | 2020 年 12 月 3 日 | 发布工程师向开发者发送包含更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2021 年 1 月 8 日 | 2021 年 1 月 8 日 | 发布工程师宣布，此后提交至 `head` 分支的所有提交都不再需要明确批准，但应避免新增功能。此外，在 `head` 分支分出 `stable/13` 之前，不得更改 KBI。 |
| `stable/13` 分支 | 2021 年 1 月 22 日 | 2021 年 1 月 22 日 | 创建 `stable/13` 分支；发布工程在此分支上继续进行。 |
| `releng/13.0` 分支 | 2021 年 2 月 5 日 | 2021 年 2 月 5 日 | 创建 `releng/13.0` 分支；后续发布工程在此分支上进行。提交至此分支需要发布工程师的明确批准。 |
| BETA1 构建开始 | 2021 年 2 月 5 日 | 2021 年 2 月 5 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2021 年 2 月 12 日 | 2021 年 2 月 12 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2021 年 2 月 19 日 | 2021 年 2 月 19 日 | 第三个 beta 测试快照。 |
| BETA4 构建开始 | 2021 年 2 月 26 日 | 2021 年 2 月 26 日 | 第四个 beta 测试快照。 |
| RC1 构建开始 | 2021 年 3 月 5 日 | 2021 年 3 月 5 日 | 第一个候选发布版。 |
| RC2 构建开始 | 2021 年 3 月 12 日 | 2021 年 3 月 12 日 | 第二个候选发布版。 |
| RC3 构建开始 | 2021 年 3 月 19 日 | 2021 年 3 月 19 日 | 第三个候选发布版。 |
| RC4 构建开始 | 2021 年 3 月 26 日 | 2021 年 3 月 29 日 | 第四个候选发布版。 |
| RC5 构建开始 | 2021 年 4 月 2 日 | 2021 年 4 月 2 日 | 第五个候选发布版。 |
| RELEASE 构建开始 | 2021 年 4 月 9 日 | 2021 年 4 月 9 日 | 13.0-RELEASE 构建开始。 |
| RELEASE 公告 | 2021 年 4 月 13 日 | 2021 年 4 月 13 日 | 13.0-RELEASE 新闻稿。 |
| 移交至安全团队 | - | 2021 年 4 月 27 日 | `releng/13.0` 分支在公告发布后一至两周内移交给 FreeBSD 安全官团队。 |

“*”表示“按需”项目。

## 附加信息 {#附加信息}

* [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
