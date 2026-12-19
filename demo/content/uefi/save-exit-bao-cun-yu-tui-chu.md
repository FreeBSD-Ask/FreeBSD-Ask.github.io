+++
title = "Save & Exit 保存与退出"
template = "page.html"
weight = 72
date = 2026-07-22T12:50:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/save-exit-bao-cun-yu-tui-chu.md"
nav_key = "uefi/save-exit-bao-cun-yu-tui-chu"
edit_path = "save-exit-bao-cun-yu-tui-chu.md"
updated = "2026-07-22T12:50:37+08:00"
prev = { title = "UEFI SD Drive BBS Priorities（UEFI SD 驱动 BBS 优先级）", path = "@/uefi/boot/uefi-sd-drive-bbs-priorities.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Save & Exit 保存与退出\nSave & Exit 保存与退出 { save exit 保存与退出} 本节介绍 BIOS 中保存与退出相关的设置选项，包括保存更改、放弃更改、恢复默认值等操作。 保存与退出菜单提供了多种操作选项，用户可以根据需要选择保存或放弃更改，并决定是退出设置界面还是重启系统。下图展示了保存与退出菜单的界面示例。 下表列出了保存与退出菜单中的各项功能及其英文和中文对照说明。 英文 中文翻译 Save Changes and Exit 保存更改并退出系统设置 Exit system setup after saving the changes. 保存更改后退出系统设置 Discard Changes and Exit 放弃更改并退出系统设置 Exit system setup without saving any changes. 在未保存任何更改的情况下退出系统设置 Save Changes and Reset 保存更改并重启系统 Reset the system after saving the changes. 保存更改后重启系统 Discard Changes and Reset 放弃更改并重启系统 Reset the system without saving any changes. 在未保存任何更改的情况下重启系统 Save Changes 保存当前所有设置的更改 Discar\nSave & Exit 保存与退出 {#save-exit-保存与退出}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Save & Exit 保存与退出 {#save-exit-保存与退出}

本节介绍 BIOS 中保存与退出相关的设置选项，包括保存更改、放弃更改、恢复默认值等操作。

保存与退出菜单提供了多种操作选项，用户可以根据需要选择保存或放弃更改，并决定是退出设置界面还是重启系统。下图展示了保存与退出菜单的界面示例。

![Save & Exit 保存与退出菜单](../assets/image-20250726132151-iqo9ym1.png)

下表列出了保存与退出菜单中的各项功能及其英文和中文对照说明。

| 英文 | 中文翻译 |
| ---- | -------- |
| Save Changes and Exit | 保存更改并退出系统设置 |
| Exit system setup after saving the changes. | 保存更改后退出系统设置 |
| Discard Changes and Exit | 放弃更改并退出系统设置 |
| Exit system setup without saving any changes. | 在未保存任何更改的情况下退出系统设置 |
| Save Changes and Reset | 保存更改并重启系统 |
| Reset the system after saving the changes. | 保存更改后重启系统 |
| Discard Changes and Reset | 放弃更改并重启系统 |
| Reset the system without saving any changes. | 在未保存任何更改的情况下重启系统 |
| Save Changes | 保存当前所有设置的更改 |
| Discard Changes | 放弃当前所有设置的更改 |
| Restore Defaults | 恢复或加载所有设置项的默认值 |
| Save as User Defaults | 将当前设置的更改保存为用户默认值 |
| Restore User Defaults | 将用户默认值恢复到所有设置项 |
| List of EFI boot managers available | 可用的 EFI 启动管理器列表 |
| Boot override to selected boot manager | 启动时覆盖为选定的启动管理器 |
