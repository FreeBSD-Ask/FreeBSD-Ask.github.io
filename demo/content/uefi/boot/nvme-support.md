+++
title = "NVMe Support（NVMe 支持）"
template = "page.html"
weight = 56
date = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/nvme-support.md"
nav_key = "uefi/boot/nvme-support"
edit_path = "boot/nvme-support.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "SATA Support（SATA 支持）", path = "@/uefi/boot/sata-support.md" }
next = { title = "USB Support（USB 支持）", path = "@/uefi/boot/usb-support.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "NVMe Support（NVMe 支持）\nNVMe Support（NVMe 支持） { nvme support nvme 支持} 本选项用于启用或禁用 NVMe（非易失性内存主机控制器接口规范，Non Volatile Memory Express）设备的支持。NVMe 是一种高速存储协议，常用于现代 M.2 固态硬盘，用户可根据硬件配置选择是否启用。 可用选项如下： Enabled（启用） Disabled（禁用） 具体说明： 若禁用，NVMe 设备将被跳过。M.2 固态硬盘通常使用该协议。\nNVMe Support（NVMe 支持） {#nvme-support-nvme-支持}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# NVMe Support（NVMe 支持） {#nvme-support-nvme-支持}

本选项用于启用或禁用 NVMe（非易失性内存主机控制器接口规范，Non-Volatile Memory Express）设备的支持。NVMe 是一种高速存储协议，常用于现代 M.2 固态硬盘，用户可根据硬件配置选择是否启用。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

若禁用，NVMe 设备将被跳过。M.2 固态硬盘通常使用该协议。
