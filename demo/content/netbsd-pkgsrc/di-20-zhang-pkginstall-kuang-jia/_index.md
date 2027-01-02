+++
title = "第 20 章 pkginstall 框架"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-20-zhang-pkginstall-kuang-jia/index.md"
nav_key = "netbsd-pkgsrc/di-20-zhang-pkginstall-kuang-jia/_index.md"
edit_path = "di-20-zhang-pkginstall-kuang-jia/index.md"
updated = "2026-12-16T12:24:06+08:00"
prev = { title = "19.9.软件包之间共享目录", path = "@/netbsd-pkgsrc/di-19-zhang-plist-xiang-guan-wen-ti/19.9.-ruan-jian-bao-zhi-jian-gong-xiang-mu-lu.md" }
next = { title = "20.1.安装前缀之外的文件与目录", path = "@/netbsd-pkgsrc/di-20-zhang-pkginstall-kuang-jia/20.1.-an-zhuang-qian-zhui-zhi-wai-de-wen-jian-yu-mu-lu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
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
