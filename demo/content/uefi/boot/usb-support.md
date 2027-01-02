+++
title = "USB Support（USB 支持）"
template = "page.html"
weight = 57
date = 2026-07-22T15:50:18+08:00
updated = 2026-07-22T15:50:18+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/usb-support.md"
nav_key = "uefi/boot/usb-support.md"
edit_path = "boot/usb-support.md"
updated = "2026-07-22T15:50:18+08:00"
prev = { title = "NVMe Support（NVMe 支持）", path = "@/uefi/boot/nvme-support.md" }
next = { title = "PS2 Devices Support（PS/2 设备支持）", path = "@/uefi/boot/ps2-devices-support.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# USB Support（USB 支持） {#usb-support-usb-支持}

本选项用于配置 USB 设备在启动过程中的初始化程度。用户可以根据实际使用需求，选择 USB 设备的初始化级别，以平衡启动速度和设备可用性。

可用选项如下：

Disabled（禁用）

Full Initial（完全初始化）

Partial Initial（部分初始化）

具体说明：

如果禁用，所有 USB 设备（包括键盘、鼠标等）在操作系统启动前均不可用。

> **警告**
>
> 在部分机器上，该选项一旦关闭可能无法再次启用，具体请参考 BIOS 右上角的提示信息。由于现代设备通常不再提供 PS/2 接口，可能会导致系统无法正常操作。

如果选择部分初始化，则 USB 大容量存储设备（如 U 盘）以及部分 USB 端口或设备在操作系统启动前不可用。

如果选择完全初始化，所有 USB 设备在操作系统和启动自检（POST）过程中均可用。
