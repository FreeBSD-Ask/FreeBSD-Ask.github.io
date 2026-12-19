+++
title = "第一部分 安装与配置"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/install-and-configure/README.md"
nav_key = "openbsd/install-and-configure/README"
edit_path = "install-and-configure/README.md"
updated = "2026-07-03T12:12:14Z"
prev = { title = "目录", path = "@/openbsd/mu-lu.md" }
next = { title = "引言", path = "@/openbsd/install-and-configure/introduction.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第一部分 安装与配置\n第一部分 安装与配置 { 第一部分 安装与配置} OpenBSD 手册第一部分介绍开始有效使用 OpenBSD 所需的基本概念与流程。本章面向初学者，也面向希望系统了解 OpenBSD 核心功能的资深用户。 本部分包含： Introduction OpenBSD 项目的历史、目标与开发模式简介。 Installing OpenBSD 准备安装介质、执行交互式与无人值守安装、了解磁盘设置的步骤。 OpenBSD Basics 初始系统使用指南，包括登录流程、文件系统导航、用户管理以及 OpenBSD 安全模型概述。 System Configuration 、 、 等关键系统配置工具概述，以及 /etc 下重要配置文件的说明。 Networking 配置网络接口、启用有线与无线连接、设置 IPv6 的分步指南。 Managing Software: Packages and Ports 如何用 安装与管理软件包，以及 OpenBSD ports 树简介。 The X Window System 用 或 配置图形环境，涵盖桌面环境、字体处理与显示驱动。\n第一部分 安装与配置 {#第一部分-安装与配置}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# 第一部分 安装与配置 {#第一部分-安装与配置}

OpenBSD 手册第一部分介绍开始有效使用 OpenBSD 所需的基本概念与流程。本章面向初学者，也面向希望系统了解 OpenBSD 核心功能的资深用户。

本部分包含：

- [Introduction](@/openbsd/install-and-configure/introduction.md)
  OpenBSD 项目的历史、目标与开发模式简介。
- [Installing OpenBSD](@/openbsd/install-and-configure/installation.md)
  准备安装介质、执行交互式与无人值守安装、了解磁盘设置的步骤。
- [OpenBSD Basics](@/openbsd/install-and-configure/basics.md)
  初始系统使用指南，包括登录流程、文件系统导航、用户管理以及 OpenBSD 安全模型概述。
- [System Configuration](@/openbsd/install-and-configure/system-configuration.md)
  `sysctl`、`rcctl`、`wsconsctl` 等关键系统配置工具概述，以及 **/etc** 下重要配置文件的说明。
- [Networking](@/openbsd/install-and-configure/networking.md)
  配置网络接口、启用有线与无线连接、设置 IPv6 的分步指南。
- [Managing Software: Packages and Ports](@/openbsd/install-and-configure/ports.md)
  如何用 `pkg_add` 安装与管理软件包，以及 OpenBSD ports 树简介。
- [The X Window System](@/openbsd/install-and-configure/x11.md)
  用 `xenodm` 或 `startx` 配置图形环境，涵盖桌面环境、字体处理与显示驱动。
