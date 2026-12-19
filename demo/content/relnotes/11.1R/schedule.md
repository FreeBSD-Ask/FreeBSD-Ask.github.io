+++
title = "FreeBSD 11.1-RELEASE 发布计划"
template = "page.html"
weight = 201
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/11.1R/schedule.md"
nav_key = "relnotes/11.1R/schedule"
edit_path = "11.1R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 11.1-RELEASE 签名校验文件", path = "@/relnotes/11.1R/signatures.md" }
next = { title = "FreeBSD 11.0-RELEASE 发行说明", path = "@/relnotes/11.0R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 11.1-RELEASE 发布计划\nFreeBSD 11.1 RELEASE 发布计划 { freebsd 11 1 release 发布计划} 引言 { 引言} 这是 FreeBSD 11.1 的发布计划。关于发布工程流程的更多信息，请参阅网站的 发布工程 部分。 关于即将发布的版本和已知问题的一般讨论，请发送至公开的 freebsd stable 邮件列表。不再接受 MFC 请求。 计划 { 计划} 操作 预期 实际 描述 初始发布计划公告 2017 年 3 月 14 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2017 年 4 月 21 日 2017 年 5 月 8 日 发布工程师向开发者发送更新计划的提醒公告邮件。 代码冻结开始 2017 年 5 月 19 日 2017 年 5 月 19 日 发布工程师宣布此后对 分支的所有提交不再需要明确批准，但应避免引入新功能。 代码冻结生效 2017 年 6 月 2 日 2017 年 6 月 2 日 发布工程师宣布此后对 分支的所有提交都需要明确批准。对开发、文档改进等狭窄领域会给予一定的统一批准。 BETA1 构建开始 2017 年 6 月 9 日 2017 年 6 月 9 日 第一个 beta 测试快照。 BETA2 构建开始 2017 年 6 月 16 日 2017 年 6 月 16 日 第二个 beta 测试快照。 BETA3 构建开始 2\nFreeBSD 11.1-RELEASE 发布计划 {#freebsd-11-1-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n补充信息 {#补充信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 11.1-RELEASE 发布计划 {#freebsd-11-1-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 11.1 的发布计划。关于发布工程流程的更多信息，请参阅网站的 [发布工程](https://www.freebsd.org/releng/) 部分。

关于即将发布的版本和已知问题的一般讨论，请发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。不再接受 [MFC](https://docs.freebsd.org/en/books/handbook/glossary/#mfc-glossary) 请求。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 描述 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2017 年 3 月 14 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2017 年 4 月 21 日 | 2017 年 5 月 8 日 | 发布工程师向开发者发送更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2017 年 5 月 19 日 | 2017 年 5 月 19 日 | 发布工程师宣布此后对 `stable/11` 分支的所有提交不再需要明确批准，但应避免引入新功能。 |
| 代码冻结生效 | 2017 年 6 月 2 日 | 2017 年 6 月 2 日 | 发布工程师宣布此后对 `stable/11` 分支的所有提交都需要明确批准。对开发、文档改进等狭窄领域会给予一定的统一批准。 |
| BETA1 构建开始 | 2017 年 6 月 9 日 | 2017 年 6 月 9 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2017 年 6 月 16 日 | 2017 年 6 月 16 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 * | 2017 年 6 月 23 日 | 2017 年 6 月 23 日 | 第三个 beta 测试快照。 |
| `releng/11.1` 分支 | 2017 年 6 月 30 日 | 2017 年 6 月 30 日 | 创建 Subversion 分支；后续发布工程在该分支上进行。 |
| RC1 构建开始 | 2017 年 6 月 30 日 | 2017 年 6 月 30 日 | 第一个发布候选。 |
| `stable/11` 解冻 | 2017 年 7 月 2 日 | 2017 年 6 月 30 日 | 解除 `stable/11` 分支的代码冻结。 |
| RC2 构建开始 | 2017 年 7 月 7 日 | 2017 年 7 月 7 日 | 第二个发布候选。 |
| RC3 构建开始 * | 2017 年 7 月 14 日 | 2017 年 7 月 14 日 | 第三个发布候选。 |
| RELEASE 构建开始 | 2017 年 7 月 21 日 | 2017 年 7 月 21 日 | 11.1-RELEASE 构建开始。 |
| RELEASE 公告 | 2017 年 7 月 26 日 | 2017 年 7 月 26 日 | 11.1-RELEASE 新闻稿。 |
| 移交安全团队 | - | 2017 年 8 月 9 日 | 公告后一两周内，`releng/11.1` 分支移交给 FreeBSD 安全官团队。 |

`*` 表示“按需”执行的项目。

## 补充信息 {#补充信息}

- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
