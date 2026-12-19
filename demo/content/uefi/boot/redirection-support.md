+++
title = "Redirection Support（重定向支持）"
template = "page.html"
weight = 60
date = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/redirection-support.md"
nav_key = "uefi/boot/redirection-support"
edit_path = "boot/redirection-support.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Network Stack Driver Support（网络协议栈驱动支持）", path = "@/uefi/boot/network-stack-driver-support.md" }
next = { title = "Boot Option #1（启动选项 1）", path = "@/uefi/boot/boot-option-1.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Redirection Support（重定向支持）\nRedirection Support（重定向支持） { redirection support 重定向支持} 本选项用于启用或禁用控制台重定向功能。控制台重定向常用于远程管理场景，用户可根据实际需求选择是否启用。 可用选项如下： Enabled（启用） Disabled（禁用） 具体说明： 若禁用，重定向功能将被跳过。\nRedirection Support（重定向支持） {#redirection-support-重定向支持}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Redirection Support（重定向支持） {#redirection-support-重定向支持}

本选项用于启用或禁用控制台重定向功能。控制台重定向常用于远程管理场景，用户可根据实际需求选择是否启用。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

若禁用，重定向功能将被跳过。
