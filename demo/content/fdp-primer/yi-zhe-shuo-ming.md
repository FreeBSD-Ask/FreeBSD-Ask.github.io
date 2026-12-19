+++
title = "译者说明"
template = "page.html"
weight = 3
date = 2026-12-13T17:21:19+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/yi-zhe-shuo-ming.md"
nav_key = "fdp-primer/yi-zhe-shuo-ming"
edit_path = "yi-zhe-shuo-ming.md"
updated = "2026-12-13T17:21:19+08:00"
prev = { title = "编辑日志", path = "@/fdp-primer/CHANGELOG.md" }
next = { title = "FreeBSD 文档项目新贡献者入门", path = "@/fdp-primer/freebsd-wen-dang-xiang-mu-xin-gong-xian-zhe-ru-men.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "译者说明\n译者说明 { 译者说明} 术语翻译对照表 { 术语翻译对照表} 本表以 Handbook 项目《译者说明》的既有译名为基础，并补充本书（FDP Primer）出现的专有术语。新术语先登记后使用；同一概念全书同一译名。 英语 翻译 说明 Admonition 提示块 指 NOTE、TIP、IMPORTANT、WARNING、CAUTION AsciiDoc AsciiDoc 保持原文 Asciidoctor Asciidoctor 保持原文 attribute 属性 AsciiDoc 属性 backend 后端 base system 基本系统 禁止译为“基础系统” book 书籍 bug bug 专有名词，维持英文 build 构建 caution 当心 应该缩进 加粗 使用 chapter 章 clone 克隆 commit 提交 commit bit 提交权限 committer 提交者 contributor 贡献者 cross reference 交叉引用 diff diff 保持原文 Documentation Engineering Team 文档工程团队 documentation tree 文档树 doctype 文档类型（doctype） FreeBSD Documentation Project FreeBSD 文档项目 简称 FDP FreeBSD Found\n译者说明 {#译者说明}\n术语翻译对照表 {#术语翻译对照表}\n行文约定 {#行文约定}\n统一用词 {#统一用词}\nFreeBSD 文档项目新贡献者入门\n编辑日志\n译者说明\nFreeBSD 文档项目新贡献者入门\n目录\n概述\nShell 提示符\n排版约定\n注释、技巧、重要信息、警告与示例\n致谢\n1.1.文档在 FreeBSD 生态系统中的地位\n1.2.快速开始\n1.3.FreeBSD 文档集\n2.1.必备工具\n2.2.可选工具\n3.1.文档与手册页\n3.2.选择目录\n3.3.检出副本\n3.4.更新工作副本\n3.5.还原更改"
+++
# 译者说明 {#译者说明}

## 术语翻译对照表 {#术语翻译对照表}

本表以 Handbook 项目《译者说明》的既有译名为基础，并补充本书（FDP Primer）出现的专有术语。新术语先登记后使用；同一概念全书同一译名。

| 英语 | 翻译 | 说明 |
| ---- | ---- | ---- |
| Admonition | 提示块 | 指 NOTE、TIP、IMPORTANT、WARNING、CAUTION |
| AsciiDoc | AsciiDoc | 保持原文 |
| Asciidoctor | Asciidoctor | 保持原文 |
| attribute | 属性 | AsciiDoc 属性 |
| backend | 后端 | |
| base system | 基本系统 | 禁止译为“基础系统” |
| book | 书籍 | |
| bug | bug | 专有名词，维持英文 |
| build | 构建 | |
| caution | 当心 | 应该缩进 **加粗** 使用 |
| chapter | 章 | |
| clone | 克隆 | |
| commit | 提交 | |
| commit bit | 提交权限 | |
| committer | 提交者 | |
| contributor | 贡献者 | |
| cross-reference | 交叉引用 | |
| diff | diff | 保持原文 |
| Documentation Engineering Team | 文档工程团队 | |
| documentation tree | 文档树 | |
| doctype | 文档类型（doctype） | |
| FreeBSD Documentation Project | FreeBSD 文档项目 | 简称 FDP |
| FreeBSD Foundation | FreeBSD 基金会 | 省去 The |
| front matter | Front Matter | 保持英文 |
| gettext | gettext | 保持原文 |
| Git | Git | |
| Hugo | Hugo | |
| i18n | 国际化 | internationalization |
| important | 重要 | 应该缩进 **加粗** 使用 |
| jail | jail | 保持英文，正文一般小写（标题除外） |
| l10n | 本地化 | localization |
| lint | 检查 | 名词 linter 译为“检查工具” |
| macro | 宏 | |
| manual page | 手册页 | 简称 man page 时亦译“手册页” |
| markup | 标记 | |
| mdoc | mdoc | 保持原文 |
| meta-port | 元 Port | |
| msgid | msgid | 保持原文 |
| note | 注意 | 应该缩进 **加粗** 使用 |
| patch | 补丁 | |
| PO file | PO 文件 | Portable Object |
| Port | Port | 单个软件首字母大写 P；集合/复数写作 Ports |
| Ports | Ports | 不翻译；注意与“端口”区分 |
| port（网络端口） | 端口 | 与 Port 区分 |
| proofreading | 校对 | |
| repository | 存储库 | 禁止译为“仓库” |
| section | 节 | 手册页语境译“分节” |
| shell | shell | 不译为“壳” |
| string | 字符串 | |
| tip | 技巧 | 应该缩进 **加粗** 使用 |
| translation memory | 翻译记忆库 | |
| translator | 译者 | |
| Vale | Vale | 保持原文 |
| warning | 警告 | 应该缩进 **加粗** 使用 |
| Weblate | Weblate | 保持原文 |
| working copy | 工作副本 | |

## 行文约定 {#行文约定}

* 第二人称一律使用“你”，不使用“您”。
* 引号使用中文弯引号“”，不使用直角引号。
* 中英文、中文与数字之间加半角空格。
* 命令、选项、参数使用行内代码；路径与 IP 地址使用**加粗**。
* 提示块使用 `>` 缩进引用，关键词**加粗**。
* AsciiDoc 示例、mdoc 标记、命令和配置文件内容保持原样，只翻译其中的注释与说明性文字。
* 插图使用本地图片（`images/books/fdp-primer/`），不使用远程热链。
* 一般禁止 HTML；仅当源文表格单元格内含代码块、Markdown 表格无法表达时，才用 HTML `<table>` 还原。

## 统一用词 {#统一用词}

涵盖/涵盖了——>涉及

允许——>能、能把、能让、把、让、将

描述——>说明、简介、解释、介绍、讲解、概述、论述、撰写、描写

一旦——>若、如、如果、假如、xx 后、xx 以后、xx 之后
