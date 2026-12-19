+++
title = "FreeBSD v14：恪守类 Unix 操作系统传统，提升安全性与性能"
template = "page.html"
weight = 84
date = 2026-12-16T23:59:58Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-12-yue/freebsd-keeps-unix-like-os-alive-boosts-security-and-performance-with-v14.md"
nav_key = "articles/2023-nian-12-yue/freebsd-keeps-unix-like-os-alive-boosts-security-and-performance-with-v14"
edit_path = "2023-nian-12-yue/freebsd-keeps-unix-like-os-alive-boosts-security-and-performance-with-v14.md"
updated = "2026-12-16T23:59:58Z"
prev = { title = "2023 年全球开放大会报告", path = "@/articles/2023-nian-12-yue/all-things-open-2023-conference-report.md" }
next = { title = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Soobin Rho", path = "@/articles/2023-nian-9-yue/ren-shi-2023-nian-can-yu-freebsd-gu-ge-bian-cheng-zhi-xia-xiang-mu-de-xue-sheng-soobin-rho.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD v14：恪守类 Unix 操作系统传统，提升安全性与性能\nFreeBSD v14：恪守类 Unix 操作系统传统，提升安全性与性能 { freebsd v14 恪守类 unix 操作系统传统 提升安全性与性能} 原文链接： 作者：Sean Michael Kerner 时间：2023 年 11 月 22 日 7:04 译者：Canvis Me & ChatGPT Linux 并不是唯一的开源操作系统（OS）。还有许多类 Unix 的开源 BSD 操作系统，其中就包括仍在积极开发中的 FreeBSD。 FreeBSD 项目于 1993 年首次发布，是最早的开源操作系统项目之一，也是加州大学伯克利分校最初的开源 BSD 工作的直接继承者。本周，FreeBSD 14 正式发布，这是自 2021 年以来该开源操作系统的第一个主版本号更新。这个在 14 分支上的首个稳定版本为这个开源操作系统带来了重要的更新和新功能。 FreeBSD 基金会技术高级总监 Ed Maste 对 SDxCentral 表示：“FreeBSD 14 是若干新功能与大量子系统更新的结合，目的是提升性能、稳定性和安全性。” FreeBSD 14 中 ZFS 文件系统大幅增强 { freebsd 14 中 zfs 文件系统大幅增强} FreeBSD 14 的新特性之一，是把 ZFS 文件系统升级到 OpenZFS 2.2 版本。 ZFS 起源于 Oracle（之前是 Sun M\nFreeBSD v14：恪守类 Unix 操作系统传统，提升安全性与性能 {#freebsd-v14-恪守类-unix-操作系统传统-提升安全性与性能}\nFreeBSD 14 中 ZFS 文件系统大幅增强 {#freebsd-14-中-zfs-文件系统大幅增强}\nFreeBSD 14 增强了安全性和可扩展性 {#freebsd-14-增强了安全性和可扩展性}\n为什么 FreeBSD 仍然重要，尤其是在网络领域 {#为什么-freebsd-仍然重要-尤其是在网络领域}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD v14：恪守类 Unix 操作系统传统，提升安全性与性能 {#freebsd-v14-恪守类-unix-操作系统传统-提升安全性与性能}

- 原文链接：<https://www.sdxcentral.com/articles/analysis/freebsd-keeps-unix-like-os-alive-boosts-security-and-performance-with-v14/2023/11/>
- 作者：Sean Michael Kerner
- 时间：2023 年 11 月 22 日 7:04
- 译者：Canvis-Me & ChatGPT

- - -

![image](https://github.com/Canvis-Me/Translated-articles/assets/55122738/4fb2c326-1d13-49d2-8f45-e53dc6167e3a)


Linux 并不是唯一的开源操作系统（OS）。还有许多类 Unix 的开源 BSD 操作系统，其中就包括仍在积极开发中的 FreeBSD。

FreeBSD 项目于 1993 年首次发布，是最早的开源操作系统项目之一，也是加州大学伯克利分校最初的开源 BSD 工作的直接继承者。本周，FreeBSD 14 正式发布，这是自 2021 年以来该开源操作系统的第一个主版本号更新。这个在 14 分支上的首个稳定版本为这个开源操作系统带来了重要的更新和新功能。

FreeBSD 基金会技术高级总监 Ed Maste 对 SDxCentral 表示：“FreeBSD 14 是若干新功能与大量子系统更新的结合，目的是提升性能、稳定性和安全性。”

## FreeBSD 14 中 ZFS 文件系统大幅增强 {#freebsd-14-中-zfs-文件系统大幅增强}

FreeBSD 14 的新特性之一，是把 ZFS 文件系统升级到 OpenZFS 2.2 版本。

ZFS 起源于 Oracle（之前是 Sun Microsystems）的 Solaris UNIX 操作系统，长期以来一直有望支持超大的存储容量。Maste 指出，OpenZFS 2.2 包含块克隆等增强功能，为复制密集的工作负载带来了巨大的性能提升。除了 OpenZFS 本身的改进，还新增并更新了一些工具，让 ZFS 在 FreeBSD 中集成得更好。

此外还有一些更新，让 ZFS 在虚拟化环境中运行得更好；FreeBSD 还为 makefs 镜像创建工具加入了 ZFS 支持。

Maste 说：“这样，FreeBSD 发布工程团队就能开始为云提供商构建基于 ZFS 的根镜像了。”

## FreeBSD 14 增强了安全性和可扩展性 {#freebsd-14-增强了安全性和可扩展性}

新版本还包含多项安全改进。

Maste 指出，FreeBSD 的 Capsicum 沙盒框架已经用到了基本系统的更多工具上。基本系统中的关键安全软件包也做了更新，包括将 OpenSSL 升级到 3.0.12，将 OpenSSH 升级到 9.5p1 版本。

性能和可扩展性同样有所提升，硬件支持也得到增强。

Maste 说：“还有一些改动是为了支持当代硬件，比如把支持的 CPU 数量增加到 1024。”

他补充说，还有大量可用性和“细节打磨”方面的改进，比如缩短启动时间、解决与某些 UEFI（统一可扩展固件接口）固件实现不兼容的问题、改进 NVMe 设备错误处理等等。

## 为什么 FreeBSD 仍然重要，尤其是在网络领域 {#为什么-freebsd-仍然重要-尤其是在网络领域}

尽管 Linux 作为开源操作系统在许多企业中可能更广为人知，但 FreeBSD 也绝不陌生，在网络系统领域尤其如此。

Maste 说：“网络仍然是 FreeBSD 的强项。包括 Juniper 在内的许多公司都依赖 FreeBSD 的网络功能，并贡献代码加以改进。在网络安全和性能方面走在前列、同时使用并回馈 FreeBSD 的公司还有 Netflix、Nvidia Mellanox Metify、Netgate、Chelsio 和 Nginx（F5）。”

Juniper 的 Junos 网络操作系统就基于 FreeBSD。Maste 指出，BSD 开源许可证对商业友好，因此对那些想把自家操作系统与专有软件组合成产品、又不愿受任何束缚的公司很有吸引力。

他说：“因此，我们看到大量专用安全、网络和工业控制设备、SaaS 解决方案以及平台都以 FreeBSD 为基础。”

Maste 还指出，FreeBSD 支撑着多个领先的支付处理网络，包括 DeepStack（现为 Banc of California 的一部分）、Modirum 等。企业级存储是 FreeBSD 广受欢迎的另一个领域，Avere Systems（现为 Microsoft 的一部分）、EMC Isilon 和 NetApp 的解决方案都有它的身影。

展望未来，Maste 表示，FreeBSD 核心团队正着手规划，以确定社区的发展重点。FreeBSD 基金会是独立机构，不过这些重点也会为基金会的软件开发工作提供参考。

Maste 说：“未来一两年，基金会的一个重点就是改善 FreeBSD 终端用户的开箱即用体验。如果你正想了解或探索系统编程，我们希望 FreeBSD 能成为一个出色的起点。”
