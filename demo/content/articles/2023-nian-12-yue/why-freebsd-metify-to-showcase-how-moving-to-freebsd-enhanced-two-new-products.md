+++
title = "为什么选择 FreeBSD？Metify 展示迁移到 FreeBSD 如何对两个新产品进行增强"
template = "page.html"
weight = 81
date = 2026-12-16T23:59:58Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-12-yue/why-freebsd-metify-to-showcase-how-moving-to-freebsd-enhanced-two-new-products.md"
nav_key = "articles/2023-nian-12-yue/why-freebsd-metify-to-showcase-how-moving-to-freebsd-enhanced-two-new-products"
edit_path = "2023-nian-12-yue/why-freebsd-metify-to-showcase-how-moving-to-freebsd-enhanced-two-new-products.md"
updated = "2026-12-16T23:59:58Z"
prev = { title = "TalkDev：探索开源的未来", path = "@/articles/2023-nian-12-yue/talkdev-exploring-the-future-of-open-source.md" }
next = { title = "FreeBSD 基金会宣布通过 SSDF 认证", path = "@/articles/2023-nian-12-yue/freebsd-foundation-announces-ssdf-attestation.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "为什么选择 FreeBSD？Metify 展示迁移到 FreeBSD 如何对两个新产品进行增强\n为什么选择 FreeBSD？Metify 展示迁移到 FreeBSD 如何对两个新产品进行增强 { 为什么选择 freebsd metify 展示迁移到 freebsd 如何对两个新产品进行增强} 原文链接： 译者：Canvis Me & ChatGPT 2023 年 11 月 2 日 FreeBSD 厂商峰会始终是深入了解各公司如何以及为何使用 FreeBSD 的绝佳机会。Metify 是屡获殊荣的 Mojo 平台背后的公司，今年将在周五的峰会上展示两款突破性新产品，正好给大家这样一次机会。 Metify Mojo 是一款虚拟设备，可以在任何地方发现、置备和维护服务器。Metify 首席技术官 Ian Evans 将讲述 FreeBSD 在打造 Mojo 过程中发挥的关键作用。 Metify 提供两个产品： Mojo Edge 数据中心置备平台——这是一套全面的解决方案，用于在数据中心和边缘发现、配置和置备裸机服务器与存储。方案注重简洁的用户体验，避免供应商锁定。该工具与 Metify 的 Photon ISP 平台配合，无缝管理地理位置分散的裸机资产。平台完全依赖 BSD 和 bhyve；随着 Oracle Cloud Infrastructure (OCI) 日趋成熟，转向 BSD 原生方案也指日可待。 Photon ISP 平台——这是前沿的解决方案：作为无线 ISP 服务\n为什么选择 FreeBSD？Metify 展示迁移到 FreeBSD 如何对两个新产品进行增强 {#为什么选择-freebsd-metify-展示迁移到-freebsd-如何对两个新产品进行增强}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 为什么选择 FreeBSD？Metify 展示迁移到 FreeBSD 如何对两个新产品进行增强 {#为什么选择-freebsd-metify-展示迁移到-freebsd-如何对两个新产品进行增强}

- 原文链接：<https://freebsdfoundation.org/blog/why-freebsd-metify-to-showcase-how-moving-to-freebsd-enhanced-two-new-products/>
- 译者：Canvis-Me & ChatGPT

2023 年 11 月 2 日

FreeBSD 厂商峰会始终是深入了解各公司如何以及为何使用 FreeBSD 的绝佳机会。Metify 是屡获殊荣的 Mojo 平台背后的公司，今年将在周五的峰会上展示两款突破性新产品，正好给大家这样一次机会。

Metify Mojo 是一款虚拟设备，可以在任何地方发现、置备和维护服务器。Metify 首席技术官 Ian Evans 将讲述 FreeBSD 在打造 Mojo 过程中发挥的关键作用。

![Ian Evans, CTO, Metify](https://github.com/Canvis-Me/Translated-articles/assets/55122738/e2fec470-18e6-41a0-acad-393237ca38c4)

Metify 提供两个产品：

- Mojo Edge 数据中心置备平台——这是一套全面的解决方案，用于在数据中心和边缘发现、配置和置备裸机服务器与存储。方案注重简洁的用户体验，避免供应商锁定。该工具与 Metify 的 Photon ISP 平台配合，无缝管理地理位置分散的裸机资产。平台完全依赖 BSD 和 bhyve；随着 Oracle Cloud Infrastructure (OCI) 日趋成熟，转向 BSD 原生方案也指日可待。

- Photon ISP 平台——这是前沿的解决方案：作为无线 ISP 服务的补充层，确保 4G/5G 与 Starlink 之间不间断的故障切换。它基于稳健的 FreeBSD 13.2 构建，完全取代了 Starlink 的路由器功能。这一创新将推动现有 Photon WISP 平台转型，该平台目前服务于我们在弗吉尼亚州布鲁蒙特的客户。

Metify 首席技术官 Ian Evans 评论道：“FreeBSD 是 Metify 技术栈的基石，帮助我们推动 Mojo 的创新。我们从 Linux 迁移到 FreeBSD，看中的是其许可证带来的灵活性，以及无与伦比的性能，这让我们能一次性置备数千个数据中心节点。此外，它还显著简化了我们的软件架构，同时提升了系统正常运行时间。”

在 FreeBSD 厂商峰会上，Evans 在 Metify 的演讲中将谈到：

- 从 Linux 转向 FreeBSD：Metify 为何以及如何从 Linux 换到 FreeBSD、从 KVM 换到 Bhyve。他还会讲 Metify 是怎样把 Bhyve 融入系统的。
- 简化带来的价值：借助 FreeBSD，Metify 精简了软件栈，提高了可靠性。Metify 还将介绍如何打造零接触的 FreeBSD 安装流程，并用 Ansible 实现技术栈自动化。
- 灵活性与创新：Metify 将讨论 FreeBSD 的许可结构如何在未来带来更大的灵活性（尤其是相比 Linux）。他还会介绍 Metify 如何用 FreeBSD 开发可通过 4G、5G 网络远程安装的设备，以及基于 FreeBSD、能通过 4G、5G 网络远程完成裸机置备的边缘设备。
- 更强的安全性：Metify 还将分享它如何把 FreeBSD 用作 Mojo 的安全网关，其中包括用 pf、ipfw、dummynet 和 NTOPNG 做流量监控的讨论。

你可以在峰会上 [亲自](https://freebsdfoundation.org/news-and-events/event-calendar/november-2023-freebsd-vendor-summit/) 听到 Ian 的演讲，也可以通过 [直播](https://youtube.com/live/k-AzShVdAHo) 在线观看。
