+++
title = "Quiet Boot（静默启动）"
template = "page.html"
weight = 53
date = 2026-07-22T12:50:37+08:00
updated = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/quiet-boot.md"
nav_key = "uefi/boot/quiet-boot.md"
edit_path = "boot/quiet-boot.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Bootup NumLock State（启动时 NumLock 状态）", path = "@/uefi/boot/bootup-numlock-state.md" }
next = { title = "Fast Boot（快速启动）", path = "@/uefi/boot/fast-boot.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# Quiet Boot（静默启动） {#quiet-boot-静默启动}

本选项用于控制启动过程中是否显示详细的自检信息。通过该设置，用户可以选择启动时显示制造商 Logo 还是详细的硬件自检信息。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

用于设置是否启用静默启动模式。

设置为 Enabled 时，开机将显示制造商提供的 Logo；设置为 Disabled 时，开机画面为文本模式的 POST（加电自检，Power-On Self-Test）界面。
