+++
title = "Fast Boot（快速启动）"
template = "page.html"
weight = 54
date = 2026-07-23T00:49:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/boot/fast-boot.md"
nav_key = "uefi/boot/fast-boot"
edit_path = "boot/fast-boot.md"
updated = "2026-07-23T00:49:56+08:00"
prev = { title = "Quiet Boot（静默启动）", path = "@/uefi/boot/quiet-boot.md" }
next = { title = "SATA Support（SATA 支持）", path = "@/uefi/boot/sata-support.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Fast Boot（快速启动）\nFast Boot（快速启动） { fast boot 快速启动} 本选项用于优化系统启动速度，但可能会影响部分硬件的初始化。启用该功能可以显著缩短开机时间，但需要注意可能带来的兼容性问题。 可用选项如下： Enabled（启用） Disabled（禁用） 具体说明： 用于启用或禁用在启动过程中仅初始化启动活动选项所需的最小设备集合。该设置对 BBS（BIOS 启动规范，BIOS Boot Specification）启动选项（非 UEFI（统一可扩展固件接口，Unified Extensible Firmware Interface）启动选项）无效。如果使用外置显卡，则其 VBIOS（视频 BIOS，Video BIOS）需要支持 UEFI GOP（图形输出协议，Graphics Output Protocol）。 警告：开启此选项后可能无法再次进入 BIOS，因为启用快速启动后，系统在启动阶段会忽略所有 USB 设备（如键盘）。通常可通过重置 CMOS（互补金属氧化物半导体，Complementary Metal Oxide Semiconductor），或使用 Windows 的高级启动功能进入 UEFI 固件设置。参见：华硕. Windows 11/10 如何进入 BIOS 设置界面[EB/OL]. [2026 03 26]. . 提供通过 Windows 高级启动功能进入\nFast Boot（快速启动） {#fast-boot-快速启动}\nBoot Failure Guard（启动故障防护） {#boot-failure-guard-启动故障防护}\nBoot Failure Guard Message（启动故障防护消息） {#boot-failure-guard-message-启动故障防护消息}\nBoot Failure Guard Count（启动故障防护计数） {#boot-failure-guard-count-启动故障防护计数}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Fast Boot（快速启动） {#fast-boot-快速启动}

本选项用于优化系统启动速度，但可能会影响部分硬件的初始化。启用该功能可以显著缩短开机时间，但需要注意可能带来的兼容性问题。

可用选项如下：

Enabled（启用）

Disabled（禁用）

具体说明：

用于启用或禁用在启动过程中仅初始化启动活动选项所需的最小设备集合。该设置对 BBS（BIOS 启动规范，BIOS Boot Specification）启动选项（非 UEFI（统一可扩展固件接口，Unified Extensible Firmware Interface）启动选项）无效。如果使用外置显卡，则其 VBIOS（视频 BIOS，Video BIOS）需要支持 UEFI GOP（图形输出协议，Graphics Output Protocol）。

警告：开启此选项后可能无法再次进入 BIOS，因为启用快速启动后，系统在启动阶段会忽略所有 USB 设备（如键盘）。通常可通过重置 CMOS（互补金属氧化物半导体，Complementary Metal-Oxide-Semiconductor），或使用 Windows 的高级启动功能进入 UEFI 固件设置。参见：华硕. Windows 11/10 如何进入 BIOS 设置界面[EB/OL]. [2026-03-26]. <https://www.asus.com.cn/support/faq/1008829/>. 提供通过 Windows 高级启动功能进入 BIOS 设置的详细步骤。需要注意的是，此方法并非对所有主板均有效，部分主板仍无法通过该方式进入 BIOS。

## Boot Failure Guard（启动故障防护） {#boot-failure-guard-启动故障防护}

该机制用于在多次启动失败后自动恢复默认 BIOS 设置，避免因配置错误导致系统无法启动的循环。

### Boot Failure Guard Message（启动故障防护消息） {#boot-failure-guard-message-启动故障防护消息}

选项：

Disable（禁用）

Enable（启用）

说明：

启用后，当系统检测到启动失败并进入 Boot Failure Guard 流程时，BIOS 会在屏幕上显示提示消息，告知用户当前正在执行启动故障防护恢复。

### Boot Failure Guard Count（启动故障防护计数） {#boot-failure-guard-count-启动故障防护计数}

值：

2 - 250

说明：

设置触发 Boot Failure Guard 的连续启动失败次数阈值。当连续启动失败次数达到该阈值时，BIOS 自动恢复默认设置（或上次已知正常配置），以恢复系统可启动性。
