+++
title = "第 30 章 使用虚拟化：QEMU 与 NVMM"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-virt/README.md"
nav_key = "netbsd-guide/chap-virt/README"
edit_path = "chap-virt/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "第五部分：虚拟化与模拟", path = "@/netbsd-guide/part-virt.md" }
next = { title = "30.1. 启用 NetBSD 虚拟机监控程序", path = "@/netbsd-guide/chap-virt/30.1.-enabling-the-netbsd-virtual-machine-monitor.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 30 章 使用虚拟化：QEMU 与 NVMM\n第 30 章 使用虚拟化：QEMU 与 NVMM { 第 30 章 使用虚拟化 qemu 与 nvmm} 虚拟机是运行在另一台计算机（“主机”）内部的虚拟计算机（“客户机”）。虚拟机可用于测试、运行不同操作系统、隔离系统的部分组件等。 nvmm(4)（NetBSD 虚拟机监控程序）是 NetBSD 原生的虚拟机监控程序。常规使用中，它充当 QEMU 虚拟机软件的“加速器”。它利用 CPU 虚拟化扩展，让 NetBSD 主机上的虚拟机运行得更快。目前要求 CPU 支持 AMD SVM 或 Intel VMX，但将来可能会添加其他架构的后端。QEMU 也可以不使用加速器，但性能会显著降低。 NetBSD 支持的其他虚拟机监控程序包括 Intel HAXM（也与 QEMU 配合使用）以及设计相当不同的 Xen。 现代操作系统作为虚拟机客户机运行时，通常希望使用半虚拟化 I/O，而不是让 QEMU 模拟真实硬件设备。在 NetBSD 上，这由 virtio(4) 驱动程序支持。\n第 30 章 使用虚拟化：QEMU 与 NVMM {#第-30-章-使用虚拟化-qemu-与-nvmm}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 30 章 使用虚拟化：QEMU 与 NVMM {#第-30-章-使用虚拟化-qemu-与-nvmm}

虚拟机是运行在另一台计算机（“主机”）内部的虚拟计算机（“客户机”）。虚拟机可用于测试、运行不同操作系统、隔离系统的部分组件等。

[nvmm(4)](https://man.netbsd.org/nvmm.4)（NetBSD 虚拟机监控程序）是 NetBSD 原生的虚拟机监控程序。常规使用中，它充当 QEMU 虚拟机软件的“加速器”。它利用 CPU 虚拟化扩展，让 NetBSD 主机上的虚拟机运行得更快。目前要求 CPU 支持 AMD SVM 或 Intel VMX，但将来可能会添加其他架构的后端。QEMU 也可以不使用加速器，但性能会显著降低。

NetBSD 支持的其他虚拟机监控程序包括 [Intel HAXM](https://github.com/intel/haxm)（也与 QEMU 配合使用）以及设计相当不同的 [Xen](https://wiki.NetBSD.org/ports/xen/howto/)。

现代操作系统作为虚拟机客户机运行时，通常希望使用半虚拟化 I/O，而不是让 QEMU 模拟真实硬件设备。在 NetBSD 上，这由 [virtio(4)](https://man.netbsd.org/virtio.4) 驱动程序支持。
