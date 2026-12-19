+++
title = "Intel® Time Coordinated Computing（TCC，英特尔® 时间协调计算）"
template = "page.html"
weight = 23
date = 2026-07-22T22:11:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/intel-tcc.md"
nav_key = "uefi/advanced/intel-tcc"
edit_path = "advanced/intel-tcc.md"
updated = "2026-07-22T22:11:05+08:00"
prev = { title = "PCH-FW Configuration（平台控制器中枢和固件配置）", path = "@/uefi/advanced/pch-fw-configuration.md" }
next = { title = "Trusted computing（可信计算）", path = "@/uefi/advanced/trusted-computing.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Intel® Time Coordinated Computing（TCC，英特尔® 时间协调计算）\nIntel® Time Coordinated Computing（TCC，英特尔® 时间协调计算） { intel® time coordinated computing tcc 英特尔® 时间协调计算} Intel® 时间协调计算（Intel® TCC）可为实时应用提供优化的计算和时间性能。支持基于无线和有线融合网络的 IEEE 802.1 时间敏感网络（TSN）。 参见：英特尔公司. 英特尔® 时序协调计算（TCC）用户指南[EB/OL]. [2026 03 26]. . Intel® TCC Mode（Intel TCC 模式） { intel® tcc mode intel tcc 模式} 选项： Disable（禁用） Enable（启用） 说明： 控制 Intel® TCC 模式。启用后，系统将修改相关设置以提升实时性能。启用 Intel® TCC 模式时，下方将显示完整的设置列表及其当前状态。 Software SRAM（软 SRAM） { software sram 软 sram} 选项： Disable（禁用） Enable（启用） 说明： SRAM 即静态随机存取存储器（Static Random Access Memory）。 软件 SRAM 能够为实时应用分配低延迟的内存缓冲区。软件 SRAM 是一种利用硬件能力的软件构造，通过将物理地址空间的一部分分配到\nIntel® Time Coordinated Computing（TCC，英特尔® 时间协调计算） {#intel®-time-coordinated-computing-tcc-英特尔®-时间协调计算}\nIntel® TCC Mode（Intel TCC 模式） {#intel®-tcc-mode-intel-tcc-模式}\nSoftware SRAM（软 SRAM） {#software-sram-软-sram}\nData Streams Optimizer（数据流优化器） {#data-streams-optimizer-数据流优化器}\nTCC Error Log（TCC 错误日志） {#tcc-error-log-tcc-错误日志}\nIntel® TCC Authentication Menu（Intel TCC 认证菜单） {#intel®-tcc-authentication-menu-intel-tcc-认证菜单}\nIO Fabric Low Latency（IO Fabric 低延迟模式） {#io-fabric-low-latency-io-fabric-低延迟模式}\nGT CLOS（图形技术服务类别） {#gt-clos-图形技术服务类别}\nRAPL PL1 Enable（启用运行平均功率限制 1） {#rapl-pl1-enable-启用运行平均功率限制-1}\nRAPL PL2 Enable（启用运行平均功率限制 2） {#rapl-pl2-enable-启用运行平均功率限制-2}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Intel® Time Coordinated Computing（TCC，英特尔® 时间协调计算） {#intel®-time-coordinated-computing-tcc-英特尔®-时间协调计算}

Intel® 时间协调计算（Intel® TCC）可为实时应用提供优化的计算和时间性能。支持基于无线和有线融合网络的 IEEE* 802.1 时间敏感网络（TSN）。

参见：英特尔公司. 英特尔® 时序协调计算（TCC）用户指南[EB/OL]. [2026-03-26]. <https://www.intel.com/content/www/us/en/docs/tcc-tools/tutorial-vtune-profiler/2022-2/step-7-configure-intel-tcc-tools-in-bios.html>.

## Intel® TCC Mode（Intel TCC 模式） {#intel®-tcc-mode-intel-tcc-模式}

选项：

Disable（禁用）

Enable（启用）

说明：

控制 Intel® TCC 模式。启用后，系统将修改相关设置以提升实时性能。启用 Intel® TCC 模式时，下方将显示完整的设置列表及其当前状态。

## Software SRAM（软 SRAM） {#software-sram-软-sram}

选项：

Disable（禁用）

Enable（启用）

说明：

SRAM 即静态随机存取存储器（Static Random Access Memory）。

软件 SRAM 能够为实时应用分配低延迟的内存缓冲区。软件 SRAM 是一种利用硬件能力的软件构造，通过将物理地址空间的一部分分配到缓存中，使这些地址不太可能被自身或其他进程驱逐。

启用后将分配 1 路 LLC（最后一级缓存）；如果可用缓存配置子区域（Cache Configuration subregion）存在，则将根据该子区域进行分配。

## Data Streams Optimizer（数据流优化器） {#data-streams-optimizer-数据流优化器}

选项：

Disable（禁用）

Enable（启用）

说明：

控制由数据流优化器工具所选的调优配置。该工具通过多种调优配置，指导 BIOS 将特定值写入寄存器，从而提升处理器子系统之间的数据传输效率。

启用后将使用 DSO 子区域对系统进行调优。DSO 设置将覆盖与 Intel® TCC 模式存在重叠的设置。

## TCC Error Log（TCC 错误日志） {#tcc-error-log-tcc-错误日志}

选项：

Disable（禁用）

Enable（启用）

说明：

Intel® TCC 错误日志功能可查看 BIOS 启动过程中发生的错误。启用后将把 TCC 流程中的错误转储到内存。

## Intel® TCC Authentication Menu（Intel TCC 认证菜单） {#intel®-tcc-authentication-menu-intel-tcc-认证菜单}

### IO Fabric Low Latency（IO Fabric 低延迟模式） {#io-fabric-low-latency-io-fabric-低延迟模式}

选项：

Disable（禁用）

Enable（启用）

说明：

IO Fabric 指 I/O 架构。

启用此选项将关闭部分 PCH IO 架构中的电源管理功能。该选项提供了最激进的 IO Fabric 性能设置，但不支持 S3 睡眠状态。适用于高性能/实时计算。

### GT CLOS（图形技术服务类别） {#gt-clos-图形技术服务类别}

选项：

Disable（禁用）

Enable（启用）

说明：

Graphics Technology (GT) Class of Service，图形技术服务类别。

控制图形技术（GT）服务类别。启用后将减少图形的 LLC 分配，以最小化图形工作负载对 LLC（最后一级缓存）的影响。可提高实时性能和系统响应速度。

#### RAPL PL1 Enable（启用运行平均功率限制 1） {#rapl-pl1-enable-启用运行平均功率限制-1}

长期功率限制，平均功耗。

#### RAPL PL2 Enable（启用运行平均功率限制 2） {#rapl-pl2-enable-启用运行平均功率限制-2}

短期功率限制，峰值功耗。
