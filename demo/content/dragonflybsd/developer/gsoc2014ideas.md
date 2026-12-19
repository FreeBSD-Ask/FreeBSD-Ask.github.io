+++
title = "2014 年谷歌编程之夏创意"
template = "page.html"
weight = 50
date = 2026-12-17T14:22:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/gsoc2014ideas.md"
nav_key = "dragonflybsd/developer/gsoc2014ideas"
edit_path = "developer/gsoc2014ideas.md"
updated = "2026-12-17T14:22:24+08:00"
prev = { title = "2012 年谷歌编程之夏学生指南", path = "@/dragonflybsd/developer/gsoc2012student.md" }
next = { title = "Alex Hornung 待办", path = "@/dragonflybsd/developer/alexh_todo.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "2014 年谷歌编程之夏创意\n2014 年谷歌编程之夏创意 { 2014 年谷歌编程之夏创意} 内核项目 { 内核项目} 支持超过 64 个 CPU。更多信息见这里。 把 BSD 虚拟机监控器 bhyve 移植到 DragonFly。 改进 HAMMER2 文件系统。 添加 Linux 64 位兼容性（在我看来，更好的时间利用方式是为 DragonFly 提供 bhyve 或 VirtualBox 这类快速虚拟机）。 用户态项目 { 用户态项目} 切换到 。更多信息见这里。 用 Unbound 替换 。 用 OpenSMTPd 替换 。 移植 VirtualBox。 移植 Video4Linux，从而在 DragonFly 中获得网络摄像头支持。 交叉编译 Rust 语言编译器。 实验 { 实验} 在内核模块中试验 Rust。 文档 { 文档} 清理 Wiki。 重新设计网站，使用 bootstrap 之类使其看起来更现代。\n2014 年谷歌编程之夏创意 {#_2014-年谷歌编程之夏创意}\n内核项目 {#内核项目}\n用户态项目 {#用户态项目}\n实验 {#实验}\n文档 {#文档}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 2014 年谷歌编程之夏创意 {#_2014-年谷歌编程之夏创意}

## 内核项目 {#内核项目}

- 支持超过 64 个 CPU。更多信息见[这里](http://lists.dragonflybsd.org/pipermail/kernel/2014-February/063062.html)。

- 把 BSD 虚拟机监控器 [bhyve](http://bhyve.org/) 移植到 DragonFly。

- 改进 HAMMER2 文件系统。

- 添加 Linux 64 位兼容性（在我看来，更好的时间利用方式是为 DragonFly 提供 bhyve 或 VirtualBox 这类快速虚拟机）。

## 用户态项目 {#用户态项目}

- 切换到 `llvm/clang`。更多信息见[这里](http://www.dragonflybsd.org/docs/developer/clang/)。

- 用 [Unbound](http://unbound.net/) 替换 `bind`。

- 用 [OpenSMTPd](http://www.opensmtpd.org) 替换 `sendmail`。

- 移植 VirtualBox。

- 移植 Video4Linux，从而在 DragonFly 中获得网络摄像头支持。

- 交叉编译 [Rust](http://www.rust-lang.org) 语言编译器。

## 实验 {#实验}

- 在内核模块中试验 [Rust](http://www.rust-lang.org)。

## 文档 {#文档}

- 清理 Wiki。

- 重新设计网站，使用 bootstrap 之类使其看起来更现代。
