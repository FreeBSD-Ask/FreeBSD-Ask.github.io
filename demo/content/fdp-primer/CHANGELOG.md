+++
title = "编辑日志"
template = "page.html"
weight = 2
date = 2026-12-11T23:27:23+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/CHANGELOG.md"
nav_key = "fdp-primer/CHANGELOG"
edit_path = "CHANGELOG.md"
updated = "2026-12-11T23:27:23+08:00"
prev = { title = "FreeBSD 文档项目新贡献者入门", path = "@/fdp-primer/_index.md" }
next = { title = "译者说明", path = "@/fdp-primer/yi-zhe-shuo-ming.md" }
+++
# 编辑日志 {#编辑日志}

- 2026.12.11 启动全书翻译，基准锁定 <https://github.com/freebsd/freebsd-doc/commit/04d4762a1c2d023e41c42e4be0807c764d5cbee1>（2026-12-11，`documentation/content/en/books/fdp-primer`）。完成前言、第 1–15 章、附录 A 共 85 个小节文件的初译；目录与 slug 按英文源逐节对应；术语沿用 Handbook《译者说明》并新增 FDP 专有术语；建立 GitHub CI（标题同步、目录同步、markdownlint、md-padding、AutoCorrect、lychee、文件名检查、PDF/EPUB）与 AGENTS.md。
  - 第一轮（完整性）：逐章核对英文 H2 与中文文件，补齐第 1、2、5、8、13、14、15 章及附录 A 的章节导语；确认全部表格、列表、代码块均有对应内容。
  - 第二轮（准确性）：逐行核对两个 Makefile 的非注释行（182 行、66 行）完全一致；核对 mdoc、vimrc、nanorc、emacs-lisp、AsciiDoc 与 DocBook 示例；修正 11.3.5.1/11.3.5.2、12.5.2.1/12.5.2.2、4.4.1.1–4.4.1.4、4.5.1.1 的标题层级。
  - 第三轮（语言与术语）：统一 repository→存储库、Port/Ports、jail、commit bit→提交权限等译名；清除直角引号与英文直引号；检查 CJK 空格、重复字与常见错别字。
  - 完整复查：`script/compare_structure.py` 结构对账 0 差异（17 个英文目录、85 个 H2）；SUMMARY 标题与 H1 0 差异；markdownlint 0 issue；内部相对链接 0 缺失；替换上游已失效的 Hugo 静态文件链接。
  - 2026.12.11 按用户要求：7.1 改用 HTML 表格还原英文源的三栏对比结构（DocBook/AsciiDoc）；第 10 章的 10 张 Weblate 截图全部下载并本地化到 `images/books/fdp-primer/`，正文改为相对路径引用；项目规范相应记录 HTML 表格的唯一例外与图片本地化要求。
