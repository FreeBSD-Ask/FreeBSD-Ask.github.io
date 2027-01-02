+++
title = "PS2 Devices Support（PS/2 设备支持）"
template = "page.html"
weight = 58
date = 2026-07-22T16:15:14+08:00
updated = 2026-07-22T16:15:14+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/ps2-devices-support.md"
nav_key = "uefi/boot/ps2-devices-support.md"
edit_path = "boot/ps2-devices-support.md"
updated = "2026-07-22T16:15:14+08:00"
prev = { title = "USB Support（USB 支持）", path = "@/uefi/boot/usb-support.md" }
next = { title = "Network Stack Driver Support（网络协议栈驱动支持）", path = "@/uefi/boot/network-stack-driver-support.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
+++
# PS2 Devices Support（PS/2 设备支持） {#ps2-devices-support-ps-2-设备支持}

本选项用于配置 PS/2 接口设备的支持。PS/2 是一种较早的输入设备接口，主要用于连接鼠标和键盘，现代设备已较少使用。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

若禁用，PS/2 设备将被跳过。较早期的鼠标、键盘使用该协议，该接口大约在 2009 年前后逐渐被淘汰。现代设备通常不再提供 PS/2 接口，因此该选项在多数情况下意义不大。
