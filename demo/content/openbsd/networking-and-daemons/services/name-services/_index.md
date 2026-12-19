+++
title = "名称服务"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/name-services/README.md"
nav_key = "openbsd/networking-and-daemons/services/name-services/README"
edit_path = "networking-and-daemons/services/name-services/README.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "Rspamd", path = "@/openbsd/networking-and-daemons/services/mail-services/rspamd.md" }
next = { title = "Unbound", path = "@/openbsd/networking-and-daemons/services/name-services/unbound.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "名称服务\n名称服务 { 名称服务} 名称服务器页面： BIND 在 OpenBSD 上安装并配置 BIND（named），提供权威与递归 DNS 服务。 NSD 在 OpenBSD 上运行 ，以安全且简洁的配置提供权威 DNS 区域服务。 Unbound 在 OpenBSD 上使用 进行安全的 DNS 解析，支持校验、缓存与 DNS over TLS。\n名称服务 {#名称服务}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# 名称服务 {#名称服务}

名称服务器页面：

- [BIND](@/openbsd/networking-and-daemons/services/name-services/bind.md)
  在 OpenBSD 上安装并配置 BIND（named），提供权威与递归 DNS 服务。
- [NSD](@/openbsd/networking-and-daemons/services/name-services/nsd.md)
  在 OpenBSD 上运行 `nsd(8)`，以安全且简洁的配置提供权威 DNS 区域服务。
- [Unbound](@/openbsd/networking-and-daemons/services/name-services/unbound.md)
  在 OpenBSD 上使用 `unbound(8)` 进行安全的 DNS 解析，支持校验、缓存与 DNS-over-TLS。
