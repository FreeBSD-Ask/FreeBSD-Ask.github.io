+++
title = "PF"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/pf/README.md"
nav_key = "openbsd/networking-and-daemons/pf/README"
edit_path = "networking-and-daemons/pf/README.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "NTP", path = "@/openbsd/networking-and-daemons/services/time-services/ntp.md" }
next = { title = "pfctl 速查表", path = "@/openbsd/networking-and-daemons/pf/cheat_sheet.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "PF\nPF { pf} OpenBSD 手册的 PF 部分详细介绍如何配置和管理 Packet Filter 防火墙。PF 通过过滤规则、NAT、重定向及多种高级特性控制网络流量。 本部分包含： pfctl 速查表 常用 命令与选项的速查表。 锚点 使用锚点模块化 PF 规则集，并动态加载规则。 过滤 编写过滤规则，控制进出流量。 转发 在 PF 中启用并配置数据包转发。 列表与宏 对地址分组并定义宏，简化规则管理。 负载均衡 将流量分散到多台服务器或多条网络路径。 日志 捕获并分析 PF 日志数据。 NAT 配置网络地址转换，让专有网络接入互联网。 选项 配置影响规则处理与性能的全局 PF 选项。 策略 为数据包处理设置默认规则策略。 简写 高效编写 PF 规则的技巧与简写。 表 使用表高效管理大批地址。\nPF {#pf}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# PF {#pf}

OpenBSD 手册的 PF 部分详细介绍如何配置和管理 Packet Filter 防火墙。PF 通过过滤规则、NAT、重定向及多种高级特性控制网络流量。

本部分包含：

- [pfctl 速查表](@/openbsd/networking-and-daemons/pf/cheat_sheet.md)
  常用 `pfctl` 命令与选项的速查表。
- [锚点](@/openbsd/networking-and-daemons/pf/anchors.md)
  使用锚点模块化 PF 规则集，并动态加载规则。
- [过滤](@/openbsd/networking-and-daemons/pf/filter.md)
  编写过滤规则，控制进出流量。
- [转发](@/openbsd/networking-and-daemons/pf/forwarding.md)
  在 PF 中启用并配置数据包转发。
- [列表与宏](@/openbsd/networking-and-daemons/pf/lists-and-macros.md)
  对地址分组并定义宏，简化规则管理。
- [负载均衡](@/openbsd/networking-and-daemons/pf/load-balancing.md)
  将流量分散到多台服务器或多条网络路径。
- [日志](@/openbsd/networking-and-daemons/pf/logging.md)
  捕获并分析 PF 日志数据。
- [NAT](@/openbsd/networking-and-daemons/pf/nat.md)
  配置网络地址转换，让专有网络接入互联网。
- [选项](@/openbsd/networking-and-daemons/pf/options.md)
  配置影响规则处理与性能的全局 PF 选项。
- [策略](@/openbsd/networking-and-daemons/pf/policies.md)
  为数据包处理设置默认规则策略。
- [简写](@/openbsd/networking-and-daemons/pf/shortcuts.md)
  高效编写 PF 规则的技巧与简写。
- [表](@/openbsd/networking-and-daemons/pf/tables.md)
  使用表高效管理大批地址。
