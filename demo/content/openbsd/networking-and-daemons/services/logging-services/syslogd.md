+++
title = "syslogd"
template = "page.html"
weight = 64
date = 2026-07-03T20:11:33+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/logging-services/syslogd.md"
nav_key = "openbsd/networking-and-daemons/services/logging-services/syslogd"
edit_path = "networking-and-daemons/services/logging-services/syslogd.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "日志", path = "@/openbsd/networking-and-daemons/services/logging-services/_index.md" }
next = { title = "监控", path = "@/openbsd/networking-and-daemons/services/monitoring-services/_index.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "syslogd\nsyslogd { syslogd} 概述 { 概述} 守护进程负责收集并分发 OpenBSD 系统及其服务产生的日志消息。它通过 接口接收来自内核与用户进程的日志条目，并按照配置文件 /etc/syslog.conf 中定义的规则进行转发。 默认情况下， 将消息写入 /var/log/ 下的文本文件，也可通过 UDP 或 TLS 加密的 TCP 将消息转发至远程日志主机。在 OpenBSD 上， 采用严格的权限分离与文件系统访问限制，并默认启用。 本章介绍如何自定义日志记录行为、过滤与重定向日志、启用远程日志，以及运行时控制日志行为。 默认行为 { 默认行为} OpenBSD 启动时会自动启动 。守护进程从 /etc/syslog.conf 读取配置，并通过 Unix 域套接字 /dev/log 开始监听本地日志消息。 会按照 /etc/newsyslog.conf 中的设置定期轮转日志文件。 确认 是否在运行： 通过 检查状态： 配置：/etc/syslog.conf { 配置 etc syslog conf} /etc/syslog.conf 文件定义了各类消息的写入位置。每行包含一个 选择器 （facility.level）与一个 动作 。例如： 上述配置完成以下工作： 将 info 级别及以上的认证日志写入 /var/log/authlog 将所有 消息记录到 /var/\nsyslogd {#syslogd}\n概述 {#概述}\n默认行为 {#默认行为}\nrcctl check syslogd\n配置：/etc/syslog.conf {#配置-etc-syslog-conf}\nkill -HUP $(cat /var/run/syslog.pid)\n设施与级别 {#设施与级别}\n远程日志 {#远程日志}\nrcctl restart syslogd\n接收远程日志 {#接收远程日志}\nrcctl set syslogd flags -u\nrcctl restart syslogd\n运行时控制 {#运行时控制}\nrcctl disable syslogd\nrcctl stop syslogd\nrcctl enable syslogd\nrcctl start syslogd\n查看与管理日志 {#查看与管理日志}\ntail -f /var/log/messages\n日志轮转与保留 {#日志轮转与保留}\n故障排查 {#故障排查}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# syslogd {#syslogd}

## 概述 {#概述}

`syslogd(8)` 守护进程负责收集并分发 OpenBSD 系统及其服务产生的日志消息。它通过 `syslog(3)` 接口接收来自内核与用户进程的日志条目，并按照配置文件 **/etc/syslog.conf** 中定义的规则进行转发。

默认情况下，`syslogd` 将消息写入 **/var/log/** 下的文本文件，也可通过 UDP 或 TLS 加密的 TCP 将消息转发至远程日志主机。在 OpenBSD 上，`syslogd` 采用严格的权限分离与文件系统访问限制，并默认启用。

本章介绍如何自定义日志记录行为、过滤与重定向日志、启用远程日志，以及运行时控制日志行为。

## 默认行为 {#默认行为}

OpenBSD 启动时会自动启动 `syslogd`。守护进程从 **/etc/syslog.conf** 读取配置，并通过 Unix 域套接字 **/dev/log** 开始监听本地日志消息。

`newsyslog(8)` 会按照 **/etc/newsyslog.conf** 中的设置定期轮转日志文件。

确认 `syslogd` 是否在运行：

```sh,label=sh
$ ps -aux | grep syslogd
```

通过 `rcctl(8)` 检查状态：

```sh,label=sh
# rcctl check syslogd
```

## 配置：/etc/syslog.conf {#配置-etc-syslog-conf}

**/etc/syslog.conf** 文件定义了各类消息的写入位置。每行包含一个 *选择器*（facility.level）与一个 *动作*。例如：

```
auth.info               /var/log/authlog
cron.*                  /var/log/cron
mail.err                /dev/console
*.notice;auth,authpriv.none  /var/log/messages
```

上述配置完成以下工作：

- 将 info 级别及以上的认证日志写入 **/var/log/authlog**
- 将所有 `cron` 消息记录到 **/var/log/cron**
- 将邮件错误发送至控制台
- 将除 `auth` 与 `authpriv` 以外的所有 notice 消息记录到 **/var/log/messages**

应用更改：

```sh,label=sh
# kill -HUP $(cat /var/run/syslog.pid)
```

### 设施与级别 {#设施与级别}

设施（facility）将相关服务归类（如 `auth`、`cron`、`mail`）。级别（level）表示严重程度，从最严重到最轻微：

- `emerg`——系统不可用
- `alert`——必须立即采取措施
- `crit`——严重状况
- `err`——错误状况
- `warning`——警告
- `notice`——正常但重要
- `info`——信息性
- `debug`——调试级消息

特殊级别 `none` 用于排除某个设施。

## 远程日志 {#远程日志}

要将日志转发至远程 syslog 服务器，在 **/etc/syslog.conf** 中添加如下行：

```
*.*    @loghost.example.net
```

若需 TLS 加密的日志传输，使用 `tls` 前缀：

```
*.*    tls://loghost.example.net
```

然后重启 `syslogd`：

```sh,label=sh
# rcctl restart syslogd
```

远程日志需要 DNS 解析与网络访问。若启用了包过滤，需在 `pf.conf` 中配置相应规则。

### 接收远程日志 {#接收远程日志}

要接收来自其他主机的日志，通过 `rcctl` 为 `syslogd` 添加 `-u` 或 `-U` 标志：

```sh,label=sh
# rcctl set syslogd flags -u
# rcctl restart syslogd
```

`-u` 标志启用未加密的 UDP 接收。若要使用加密的 TCP 日志（TLS），使用 `-T` 并按 `syslogd(8)` 的说明配置证书。

## 运行时控制 {#运行时控制}

在 chroot 或隔离环境等场景下需要禁用 `syslogd`：

```sh,label=sh
# rcctl disable syslogd
# rcctl stop syslogd
```

之后若要重新启用：

```sh,label=sh
# rcctl enable syslogd
# rcctl start syslogd
```

## 查看与管理日志 {#查看与管理日志}

多数日志文件存放在 **/var/log/** 下。常见文件包括：

- **/var/log/messages**——常规系统活动
- **/var/log/authlog**——认证事件
- **/var/log/daemon**——长期运行服务的消息
- **/var/log/cron**——计划任务输出
- **/var/log/maillog**——邮件子系统消息

实时跟踪日志输出：

```sh,label=sh
# tail -f /var/log/messages
```

## 日志轮转与保留 {#日志轮转与保留}

日志轮转由 `newsyslog(8)` 处理，每日由 **/etc/daily** 调用。配置文件 **/etc/newsyslog.conf** 决定哪些日志需要轮转、保留多少归档以及何时压缩。

典型条目：

```
/var/log/messages     600  5     100  *     Z
```

此设置保留 5 个 **/var/log/messages** 的压缩归档，并在日志超过 100 KB 时进行轮转。

## 故障排查 {#故障排查}

日志文件为空或缺失时：

- 确认 `syslogd` 正在运行
- 确认 `pf(4)` 未阻断出入站的 syslog 流量
- 检查 **/etc/syslog.conf** 中是否存在相关选择器
- 确认 **/var** 下有足够的磁盘空间

测试日志消息是否能送达守护进程：

```sh,label=sh
$ logger -p user.info "This is a test log entry"
```

然后查看相应日志文件（如 **/var/log/messages**）中是否出现该测试条目。
