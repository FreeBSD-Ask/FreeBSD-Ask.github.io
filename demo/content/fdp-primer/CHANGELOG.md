+++
title = "编辑日志"
template = "page.html"
weight = 2
date = 2026-12-17T05:04:57+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/CHANGELOG.md"
nav_key = "fdp-primer/CHANGELOG"
edit_path = "CHANGELOG.md"
updated = "2026-12-17T05:04:57+08:00"
prev = { title = "FreeBSD 文档项目新贡献者入门", path = "@/fdp-primer/_index.md" }
next = { title = "译者说明", path = "@/fdp-primer/yi-zhe-shuo-ming.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "编辑日志\n编辑日志 { 编辑日志} 2026.12.11 启动全书翻译，基准锁定 （2026 12 11， ）。完成前言、第 1–15 章、附录 A 共 85 个小节文件的初译；目录与 slug 按英文源逐节对应；术语沿用 Handbook《译者说明》并新增 FDP 专有术语；建立 GitHub CI（标题同步、目录同步、markdownlint、md padding、AutoCorrect、lychee、文件名检查、PDF/EPUB）与 AGENTS.md。 第一轮（完整性）：逐章核对英文 H2 与中文文件，补齐第 1、2、5、8、13、14、15 章及附录 A 的章节导语；确认全部表格、列表、代码块均有对应内容。 第二轮（准确性）：逐行核对两个 Makefile 的非注释行（182 行、66 行）完全一致；核对 mdoc、vimrc、nanorc、emacs lisp、AsciiDoc 与 DocBook 示例；修正 11.3.5.1/11.3.5.2、12.5.2.1/12.5.2.2、4.4.1.1–4.4.1.4、4.5.1.1 的标题层级。 第三轮（语言与术语）：统一 repository→存储库、Port/Ports、jail、commit bit→提交权限等译名；清除直角引号与英文直引号；检查 CJK 空格、重复字与常见错别字。 完整复查： 结构对账 0 差异（17 个英文目\n编辑日志 {#编辑日志}\nFreeBSD 文档项目新贡献者入门\n编辑日志\n译者说明\nFreeBSD 文档项目新贡献者入门\n目录\n概述\nShell 提示符\n排版约定\n注释、技巧、重要信息、警告与示例\n致谢\n1.1.文档在 FreeBSD 生态系统中的地位\n1.2.快速开始\n1.3.FreeBSD 文档集\n2.1.必备工具\n2.2.可选工具\n3.1.文档与手册页\n3.2.选择目录\n3.3.检出副本\n3.4.更新工作副本\n3.5.还原更改"
+++
# 编辑日志 {#编辑日志}

- 2026.12.11 启动全书翻译，基准锁定 <https://github.com/freebsd/freebsd-doc/commit/04d4762a1c2d023e41c42e4be0807c764d5cbee1>（2026-12-11，`documentation/content/en/books/fdp-primer`）。完成前言、第 1–15 章、附录 A 共 85 个小节文件的初译；目录与 slug 按英文源逐节对应；术语沿用 Handbook《译者说明》并新增 FDP 专有术语；建立 GitHub CI（标题同步、目录同步、markdownlint、md-padding、AutoCorrect、lychee、文件名检查、PDF/EPUB）与 AGENTS.md。
  - 第一轮（完整性）：逐章核对英文 H2 与中文文件，补齐第 1、2、5、8、13、14、15 章及附录 A 的章节导语；确认全部表格、列表、代码块均有对应内容。
  - 第二轮（准确性）：逐行核对两个 Makefile 的非注释行（182 行、66 行）完全一致；核对 mdoc、vimrc、nanorc、emacs-lisp、AsciiDoc 与 DocBook 示例；修正 11.3.5.1/11.3.5.2、12.5.2.1/12.5.2.2、4.4.1.1–4.4.1.4、4.5.1.1 的标题层级。
  - 第三轮（语言与术语）：统一 repository→存储库、Port/Ports、jail、commit bit→提交权限等译名；清除直角引号与英文直引号；检查 CJK 空格、重复字与常见错别字。
  - 完整复查：`script/compare_structure.py` 结构对账 0 差异（17 个英文目录、85 个 H2）；SUMMARY 标题与 H1 0 差异；markdownlint 0 issue；内部相对链接 0 缺失；替换上游已失效的 Hugo 静态文件链接。
  - 2026.12.11 按用户要求：7.1 改用 HTML 表格还原英文源的三栏对比结构（DocBook/AsciiDoc）；第 10 章的 10 张 Weblate 截图全部下载并本地化到 `images/books/fdp-primer/`，正文改为相对路径引用；项目规范相应记录 HTML 表格的唯一例外与图片本地化要求。
- 2026.12.17 倒装句全量复核：以 `en/` 英文原版为唯一基准，逐章逐句核对全部 85 个小节，改写英文语序直译的中文表达（长定语堆叠、无主被动句、状语后置、“始终”置于句首、“as much as possible”拆译为“越多越好”等），涉及 37 个文件、75 行改动。顺带修正的错译：11.5“新手手册页”→“新手册页”，4.4“示例表”→“示例目录”（Table of Examples），4.2 LICENSE 行。4.2 的 Hugo static 链接经联网核实：`content-management/static-files/` 已 404，保留此前替换的有效链接 `getting-started/directory-structure/`。markdownlint 0 issue。
- 2026.12.17 三轮欧化汉语复核：按用户要求，以句法（语序、长定语、被动、状语后置）、词汇（名词化、连词、代词、介词堆叠、后缀）、语篇（长句拆分、连贯、信息焦点）三个维度各做一轮，每轮逐句重读英文原文并逐个手动修改；覆盖前言、第 1–15 章与附录 A。相对上一轮再改 36 个文件、64 行。典型修正：被动/无主句改为主动句或零主语句（“他们会被要求”→“项目会要求”）、长定语拆分、名词化还原（“作详尽讨论”→“详尽讨论”）、关系代词“它”→“该工具/该序列”、连词叠用（“以……从而”→“并……以便”）、“发行版”→“版本”（releases，全书统一）。语义修正：8.6“以防”误译 in case → “看看是否”；8.3“不需要……才能”→“无需……也能”。markdownlint 0 issue。
- 2026.12.17 全项目现代汉语规范复核：范围扩展到根目录文件（AGENTS.md、README.md、SUMMARY.md、术语表、概述页、商标声明页），书稿 17 个单元再按句法、词汇、语篇三维度各过一轮。修正 AGENTS.md“窜改”→“篡改”、“逐行逐句子”→“逐行逐句”；概述页与商标声明页的英文语序直译；1.1 并列成分不平行；2.2“能力/功能”统一；5.1“详细和调试消息”→“详细输出和调试消息”；12.1“带有致歉”→“附有致歉”。共 7 个文件、9 行。markdownlint 0 issue。
