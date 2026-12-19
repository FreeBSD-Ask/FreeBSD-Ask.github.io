+++
title = "问题报告处理指南"
template = "page.html"
weight = 33
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/wen-ti-bao-gao-chu-li-zhi-nan.md"
nav_key = "project-articles/wen-ti-bao-gao-chu-li-zhi-nan"
edit_path = "wen-ti-bao-gao-chu-li-zhi-nan.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "BSD 中的实用 rc.d 脚本编程", path = "@/project-articles/bsd-zhong-de-shi-yong-rc.d-jiao-ben-bian-cheng.md" }
next = { title = "在没有远程控制台的情况下远程安装 FreeBSD 操作系统", path = "@/project-articles/zai-mei-you-yuan-cheng-kong-zhi-tai-de-qing-kuang-xia-yuan-cheng-an-zhuang-freebsd-cao-zuo-xi-tong.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "问题报告处理指南\n问题报告处理指南 { 问题报告处理指南} 原文：Problem Report Handling Guidelines With Bugzilla 摘要 { 摘要} 本指南介绍处理通过 Bugzilla 提交的 FreeBSD 问题报告（PR）的推荐做法。这些指南虽为 FreeBSD Bugzilla 数据库维护团队 freebsd bugbusters@FreeBSD.org 编写，但任何处理 FreeBSD 问题报告的人都应遵循。 1. 引言 { 1 引言} Bugzilla 是 FreeBSD 项目使用的问题管理系统。准确跟踪尚未解决的软件缺陷关系到 FreeBSD 的质量，因此正确使用该系统对项目的推进至关重要。 整个 FreeBSD 社区均可访问 Bugzilla。为维持数据库内部的一致性、提供一致的使用体验，制定了一套指南，涵盖提交跟进、处理关闭请求等 Bug 管理的常见环节。 注意：本文中的术语“PR”指“Bugzilla 问题报告”。 2. 问题报告生命周期 { 2 问题报告生命周期} 注意 本节已过时，自 2026 年 1 月起正在重写。 报告人在网站上提交 Bug 报告。此时该 Bug 处于 状态。 Jane Random BugBuster 确认该 Bug 报告所含信息足以复现问题。若信息不足，她会与报告人反复沟通以取得所需信息。此时该 Bug 被置为 状态。 \n问题报告处理指南 {#问题报告处理指南}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 问题报告生命周期 {#_2-问题报告生命周期}\n3. 问题报告状态 {#_3-问题报告状态}\n4. 问题报告类型 {#_4-问题报告类型}\n5. 未分配的 PR {#_5-未分配的-pr}\n6. 已分配的 PR {#_6-已分配的-pr}\n7. 重复的 PR {#_7-重复的-pr}\n8. 陈旧的 PR {#_8-陈旧的-pr}\n9. 非 Bug 的 PR {#_9-非-bug-的-pr}\n10. 延伸阅读 {#_10-延伸阅读}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 问题报告处理指南 {#问题报告处理指南}

- 原文：[Problem Report Handling Guidelines With Bugzilla](https://docs.freebsd.org/en/articles/pr-guidelines/)

## 摘要 {#摘要}

本指南介绍处理通过 Bugzilla 提交的 FreeBSD 问题报告（PR）的推荐做法。这些指南虽为 FreeBSD Bugzilla 数据库维护团队 [freebsd-bugbusters@FreeBSD.org](mailto:freebsd-bugbusters@FreeBSD.org) 编写，但任何处理 FreeBSD 问题报告的人都应遵循。

## 1. 引言 {#_1-引言}

Bugzilla 是 FreeBSD 项目使用的问题管理系统。准确跟踪尚未解决的软件缺陷关系到 FreeBSD 的质量，因此正确使用该系统对项目的推进至关重要。

整个 FreeBSD 社区均可访问 Bugzilla。为维持数据库内部的一致性、提供一致的使用体验，制定了一套指南，涵盖提交跟进、处理关闭请求等 Bug 管理的常见环节。

注意：本文中的术语“PR”指“Bugzilla 问题报告”。

## 2. 问题报告生命周期 {#_2-问题报告生命周期}

> **注意**
>
>本节已过时，自 2026 年 1 月起正在重写。

- 报告人在网站上提交 Bug 报告。此时该 Bug 处于 `Needs Triage` 状态。
- Jane Random BugBuster 确认该 Bug 报告所含信息足以复现问题。若信息不足，她会与报告人反复沟通以取得所需信息。此时该 Bug 被置为 `Open` 状态。
- Joe Random Committer 对该报告感兴趣，将其指派给自己；或者 Jane Random BugBuster 认为 Joe 最适合处理，把它指派给 Joe。此时应将该 Bug 置为 `In Discussion` 状态。
- Joe 与发起人简短沟通（确保全部内容都记入审计记录），确定了问题的原因。
- Joe 熬了一整夜，赶出一个他认为能修复问题的补丁，在跟进意见中提交并请发起人测试。随后他把报告的状态置为 `Patch Ready`。
- 经过几轮反复，Joe 与发起人都对补丁满意，Joe 将其提交到 `-CURRENT`（若问题在 `-CURRENT` 中并不存在，则直接提交到 `-STABLE`），并在提交日志中引用该问题报告（若补丁的全部或部分由发起人提交，还要记上其贡献），如需要则启动 MFC 倒计时。该 Bug 被置为 `Needs MFC` 状态。
- 若补丁无需 MFC，Joe 便将报告关闭为 `Issue Resolved`。

> **注意**
>
>许多报告提交时关于问题的信息极少，还有些报告要么极难解决，要么只触及更大问题的表面；在这些情况下，取得解决问题所需的全部信息非常重要。若其中的问题无法解决，或问题再次出现，则必须重新打开报告。

## 3. 问题报告状态 {#_3-问题报告状态}

> **注意**
>
>本节已过时，自 2026 年 1 月起正在重写。

采取某些操作时，务必更新问题报告的状态。状态应准确反映该问题当前的处理情况。

>**示例**：何时更改 PR 状态
>
>当某个 PR 已有人着手处理，负责的开发人员对修复方案满意时，他们会向该 PR 提交跟进意见，并把状态改为“feedback”。此时发起人应在自己的环境中评估该修复，并回复说明缺陷是否确实得到解决。

问题报告可能处于以下状态之一：

- **open**：初始状态；已指出问题，尚待审查。
- **analyzed**：问题已经过审查，正在寻找解决方案。
- **feedback**：进一步的处理需要发起人或社区提供更多信息；可能涉及所提解决方案的信息。
- **patched**：补丁已经提交，但仍有事项（MFC，或发起人的确认）尚未完成。
- **suspended**：因缺少信息或资源，该问题暂无人处理。对正在寻找项目接手的人来说，这是首选。若问题根本无法解决，则会关闭而不是挂起。文档项目用 `suspended` 表示需要大量工作而目前无人有空处理的愿望清单条目。
- **closed**：任何更改经集成、记录与测试后，或放弃修复该问题时，问题报告即被关闭。

> **注意**
>
>“patched”状态与 feedback 直接相关，因此若发起人无法测试补丁，而补丁在你自己的测试中有效，你可以直接转到“closed”状态。

## 4. 问题报告类型 {#_4-问题报告类型}

处理问题报告时，你可能是可直接访问问题报告数据库的开发人员，也可能是浏览数据库并提交带补丁、评论、建议或更改请求的跟进意见的贡献者；无论哪种身份，都会遇到几种不同类型的 PR。

- [未分配的 PR](https://docs.freebsd.org/en/articles/pr-guidelines/#pr-unassigned)
- [已分配的 PR](https://docs.freebsd.org/en/articles/pr-guidelines/#pr-assigned)
- [重复的 PR](https://docs.freebsd.org/en/articles/pr-guidelines/#pr-dups)
- [陈旧的 PR](https://docs.freebsd.org/en/articles/pr-guidelines/#pr-stale)
- [非 Bug 的 PR](https://docs.freebsd.org/en/articles/pr-guidelines/#pr-misfiled-notpr)

以下各节说明各类 PR 的用途、PR 何时归属某一类，以及各类 PR 分别受到怎样的处理。

## 5. 未分配的 PR {#_5-未分配的-pr}

PR 到达时，最初会指派给一个通用（占位）受让人。此类名称总以 `freebsd-` 为前缀。默认值的具体形式取决于类别；多数情况下，它对应某个 FreeBSD 邮件列表。下面是当前的列表，最常见的排在最前：

**表 1. 默认受让人：最常见的**

| 类型 | 类别 | 默认受让人 |
| ---- | ---- | ---------- |
| 基础系统 | bin, conf, gnu, kern, misc | freebsd-bugs |
| 架构相关 | arm, amd64, i386, mips | freebsd-*arch* |
| 架构相关：powerpc | powerpc64 | freebsd-ppc |
| 架构相关：riscv64 | riscv64 | freebsd-risc |
| Ports 集合 | ports | freebsd-ports-bugs |
| 随系统提供的文档 | docs | freebsd-doc |
| FreeBSD 网页（不含文档） | Website | freebsd-www |

**表 2. 默认受让人：其他**

| 类型 | 类别 | 默认受让人 |
| ---- | ---- | ---------- |
| 推广工作 | advocacy | freebsd-advocacy |
| Java 虚拟机（TM）问题 | java | freebsd-java |
| 标准符合性 | standards | freebsd-standards |
| 线程库 | threads | freebsd-threads |
| [usb(4)](https://man.freebsd.org/cgi/man.cgi?query=usb&sektion=4&format=html) 子系统 | usb | freebsd-usb |

若发现 PR 提交人把它指派到了错误的类别，不必惊讶。更改类别后，别忘了同时更改指派。（特别是，许多提交人似乎很难理解：问题虽然出现在 i386 系统上，却可能是所有 FreeBSD 系统共有的，因而更适合归入 `kern`。当然，反过来也是一样。）

某些 PR 可由任何人从这些通用受让人处改派。受让人有几类：专门的邮件列表、邮件别名（用于某些关注度有限的事项）以及个人。

受让人是邮件列表时，指派请使用完整名称（例如用 `freebsd-foo` 而不是 `foo`），以免向该邮件列表重复发送邮件。

> **注意**
>
>自愿担任某些类型 PR 默认受让人的个人名单变动频繁，放在 [FreeBSD wiki](https://wiki.freebsd.org/AssigningPRs) 上更为合适。

以下是此类实体的示例列表，很可能并不完整。

**表 3. 常见受让人：基础系统**

| 类型 | 建议类别 | 建议受让人 | 受让人类型 |
| ---- | -------- | ---------- | ---------- |
| ARM® 架构特有的问题 | arm | freebsd-arm | 邮件列表 |
| MIPS® 架构特有的问题 | kern | freebsd-mips | 邮件列表 |
| PowerPC® 架构特有的问题 | kern | freebsd-ppc | 邮件列表 |
| 高级配置与电源管理（[acpi(4)](https://man.freebsd.org/cgi/man.cgi?query=acpi&sektion=4&format=html)）的问题 | kern | freebsd-acpi | 邮件列表 |
| 嵌入式或小型 FreeBSD 系统的问题（如 NanoBSD/PicoBSD/FreeBSD-arm） | kern | freebsd-embedded | 邮件列表 |
| FireWire® 驱动的问题 | kern | freebsd-firewire | 邮件列表 |
| 文件系统代码的问题 | kern | freebsd-fs | 邮件列表 |
| [geom(4)](https://man.freebsd.org/cgi/man.cgi?query=geom&sektion=4&format=html) 子系统的问题 | kern | freebsd-geom | 邮件列表 |
| [ipfw(4)](https://man.freebsd.org/cgi/man.cgi?query=ipfw&sektion=4&format=html) 子系统的问题 | kern | freebsd-ipfw | 邮件列表 |
| [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 子系统 | kern | freebsd-jail | 邮件列表 |
| Linux® 或 SVR4 仿真的问题 | kern | freebsd-emulation | 邮件列表 |
| 网络栈的问题 | kern | freebsd-net | 邮件列表 |
| [pf(4)](https://man.freebsd.org/cgi/man.cgi?query=pf&sektion=4&format=html) 子系统的问题 | kern | freebsd-pf | 邮件列表 |
| [scsi(4)](https://man.freebsd.org/cgi/man.cgi?query=scsi&sektion=4&format=html) 子系统的问题 | kern | freebsd-scsi | 邮件列表 |
| [sound(4)](https://man.freebsd.org/cgi/man.cgi?query=sound&sektion=4&format=html) 子系统的问题 | kern | freebsd-multimedia | 邮件列表 |
| [wlan(4)](https://man.freebsd.org/cgi/man.cgi?query=wlan&sektion=4&format=html) 子系统及无线驱动的问题 | kern | freebsd-wireless | 邮件列表 |
| [sysinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=sysinstall&sektion=8&format=html) 或 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html) 的问题 | bin | freebsd-sysinstall | 邮件列表 |
| 系统启动脚本（[rc(8)](https://man.freebsd.org/cgi/man.cgi?query=rc&sektion=8&format=html)）的问题 | kern | freebsd-rc | 邮件列表 |
| VIMAGE 或 VNET 功能及相关代码的问题 | kern | freebsd-virtualization | 邮件列表 |
| Xen 仿真的问题 | kern | freebsd-xen | 邮件列表 |

**表 4. 常见受让人：Ports 集合**

| 类型 | 建议类别 | 建议受让人 | 受让人类型 |
| ---- | -------- | ---------- | ---------- |
| Ports 框架的问题（**不是**单个 port 的问题！） | ports | portmgr | 别名 |
| 由 apache@FreeBSD.org 维护的 port | ports | apache | 邮件列表 |
| 由 autotools@FreeBSD.org 维护的 port | ports | autotools | 别名 |
| 由 doceng@FreeBSD.org 维护的 port | ports | doceng | 别名 |
| 由 eclipse@FreeBSD.org 维护的 port | ports | freebsd-eclipse | 邮件列表 |
| 由 gecko@FreeBSD.org 维护的 port | ports | gecko | 邮件列表 |
| 由 gnome@FreeBSD.org 维护的 port | ports | gnome | 邮件列表 |
| 由 hamradio@FreeBSD.org 维护的 port | ports | hamradio | 别名 |
| 由 haskell@FreeBSD.org 维护的 port | ports | haskell | 别名 |
| 由 java@FreeBSD.org 维护的 port | ports | freebsd-java | 邮件列表 |
| 由 kde@FreeBSD.org 维护的 port | ports | kde | 邮件列表 |
| 由 mono@FreeBSD.org 维护的 port | ports | mono | 邮件列表 |
| 由 office@FreeBSD.org 维护的 port | ports | freebsd-office | 邮件列表 |
| 由 perl@FreeBSD.org 维护的 port | ports | perl | 邮件列表 |
| 由 python@FreeBSD.org 维护的 port | ports | freebsd-python | 邮件列表 |
| 由 ruby@FreeBSD.org 维护的 port | ports | freebsd-ruby | 邮件列表 |
| 由 secteam@FreeBSD.org 维护的 port | ports | secteam | 别名 |
| 由 vbox@FreeBSD.org 维护的 port | ports | vbox | 别名 |
| 由 x11@FreeBSD.org 维护的 port | ports | freebsd-x11 | 邮件列表 |

维护者为 Ports 提交者的 Ports PR，任何人都可以改派（但请注意，并非每个 FreeBSD 提交者都是 Ports 提交者，因此不能只看邮件地址来判断）。

其他 PR 请不要改派给个人（你自己除外），除非你确信该受让人确实愿意跟踪这个 PR。这样可以避免出现所有人都以为受让人已在处理、结果无人着手修复某个问题的情形。

**表 5. 常见受让人：其他**

| 类型 | 建议类别 | 建议受让人 | 受让人类型 |
| ---- | -------- | ---------- | ---------- |
| 问题报告数据库的问题 | bin | bugmeister | 别名 |
| Bugzilla [网页表单](https://bugs.freebsd.org/submit/) 的问题 | doc | bugmeister | 别名 |

## 6. 已分配的 PR {#_6-已分配的-pr}

若 PR 的 `responsible` 字段设置为某位 FreeBSD 开发者的用户名，说明该 PR 已转交给此人继续处理。

已分配的 PR，除受让人或 bugmeister 外，任何人都不应改动。你有意见，请提交跟进。若你认为该 PR 应更改状态或改派，请给受让人发消息。受让人两周内没有回应，就取消指派，随你处理。

## 7. 重复的 PR {#_7-重复的-pr}

若发现多个 PR 描述同一问题，挑选所含有用信息最多的一个，关闭其余 PR，并明确说明取代它们的是哪个编号的 PR。若几个 PR 各含有用信息而互不重叠，请把缺失的信息全部以跟进意见提交到其中一个 PR，并附上对其余 PR 的引用；随后关闭其余 PR（此时它们已被完全取代）。

## 8. 陈旧的 PR {#_8-陈旧的-pr}

PR 超过六个月未改动，即视为陈旧。处理陈旧的 PR，按以下步骤进行：

- 若 PR 细节充分，尝试在 `-CURRENT` 和 `-STABLE` 中复现问题。若能复现，提交跟进意见详细说明你的发现，并设法找到可以指派的人。视情况将状态置为“analyzed”。
- 若 PR 所述问题你确知是用法错误（配置不当或其他原因）造成的，提交跟进意见说明发起人错在哪里，然后以“User error”或“Configuration error”为理由关闭该 PR。
- 若 PR 所述错误你确知已在 `-CURRENT` 与 `-STABLE` 中修正，关闭它，并在留言中说明各分支何时修正。
- 若 PR 所述错误已在 `-CURRENT` 中修正，但在 `-STABLE` 中尚未修正，设法了解修正者计划何时 MFC，或另找人（也许你自己？）完成。将状态置为“patched”，并指派给执行 MFC 的人。
- 其他情况，请发起人确认问题在较新版本中是否仍然存在。若发起人一个月内未回复，以“Feedback timeout”标注关闭该 PR。

## 9. 非 Bug 的 PR {#_9-非-bug-的-pr}

开发人员若遇到看似本应发到 [FreeBSD 问题报告邮件列表](https://lists.freebsd.org/subscription/freebsd-bugs) 或其他列表的 PR，应关闭该 PR，并在评论中告知提交人：为什么这并非真正的问题报告，以及该消息应发往何处。

Bugzilla 用于接收 PR 的电子邮件地址已作为 FreeBSD 文档的一部分公开，也在网站上公布并列出。这意味着垃圾邮件发送者找到了它们。

关闭此类 PR 时，请按以下步骤操作：

- 将组件设为 `junk`（位于 `Supporting Services` 下）。
- 将 Responsible 设为 `nobody@FreeBSD.org`。
- 将 State 设为 `Issue Resolved`。

将类别设为 `junk`，可以清楚表明该 PR 中没有有用内容，也有助于减少主要类别中的杂乱。

## 10. 延伸阅读 {#_10-延伸阅读}

以下资源与正确撰写和处理问题报告有关，绝非完整清单。

- [如何编写 FreeBSD 问题报告](https://docs.freebsd.org/en/articles/problem-reports/)——供问题报告发起人参考的指南。
