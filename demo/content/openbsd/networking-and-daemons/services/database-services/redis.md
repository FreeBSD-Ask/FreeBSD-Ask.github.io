+++
title = "Redis"
template = "page.html"
weight = 30
date = 2026-07-03T20:11:33+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/database-services/redis.md"
nav_key = "openbsd/networking-and-daemons/services/database-services/redis"
edit_path = "networking-and-daemons/services/database-services/redis.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "PostgreSQL", path = "@/openbsd/networking-and-daemons/services/database-services/postgresql.md" }
next = { title = "memcached", path = "@/openbsd/networking-and-daemons/services/database-services/memcached.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Redis\nRedis { redis} 概述 { 概述} Redis 是内存键值存储，专为高性能、低延迟设计，支持字符串、哈希、集合、有序集合、流等多种数据结构。它支持可选的磁盘持久化、复制与 Lua 脚本。 Redis 常用于缓存、消息传递、任务队列与临时数据存储。 Redis 未包含在 OpenBSD 基本系统中 ，但可通过软件包获取。Redis 服务器以守护进程（ ）形式运行，由 管理。 安装 { 安装} 安装 Redis 软件包： 此命令会安装： ：主守护进程 ：命令行客户端 默认配置文件 /etc/redis.conf 配置 { 配置} 主配置文件为： 最小化配置示例： 关键选项： ：限制仅监听回环地址 ：默认为 6379 ：设为 以兼容 ：数据持久化的工作目录 ：可选的文件日志（否则记录到 syslog） 若数据目录不存在，则创建： 启用服务 { 启用服务} 启用并启动 Redis： 查看状态： 查看日志： 基本用法 { 基本用法} 使用 Redis 客户端连接： 按 或输入 退出客户端。 持久化 { 持久化} Redis 有两种将数据集保存到磁盘的方式： 1. RDB（快照） ——默认方式，使用 2. AOF（仅追加文件） ——记录每次写操作 在 /etc/redis.conf 中启用 AOF 持久化： 重启 Redis 使其生效： 可从 /var/redis 复制 或 文件进\nRedis {#redis}\n概述 {#概述}\n安装 {#安装}\npkg_add redis\n配置 {#配置}\nmkdir -p /var/redis\nchown _redis:_redis /var/redis\n启用服务 {#启用服务}\nrcctl enable redis\nrcctl start redis\nrcctl check redis\ntail -f /var/log/redis.log\n基本用法 {#基本用法}\n持久化 {#持久化}\nrcctl restart redis\n远程访问与安全 {#远程访问与安全}\nrcctl restart redis\n服务管理 {#服务管理}\nrcctl enable redis\nrcctl start redis\nrcctl restart redis\nrcctl check redis\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# Redis {#redis}

## 概述 {#概述}

**Redis** 是内存键值存储，专为高性能、低延迟设计，支持字符串、哈希、集合、有序集合、流等多种数据结构。它支持可选的磁盘持久化、复制与 Lua 脚本。

Redis 常用于缓存、消息传递、任务队列与临时数据存储。

Redis **未包含在 OpenBSD 基本系统中**，但可通过软件包获取。Redis 服务器以守护进程（`redis-server`）形式运行，由 `rcctl(8)` 管理。

## 安装 {#安装}

安装 Redis 软件包：

```sh,label=sh
# pkg_add redis
```

此命令会安装：

- `redis-server`：主守护进程
- `redis-cli`：命令行客户端
- 默认配置文件 **/etc/redis.conf**

## 配置 {#配置}

主配置文件为：

```text,label=text
/etc/redis.conf
```

最小化配置示例：

```sh,label=sh
bind 127.0.0.1
port 6379

daemonize no
supervised auto
pidfile /var/run/redis.pid
logfile /var/log/redis.log

dir /var/redis
dbfilename dump.rdb
```

关键选项：

- `bind`：限制仅监听回环地址
- `port`：默认为 6379
- `daemonize`：设为 `no` 以兼容 `rcctl`
- `dir`：数据持久化的工作目录
- `logfile`：可选的文件日志（否则记录到 syslog）

若数据目录不存在，则创建：

```sh,label=sh
# mkdir -p /var/redis
# chown _redis:_redis /var/redis
```

## 启用服务 {#启用服务}

启用并启动 Redis：

```sh,label=sh
# rcctl enable redis
# rcctl start redis
```

查看状态：

```sh,label=sh
# rcctl check redis
```

查看日志：

```sh,label=sh
# tail -f /var/log/redis.log
```

## 基本用法 {#基本用法}

使用 Redis 客户端连接：

```sh,label=sh
$ redis-cli
127.0.0.1:6379> SET keyname "hello"
OK
127.0.0.1:6379> GET keyname
"hello"
```

按 `CTRL+D` 或输入 `QUIT` 退出客户端。

## 持久化 {#持久化}

Redis 有两种将数据集保存到磁盘的方式：

1. **RDB（快照）**——默认方式，使用 `dump.rdb`
2. **AOF（仅追加文件）**——记录每次写操作

在 **/etc/redis.conf** 中启用 AOF 持久化：

```
appendonly yes
appendfilename "appendonly.aof"
```

重启 Redis 使其生效：

```sh,label=sh
# rcctl restart redis
```

可从 **/var/redis** 复制 `.rdb` 或 `.aof` 文件进行备份。

## 远程访问与安全 {#远程访问与安全}

Redis 默认仅绑定 `127.0.0.1`。

要允许远程主机访问（不推荐，除非已加保护）：

1. 在 **/etc/redis.conf** 中修改绑定地址：

```
bind 127.0.0.1 192.0.2.1
```

2.（可选）设置密码：

```
requirepass "strongsecret"
```

3. 用 `pf(4)` 限制 6379 端口：

```pf,label=pf
pass in on $int_if proto tcp from 192.0.2.0/24 to port 6379
```

4. 重启 Redis：

```sh,label=sh
# rcctl restart redis
```

带认证访问：

```sh,label=sh
$ redis-cli -a strongsecret
```

**重要**：OpenBSD 软件包中的 Redis 原生不支持 TLS（截至 7.8）。要代理 TLS，可使用 `relayd(8)` 或 `stunnel`。

## 服务管理 {#服务管理}

标准服务命令：

```sh,label=sh
# rcctl enable redis
# rcctl start redis
# rcctl restart redis
# rcctl check redis
```
