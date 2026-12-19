+++
title = "第 28 章 公共地址冗余协议（CARP）入门"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-carp/README.md"
nav_key = "netbsd-guide/chap-carp/README"
edit_path = "chap-carp/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "27.7. 使用 tin 阅读新闻组", path = "@/netbsd-guide/chap-mail/27.7.-news-with-tin.md" }
next = { title = "28.1. CARP 工作原理", path = "@/netbsd-guide/chap-carp/28.1.-carp-operation.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 28 章 公共地址冗余协议（CARP）入门\n第 28 章 公共地址冗余协议（CARP）入门 { 第 28 章 公共地址冗余协议 carp 入门} 本章的许可见 D.3.3. Joel Knight 对 CARP 文章的许可。 CARP 是公共地址冗余协议（Common Address Redundancy Protocol）。主要目的是让同一网段上的多台主机共享一个 IP 地址。CARP 是虚拟路由器冗余协议与热备份路由器协议的安全、免费替代方案。 CARP 的原理是让同一网段上的一组主机共享一个 IP 地址。这组主机称为“冗余组”。每个冗余组都有一个在组成员之间共享的 IP 地址。组内指定一台主机为“主”（master），其余为“备”（backup）。主用主机是当前“持有”共享 IP 的那台；它响应发往该地址的任何流量或 ARP 请求。每台主机可以同时属于多个冗余组。 CARP 的一个常见用途是创建一组冗余防火墙。客户端机器把分配给冗余组的虚拟 IP 配置为默认网关。如果主防火墙发生故障或下线，该 IP 会转移到其中一台备用防火墙，服务继续运行，不受影响。 虽然高度冗余、容错的硬件能减少对 CARP 的需求，但并不能消除它。如果有人拔掉电源线，或你的系统管理员在错误的窗口输入 reboot，没有哪种硬件容错能帮上忙。CARP 还能让打补丁与重启对用户更透明，也让软件或硬件升级更容易测试——如果不起作用，可以退回到备用设备，\n第 28 章 公共地址冗余协议（CARP）入门 {#第-28-章-公共地址冗余协议-carp-入门}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 28 章 公共地址冗余协议（CARP）入门 {#第-28-章-公共地址冗余协议-carp-入门}

本章的许可见 [D.3.3. Joel Knight 对 CARP 文章的许可](@/netbsd-guide/ap-ack/D.3.-licenses.md)。

CARP 是公共地址冗余协议（Common Address Redundancy Protocol）。主要目的是让同一网段上的多台主机共享一个 IP 地址。CARP 是[虚拟路由器冗余协议](http://www.ietf.org/rfc/rfc3768.txt)与[热备份路由器协议](http://www.ietf.org/rfc/rfc2281.txt)的安全、免费替代方案。

CARP 的原理是让同一网段上的一组主机共享一个 IP 地址。这组主机称为“冗余组”。每个冗余组都有一个在组成员之间共享的 IP 地址。组内指定一台主机为“主”（master），其余为“备”（backup）。主用主机是当前“持有”共享 IP 的那台；它响应发往该地址的任何流量或 ARP 请求。每台主机可以同时属于多个冗余组。

CARP 的一个常见用途是创建一组冗余防火墙。客户端机器把分配给冗余组的虚拟 IP 配置为默认网关。如果主防火墙发生故障或下线，该 IP 会转移到其中一台备用防火墙，服务继续运行，不受影响。

虽然高度冗余、容错的硬件能减少对 CARP 的需求，但并不能消除它。如果有人拔掉电源线，或你的系统管理员在错误的窗口输入 reboot，没有哪种硬件容错能帮上忙。CARP 还能让打补丁与重启对用户更透明，也让软件或硬件升级更容易测试——如果不起作用，可以退回到备用设备，直到修好。

不过，也有 CARP 帮不上忙的情况。CARP 的设计确实要求组成员位于同一物理子网并拥有静态 IP 地址；但随着 `carpdev` 指令的引入，物理接口上不再需要 IP 地址。同样，需要与服务器保持持续连接的服务（如 SSH 或 IRC）不会透明地迁移到另一台系统——在这种情况下，CARP 可以帮助尽量减少停机时间。CARP 本身不在应用之间同步数据，例如用 rsync 在机器之间手动复制数据，或采取适合你应用的任何方式。

CARP 同时支持 IPv4 与 IPv6。
