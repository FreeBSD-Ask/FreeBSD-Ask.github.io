+++
title = "PS2 Devices Support（PS/2 设备支持）"
template = "page.html"
weight = 58
date = 2026-07-22T16:15:14+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/ps2-devices-support.md"
nav_key = "uefi/boot/ps2-devices-support"
edit_path = "boot/ps2-devices-support.md"
updated = "2026-07-22T16:15:14+08:00"
prev = { title = "USB Support（USB 支持）", path = "@/uefi/boot/usb-support.md" }
next = { title = "Network Stack Driver Support（网络协议栈驱动支持）", path = "@/uefi/boot/network-stack-driver-support.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "PS2 Devices Support（PS/2 设备支持）\nPS2 Devices Support（PS/2 设备支持） { ps2 devices support ps 2 设备支持} 本选项用于配置 PS/2 接口设备的支持。PS/2 是一种较早的输入设备接口，主要用于连接鼠标和键盘，现代设备已较少使用。 可用选项如下： Enabled（启用） Disabled（禁用） 具体说明： 若禁用，PS/2 设备将被跳过。较早期的鼠标、键盘使用该协议，该接口大约在 2009 年前后逐渐被淘汰。现代设备通常不再提供 PS/2 接口，因此该选项在多数情况下意义不大。\nPS2 Devices Support（PS/2 设备支持） {#ps2-devices-support-ps-2-设备支持}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# PS2 Devices Support（PS/2 设备支持） {#ps2-devices-support-ps-2-设备支持}

本选项用于配置 PS/2 接口设备的支持。PS/2 是一种较早的输入设备接口，主要用于连接鼠标和键盘，现代设备已较少使用。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

若禁用，PS/2 设备将被跳过。较早期的鼠标、键盘使用该协议，该接口大约在 2009 年前后逐渐被淘汰。现代设备通常不再提供 PS/2 接口，因此该选项在多数情况下意义不大。
