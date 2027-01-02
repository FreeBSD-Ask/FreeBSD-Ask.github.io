+++
title = "密码说明（Password Description）"
template = "page.html"
weight = 45
date = 2026-07-22T17:03:17+08:00
updated = 2026-07-22T17:03:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/security/password-description.md"
nav_key = "uefi/security/password-description.md"
edit_path = "security/password-description.md"
updated = "2026-07-22T17:03:17+08:00"
prev = { title = "Security 安全", path = "@/uefi/security/security-an-quan.md" }
next = { title = "Administrator Password（管理员密码）", path = "@/uefi/security/administrator-password.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# 密码说明（Password Description） {#密码说明-password-description}

若仅设置了管理员密码，则仅限制进入固件设置程序（BIOS 或 UEFI）。必须输入管理员密码才能读取和修改 BIOS 设置。

若仅设置了用户密码，则此为开机密码，需在开机进入 Windows 或进入 BIOS 时输入此密码。在 BIOS 设置中，使用者将拥有管理员权限。

如果同时设置了管理员密码和用户密码，进入 BIOS 设置时，必须输入管理员密码才能读取和变更 BIOS 设置。若输入的是用户密码，仅能浏览而不能修改 BIOS 设置。

只有当设备处于未设置 BIOS 密码的状态时，才可以设置新的 BIOS 密码。

密码长度要求如下：

最短长度：2

最长长度：20

如果确认不再使用密码，请在 New Password（新密码）字段中保留空白（直接回车即可）。清除密码时，系统将提示是否确认清除密码，请点击 OK。
