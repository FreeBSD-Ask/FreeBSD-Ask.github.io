+++
title = "第 20 章 pkginstall 框架"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-20-zhang-pkginstall-kuang-jia/index.md"
nav_key = "netbsd-pkgsrc/di-20-zhang-pkginstall-kuang-jia/index"
edit_path = "di-20-zhang-pkginstall-kuang-jia/index.md"
updated = "2026-12-16T12:24:06+08:00"
prev = { title = "19.9.软件包之间共享目录", path = "@/netbsd-pkgsrc/di-19-zhang-plist-xiang-guan-wen-ti/19.9.-ruan-jian-bao-zhi-jian-gong-xiang-mu-lu.md" }
next = { title = "20.1.安装前缀之外的文件与目录", path = "@/netbsd-pkgsrc/di-20-zhang-pkginstall-kuang-jia/20.1.-an-zhuang-qian-zhui-zhi-wai-de-wen-jian-yu-mu-lu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 20 章 pkginstall 框架\n第 20 章 pkginstall 框架 { 第 20 章 pkginstall 框架} 本章介绍名为 的框架，其关键特性包括： 在 pkgsrc 管理的目录树 之外，通用地安装与操作目录和文件。 安装期间自动处理配置文件（前提是软件包设计正确）。 生成并安装系统启动脚本。 注册系统用户与组。 注册系统 shell。 自动更新字体数据库。 以下各节将详细考察上述各点。 你可能认为，这里描述的许多事情可以在软件包的安装后目标（ ）中用简单代码轻松完成。 这是错误的 ，因为这些代码只会在从源码构建时执行；使用二进制软件包的机器完全无法从中受益（因为代码本身可能不存在）。因此，要实现上述任何一项，唯一办法是通过安装脚本，这些脚本由 pkginstall 自动生成。\n第 20 章 pkginstall 框架 {#第-20-章-pkginstall-框架}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 20 章 pkginstall 框架 {#第-20-章-pkginstall-框架}

本章介绍名为 `pkginstall` 的框架，其关键特性包括：

- 在 pkgsrc 管理的目录树 `LOCALBASE` 之外，通用地安装与操作目录和文件。
- 安装期间自动处理配置文件（前提是软件包设计正确）。
- 生成并安装系统启动脚本。
- 注册系统用户与组。
- 注册系统 shell。
- 自动更新字体数据库。

以下各节将详细考察上述各点。

你可能认为，这里描述的许多事情可以在软件包的安装后目标（`post-install`）中用简单代码轻松完成。*这是错误的*，因为这些代码只会在从源码构建时执行；使用二进制软件包的机器完全无法从中受益（因为代码本身可能不存在）。因此，要实现上述任何一项，唯一办法是通过安装脚本，这些脚本由 pkginstall 自动生成。
