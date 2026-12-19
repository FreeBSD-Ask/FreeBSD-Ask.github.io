+++
title = "Quiet Boot（静默启动）"
template = "page.html"
weight = 53
date = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/quiet-boot.md"
nav_key = "uefi/boot/quiet-boot"
edit_path = "boot/quiet-boot.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Bootup NumLock State（启动时 NumLock 状态）", path = "@/uefi/boot/bootup-numlock-state.md" }
next = { title = "Fast Boot（快速启动）", path = "@/uefi/boot/fast-boot.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Quiet Boot（静默启动）\nQuiet Boot（静默启动） { quiet boot 静默启动} 本选项用于控制启动过程中是否显示详细的自检信息。通过该设置，用户可以选择启动时显示制造商 Logo 还是详细的硬件自检信息。 可用选项如下： Enabled（启用） Disabled（禁用） 具体说明： 用于设置是否启用静默启动模式。 设置为 Enabled 时，开机将显示制造商提供的 Logo；设置为 Disabled 时，开机画面为文本模式的 POST（加电自检，Power On Self Test）界面。\nQuiet Boot（静默启动） {#quiet-boot-静默启动}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Quiet Boot（静默启动） {#quiet-boot-静默启动}

本选项用于控制启动过程中是否显示详细的自检信息。通过该设置，用户可以选择启动时显示制造商 Logo 还是详细的硬件自检信息。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

用于设置是否启用静默启动模式。

设置为 Enabled 时，开机将显示制造商提供的 Logo；设置为 Disabled 时，开机画面为文本模式的 POST（加电自检，Power-On Self-Test）界面。
