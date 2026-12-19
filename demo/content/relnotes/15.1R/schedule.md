+++
title = "FreeBSD 15.1-RELEASE 发布计划"
template = "page.html"
weight = 21
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/15.1R/schedule.md"
nav_key = "relnotes/15.1R/schedule"
edit_path = "15.1R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 15.1-RELEASE 签名校验文件", path = "@/relnotes/15.1R/signatures.md" }
next = { title = "FreeBSD 15.1-RELEASE EC2 修补版 AMI", path = "@/relnotes/15.1R/ec2-ami-ids/latest.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 15.1-RELEASE 发布计划\nFreeBSD 15.1 RELEASE 发布计划 { freebsd 15 1 release 发布计划} 引言 { 引言} 这是 FreeBSD 15.1 的发布计划。关于发布工程流程的更多信息，请参阅网站的 发布工程 部分。 关于即将发布的版本和已知问题的一般讨论，请发送至公开的 freebsd stable 邮件列表。 计划 { 计划} 操作 预期 实际 描述 初始发布计划公告 2026 年 1 月 15 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2026 年 4 月 3 日 2026 年 4 月 3 日 发布工程师向开发者发送更新计划的提醒公告邮件。 代码冻结开始 2026 年 4 月 17 日 2026 年 4 月 17 日 发布工程师宣布此后对 分支的所有提交不再需要明确批准，但应避免引入新功能。 分支 2026 年 5 月 1 日 2026 年 5 月 1 日 创建 分支；后续发布工程在该分支上进行。 BETA1 构建开始 2026 年 5 月 1 日 2026 年 5 月 1 日 第一个 beta 测试快照。 BETA2 构建开始 2026 年 5 月 8 日 2026 年 5 月 8 日 第二个 beta 测试快照。 BETA3 构建开始 2026 年 5 月 15 日 2026 年 5 月 15 日 第三个 beta 测试快照。 RC1\nFreeBSD 15.1-RELEASE 发布计划 {#freebsd-15-1-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n补充信息 {#补充信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 15.1-RELEASE 发布计划 {#freebsd-15-1-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 15.1 的发布计划。关于发布工程流程的更多信息，请参阅网站的 [发布工程](https://www.freebsd.org/releng/) 部分。

关于即将发布的版本和已知问题的一般讨论，请发送至公开的 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org) 邮件列表。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 描述 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2026 年 1 月 15 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2026 年 4 月 3 日 | 2026 年 4 月 3 日 | 发布工程师向开发者发送更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2026 年 4 月 17 日 | 2026 年 4 月 17 日 | 发布工程师宣布此后对 `stable/15` 分支的所有提交不再需要明确批准，但应避免引入新功能。 |
| `releng/15.1` 分支 | 2026 年 5 月 1 日 | 2026 年 5 月 1 日 | 创建 `releng/15.1` 分支；后续发布工程在该分支上进行。 |
| BETA1 构建开始 | 2026 年 5 月 1 日 | 2026 年 5 月 1 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2026 年 5 月 8 日 | 2026 年 5 月 8 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2026 年 5 月 15 日 | 2026 年 5 月 15 日 | 第三个 beta 测试快照。 |
| RC1 构建开始 | 2026 年 5 月 22 日 | 2026 年 5 月 22 日 | 第一个发布候选。 |
| RC2 构建开始 | 2026 年 5 月 29 日 | 2026 年 5 月 30 日 | 第二个发布候选。 |
| RC3 构建开始 | 2026 年 6 月 5 日 | 2026 年 6 月 6 日 | 第三个发布候选。 |
| RELEASE 构建开始 | 2026 年 6 月 12 日 | 2026 年 6 月 12 日 | 15.1-RELEASE 构建开始。 |
| RELEASE 公告 | 2026 年 6 月 16 日 | 2026 年 6 月 16 日 | 15.1-RELEASE 新闻稿。 |
| 15.0 EoL | 2026 年 9 月 30 日 | - | 15.0-RELEASE 不再受支持。 |
| 15.1 EoL | 2027 年 3 月 31 日 | - | 15.1-RELEASE 不再受支持。 |
| `stable/15` EoL | 2029 年 12 月 31 日 | - | `stable/15` 不再受支持。 |

`*` 表示“按需”执行的项目。

## 补充信息 {#补充信息}

* [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
