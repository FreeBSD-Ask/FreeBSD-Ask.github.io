+++
title = "UEFI EMMC Drive BBS Priorities（UEFI EMMC 驱动 BBS 优先级）"
template = "page.html"
weight = 70
date = 2026-07-22T12:52:10+08:00
updated = 2026-07-22T12:52:10+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/uefi-emmc-drive-bbs-priorities.md"
nav_key = "uefi/boot/uefi-emmc-drive-bbs-priorities.md"
edit_path = "boot/uefi-emmc-drive-bbs-priorities.md"
updated = "2026-07-22T12:52:10+08:00"
prev = { title = "Boot Option #9（启动选项 9）", path = "@/uefi/boot/boot-option-9.md" }
next = { title = "UEFI SD Drive BBS Priorities（UEFI SD 驱动 BBS 优先级）", path = "@/uefi/boot/uefi-sd-drive-bbs-priorities.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 257]
+++
# UEFI EMMC Drive BBS Priorities（UEFI EMMC 驱动 BBS 优先级） {#uefi-emmc-drive-bbs-priorities-uefi-emmc-驱动-bbs-优先级}

本选项用于配置 eMMC（嵌入式多媒体卡，Embedded MultiMediaCard）设备的启动优先级。通过该设置，用户可以灵活调整多个 eMMC 设备的启动顺序，满足不同场景下的使用需求。

用于指定来自可用 UEFI eMMC 设备的启动优先顺序。
