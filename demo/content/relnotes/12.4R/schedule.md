+++
title = "FreeBSD 12.4-RELEASE 发布计划"
template = "page.html"
weight = 137
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/12.4R/schedule.md"
nav_key = "relnotes/12.4R/schedule"
edit_path = "12.4R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 12.4-RELEASE 签名校验文件", path = "@/relnotes/12.4R/signatures.md" }
next = { title = "FreeBSD 12.3-RELEASE 发行说明", path = "@/relnotes/12.3R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 12.4-RELEASE 发布计划\nFreeBSD 12.4 RELEASE 发布计划 { freebsd 12 4 release 发布计划} 引言 { 引言} 这是 FreeBSD 12.4 的发布计划。关于发布工程流程的更多信息，请参阅网站的发布工程部分。 关于待发布版本和已知问题的一般性讨论，请发送至公共邮件列表 freebsd stable。MFC 请求不再受理。 计划 { 计划} 操作 预期 实际 说明 初始发布计划公告 2022 年 8 月 19 日 发布工程师向开发者发送包含大致计划的公告邮件。 发布计划提醒 2022 年 9 月 30 日 2022 年 9 月 29 日 发布工程师向开发者发送包含更新计划的提醒公告邮件。 代码冻结开始 2022 年 10 月 7 日 2022 年 10 月 7 日 发布工程师宣布，此后对 分支的所有进一步提交不再需要明确批准，但应避免新增功能。 分支 2022 年 10 月 21 日 2022 年 10 月 20 日 创建 分支；后续发布工程在此分支上进行。 BETA1 构建开始 2022 年 10 月 21 日 2022 年 10 月 21 日 第一个 beta 测试快照。 RC1 构建开始 2022 年 11 月 4 日 2022 年 11 月 4 日 第一个候选发布版。 RC2 构建开始 2022 年 11 月 11 日 2022 年 11 月 11 日 第二\nFreeBSD 12.4-RELEASE 发布计划 {#freebsd-12-4-release-发布计划}\n引言 {#引言}\n计划 {#计划}\n附加信息 {#附加信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 12.4-RELEASE 发布计划 {#freebsd-12-4-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 12.4 的发布计划。关于发布工程流程的更多信息，请参阅网站的[发布工程](https://www.freebsd.org/releng/)部分。

关于待发布版本和已知问题的一般性讨论，请发送至公共邮件列表 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org)。[MFC](https://docs.freebsd.org/en/books/handbook/glossary/#mfc-glossary) 请求不再受理。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 说明 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2022 年 8 月 19 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2022 年 9 月 30 日 | 2022 年 9 月 29 日 | 发布工程师向开发者发送包含更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2022 年 10 月 7 日 | 2022 年 10 月 7 日 | 发布工程师宣布，此后对 `stable/12` 分支的所有进一步提交不再需要明确批准，但应避免新增功能。 |
| `releng/12.4` 分支 | 2022 年 10 月 21 日 | 2022 年 10 月 20 日 | 创建 `releng/12.4` 分支；后续发布工程在此分支上进行。 |
| BETA1 构建开始 | 2022 年 10 月 21 日 | 2022 年 10 月 21 日 | 第一个 beta 测试快照。 |
| RC1 构建开始 | 2022 年 11 月 4 日 | 2022 年 11 月 4 日 | 第一个候选发布版。 |
| RC2 构建开始 | 2022 年 11 月 11 日 | 2022 年 11 月 11 日 | 第二个候选发布版。 |
| RELEASE 构建开始 | 2022 年 11 月 30 日 | 2022 年 11 月 30 日 | 12.4-RELEASE 构建开始。 |
| RELEASE 公告 | 2022 年 12 月 5 日 | 2022 年 12 月 5 日 | 12.4-RELEASE 新闻稿。 |
| 移交至安全团队 | - | - | `releng/12.4` 分支在公告发布后一至两周内移交给 FreeBSD 安全官团队。 |

“*”表示“按需”项目。

## 附加信息 {#附加信息}

- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
