+++
title = "FreeBSD 9.0-RELEASE 发布计划"
template = "page.html"
weight = 281
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/9.0R/schedule.md"
nav_key = "relnotes/9.0R/schedule"
edit_path = "9.0R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 9.0-RELEASE 勘误", path = "@/relnotes/9.0R/errata.md" }
next = { title = "FreeBSD 9.0-RELEASE 详细发行说明", path = "@/relnotes/9.0R/relnotes-detailed.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 9.0-RELEASE 发布计划\nFreeBSD 9.0 RELEASE 发布计划 { freebsd 9 0 release 发布计划} 引言 { 引言} 这是 FreeBSD 9.0 的发布计划。关于发布工程流程的更多信息，请参阅网站上的发布工程部分。 关于即将发布的版本和已知问题的常规讨论应发送至公开的 freebsd stable 邮件列表。MFC 请求应发送至 re@FreeBSD.org。 计划 { 计划} 行动 预期 实际 描述 初始发布计划公告 2011 年 4 月 19 日 发布工程师向开发者发送包含大致时间表的公告邮件。 发布计划提醒 2011 年 5 月 6 日、2011 年 6 月 15 日 发布工程师向开发者发送包含更新后时间表的提醒公告邮件。 代码冻结开始 2011 年 7 月 17 日 2011 年 7 月 18 日 发布工程师宣布对 head 分支的后续提交需要明确批准。对于狭窄的开发领域、文档改进等将给予某些通用批准。 BETA1 2011 年 7 月 20 日 2011 年 8 月 1 日 第一个 beta 测试快照。 BETA2 2011 年 8 月 3 日 2011 年 9 月 7 日 第二个 beta 测试快照。 releng/9.0 分支 2011 年 8 月 3 日 2011 年 11 月 10 日 创建 Subversion 分支，传播至 CVS；后续的发布工程在此分\nFreeBSD 9.0-RELEASE 发布计划 {#freebsd-9-0-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n状态 / TODO {#状态-todo}\n其他信息 {#其他信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 9.0-RELEASE 发布计划 {#freebsd-9-0-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 9.0 的发布计划。关于发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于即将发布的版本和已知问题的常规讨论应发送至公开的 [freebsd-stable 邮件列表](mailto:FreeBSD-stable@FreeBSD.org)。[MFC](https://docs.freebsd.org/en/books/handbook/glossary/#mfc-glossary) 请求应发送至 [re@FreeBSD.org](mailto:re@FreeBSD.org)。

## 计划 {#计划}

| 行动 | 预期 | 实际 | 描述 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2011 年 4 月 19 日 | 发布工程师向开发者发送包含大致时间表的公告邮件。 |
| 发布计划提醒 | - | 2011 年 5 月 6 日、2011 年 6 月 15 日 | 发布工程师向开发者发送包含更新后时间表的提醒公告邮件。 |
| 代码冻结开始 | 2011 年 7 月 17 日 | 2011 年 7 月 18 日 | 发布工程师宣布对 head 分支的后续提交需要明确批准。对于狭窄的开发领域、文档改进等将给予某些通用批准。 |
| BETA1 | 2011 年 7 月 20 日 | 2011 年 8 月 1 日 | 第一个 beta 测试快照。 |
| BETA2 | 2011 年 8 月 3 日 | 2011 年 9 月 7 日 | 第二个 beta 测试快照。 |
| releng/9.0 分支 | 2011 年 8 月 3 日 | 2011 年 11 月 10 日 | 创建 Subversion 分支，传播至 CVS；后续的发布工程在此分支上进行。 |
| BETA3 | 2011 年 8 月 17 日 | 2011 年 9 月 28 日 | 第三个 beta 测试快照。 |
| RC1 | 2011 年 8 月 24 日 | 2011 年 10 月 22 日 | 第一个发布候选版本。 |
| RC2 | 2011 年 8 月 31 日 | 2011 年 11 月 17 日 | 第二个发布候选版本。 |
| RC3 | - | 2011 年 12 月 8 日 | 第三个发布候选版本。 |
| RELEASE 构建 | 2011 年 9 月 7 日 | 2012 年 1 月 3 日 | 构建 9.0-RELEASE。 |
| RELEASE 公告 | - | 2012 年 1 月 12 日 | 9.0-RELEASE 新闻稿。 |
| 移交安全团队 | - | 2012 年 2 月 16 日 | 公告后一至两周内，`RELENG_9_0` 分支移交给 FreeBSD 安全官团队。 |

## 状态 / TODO {#状态-todo}

<http://wiki.freebsd.org/Releng/9.0TODO>

## 其他信息 {#其他信息}

- [FreeBSD 9.0 发布工程 wiki 页面](http://wiki.freebsd.org/Releng/9.0TODO/)，包含待办列表、计划信息、二进制兼容性信息等。
- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
