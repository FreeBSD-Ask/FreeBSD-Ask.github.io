+++
title = "网络"
template = "page.html"
weight = 7
date = 2026-07-04T00:39:11+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/install-and-configure/networking.md"
nav_key = "openbsd/install-and-configure/networking"
edit_path = "install-and-configure/networking.md"
updated = "2026-07-04T00:39:11+08:00"
prev = { title = "X Window System", path = "@/openbsd/install-and-configure/x11.md" }
next = { title = "系统配置", path = "@/openbsd/install-and-configure/system-configuration.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "网络\n网络 { 网络} 概述 { 概述} OpenBSD 提供灵活而安全的框架来配置与管理网络接口。本章讲解如何配置有线与无线网络、IPv4 与 IPv6 地址、DNS 解析、路由、网桥与 trunk，并涵盖诊断工具与安全实践。所有配置都通过 OpenBSD 原生的文件与工具完成，例如 、 、 与 。 网络接口基础 { 网络接口基础} 每个网络接口按驱动名加单元号命名，例如首个 Intel 千兆以太网接口为 ，Intel 无线设备为 。显示所有接口（包括未激活的接口）： 查看指定接口的状态： 根据检测到的硬件列出可用网络接口，可查看系统启动信息： 部分无线设备的固件未包含在基本系统中。用 安装所需固件： 配置有线接口 { 配置有线接口} 网络接口配置通过 /etc/hostname.if 文件持久化，其中 对应接口名（例如 ）。 使用 DHCP： 配置静态 IP 地址： 网关地址必须在所配置的子网内可达。 手动启用接口： 应用配置改动： 这些命令需要 root 权限。 配置接口别名 { 配置接口别名} 接口别名 允许为一个网络接口分配多个 IP 地址，在许多场景下有用，包括： 让多个服务绑定到不同 IP 运行虚拟主机 出于组织或策略目的分离流量 别名可与主地址处于同一子网，也可处于完全不同的子网。别名处于 同一子网 时，子网掩码必须设为 ，以免出现意外的路由行为。别名属于 不同子网 时，\n网络 {#网络}\n概述 {#概述}\n网络接口基础 {#网络接口基础}\nifconfig -a\nifconfig em0\ndmesg | grep -E '^[a-z]+[0-9]+.*(Ethernet|wireless|network)'\nfw_update\n配置有线接口 {#配置有线接口}\necho dhcp > /etc/hostname.em0\ncat /etc/hostname.em0\nifconfig em0 up\nsh /etc/netstart em0\n配置接口别名 {#配置接口别名}\n示例：同一子网内的多个别名 {#示例-同一子网内的多个别名}\nsh /etc/netstart re0\n示例：不同子网的别名 {#示例-不同子网的别名}\n查看别名 {#查看别名}\nifconfig -A\n无线网络 {#无线网络}\necho \"nwid mynetwork\" > /etc/hostname.iwn0\nsh /etc/netstart iwn0\necho 'nwid mynetwork wpakey \"mypassword\"' > /etc/hostname.iwn0\nifconfig iwn0 up\nifconfig iwn0 scan\n主机名与 DNS 解析 {#主机名与-dns-解析}\ncat /etc/hosts\nchflags schg /etc/resolv.conf\n路由与默认网关 {#路由与默认网关}\nnetstat -rn\nnetstat -rn -f inet6\nroute add default 192.168.1.1\nroute delete default\nIPv6 配置 {#ipv6-配置}\necho 'inet6 autoconf' > /etc/hostname.em0\nping6 -c 3 openbsd.org\ntraceroute6 openbsd.org\nping6 ff02::1%iwn0\n网桥与接口聚合 {#网桥与接口聚合}\ncat /etc/hostname.bridge0\ncat /etc/hostname.em0\ncat /etc/hostname.em1\ncat /etc/hostname.trunk0\nifconfig em0 media\n网络诊断 {#网络诊断}\nping 1.1.1.1\nping openbsd.org\nhost openbsd.org\narp -a\ntraceroute openbsd.org\nifconfig iwn0\nifconfig iwn0 scan\nping6 ff02::1%iwn0\ntcpdump -i em0\n安全的网络实践 {#安全的网络实践}\nfw_update\ncat /etc/pf.conf\nrcctl enable pf\npfctl -f /etc/pf.conf\npfctl -e\ntcpdump -n -e -ttt -i pflog0\nVLAN 配置 {#vlan-配置}\ncat /etc/hostname.vlan0\n本地 DNS 缓存 {#本地-dns-缓存}\nrcctl enable unbound\nrcctl start unbound\n性能调优 {#性能调优}\nifconfig em0 mtu 9000\nifconfig em0 -tso\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# 网络 {#网络}

## 概述 {#概述}

OpenBSD 提供灵活而安全的框架来配置与管理网络接口。本章讲解如何配置有线与无线网络、IPv4 与 IPv6 地址、DNS 解析、路由、网桥与 trunk，并涵盖诊断工具与安全实践。所有配置都通过 OpenBSD 原生的文件与工具完成，例如 `ifconfig(8)`、`hostname.if(5)`、`dhclient(8)` 与 `pf(4)`。

## 网络接口基础 {#网络接口基础}

每个网络接口按驱动名加单元号命名，例如首个 Intel 千兆以太网接口为 `em0`，Intel 无线设备为 `iwn0`。显示所有接口（包括未激活的接口）：

```sh,label=sh
# ifconfig -a
```

查看指定接口的状态：

```sh,label=sh
# ifconfig em0
```

根据检测到的硬件列出可用网络接口，可查看系统启动信息：

```sh,label=sh
# dmesg | grep -E '^[a-z]+[0-9]+.*(Ethernet|wireless|network)'
```

部分无线设备的固件未包含在基本系统中。用 `fw_update(8)` 安装所需固件：

```
# fw_update
```

## 配置有线接口 {#配置有线接口}

网络接口配置通过 **/etc/hostname.if** 文件持久化，其中 `if` 对应接口名（例如 `em0`）。

使用 DHCP：

```sh,label=sh
# echo dhcp > /etc/hostname.em0
```

配置静态 IP 地址：

```sh,label=sh
# cat /etc/hostname.em0
inet 192.168.1.100 255.255.255.0 192.168.1.1
```

网关地址必须在所配置的子网内可达。

手动启用接口：

```sh,label=sh
# ifconfig em0 up
```

应用配置改动：

```
# sh /etc/netstart em0
```

这些命令需要 root 权限。

### 配置接口别名 {#配置接口别名}

**接口别名**允许为一个网络接口分配多个 IP 地址，在许多场景下有用，包括：

- 让多个服务绑定到不同 IP
- 运行虚拟主机
- 出于组织或策略目的分离流量

别名可与主地址处于同一子网，也可处于完全不同的子网。别名处于**同一子网**时，子网掩码必须设为 `255.255.255.255`，以免出现意外的路由行为。别名属于**不同子网**时，必须指定该子网的正确子网掩码，且多数情况下需要显式添加路由才能让地址可达。

接口别名在接口的启动文件 **/etc/hostname.if** 中配置，其中 *if* 是接口名（例如 `em0`、`re0` 或 `iwn0`）。这些配置在启动时自动应用，或手动用 `sh /etc/netstart` 应用。

#### 示例：同一子网内的多个别名 {#示例-同一子网内的多个别名}

下例中，系统主 IPv4 地址为 **10.0.0.2/24**，另有两个同子网别名：

文件：**/etc/hostname.re0**

```
inet 10.0.0.2 255.255.255.0
inet alias 10.0.0.3 255.255.255.255
inet alias 10.0.0.4 255.255.255.255
```

立即生效：

```sh,label=sh
# sh /etc/netstart re0
```

#### 示例：不同子网的别名 {#示例-不同子网的别名}

若要从不同网段添加别名，子网掩码必须与该网段匹配。例如，在 **192.168.100.0/24** 子网中添加别名：

```
inet 10.0.0.2 255.255.255.0
inet alias 192.168.100.10 255.255.255.0
```

此时 OpenBSD 不会自动为新子网添加路由。需要时，必须在 **/etc/mygate** 中定义静态路由，或用 `route(8)` 设置。

#### 查看别名 {#查看别名}

默认情况下，`ifconfig(8)` 只显示每个接口的主地址。要查看所有已配置地址（包括别名），使用 `-A` 选项：

```sh,label=sh
# ifconfig -A
```

此命令会显示每个接口的所有 IPv4 与 IPv6 地址，包括别名。

## 无线网络 {#无线网络}

连接开放网络：

```sh,label=sh
# echo "nwid mynetwork" > /etc/hostname.iwn0
# sh /etc/netstart iwn0
```

连接 WPA2 加密网络：

```sh,label=sh
# echo 'nwid mynetwork wpakey "mypassword"' > /etc/hostname.iwn0
```

`wpakey` 含特殊字符时需加引号。

连接多个接入点或配置其他参数：

```
join mynetwork wpakey mypassword
dhcp
```

扫描可用网络：

```sh,label=sh
# ifconfig iwn0 up
# ifconfig iwn0 scan
```

WPA3 支持仅限 `iwm(4)` 与 `athn(4)` 等驱动在兼容硬件上使用。详见相关驱动手册页。

## 主机名与 DNS 解析 {#主机名与-dns-解析}

在 **/etc/myname** 中设置系统主机名：

```
myhostname.example.net
```

在 **/etc/resolv.conf** 中配置 DNS 服务器：

```
search example.net
nameserver 9.9.9.9
nameserver 2620:fe::fe
```

指定 IPv6 名称服务器时，确保具备 IPv6 连通性。

本地解析主机名：

```sh,label=sh
# cat /etc/hosts
127.0.0.1    localhost
192.168.1.1  gw.example.net gw
```

默认情况下，`dhclient(8)` 会覆盖 **/etc/resolv.conf**。要阻止覆盖：

```
# chflags schg /etc/resolv.conf
```

**警告：** 使用 `schg` 会阻止动态更新，不适合移动或动态环境。可改用 `dhclient.conf(5)` 自定义。

## 路由与默认网关 {#路由与默认网关}

查看路由表：

```
# netstat -rn
# netstat -rn -f inet6
```

添加默认路由：

```
# route add default 192.168.1.1
```

删除默认路由：

```
# route delete default
```

静态配置下，将默认网关写入 **/etc/hostname.if** 以持久化。更复杂的路由：

```
!/sbin/route add -inet6 default 2001:db8::1
```

`!` 前缀表示在接口配置完成后执行该命令。

## IPv6 配置 {#ipv6-配置}

通过 SLAAC 使用自动 IPv6 地址：

```sh,label=sh
# echo 'inet6 autoconf' > /etc/hostname.em0
```

启用隐私扩展（临时地址）：

```
inet6 autoconfprivacy
```

禁用 SLAAC：

```
inet6 -autoconf
```

静态 IPv6 配置：

```
inet6 2001:db8::100 64
!/sbin/route add -inet6 default 2001:db8::1
```

测试 IPv6 连通性：

```
# ping6 -c 3 openbsd.org
# traceroute6 openbsd.org
```

通过链路本地地址发现本地主机：

```
# ping6 ff02::1%iwn0
```

## 网桥与接口聚合 {#网桥与接口聚合}

创建网桥：

```sh,label=sh
# cat /etc/hostname.bridge0
add em0
add em1
up
```

配置成员接口：

```sh,label=sh
# cat /etc/hostname.em0
up media 1000baseT mediaopt full-duplex

# cat /etc/hostname.em1
up media 1000baseT mediaopt full-duplex
```

创建链路聚合（LACP）trunk：

```sh,label=sh
# cat /etc/hostname.trunk0
trunkproto lacp trunkport em0 trunkport em1
inet 192.168.1.2 255.255.255.0 192.168.1.1
```

**注意：** 交换机必须支持 LACP 或生成树协议。查看支持的介质类型：

```sh,label=sh
# ifconfig em0 media
```

## 网络诊断 {#网络诊断}

测试基本连通性：

```
# ping 1.1.1.1
# ping openbsd.org
```

测试 DNS：

```
# host openbsd.org
```

查看 ARP 表：

```
# arp -a
```

追踪网络路径：

```
# traceroute openbsd.org
```

查看无线信号强度：

```sh,label=sh
# ifconfig iwn0
```

查看可用无线网络：

```sh,label=sh
# ifconfig iwn0 scan
```

发送 IPv6 多播 ping：

```
# ping6 ff02::1%iwn0
```

抓包：

```
# tcpdump -i em0
```

`tcpdump` 需要 root 权限。

## 安全的网络实践 {#安全的网络实践}

保持固件最新：

```
# fw_update
```

避免连接不安全的网络。使用强 WPA2 或 WPA3 口令。

启用基本防火墙：

```sh,label=sh
# cat /etc/pf.conf
set block-policy drop
block all
pass out all keep state
pass in on em0 proto tcp to port 22 keep state
```

启用并加载防火墙：

```sh,label=sh
# rcctl enable pf
# pfctl -f /etc/pf.conf
# pfctl -e
```

查看被阻止的流量：

```
# tcpdump -n -e -ttt -i pflog0
```

## VLAN 配置 {#vlan-配置}

配置 VLAN 接口：

```sh,label=sh
# cat /etc/hostname.vlan0
vnetid 10 parent em0
inet 192.168.10.100 255.255.255.0 192.168.10.1
```

确保连接到 `em0` 的交换机端口配置为 trunk，且支持 VLAN ID 10。

## 本地 DNS 缓存 {#本地-dns-缓存}

用 `unbound(8)` 启用本地 DNS 缓存：

```sh,label=sh
# rcctl enable unbound
# rcctl start unbound
```

将 **/etc/resolv.conf** 中的名称服务器设为 **127.0.0.1**。

## 性能调优 {#性能调优}

设置最大传输单元（MTU）：

```sh,label=sh
# ifconfig em0 mtu 9000
```

禁用 TCP 分段卸载（TSO）等功能：

```sh,label=sh
# ifconfig em0 -tso
```

其他可调选项参见 `ifconfig(8)`。
