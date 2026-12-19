+++
title = "DPorts 待办列表"
template = "page.html"
weight = 57
date = 2026-12-16T19:01:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/dports/TODO.md"
nav_key = "dragonflybsd/dports/TODO"
edit_path = "dports/TODO.md"
updated = "2026-12-16T19:01:17+08:00"
prev = { title = "Simon Schubert 待办", path = "@/dragonflybsd/developer/SimonsTODOs.md" }
next = { title = "DragonFly BSD 的设备特定信息", path = "@/dragonflybsd/howtos/HowToDevice.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DPorts 待办列表\nDPorts 待办列表 { dports 待办列表} 本页用于跟踪与 DPorts 总体或特定 Port 相关的任务、需求等。如果你打算处理其中任何一项，请联系我（ tuxillo ）。 DPorts 总体 { dports 总体} 描述 受影响的 Ports 注释 状态 生成 JSON INDEX 文件 全部 当前 FreeBSD Ports 的 不会在 DEPENDS 列表中显示 flavor 待处理 特定 DPorts { 特定 dports} 描述 受影响的 Ports 注释 变通方法？ 状态 没有可用的 posix fallocate() 或 fallocate() www/chromium @tkusumi：09d96b9c 无 进行中 没有可用的 sendmmsg() www/chromium 需要收集所需信息。 可用 待处理 在 setsockopt(2) 中添加对 struct ip mreqn 的支持 www/chromium @sephe：1926f58。严格遵循 Linux 对 IP MULTICAST IF 的做法：IP\\ {ADD,DROP}\\ MEMBERSHIP。需要调整 Chromium 代码以使用它。将为 RELEASE 6 0 完成。 可用 进行中 内核不支持 AF ARP security/gvm libs 列表上的补丁。有时间/知识的人请看\nDPorts 待办列表 {#dports-待办列表}\nDPorts 总体 {#dports-总体}\n特定 DPorts {#特定-dports}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DPorts 待办列表 {#dports-待办列表}

本页用于跟踪与 DPorts 总体或特定 Port 相关的任务、需求等。如果你打算处理其中任何一项，请联系我（*tuxillo*）。

## DPorts 总体 {#dports-总体}

| 描述 | 受影响的 Ports | 注释 | 状态 |
| --- | --- | --- | --- |
| `make index` 生成 JSON INDEX 文件 | 全部 | 当前 FreeBSD Ports 的 `make describe` 不会在 _DEPENDS 列表中显示 flavor | 待处理 |

## 特定 DPorts {#特定-dports}

| 描述 | 受影响的 Ports | 注释 | 变通方法？ | 状态 |
| --- | --- | --- | --- | --- |
| 没有可用的 **posix_fallocate()** 或 **fallocate()** | www/chromium | @tkusumi：[09d96b9c](https://gitweb.dragonflybsd.org/dragonfly.git/commitdiff/09d96b9c7c1b6575f2ca53ae7c03876bdfa2413b) | 无 | 进行中 |
| 没有可用的 **sendmmsg()** | www/chromium | 需要收集所需信息。 | 可用 | 待处理 |
| 在 setsockopt(2) 中添加对 **struct ip_mreqn** 的支持 | www/chromium | @sephe：[1926f58](https://gitweb.dragonflybsd.org/dragonfly.git/commitdiff/1926f5871d8d40d0c202c5029b76a54a8e99de5b)。严格遵循 Linux 对 IP_MULTICAST_IF 的做法：IP\_{ADD,DROP}\_MEMBERSHIP。需要调整 Chromium 代码以使用它。将为 RELEASE_6_0 完成。 | 可用 | 进行中 |
| 内核不支持 AF_ARP | security/gvm-libs | [列表上的补丁](http://lists.dragonflybsd.org/pipermail/kernel/2021-February/287898.html)。有时间/知识的人请看一下。@sephe：[91d9f448](https://gitweb.dragonflybsd.org/dragonfly.git/commitdiff/91d9f4486e4467d6d72687e743b4788aceb29789) | 可用 | 进行中 |
| 需要 libusb(3) 同步 | sysutils/plasma5-kinfocenter、x11/kde5、devel/openocd | FreeBSD 提交：04391da364e252ca，至少具体涉及 LIBUSB_CLASS_PHYSICAL。还缺少 libusb_set_auto_detach_kernel_driver 与 libusb_set_auto_detach_kernel_driver | 不可用 | 待处理 |
| 无法使用“大地址空间” | lang/ghc | 需要 mmap(2) MAP_GUARD 或类似机制。 | 不可用 | 待处理 |
