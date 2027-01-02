+++
title = "SATA Support（SATA 支持）"
template = "page.html"
weight = 55
date = 2026-07-22T12:50:37+08:00
updated = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/sata-support.md"
nav_key = "uefi/boot/sata-support.md"
edit_path = "boot/sata-support.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Fast Boot（快速启动）", path = "@/uefi/boot/fast-boot.md" }
next = { title = "NVMe Support（NVMe 支持）", path = "@/uefi/boot/nvme-support.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# SATA Support（SATA 支持） {#sata-support-sata-支持}

本选项用于配置 SATA（串行高级技术附件，Serial Advanced Technology Attachment）设备的检测范围。用户可以根据实际需求，选择在启动时检测全部 SATA 设备还是仅检测上一次启动使用的设备。

可用选项如下：

Last Boot SATA Devices Only（仅最后启动的 SATA 设备）

All SATA Devices（全部 SATA 设备）

具体说明：

如果选择“仅最后启动的 SATA 设备”，则在 POST 过程中仅检测并显示上一次启动时使用的 SATA 设备。

如果选择“全部 SATA 设备”，则所有 SATA 设备都会在 POST 过程中被检测到，并在操作系统中可用。
