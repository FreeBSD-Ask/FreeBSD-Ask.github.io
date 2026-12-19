+++
title = "Acoustic Management Configuration（声学管理配置）"
template = "page.html"
weight = 27
date = 2026-07-22T13:09:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/acoustic-management.md"
nav_key = "uefi/advanced/acoustic-management"
edit_path = "advanced/acoustic-management.md"
updated = "2026-07-22T13:09:13+08:00"
prev = { title = "Serial Port Console Redirection（串口控制台重定向）", path = "@/uefi/advanced/serial-port-console-redirection.md" }
next = { title = "AMI Graphic Output Protocol Policy（AMI 显卡输出协议行为）", path = "@/uefi/advanced/ami-graphic-output.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Acoustic Management Configuration（声学管理配置）\nAcoustic Management Configuration（声学管理配置） { acoustic management configuration 声学管理配置} 用于控制机械硬盘（HDD）噪声的设置。 需要安装机械硬盘才能进行相关设置，否则会提示 HDD not found（找不到机械硬盘）。 Automatic Acoustic Management（自动声学管理） { automatic acoustic management 自动声学管理} 选项： Disable（禁用） Enable（启用） 说明： 大多数现代硬盘驱动器都能够降低磁头移动速度以减少其噪声输出。可设定的值取决于磁盘，某些磁盘可能不支持此功能。\nAcoustic Management Configuration（声学管理配置） {#acoustic-management-configuration-声学管理配置}\nAutomatic Acoustic Management（自动声学管理） {#automatic-acoustic-management-自动声学管理}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Acoustic Management Configuration（声学管理配置） {#acoustic-management-configuration-声学管理配置}

用于控制机械硬盘（HDD）噪声的设置。

需要安装机械硬盘才能进行相关设置，否则会提示 HDD not found（找不到机械硬盘）。

## Automatic Acoustic Management（自动声学管理） {#automatic-acoustic-management-自动声学管理}

选项：

Disable（禁用）

Enable（启用）

说明：

大多数现代硬盘驱动器都能够降低磁头移动速度以减少其噪声输出。可设定的值取决于磁盘，某些磁盘可能不支持此功能。
