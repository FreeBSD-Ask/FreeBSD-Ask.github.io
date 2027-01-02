+++
title = "FreeBSD 13.4-RELEASE 发布计划"
template = "page.html"
weight = 97
date = 2026-12-16T21:23:31+08:00
updated = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/13.4R/schedule.md"
nav_key = "relnotes/13.4R/schedule.md"
edit_path = "13.4R/schedule.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 13.4-RELEASE 签名校验文件", path = "@/relnotes/13.4R/signatures.md" }
next = { title = "FreeBSD 13.3-RELEASE 发行说明", path = "@/relnotes/13.3R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# FreeBSD 13.4-RELEASE 发布计划 {#freebsd-13-4-release-发布计划}

## 引言 {#引言}

这是 FreeBSD 13.4 的发布计划。有关发布工程流程的更多信息，请参阅网站上的[发布工程](https://www.freebsd.org/releng/)部分。

关于待发布版本和已知问题的一般性讨论，请发送至公共邮件列表 [freebsd-stable](mailto:FreeBSD-stable@FreeBSD.org)。

## 计划 {#计划}

| 操作 | 预期 | 实际 | 说明 |
| :--- | :--- | :--- | :--- |
| 初始发布计划公告 | - | 2024 年 6 月 25 日 | 发布工程师向开发者发送包含大致计划的公告邮件。 |
| 发布计划提醒 | 2024 年 7 月 8 日 | 2024 年 7 月 8 日 | 发布工程师向开发者发送包含更新计划的提醒公告邮件。 |
| 代码冻结开始 | 2024 年 7 月 19 日 | 2024 年 7 月 20 日 | 发布工程师宣布，此后对 `stable/13` 分支的所有提交都不再需要明确批准，但应避免新增功能。 |
| `releng/13.4` 分支 | 2024 年 8 月 2 日 | 2024 年 8 月 2 日 | 创建 `releng/13.4` 分支；后续发布工程在此分支上进行。 |
| BETA1 构建开始 | 2024 年 8 月 2 日 | 2024 年 8 月 2 日 | 第一个 beta 测试快照。 |
| BETA2 构建开始 | 2024 年 8 月 9 日 | 2024 年 8 月 9 日 | 第二个 beta 测试快照。 |
| BETA3 构建开始 | 2024 年 8 月 16 日 | 2024 年 8 月 16 日 | 第三个 beta 测试快照。 |
| RC1 构建开始 | 2024 年 8 月 23 日 | 2024 年 8 月 23 日 | 第一个候选发布版。 |
| RC2 构建开始 | 2024 年 8 月 30 日 | 2024 年 8 月 30 日 | 第二个候选发布版。 |
| RC3 构建开始 | 2024 年 9 月 6 日 | 2024 年 9 月 6 日 | 第三个候选发布版。 |
| RELEASE 构建开始 | ~~2024 年 8 月 30 日~~ 2024 年 9 月 13 日 | 2024 年 9 月 13 日 | 13.4-RELEASE 构建开始。 |
| RELEASE 公告 | ~~2024 年 9 月 3 日~~ 2024 年 9 月 17 日 | 2024 年 9 月 17 日 | 13.4-RELEASE 新闻稿。 |

“*”表示“按需”项。

## 附加信息 {#附加信息}

- [FreeBSD 发布工程网站](https://www.freebsd.org/releng/)
