+++
title = "FreeBSD 在 OCI 运行时规范 v1.3 中获得正式支持"
template = "page.html"
weight = 29
date = 2026-12-18T01:05:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/freebsd-officially-supported-in-oci-runtime-specification-v1-3.md"
nav_key = "articles/2025-01/freebsd-officially-supported-in-oci-runtime-specification-v1-3"
edit_path = "2025-01/freebsd-officially-supported-in-oci-runtime-specification-v1-3.md"
updated = "2026-12-18T01:05:31+08:00"
prev = { title = "Robert Clausecker EuroBSDcon 2025 旅行报告", path = "@/articles/2025-01/eurobsdcon-2025-trip-report-robert-clausecker.md" }
next = { title = "FreeBSD OCI 容器简介", path = "@/articles/2025-01/oci-containers-on-freebsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 在 OCI 运行时规范 v1.3 中获得正式支持\nFreeBSD 在 OCI 运行时规范 v1.3 中获得正式支持 { freebsd 在 oci 运行时规范 v1 3 中获得正式支持} 原文：FreeBSD Officially Supported in OCI Runtime Specification v1.3 发布日期：2025 年 11 月 4 日 Open Container Initiative（OCI）运行时规范 的 1.3 版本已把 FreeBSD 列为官方支持的平台。该版本于 2025 年 11 月 4 日发布。这一里程碑是 FreeBSD 的重大成就，也凝聚着社区志愿者多年来的不懈努力：他们一直致力于把云原生容器技术带到这个平台。 FreeBSD 迈出重要一步 { freebsd 迈出重要一步} OCI 运行时规范收录 FreeBSD，是个分水岭式的时刻，巩固了 FreeBSD 作为现代云原生工作负载一级平台的地位。有了官方的 OCI 支持，FreeBSD 用户现在可以放心使用容器工具和编排平台构成的完整生态，因为他们面对的是标准化、厂商无关的规范。对已经在生产环境中运行 FreeBSD 的组织来说，这为采用符合行业标准的容器化应用部署策略打开了大门，也让 FreeBSD 成为云基础设施、边缘计算和企业部署更加有吸引力的选择。 在 FreeBSD 虚拟化传统的基础上更进一步 { 在 freebsd 虚拟化传统\nFreeBSD 在 OCI 运行时规范 v1.3 中获得正式支持 {#freebsd-在-oci-运行时规范-v1-3-中获得正式支持}\nFreeBSD 迈出重要一步 {#freebsd-迈出重要一步}\n在 FreeBSD 虚拟化传统的基础上更进一步 {#在-freebsd-虚拟化传统的基础上更进一步}\n凝聚多年努力的社区成果 {#凝聚多年努力的社区成果}\n展望未来 {#展望未来}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 在 OCI 运行时规范 v1.3 中获得正式支持 {#freebsd-在-oci-运行时规范-v1-3-中获得正式支持}

- 原文：[FreeBSD Officially Supported in OCI Runtime Specification v1.3](https://freebsdfoundation.org/blog/freebsd-officially-supported-in-oci-runtime-specification-v1-3/)
- 发布日期：2025 年 11 月 4 日

[Open Container Initiative（OCI）运行时规范](https://github.com/opencontainers/runtime-spec/releases/tag/v1.3.0) 的 1.3 版本已把 FreeBSD 列为官方支持的平台。该版本于 2025 年 11 月 4 日发布。这一里程碑是 FreeBSD 的重大成就，也凝聚着社区志愿者多年来的不懈努力：他们一直致力于把云原生容器技术带到这个平台。

## FreeBSD 迈出重要一步 {#freebsd-迈出重要一步}

OCI 运行时规范收录 FreeBSD，是个分水岭式的时刻，巩固了 FreeBSD 作为现代云原生工作负载一级平台的地位。有了官方的 OCI 支持，FreeBSD 用户现在可以放心使用容器工具和编排平台构成的完整生态，因为他们面对的是标准化、厂商无关的规范。对已经在生产环境中运行 FreeBSD 的组织来说，这为采用符合行业标准的容器化应用部署策略打开了大门，也让 FreeBSD 成为云基础设施、边缘计算和企业部署更加有吸引力的选择。

## 在 FreeBSD 虚拟化传统的基础上更进一步 {#在-freebsd-虚拟化传统的基础上更进一步}

新增的云原生容器支持，与 FreeBSD 本已强大的虚拟化能力相得益彰，尤其是强大的 FreeBSD jail 技术：二十多年来，它一直是这套操作系统的基石。实际上，FreeBSD 上的 OCI 容器以 jail 作为底层隔离机制，把 jail 在安全与资源管理上的优势，同符合 OCI 标准的容器在可移植性和生态上的优势结合起来。两种技术结合，FreeBSD 用户于是两全其美：既有 jail 为人熟知的轻量、安全隔离，又有标准化的工具链和镜像格式，正是它们让容器在现代软件开发中无处不在。

## 凝聚多年努力的社区成果 {#凝聚多年努力的社区成果}

这一成就是大量开发工作的结晶：工作由志愿者 Doug Rabson 牵头，OCI 社区、FreeBSD 项目和 FreeBSD 基金会的众多贡献者提供了支持与协作。通往官方 OCI 支持的道路上，有几个关键里程碑：

- 2021 年：Samuel Karp 发布了 *runj*，这是 FreeBSD 的首个 OCI 运行时，可配合 *containerd* 使用，证明在该平台上运行 OCI 容器确实可行。
- 2022 年：Doug Rabson 为 Buildah 和 Podman 这两个关键的容器管理工具添加了 FreeBSD 支持。这项工作需要对 FreeBSD 内核做重要修改，才能满足 OCI 运行时规范的要求，实际上为今天的正式认可铺平了道路。
- 2024 年：Dave Cottlehuber 牵头纳入 FreeBSD 官方 OCI 镜像，这些镜像首次随 14.2 出现，可在 Docker Hub 和 GitHub Container Registry 上获取。
- 2025 年：Doug Rabson 牵头把 FreeBSD 作为平台加入 OCI 运行时规范，该支持在 v1.3 中提供。

FreeBSD 基金会借此机会，向 Samuel Karp 和 Doug Rabson 为推动这项计划所付出的不懈努力表示肯定，并向所有帮助 FreeBSD 成为完全受支持的 OCI 平台的贡献者致以诚挚谢意。

## 展望未来 {#展望未来}

官方 OCI 运行时规范支持如今已经落地，FreeBSD 比以往任何时候都更有能力满足现代基础设施与应用开发的需求。我们期待看到社区如何利用这一能力，在 FreeBSD 上构建创新解决方案。
