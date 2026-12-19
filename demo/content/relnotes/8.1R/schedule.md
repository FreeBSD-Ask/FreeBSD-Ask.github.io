+++
title = "FreeBSD 8.1-RELEASE 发布计划"
template = "page.html"
weight = 311
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/8.1R/schedule.md"
nav_key = "relnotes/8.1R/schedule"
edit_path = "8.1R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 8.1-RELEASE 勘误", path = "@/relnotes/8.1R/errata.md" }
next = { title = "FreeBSD 8.1-RELEASE 详细发行说明", path = "@/relnotes/8.1R/relnotes-detailed.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 8.1-RELEASE 发布计划\nFreeBSD 8.1 RELEASE 发布计划 { freebsd 8 1 release 发布计划} 引言 { 引言} 这是 FreeBSD 8.1 的发布计划。关于发布工程流程的更多信息，请参阅网站上的发布工程部分。 关于即将发布的版本和已知问题的常规讨论应发送至公开的 freebsd current 邮件列表。MFC 请求应发送至 re@FreeBSD.org。 计划 { 计划} 行动 预期 实际 描述 初始发布计划公告 2010 年 4 月 1 日 发布工程师向开发者发送包含大致时间表的公告邮件。 发布计划提醒 每周 发布工程师向开发者发送包含更新时间表的提醒公告邮件。 代码冻结开始 2010 年 5 月 24 日 2010 年 5 月 25 日 发布工程师宣布对 stable/8 分支的后续提交需要明确批准。对于狭窄的开发领域、文档改进等将给予某些通用批准。 BETA1 2010 年 5 月 28 日 2010 年 5 月 27 日 第一个 beta 测试快照。 releng/8.1 分支 2010 年 6 月 10 日 2010 年 6 月 14 日 创建 Subversion 分支，传播至 CVS；后续的发布工程在此分支上进行。 RC1 2010 年 6 月 11 日 2010 年 6 月 14 日 第一个发布候选版本。 RC2 2010 年 6 月 25 日 20\nFreeBSD 8.1-RELEASE 发布计划 {#freebsd-8-1-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n内部状态 / TODO {#内部状态-todo}\n附加信息 {#附加信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 8.1-RELEASE 发布计划 {#freebsd-8-1-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 8.1 的发布计划。关于发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于即将发布的版本和已知问题的常规讨论应发送至公开的 [freebsd-current 邮件列表](mailto:FreeBSD-current@FreeBSD.org)。[MFC](https://www.freebsd.org/doc/en_US.ISO8859-1/books/handbook/freebsd-glossary.html#mfc-glossary) 请求应发送至 [re@FreeBSD.org](mailto:re@FreeBSD.org)。

## 计划 {#计划}

| 行动 | 预期 | 实际 | 描述 |
| :--: | :--: | :--: | :--: |
| 初始发布计划公告 | - | 2010 年 4 月 1 日 | 发布工程师向开发者发送包含大致时间表的公告邮件。 |
| 发布计划提醒 | - | 每周 | 发布工程师向开发者发送包含更新时间表的提醒公告邮件。 |
| 代码冻结开始 | 2010 年 5 月 24 日 | 2010 年 5 月 25 日 | 发布工程师宣布对 stable/8 分支的后续提交需要明确批准。对于狭窄的开发领域、文档改进等将给予某些通用批准。 |
| BETA1 | 2010 年 5 月 28 日 | 2010 年 5 月 27 日 | 第一个 beta 测试快照。 |
| releng/8.1 分支 | 2010 年 6 月 10 日 | 2010 年 6 月 14 日 | 创建 Subversion 分支，传播至 CVS；后续的发布工程在此分支上进行。 |
| RC1 | 2010 年 6 月 11 日 | 2010 年 6 月 14 日 | 第一个发布候选版本。 |
| RC2 | 2010 年 6 月 25 日 | 2010 年 6 月 26 日 | 第二个发布候选版本。 |
| RELEASE 构建 | 2010 年 7 月 9 日 | 2010 年 7 月 17 日 | 8.1-RELEASE 构建。 |
| RELEASE 公告 | 待定 | 2010 年 7 月 23 日 | 8.1-RELEASE 新闻稿。 |
| 移交安全团队 | 待定 | 2010 年 7 月 30 日 | RELENG_8_1 分支在公告后一至两周内移交给 FreeBSD 安全官团队。 |

## 内部状态 / TODO {#内部状态-todo}

<http://wiki.freebsd.org/Releng/8.1TODO>

## 附加信息 {#附加信息}

- [FreeBSD 8.1 release engineering wiki page](http://wiki.freebsd.org/Releng/8.1TODO/)，包括待办列表、计划信息、二进制兼容性信息等。
- [FreeBSD Release Engineering website](https://www.freebsd.org/releng/)
