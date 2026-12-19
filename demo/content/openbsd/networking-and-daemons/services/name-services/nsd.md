+++
title = "NSD"
template = "page.html"
weight = 51
date = 2026-07-03T20:11:33+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/name-services/nsd.md"
nav_key = "openbsd/networking-and-daemons/services/name-services/nsd"
edit_path = "networking-and-daemons/services/name-services/nsd.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "Unbound", path = "@/openbsd/networking-and-daemons/services/name-services/unbound.md" }
next = { title = "BIND", path = "@/openbsd/networking-and-daemons/services/name-services/bind.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "NSD\nNSD { nsd} 概述 { 概述} 是由 NLnet Labs 开发的高性能权威 DNS 服务器，内置于 OpenBSD 基本系统。该服务器专用于安全、高效地提供 DNS 区域服务，不支持递归查询。 负责为客户端执行 DNS 解析，而 只应答其显式配置所服务的域的查询。 本章介绍如何在 OpenBSD 上配置与管理 ，以便向公众或内部网络提供 DNS 区域服务。 DNS 服务对比 { dns 服务对比} 要理解 在 OpenBSD DNS 生态中的定位，可参考下表： 特性 （BIND） 用途 解析器 权威服务器 两者皆可 是否包含于 OpenBSD 基本系统 是 是 否 递归解析 是 否 是 权威服务器 否 是 是 DNSSEC 校验 是 否（仅提供 DNSSEC 数据） 是 DNS over TLS 支持 是 否 是 复杂度 低 低 高 使用场景 客户端系统 托管区域 混合环境 安装 { 安装} 包含于 OpenBSD 7.8 基本系统，无需额外安装软件包。 开机启用 ： 启动守护进程： 主配置目录为 /var/nsd 。配置文件存放于： 区域文件通常存放于： 配置 { 配置} 基础配置文件 { 基础配置文件} 下面是域 的最小配置示例： 段定义守护进程级选项， 段定义每个待服务的域。 在 /var/nsd/etc/nsd.conf 创建该文件后，测试配置： 区域文件格式 {\nNSD {#nsd}\n概述 {#概述}\nDNS 服务对比 {#dns-服务对比}\n安装 {#安装}\nrcctl enable nsd\nrcctl start nsd\n配置 {#配置}\n基础配置文件 {#基础配置文件}\nnsd-checkconf /var/nsd/etc/nsd.conf\n区域文件格式 {#区域文件格式}\n权限 {#权限}\nchown -R _nsd:_nsd /var/nsd\nchmod -R 755 /var/nsd\n区域编译与重载 {#区域编译与重载}\nnsd-control rebuild\nnsd-control reload\nnsd-control status\nNSD 与 DNSSEC {#nsd-与-dnssec}\nldns-signzone example.com.zone Kexample.com.+008+12345.key Kexample.com.+008+12345.private\n控制 NSD {#控制-nsd}\nnsd-control status\nnsd-control reload\nnsd-control addzone example.com /var/nsd/etc/nsd.conf\nnsd-control delzone example.com\nnsd-control-setup\n日志与调试 {#日志与调试}\ntail -f /var/log/daemon\nrcctl restart nsd\n使用示例 {#使用示例}\nnsd-checkconf\nnsd-control rebuild\nrcctl restart nsd\n关键文件与目录汇总 {#关键文件与目录汇总}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# NSD {#nsd}

## 概述 {#概述}

`nsd(8)` 是由 NLnet Labs 开发的高性能权威 DNS 服务器，内置于 OpenBSD 基本系统。该服务器专用于安全、高效地提供 DNS 区域服务，不支持递归查询。`unbound(8)` 负责为客户端执行 DNS 解析，而 `nsd(8)` 只应答其显式配置所服务的域的查询。

本章介绍如何在 OpenBSD 上配置与管理 `nsd(8)`，以便向公众或内部网络提供 DNS 区域服务。

## DNS 服务对比 {#dns-服务对比}

要理解 `nsd(8)` 在 OpenBSD DNS 生态中的定位，可参考下表：

| 特性 | `unbound(8)` | `nsd(8)` | `named(8)`（BIND） |
| --- | --- | --- | --- |
| 用途 | 解析器 | 权威服务器 | 两者皆可 |
| 是否包含于 OpenBSD 基本系统 | 是 | 是 | 否 |
| 递归解析 | 是 | 否 | 是 |
| 权威服务器 | 否 | 是 | 是 |
| DNSSEC 校验 | 是 | 否（仅提供 DNSSEC 数据） | 是 |
| DNS-over-TLS 支持 | 是 | 否 | 是 |
| 复杂度 | 低 | 低 | 高 |
| 使用场景 | 客户端系统 | 托管区域 | 混合环境 |

## 安装 {#安装}

`nsd(8)` 包含于 OpenBSD 7.8 基本系统，无需额外安装软件包。

开机启用 `nsd`：

```sh,label=sh
# rcctl enable nsd
```

启动守护进程：

```sh,label=sh
# rcctl start nsd
```

主配置目录为 **/var/nsd**。配置文件存放于：

```sh,label=sh
/var/nsd/etc/nsd.conf
```

区域文件通常存放于：

```sh,label=sh
/var/nsd/zones/
```

## 配置 {#配置}

### 基础配置文件 {#基础配置文件}

下面是域 `example.com` 的最小配置示例：

```
server:
    hide-version: yes
    ip-address: 192.0.2.1

zone:
    name: "example.com"
    zonefile: "example.com.zone"
```

`server:` 段定义守护进程级选项，`zone:` 段定义每个待服务的域。

在 **/var/nsd/etc/nsd.conf** 创建该文件后，测试配置：

```sh,label=sh
# nsd-checkconf /var/nsd/etc/nsd.conf
```

### 区域文件格式 {#区域文件格式}

区域文件采用标准 BIND 风格语法：

```
$ORIGIN example.com.
$TTL 3600
@   IN  SOA ns1.example.com. hostmaster.example.com. (
        2025080401 ; 序列号
        3600       ; 刷新
        1800       ; 重试
        604800     ; 过期
        86400 )    ; 最小 TTL
    IN  NS  ns1.example.com.
    IN  NS  ns2.example.com.
ns1 IN  A   192.0.2.1
ns2 IN  A   192.0.2.2
www IN  A   192.0.2.100
```

将该文件保存为 **/var/nsd/zones/example.com.zone**。

### 权限 {#权限}

确保属主与权限正确：

```sh,label=sh
# chown -R _nsd:_nsd /var/nsd
# chmod -R 755 /var/nsd
```

## 区域编译与重载 {#区域编译与重载}

`nsd(8)` 提供区域服务前，须先将区域编译为二进制数据库：

```sh,label=sh
# nsd-control rebuild
```

该命令读取配置并编译区域数据。随后重载：

```sh,label=sh
# nsd-control reload
```

查看运行状态：

```sh,label=sh
# nsd-control status
```

## NSD 与 DNSSEC {#nsd-与-dnssec}

`nsd(8)` 不校验 DNSSEC，但可提供已签名的区域数据。签名须在外部完成（例如使用 `ldns-signzone`）。

对区域文件签名的示例：

```sh,label=sh
# ldns-signzone example.com.zone Kexample.com.+008+12345.key Kexample.com.+008+12345.private
```

更新 **nsd.conf** 引用已签名的区域文件，然后照常重建与重载。

## 控制 NSD {#控制-nsd}

使用 `nsd-control(8)` 进行运行时控制：

```sh,label=sh
# nsd-control status
# nsd-control reload
# nsd-control addzone example.com /var/nsd/etc/nsd.conf
# nsd-control delzone example.com
```

`nsd-control` 工具需要控制密钥与证书，使用以下命令创建：

```sh,label=sh
# nsd-control-setup
```

该命令生成 **/var/nsd/etc/nsd_control.key** 与 `.pem` 文件。

## 日志与调试 {#日志与调试}

日志通过 `syslog(3)` 发送至 `daemon` 设施。查看日志：

```sh,label=sh
# tail -f /var/log/daemon
```

调试时提高详细级别：

```
server:
    verbosity: 2
```

然后重启服务：

```sh,label=sh
# rcctl restart nsd
```

## 使用示例 {#使用示例}

提供域 `example.com` 服务：

1. 将区域文件放在 **/var/nsd/zones/example.com.zone**
2. 在 **/var/nsd/etc/nsd.conf** 中添加配置
3. 执行：

```sh,label=sh
# nsd-checkconf
# nsd-control rebuild
# rcctl restart nsd
```

验证：

```sh,label=sh
$ drill @192.0.2.1 www.example.com
```

## 关键文件与目录汇总 {#关键文件与目录汇总}

| 文件/目录 | 说明 |
| --- | --- |
| **/var/nsd/etc/nsd.conf** | NSD 配置文件 |
| **/var/nsd/zones/** | 区域数据文件 |
| **/var/nsd/db/nsd.db** | 编译后的二进制区域数据库 |
| **/var/nsd/run/nsd.pid** | `nsd(8)` 的 PID 文件 |
| `/var/nsd/etc/nsd_control.*` | `nsd-control` 的 TLS 密钥与证书 |
| **/var/log/daemon** | 经 syslog 输出的日志 |
