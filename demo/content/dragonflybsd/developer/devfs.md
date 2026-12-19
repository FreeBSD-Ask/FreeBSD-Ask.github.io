+++
title = "devfs"
template = "page.html"
weight = 17
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/devfs.md"
nav_key = "dragonflybsd/developer/devfs"
edit_path = "developer/devfs.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFly 开发者信息", path = "@/dragonflybsd/developer/Development.md" }
next = { title = "DragonFly BSD 许可证", path = "@/dragonflybsd/developer/DragonFly_BSD_License.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "devfs\ndevfs { devfs} DragonFly 的 devfs 由 Alex Hornung 作为 2009 年谷歌编程之夏项目开发。提案见： DragonFly 2.4 发行版中（2009 年 9 月），并在 2.4 发行说明 中介绍。 本 Wiki 页面讨论 DragonFly 实现与 FreeBSD 的一些差异，以及一点移植相关内容。 DragonFly devfs 实现完全不基于 FreeBSD 的实现，只有在 open/close/read/write/poll/kqueue 实现的一部分中能找到真正相似之处，因为这些在两处都来自共同过去（FreeBSD 4）的代码。 一些主要差异： 主设备号 { 主设备号} DragonFly devfs 仍使用主设备号（虽然它们是动态分配的，而不是由驱动指定），而 FreeBSD 已完全摆脱它们。 克隆 { 克隆} DragonFly 实现只在打开时克隆，并提供良好的支持基础设施，使编写可克隆设备驱动变得容易。FreeBSD 的克隆会在查找时克隆，总体来说这是一个相当差的框架。DragonFly 方法的一个缺点是只有一个基础可克隆设备（例如 /dev/bpf），打开它时才会克隆。在 FreeBSD 中，打开（实际上是查找）像 /dev/bpf999 这样的不存在节点会创建并克隆该确切节点。这在存在大量 /dev/bpf\\ 设备时更容\ndevfs {#devfs}\n主设备号 {#主设备号}\n克隆 {#克隆}\nvfs 操作 {#vfs-操作}\n支持函数 {#支持函数}\n规则系统 {#规则系统}\n移植 {#移植}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# devfs {#devfs}

DragonFly 的 devfs 由 Alex Hornung 作为 2009 年谷歌编程之夏项目开发。提案见：[http://leaf.dragonflybsd.org/~alexh/devfs.html](https://leaf.dragonflybsd.org/~alexh/devfs.html)。它包含在 DragonFly 2.4 发行版中（2009 年 9 月），并在 2.4 发行说明 <http://www.dragonflybsd.org/release24/> 中介绍。

本 Wiki 页面讨论 DragonFly 实现与 FreeBSD 的一些差异，以及一点移植相关内容。

DragonFly devfs 实现完全不基于 FreeBSD 的实现，只有在 open/close/read/write/poll/kqueue 实现的一部分中能找到真正相似之处，因为这些在两处都来自共同过去（FreeBSD 4）的代码。

一些主要差异：

### 主设备号 {#主设备号}

DragonFly devfs 仍使用主设备号（虽然它们是动态分配的，而不是由驱动指定），而 FreeBSD 已完全摆脱它们。

### 克隆 {#克隆}

DragonFly 实现只在打开时克隆，并提供良好的支持基础设施，使编写可克隆设备驱动变得容易。FreeBSD 的克隆会在查找时克隆，总体来说这是一个相当差的框架。DragonFly 方法的一个缺点是只有一个基础可克隆设备（例如 /dev/bpf），打开它时才会克隆。在 FreeBSD 中，打开（实际上是查找）像 /dev/bpf999 这样的不存在节点会创建并克隆该确切节点。这在存在大量 /dev/bpf\* 设备时更容易实现向后兼容。

如今 DragonFly 对需要知道自己确切分配设备的设备通常采用的方法是：打开可克隆基础设备（/dev/bpf），然后调用 fdevname() 获取确切名称（例如 /dev/bpf99）。

### vfs 操作 {#vfs-操作}

DragonFly 实现为 DragonFly 开发，使用 DragonFly 特有的 vfs 操作，例如 nresolve、nremove、nsymlink。虽然这些 vfs 操作让生活轻松得多，但它们并不（直接）兼容经典的 lookup、remove 系列；不过有兼容代码可用（在 kern/vfs_default.c 中查找 vop_compat\_\*）。

### 支持函数 {#支持函数}

总体而言，DragonFly 实现中有更多支持函数，提供接口以便轻松处置具有特定 minor、特定 devops、以特定字符串开头的设备；如果需要，这些也可以很容易地加入 FreeBSD 代码。

### 规则系统 {#规则系统}

规则系统差别很大。查看两个手册页以了解详情。

### 移植 {#移植}

任何 devfs 移植本身都会相当容易。主要困难在于修复所有设备驱动以兼容。一些重大设计决策，例如移除主设备号或动态分配它们，最初会造成大量破坏。为可受益的驱动添加克隆支持也是一项重大工作。
