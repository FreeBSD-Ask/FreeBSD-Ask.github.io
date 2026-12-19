+++
title = "UEFI EMMC Drive BBS Priorities（UEFI EMMC 驱动 BBS 优先级）"
template = "page.html"
weight = 70
date = 2026-07-22T12:52:10+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/uefi-emmc-drive-bbs-priorities.md"
nav_key = "uefi/boot/uefi-emmc-drive-bbs-priorities"
edit_path = "boot/uefi-emmc-drive-bbs-priorities.md"
updated = "2026-07-22T12:52:10+08:00"
prev = { title = "Boot Option #9（启动选项 9）", path = "@/uefi/boot/boot-option-9.md" }
next = { title = "UEFI SD Drive BBS Priorities（UEFI SD 驱动 BBS 优先级）", path = "@/uefi/boot/uefi-sd-drive-bbs-priorities.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "UEFI EMMC Drive BBS Priorities（UEFI EMMC 驱动 BBS 优先级）\nUEFI EMMC Drive BBS Priorities（UEFI EMMC 驱动 BBS 优先级） { uefi emmc drive bbs priorities uefi emmc 驱动 bbs 优先级} 本选项用于配置 eMMC（嵌入式多媒体卡，Embedded MultiMediaCard）设备的启动优先级。通过该设置，用户可以灵活调整多个 eMMC 设备的启动顺序，满足不同场景下的使用需求。 用于指定来自可用 UEFI eMMC 设备的启动优先顺序。\nUEFI EMMC Drive BBS Priorities（UEFI EMMC 驱动 BBS 优先级） {#uefi-emmc-drive-bbs-priorities-uefi-emmc-驱动-bbs-优先级}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# UEFI EMMC Drive BBS Priorities（UEFI EMMC 驱动 BBS 优先级） {#uefi-emmc-drive-bbs-priorities-uefi-emmc-驱动-bbs-优先级}

本选项用于配置 eMMC（嵌入式多媒体卡，Embedded MultiMediaCard）设备的启动优先级。通过该设置，用户可以灵活调整多个 eMMC 设备的启动顺序，满足不同场景下的使用需求。

用于指定来自可用 UEFI eMMC 设备的启动优先顺序。
