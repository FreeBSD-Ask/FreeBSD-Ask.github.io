+++
title = "Boot 启动"
template = "page.html"
weight = 50
date = 2026-07-22T12:52:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/boot-qi-dong.md"
nav_key = "uefi/boot/boot-qi-dong"
edit_path = "boot/boot-qi-dong.md"
updated = "2026-07-22T12:52:17+08:00"
prev = { title = "Secure Boot（安全启动）", path = "@/uefi/security/secure-boot.md" }
next = { title = "Setup Prompt Timeout（设置 Setup 提示超时时间）", path = "@/uefi/boot/setup-prompt-timeout.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Boot 启动\nBoot 启动 { boot 启动} 本节介绍 BIOS（基本输入输出系统，Basic Input/Output System）中与启动相关的设置选项，包括启动超时、启动设备顺序、USB（通用串行总线，Universal Serial Bus）支持等重要配置。\nBoot 启动 {#boot-启动}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Boot 启动 {#boot-启动}

本节介绍 BIOS（基本输入输出系统，Basic Input/Output System）中与启动相关的设置选项，包括启动超时、启动设备顺序、USB（通用串行总线，Universal Serial Bus）支持等重要配置。

![Boot 启动菜单](../../assets/image-20250726132126-uafgj13.png)
