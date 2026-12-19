+++
title = "SATA Support（SATA 支持）"
template = "page.html"
weight = 55
date = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/sata-support.md"
nav_key = "uefi/boot/sata-support"
edit_path = "boot/sata-support.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Fast Boot（快速启动）", path = "@/uefi/boot/fast-boot.md" }
next = { title = "NVMe Support（NVMe 支持）", path = "@/uefi/boot/nvme-support.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "SATA Support（SATA 支持）\nSATA Support（SATA 支持） { sata support sata 支持} 本选项用于配置 SATA（串行高级技术附件，Serial Advanced Technology Attachment）设备的检测范围。用户可以根据实际需求，选择在启动时检测全部 SATA 设备还是仅检测上一次启动使用的设备。 可用选项如下： Last Boot SATA Devices Only（仅最后启动的 SATA 设备） All SATA Devices（全部 SATA 设备） 具体说明： 如果选择“仅最后启动的 SATA 设备”，则在 POST 过程中仅检测并显示上一次启动时使用的 SATA 设备。 如果选择“全部 SATA 设备”，则所有 SATA 设备都会在 POST 过程中被检测到，并在操作系统中可用。\nSATA Support（SATA 支持） {#sata-support-sata-支持}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# SATA Support（SATA 支持） {#sata-support-sata-支持}

本选项用于配置 SATA（串行高级技术附件，Serial Advanced Technology Attachment）设备的检测范围。用户可以根据实际需求，选择在启动时检测全部 SATA 设备还是仅检测上一次启动使用的设备。

可用选项如下：

Last Boot SATA Devices Only（仅最后启动的 SATA 设备）

All SATA Devices（全部 SATA 设备）

具体说明：

如果选择“仅最后启动的 SATA 设备”，则在 POST 过程中仅检测并显示上一次启动时使用的 SATA 设备。

如果选择“全部 SATA 设备”，则所有 SATA 设备都会在 POST 过程中被检测到，并在操作系统中可用。
