+++
title = "第 18 章 Buildlink 方法"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-18-zhang-buildlink-fang-fa/index.md"
nav_key = "netbsd-pkgsrc/di-18-zhang-buildlink-fang-fa/index"
edit_path = "di-18-zhang-buildlink-fang-fa/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "17.3.平台提供的工具", path = "@/netbsd-pkgsrc/di-17-zhang-gou-jian-huo-yun-xing-shi-suo-xu-de-gong-ju/17.3.-ping-tai-ti-gong-de-gong-ju.md" }
next = { title = "18.1.将软件包改用 buildlink3", path = "@/netbsd-pkgsrc/di-18-zhang-buildlink-fang-fa/18.1.-jiang-ruan-jian-bao-gai-yong-buildlink3.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 18 章 Buildlink 方法\n第 18 章 Buildlink 方法 { 第 18 章 buildlink 方法} Buildlink 是 pkgsrc 中的一个框架，控制软件包的 configure 与 build 过程能看到哪些头文件和库。它分两步实现： 1. 把依赖项的头文件和库符号链接到 ，该目录默认是 的子目录。 2. 创建 wrapper 脚本代替常规编译工具，把 与 转换为对 的引用。wrapper 脚本还会让某些操作系统上的原生编译器看起来像 GCC，从而使那些预期使用 GCC 的软件包无需修改就能用这些原生编译器构建。 这会规范化软件包的构建环境，让软件包不受已安装的其他软件影响，一致地构建。请注意，常规系统头文件与库路径（例如 /usr/include 、 /usr/lib 等）始终会被搜索——buildlink3 的设计目的是让软件包构建与系统自带之外的软件隔离。\n第 18 章 Buildlink 方法 {#第-18-章-buildlink-方法}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 18 章 Buildlink 方法 {#第-18-章-buildlink-方法}

Buildlink 是 pkgsrc 中的一个框架，控制软件包的 configure 与 build 过程能看到哪些头文件和库。它分两步实现：

1. 把依赖项的头文件和库符号链接到 `BUILDLINK_DIR`，该目录默认是 `WRKDIR` 的子目录。
2. 创建 wrapper 脚本代替常规编译工具，把 `-I${LOCALBASE}/include` 与 `-L${LOCALBASE}/lib` 转换为对 `BUILDLINK_DIR` 的引用。wrapper 脚本还会让某些操作系统上的原生编译器看起来像 GCC，从而使那些预期使用 GCC 的软件包无需修改就能用这些原生编译器构建。

这会规范化软件包的构建环境，让软件包不受已安装的其他软件影响，一致地构建。请注意，常规系统头文件与库路径（例如 **/usr/include**、**/usr/lib** 等）始终会被搜索——buildlink3 的设计目的是让软件包构建与系统自带之外的软件隔离。
