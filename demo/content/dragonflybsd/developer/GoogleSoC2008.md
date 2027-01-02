+++
title = "2008 年谷歌编程之夏"
template = "page.html"
weight = 37
date = 2026-12-17T18:06:55+08:00
updated = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/GoogleSoC2008.md"
nav_key = "dragonflybsd/developer/GoogleSoC2008.md"
edit_path = "developer/GoogleSoC2008.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "手动构建 X 及更多组件", path = "@/dragonflybsd/developer/manually_build_x_and_beyond.md" }
next = { title = "将 DragonFly 移植到 AMD64 架构", path = "@/dragonflybsd/developer/AMD64GSoC.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 32, 257]
+++
# 2008 年谷歌编程之夏 {#_2008-年谷歌编程之夏}

本页介绍 DragonFly 参与 2008 年谷歌编程之夏的情况。

我们获得了七个名额：[谷歌编程之夏 - DragonFly BSD](http://code.google.com/soc/2008/dragonfly/about.html)

## DragonFly 项目 {#dragonfly-项目}

### 增强 dma {#增强-dma}

- **Max Lindner**，导师 Matthias Schmidt

- 更多信息见[在 2008 年谷歌编程之夏期间增强 dma(8)](@/dragonflybsd/developer/EnhanceDmaGSoC.md)

### 将 DragonFly 移植到 AMD64 架构 {#将-dragonfly-移植到-amd64-架构}

- **Jordan Gordeev**，导师 Matthew Dillon

- 更多信息见[将 DragonFly 移植到 AMD64 架构](@/dragonflybsd/developer/AMD64GSoC.md)。

### RFC3542 支持 {#rfc3542-支持}

- **Dashu Huang**，导师 Hasso Tepper

- TCP/IP 应用的标准 API 是“sockets”接口。该 API 早在 1980 年代早期就为 Unix 开发，如今已在 DragonFly BSD 上实现，并支持 IPv6 应用。随着新需求出现，支持 IPv6 应用的 API 标准也从 RFC2292 演变为 RFC3542。然而，DragonFly BSD 目前只支持 RFC2292，不支持 RFC3542 的高级套接字 API；为跟上变化，我们需要让它支持 RFC3542。为此，我的工作将研究 DragonFly BSD 现有的 IPv6 栈，弄清其工作原理，并理解相关 RFC，以及 FreeBSD、OpenBSD 等其他 BSD 如何合并 RFC3542。这样一来，就能找出旧 IPv6 栈中需要改进的部分。最后，我将更新旧 IPv6 栈，使其支持 RFC3542。

### 比例份额用户态调度算法 {#比例份额用户态调度算法}

- **Mayur Narayan Bhosle**，导师 Jeffrey Hsu

- 彩票调度、Stride 调度等比例份额算法会按进程开始时声明的需求，为其分配成比例的资源（如 CPU）份额。传统调度器通过调整优先级实现公平或资源分配，但效果要长期才能观察到。而在比例份额调度器中，当我们动态调整资源需求时，可以在有界时间段内观察分配的公平性。

### 预期磁盘 I/O 调度器 {#预期磁盘-i-o-调度器}

- **Nirmal Thacker**，导师 Simon Schubert

- 本项目旨在为 DragonFlyBSD 开发预期磁盘 I/O 调度器。预期磁盘 I/O 调度器可确保预期启发式消除连续磁盘访问之间所有可能的欺骗性空闲，同时尽量维持良好的整体吞吐量。在 DragonFly BSD 操作系统中，它还必须考虑 MP 安全性因素。

### 带 DragonFly 专用 X 桌面的 LiveCD {#带-dragonfly-专用-x-桌面的-livecd}

- **Louisa Luciani**，导师 Sascha Wildner

- 更多信息见 LiveDVD 谷歌编程之夏（原文页面缺失）。

## 链接 {#链接}

- http://code.google.com/soc/2008/
