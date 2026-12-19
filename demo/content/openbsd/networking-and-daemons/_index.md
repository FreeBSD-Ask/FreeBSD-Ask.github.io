+++
title = "第四部分 网络与守护进程"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/README.md"
nav_key = "openbsd/networking-and-daemons/README"
edit_path = "networking-and-daemons/README.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "OpenBSD 引导过程", path = "@/openbsd/system-administration/boot-process.md" }
next = { title = "服务", path = "@/openbsd/networking-and-daemons/services/_index.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "第四部分 网络与守护进程\n第四部分 网络与守护进程 { 第四部分 网络与守护进程} 第四部分介绍网络配置，以及提供核心网络服务的守护进程的管理。内容涵盖防火墙、串口通信和服务分类。 本部分包含： PF OpenBSD 包过滤器的概览，及其在流量过滤、NAT、重定向和日志记录方面的作用。详细章节组织在 PF 部分之内。 串口通信 串口、终端及相关工具的配置与使用。 服务 所有服务类别及其各自守护进程指南的索引。 服务类别： 数据库 数据库服务器的配置与管理。 目录 目录与认证服务。 文件 网络文件服务与共享协议。 文件同步 同步与镜像工具。 FTP 服务 FTP 守护进程及用于文件传输与分发的相关功能。 日志 使用本地设施与远程转发的系统日志。 邮件 邮件传输、投递与过滤。 消息 消息代理与跨服务通信。 监控 主机与服务监控及指标采集。 名称 权威与递归 DNS 服务。 网络服务 DHCP、路由通告和 SLAAC 的辅助守护进程。 远程访问 安全的远程管理。 时间 网络时间同步与时钟校准。 Web HTTP 服务器、TLS 终止与反向代理。\n第四部分 网络与守护进程 {#第四部分-网络与守护进程}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# 第四部分 网络与守护进程 {#第四部分-网络与守护进程}

第四部分介绍网络配置，以及提供核心网络服务的守护进程的管理。内容涵盖防火墙、串口通信和服务分类。

本部分包含：

- [PF](@/openbsd/networking-and-daemons/pf/_index.md)
  OpenBSD 包过滤器的概览，及其在流量过滤、NAT、重定向和日志记录方面的作用。详细章节组织在 PF 部分之内。
- [串口通信](@/openbsd/networking-and-daemons/serial.md)
  串口、终端及相关工具的配置与使用。
- [服务](@/openbsd/networking-and-daemons/services/_index.md)
  所有服务类别及其各自守护进程指南的索引。

服务类别：

- [数据库](@/openbsd/networking-and-daemons/services/database-services/_index.md)
  数据库服务器的配置与管理。
- [目录](@/openbsd/networking-and-daemons/services/directory-services/_index.md)
  目录与认证服务。
- [文件](@/openbsd/networking-and-daemons/services/file-services/_index.md)
  网络文件服务与共享协议。
- [文件同步](@/openbsd/networking-and-daemons/services/sync-services/_index.md)
  同步与镜像工具。
- [FTP 服务](@/openbsd/networking-and-daemons/services/ftp-services/_index.md)
  FTP 守护进程及用于文件传输与分发的相关功能。
- [日志](@/openbsd/networking-and-daemons/services/logging-services/_index.md)
  使用本地设施与远程转发的系统日志。
- [邮件](@/openbsd/networking-and-daemons/services/mail-services/_index.md)
  邮件传输、投递与过滤。
- [消息](@/openbsd/networking-and-daemons/services/messaging-services/_index.md)
  消息代理与跨服务通信。
- [监控](@/openbsd/networking-and-daemons/services/monitoring-services/_index.md)
  主机与服务监控及指标采集。
- [名称](@/openbsd/networking-and-daemons/services/name-services/_index.md)
  权威与递归 DNS 服务。
- [网络服务](@/openbsd/networking-and-daemons/services/networking-services/_index.md)
  DHCP、路由通告和 SLAAC 的辅助守护进程。
- [远程访问](@/openbsd/networking-and-daemons/services/remote-access-services/_index.md)
  安全的远程管理。
- [时间](@/openbsd/networking-and-daemons/services/time-services/_index.md)
  网络时间同步与时钟校准。
- [Web](@/openbsd/networking-and-daemons/services/web-services/_index.md)
  HTTP 服务器、TLS 终止与反向代理。
