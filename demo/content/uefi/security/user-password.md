+++
title = "User Password（用户密码）"
template = "page.html"
weight = 47
date = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/security/user-password.md"
nav_key = "uefi/security/user-password"
edit_path = "security/user-password.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Administrator Password（管理员密码）", path = "@/uefi/security/administrator-password.md" }
next = { title = "HDD Security Configuration（硬盘安全配置）", path = "@/uefi/security/hdd-security.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "User Password（用户密码）\nUser Password（用户密码） { user password 用户密码} 本选项用于设置 BIOS 的用户密码。该密码可用于控制开机访问权限。用户密码与管理员密码独立存储，提供不同级别的访问控制。设置用户密码后，系统启动时需要输入密码才能继续引导过程。 设置用户密码。\nUser Password（用户密码） {#user-password-用户密码}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# User Password（用户密码） {#user-password-用户密码}

本选项用于设置 BIOS 的用户密码。该密码可用于控制开机访问权限。用户密码与管理员密码独立存储，提供不同级别的访问控制。设置用户密码后，系统启动时需要输入密码才能继续引导过程。

设置用户密码。
