+++
title = "SDIO Configuration（SDIO 配置）"
template = "page.html"
weight = 33
date = 2026-07-22T16:44:01+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/sdio-configuration.md"
nav_key = "uefi/advanced/sdio-configuration"
edit_path = "advanced/sdio-configuration.md"
updated = "2026-07-22T16:44:01+08:00"
prev = { title = "NVMe configuration（NVMe 配置）", path = "@/uefi/advanced/nvme-configuration.md" }
next = { title = "Main Thermal Configuration（主要热管理配置）", path = "@/uefi/advanced/main-thermal.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "SDIO Configuration（SDIO 配置）\nSDIO Configuration（SDIO 配置） { sdio configuration sdio 配置} SDIO 参数配置说明。 SDIO（Secure Digital Input and Output），即安全数字输入输出接口。SDIO 协议是由 SD 卡协议演进而来，向下兼容 SD 卡协议。常用于嵌入式设备。 SDIO Access Mode（SDIO 访问模式） { sdio access mode sdio 访问模式} 选项： Auto（自动） ADMA（高级 DMA 模式） SDMA（单 DMA 模式） PIO（可编程 IO 模式） 说明： Auto（自动）：如果控制器支持 DMA，就以 DMA 模式访问 SD 设备；否则使用 PIO 模式。 SDMA：是 SD/eMMC 控制器中的一种基础的 DMA 模式。 ADMA：采用 ADMA（Advanced DMA）或 ADMA2 协议，支持描述符表、分散/聚集传输等特性，适合大块数据或复杂控制，性能更优。 PIO：通过 CPU 按指令逐字节处理 SD/eMMC 设备数据，CPU 参与度高，速度较慢，但兼容性强。 Bus 0 Dev 1A Func 0 { bus 0 dev 1a func 0} 列出当前的 eMMC 设备。 eMMC Y20128 (125.0 GB) { emmc y20128 125 0 g\nSDIO Configuration（SDIO 配置） {#sdio-configuration-sdio-配置}\nSDIO Access Mode（SDIO 访问模式） {#sdio-access-mode-sdio-访问模式}\nBus 0 Dev 1A Func 0 {#bus-0-dev-1a-func-0}\neMMC Y20128 (125.0 GB) {#emmc-y20128-125-0-gb}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# SDIO Configuration（SDIO 配置） {#sdio-configuration-sdio-配置}

SDIO 参数配置说明。

SDIO（Secure Digital Input and Output），即安全数字输入输出接口。SDIO 协议是由 SD 卡协议演进而来，向下兼容 SD 卡协议。常用于嵌入式设备。

## SDIO Access Mode（SDIO 访问模式） {#sdio-access-mode-sdio-访问模式}

选项：

Auto（自动）

ADMA（高级 DMA 模式）

SDMA（单 DMA 模式）

PIO（可编程 IO 模式）

说明：

Auto（自动）：如果控制器支持 DMA，就以 DMA 模式访问 SD 设备；否则使用 PIO 模式。

SDMA：是 SD/eMMC 控制器中的一种基础的 DMA 模式。

ADMA：采用 ADMA（Advanced DMA）或 ADMA2 协议，支持描述符表、分散/聚集传输等特性，适合大块数据或复杂控制，性能更优。

PIO：通过 CPU 按指令逐字节处理 SD/eMMC 设备数据，CPU 参与度高，速度较慢，但兼容性强。

## Bus 0 Dev 1A Func 0 {#bus-0-dev-1a-func-0}

列出当前的 eMMC 设备。

### eMMC Y20128 (125.0 GB) {#emmc-y20128-125-0-gb}

选项：

Auto（自动）

Floppy（软盘）

Forced FDD（强制将该设备模拟为软盘）

Hard Disk（硬盘）

说明：

大容量存储设备模拟类型。

用于将 eMMC 存储模拟为不同的设备。

Auto（自动）：小于 530 MB 的设备将被识别为软盘（Floppy）。

Forced FDD：可以将硬盘驱动器强制以软盘方式启动。
