+++
title = "Boot Option #1（启动选项 1）"
template = "page.html"
weight = 61
date = 2026-07-22T15:50:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/boot-option-1.md"
nav_key = "uefi/boot/boot-option-1"
edit_path = "boot/boot-option-1.md"
updated = "2026-07-22T15:50:15+08:00"
prev = { title = "Redirection Support（重定向支持）", path = "@/uefi/boot/redirection-support.md" }
next = { title = "Boot Option #2（启动选项 2）", path = "@/uefi/boot/boot-option-2.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "Boot Option #1（启动选项 1）\nBoot Option 1（启动选项 1） { boot option 1 启动选项 1} 本选项用于设置系统启动时的第一启动设备。用户可以根据自身需求，优先选择从指定设备启动系统。 可用选项如下： Hard Disk0（硬盘 0） Hard Disk1（硬盘 1） eMMC（嵌入式多媒体卡） CD/DVD（光学介质/光盘） SD（存储卡） USB Device（USB 设备，如 U 盘） Network（网络启动） Other Device（其他设备） Disabled（禁用） 具体说明： 用于设置系统的启动顺序。\nBoot Option #1（启动选项 1） {#boot-option-1-启动选项-1}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Boot Option #1（启动选项 1） {#boot-option-1-启动选项-1}

本选项用于设置系统启动时的第一启动设备。用户可以根据自身需求，优先选择从指定设备启动系统。

可用选项如下：

Hard Disk0（硬盘 0）

Hard Disk1（硬盘 1）

eMMC（嵌入式多媒体卡）

CD/DVD（光学介质/光盘）

SD（存储卡）

USB Device（USB 设备，如 U 盘）

Network（网络启动）

Other Device（其他设备）

Disabled（禁用）

具体说明：

用于设置系统的启动顺序。
