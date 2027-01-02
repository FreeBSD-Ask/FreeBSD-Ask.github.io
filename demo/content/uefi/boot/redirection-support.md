+++
title = "Redirection Support（重定向支持）"
template = "page.html"
weight = 60
date = 2026-07-22T12:50:37+08:00
updated = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/redirection-support.md"
nav_key = "uefi/boot/redirection-support.md"
edit_path = "boot/redirection-support.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Network Stack Driver Support（网络协议栈驱动支持）", path = "@/uefi/boot/network-stack-driver-support.md" }
next = { title = "Boot Option #1（启动选项 1）", path = "@/uefi/boot/boot-option-1.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# Redirection Support（重定向支持） {#redirection-support-重定向支持}

本选项用于启用或禁用控制台重定向功能。控制台重定向常用于远程管理场景，用户可根据实际需求选择是否启用。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

若禁用，重定向功能将被跳过。
