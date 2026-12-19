+++
title = "AMI Graphic Output Protocol Policy（AMI 显卡输出协议行为）"
template = "page.html"
weight = 28
date = 2026-07-22T13:09:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/ami-graphic-output.md"
nav_key = "uefi/advanced/ami-graphic-output"
edit_path = "advanced/ami-graphic-output.md"
updated = "2026-07-22T13:09:13+08:00"
prev = { title = "Acoustic Management Configuration（声学管理配置）", path = "@/uefi/advanced/acoustic-management.md" }
next = { title = "USB Configuration（USB 配置）", path = "@/uefi/advanced/usb-configuration.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "AMI Graphic Output Protocol Policy（AMI 显卡输出协议行为）\nAMI Graphic Output Protocol Policy（AMI 显卡输出协议行为） { ami graphic output protocol policy ami 显卡输出协议行为} AMI 是该 BIOS 的开发商安迈。Graphic Output Protocol 即 GOP。 黑苹果可能会用到此设置。用于控制 BIOS 的输出画面。 Output Select（输出选择） { output select 输出选择} BIOS 输出显卡。 会列出所有接入的显卡。 Brightness Settings（亮度设置） { brightness settings 亮度设置} 选项： 20/40/60/80/100/120/140/160/180/200/220/240/255 说明： BIOS 输出亮度。 BIST Enable（启用） { bist enable 启用} 选项： Disable（禁用） Enable（启用） 说明： 启动或停止集显上的 BIST（内建自检）。\nAMI Graphic Output Protocol Policy（AMI 显卡输出协议行为） {#ami-graphic-output-protocol-policy-ami-显卡输出协议行为}\nOutput Select（输出选择） {#output-select-输出选择}\nBrightness Settings（亮度设置） {#brightness-settings-亮度设置}\nBIST Enable（启用） {#bist-enable-启用}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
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
