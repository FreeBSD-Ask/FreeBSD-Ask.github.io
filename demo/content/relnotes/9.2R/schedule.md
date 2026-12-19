+++
title = "FreeBSD 9.2-RELEASE 发布计划"
template = "page.html"
weight = 266
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/9.2R/schedule.md"
nav_key = "relnotes/9.2R/schedule"
edit_path = "9.2R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 9.2-RELEASE 勘误", path = "@/relnotes/9.2R/errata.md" }
next = { title = "FreeBSD 9.1-RELEASE 发行说明", path = "@/relnotes/9.1R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 9.2-RELEASE 发布计划\nFreeBSD 9.2 RELEASE 发布计划 { freebsd 9 2 release 发布计划} 引言 { 引言} 这是 FreeBSD 9.2 的发布计划。关于发布工程流程的更多信息，请参阅网站上的发布工程部分。 关于即将发布的版本和已知问题的一般讨论，应发送至公开的 freebsd stable 邮件列表。MFC 请求应发送至 。 计划 { 计划} 行动 预期 实际 描述 初始发布计划公告 2013 年 6 月 23 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2013 年 7 月 1 日 2013 年 7 月 4 日 发布工程师向开发者发送包含更新后计划的提醒公告邮件。 代码冻结期开始 2013 年 7 月 6 日 2013 年 7 月 6 日 发布工程师宣布，此后对 分支的提交不再需要明确批准，但应避免引入新功能。 代码冻结开始 2013 年 7 月 12 日 2013 年 7 月 12 日 发布工程师宣布，此后对 分支的提交都需要明确批准。对于范围狭窄的开发领域、文档改进等，将给予某些统一批准。 BETA1 构建开始 2013 年 7 月 19 日 2013 年 7 月 19 日 第一个 beta 测试快照。 BETA2 构建开始 2013 年 7 月 26 日 2013 年 7 月 26 日 第二个 beta 测试快照。 分支 2013 年\nFreeBSD 9.2-RELEASE 发布计划 {#freebsd-9-2-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n其他信息 {#其他信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 9.2-RELEASE 发布计划 {#freebsd-9-2-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 9.2 的发布计划。关于发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于即将发布的版本和已知问题的一般讨论，应发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。[MFC](https://docs.freebsd.org/en/books/handbook/glossary/#mfc-glossary) 请求应发送至 <re@FreeBSD.org>。

## 计划 {#计划}

| 行动 | 预期 | 实际 | 描述 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2013 年 6 月 23 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2013 年 7 月 1 日 | 2013 年 7 月 4 日 | 发布工程师向开发者发送包含更新后计划的提醒公告邮件。 |
| 代码冻结期开始 | 2013 年 7 月 6 日 | 2013 年 7 月 6 日 | 发布工程师宣布，此后对 `stable/9` 分支的提交不再需要明确批准，但应避免引入新功能。 |
| 代码冻结开始 | 2013 年 7 月 12 日 | 2013 年 7 月 12 日 | 发布工程师宣布，此后对 `stable/9` 分支的提交都需要明确批准。对于范围狭窄的开发领域、文档改进等，将给予某些统一批准。 |
| BETA1 构建开始 | 2013 年 7 月 19 日 | 2013 年 7 月 19 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2013 年 7 月 26 日 | 2013 年 7 月 26 日 | 第二个 beta 测试快照。 |
| `releng/9.2` 分支 | 2013 年 8 月 1 日 | 2013 年 8 月 3 日 | 创建 Subversion 分支；后续的发布工程在此分支上进行。 |
| RC1 构建开始 | 2013 年 8 月 2 日 | 2013 年 8 月 3 日 | 第一个发布候选版本。 |
| RC2 构建开始 | 2013 年 8 月 9 日 | 2013 年 8 月 15 日 | 第二个发布候选版本。 |
| RC3 构建开始 | 2013 年 8 月 16 日 | 2013 年 8 月 24 日 | 第三个发布候选版本。 |
| RC4 构建开始 | 2013 年 8 月 31 日 | 2013 年 9 月 11 日 | 第四个发布候选版本。 |
| RELEASE 构建开始 | ~~2013 年 8 月 23 日~~ 2013 年 9 月 6 日 | 2013 年 9 月 26 日 | 构建 9.2-RELEASE。 |
| RELEASE 公告 | ~~2013 年 8 月 31 日~~ 2013 年 9 月 14 日 | 2013 年 9 月 30 日 | 9.2-RELEASE 新闻稿。 |
| 移交安全团队 | - | 2013 年 10 月 15 日 | 公告后一两周内，`releng/9.2` 分支移交给 FreeBSD 安全官团队。 |

## 其他信息 {#其他信息}

* [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
