+++
title = "第 22 章 GNOME 打包与移植"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-22-zhang-gnome-da-bao-yu-yi-zhi/index.md"
nav_key = "netbsd-pkgsrc/di-22-zhang-gnome-da-bao-yu-yi-zhi/_index.md"
edit_path = "di-22-zhang-gnome-da-bao-yu-yi-zhi/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "21.7.标记有问题的软件包", path = "@/netbsd-pkgsrc/di-21-zhang-rang-ruan-jian-bao-zheng-chang-gong-zuo/21.7.-biao-ji-you-wen-ti-de-ruan-jian-bao.md" }
next = { title = "22.1.元软件包", path = "@/netbsd-pkgsrc/di-22-zhang-gnome-da-bao-yu-yi-zhi/22.1.-yuan-ruan-jian-bao.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 22 章 GNOME 打包与移植 {#第-22-章-gnome-打包与移植}

引用 [GNOME 网站](https://www.gnome.org/)：

> GNOME 项目提供两样东西：面向用户、直观而美观的 GNOME 桌面环境；以及 GNOME 开发平台，这是一个庞大的框架，用于构建能融入桌面其余部分的应用。

pkgsrc 提供了一种无缝方式，可以在*多种不同平台*上自动构建并安装完整的 GNOME 环境。我们可以自信地说，借助内置的 buildlink3、wrapper 与工具框架以及配置文件自动管理，pkgsrc 是 GNOME 最先进的构建与打包系统之一。pkgsrc 在已安装软件组件的彻底干净卸载上投入了大量精力。

鉴于 pkgsrc 是 [NetBSD](https://www.NetBSD.org/) 的官方打包系统，要让 GNOME 在该操作系统上正常工作，就得付出巨大努力。

本章面向 pkgsrc 开发者以及其他有兴趣协助我们 GNOME 移植与打包工作的人。它提供管理现有软件包的说明，以及关于其内部结构的一些重要信息。
