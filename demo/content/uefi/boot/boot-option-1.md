+++
title = "Boot Option #1（启动选项 1）"
template = "page.html"
weight = 61
date = 2026-07-22T15:50:15+08:00
updated = 2026-07-22T15:50:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/boot-option-1.md"
nav_key = "uefi/boot/boot-option-1.md"
edit_path = "boot/boot-option-1.md"
updated = "2026-07-22T15:50:15+08:00"
prev = { title = "Redirection Support（重定向支持）", path = "@/uefi/boot/redirection-support.md" }
next = { title = "Boot Option #2（启动选项 2）", path = "@/uefi/boot/boot-option-2.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 257]
+++
# Boot Option #1（启动选项 1） {#boot-option-1-启动选项-1}

本选项用于设置系统启动时的第一启动设备。用户可以根据自身需求，优先选择从指定设备启动系统。

可用选项如下：

Hard Disk0（硬盘 0）

Hard Disk1（硬盘 1）

eMMC（嵌入式多媒体卡）

CD/DVD（光学介质/光盘）

SD（存储卡）

USB Device（USB 设备，如 U 盘）

Network（网络启动）

Other Device（其他设备）

Disabled（禁用）

具体说明：

用于设置系统的启动顺序。
