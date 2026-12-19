+++
title = "memcached"
template = "page.html"
weight = 31
date = 2026-07-03T20:11:33+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/database-services/memcached.md"
nav_key = "openbsd/networking-and-daemons/services/database-services/memcached"
edit_path = "networking-and-daemons/services/database-services/memcached.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "Redis", path = "@/openbsd/networking-and-daemons/services/database-services/redis.md" }
next = { title = "目录服务", path = "@/openbsd/networking-and-daemons/services/directory-services/_index.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "memcached\nmemcached { memcached} 概述 { 概述} memcached 是高性能内存键值存储，主要用于缓存数据，以减轻动态 Web 应用中数据库的负载与延迟。它提供简单的 TCP 协议来设置和获取短期有效的值，常被 Django、Rails、PHP 等框架使用。 memcached 可通过 OpenBSD 的软件包系统安装，并通过 管理服务。 与 Redis 不同，memcached 不支持持久化，仅支持非常简单的键值操作。 安装 { 安装} 通过软件包系统安装 memcached： 此命令会安装： /usr/local/bin/memcached ——守护进程 /etc/rc.d/memcached —— 控制脚本 配置 { 配置} memcached 通常通过命令行选项配置。这些选项可通过编辑 flags 持久化设置： 常用选项： ——分配 64 MB 内存 ——仅绑定到 localhost ——默认 TCP 端口 应用更改： 测试基本用法 { 测试基本用法} 使用 客户端测试 memcached： 键在指定的 TTL（秒）后过期。 退出： 配合客户端使用 { 配合客户端使用} memcached 受多种编程语言支持。示例： PHP： 或 扩展 Python： 或 Ruby： gem Python 使用示例： 安全注意事项 { 安全注意事项} memcached 不\nmemcached {#memcached}\n概述 {#概述}\n安装 {#安装}\npkg_add memcached\n配置 {#配置}\nrcctl set memcached flags \"-m 64 -l 127.0.0.1 -p 11211\"\nrcctl enable memcached\nrcctl start memcached\n测试基本用法 {#测试基本用法}\n配合客户端使用 {#配合客户端使用}\n安全注意事项 {#安全注意事项}\nrcctl set memcached flags \"-m 128 -l 192.0.2.1 -p 11211\"\npfctl -f /etc/pf.conf\nrcctl restart memcached\n服务管理 {#服务管理}\nrcctl enable memcached\nrcctl start memcached\nrcctl stop memcached\nrcctl restart memcached\nrcctl check memcached\n日志 {#日志}\ntail -f /var/log/daemon\nrcctl set memcached flags \"-m 64 -v\"\nrcctl restart memcached\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# memcached {#memcached}

## 概述 {#概述}

**memcached** 是高性能内存键值存储，主要用于缓存数据，以减轻动态 Web 应用中数据库的负载与延迟。它提供简单的 TCP 协议来设置和获取短期有效的值，常被 Django、Rails、PHP 等框架使用。

memcached 可通过 OpenBSD 的软件包系统安装，并通过 `rcctl(8)` 管理服务。

与 Redis 不同，memcached 不支持持久化，仅支持非常简单的键值操作。

## 安装 {#安装}

通过软件包系统安装 memcached：

```sh,label=sh
# pkg_add memcached
```

此命令会安装：

- **/usr/local/bin/memcached**——守护进程
- **/etc/rc.d/memcached**——`rcctl` 控制脚本

## 配置 {#配置}

memcached 通常通过命令行选项配置。这些选项可通过编辑 `rcctl` flags 持久化设置：

```sh,label=sh
# rcctl set memcached flags "-m 64 -l 127.0.0.1 -p 11211"
```

常用选项：

- `-m 64`——分配 64 MB 内存
- `-l 127.0.0.1`——仅绑定到 localhost
- `-p 11211`——默认 TCP 端口

应用更改：

```sh,label=sh
# rcctl enable memcached
# rcctl start memcached
```

## 测试基本用法 {#测试基本用法}

使用 `telnet(1)` 客户端测试 memcached：

```sh,label=sh
$ telnet localhost 11211
Trying 127.0.0.1...
Connected to localhost.
set testkey 0 300 5
hello
STORED
get testkey
VALUE testkey 0 5
hello
END
```

- `set <key> <flags> <ttl> <bytes>`
- `get <key>`

键在指定的 TTL（秒）后过期。

退出：

```
quit
```

## 配合客户端使用 {#配合客户端使用}

memcached 受多种编程语言支持。示例：

- PHP：`memcached` 或 `memcache` 扩展
- Python：`python3-memcached` 或 `pymemcache`
- Ruby：`dalli` gem

Python 使用示例：

```python,label=python
import memcache
mc = memcache.Client(['127.0.0.1:11211'])
mc.set('greeting', 'hello', time=300)
print(mc.get('greeting'))
```

## 安全注意事项 {#安全注意事项}

memcached **不支持认证与 TLS**，只能在受信任的网络中运行。

默认应绑定到 `127.0.0.1`。若必须远程访问：

1. 调整 flags：

```sh,label=sh
# rcctl set memcached flags "-m 128 -l 192.0.2.1 -p 11211"
```

2. 用 `pf(4)` 限制访问：

```pf,label=pf
pass in on $int_if proto tcp from 192.0.2.0/24 to port 11211
block in on $int_if proto tcp from any to port 11211
```

3. 重新加载 `pf` 并重启 memcached：

```sh,label=sh
# pfctl -f /etc/pf.conf
# rcctl restart memcached
```

切勿将 memcached 暴露到公共互联网。

## 服务管理 {#服务管理}

启动并设置开机自启：

```sh,label=sh
# rcctl enable memcached
# rcctl start memcached
```

停止或重启：

```sh,label=sh
# rcctl stop memcached
# rcctl restart memcached
```

查看状态：

```sh,label=sh
# rcctl check memcached
```

## 日志 {#日志}

memcached 将日志记录到 syslog。查看日志：

```sh,label=sh
# tail -f /var/log/daemon
```

要提高详细程度，可在 flags 中添加 `-v` 或 `-vv`：

```sh,label=sh
# rcctl set memcached flags "-m 64 -v"
# rcctl restart memcached
```
