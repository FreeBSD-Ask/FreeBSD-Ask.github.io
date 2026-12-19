+++
title = "slaacd"
template = "page.html"
weight = 57
date = 2026-07-03T20:11:33+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/networking-services/slaacd.md"
nav_key = "openbsd/networking-and-daemons/services/networking-services/slaacd"
edit_path = "networking-and-daemons/services/networking-services/slaacd.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "DHCP", path = "@/openbsd/networking-and-daemons/services/networking-services/dhcp.md" }
next = { title = "Web 服务", path = "@/openbsd/networking-and-daemons/services/web-services/_index.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "slaacd\nslaacd { slaacd} 概述 { 概述} OpenBSD 原生支持 无状态地址自动配置（SLAAC） ，详见 RFC 4862。SLAAC 允许 IPv6 主机根据本地路由器发送的路由通告（RA）自动配置地址。此机制无需集中式 DHCPv6 基础设施，是 OpenBSD 客户端 IPv6 配置的默认方式。 守护进程负责接收这些通告，并据此配置 IPv6 地址、路由与解析器设置。 在典型的 OpenBSD 网络中， 与 配合使用，后者在服务器或路由器一侧提供路由通告。 OpenBSD 中的 DHCP 与自动配置组件 { openbsd 中的 dhcp 与自动配置组件} 下表汇总 OpenBSD 上用于 DHCP 与自动配置的主要组件，涵盖 IPv4 与 IPv6 支持： 组件 角色 IP 版本 是否在基本系统中 用途 DHCP 客户端 IPv4 ✔ 从 DHCP 服务器获取 IPv4 地址与 DNS DHCP 服务器 IPv4 ✔ 向客户端分配 IPv4 地址与配置 SLAAC 客户端守护进程 IPv6 ✔ 接收 RA 消息并配置接口 路由通告守护进程 IPv6 ✔ 广播 IPv6 前缀与路由信息 DHCPv6 服务器（来自 ports） IPv6 ✘ 提供有状态 IPv6 配置（很少需要） 对大多数 IPv6 网络而言， 与 已足够，无需第三方软件。 使用 slaacd(\nslaacd {#slaacd}\n概述 {#概述}\nOpenBSD 中的 DHCP 与自动配置组件 {#openbsd-中的-dhcp-与自动配置组件}\n使用 slaacd(8) 配置 SLAAC {#使用-slaacd-8-配置-slaac}\n在接口上启用 SLAAC {#在接口上启用-slaac}\necho \"inet6 autoconf\" > /etc/hostname.em0\nsh /etc/netstart em0\n运行时管理 slaacd {#运行时管理-slaacd}\nrcctl enable slaacd\nrcctl start slaacd\nrcctl check slaacd\nrcctl restart slaacd\ntail -f /var/log/messages\n查看已分配的 IPv6 地址 {#查看已分配的-ipv6-地址}\n通过 RDNSS 配置 DNS {#通过-rdnss-配置-dns}\nchflags noschg /etc/resolv.conf\n通告 IPv6 前缀 {#通告-ipv6-前缀}\n在接口上禁用 SLAAC {#在接口上禁用-slaac}\nrm /etc/hostname.em0\necho \"inet6 2001:db8::123 255.255.255.0\" > /etc/hostname.em0\nsh /etc/netstart em0\n排障 {#排障}\n确认接口地址 {#确认接口地址}\n监控路由通告 {#监控路由通告}\ntcpdump -i em0 icmp6\n验证 DNS 配置 {#验证-dns-配置}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# slaacd {#slaacd}

## 概述 {#概述}

OpenBSD 原生支持 **无状态地址自动配置（SLAAC）**，详见 [RFC 4862](https://datatracker.ietf.org/doc/html/rfc4862)。SLAAC 允许 IPv6 主机根据本地路由器发送的路由通告（RA）自动配置地址。此机制无需集中式 DHCPv6 基础设施，是 OpenBSD 客户端 IPv6 配置的默认方式。

`slaacd(8)` 守护进程负责接收这些通告，并据此配置 IPv6 地址、路由与解析器设置。

在典型的 OpenBSD 网络中，`slaacd(8)` 与 [`rad(8)`](@/openbsd/networking-and-daemons/services/networking-services/rad.md) 配合使用，后者在服务器或路由器一侧提供路由通告。

## OpenBSD 中的 DHCP 与自动配置组件 {#openbsd-中的-dhcp-与自动配置组件}

下表汇总 OpenBSD 上用于 DHCP 与自动配置的主要组件，涵盖 IPv4 与 IPv6 支持：

| 组件 | 角色 | IP 版本 | 是否在基本系统中 | 用途 |
| --- | --- | --- | --- | --- |
| `dhclient(8)` | DHCP 客户端 | IPv4 | ✔ | 从 DHCP 服务器获取 IPv4 地址与 DNS |
| `dhcpd(8)` | DHCP 服务器 | IPv4 | ✔ | 向客户端分配 IPv4 地址与配置 |
| `slaacd(8)` | SLAAC 客户端守护进程 | IPv6 | ✔ | 接收 RA 消息并配置接口 |
| [`rad(8)`](@/openbsd/networking-and-daemons/services/networking-services/rad.md) | 路由通告守护进程 | IPv6 | ✔ | 广播 IPv6 前缀与路由信息 |
| `dhcp6s` | DHCPv6 服务器（来自 ports） | IPv6 | ✘ | 提供有状态 IPv6 配置（很少需要） |

对大多数 IPv6 网络而言，`slaacd(8)` 与 [`rad(8)`](@/openbsd/networking-and-daemons/services/networking-services/rad.md) 已足够，无需第三方软件。

## 使用 slaacd(8) 配置 SLAAC {#使用-slaacd-8-配置-slaac}

`slaacd(8)` 守护进程监听路由通告，并配置：

- IPv6 地址（使用通告的前缀）
- 默认网关
- DNS 解析器设置（若通过 RDNSS 通告）

### 在接口上启用 SLAAC {#在接口上启用-slaac}

要在接口上启用 SLAAC，创建或编辑对应的 **/etc/hostname.if** 文件，内容为：

```
inet6 autoconf
```

例如，在 `em0` 上启用 SLAAC：

```sh,label=sh
# echo "inet6 autoconf" > /etc/hostname.em0
# sh /etc/netstart em0
```

这样 `slaacd(8)` 会自动启动，并应用收到的 IPv6 配置。

### 运行时管理 slaacd {#运行时管理-slaacd}

`slaacd` 虽会为已配置接口自动运行，但也可通过 `rcctl(8)` 显式管理：

```sh,label=sh
# rcctl enable slaacd
# rcctl start slaacd
# rcctl check slaacd
# rcctl restart slaacd
```

查看日志：

```sh,label=sh
# tail -f /var/log/messages
```

## 查看已分配的 IPv6 地址 {#查看已分配的-ipv6-地址}

配置成功后，可用以下命令查看 IPv6 地址：

```sh,label=sh
$ ifconfig em0
```

示例输出：

```
inet6 fe80::1%em0 prefixlen 64 scopeid 0x1
inet6 2001:db8:abcd:1234::123 prefixlen 64 autoconf
```

`autoconf` 关键字表明该地址经由 SLAAC 分配。

## 通过 RDNSS 配置 DNS {#通过-rdnss-配置-dns}

若路由器使用 **递归 DNS 服务器通告（RDNSS）** 通告 DNS 服务器地址，`slaacd(8)` 会将其写入 **/etc/resolv.conf**（前提是该文件可写）。

要允许此行为，确保 **/etc/resolv.conf** 未受系统不可变标志保护：

```sh,label=sh
# chflags noschg /etc/resolv.conf
```

否则 SLAAC 仍会完成，但 DNS 解析可能无法正常工作。

## 通告 IPv6 前缀 {#通告-ipv6-前缀}

SLAAC 要成功，网络上必须存在路由通告。这些通告通常由 `rad(8)` 提供，须运行在默认网关或路由器上。

完整配置细节请参阅 [rad(8)](@/openbsd/networking-and-daemons/services/networking-services/rad.md) 一章。

## 在接口上禁用 SLAAC {#在接口上禁用-slaac}

要禁用 SLAAC，从接口配置文件中移除 `inet6 autoconf` 指令，并重启接口：

```sh,label=sh
# rm /etc/hostname.em0
# echo "inet6 2001:db8::123 255.255.255.0" > /etc/hostname.em0
# sh /etc/netstart em0
```

或者将文件留空，或省略 `autoconf` 关键字，以阻止自动 IPv6 配置。

## 排障 {#排障}

### 确认接口地址 {#确认接口地址}

```sh,label=sh
$ ifconfig em0
```

检查带 `autoconf` 标记的 `inet6` 地址。

### 监控路由通告 {#监控路由通告}

```sh,label=sh
# tcpdump -i em0 icmp6
```

此命令将显示收到的 RA 消息。

### 验证 DNS 配置 {#验证-dns-配置}

```sh,label=sh
$ cat /etc/resolv.conf
$ host openbsd.org
```

若 **resolv.conf** 未反映预期设置，确认 RDNSS 是否正在通告，以及该文件是否受保护。
