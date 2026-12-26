+++
title = "F.2.流程"
template = "page.html"
weight = 183
slug = "f-2--liu-cheng"
date = 2026-12-16T12:24:06+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-f-pkgsrc-zhi-nan-de-bian-ji-gui-fan/f.2.-liu-cheng.md"
nav_key = "netbsd-pkgsrc/fu-lu-f-pkgsrc-zhi-nan-de-bian-ji-gui-fan/f.2.-liu-cheng.md"
edit_path = "fu-lu-f-pkgsrc-zhi-nan-de-bian-ji-gui-fan/f.2.-liu-cheng.md"
updated = "2026-12-16T12:24:06+08:00"
prev = { title = "F.1.Make 目标", path = "@/netbsd-pkgsrc/fu-lu-f-pkgsrc-zhi-nan-de-bian-ji-gui-fan/f.1.-make-mu-biao.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "F.2.流程\nF.2.流程 编辑《pkgsrc 指南》的流程是： 1. 确保已把 htdocs 仓库检出到 pkgsrc 目录的同级目录中。你需要能够从 pkgsrc 与 htdocs 两边提交。 2. 确保已安装重新生成《pkgsrc 指南》（以及其他基于 XML 的 NetBSD 文档）所需的软件包。安装 meta pkgs/pkgsrc guide tools 软件包时，它们会自动安装。 3. 运行 进入正确的目录。后续所有步骤都在这里进行。 4. 编辑 files/ 中的 XML 文件。 5. 运行 检查《pkgsrc 指南》的 XML 是否有效，并构建最终输出文件。如果此阶段出现任何错误，直接编辑文件即可，因为工作目录中只有指向 files/ 中文件的符号链接。 6. 7. 运行 ，以正确的 RCS ID 重新生成输出文件。 8. 运行 ，在 pkgsrc/doc 与 htdocs 中安装并提交这些文件。 注意 如果新增、删除或重命名了某些章节，需要在 htdocs 目录中使用 或 同步它们。\nF.2.流程\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# F.2.流程 {#f-2-流程}

编辑《pkgsrc 指南》的流程是：

1. 确保已把 htdocs 仓库检出到 pkgsrc 目录的同级目录中。你需要能够从 pkgsrc 与 htdocs 两边提交。
2. 确保已安装重新生成《pkgsrc 指南》（以及其他基于 XML 的 NetBSD 文档）所需的软件包。安装 **meta-pkgs/pkgsrc-guide-tools** 软件包时，它们会自动安装。
3. 运行 `cd doc/guide` 进入正确的目录。后续所有步骤都在这里进行。
4. 编辑 **files/** 中的 XML 文件。
5. 运行 `bmake` 检查《pkgsrc 指南》的 XML 是否有效，并构建最终输出文件。如果此阶段出现任何错误，直接编辑文件即可，因为工作目录中只有指向 **files/** 中文件的符号链接。
6. `(cd files && cvs commit)`
7. 运行 `bmake clean && bmake`，以正确的 RCS ID 重新生成输出文件。
8. 运行 `bmake regen`，在 **pkgsrc/doc** 与 **htdocs** 中安装并提交这些文件。

> **注意**
>
> 如果新增、删除或重命名了某些章节，需要在 **htdocs** 目录中使用 `cvs add` 或 `cvs delete` 同步它们。
