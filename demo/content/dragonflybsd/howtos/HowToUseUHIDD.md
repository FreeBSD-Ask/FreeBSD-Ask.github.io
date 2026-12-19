+++
title = "如何使用 UHIDD"
template = "page.html"
weight = 63
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToUseUHIDD.md"
nav_key = "dragonflybsd/howtos/HowToUseUHIDD"
edit_path = "howtos/HowToUseUHIDD.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "如何安装 KVM 客户机", path = "@/dragonflybsd/howtos/HowToKvmGuest.md" }
next = { title = "如何进行压力测试", path = "@/dragonflybsd/howtos/HowToStressTest.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何使用 UHIDD\n如何使用 UHIDD { 如何使用 uhidd} 简介 { 简介} 本页介绍如何在最新的 DragonFly 6.5 DEVELOPMENT 分支中使用 UHIDD，推荐提交 088552，但只需 ec3f0bf 即可；DragonFly 6.5+ 发行分支将默认支持。UHIDD 是一项系统服务，为内核驱动不直接支持的通用 USB HID 设备提供鼠标与键盘支持。 安装 { 安装} 目前 UHIDD 不在 Ports 树中，必须下载源代码并编译；幸运的是，只需简单的 与 。 代码位于： 该 Port 比 FreeBSD 原版精简得多，并且与 FreeBSD 版 1:1 兼容。 可以像下面这样常规启动服务（如果我没记错）： 或在终端中：uhidd kmohs /dev/ugen\\[ID\\] 请注意，如果要放入 rc，必须添加 ，令其值等于你指定的标志，再把 设为 YES。 选项可用于从 USB 设备移除所有输入内核设备，这会带来一个问题：仅使用 UHIDD 时 libinput/evdev 可能不可用！ 所需内核驱动 { 所需内核驱动} 必须加载 cuse.ko 以及 vkbd.ko（如果需要键盘仿真）。 运行： 以确保它们已加载。如果没有这些，你可能运行在不支持它们的较旧 DragonFly 版本上。 其他资源 { 其他资源} 可以查看手册页了解更多信息，包括键位映射（你可能需要）\n如何使用 UHIDD {#如何使用-uhidd}\n简介 {#简介}\n安装 {#安装}\n所需内核驱动 {#所需内核驱动}\n其他资源 {#其他资源}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何使用 UHIDD {#如何使用-uhidd}

## 简介 {#简介}

本页介绍如何在最新的 DragonFly 6.5-DEVELOPMENT 分支中使用 UHIDD，推荐提交 088552，但只需 ec3f0bf 即可；DragonFly 6.5+ 发行分支将默认支持。UHIDD 是一项系统服务，为内核驱动不直接支持的通用 USB HID 设备提供鼠标与键盘支持。

## 安装 {#安装}

目前 UHIDD 不在 Ports 树中，必须下载源代码并编译；幸运的是，只需简单的 `make` 与 `make install`。

代码位于：https://gitlab.com/YusufAbdulHalim/uhidd

该 Port 比 FreeBSD 原版精简得多，并且与 FreeBSD 版 1:1 兼容。

可以像下面这样常规启动服务（如果我没记错）：

` service uhidd start && service uhidd stop && service uhidd restart `

或在终端中：uhidd -kmohs /dev/ugen\[ID\]

请注意，如果要放入 rc，必须添加 `uhidd_flags`，令其值等于你指定的标志，再把 `uhidd_enable` 设为 YES。

`-u` 选项可用于从 USB 设备移除所有输入内核设备，这会带来一个问题：仅使用 UHIDD 时 libinput/evdev 可能不可用！

## 所需内核驱动 {#所需内核驱动}

必须加载 cuse.ko 以及 vkbd.ko（如果需要键盘仿真）。

运行：` kldload cuse.ko && kldload vkbd.ko `

以确保它们已加载。如果没有这些，你可能运行在不支持它们的较旧 DragonFly 版本上。

## 其他资源 {#其他资源}

可以查看手册页了解更多信息，包括键位映射（你可能需要）与配置细节。`uhidd.conf` 手册页描述如何配置它，`uhidd` 手册页描述实际命令。
