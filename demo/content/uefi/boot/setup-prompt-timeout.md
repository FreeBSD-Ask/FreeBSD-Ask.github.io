+++
title = "Setup Prompt Timeout（设置 Setup 提示超时时间）"
template = "page.html"
weight = 51
date = 2026-07-22T16:39:37+08:00
updated = 2026-07-22T16:39:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/setup-prompt-timeout.md"
nav_key = "uefi/boot/setup-prompt-timeout.md"
edit_path = "boot/setup-prompt-timeout.md"
updated = "2026-07-22T16:39:37+08:00"
prev = { title = "Boot 启动", path = "@/uefi/boot/boot-qi-dong.md" }
next = { title = "Bootup NumLock State（启动时 NumLock 状态）", path = "@/uefi/boot/bootup-numlock-state.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# Setup Prompt Timeout（设置 Setup 提示超时时间） {#setup-prompt-timeout-设置-setup-提示超时时间}

本选项用于配置进入 BIOS 设置界面的等待时间。用户可根据实际需求调整该时间值，以便在开机时有足够时间按下相应按键进入 BIOS 设置界面。

可设置的值范围如下：

0-65535 秒

具体说明：

Setup 提示超时设置，用于设置等待 Setup 激活键的时间，最大值为 65535 秒，表示无限等待。
