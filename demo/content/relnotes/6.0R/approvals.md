+++
title = "FreeBSD 6.0-RELEASE 批准清单"
template = "page.html"
weight = 483
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/6.0R/approvals.md"
nav_key = "relnotes/6.0R/approvals"
edit_path = "6.0R/approvals.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 6.0-RELEASE 待办事项", path = "@/relnotes/6.0R/todo.md" }
next = { title = "FreeBSD 5.5-RELEASE 发行说明", path = "@/relnotes/5.5R/relnotes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 6.0-RELEASE 批准清单\nFreeBSD 6.0 RELEASE 批准清单 { freebsd 6 0 release 批准清单} 简介 { 简介} 发布工程团队在发行前夕实行代码冻结，以保持稳定。下列开发者已获得 re@ 的明确批准，可在下方列出的截止日期之前，在限定的领域内继续进行保守的修改。其他所有开发者在向发行分支提交更改之前，都必须就每一项单独的修改向 re@ 申请批准。 关于发布工程流程或质量保证问题的总体讨论，应发送到公开的 freebsd qa 邮件列表。MFC 请求应发送至 re@FreeBSD.org。 批准清单 { 批准清单} 提交者 领域 截止日期 Ruslan Ermilov 手册页 2005 年 7 月 1 日 Joseph Koshy 性能测量工具集工作： sys/dev/hwpmc 、 usr.sbin/pmcstat 等。 2005 年 7 月 1 日 Max Laier 移除 IP6FW、修复 contrib/pf 的 PR 缺陷、清理 if bridge。 2005 年 7 月 1 日 Jeff Roberson VFS 稳定性修复。 2005 年 7 月 1 日 Brooks Davis ifnet 重构修复。 2005 年 7 月 1 日 Christian Brueffer 手册页与发行文档 2005 年 7 月 1 日 Bruce A. Mah 发行文档 200\nFreeBSD 6.0-RELEASE 批准清单 {#freebsd-6-0-release-批准清单}\n简介 {#简介}\n批准清单 {#批准清单}\n更多信息 {#更多信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 6.0-RELEASE 批准清单 {#freebsd-6-0-release-批准清单}

## 简介 {#简介}

发布工程团队在发行前夕实行代码冻结，以保持稳定。下列开发者已获得 re@ 的明确批准，可在下方列出的截止日期之前，在限定的领域内继续进行保守的修改。其他所有开发者在向发行分支提交更改之前，都必须就每一项单独的修改向 re@ 申请批准。

关于发布工程流程或质量保证问题的总体讨论，应发送到公开的 [freebsd-qa](mailto:FreeBSD-qa@FreeBSD.org) 邮件列表。[MFC](https://www.freebsd.org/doc/en_US.ISO8859-1/books/faq/misc.html#DEFINE-MFC) 请求应发送至 [re@FreeBSD.org](mailto:re@FreeBSD.org)。

## 批准清单 {#批准清单}

| 提交者 | 领域 | 截止日期 |
| :----: | :--: | :------: |
| Ruslan Ermilov | 手册页 | 2005 年 7 月 1 日 |
| Joseph Koshy | 性能测量工具集工作：**sys/dev/hwpmc**、**usr.sbin/pmcstat** 等。 | 2005 年 7 月 1 日 |
| Max Laier | 移除 IP6FW、修复 **contrib/pf** 的 PR 缺陷、清理 if_bridge。 | 2005 年 7 月 1 日 |
| Jeff Roberson | VFS 稳定性修复。 | 2005 年 7 月 1 日 |
| Brooks Davis | ifnet 重构修复。 | 2005 年 7 月 1 日 |
| Christian Brueffer | 手册页与发行文档 | 2005 年 7 月 1 日 |
| Bruce A. Mah | 发行文档 | 2005 年 7 月 1 日 |
| Wilko Bulte | Alpha 发行文档 | 2005 年 7 月 1 日 |
| Peter Wemm | i386 / amd64 同步 | 2005 年 7 月 1 日 |
| Robert Watson | 手册页小幅调整 | 2005 年 7 月 1 日 |
| Denis Peplin | 发行文档的 ru_RU.KOI8-R 翻译 | 2005 年 7 月 1 日 |

## 更多信息 {#更多信息}

- [FreeBSD 6.0 开发者待办事项清单。](@/relnotes/6.0R/todo.md)
- [FreeBSD 6.0 发布工程计划。](@/relnotes/6.0R/schedule.md)
- [FreeBSD 发布工程网站。](https://www.freebsd.org/releng/)
