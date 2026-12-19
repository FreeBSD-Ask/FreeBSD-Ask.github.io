+++
title = "FreeBSD 12.2-RELEASE 发布计划"
template = "page.html"
weight = 153
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/12.2R/schedule.md"
nav_key = "relnotes/12.2R/schedule"
edit_path = "12.2R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 12.2-RELEASE 签名校验文件", path = "@/relnotes/12.2R/signatures.md" }
next = { title = "FreeBSD 12.1-RELEASE 发行说明", path = "@/relnotes/12.1R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 12.2-RELEASE 发布计划\nFreeBSD 12.2 RELEASE 发布计划 { freebsd 12 2 release 发布计划} 引言 { 引言} 这是 FreeBSD 12.2 的发布计划。有关发布工程流程的更多信息，请参阅网站上的发布工程部分。 关于即将发布的版本和已知问题的一般讨论，请发送至公开的 freebsd stable 邮件列表。不再接受 MFC 请求。 计划 { 计划} 操作 预期 实际 描述 初始发布计划公告 2020 年 1 月 3 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2020 年 7 月 24 日 2020 年 7 月 17 日 发布工程师向开发者发送更新计划的提醒公告邮件。 代码冻结开始 2020 年 8 月 28 日 2020 年 8 月 28 日 发布工程师宣布此后对 分支的所有提交不再需要明确批准，但应避免引入新功能。 分支 2020 年 9 月 11 日 2020 年 9 月 11 日 创建 分支；后续发布工程在该分支上进行。 BETA1 构建开始 2020 年 9 月 11 日 2020 年 9 月 11 日 第一个 beta 测试快照。 BETA2 构建开始 2020 年 9 月 18 日 2020 年 9 月 18 日 第二个 beta 测试快照。 BETA3 构建开始 2020 年 9 月 25 日 2020 年 9 月 25 日 \nFreeBSD 12.2-RELEASE 发布计划 {#freebsd-12-2-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n补充信息 {#补充信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 12.2-RELEASE 发布计划 {#freebsd-12-2-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 12.2 的发布计划。有关发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于即将发布的版本和已知问题的一般讨论，请发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。不再接受 [MFC](https://docs.freebsd.org/en/books/handbook/glossary/#mfc-glossary) 请求。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 描述 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2020 年 1 月 3 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2020 年 7 月 24 日 | 2020 年 7 月 17 日 | 发布工程师向开发者发送更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2020 年 8 月 28 日 | 2020 年 8 月 28 日 | 发布工程师宣布此后对 `stable/12` 分支的所有提交不再需要明确批准，但应避免引入新功能。 |
| `releng/12.2` 分支 | 2020 年 9 月 11 日 | 2020 年 9 月 11 日 | 创建 `releng/12.2` 分支；后续发布工程在该分支上进行。 |
| BETA1 构建开始 | 2020 年 9 月 11 日 | 2020 年 9 月 11 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2020 年 9 月 18 日 | 2020 年 9 月 18 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2020 年 9 月 25 日 | 2020 年 9 月 25 日 | 第三个 beta 测试快照。 |
| RC1 构建开始 | 2020 年 10 月 2 日 | 2020 年 10 月 2 日 | 第一个发布候选。 |
| RC2 构建开始 | 2020 年 10 月 9 日 | 2020 年 10 月 9 日 | 第二个发布候选。 |
| RC3 构建开始 | 2020 年 10 月 16 日 | 2020 年 10 月 16 日 | 第三个发布候选。 |
| RELEASE 构建开始 | 2020 年 10 月 23 日 | 2020 年 10 月 23 日 | 12.2-RELEASE 构建开始。 |
| RELEASE 公告 | 2020 年 10 月 27 日 | 2020 年 10 月 27 日 | 12.2-RELEASE 新闻稿。 |
| 移交安全团队 | - | 2020 年 11 月 9 日 | 公告后一两周内，`releng/12.2` 分支移交给 FreeBSD 安全官团队。 |

`*` 表示“按需”执行的项目。

## 补充信息 {#补充信息}

* [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
