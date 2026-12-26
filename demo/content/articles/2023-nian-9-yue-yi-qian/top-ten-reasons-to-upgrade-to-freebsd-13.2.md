+++
title = "升级到 FreeBSD 13.2 的十大理由"
template = "page.html"
weight = 103
slug = "top-ten-reasons-to-upgrade-to-freebsd-13-2"
date = 2026-12-17T19:50:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/top-ten-reasons-to-upgrade-to-freebsd-13.2.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/top-ten-reasons-to-upgrade-to-freebsd-13.2.md"
edit_path = "2023-nian-9-yue-yi-qian/top-ten-reasons-to-upgrade-to-freebsd-13.2.md"
updated = "2026-12-17T19:50:55+08:00"
prev = { title = "如何在 FreeBSD 上安装 Python", path = "@/articles/2023-nian-9-yue-yi-qian/install_python_on_freebsd.md" }
next = { title = "采访 FreeBSD 基金会执行董事 Deb Goodkin", path = "@/articles/2023-nian-9-yue-yi-qian/interview-with-deb-goodkin-executive-director-of-the-freebsd-foundation.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "升级到 FreeBSD 13.2 的十大理由\n升级到 FreeBSD 13.2 的十大理由 原文地址： 译者：ykla & ChatGPT 在软件升级这件事上，世界上似乎有两种人：一种是新版本一发布就立刻升级的人，另一种是一直拖着、直到非升不可才动手的人。说实话，我大概属于后一种。但对 FreeBSD 来说，升级到最新版本能带来更好的安全性、更多功能，整体体验也更顺畅。FreeBSD 13.2 于 4 月发布，还没升级的用户，我们为你列出了十大升级理由。 1. 数百项 Bug 修复与改进。 2. 多个第三方软件与驱动升级了版本，包括 OpenSSH、libarchive、LLVM 和 Clang 编译器。 3. 针对 Intel 第 12 代和第 13 代混合型 CPU 的缺陷提供了变通方案——该缺陷可能导致 UFS 和 MSDOSFS 文件系统损坏，很可能还会造成其他内存损坏。有了这个方案，较慢的核心（E 核）会自动采用较慢的页面失效方式。 4. 64 位可执行文件现在默认启用地址空间布局随机化（ASLR），安全性更高。 5. WireGuard VPN 驱动（wg(4)）已重新集成到内核，让 VPN 更快、更安全。 6. 内核 TLS（KTLS）现已支持 TLS 1.3 的接收卸载。 7. 更新了 Intel WiFi 驱动，并新增 Realtek WiFi 驱动。 8. 现在可以对启用日志式软更新的 UFS 文件系统创建\n升级到 FreeBSD 13.2 的十大理由\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 升级到 FreeBSD 13.2 的十大理由 {#升级到-freebsd-13-2-的十大理由}

- 原文地址：<https://freebsdfoundation.org/blog/top-ten-reasons-to-upgrade-to-freebsd-13-2/>
- 译者：ykla & ChatGPT

在软件升级这件事上，世界上似乎有两种人：一种是新版本一发布就立刻升级的人，另一种是一直拖着、直到非升不可才动手的人。说实话，我大概属于后一种。但对 FreeBSD 来说，升级到最新版本能带来更好的安全性、更多功能，整体体验也更顺畅。FreeBSD 13.2 于 4 月发布，还没升级的用户，我们为你列出了十大升级理由。

1. 数百项 Bug 修复与改进。
2. 多个第三方软件与驱动升级了版本，包括 OpenSSH、libarchive、LLVM 和 Clang 编译器。
3. 针对 Intel 第 12 代和第 13 代混合型 CPU 的缺陷提供了变通方案——该缺陷可能导致 UFS 和 MSDOSFS 文件系统损坏，很可能还会造成其他内存损坏。有了这个方案，较慢的核心（E 核）会自动采用较慢的页面失效方式。
4. 64 位可执行文件现在默认启用地址空间布局随机化（ASLR），安全性更高。
5. WireGuard VPN 驱动（wg(4)）已重新集成到内核，让 VPN 更快、更安全。
6. 内核 TLS（KTLS）现已支持 TLS 1.3 的接收卸载。
7. 更新了 Intel WiFi 驱动，并新增 Realtek WiFi 驱动。
8. 现在可以对启用日志式软更新的 UFS 文件系统创建快照，从而支持后台备份。
9. FreeBSD 虚拟化管理程序 bhyve 支持更多虚拟 CPU。
10. 新增 DPDK 路由模块，适用于路由表庞大的系统。

当然，这只是十大理由，并非全部。FreeBSD 的美妙之处在于，你可以按自己的需求定制。一定要看看完整的 [发行说明](https://www.freebsd.org/releases/13.2R/relnotes/)，了解还有哪些更新能让生活更省心。记住，在拖延上再“专业”也占不到任何便宜。现在就[升级](https://www.freebsd.org/where/)到 13.2 吧！
