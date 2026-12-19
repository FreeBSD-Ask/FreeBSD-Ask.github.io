+++
title = "Web 服务"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/web-services/README.md"
nav_key = "openbsd/networking-and-daemons/services/web-services/README"
edit_path = "networking-and-daemons/services/web-services/README.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "slaacd", path = "@/openbsd/networking-and-daemons/services/networking-services/slaacd.md" }
next = { title = "Apache", path = "@/openbsd/networking-and-daemons/services/web-services/apache.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "Web 服务\nWeb 服务 { web 服务} Web 服务器页面： Apache 使用 www/apache 软件包在 OpenBSD 上安装并配置 Apache HTTP Server，支持 TLS 与虚拟主机。 httpd 使用 OpenBSD 原生的 守护进程，以安全且简洁的配置通过 HTTP 与 HTTPS 提供静态与 FastCGI 内容。 nginx 在 OpenBSD 上安装并配置 nginx，用于静态内容、TLS、FastCGI 与反向代理。 relayd 在 OpenBSD 上使用 进行 TLS 终止、反向代理与 HTTP 负载均衡，并集成监控与过滤。\nWeb 服务 {#web-服务}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# Web 服务 {#web-服务}

Web 服务器页面：

- [Apache](@/openbsd/networking-and-daemons/services/web-services/apache.md)
  使用 www/apache 软件包在 OpenBSD 上安装并配置 Apache HTTP Server，支持 TLS 与虚拟主机。
- [httpd](@/openbsd/networking-and-daemons/services/web-services/httpd.md)
  使用 OpenBSD 原生的 `httpd(8)` 守护进程，以安全且简洁的配置通过 HTTP 与 HTTPS 提供静态与 FastCGI 内容。
- [nginx](@/openbsd/networking-and-daemons/services/web-services/nginx.md)
  在 OpenBSD 上安装并配置 nginx，用于静态内容、TLS、FastCGI 与反向代理。
- [relayd](@/openbsd/networking-and-daemons/services/web-services/relayd.md)
  在 OpenBSD 上使用 `relayd(8)` 进行 TLS 终止、反向代理与 HTTP 负载均衡，并集成监控与过滤。
