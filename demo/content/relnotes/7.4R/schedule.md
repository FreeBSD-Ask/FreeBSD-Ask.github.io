+++
title = "FreeBSD 7.4-RELEASE 发布计划"
template = "page.html"
weight = 326
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/7.4R/schedule.md"
nav_key = "relnotes/7.4R/schedule"
edit_path = "7.4R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 7.4-RELEASE 勘误", path = "@/relnotes/7.4R/errata.md" }
next = { title = "FreeBSD 7.3-RELEASE 发行说明", path = "@/relnotes/7.3R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 7.4-RELEASE 发布计划\nFreeBSD 7.4 RELEASE 发布计划 { freebsd 7 4 release 发布计划} 引言 { 引言} 这是 FreeBSD 7.4 的发布计划。关于发布工程流程的更多信息，请参阅网站的 发布工程 部分。 关于即将发布的版本和已知问题的一般讨论，请发送至公开的 freebsd stable 邮件列表。MFC 请求请发送至 re@FreeBSD.org。 计划 { 计划} 操作 预期 实际 描述 初始发布计划公告 2010 年 10 月 8 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 每周 发布工程师向开发者发送更新计划的提醒公告邮件。 代码冻结开始 2010 年 11 月 28 日 2010 年 11 月 29 日 发布工程师宣布此后对 stable/7 分支的所有提交都需要明确批准。对开发、文档改进等狭窄领域会给予一定的统一批准。 BETA1 2010 年 12 月 3 日 2010 年 12 月 10 日 第一个 beta 测试快照。 releng/7.4 分支 2010 年 12 月 15 日 2010 年 12 月 21 日 创建 Subversion 分支并同步到 CVS；后续发布工程在该分支上进行。 RC1 2010 年 12 月 17 日 2010 年 12 月 26 日 第一个发布候选。 RC2 2011 年 1 月 7 日\nFreeBSD 7.4-RELEASE 发布计划 {#freebsd-7-4-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n状态 / 待办事项 {#状态-待办事项}\n补充信息 {#补充信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 7.4-RELEASE 发布计划 {#freebsd-7-4-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 7.4 的发布计划。关于发布工程流程的更多信息，请参阅网站的 [发布工程](https://www.freebsd.org/releng/) 部分。

关于即将发布的版本和已知问题的一般讨论，请发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。[MFC](https://www.freebsd.org/doc/en_US.ISO8859-1/books/handbook/freebsd-glossary.html#mfc-glossary) 请求请发送至 [re@FreeBSD.org](mailto:re@FreeBSD.org)。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 描述 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2010 年 10 月 8 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | - | 每周 | 发布工程师向开发者发送更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2010 年 11 月 28 日 | 2010 年 11 月 29 日 | 发布工程师宣布此后对 stable/7 分支的所有提交都需要明确批准。对开发、文档改进等狭窄领域会给予一定的统一批准。 |
| BETA1 | 2010 年 12 月 3 日 | 2010 年 12 月 10 日 | 第一个 beta 测试快照。 |
| releng/7.4 分支 | 2010 年 12 月 15 日 | 2010 年 12 月 21 日 | 创建 Subversion 分支并同步到 CVS；后续发布工程在该分支上进行。 |
| RC1 | 2010 年 12 月 17 日 | 2010 年 12 月 26 日 | 第一个发布候选。 |
| RC2 | 2011 年 1 月 7 日 | 2011 年 1 月 22 日 | 第二个发布候选。 |
| RC3 | 2011 年 1 月 28 日 | 2011 年 2 月 3 日 | 第三个发布候选。 |
| RELEASE 构建 | 2011 年 1 月 21 日 | - | 构建 7.4-RELEASE。 |
| RELEASE 公告 | 2011 年 1 月 24 日 | - | 7.4-RELEASE 新闻稿。 |
| 移交安全团队 | 2011 年 1 月 31 日 | - | 公告后一两周内，RELENG_7_4 分支移交给 FreeBSD 安全官团队。 |

## 状态 / 待办事项 {#状态-待办事项}

<http://wiki.FreeBSD.org/Releng/7.4TODO>

## 补充信息 {#补充信息}

- [FreeBSD 7.4 发布工程 wiki 页面](http://wiki.FreeBSD.org/Releng/7.4TODO/)，其中包含待办事项列表、计划信息、二进制兼容性信息等。
- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
