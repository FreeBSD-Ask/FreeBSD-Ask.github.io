+++
title = "Network Stack configuration（网络堆栈设置）"
template = "page.html"
weight = 30
date = 2026-07-22T16:39:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/network-stack.md"
nav_key = "uefi/advanced/network-stack"
edit_path = "advanced/network-stack.md"
updated = "2026-07-22T16:39:37+08:00"
prev = { title = "USB Configuration（USB 配置）", path = "@/uefi/advanced/usb-configuration.md" }
next = { title = "CSM Configuration（CSM 配置）", path = "@/uefi/advanced/csm-configuration.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "Network Stack configuration（网络堆栈设置）\nNetwork Stack configuration（网络堆栈设置） { network stack configuration 网络堆栈设置} Network Stack（网络堆栈） { network stack 网络堆栈} 选项： Disable（禁用） Enable（启用） 说明： 网络启动相关设置。 指定是否启用（Enabled）UEFI 网络栈以允许通过 UEFI 进行网络访问。当设置为 Disabled 时，将无法通过 PXE 使用 UEFI 进行系统安装。 此选项决定了以下选项： IPv4 PXE Support（IPv4 PXE 启动支持） { ipv4 pxe support ipv4 pxe 启动支持} 选项： Disable（禁用） Enable（启用） 说明： PXE（预启动执行环境）是一项由 Intel 开发的网络启动协议，它能让计算机通过网络从远程服务器获取操作系统并进行引导安装。这是 PXE 协议，是传统的网络启动方法。 IPv4 HTTP Support（IPv4 HTTP 启动支持） { ipv4 http support ipv4 http 启动支持} 选项： Disable（禁用） Enable（启用） 说明： 如果禁用，将不会创建 IPv4 HTTP 启动选项。这是 HTTP 协议，是新的网络启动方法。 IPv6 PXE Support（\nNetwork Stack configuration（网络堆栈设置） {#network-stack-configuration-网络堆栈设置}\nNetwork Stack（网络堆栈） {#network-stack-网络堆栈}\nIPv4 PXE Support（IPv4 PXE 启动支持） {#ipv4-pxe-support-ipv4-pxe-启动支持}\nIPv4 HTTP Support（IPv4 HTTP 启动支持） {#ipv4-http-support-ipv4-http-启动支持}\nIPv6 PXE Support（IPv6 PXE 启动支持） {#ipv6-pxe-support-ipv6-pxe-启动支持}\nIPv6 HTTP Support（IPv6 HTTP 启动支持） {#ipv6-http-support-ipv6-http-启动支持}\nPXE boot wait time（PXE 启动等待时间） {#pxe-boot-wait-time-pxe-启动等待时间}\nMedia detect count（介质检测数） {#media-detect-count-介质检测数}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Network Stack configuration（网络堆栈设置） {#network-stack-configuration-网络堆栈设置}

![网络堆栈设置](../../assets/image-20250721162638-d2lzkv2.png)

## Network Stack（网络堆栈） {#network-stack-网络堆栈}

选项：

Disable（禁用）

Enable（启用）

说明：

网络启动相关设置。

指定是否启用（Enabled）UEFI 网络栈以允许通过 UEFI 进行网络访问。当设置为 Disabled 时，将无法通过 PXE 使用 UEFI 进行系统安装。

此选项决定了以下选项：

### IPv4 PXE Support（IPv4 PXE 启动支持） {#ipv4-pxe-support-ipv4-pxe-启动支持}

选项：

Disable（禁用）

Enable（启用）

说明：

PXE（预启动执行环境）是一项由 Intel 开发的网络启动协议，它能让计算机通过网络从远程服务器获取操作系统并进行引导安装。这是 PXE 协议，是传统的网络启动方法。

### IPv4 HTTP Support（IPv4 HTTP 启动支持） {#ipv4-http-support-ipv4-http-启动支持}

选项：

Disable（禁用）

Enable（启用）

说明：

如果禁用，将不会创建 IPv4 HTTP 启动选项。这是 HTTP 协议，是新的网络启动方法。

### IPv6 PXE Support（IPv6 PXE 启动支持） {#ipv6-pxe-support-ipv6-pxe-启动支持}

同上。

### IPv6 HTTP Support（IPv6 HTTP 启动支持） {#ipv6-http-support-ipv6-http-启动支持}

同上。

### PXE boot wait time（PXE 启动等待时间） {#pxe-boot-wait-time-pxe-启动等待时间}

值：0-5 秒。

等待按 ESC 键取消 PXE 启动的时间设置。

也就是说，如果设置为 5，则必须在 5 秒内按 ESC 键终止 PXE 启动流程，超过 5 秒就启动 PXE 了。

### Media detect count（介质检测数） {#media-detect-count-介质检测数}

值：1-50

检测介质存在次数。

在启动过程中，系统会多次检查启动设备（如硬盘、光驱或网络介质）是否已连接或准备就绪。
