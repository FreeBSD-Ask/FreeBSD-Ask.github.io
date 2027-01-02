+++
title = "Acoustic Management Configuration（声学管理配置）"
template = "page.html"
weight = 27
date = 2026-07-22T13:09:13+08:00
updated = 2026-07-22T13:09:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/acoustic-management.md"
nav_key = "uefi/advanced/acoustic-management.md"
edit_path = "advanced/acoustic-management.md"
updated = "2026-07-22T13:09:13+08:00"
prev = { title = "Serial Port Console Redirection（串口控制台重定向）", path = "@/uefi/advanced/serial-port-console-redirection.md" }
next = { title = "AMI Graphic Output Protocol Policy（AMI 显卡输出协议行为）", path = "@/uefi/advanced/ami-graphic-output.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# Acoustic Management Configuration（声学管理配置） {#acoustic-management-configuration-声学管理配置}

用于控制机械硬盘（HDD）噪声的设置。

需要安装机械硬盘才能进行相关设置，否则会提示 HDD not found（找不到机械硬盘）。

## Automatic Acoustic Management（自动声学管理） {#automatic-acoustic-management-自动声学管理}

选项：

Disable（禁用）

Enable（启用）

说明：

大多数现代硬盘驱动器都能够降低磁头移动速度以减少其噪声输出。可设定的值取决于磁盘，某些磁盘可能不支持此功能。
