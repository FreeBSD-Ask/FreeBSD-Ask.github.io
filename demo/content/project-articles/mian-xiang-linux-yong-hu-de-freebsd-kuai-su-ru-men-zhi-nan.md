+++
title = "面向 Linux® 用户的 FreeBSD 快速入门指南"
template = "page.html"
weight = 17
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/mian-xiang-linux-yong-hu-de-freebsd-kuai-su-ru-men-zhi-nan.md"
nav_key = "project-articles/mian-xiang-linux-yong-hu-de-freebsd-kuai-su-ru-men-zhi-nan"
edit_path = "mian-xiang-linux-yong-hu-de-freebsd-kuai-su-ru-men-zhi-nan.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "FreeBSD 许可政策", path = "@/project-articles/freebsd-xu-ke-zheng-ce.md" }
next = { title = "FreeBSD 发布工程", path = "@/project-articles/freebsd-fa-bu-gong-cheng.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "面向 Linux® 用户的 FreeBSD 快速入门指南\n面向 Linux® 用户的 FreeBSD 快速入门指南 { 面向 linux® 用户的 freebsd 快速入门指南} 原文：FreeBSD Quickstart Guide for Linux® Users 摘要 { 摘要} 本文旨在让具备中级到高级水平的 Linux® 用户快速熟悉 FreeBSD 的基础知识。 1. 引言 { 1 引言} 本文着重介绍 FreeBSD 与 Linux® 在技术层面的若干差异，便于具备中级到高级水平的 Linux® 用户快速熟悉 FreeBSD 的基础知识。 本文假定 FreeBSD 已经完成安装。安装过程如需帮助，请参阅 FreeBSD 手册中的安装 FreeBSD一章。 2. 默认 Shell { 2 默认 shell} Linux® 用户常常感到意外：Bash 并不是 FreeBSD 的默认 shell。事实上，Bash 并不包含在默认安装之中。FreeBSD 改用兼容 POSIX® 的 sh(1) 作为默认用户 shell。在 FreeBSD 13 及更早版本中， 的默认 shell 是 tcsh(1)；从 FreeBSD 14 起改为 sh(1)。sh(1) 与 Bash 十分相似，但功能集小得多。一般而言，为 sh(1) 编写的 shell 脚本可以在 Bash 中运行，反之则未必成立。 不过，Bash 及其他 shell 可以通过\n面向 Linux® 用户的 FreeBSD 快速入门指南 {#面向-linux®-用户的-freebsd-快速入门指南}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 默认 Shell {#_2-默认-shell}\n3. 软件包与 Ports：在 FreeBSD 中安装软件 {#_3-软件包与-ports-在-freebsd-中安装软件}\n3.1. 软件包 {#_3-1-软件包}\npkg install apache24\n3.2. Ports {#_3-2-ports}\ncd /usr/ports/www/apache24\nmake install clean\ncd /usr/ports/www/apache24\nmake WITH_LDAP=\"YES\" install clean\n4. 系统启动 {#_4-系统启动}\n启用 SSHD\n启用带 SSL 的 Apache\nservice sshd start\nservice apache24 start\nservice sshd onestart\n5. 网络配置 {#_5-网络配置}\n6. 防火墙 {#_6-防火墙}\n7. 更新 FreeBSD {#_7-更新-freebsd}\n8. procfs：消失但未被遗忘 {#_8-procfs-消失但未被遗忘}\nmount /proc\n9. 常用命令 {#_9-常用命令}\n10. 结论 {#_10-结论}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 面向 Linux® 用户的 FreeBSD 快速入门指南 {#面向-linux®-用户的-freebsd-快速入门指南}

- 原文：[FreeBSD Quickstart Guide for Linux® Users](https://docs.freebsd.org/en/articles/linux-users/)

## 摘要 {#摘要}

本文旨在让具备中级到高级水平的 Linux® 用户快速熟悉 FreeBSD 的基础知识。

## 1. 引言 {#_1-引言}

本文着重介绍 FreeBSD 与 Linux® 在技术层面的若干差异，便于具备中级到高级水平的 Linux® 用户快速熟悉 FreeBSD 的基础知识。

本文假定 FreeBSD 已经完成安装。安装过程如需帮助，请参阅 FreeBSD 手册中的[安装 FreeBSD](https://docs.freebsd.org/en/books/handbook/#bsdinstall)一章。

## 2. 默认 Shell {#_2-默认-shell}

Linux® 用户常常感到意外：Bash 并不是 FreeBSD 的默认 shell。事实上，Bash 并不包含在默认安装之中。FreeBSD 改用兼容 POSIX® 的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 作为默认用户 shell。在 FreeBSD 13 及更早版本中，`root` 的默认 shell 是 [tcsh(1)](https://man.freebsd.org/cgi/man.cgi?query=tcsh&sektion=1&format=html)；从 FreeBSD 14 起改为 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html)。[sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 与 Bash 十分相似，但功能集小得多。一般而言，为 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 编写的 shell 脚本可以在 Bash 中运行，反之则未必成立。

不过，Bash 及其他 shell 可以通过 FreeBSD 的[软件包与 Ports 集合](https://docs.freebsd.org/en/books/handbook/#ports)安装。

安装其他 shell 之后，用 [chsh(1)](https://man.freebsd.org/cgi/man.cgi?query=chsh&sektion=1&format=html) 更改用户的默认 shell。建议保持 `root` 用户的默认 shell 不变，因为基础发行版未收录的 shell 会安装到 **/usr/local/bin**。一旦发生故障，**/usr/local/bin** 所在的文件系统可能尚未挂载。此时 `root` 将无法访问自己的默认 shell，也就无法登录并修复问题。

## 3. 软件包与 Ports：在 FreeBSD 中安装软件 {#_3-软件包与-ports-在-freebsd-中安装软件}

FreeBSD 提供两种安装应用程序的方式：二进制软件包，以及从 Ports 编译安装。两种方式各有优点：

**二进制软件包**

- 与编译大型应用相比，安装速度更快。
- 不需要了解如何编译软件。
- 不需要安装编译器。

**Ports**

- 可以自定义安装选项。
- 可以应用自定义补丁。

如果安装应用程序不需要任何定制，安装软件包即可。只要应用需要改动默认选项，就应当改为编译 Port。如有必要，可以用 `make package` 从 Ports 编译出定制的软件包。

所有可用 Ports 与软件包的完整列表见[此处](https://ports.freebsd.org)。

### 3.1. 软件包 {#_3-1-软件包}

软件包是预编译的应用程序，在 FreeBSD 中相当于基于 Debian/Ubuntu 系统的 **.deb** 文件与基于 Red Hat/Fedora 系统的 **.rpm** 文件。软件包用 `pkg` 安装。例如，以下命令安装 Apache 2.4：

```sh,label=sh
# pkg install apache24
```

软件包的更多信息，请参阅 FreeBSD 手册中的[用 pkg 管理二进制软件包](https://docs.freebsd.org/en/books/handbook/#pkgng-intro)一节。

### 3.2. Ports {#_3-2-ports}

FreeBSD Ports 集合是一套由 **Makefile** 与补丁构成的框架，专门为在 FreeBSD 上从源代码安装应用程序而定制。安装某个 Port 时，系统会获取源代码、应用所需的补丁、编译代码，并安装该应用及其所需的依赖。

Ports 集合有时也称 Ports 树，可以用 [Git](https://docs.freebsd.org/en/books/handbook/mirrors/#git) 安装到 **/usr/ports**。安装 Ports 集合的详细说明，见 FreeBSD 手册中的[安装 Ports 集合](https://docs.freebsd.org/en/books/handbook/#ports-using-installation-methods)一节。

要编译某个 Port，先切换到该 Port 的目录，再启动构建过程。以下示例从 Ports 集合安装 Apache 2.4：

```sh,label=sh
# cd /usr/ports/www/apache24
# make install clean
```

用 Ports 安装软件的一大好处是可以自定义安装选项。下面的示例指定同时安装 `mod_ldap` 模块：

```sh,label=sh
# cd /usr/ports/www/apache24
# make WITH_LDAP="YES" install clean
```

更多信息请参阅[使用 Ports 集合](https://docs.freebsd.org/en/books/handbook/#ports-using)。

## 4. 系统启动 {#_4-系统启动}

许多 Linux® 发行版使用 SysV init 系统，FreeBSD 则沿用传统的 BSD 风格 [init(8)](https://man.freebsd.org/cgi/man.cgi?query=init&sektion=8&format=html)。在 BSD 风格的 [init(8)](https://man.freebsd.org/cgi/man.cgi?query=init&sektion=8&format=html) 下，没有运行级别，也不存在 **/etc/inittab** 文件。启动过程改由 [rc(8)](https://man.freebsd.org/cgi/man.cgi?query=rc&sektion=8&format=html) 脚本控制。系统引导时，**/etc/rc** 读取 **/etc/rc.conf** 与 **/etc/defaults/rc.conf**，据此判断应当启动哪些服务。随后，系统运行位于 **/etc/rc.d/** 与 **/usr/local/etc/rc.d/** 的对应服务初始化脚本，把指定的服务启动起来。这些脚本类似 Linux® 系统中 **/etc/init.d/** 下的脚本。

**/etc/rc.d/** 中的脚本面向属于“基础”系统的应用，例如 [cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html)、[sshd(8)](https://man.freebsd.org/cgi/man.cgi?query=sshd&sektion=8&format=html) 与 [syslog(3)](https://man.freebsd.org/cgi/man.cgi?query=syslog&sektion=3&format=html)。**/usr/local/etc/rc.d/** 中的脚本则面向用户安装的应用程序，例如 Apache 与 Squid。

FreeBSD 是按完整操作系统开发的，因此用户安装的应用程序不算“基础”系统的一部分。用户安装的应用程序通常通过[软件包或 Ports](https://docs.freebsd.org/en/books/handbook/#ports-using) 安装。为了与基础系统保持分离，用户安装的应用程序放在 **/usr/local/** 下。因此，用户安装的可执行文件位于 **/usr/local/bin/**，配置文件位于 **/usr/local/etc/**，依此类推。

在 **/etc/rc.conf** 中为某个服务添加条目，即可启用该服务。系统默认值位于 **/etc/defaults/rc.conf**，而 **/etc/rc.conf** 中的设置会覆盖这些默认值。可用条目的更多信息请参阅 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html)。安装附加应用程序时，请查看该应用的安装提示信息，以确定如何启用相关的服务。

以下 **/etc/rc.conf** 条目启用 [sshd(8)](https://man.freebsd.org/cgi/man.cgi?query=sshd&sektion=8&format=html)、启用 Apache 2.4，并指定 Apache 以 SSL 启动。

```ini,label=ini
# 启用 SSHD
sshd_enable="YES"
# 启用带 SSL 的 Apache
apache24_enable="YES"
apache24_flags="-DSSL"
```

服务在 **/etc/rc.conf** 中启用之后，无需重启系统即可启动：

```sh,label=sh
# service sshd start
# service apache24 start
```

如果服务尚未启用，可以在命令行用 `onestart` 启动：

```sh,label=sh
# service sshd onestart
```

## 5. 网络配置 {#_5-网络配置}

Linux® 用通用的 *ethX* 标识符识别网络接口，FreeBSD 则使用驱动名加数字。以下 [ifconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=ifconfig&sektion=8&format=html) 的输出显示两个 Intel® Pro 1000 网络接口（**em0** 与 **em1**）：

```sh,label=sh
% ifconfig
em0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
        options=b<RXCSUM,TXCSUM,VLAN_MTU>
        inet 10.10.10.100 netmask 0xffffff00 broadcast 10.10.10.255
        ether 00:50:56:a7:70:b2
        media: Ethernet autoselect (1000baseTX <full-duplex>)
        status: active
em1: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
        options=b<RXCSUM,TXCSUM,VLAN_MTU>
        inet 192.168.10.222 netmask 0xffffff00 broadcast 192.168.10.255
        ether 00:50:56:a7:03:2b
        media: Ethernet autoselect (1000baseTX <full-duplex>)
        status: active
```

可以用 [ifconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=ifconfig&sektion=8&format=html) 为接口分配 IP 地址。若要在重启后仍然有效，必须把 IP 配置写入 **/etc/rc.conf**。以下 **/etc/rc.conf** 条目指定主机名、IP 地址与默认网关：

```sh,label=sh
hostname="server1.example.com"
ifconfig_em0="inet 10.10.10.100 netmask 255.255.255.0"
defaultrouter="10.10.10.1"
```

若要改为把接口配置为 DHCP，请使用以下条目：

```sh,label=sh
hostname="server1.example.com"
ifconfig_em0="DHCP"
```

## 6. 防火墙 {#_6-防火墙}

FreeBSD 的防火墙不使用 Linux® 的 IPTABLES，而是提供三种内核级防火墙供你选择：

- [PF](https://docs.freebsd.org/en/books/handbook/#firewalls-pf)
- [IPFILTER](https://docs.freebsd.org/en/books/handbook/#firewalls-ipf)
- [IPFW](https://docs.freebsd.org/en/books/handbook/#firewalls-ipfw)

PF 由 OpenBSD 项目开发，随后移植到 FreeBSD。PF 是为替代 IPFILTER 而创建的，语法与 IPFILTER 相近。PF 可以配合 [altq(4)](https://man.freebsd.org/cgi/man.cgi?query=altq&sektion=4&format=html) 提供 QoS 功能。

下面这条 PF 示例条目允许入站 SSH：

```sh,label=sh
pass in on $ext_if inet proto tcp from any to ($ext_if) port 22
```

IPFILTER 是 Darren Reed 开发的防火墙应用。它并非 FreeBSD 专有，已移植到多个操作系统，包括 NetBSD、OpenBSD、SunOS、HP/UX 与 Solaris。

允许入站 SSH 的 IPFILTER 语法为：

```sh,label=sh
pass in on $ext_if proto tcp from any to any port = 22
```

IPFW 是 FreeBSD 开发并维护的防火墙。它可以配合 [dummynet(4)](https://man.freebsd.org/cgi/man.cgi?query=dummynet&sektion=4&format=html) 提供流量整形能力，并模拟不同类型的网络连接。

允许入站 SSH 的 IPFW 语法为：

```sh,label=sh
ipfw add allow tcp from any to me 22 in via $ext_if
```

## 7. 更新 FreeBSD {#_7-更新-freebsd}

更新 FreeBSD 系统有两种方式：从源代码更新，或者二进制更新。

从源代码更新是最繁复的更新方式，但灵活性最高。该过程要把本地的一份 FreeBSD 源代码与 FreeBSD Git 仓库同步。本地源代码同步到最新之后，即可编译新版内核与用户空间。

二进制更新类似于用 `yum` 或 `apt-get` 更新 Linux® 系统。在 FreeBSD 中，可以用 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 获取并安装新的二进制更新。这些更新可以用 [cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html) 定时执行。

> **注意**
>
>用 [cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html) 定时更新时，请在 [crontab(1)](https://man.freebsd.org/cgi/man.cgi?query=crontab&sektion=1&format=html) 中使用 `freebsd-update cron`，以降低大量机器同时拉取更新的可能性：
>
>```sh
>0 3 * * * root /usr/sbin/freebsd-update cron
>```

源代码更新与二进制更新的更多信息，请参阅 FreeBSD 手册中[关于更新的章节](https://docs.freebsd.org/en/books/handbook/#updating-upgrading-freebsdupdate)。

## 8. procfs：消失但未被遗忘 {#_8-procfs-消失但未被遗忘}

在某些 Linux® 发行版中，可以查看 **/proc/sys/net/ipv4/ip_forward** 来判断是否启用了 IP 转发。在 FreeBSD 中则改用 [sysctl(8)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=8&format=html) 查看这一项以及其他系统设置。

例如，用以下命令判断 FreeBSD 系统是否启用了 IP 转发：

```sh,label=sh
% sysctl net.inet.ip.forwarding
net.inet.ip.forwarding: 0
```

用 `-a` 列出全部系统设置：

```sh,label=sh
% sysctl -a | more
```

如果某个应用程序需要 procfs，请把以下条目添加到 **/etc/fstab**：

```sh,label=sh
proc                /proc           procfs  rw,noauto       0       0
```

加入 `noauto` 可以避免 **/proc** 在引导时自动挂载。

要在不重启的情况下挂载该文件系统：

```sh,label=sh
# mount /proc
```

## 9. 常用命令 {#_9-常用命令}

以下是一些常见命令的对应关系：

| Linux® 命令（Red Hat/Debian） | FreeBSD 对应命令 | 用途 |
| ---------------------------- | ---------------- | ---- |
| `yum install package` / `apt-get install package` | `pkg install package` | 从远程仓库安装软件包 |
| `rpm -ivh package` / `dpkg -i package` | `pkg add package` | 安装本地软件包 |
| `rpm -qa` / `dpkg -l` | `pkg info` | 列出已安装的软件包 |
| `lspci` | `pciconf` | 列出 PCI 设备 |
| `lsmod` | `kldstat` | 列出已加载的内核模块 |
| `modprobe` | `kldload` / `kldunload` | 加载或卸载内核模块 |
| `strace` | `truss` | 跟踪系统调用 |

## 10. 结论 {#_10-结论}

本文对 FreeBSD 作了概要介绍。这些主题的深入内容，以及本文未涉及的许多主题，请参阅 [FreeBSD 手册](https://docs.freebsd.org/en/books/handbook/)。
