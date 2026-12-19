+++
title = "FreeBSD 10.1-RELEASE 发布计划"
template = "page.html"
weight = 243
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/10.1R/schedule.md"
nav_key = "relnotes/10.1R/schedule"
edit_path = "10.1R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 10.1-RELEASE 勘误", path = "@/relnotes/10.1R/errata.md" }
next = { title = "FreeBSD 10.1-RELEASE 待办事项", path = "@/relnotes/10.1R/todo.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 10.1-RELEASE 发布计划\nFreeBSD 10.1 RELEASE 发布计划 { freebsd 10 1 release 发布计划} 引言 { 引言} 以下是 FreeBSD 10.1 的发布计划。有关发布工程流程的更多信息，请参阅网站上的发布工程部分。 关于待发布版本和已知问题的一般讨论，请发送至公开的 freebsd stable 邮件列表。MFC 请求请发送至 。 计划 { 计划} 行动 预期 实际 说明 初始发布计划公告 2014 年 7 月 10 日 发布工程师向开发者发送公告邮件，说明大致的计划。 发布计划提醒 2014 年 8 月 10 日 2014 年 8 月 10 日 发布工程师向开发者发送提醒公告邮件，附上更新后的计划。 代码封冻开始 2014 年 8 月 22 日 2014 年 8 月 22 日 发布工程师宣布，此后对 分支的所有提交不再需要明确批准，但应避免新增功能。 代码冻结开始 2014 年 9 月 5 日 2014 年 9 月 5 日 发布工程师宣布，此后对 分支的所有提交都需要明确批准。对于范围狭窄的开发领域、文档改进等，将给予某些一揽子批准。 BETA1 构建开始 2014 年 9 月 12 日 2014 年 9 月 12 日 首个 beta 测试快照。 BETA2 构建开始 2014 年 9 月 19 日 2014 年 9 月 19 日 第二个 beta 测试快照。 B\nFreeBSD 10.1-RELEASE 发布计划 {#freebsd-10-1-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n状态 / 待办 {#状态-待办}\n附加信息 {#附加信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 10.1-RELEASE 发布计划 {#freebsd-10-1-release-发布计划}

## 引言 {#引言}

以下是 FreeBSD 10.1 的发布计划。有关发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于待发布版本和已知问题的一般讨论，请发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。[MFC](https://docs.freebsd.org/en/books/handbook/glossary/#mfc-glossary) 请求请发送至 <re@FreeBSD.org>。

## 计划 {#计划}

| 行动 | 预期 | 实际 | 说明 |
| :--: | :--: | :--: | :--: |
| 初始发布计划公告 | - | 2014 年 7 月 10 日 | 发布工程师向开发者发送公告邮件，说明大致的计划。 |
| 发布计划提醒 | 2014 年 8 月 10 日 | 2014 年 8 月 10 日 | 发布工程师向开发者发送提醒公告邮件，附上更新后的计划。 |
| 代码封冻开始 | 2014 年 8 月 22 日 | 2014 年 8 月 22 日 | 发布工程师宣布，此后对 `stable/10` 分支的所有提交不再需要明确批准，但应避免新增功能。 |
| 代码冻结开始 | 2014 年 9 月 5 日 | 2014 年 9 月 5 日 | 发布工程师宣布，此后对 `stable/10` 分支的所有提交都需要明确批准。对于范围狭窄的开发领域、文档改进等，将给予某些一揽子批准。 |
| BETA1 构建开始 | 2014 年 9 月 12 日 | 2014 年 9 月 12 日 | 首个 beta 测试快照。 |
| BETA2 构建开始 | 2014 年 9 月 19 日 | 2014 年 9 月 19 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2014 年 9 月 26 日 | 2014 年 9 月 26 日 | 第三个 beta 测试快照。 |
| `releng/10.1` 分支 | 2014 年 10 月 3 日 | 2014 年 10 月 3 日 | 创建 Subversion 分支；后续发布工程在该分支上进行。 |
| RC1 构建开始 | 2014 年 10 月 3 日 | 2014 年 10 月 3 日 | 首个发布候选版本。 |
| RC2 构建开始 | 2014 年 10 月 10 日 | 2014 年 10 月 10 日 | 第二个发布候选版本。 |
| RC3 构建开始 | 2014 年 10 月 17 日 | 2014 年 10 月 21 日 | 第三个发布候选版本。 |
| RC4 构建开始 * | 2014 年 10 月 29 日 | 2014 年 10 月 30 日 | 第四个发布候选版本。 |
| RELEASE 构建开始 | ~~2014 年 10 月 24 日~~ ~~2014 年 11 月 5 日~~ 2014 年 11 月 12 日 | 2014 年 11 月 11 日 | 10.1-RELEASE 构建开始。 |
| RELEASE 公告 | ~~2014 年 10 月 29 日~~ ~~2014 年 11 月 10 日~~ 2014 年 11 月 19 日 | 2014 年 11 月 14 日 | 10.1-RELEASE 新闻稿。 |
| 移交安全团队 | - | 2014 年 11 月 26 日 | 公告后一两周内，将 `releng/10.1` 分支移交给 FreeBSD 安全官团队。 |

“*”表示对计划的后期补充。

## 状态 / 待办 {#状态-待办}

[FreeBSD 发布工程 TODO 页面](https://www.freebsd.org/releases/10.1R/todo/)

## 附加信息 {#附加信息}

- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
