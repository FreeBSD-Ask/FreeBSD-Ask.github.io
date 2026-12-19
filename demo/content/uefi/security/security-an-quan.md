+++
title = "Security 安全"
template = "page.html"
weight = 44
date = 2026-07-22T16:22:59+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/security/security-an-quan.md"
nav_key = "uefi/security/security-an-quan"
edit_path = "security/security-an-quan.md"
updated = "2026-07-22T16:22:59+08:00"
prev = { title = "PCH-IO Configuration（平台控制总线配置）", path = "@/uefi/chipset/pch-io-configuration.md" }
next = { title = "密码说明（Password Description）", path = "@/uefi/security/password-description.md" }
font_preload = [5, 6, 9, 13, 15, 27, 28, 29, 30, 257]
critical_text = "Security 安全\nSecurity 安全 { security 安全} 本节介绍 BIOS 中与系统安全相关的设置选项，包括管理员密码、用户密码、安全启动、TPM（可信平台模块）等重要安全功能。 参见：华硕. 如何设置或解决忘记 BIOS 密码/UEFI 密码/开机密码[EB/OL]. [2026 03 26]. 。提供 BIOS/UEFI 密码设置与重置的详细指导。 参见：UEFI Forum. UEFI Specification[EB/OL]. [2026 04 17]. 。UEFI 规范是安全启动、密钥管理和平台安全机制的权威技术标准。 BIOS（基本输入输出系统，Basic Input/Output System）密码是一种固件层面的安全功能，用于阻止计算机在预启动阶段遭到未经授权的访问。BIOS 密码也常被称为系统设置密码、UEFI 密码、开机密码或安全密码。 当设备启动时，系统会提示用户输入 BIOS 密码，只有在输入正确密码后，才能访问和修改 BIOS 设置，并进入操作系统。这提供了一层额外的物理安全屏障，防止未经授权的人员更改硬件配置或篡改启动流程。\nSecurity 安全 {#security-安全}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Security 安全 {#security-安全}

本节介绍 BIOS 中与系统安全相关的设置选项，包括管理员密码、用户密码、安全启动、TPM（可信平台模块）等重要安全功能。

参见：华硕. 如何设置或解决忘记 BIOS 密码/UEFI 密码/开机密码[EB/OL]. [2026-03-26]. <https://www.asus.com.cn/support/faq/1046347/>。提供 BIOS/UEFI 密码设置与重置的详细指导。

参见：UEFI Forum. UEFI Specification[EB/OL]. [2026-04-17]. <https://uefi.org/specifications>。UEFI 规范是安全启动、密钥管理和平台安全机制的权威技术标准。

BIOS（基本输入输出系统，Basic Input/Output System）密码是一种固件层面的安全功能，用于阻止计算机在预启动阶段遭到未经授权的访问。BIOS 密码也常被称为系统设置密码、UEFI 密码、开机密码或安全密码。

当设备启动时，系统会提示用户输入 BIOS 密码，只有在输入正确密码后，才能访问和修改 BIOS 设置，并进入操作系统。这提供了一层额外的物理安全屏障，防止未经授权的人员更改硬件配置或篡改启动流程。

![Security 安全菜单](../../assets/image-20250726125813-w1cg2tq.png)
