+++
title = "User Password（用户密码）"
template = "page.html"
weight = 47
date = 2026-07-22T12:50:37+08:00
updated = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/security/user-password.md"
nav_key = "uefi/security/user-password.md"
edit_path = "security/user-password.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "Administrator Password（管理员密码）", path = "@/uefi/security/administrator-password.md" }
next = { title = "HDD Security Configuration（硬盘安全配置）", path = "@/uefi/security/hdd-security.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# User Password（用户密码） {#user-password-用户密码}

本选项用于设置 BIOS 的用户密码。该密码可用于控制开机访问权限。用户密码与管理员密码独立存储，提供不同级别的访问控制。设置用户密码后，系统启动时需要输入密码才能继续引导过程。

设置用户密码。
