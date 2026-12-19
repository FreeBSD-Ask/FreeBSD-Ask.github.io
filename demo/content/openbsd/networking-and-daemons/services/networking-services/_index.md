+++
title = "网络服务"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/networking-services/README.md"
nav_key = "openbsd/networking-and-daemons/services/networking-services/README"
edit_path = "networking-and-daemons/services/networking-services/README.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "BIND", path = "@/openbsd/networking-and-daemons/services/name-services/bind.md" }
next = { title = "OpenBGPD", path = "@/openbsd/networking-and-daemons/services/networking-services/openbgpd.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "网络服务\n网络服务 { 网络服务} 网络服务页面： OpenBGPD 在 OpenBSD 上使用 设计与运行 BGP：外部对等、iBGP、过滤、团体属性与 RPKI。 DHCP 配置 OpenBSD 的 DHCP 客户端与服务器，包括接口设置、租约管理与 IPv6 相关注意事项。 rad 在 OpenBSD 上使用 为 SLAAC 提供 IPv6 路由通告，包括与 DHCP 及相关工具的对比。 slaacd 在 OpenBSD 上使用 通过无状态地址自动配置（SLAAC）自动配置 IPv6 地址。\n网络服务 {#网络服务}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# 网络服务 {#网络服务}

网络服务页面：

- [OpenBGPD](@/openbsd/networking-and-daemons/services/networking-services/openbgpd.md)
  在 OpenBSD 上使用 `bgpd` 设计与运行 BGP：外部对等、iBGP、过滤、团体属性与 RPKI。
- [DHCP](@/openbsd/networking-and-daemons/services/networking-services/dhcp.md)
  配置 OpenBSD 的 DHCP 客户端与服务器，包括接口设置、租约管理与 IPv6 相关注意事项。
- [rad](@/openbsd/networking-and-daemons/services/networking-services/rad.md)
  在 OpenBSD 上使用 `rad(8)` 为 SLAAC 提供 IPv6 路由通告，包括与 DHCP 及相关工具的对比。
- [slaacd](@/openbsd/networking-and-daemons/services/networking-services/slaacd.md)
  在 OpenBSD 上使用 `slaacd(8)` 通过无状态地址自动配置（SLAAC）自动配置 IPv6 地址。
