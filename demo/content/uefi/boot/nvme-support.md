+++
title = "NVMe Support（NVMe 支持）"
template = "page.html"
weight = 56
date = 2026-07-22T12:50:37+08:00
updated = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/nvme-support.md"
nav_key = "uefi/boot/nvme-support.md"
edit_path = "boot/nvme-support.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "SATA Support（SATA 支持）", path = "@/uefi/boot/sata-support.md" }
next = { title = "USB Support（USB 支持）", path = "@/uefi/boot/usb-support.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# NVMe Support（NVMe 支持） {#nvme-support-nvme-支持}

本选项用于启用或禁用 NVMe（非易失性内存主机控制器接口规范，Non-Volatile Memory Express）设备的支持。NVMe 是一种高速存储协议，常用于现代 M.2 固态硬盘，用户可根据硬件配置选择是否启用。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

若禁用，NVMe 设备将被跳过。M.2 固态硬盘通常使用该协议。
