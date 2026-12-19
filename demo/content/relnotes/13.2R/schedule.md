+++
title = "FreeBSD 13.2-RELEASE 发布计划"
template = "page.html"
weight = 113
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/13.2R/schedule.md"
nav_key = "relnotes/13.2R/schedule"
edit_path = "13.2R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 13.2-RELEASE 签名校验文件", path = "@/relnotes/13.2R/signatures.md" }
next = { title = "FreeBSD 13.1-RELEASE 发行说明", path = "@/relnotes/13.1R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 13.2-RELEASE 发布计划\nFreeBSD 13.2 RELEASE 发布计划 { freebsd 13 2 release 发布计划} 引言 { 引言} 这是 FreeBSD 13.2 的发布计划。有关发布工程过程的更多信息，请参阅网站上的 发布工程 部分。 有关待发布版本和已知问题的一般讨论，应发送至公开的 freebsd stable 邮件列表。不再接受 MFC 请求。 计划 { 计划} 操作 预期 实际 说明 初始发布计划公告 2022 年 8 月 19 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2023 年 1 月 16 日 2023 年 1 月 16 日 发布工程师向开发者发送包含更新计划的提醒公告邮件。 代码冻结开始 2023 年 1 月 27 日 2023 年 1 月 28 日 发布工程师宣布，对 分支的所有后续提交不再需要明确批准，但应避免新增功能。 分支 2023 年 2 月 10 日 2023 年 2 月 10 日 创建 分支；后续发布工程在此分支上进行。 BETA1 构建开始 2023 年 2 月 10 日 2023 年 2 月 10 日 第一个 beta 测试快照。 BETA2 构建开始 2023 年 2 月 17 日 2023 年 2 月 17 日 第二个 beta 测试快照。 BETA3 构建开始 2023 年 2 月 24 日 2023 年 2 月 24\nFreeBSD 13.2-RELEASE 发布计划 {#freebsd-13-2-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n附加信息 {#附加信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 13.2-RELEASE 发布计划 {#freebsd-13-2-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 13.2 的发布计划。有关发布工程过程的更多信息，请参阅网站上的 [发布工程](https://www.freebsd.org/releng/) 部分。

有关待发布版本和已知问题的一般讨论，应发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。不再接受 [MFC](https://docs.freebsd.org/en/books/handbook/glossary/#mfc-glossary) 请求。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 说明 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2022 年 8 月 19 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2023 年 1 月 16 日 | 2023 年 1 月 16 日 | 发布工程师向开发者发送包含更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2023 年 1 月 27 日 | 2023 年 1 月 28 日 | 发布工程师宣布，对 `stable/13` 分支的所有后续提交不再需要明确批准，但应避免新增功能。 |
| `releng/13.2` 分支 | 2023 年 2 月 10 日 | 2023 年 2 月 10 日 | 创建 `releng/13.2` 分支；后续发布工程在此分支上进行。 |
| BETA1 构建开始 | 2023 年 2 月 10 日 | 2023 年 2 月 10 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2023 年 2 月 17 日 | 2023 年 2 月 17 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2023 年 2 月 24 日 | 2023 年 2 月 24 日 | 第三个 beta 测试快照。 |
| RC1 构建开始 | 2023 年 3 月 3 日 | 2023 年 3 月 3 日 | 第一个候选发行版。 |
| RC2 构建开始 | 2023 年 3 月 10 日 | 2023 年 3 月 10 日 | 第二个候选发行版。 |
| RC3 构建开始 | 2023 年 3 月 17 日 | 2023 年 3 月 17 日 | 第三个候选发行版。 |
| RC4 构建开始 | 2023 年 3 月 24 日 | 2023 年 3 月 24 日 | 第四个候选发行版。 |
| RC5 构建开始 | 2023 年 3 月 25 日 | 2023 年 3 月 25 日 | 第五个候选发行版。 |
| RC6 构建开始 | 2023 年 3 月 31 日 | 2023 年 3 月 31 日 | 第六个候选发行版。 |
| RELEASE 构建开始 | 2023 年 4 月 7 日 | 2023 年 4 月 7 日 | 13.2-RELEASE 构建开始。 |
| RELEASE 公告 | 2023 年 4 月 11 日 | 2023 年 4 月 11 日 | 13.2-RELEASE 新闻稿。 |
| 移交至安全团队 | - | 2023 年 4 月 17 日 | `releng/13.2` 分支在公告发布后一到两周内移交给 FreeBSD 安全官团队。 |

## 附加信息 {#附加信息}

- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
