+++
title = "Network Stack Driver Support（网络协议栈驱动支持）"
template = "page.html"
weight = 59
date = 2026-07-22T12:50:37+08:00
updated = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/network-stack-driver-support.md"
nav_key = "uefi/boot/network-stack-driver-support.md"
edit_path = "boot/network-stack-driver-support.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "PS2 Devices Support（PS/2 设备支持）", path = "@/uefi/boot/ps2-devices-support.md" }
next = { title = "Redirection Support（重定向支持）", path = "@/uefi/boot/redirection-support.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 32, 257]
+++
# Network Stack Driver Support（网络协议栈驱动支持） {#network-stack-driver-support-网络协议栈驱动支持}

本选项用于启用网络启动所需的协议栈驱动。该功能主要用于 PXE 网络启动场景，用户可根据实际需求选择是否启用。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

该功能为 PXE（预启动执行环境，Preboot Execution Environment）启动所必需。若禁用，网络协议栈驱动将被跳过。
