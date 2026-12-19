+++
title = "第 22 章 GNOME 打包与移植"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-22-zhang-gnome-da-bao-yu-yi-zhi/index.md"
nav_key = "netbsd-pkgsrc/di-22-zhang-gnome-da-bao-yu-yi-zhi/index"
edit_path = "di-22-zhang-gnome-da-bao-yu-yi-zhi/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "21.7.标记有问题的软件包", path = "@/netbsd-pkgsrc/di-21-zhang-rang-ruan-jian-bao-zheng-chang-gong-zuo/21.7.-biao-ji-you-wen-ti-de-ruan-jian-bao.md" }
next = { title = "22.1.元软件包", path = "@/netbsd-pkgsrc/di-22-zhang-gnome-da-bao-yu-yi-zhi/22.1.-yuan-ruan-jian-bao.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 22 章 GNOME 打包与移植\n第 22 章 GNOME 打包与移植 { 第 22 章 gnome 打包与移植} 引用 GNOME 网站： GNOME 项目提供两样东西：面向用户、直观而美观的 GNOME 桌面环境；以及 GNOME 开发平台，这是一个庞大的框架，用于构建能融入桌面其余部分的应用。 pkgsrc 提供了一种无缝方式，可以在 多种不同平台 上自动构建并安装完整的 GNOME 环境。我们可以自信地说，借助内置的 buildlink3、wrapper 与工具框架以及配置文件自动管理，pkgsrc 是 GNOME 最先进的构建与打包系统之一。pkgsrc 在已安装软件组件的彻底干净卸载上投入了大量精力。 鉴于 pkgsrc 是 NetBSD 的官方打包系统，要让 GNOME 在该操作系统上正常工作，就得付出巨大努力。 本章面向 pkgsrc 开发者以及其他有兴趣协助我们 GNOME 移植与打包工作的人。它提供管理现有软件包的说明，以及关于其内部结构的一些重要信息。\n第 22 章 GNOME 打包与移植 {#第-22-章-gnome-打包与移植}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 22 章 GNOME 打包与移植 {#第-22-章-gnome-打包与移植}

引用 [GNOME 网站](https://www.gnome.org/)：

> GNOME 项目提供两样东西：面向用户、直观而美观的 GNOME 桌面环境；以及 GNOME 开发平台，这是一个庞大的框架，用于构建能融入桌面其余部分的应用。

pkgsrc 提供了一种无缝方式，可以在*多种不同平台*上自动构建并安装完整的 GNOME 环境。我们可以自信地说，借助内置的 buildlink3、wrapper 与工具框架以及配置文件自动管理，pkgsrc 是 GNOME 最先进的构建与打包系统之一。pkgsrc 在已安装软件组件的彻底干净卸载上投入了大量精力。

鉴于 pkgsrc 是 [NetBSD](https://www.NetBSD.org/) 的官方打包系统，要让 GNOME 在该操作系统上正常工作，就得付出巨大努力。

本章面向 pkgsrc 开发者以及其他有兴趣协助我们 GNOME 移植与打包工作的人。它提供管理现有软件包的说明，以及关于其内部结构的一些重要信息。
