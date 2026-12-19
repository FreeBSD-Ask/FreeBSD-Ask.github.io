+++
title = "第 11 章 电源管理"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-power/README.md"
nav_key = "netbsd-guide/chap-power/README"
edit_path = "chap-power/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "10.6. Intel HD Audio 设备", path = "@/netbsd-guide/chap-audio/10.6.-intel-hd-audio-devices.md" }
next = { title = "11.1. 基本电源管理命令", path = "@/netbsd-guide/chap-power/11.1.-basic-power-management-commands.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 11 章 电源管理\n第 11 章 电源管理 { 第 11 章 电源管理} 在电源管理方面，NetBSD 支持传感器监控（包括电池状态、CPU 温度等）、CPU 频率调整、设备低功耗模式、硬件关机，以及某些硬件上的睡眠（挂起到 RAM）。 NetBSD 的电源管理主要通过 acpi(4)（高级配置与电源接口）实现，不过许多其他非 ACPI 硬件也支持传感器。\n第 11 章 电源管理 {#第-11-章-电源管理}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 11 章 电源管理 {#第-11-章-电源管理}

在电源管理方面，NetBSD 支持传感器监控（包括电池状态、CPU 温度等）、CPU 频率调整、设备低功耗模式、硬件关机，以及某些硬件上的睡眠（挂起到 RAM）。

NetBSD 的电源管理主要通过 [acpi(4)](https://man.netbsd.org/acpi.4)（高级配置与电源接口）实现，不过许多其他非 ACPI 硬件也支持传感器。
