+++
title = "AMI Graphic Output Protocol Policy（AMI 显卡输出协议行为）"
template = "page.html"
weight = 28
date = 2026-07-22T13:09:13+08:00
updated = 2026-07-22T13:09:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/ami-graphic-output.md"
nav_key = "uefi/advanced/ami-graphic-output.md"
edit_path = "advanced/ami-graphic-output.md"
updated = "2026-07-22T13:09:13+08:00"
prev = { title = "Acoustic Management Configuration（声学管理配置）", path = "@/uefi/advanced/acoustic-management.md" }
next = { title = "USB Configuration（USB 配置）", path = "@/uefi/advanced/usb-configuration.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# AMI Graphic Output Protocol Policy（AMI 显卡输出协议行为） {#ami-graphic-output-protocol-policy-ami-显卡输出协议行为}

AMI 是该 BIOS 的开发商安迈。Graphic Output Protocol 即 GOP。

黑苹果可能会用到此设置。用于控制 BIOS 的输出画面。

## Output Select（输出选择） {#output-select-输出选择}

BIOS 输出显卡。

会列出所有接入的显卡。

## Brightness Settings（亮度设置） {#brightness-settings-亮度设置}

选项：

20/40/60/80/100/120/140/160/180/200/220/240/255

说明：

BIOS 输出亮度。

## BIST Enable（启用） {#bist-enable-启用}

选项：

Disable（禁用）

Enable（启用）

说明：

启动或停止集显上的 BIST（内建自检）。
