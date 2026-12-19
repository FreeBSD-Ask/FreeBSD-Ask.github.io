+++
title = "Main 主菜单"
template = "page.html"
weight = 11
date = 2026-07-22T15:54:25+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/main/main-zhu-cai-dan.md"
nav_key = "uefi/main/main-zhu-cai-dan"
edit_path = "main/main-zhu-cai-dan.md"
updated = "2026-07-22T15:54:25+08:00"
prev = { title = "参考文献", path = "@/uefi/uefi-bios/references.md" }
next = { title = "顶部标题", path = "@/uefi/main/top-header.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Main 主菜单\nMain 主菜单 { main 主菜单} BIOS 主菜单是 UEFI/BIOS 配置界面的入口和核心组织结构，提供系统硬件信息概览和基础配置的访问路径。 在 UEFI/BIOS 配置过程中，BIOS 主菜单是用户与固件交互的第一界面，负责展示系统核心状态并允许用户修改基础硬件参数。 BIOS 主菜单的具体布局因主板厂商和平台而异。Intel NUC 系列产品的 AMI Aptio V BIOS 主菜单包含 Main/Advanced/Cooling/Security/Boot/Power 等条目。尽管布局不同，各平台的核心配置选项基本一致，本注解以标准 AMI BIOS 布局（Main/Advanced/Chipset/Security/Boot/Save & Exit）为框架进行说明。\nMain 主菜单 {#main-主菜单}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Main 主菜单 {#main-主菜单}

BIOS 主菜单是 UEFI/BIOS 配置界面的入口和核心组织结构，提供系统硬件信息概览和基础配置的访问路径。

在 UEFI/BIOS 配置过程中，BIOS 主菜单是用户与固件交互的第一界面，负责展示系统核心状态并允许用户修改基础硬件参数。

![BIOS 主菜单](../../assets/R7HQ2ZAJNW76VA29V7AM-20250719125219-xv8j22t.png)

BIOS 主菜单的具体布局因主板厂商和平台而异。Intel NUC 系列产品的 AMI Aptio V BIOS 主菜单包含 Main/Advanced/Cooling/Security/Boot/Power 等条目。尽管布局不同，各平台的核心配置选项基本一致，本注解以标准 AMI BIOS 布局（Main/Advanced/Chipset/Security/Boot/Save & Exit）为框架进行说明。
