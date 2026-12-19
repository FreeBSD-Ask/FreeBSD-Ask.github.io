+++
title = "Jails"
template = "page.html"
weight = 102
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/Jails.md"
nav_key = "dragonflybsd/handbook/Jails"
edit_path = "handbook/Jails.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "安全", path = "@/dragonflybsd/handbook/Security.md" }
next = { title = "如何运行更安全的浏览器", path = "@/dragonflybsd/handbook/RunSecureBrowser.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "Jails\nJails { jails} 译者注： 原文把 （命令）称为 DragonFly 的“系统调用”； 实际是管理命令， 才是系统调用。译文照原文保留。 由 Matteo Riondato 撰写；Dario Banno 为 DragonFly 更新。 概要 { 概要} 本章解释 DragonFly jail 是什么以及如何使用。jail 有时被称为 chroot 环境的增强替代品，是系统管理员非常强大的工具；不过其基本用法对高级用户也很有用。 阅读本章后，你将了解： jail 是什么，以及它在 DragonFly 安装中可能起到什么作用。 如何构建、启动与停止 jail。 jail 管理的基础知识，包括如何从 jail 内外两侧管理 jail。 关于 jail 的其他有用信息来源包括： jail(8) 手册页。这是 jail 工具的完整参考——该管理工具可用于在 DragonFly 中启动、停止与控制 DragonFly jail。 邮件列表及其存档。DragonFly 一般问题邮件列表以及 DragonFly 列表服务器托管的其他邮件列表的存档中，已经包含大量关于 jail 的材料。搜索存档，或向用户邮件列表提交新问题，总是值得尝试。 关于如何设置 jail，请参见：设置 jail 与 jail 相关的术语 { 与 jail 相关的术语} 为便于理解 DragonFly 系统中与 j\nJails {#jails}\n概要 {#概要}\n与 jail 相关的术语 {#与-jail-相关的术语}\n简介 {#简介}\n什么是 jail {#什么是-jail}\n创建与控制 jail {#创建与控制-jail}\nsetenv D /here/is/the/jail\nmkdir -p $D                                     (1)\ncd /usr/src\nmake installworld DESTDIR=$D                    (2)\ncd etc\nmake distribution DESTDIR=$D                    (3)\ncd $D\nln -sf dev/null kernel\nmount_devfs -o jail $D/dev\n```\n```\n```\n/etc/rc.d/jail start www\n/etc/rc.d/jail stop www\nsh /etc/rc.shutdown\n微调与管理 {#微调与管理}\nDragonFly 中用于 jail 调优的系统工具 {#dragonfly-中用于-jail-调优的系统工具}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# Jails {#jails}

> **译者注：** 原文把 `chroot(8)`（命令）称为 DragonFly 的“系统调用”；`chroot(8)` 实际是管理命令，`chroot(2)` 才是系统调用。译文照原文保留。

***由 Matteo Riondato 撰写；Dario Banno 为 DragonFly 更新。***

## 概要 {#概要}

本章解释 DragonFly jail 是什么以及如何使用。jail 有时被称为 chroot 环境的增强替代品，是系统管理员非常强大的工具；不过其基本用法对高级用户也很有用。

阅读本章后，你将了解：

- jail 是什么，以及它在 DragonFly 安装中可能起到什么作用。

- 如何构建、启动与停止 jail。

- jail 管理的基础知识，包括如何从 jail 内外两侧管理 jail。

------------------------------------------------------------------------

关于 jail 的其他有用信息来源包括：

- [jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 手册页。这是 jail 工具的完整参考——该管理工具可用于在 DragonFly 中启动、停止与控制 DragonFly jail。

- 邮件列表及其存档。DragonFly 一般问题邮件列表以及 DragonFly 列表服务器托管的其他邮件列表的存档中，已经包含大量关于 jail 的材料。搜索存档，或向[用户邮件列表](mailto:users@lists.dragonflybsd.org)提交新问题，总是值得尝试。

------------------------------------------------------------------------

------------------------------------------------------------------------

关于如何设置 jail，请参见：[设置 jail](http://www.youtube.com/watch?v=s4_dJjfwtR4)

------------------------------------------------------------------------

## 与 jail 相关的术语 {#与-jail-相关的术语}

为便于理解 DragonFly 系统中与 jail 相关的部分、其内部机制以及与 DragonFly 其余部分的交互方式，本章后面使用以下术语：

***[chroot(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=chroot&section=8)（命令）***

DragonFly 的一个系统调用，用于更改进程及其所有后代的根目录。

------------------------------------------------------------------------

***[chroot(2)](https://leaf.dragonflybsd.org/cgi/web-man?command=chroot&section=2)（环境）***

在“chroot”中运行的进程环境。这包括可见的文件系统部分、可用的用户与组 ID、网络接口及其他 IPC 机制等资源。

------------------------------------------------------------------------

***[jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8)（命令）***

允许在 jail 环境中启动进程的系统管理工具。

------------------------------------------------------------------------

***宿主（系统、进程、用户等）***

jail 环境的控制方系统。宿主系统可以访问所有可用硬件资源，并能控制 jail 环境内外的进程。宿主系统与 jail 的一个重要区别是，施加于 jail 内超级用户进程的限制不会落到宿主系统进程上。

------------------------------------------------------------------------

***被托管（系统、进程、用户等）***

其资源访问受 DragonFly jail 限制的进程、用户或其他实体。

------------------------------------------------------------------------

## 简介 {#简介}

由于系统管理是一项困难而令人困惑的任务，人们开发了许多强大的工具来让管理员的生活更轻松。这些工具大多在某种程度上增强了系统的安装、配置与维护方式。管理员应当完成的任务之一，就是妥善配置系统安全，让系统能够继续履行其真正用途而不发生安全违规。

------------------------------------------------------------------------

可用于增强 DragonFly 系统安全的工具之一就是 jail。jail 功能由 Poul-Henning Kamp <phk@freebsd.org> 为 R&D Associates <http://www.rndassociates.com/> 编写，并由后者贡献给 FreeBSD 4.X。对多 IP 与 IPv6 的支持在 DragonFly 1.7 中引入。其开发仍在继续，不断增强其有用性、性能、可靠性与安全性。

## 什么是 jail {#什么是-jail}

类 BSD 操作系统自 4.2BSD 时代起就有 [chroot(2)](https://leaf.dragonflybsd.org/cgi/web-man?command=chroot&section=2)。[chroot(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=chroot&section=8) 工具可用于更改一组进程的根目录，创建一个与系统其余部分分离的安全环境。在 chroot 环境中创建的进程无法访问其外部的文件或资源。因此，攻陷在 chroot 环境中运行的服务，不应让攻击者攻陷整个系统。chroot(8) 工具适合不需要太多灵活性或复杂高级功能的简单任务。然而，自 chroot 概念诞生以来，人们已经找到了许多逃逸 chroot 环境的方法；尽管这些方法在现代 DragonFly 内核版本中已被修复，但显然 chroot(2) 并非保护服务的理想方案。必须实现一个新的子系统。

这就是开发 ***jail*** 的主要原因之一。

jail 在多个方面改进了传统 [chroot(2)](https://leaf.dragonflybsd.org/cgi/web-man?command=chroot&section=2) 环境的概念。在传统 [chroot(2)](https://leaf.dragonflybsd.org/cgi/web-man?command=chroot&section=2) 环境中，进程仅在可访问的文件系统部分受到限制。其余系统资源（例如系统用户集合、运行中的进程或网络子系统）由 chroot 进程与宿主系统进程共享。jail 扩展了这一模型，不仅虚拟化文件系统访问，还虚拟化用户集合、DragonFly 内核的网络子系统以及其他一些内容。用于调整 jail 环境访问权限的一整套更完整的细粒度控制项，见下文“微调与管理”。

------------------------------------------------------------------------

jail 由四个要素构成：

- 目录子树——进入 jail 的起点。一旦进入 jail，进程不得逃逸到该子树之外。困扰原始 chroot(2) 设计的传统安全问题不会影响 DragonFly jail。

- 主机名——在 jail 内使用的主机名。jail 主要用于承载网络服务，因此为每个 jail 取一个描述性的主机名确实能帮助系统管理员。

- IP 地址——分配给 jail，且在 jail 生命周期内不能以任何方式更改。jail 的 IP 地址通常是现有网络接口的别名地址，但并非严格必须如此。

- 命令——在 jail 内运行的可执行文件路径名。它相对于 jail 环境的根目录，可能因具体 jail 环境类型而有很大差异。

------------------------------------------------------------------------

除此之外，jail 可以拥有自己的用户集合与自己的 root 用户。自然，root 用户的权力在 jail 环境内受到限制；从宿主系统的角度看，jail 的 root 用户并非全能用户。此外，jail 的 root 用户不得对关联 jail(8) 环境之外的系统执行关键操作。关于 root 用户能力与限制的更多信息，见下文“微调与管理”。

------------------------------------------------------------------------

## 创建与控制 jail {#创建与控制-jail}

一些管理员把 jail 分为以下两类：***完整*** jail，类似真实的 DragonFly 系统；以及***服务*** jail，专用于某个应用或服务，可能以特权运行。这只是概念上的划分，不影响构建 jail 的过程。[jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 手册页对构建 jail 的步骤有清楚的说明：

```sh,label=sh
# setenv D /here/is/the/jail
# mkdir -p $D                                     (1)
# cd /usr/src
# make installworld DESTDIR=$D                    (2)
# cd etc
# make distribution DESTDIR=$D                    (3)
# cd $D
# ln -sf dev/null kernel
# mount_devfs -o jail $D/dev
#
```

**(1)**

选择 jail 的位置是最好的起点。这是 jail 在宿主文件系统中实际所在的位置。一个好的选择可以是 ***/usr/jail/jailname***，其中 jailname 是标识该 jail 的主机名。***/usr/*** 文件系统通常有足够空间容纳 jail 文件系统；对于***完整*** jail，这实质上会复制 DragonFly 基本系统默认安装中的每个文件。

------------------------------------------------------------------------

**(2)**

该命令会用必要的二进制文件、库、手册页等填充选作 jail 物理位置的目录子树。一切都按典型的 DragonFly 方式完成——先构建/编译所有内容，再安装到目标路径。

------------------------------------------------------------------------

**(3)**

`make` 的 distribution 目标会安装每个所需的配置文件。简言之，它把 ***/usr/src/etc/*** 中每个可安装文件安装到 jail 环境的 ***/etc*** 目录：***$D/etc/***。

------------------------------------------------------------------------

安装 jail 后，可以使用 [jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 工具启动它。[jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 工具接受四个必需参数，具体说明见该手册页。也可以指定其他参数，例如以特定用户的凭据运行处于 jail 中的进程。命令参数取决于 jail 类型；对于虚拟系统，***/etc/rc*** 是个好选择，因为它会复制真实 DragonFly 系统的启动序列。对于服务 jail，则取决于将在 jail 内运行的服务或应用。

jail 常在启动时启动，DragonFly 的 rc 机制提供了一种简便方法。

------------------------------------------------------------------------

应在 [rc.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.conf&section=5) 文件中添加开机时要启动的 jail 列表：

```ini,label=ini
jail_enable="YES"   # 设为 NO 可禁用所有 jail 的启动
jail_list="www"     # 以空格分隔的 jail 名称列表
#
```

------------------------------------------------------------------------

对于 ***jail_list*** 中列出的每个 jail，应添加一组描述该特定 jail 的 [rc.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.conf&section=5) 设置：

```ini,label=ini
jail_www_rootdir="/usr/jail/www"     # jail 的根目录
jail_www_hostname="www.example.org"  # jail 的主机名
jail_www_ip="192.168.0.10"           # jail 的 IP 地址
#
```

在 [rc.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.conf&section=5) 中配置的 jail 默认启动时会运行 jail 的 ***/etc/rc*** 脚本，它假定 jail 是完整的虚拟系统。对于服务 jail，应适当设置 ***jail_jailname_exec_start*** 选项，更改默认启动命令。

**注意：** 完整可用选项列表请参见 [rc.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.conf&section=5) 手册页。

如果 ***rc.conf*** 中存在某个 jail 的条目，可以用 ***/etc/rc.d/jail*** 脚本手动启动或停止该 jail：

```sh,label=sh
# /etc/rc.d/jail start www
# /etc/rc.d/jail stop www
```

------------------------------------------------------------------------

目前尚无干净关闭 [jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 的方法。这是因为通常用于完成干净系统关机的命令不能在 jail 内使用。关闭 jail 的最佳方法是在 jail 本身内部运行以下命令，或从 jail 外部使用 [jexec(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jexec&section=8) 工具运行：

```sh,label=sh
# sh /etc/rc.shutdown
```

更多信息见 [jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 手册页。

------------------------------------------------------------------------

## 微调与管理 {#微调与管理}

可以为任何 jail 设置若干选项，也有多种方式把宿主 DragonFly 系统与 jail 组合起来，构建更高层次的应用。本节介绍一些选项，可用于调整 jail 安装后的行为与安全限制。

## DragonFly 中用于 jail 调优的系统工具 {#dragonfly-中用于-jail-调优的系统工具}

jail 配置的微调主要通过设置 [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 变量完成。sysctl 有一个特殊的子树，作为组织所有相关选项的基础：DragonFly 内核选项的 ***security.jail.*\*** 层级。以下是主要的 jail 相关 sysctl 及其默认值。名称应当不言自明；如需更多信息，请参阅 [jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 与 [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 手册页。

> **译者注：** 原文此处写作 `securityjail`，按 sysctl 命名规则应为 `security.jail.*`。

- jail.set_hostname_allowed: 1

- jail.socket_unixiproute_only: 1

- jail.sysvipc_allowed: 0

- jail.enforce_statfs: 2

- jail.allow_raw_sockets: 0

- jail.chflags_allowed: 0

- jail.jailed: 0

宿主系统的系统管理员可以使用这些变量增加或移除默认施加于 root 用户的部分限制。注意，有些限制无法移除。root 用户不得在 [jail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jail&section=8) 内挂载或卸载文件系统。jail 内的 root 不得设置防火墙规则，也不得执行许多其他需要修改内核数据的系统管理任务，例如设置内核的 securelevel。

------------------------------------------------------------------------

DragonFly 基本系统包含一组基础工具，用于查看活动 jail 的信息，以及附加到 jail 中执行管理命令。[jls(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jls&section=8) 与 [jexec(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jexec&section=8) 命令是 DragonFly 基本系统的一部分，可用于执行以下简单任务：

- 打印活动 jail 列表及其对应的 jail 标识符（JID）、IP 地址、主机名与路径。

- 从宿主系统附加到运行中的 jail，并在 jail 内运行命令或在 jail 本身内部执行管理任务。当 root 用户希望干净地关闭 jail 时，这尤其有用。[jexec(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=jexec&section=8) 工具也可以用于在 jail 中启动 shell，以便在其中执行管理任务；例如：

```sh,label=sh
        # jexec 1 tcsh
```

  ***由 Matteo Riondato 撰写；Dario Banno 为 DragonFly 更新。***
