+++
title = "FreeBSD 特色开发项目（滚动更新）"
template = "page.html"
weight = 3
date = 2026-12-18T12:16:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/di-1.7-jie-freebsd-zi-xiang-mu.md"
nav_key = "articles/2025-01/di-1.7-jie-freebsd-zi-xiang-mu"
edit_path = "2025-01/di-1.7-jie-freebsd-zi-xiang-mu.md"
updated = "2026-12-18T12:16:28+08:00"
prev = { title = "目录", path = "@/articles/mu-lu.md" }
next = { title = "zfs 速查手册", path = "@/articles/2025-01/zfs.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 31, 32, 257]
critical_text = "FreeBSD 特色开发项目（滚动更新）\nFreeBSD 特色开发项目（滚动更新） { freebsd 特色开发项目 滚动更新} 译注 现行官网页面已精简为项目摘要，本文依据较详尽的版本译出，正文未按摘要页删减。 警告 正在校对，请谨慎参考。 本节介绍 FreeBSD 基金会赞助的项目。 本节是对 Projects 的翻译。 由 FreeBSD 基金会赞助、社区贡献的 FreeBSD 特色项目 FreeBSD 基金会通过资金和资源，支持 FreeBSD 操作系统的开发活动，重点是提升 FreeBSD 的安全性、性能和可用性。我们与社区携手，共同确保 FreeBSD 能够长期存续发展。 基金会开展哪些开发项目，取决于多种因素：与核心团队讨论需要填补的开发空白，开发工作对改进项目的总体影响，以及基金会能够提供的资金。这些项目如下。 如想参与，请访问 FreeBSD 项目页面。 改进笔记本睡眠管理 { 改进笔记本睡眠管理} 正在进行 作为更大规模的 笔记本改进项目 的一部分，我们正在开发对较新的 S0ix 睡眠/休眠状态的支持。许多现代笔记本使用 S0ix，而非较早的 S3 标准。在 S0ix 状态下，操作系统要负责确定哪些设备需要先进入睡眠，CPU 才能关闭；只有所有条件都满足后，固件才会自动关闭 CPU。 你可以在 此处关注项目进展。 将 MIT Kerberos 引入 FreeBSD { 将 mit kerberos 引入\nFreeBSD 特色开发项目（滚动更新） {#freebsd-特色开发项目-滚动更新}\n改进笔记本睡眠管理 {#改进笔记本睡眠管理}\n将 MIT Kerberos 引入 FreeBSD {#将-mit-kerberos-引入-freebsd}\n改进 bhyve 虚拟机监视器对 libvirt 的支持 {#改进-bhyve-虚拟机监视器对-libvirt-的支持}\n在 FreeBSD 上管理 bhyve 虚拟机监视器的图形用户界面（GUI） {#在-freebsd-上管理-bhyve-虚拟机监视器的图形用户界面-gui}\nFreeBSD 用户空间开发 {#freebsd-用户空间开发}\n改进 FreeBSD 上的 OpenJDK {#改进-freebsd-上的-openjdk}\nOCI 容器支持 {#oci-容器支持}\n基于 Jail/Bhyve 实现 OCI 容器，支持 Podman 和 Buildah {#基于-jail-bhyve-实现-oci-容器-支持-podman-和-buildah}\nUnionFS 稳定性与增强 {#unionfs-稳定性与增强}\nUnionFS 项目旨在稳定并增强 UnionFS 在 FreeBSD 上的实用性，重点包括：对只读文件系统做表面修改，让多个 jail 共享同一基础并简化升级，以及借助分层预打包镜像支持容器场景 {#unionfs-项目旨在稳定并增强-unionfs-在-freebsd-上的实用性-重点包括-对只读文件系统做表面修改-让多个-jail-共享同一基础并简化升级-以及借助分层预打包镜像支持容器场景}\nOpenZFS 分级速率限制 {#openzfs-分级速率限制}\n该项目旨在通过引入类似配额可配置的分级速率限制，控制读/写操作次数和读/写带宽，从而提升系统性能和资源管理 {#该项目旨在通过引入类似配额可配置的分级速率限制-控制读-写操作次数和读-写带宽-从而提升系统性能和资源管理}\nAMD IOMMU {#amd-iommu}\n开发完整的 FreeBSD AMD IOMMU（输入输出内存管理单元）驱动的项目 {#开发完整的-freebsd-amd-iommu-输入输出内存管理单元-驱动的项目}\nFreeBSD 图形化安装程序 {#freebsd-图形化安装程序}\n开发 FreeBSD 图形化安装界面的项目 {#开发-freebsd-图形化安装界面的项目}\nFreeBSD 对 RISC-V 64 位的支持 {#freebsd-对-risc-v-64-位的支持}\n为 64 位 RISC-V 架构提供支持的项目 {#为-64-位-risc-v-架构提供支持的项目}\nFreeBSD 的视觉辅助子系统 {#freebsd-的视觉辅助子系统}\n为盲人、低视力和色盲用户提供子系统的项目 {#为盲人、低视力和色盲用户提供子系统的项目}\n改进音频 {#改进音频}\n加强 FreeBSD 的音频堆栈，以改善对现代音频硬件和软件应用程序的支持 {#加强-freebsd-的音频堆栈-以改善对现代音频硬件和软件应用程序的支持}\n完善 CI {#完善-ci}\n改进持续集成 (CI) 基础设施，以确保更可靠和高效的软件开发和测试过程 {#改进持续集成-ci-基础设施-以确保更可靠和高效的软件开发和测试过程}\n将 FreeBSD 作为 cloud-init 一级平台 {#将-freebsd-作为-cloud-init-一级平台}\n增强对 cloud-init 的支持，使 FreeBSD 成为 Tier I 平台，改善 FreeBSD 在云环境中的集成和可用性 {#增强对-cloud-init-的支持-使-freebsd-成为-tier-i-平台-改善-freebsd-在云环境中的集成和可用性}\nFreeBSD 上的 OpenStack {#freebsd-上的-openstack}\nFreeBSD 上的 OpenStack 项目旨在将 OpenStack 云基础设施与 FreeBSD 操作系统无缝集成，利用 FreeBSD 的独特功能，同时保持与 OpenStack 标准的兼容性 {#freebsd-上的-openstack-项目旨在将-openstack-云基础设施与-freebsd-操作系统无缝集成-利用-freebsd-的独特功能-同时保持与-openstack-标准的兼容性}\nWiFi 更新 – Intel 驱动程序和 802.11ac {#wifi-更新-–-intel-驱动程序和-802-11ac}\n此更新支持了当前一代 Intel WiFi 设备和 802.11ac 标准，来改善无线连接性 {#此更新支持了当前一代-intel-wifi-设备和-802-11ac-标准-来改善无线连接性}\n改进 Bhyve {#改进-bhyve}\nI/O 性能测量 {#i-o-性能测量}\n虚拟机工具 {#虚拟机工具}\n文档更新 {#文档更新}\n为 arm64 客户创建的扁平设备树 {#为-arm64-客户创建的扁平设备树}\n在 Azure 和 Hyper-V 上的 FreeBSD {#在-azure-和-hyper-v-上的-freebsd}\n自动化 Azure Marketplace 中 FreeBSD 镜像的构建过程 {#自动化-azure-marketplace-中-freebsd-镜像的构建过程}\n进行中的工作 {#进行中的工作}\n移植 .NET (dotnet) {#移植-net-dotnet}\n将“dotnet”原生移植到 FreeBSD，初始版本为 8，后续版本的移植 **正在进行** {#将-dotnet-原生移植到-freebsd-初始版本为-8-后续版本的移植-正在进行}\nFreeBSD 集群现代化 {#freebsd-集群现代化}\n加强 FreeBSD 项目基础设施、提升其能力，并为用户提供更好的服务的倡议 {#加强-freebsd-项目基础设施、提升其能力-并为用户提供更好的服务的倡议}\nOlivier Certner 的杂项更新 {#olivier-certner-的杂项更新}\nFreeBSD 源代码树各部分的杂项更新 {#freebsd-源代码树各部分的杂项更新}\nFreeBSD 14 CIS 基准（互联网安全中心） {#freebsd-14-cis-基准-互联网安全中心}\n在 FreeBSD 上的 VPP {#在-freebsd-上的-vpp}\n将矢量数据包处理（VPP）框架移植到 FreeBSD，来增强网络性能能力 {#将矢量数据包处理-vpp-框架移植到-freebsd-来增强网络性能能力}\n网络夏季实习 {#网络夏季实习}\n文档和测试实习 {#文档和测试实习}\n解决 OpenSSL 3 / LLVM 16 Port 问题 {#解决-openssl-3-llvm-16-port-问题}\nSIMD 增强的 libc {#simd-增强的-libc}\nCapsicum 实习 {#capsicum-实习}\n无线实习 {#无线实习}\n改进 kinst DTrace 提供程序 {#改进-kinst-dtrace-提供程序}\n使用日志化软更新的文件系统快照 {#使用日志化软更新的文件系统快照}\nWireGuard 审查、更新与集成 {#wireguard-审查、更新与集成}\nLLDB 改进第三部分 – 内核调试支持 {#lldb-改进第三部分-–-内核调试支持}\nLLDB 改进第二部分 – 额外的 CPU 支持、跟踪 Fork 操作和 SaveCore 功能 {#lldb-改进第二部分-–-额外的-cpu-支持、跟踪-fork-操作和-savecore-功能}\nLLDB 改进第一部分 – 改进基础设施 {#lldb-改进第一部分-–-改进基础设施}\n针对 Linuxulator 兼容性的改进 {#针对-linuxulator-兼容性的改进}\n更新 DRM 图形驱动 {#更新-drm-图形驱动}\nZStd 集成到 OpenZFS {#zstd-集成到-openzfs}\n提升 if_bridge 性能 {#提升-if-bridge-性能}\n可扩展性和性能提升 {#可扩展性和性能提升}\n改进 Linuxulator 诊断 {#改进-linuxulator-诊断}\nFUSE 用户空间文件系统更新 {#fuse-用户空间文件系统更新}\n集成 SDIO {#集成-sdio}\nUSB 大容量存储目标 {#usb-大容量存储目标}\n现代化博通 Wi-Fi {#现代化博通-wi-fi}\n开箱即用的无头模式 {#开箱即用的无头模式}\nZFS 的“RAID-Z 扩展”功能开发 {#zfs-的-raid-z-扩展-功能开发}\n将 'blacklistd' 守护进程移植到 FreeBSD {#将-blacklistd-守护进程移植到-freebsd}\n在 FreeBSD 中集成 VIMAGE 支持 {#在-freebsd-中集成-vimage-支持}\n增强网络栈虚拟化项目 {#增强网络栈虚拟化项目}\nFreeBSD 的多路径 TCP {#freebsd-的多路径-tcp}\n移植 FreeBSD ARMv8 64 位 ARM {#移植-freebsd-armv8-64-位-arm}\n集成 Newcons 控制台驱动 {#集成-newcons-控制台驱动}\n改进硬件性能计数器支持 {#改进硬件性能计数器支持}\n确保安全地移除挂载文件系统的磁盘设备 {#确保安全地移除挂载文件系统的磁盘设备}\n对 FreeBSD TCP 堆栈的改进 {#对-freebsd-tcp-堆栈的改进}\n无线网状网络支持 {#无线网状网络支持}\n扁平设备树项目 {#扁平设备树项目}\n高可用存储项目 {#高可用存储项目}\n网络栈虚拟化项目 {#网络栈虚拟化项目}\n基于 FreeBSD Jail 的虚拟化项目 {#基于-freebsd-jail-的虚拟化项目}\nDTrace 用户空间项目 {#dtrace-用户空间项目}\n移植 DAHDI FreeBSD 驱动程序 {#移植-dahdi-freebsd-驱动程序}\n资源容器项目 {#资源容器项目}\nBSNMP 改进项目 {#bsnmp-改进项目}\nFreeBSD 和 PC-BSD 中的 IPv6 支持 {#freebsd-和-pc-bsd-中的-ipv6-支持}\n为 Intel 驱动程序实现 GEM、KMS 和 DRI 支持 {#为-intel-驱动程序实现-gem、kms-和-dri-支持}\n五种新的 TCP 拥塞控制算法 {#五种新的-tcp-拥塞控制算法}\n前馈时钟同步算法 {#前馈时钟同步算法}\n实现 xlocale API {#实现-xlocale-api}\n分析 FreeBSD 的 IPv6 栈性能 {#分析-freebsd-的-ipv6-栈性能}\n实现守护进程 auditdistd {#实现守护进程-auditdistd}\nGrowfs 已挂载的文件系统 {#growfs-已挂载的文件系统}\n文档项目基础设施增强 {#文档项目基础设施增强}\n支持 ARMv7 的超级页（SuperPage） {#支持-armv7-的超级页-superpage}\n原生 iSCSI 内核栈 {#原生-iscsi-内核栈}\nCapsicum 集成 {#capsicum-集成}\n基于 Autofs 的自动挂载程序 {#基于-autofs-的自动挂载程序}\nUEFI 引导集成 {#uefi-引导集成}\n为 OpenCrypto 添加 AES 模式 {#为-opencrypto-添加-aes-模式}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 特色开发项目（滚动更新） {#freebsd-特色开发项目-滚动更新}

>**译注**
>
>现行官网页面已精简为项目摘要，本文依据较详尽的版本译出，正文未按摘要页删减。

>**警告**
>
>正在校对，请谨慎参考。

本节介绍 FreeBSD 基金会赞助的项目。

本节是对 [Projects](https://freebsdfoundation.org/our-work/projects/) 的翻译。

**由 FreeBSD 基金会赞助、社区贡献的 FreeBSD 特色项目**

FreeBSD 基金会通过资金和资源，支持 FreeBSD 操作系统的开发活动，重点是提升 FreeBSD 的安全性、性能和可用性。我们与社区携手，共同确保 FreeBSD 能够长期存续发展。

基金会开展哪些开发项目，取决于多种因素：与核心团队讨论需要填补的开发空白，开发工作对改进项目的总体影响，以及基金会能够提供的资金。这些项目如下。

如想参与，请访问 [FreeBSD 项目页面](https://www.freebsd.org/projects/)。

## 改进笔记本睡眠管理 {#改进笔记本睡眠管理}


**正在进行**

作为更大规模的 [笔记本改进项目](https://github.com/FreeBSDFoundation/proj-laptop) 的一部分，我们正在开发对较新的 S0ix 睡眠/休眠状态的支持。许多现代笔记本使用 S0ix，而非较早的 S3 标准。在 S0ix 状态下，操作系统要负责确定哪些设备需要先进入睡眠，CPU 才能关闭；只有所有条件都满足后，固件才会自动关闭 CPU。

你可以在 [此处关注项目进展](https://reviews.freebsd.org/D49595)。


## 将 MIT Kerberos 引入 FreeBSD {#将-mit-kerberos-引入-freebsd}

**正在进行**

实现更常用的 MIT Kerberos，以提升与其他操作系统的互操作性。


## 改进 bhyve 虚拟机监视器对 libvirt 的支持 {#改进-bhyve-虚拟机监视器对-libvirt-的支持}

**正在进行**

改进虚拟化 API（libvirt），使其能够管理 bhyve 虚拟机的完整生命周期，包括创建、启动、关机和销毁。该项目还将增强 libvirt 对 bhyve 虚拟机基本网络配置的支持。


## 在 FreeBSD 上管理 bhyve 虚拟机监视器的图形用户界面（GUI） {#在-freebsd-上管理-bhyve-虚拟机监视器的图形用户界面-gui}

**正在进行**

该项目将为 FreeBSD 开发一款类似 Proxmox 的图形界面，专门用于管理 bhyve 和 jail。系统后端使用 Golang 开发，前端则使用 Svelte，构建现代、响应式的界面。

项目目标是提供直观而强大的图形界面，简化虚拟化和容器化操作。现代化的 GUI 将使 FreeBSD 对系统管理员更友好，并增强其在虚拟化领域的竞争力。

你可以在 [此处关注项目进展](https://github.com/AlchemillaHQ/Sylve)。



## FreeBSD 用户空间开发 {#freebsd-用户空间开发}

**正在进行**

FreeBSD 向来被认为是一款稳定性极高、安全可靠的服务器操作系统。不过，它也完全可以作为桌面操作系统使用，这一点毋庸置疑。FreeBSD 项目早已意识到桌面使用场景的需求，因此发起了用户空间开发计划，以提升用户体验。这项计划也与另一项规模更大的赞助工作相呼应，后者旨在改进 FreeBSD 在现代笔记本电脑上的表现。

## 改进 FreeBSD 上的 OpenJDK {#改进-freebsd-上的-openjdk}

**正在进行**

本项目的主要目标是改进 OpenJDK 在 FreeBSD/amd64 和 FreeBSD/arm64 平台上的支持。为此，我们将与 FreeBSD 及 OpenJDK 社区密切合作，共同识别并解决问题和缺失的功能。在可能的情况下，相关工作会提交至上游。我们的一个重要目标，是让 OpenJDK 的 JCK 测试套件在 FreeBSD 上通过。

此外，该项目还着力于在 FreeBSD 平台上打造强大的 Java 生态系统。我们将加入 FreeBSD 企业工作组，通过邮件列表和博客定期发布更新，并广泛征集想法和测试反馈，以此与社区保持积极互动。同时，项目还将为 FreeBSD 上的 OpenJDK 搭建并维护持续集成系统。


## OCI 容器支持 {#oci-容器支持}

**正在进行**

### 基于 Jail/Bhyve 实现 OCI 容器，支持 Podman 和 Buildah {#基于-jail-bhyve-实现-oci-容器-支持-podman-和-buildah}

**联系人：** Doug Rabson [dfr@rabson.org](mailto:dfr@rabson.org)

[开放容器计划 (OCI)](https://opencontainers.org/) 为云原生容器格式和运行时制定了开放的行业标准，以确保平台一致性。[OCI 工作组](https://github.com/opencontainers/wg-freebsd-runtime) 正在为 FreeBSD 制定这些标准，实现方式包括 jail，并可能借助 FreeBSD 的 **[bhyve](https://docs.freebsd.org/en/books/handbook/virtualization/#virtualization-host-bhyve)** 虚拟化管理程序支持轻量级虚拟机——这样就能在 FreeBSD 主机上的容器中运行 FreeBSD 以外的其他操作系统。

FreeBSD 项目成员 Doug Rabson 开发了 **ocijail**，这是一种兼容 OCI 的 FreeBSD jail 运行时实验工具。该工具旨在与容器管理系统（如 Podman 和 Buildah）集成，提供完善的容器管理体验。

**在 OCI 容器中运行应用程序的优势：**

* **标准化：** 确保不同环境间的兼容性和互操作性，简化开发和部署过程。
* **可移植性：** 封装应用程序及其依赖项，使其能够在任何支持 OCI 的环境中一致运行。
* **高效性：** 轻量且高效，具备快速启动时间和最佳资源利用率，减少了与传统虚拟机相比的开销。
* **隔离性：** 提供类似虚拟机的强隔离功能，但开销较小，适合微服务和现代架构。它确保应用程序独立安全运行，避免冲突，增强了系统稳定性。

Doug Rabson 的 [GitHub 仓库](https://github.com/dfr/ocijail) 中有与 Podman 和 Buildah 集成的初始代码。在 Open Source Summit Seattle 之前的 Container Plumbing Day 活动上，Doug Rabson 就 **ocijail** 的实现发表了演讲，你可以在 [这里](https://www.youtube.com/watch?v=pggcc6fi-ow) 观看。

Doug 还撰写了一篇 [文章](https://freebsdfoundation.org/freebsd-container-images/)，讨论预构建 FreeBSD OCI 容器镜像所实现的功能。FreeBSD 项目计划用现有的容器镜像基础设施（例如 Docker Hub 和 [GitHub 容器注册表](https://github.blog/2020-09-01-introducing-github-container-registry/)）来管理这些镜像，或者由 FreeBSD 自己的基础设施托管镜像注册表。

更多信息请访问：**[ocijail (GitHub)](https://github.com/dfr/ocijail)**

## UnionFS 稳定性与增强 {#unionfs-稳定性与增强}

**正在进行**

### UnionFS 项目旨在稳定并增强 UnionFS 在 FreeBSD 上的实用性，重点包括：对只读文件系统做表面修改，让多个 jail 共享同一基础并简化升级，以及借助分层预打包镜像支持容器场景 {#unionfs-项目旨在稳定并增强-unionfs-在-freebsd-上的实用性-重点包括-对只读文件系统做表面修改-让多个-jail-共享同一基础并简化升级-以及借助分层预打包镜像支持容器场景}

**联系人：** Olivier Certner [olce@freebsd.org](mailto:olce@freebsd.org)

由 Olivier Certner 领导的 FreeBSD UnionFS 项目，专注于增强并稳定 UnionFS 的功能，特别是分层文件系统、jail、容器和存储优化等场景。Jason Harmening 多年来一直参与 UnionFS 开发，持续解决 vnode 锁、whiteout 管理以及其他系统性问题等关键难题。该项目涉及大量代码重写，团队也进行了细致的协调，确保每项变更都合理，并与项目目标一致。相关的重要审查包括 [D44288](https://reviews.freebsd.org/D44288)、[D44601](https://reviews.freebsd.org/D44601)、[D44788](https://reviews.freebsd.org/D44788) 和 [D45398](https://reviews.freebsd.org/D45398)。

**项目的主要贡献：**

1. **UnionFS 功能：**

    * **表面修改：** 允许对只读文件系统（如 CDROM、NFS）做更改，而不改动原始文件。适用于创建临时或永久的私人副本。
    * **Jail：** 支持多个 jail 共享基础文件系统，简化更新并提高存储效率。
    * **容器：** 支持具有可修改顶层的预打包容器镜像，类似于 Docker。
    * **存储优化：** 把基于 HDD 的文件系统叠加在基于 SSD 的文件系统之上，既优化存储使用，又发挥两者的优势。


2. **协调与开发：**

    * Olivier Certner 与 Jason Harmening 协作，继续开发和稳定 UnionFS。Certner 的做法是尽量缩小变更范围，同时确保变更符合总体目标，即重写 UnionFS 的大部分代码。

3. **审查贡献：**

    * **[D44288](https://reviews.freebsd.org/D44288)：** 实现了 VOP\_UNP\_\*，并移除了对 VSOCK vnode 的特殊处理。
    * **[D44601](https://reviews.freebsd.org/D44601)：** 解决了对 vnode 私有数据的非法访问问题，并提出了强制卸载的测试方案。
    * **[D44788](https://reviews.freebsd.org/D44788)：** 修复了 unionfs\_rename 中的多个锁定问题，并尽量缩小变更范围以保证稳定性。
    * **[D45398](https://reviews.freebsd.org/D45398)：** 重新设计了锁方案，使其只锁定一个 vnode；经过多轮审查，最终于 7 月 13 日提交。

4. **咨询：**

    * **Whiteout 处理 ([D45987](https://reviews.freebsd.org/D45987))：** 与 Kirk McKusick 和 Jason Harmening 合作，解决了 tmpfs 中 rename/rmdir 操作期间 whiteout 条目的问题；该问题涉及 UnionFS 导出的元数据。

这是一项全方位的努力，旨在确保 UnionFS 可靠、高效，适用于 FreeBSD 的现代用例，包括 jail、容器和复杂的存储配置。


## OpenZFS 分级速率限制 {#openzfs-分级速率限制}

**正在进行**

### 该项目旨在通过引入类似配额可配置的分级速率限制，控制读/写操作次数和读/写带宽，从而提升系统性能和资源管理 {#该项目旨在通过引入类似配额可配置的分级速率限制-控制读-写操作次数和读-写带宽-从而提升系统性能和资源管理}

**联系人：** Pawel Dawidek [pjd@freebsd.org](mailto:pjd@freebsd.org)

FreeBSD 的 OpenZFS 分级速率限制项目，旨在通过引入分级速率限制，显著增强 OpenZFS 文件系统。这些限制可像配额一样配置，用来控制读/写操作次数和读/写带宽，从而提升系统性能、改善资源管理。

OpenZFS 尤其适合虚拟化、容器化（使用 jail 框架）等大规模、高要求的应用，这些应用需要对资源消耗进行精确控制。该项目将实现读、写、总操作次数以及读、写、总带宽的限制。限制在 ZPL（ZFS POSIX 层）强制执行，确保下层数据集不会超过父数据集配置的限制。

**主要功能：**

* **分级强制执行：**  限制将在 ZPL 层强制执行，确保下层数据集不会超过其父数据集上配置的限制。
* **六个新属性：**
  * **ratelimit bw read：** 限制每秒读取的字节数。
  * **ratelimit bw write：** 限制每秒写入的字节数。
  * **ratelimit bw total：** 限制每秒可以读取或写入的总字节数。
  * **ratelimit op read：** 限制每秒的读操作次数（数据或元数据读取）。
  * **ratelimit op write：** 限制每秒的写操作次数（数据或元数据写入）。
  * **ratelimit op total：** 限制每秒读或写操作（数据或元数据）的总次数。

这些增强旨在精确控制资源消耗，使 OpenZFS 更适合高需求环境。分级速率限制实施后，资源管理将更加高效，FreeBSD 操作系统的整体稳健性和可靠性也随之提升。

**更多信息：**  [OpenZFS 分级速率限制 (GitHub)](https://github.com/openzfs/zfs/pull/16205)


## AMD IOMMU {#amd-iommu}

**正在进行**

### 开发完整的 FreeBSD AMD IOMMU（输入输出内存管理单元）驱动的项目 {#开发完整的-freebsd-amd-iommu-输入输出内存管理单元-驱动的项目}

**联系人：** Konstantin Belousov [kib@FreeBSD.org](mailto:kib@FreeBSD.org)

AMD 与 FreeBSD 基金会共同发起了一个新项目，开发完整的 FreeBSD AMD IOMMU（输入输出内存管理单元）驱动程序。该项目旨在让 FreeBSD 完全支持超过 256 核的系统，并集成 CPU 映射、bhyve 集成等高级功能。

开发 AMD IOMMU 驱动，对提升 FreeBSD 管理高核数系统的能力至关重要，有助于优化性能、加强资源管理。该驱动能更高效地分配硬件资源，改善 FreeBSD 在高需求环境中的整体功能与可扩展性。

**更多信息：**  **[Konstantin Belousov 的代码提交 (GitHub)](https://github.com/freebsd/freebsd-src/commits/main/?author=kostikbel)**

## FreeBSD 图形化安装程序 {#freebsd-图形化安装程序}

**正在进行**

### 开发 FreeBSD 图形化安装界面的项目 {#开发-freebsd-图形化安装界面的项目}

**联系人：** Pierre Pronchery [pierre@freebsdfoundation.org](mailto:pierre@freebsdfoundation.org)

用户第一次尝试新操作系统时，遇到的第一个挑战就是安装过程，而安装过程也决定了他们对系统的第一印象。如今，大多数操作系统的安装程序都提供图形界面，RedHat Enterprise Linux、Ubuntu、Debian GNU/Linux 等流行系统都是如此。在 FreeBSD 等 UNIX 系统中，图形化安装也越来越常见。无论用户技术水平如何，安装过程都直接影响公众对平台的印象。

已有多个项目把 FreeBSD 打造成面向桌面的系统，GhostBSD 就是一个重要例子，它提供了图形化安装程序。不过，GhostBSD 的安装程序依赖用 Python 编写的 Gtk+ 界面；如果把它整合进 FreeBSD 常规的镜像生成流程，安装介质可能会大幅增大。此外，这种方法还要求在 Ports 中引入并维护新的项目。

为解决这个问题，有人提出了一个采用 BSD 许可证的 `Xdialog`(1) 替代方案，并借鉴了现有 `bsdinstall`(8) 和 `bsdconfig`(8) 工具的经验。新工具名为 `gbsddialog`(1)，它提供图形化安装功能，同时与当前安装程序基础设施共享资源。Xdialog 已于 2006 年发布，如今已经过时；与之不同，gbsddialog 是一个现代化、高效的替代方案，既占用空间最小，又保持了 FreeBSD 精简的镜像生成流程。

FreeBSD 14.0 发布后，项目完成了概念验证原型。FreeBSD 基金会随后用两个月时间做出了可用的实现。最终，项目在 2024 年 AsiaBSDCon 的 WIP（半成品）环节展示了功能齐全的图形化安装程序，标志着 FreeBSD 安装过程在易用性和视觉吸引力方面迈出了一大步。

**更多信息：**  **[图形安装程序 (GitHub)](https://github.com/Jehops/freebsd-doc/blob/2024q2_ff/website/content/en/status/report-2024-01-2024-03/bsdinstall.adoc)**

## FreeBSD 对 RISC-V 64 位的支持 {#freebsd-对-risc-v-64-位的支持}

**正在进行**

### 为 64 位 RISC-V 架构提供支持的项目 {#为-64-位-risc-v-架构提供支持的项目}

**联系人：** [Mitchell Horne](mailto:mhorne@FreeBSD.org)

**联系人：** [Ruslan Bukin](mailto:br@FreeBSD.org)

**联系人：** [Jari Sihvola](mailto:jsihv@gmx.com)

FreeBSD/RISC-V 项目旨在让 FreeBSD 支持 [RISC-V 指令集架构](https://riscv.org/)。

**更多信息：**  **[RISC-V 支持](https://wiki.freebsd.org/riscv)**  **(FreeBSD.org)**

## FreeBSD 的视觉辅助子系统 {#freebsd-的视觉辅助子系统}

**正在进行**

### 为盲人、低视力和色盲用户提供子系统的项目 {#为盲人、低视力和色盲用户提供子系统的项目}

**联系人：** [Joe Mingrone](mailto:jrm@freebsdfoundation.org)

该项目是为盲人、低视力和色盲用户构建“视觉辅助子系统”的起点。新功能将包括盲文刷新显示子系统、虚拟终端控制台与语音合成器之间的通信通道、高对比度 TUI 工具，以及一本无障碍书籍，记录 FreeBSD 上可用的辅助技术。

项目交付物包括：

* 修改基础系统中的 TUI 工具，提供高对比度选项，并视情况处理 GUI 终端模拟器和 vt(4) 环境变量的“NO COLOR”。更新手册页，说明新功能。
* 新增选项：在启动对话框菜单中选择“安装”或“高对比度安装”，即可用高对比度模式运行 bsdinstall(8)。
* 为 vt(4) 和语音合成器提供新的通信方式。手册将更新，说明这些新功能。
* 盲文设备框架，可能以 Port 形式提供 <https://brltty.app>，其中包含盲文刷新显示的“驱动程序”。如果时间允许，还包括其语音功能。
* 新工具将为 bsdinstall(8) 实现对话框，提供适合屏幕阅读器的简单文本界面。
* 新的“语音安装”选项通过新的 CLI 工具运行 bsdinstall(8)。由于语音合成器和 BRLTTY 采用类似 GPL 的许可证发布，该功能将作为概念验证提供（在会议和社交网络上提供视频和演示）。
* 在文档库中新增“无障碍”书籍，介绍新的视觉辅助子系统以及 Ports 中的相关工具。

## 改进音频 {#改进音频}

**正在进行**

### 加强 FreeBSD 的音频堆栈，以改善对现代音频硬件和软件应用程序的支持 {#加强-freebsd-的音频堆栈-以改善对现代音频硬件和软件应用程序的支持}

**联系人：** Christos Margiolis [christos@FreeBSD.org](mailto:christos@FreeBSD.org)

FreeBSD 的音频堆栈虽然以高质量著称，却一直缺乏维护。一个新项目打算全面增强这套堆栈，处理框架、实用程序和内核驱动中的 bug，改善整体功能。

近期的开发取得了多项重要改进。FreeBSD 14.1-RELEASE 和 14-STABLE 现已支持异步音频设备分离，音频设备管理因此更加灵活。过时的“snd_clone”框架已由 DEVFS_CDEVPRIV(9) 取代，后者同样随 FreeBSD 14.1-RELEASE 和 14-STABLE 发布，使设备管理框架更加现代化。

音频系统修复了多处崩溃和 bug，`snd_hda`(4) 在笔记本电脑上的支持也得到改善，音频性能因此更稳定可靠。OSS API 的增强改进了 SNDCTL_AUDIOINFO 和 SNDCTL_ENGINEINFO 两个 IOCTL 的实现，提高了兼容性和功能性。

新实现包括启动 `audio`(3) 这一 OSS 音频和 MIDI 库，并接管 `virtual_oss`(8) 的维护：两者都有助于扩展 FreeBSD 音频堆栈的功能。

展望未来，该项目计划开发新的 `audio`(8) 工具和蓝牙管理工具，进一步改善用户体验，并增强 `mixer`(3) 和 `mixer`(8)。此外，项目将改进文档和测试套件，确保全面的测试与用户指导。项目还在进行一项实验，尝试自动生成 `snd_hda`(4) 引脚补丁；如果成功，音频配置将大大简化。

这些努力旨在全面提升 FreeBSD 的音频能力，提供更好的用户支持与功能，并巩固 FreeBSD 在高质量音频方面的声誉。

**更多信息：**  **[音频堆栈改进 (GitHub)](https://github.com/Jehops/freebsd-doc/blob/2024q2_ff/website/content/en/status/report-2024-04-2024-06/audio.adoc)**

## 完善 CI {#完善-ci}

**正在进行**

### 改进持续集成 (CI) 基础设施，以确保更可靠和高效的软件开发和测试过程 {#改进持续集成-ci-基础设施-以确保更可靠和高效的软件开发和测试过程}

**联系人：** Li-Wen Hsu: [lwhsu@FreeBSD.org](mailto:lwhsu@FreeBSD.org)

2024 年第一季度，我们与项目贡献者和开发人员合作，满足他们的测试需求；同时与外部项目和公司合作，让他们通过在 FreeBSD 上进行更多测试来改进产品。

2024 年第一季度，FreeBSD 项目加强了持续集成（CI）基础设施。Christos Margiolis 领导的团队与贡献者和外部项目合作，满足测试需求，并改善在 FreeBSD 上的产品测试。

主要成果包括：用退役机器上的零件升级测试虚拟机的磁盘和内存；把 stable/13 任务的构建环境更新到 13.3-RELEASE；将主分支上的 i386 构建改为在 amd64 上交叉构建。

**正在进行**的工作包括：合并关键审查、向 CI 集群添加新硬件、设计预提交 CI 系统以及拉取/合并请求系统。团队还在利用 CI 集群构建发布产物、简化 CI/测试环境设置，并重新设计硬件测试实验室。
未来计划包括：收集 CI 任务和想法，为虚拟机客户机测试配置公共网络访问，实现裸金属硬件测试套件，增加针对 -CURRENT 的 DRM Port 构建测试，以及运行 ztest 测试。团队的目标是改进 FreeBSD 在 CI 流水线中的支持，并与托管 CI 提供商合作。

**更多信息：**  **[持续集成 (GitHub)](https://github.com/Jehops/freebsd-doc/blob/2024q2_ff/website/content/en/status/report-2024-01-2024-03/ci.adoc)**

## 将 FreeBSD 作为 cloud-init 一级平台 {#将-freebsd-作为-cloud-init-一级平台}

**正在进行**

### 增强对 cloud-init 的支持，使 FreeBSD 成为 Tier I 平台，改善 FreeBSD 在云环境中的集成和可用性 {#增强对-cloud-init-的支持-使-freebsd-成为-tier-i-平台-改善-freebsd-在云环境中的集成和可用性}

**联系人：** Mina Galić [freebsd@igalic.co](mailto:freebsd@igalic.co)

Cloud-init 现已成为在云中配置服务器的标准。过去一年半里，FreeBSD 对 cloud-init 的支持有了显著改善。今年的重点是与 cloud-init 开发者和 FreeBSD 基金会密切合作，改进 FreeBSD，使 cloud-init 团队能够直接测试未来对 FreeBSD 代码路径的更改。

为此，FreeBSD 必须在 LXD（和 Incus）的控制下运行，并由 lxd-agent（或 incus-agent）管理。最近已经出现了一些可见的改进。一个小型测试框架用 sh 编写，正在逐步迁移到 OpenTofu/Terraform。该框架会安装并测试 cloud-init-devel 和 cloud-init 的最新版本。为支持这项工作，项目创建了专用的公共代码库，其中包含 FreeBSD 13 和 14 在 amd64 和 aarch64 上的 cloud-init-devel 和 cloud-init 最新版本。

此外，Linux 的 vsock 测试框架也已移植到 FreeBSD。项目基于 HyperV Socket 驱动创建了 VirtIO Socket 驱动框架，并由此改进了 HyperV 套接字的多个方面。上游已接受其中部分改进，但仍需更多工作。

最新的 cloud-init 24.1 系列经过了测试并发布。它修复了一些长期存在的错误，例如在 BSD 上将 /run/cloud-init 移到 /var/run/cloud-init，以及纠正 user_groups 的 homedir 参数。此次发布还包含社区为 OpenBSD 代码路径贡献的多个修复。

展望未来，这项工作有几个关键任务。首要任务是完成 FreeBSD VirtIO Socket 驱动程序，并修复 Go 运行时以支持 FreeBSD 上的 VirtIO。把 lxd-agent 的依赖项及 lxd-agent 本身移植到 FreeBSD 同样至关重要。这些工作将与 BSD 上 cloud-init 的进一步改进以及在不同云提供商上的额外测试交替进行。

**更多信息：**  **[Cloud-Init (GitHub)](https://github.com/Jehops/freebsd-doc/blob/2024q2_ff/website/content/en/status/report-2024-01-2024-03/cloud-init.adoc)**

## FreeBSD 上的 OpenStack {#freebsd-上的-openstack}

**正在进行**

### FreeBSD 上的 OpenStack 项目旨在将 OpenStack 云基础设施与 FreeBSD 操作系统无缝集成，利用 FreeBSD 的独特功能，同时保持与 OpenStack 标准的兼容性 {#freebsd-上的-openstack-项目旨在将-openstack-云基础设施与-freebsd-操作系统无缝集成-利用-freebsd-的独特功能-同时保持与-openstack-标准的兼容性}

**联系人：** Chih-Hsin Chang [starbops@hey.com](mailto:starbops@hey.com)，Li-Wen Hsu [lwhsu@FreeBSD.org](mailto:lwhsu@FreeBSD.org)

**第一季度：**

2024 年第一季度，项目取得了重大进展。团队提交了 BSDCan 2024 的提案，并参加 AsiaBSDCon 2024，分享移植经验、收集宝贵反馈，从而完善了项目方向。团队审查了第一阶段的任务，做了必要调整，并让第二、第三阶段的计划与长期目标保持一致。一项关键技术成果是验证了 bhyve 串口控制台可通过 TCP 工作。团队还制作了演示视频，展示项目进展和功能。

**第二季度：**

第二季度继续取得进展。团队在 BSDCan 2024 上做了题为“朝着强大的基于 FreeBSD 的云：移植 OpenStack 组件”的报告，提高了项目的知名度，也吸引了潜在贡献者。概念验证（POC）站点从单节点扩展到三节点，其间进行了详细的环境配置和网络规划。团队还开始把基础迁移到 FreeBSD 15.0-CURRENT，以跟上 FreeBSD 的最新发展。

此外，团队开始把手动安装步骤和代码补丁转成 FreeBSD Port，以简化安装。一个重要的里程碑是开始为 FreeBSD 实例和 OpenStack Ironic 服务主机做裸机配置。

**后续计划：**

下一季度的工作重点是完善这些进展，进一步增强项目的稳健性和易用性。具体计划包括把 OpenStack 组件从 Xena 升级到更近期的版本，因为 Xena 已接近生命周期终点。欢迎社区提出建议和贡献，帮助实现这些目标。

**更多信息：**  [OpenStack (GitHub)](https://github.com/Jehops/freebsd-doc/blob/2024q2_ff/website/content/en/status/report-2024-04-2024-06/openstack.adoc)

## WiFi 更新 – Intel 驱动程序和 802.11ac {#wifi-更新-–-intel-驱动程序和-802-11ac}

**正在进行**

### 此更新支持了当前一代 Intel WiFi 设备和 802.11ac 标准，来改善无线连接性 {#此更新支持了当前一代-intel-wifi-设备和-802-11ac-标准-来改善无线连接性}

**联系人：** Björn Zeeb [bz@freebsd.org](mailto:bz@freebsd.org)

2023 年 11 月，FreeBSD 基金会启动了一项重大计划，改进 iwlwifi 驱动程序；该驱动对在 FreeBSD 上支持 Intel Wi-Fi 芯片至关重要。这个项目由 FreeBSD 开发者 Cheng Cui 领导，并与 Björn Zeeb 合作，旨在通过多个关键里程碑增强 FreeBSD 的无线功能。

项目的主要目标之一是解决影响 iwlwifi 驱动程序的多个关键问题报告（PR）。团队采用系统化且富有创意的调试技术，成功解决了 PR 271979、273985、274382 和 275710 中记录的问题。例如，用铝箔包裹纸板来隔离信号，这种方法颇为新颖，实践证明对识别和修复这些问题非常有效。

该项目还着力提高系统稳定性。通过审查和实施补丁，FreeBSD 13.3-RELEASE 和即将发布的 14.1 的稳定性显著改善。项目还重视启用硬件支持的加密功能，为此创建了 PR 277095 和 277100，以应对复杂的调试场景。

另一个重点是改善对 802.11n 标准的支持。项目利用深厚的领域专业知识，并采用 Linux 中的 Driver API 跟踪等新调试技术，解决了 PR 276083。这一改进对推进项目目标和改善 FreeBSD 无线性能至关重要。

此外，该项目为确保 FreeBSD 13.3 顺利发布发挥了重要作用。团队重现用户报告的问题并测试后续修复，为操作系统的整体可靠性和性能做出了贡献。

增强 iwlwifi 驱动程序的工作改善了 FreeBSD 对 Intel Wi-Fi 的支持，为用户带来更好的无线性能和稳定性。后续工作将继续提升 FreeBSD 的网络能力，使其成为更强大、更可靠的操作系统。

**更多信息：**  [Wi-Fi 增强（FreeBSD 基金会）](https://freebsdfoundation.org/blog/improving-and-debugging-freebsds-intel-wi-fi-support-cheng-cuis-key-role-in-the-iwlwifi-project/)

---

以下为 **已完成** 部分

---

## 改进 Bhyve {#改进-bhyve}

对 FreeBSD 虚拟机监视器的各种改进

**联系人：** [Chris Moerz](mailto:freebsd@ny-central.org)

### I/O 性能测量 {#i-o-性能测量}

最近，Bhyve 生产用户之间的讨论凸显了正式进行 I/O 性能分析的必要性。为此，团队开始用一组 shell 脚本和 benchmarks/fio 包测试不同配置，重点评估不同的存储后端、内存设置、CPU 固定选项，以及底层存储和虚拟磁盘的块大小。团队还比较了不同 CPU 制造商、客户机与主机环境的性能。

### 虚拟机工具 {#虚拟机工具}

FreeBSD 基金会的企业工作组认为，需要一套类似 jail 工具的 Bhyve 工具集。于是有了“vmstated”的开发：这是一款用基本 FreeBSD 工具构建的守护进程和管理实用程序。Vmstated 通过 UCL 配置，提供灵活的虚拟机管理，具备类似 jail 的命令集、状态转换钩子等功能。该工具已在 ports 中以 sysutils/vmstated 提供，并在 GitHub 上持续更新。欢迎贡献和反馈。

### 文档更新 {#文档更新}

FreeBSD 手册和 Porter 手册有几处更新，重点涉及虚拟化、Bhyve 配置和 Bhyve 客户机管理。对 Bhyve 手册页结构的更新审查**正在进行**，并计划进一步改进内容。欢迎对此次更新提出反馈。

### 为 arm64 客户创建的扁平设备树 {#为-arm64-客户创建的扁平设备树}

Mark Johnston 和 Andrew Turner 合作，编写了为 arm64 bhyve 客户机构建扁平设备树（FDT）的基本例程。FDT 描述 CPU、内存、UART、PCIe 控制器、中断控制器和平台定时器等硬件组件，客户机操作系统需要了解这些组件。

**更多信息：** [Bhyve 更新（GitHub）](https://github.com/Jehops/freebsd-doc/blob/2024q2_ff/website/content/en/status/report-2024-01-2024-03/bhyve.adoc)

## 在 Azure 和 Hyper-V 上的 FreeBSD {#在-azure-和-hyper-v-上的-freebsd}

### 自动化 Azure Marketplace 中 FreeBSD 镜像的构建过程 {#自动化-azure-marketplace-中-freebsd-镜像的构建过程}

**联系人：**

* Microsoft FreeBSD 集成服务团队：bsdic@microsoft.com
* FreeBSD Azure 发布工程团队：releng-azure@FreeBSD.org
* Wei Hu: whu@FreeBSD.org
* Souradeep Chakrabarti: schakrabarti@microsoft.com
* Li-Wen Hsu: lwhsu@FreeBSD.org

第一季度，团队成功解决了所有阻塞问题，在 Azure Marketplace 上发布了 FreeBSD 13.3-RELEASE，用户因而可以在云环境中使用它。

### 进行中的工作 {#进行中的工作}

团队目前专注于几个关键任务：

* **自动化镜像构建和发布过程：** 目前**正在进行**的工作，是实现镜像构建和发布过程的自动化，以便把这些改进合并到 FreeBSD 的 src/release/ 仓库中。
* **构建和发布快照：** 快照构建正在开发，并发布到 Azure 社区图库，为用户提供最新的开发和更新。

## 移植 .NET (dotnet) {#移植-net-dotnet}

### 将“dotnet”原生移植到 FreeBSD，初始版本为 8，后续版本的移植 **正在进行** {#将-dotnet-原生移植到-freebsd-初始版本为-8-后续版本的移植-正在进行}

**联系人：** Gleb Popov [arrowd@freebsd.org](mailto:arrowd@freebsd.org)

FreeBSD 上的 .NET 支持（**dotnet**）让开发者可以不受限制地选择自己喜欢的平台。有了这种兼容性，开发者既能利用 FreeBSD 的独特优势，又能保持与 .NET 一致的开发环境。

新的 .NET 原生移植目前支持 **amd64** 架构（对 **aarch64** 的支持**正在进行**中），把 .NET 运行时版本 8 带到了 FreeBSD。它既保证了完全兼容，又利用了 FreeBSD 的性能和安全特性，让开发者能够充分发挥 FreeBSD 的能力。

将 .NET 移植到 FreeBSD 是一项协作工作，许多社区贡献者参与其中。Gleb Popov（**arrowd@FreeBSD.org**）维护 .NET 移植，**[thefrank](https://github.com/Thefrank)**、Naram Qashat（**cyberbotx@cyberbotx.com**）和 Szczepan Ćwikliński（**[sec](https://github.com/sec)**）也做出了重要贡献。团队与 dotnet 上游项目积极合作，包括在 GitHub 上提交 PR。正是大家的共同努力，让 .NET 得以在 FreeBSD 上运行。

**更多信息：** **[dotnet (GitHub)](https://github.com/dotnet)**

## FreeBSD 集群现代化 {#freebsd-集群现代化}

### 加强 FreeBSD 项目基础设施、提升其能力，并为用户提供更好的服务的倡议 {#加强-freebsd-项目基础设施、提升其能力-并为用户提供更好的服务的倡议}

**联系人：** Joseph Mingrone [jrm@freebsdfoundation.org](mailto:jrm@freebsdfoundation.org) 和 Philip Paeps [phil@freebsd.org](mailto:phil@freebsd.org)

FreeBSD 基金会投入 10 余万美元，在芝加哥部署了一套服务器集群，以加强 FreeBSD 项目的基础设施、提升其能力，并为用户提供更好的服务。为支持这一扩展，基金会与 NYI 合作，后者慷慨地在其芝加哥设施中提供了四个机架。

新的集群配置旨在优化 FreeBSD 项目的运营效率，包括：

* **两台路由器：** 用于疏导网络流量。
* **五个软件包构建器：** 用于加快软件包发布。
* **三台通用服务器：** 提升 FreeBSD 项目面向公众和开发者的服务（如 Bugzilla、Git、Phabricator、Wiki 等）的可用性和性能。
* **两个软件包镜像站：** 一个托管在芝加哥的新集群，另一个在加州的 ISC。它们属于 FreeBSD 项目不断扩大的 pkg.FreeBSD.org 和 download.FreeBSD.org 服务器网络，这些服务器战略性地分布在全球各地，可加快软件包下载。
* **两台 CI 服务器：** 用于提高自动化代码测试的速度和效率。
* **一台管理堡垒服务器：** 这是管理集群的安全入口，运行集群管理团队（clusteradm）工具、集群 DNS、监控以及其他管理系统所需的服务。

这套硬件预计将显著提升 FreeBSD 项目的处理能力和服务响应速度。

FreeBSD clusteradm 团队在新集群的集成阶段发挥了关键作用。

* **硬件兼容性和固件调试：** 为确保服务器固件与 FreeBSD 兼容，团队需要克服初期的多个障碍。集群依赖机器能够从网络启动，并要求可靠的带外管理。
* **网络配置和自动化：** 服务器能够可靠启动后，团队进行了网络配置，包括集群内部 DNS、数据包过滤规则以及与互联网的 BGP 会话。
* **自动化和系统配置：** 团队的自动化工具大大简化了服务器的安装和配置。用临时 FreeBSD 安装解决了一些启动问题后，服务器通过网络启动进入集群安装镜像，并用标准集群构建完成安装。
* **监控和管理集成：** 团队在管理服务器上安装并配置了监控代理，把新站点接入项目的中央监控系统。集群管理和故障排查因此更加高效，稳定性和性能也有了保障。
* **最终系统安装和网络服务设置：** 团队用工具自动重新安装管理服务器，配置路由和防火墙，并在光纤上行链路上启用 BGP 会话，从而完成了集成。新集群由此投入运行，性能和安全性也得到优化。

## Olivier Certner 的杂项更新 {#olivier-certner-的杂项更新}

**已完成**

### FreeBSD 源代码树各部分的杂项更新 {#freebsd-源代码树各部分的杂项更新}

**联系人：** Olivier Certner [olce@freebsd.org](mailto:olce@freebsd.org)

2024 年第二季度，长期承包商 Olivier Certner 在源代码树的多个部分开展工作：

* [rtprio(2)](https://man.freebsd.org/cgi/man.cgi?query=rtprio&sektion=2&format=html)：将每个运行队列的队列数量从 64 增加到 256。
* **Vnode 回收/ZFS ARC 回收：** 审查了 [bug #275594](https://bugs.freebsd.org/bugzilla/show_bug.cgi?id=275594) 的修复，与上游沟通以获取并测试回移，发布了一份 EN，并将其作为 13.3-RELEASE-p2 应用；同时开始长期工作，改进 vnode 回收机制，并确保 ZFS 传递正确的信息。
* **ULE 调度器：** 更新为使用单个运行队列，而不再使用 3 个运行队列；后者是为了满足 POSIX 对 SCHED\_FIFO/SCHED\_RR 优先级级别数量的合规要求。
* **杂项：** 完成了大量（26 项）评审和 ports 更新，并调查了 DRM 问题。
* 在 FreeBSD Journal 上发表了 [EuroBSDCon 2023 大会报告](https://freebsdfoundation.org/eurobsdcon-2023/)。

## FreeBSD 14 CIS 基准（互联网安全中心） {#freebsd-14-cis-基准-互联网安全中心}

**已完成**

这是一份全面的安全加固指南，旨在帮助用户安全、高效地配置 FreeBSD 系统。

**联系人：** Moin Rahman [bofh@freebsd.org](mailto:bofh@freebsd.org)

这份新的 CIS 基准涵盖以下关键领域：

* **用户和组管理：** 按照最佳实践指南，安全管理用户账户和组。
* **服务配置：** 安全配置基本服务的建议。
* **文件系统和权限：** 管理文件系统安全和权限的最佳实践。
* **网络配置：** 保护网络设置、防止未经授权访问和攻击的建议。
* **审计和日志记录：** 设置稳健的日志和审计、以监控系统活动的说明。

这份基准是系统管理员、安全审计员以及必须遵守行业标准和法规的组织的重要资源。我们欢迎 FreeBSD 社区提供反馈，帮助我们不断完善这些指南。安全工作最讲究协作，我们期待看到社区如何利用并扩展这一新资源。

我们衷心感谢 FreeBSD 社区为这份基准做出的重要贡献。特别感谢基准撰写者 Moin Rahman、编辑 Carole Fennelly、评审 Jason Kafer 和 Rick Miller、项目经理 Joe Mingrone，以及 CIS 的 Justin Brown 和 Eric Pinnell。同时感谢 [Verisign](https://www.verisign.com/) 资助了 CIS FreeBSD 14 基准的部分创建费用，也感谢 [FreeBSD 基金会的慷慨捐赠者](https://freebsdfoundation.org/our-donors/donors/) 的支持。

**更多信息：** [FreeBSD 14 基准](https://freebsdfoundation.org/blog/new-cis-freebsd-14-benchmark-secure-your-systems-with-expert-guided-best-practices/)（FreeBSD 基金会）

## 在 FreeBSD 上的 VPP {#在-freebsd-上的-vpp}

### 将矢量数据包处理（VPP）框架移植到 FreeBSD，来增强网络性能能力 {#将矢量数据包处理-vpp-框架移植到-freebsd-来增强网络性能能力}

**联系人：** Tom Jones [tj@freebsdfoundation.org](mailto:tj@freebsdfoundation.org)

FreeBSD 上的矢量数据包处理（VPP）项目旨在把 VPP 这一开源的高性能用户空间网络栈移植到 FreeBSD。VPP 通过矢量化操作和并行处理优化数据包处理，非常适合软件定义网络（SDN）和网络功能虚拟化（NFV）应用。这项工作于 2023 年 11 月启动，由专注于网络性能的 FreeBSD 开发者 Tom Jones 在 FreeBSD 基金会的合同下领导。

关键里程碑包括：修复 VPP 在 FreeBSD 上的构建，确保其能够编译和运行；验证并补充基本功能；开发全面的测试和回归套件，以维护可靠性和稳定性。性能基准测试帮助识别并解决潜在瓶颈，并提出改进和优化建议。

文档工作聚焦 FreeBSD 特有的 API 和用法，为开发者和用户提供清晰的指导。VPP 的 FreeBSD 移植成功完成，简化了安装和部署，用户用起来更加方便。

VPP 的 FreeBSD 移植取得了成功，目前**正在进行**的工作旨在进一步增强其能力。持续的改进和优化将确保 FreeBSD 的网络性能保持强劲高效，巩固其在高速网络应用中的适用性。

**更多信息：** **[Vector Packet Processor (GitHub)](https://github.com/adventureloop/vpp)**


## 网络夏季实习 {#网络夏季实习}

**已完成**

Naman Sood 是 FreeBSD 基金会的夏季实习生，从事与网络相关的任务。实习开始时，Naman 提交了对 FreeBSD 自带防火墙之一 pf 的改进。例如，他们完成了 Luiz Amaral 开始的工作，使 pfsync（pf 的状态表同步接口）的流量可以通过 IPv6 传输。他们还提交了为 pf 完全圆锥 NAT 实现 RFC 4787 第 1 和第 3 条要求的工作。完全圆锥 NAT 会把来自内部 IP/端口的全部请求映射到同一个外部 IP/端口，因此 Nintendo Switch 等设备能够在运行于 FreeBSD 上的 pf 后面正常工作。Naman 还承担了一些杂项任务，例如探索如何从 Klaus P. Ohrhallinger 发起的 FreeBSD 项目 VPS 中提取 TCP 检查点和故障转移工作，并为 pw(8) 和 du(1) 提交 bug 修复。

## 文档和测试实习 {#文档和测试实习}

**已完成**

2023 年 7 月，Yan-Hao Wang 开始在基金会进行夏季实习，承担各种任务。计划的工作包括：

* 构建一款在线手册页面编辑器
* 更新 FreeBSD 的 jenkins-tinderbox
* 为 /bin、/sbin、/usr/bin 和 /usr/sbin 中的用户空间工具添加测试用例
* 研究开发 FreeBSD 手册页面和文档的“专家系统”
* 修复 libxo 问题，并编写相关测试
* 调查 RPI4 和 IPV6 待办事项的开发路线图

针对 FreeBSD 手册页和文档的“专家系统”将是一个尽力而为的概念验证任务：把手册页和手册等 FreeBSD 文档导入向量数据库，让 ChatGPT 等大型语言模型能够“阅读”它们，从而在回答 FreeBSD 相关问题时给出更好的答案。


## 解决 OpenSSL 3 / LLVM 16 Port 问题 {#解决-openssl-3-llvm-16-port-问题}

**已完成**

FreeBSD 主分支中的 OpenSSL 更新到版本 3 后，许多 Port 构建错误必须在 FreeBSD 14.0 发布前解决。与 OpenSSL 3 和 LLVM 15 相关的大多数关键问题已经修复，但使用 LLVM 16 时，另有约 800 个 Port 无法构建，导致完整的 Ports 树构建跳过 2800 个依赖 Port。穆罕默德·莫伊努尔（Moin）·拉赫曼将完成这项耗时而繁琐的工作，修复所有与 OpenSSL 3 和 LLVM 16 更新相关的 Port 问题。

## SIMD 增强的 libc {#simd-增强的-libc}

完成

现代计算机架构提供了 SIMD（单指令多数据）指令集扩展，可以一次处理多个数据。SIMD 技术常用于视频编解码、图形渲染和科学计算等数值应用，也有助于基本的数据处理任务，例如 libc 函数所执行的任务。虽然其他 libc 实现已经提供了标准 libc 函数的 SIMD 增强版本，但 FreeBSD 的 libc 大体上还没有。罗伯特·克劳塞克（Robert Clausecker）发起的这个项目，旨在为相关的 libc 库函数提供 SIMD 增强版本，从而提高链接这些函数的软件的性能。由于大多数 FreeBSD 软件都会用到这些 libc 函数，这些增强预计会让大量程序受益。项目主要关注 amd64，目标是按照 x86_64 psABI 定义的架构级别，生成 SIMD 优化的实现。

如果某些例程能从更高架构级别提供的附加指令中受益，计划为它们提供多个实现。通常是一个基线版或 x86-64-v2 版例程，外加以 x86-64-v3 和 x86-64-v4 各一个例程。计划建立基准测试套件，以确定这些例程对 libc 性能的影响。今后的工作可以让这些例程适配 i386，或移植到 arm64（ASIMD、SVE）、ppc64/ppc64le 等其他架构，前提是有足够的兴趣。

**技术细节**

优化的例程计划用汇编实现，以确保不依赖特定工具链。对于动态链接的可执行文件，计划用 ifunc 机制在运行时为每个例程选择最佳实现。在可能的情况下，程序会查询一个环境变量，让用户选择不同的架构级别，或完全禁用 SIMD 增强。对于静态链接的可执行文件，或直接调用函数时（例如通过隐藏别名从 libc 内部调用），计划提供调度跳板。跳板第一次被调用时，会解析到一个调度函数，由它决定使用哪个实现。调度函数把目标实现写入跳板使用的函数指针，然后尾调用选定的例程；下一次调用时，就会直接调用正确的函数。这两种机制都将做到线程安全和异步信号安全。最佳实现通常采用 CPU 支持的最高架构级别。不过，受硬件限制，例如热许可和 AVX-SSE 转换惩罚，某些处理器上架构级别 v3 和 v4 未必有吸引力。实现读取字符串时可能越过末尾，但会确保不跨越页边界。在未设置段限制时，这种越界读取是无害的，但可能让 valgrind 之类的分析工具困惑。处理以 NUL 结尾的字符串时，尤其需要高性能。

**文档**

新的手册页 simd(7) 将记录 SIMD 增强函数。该页面会向用户说明 libc 如何选择实现，以及如何配置这一行为。environ(7)、string(3)、bstring(3) 等其他手册页将视需要补充交叉引用和附加信息。内部文档将解释调度和函数选择机制。这些机制不打算提供给用户代码，因此不会生成面向最终用户的文档。视需要，还可能生成有关基准测试和测试设置的附加文档。最终报告将说明所采用的技术，并给出最终的性能改进结果。

## Capsicum 实习 {#capsicum-实习}

**已完成**

2023 年 6 月 1 日到 9 月 1 日，Jake Freeland 将在基金会实习，参与 Capsicum 的开发；Capsicum 是 FreeBSD 的沙箱框架，设计目的是限制授予应用程序和库的能力。Capsicum 模型简单而安全，但围绕该框架的进展在近年来逐渐放缓。Capsicum 的核心思想直观易懂：一旦进入能力模式，资源获取和外部通信就会受到严格限制。按这一原则设计程序相对容易，但现有的应用程序原本并非为沙箱设计，需要在这种环境中运行时，问题便接踵而来。要确定哪些操作会导致 Capsicum 违规并不容易，而预先打开尚未请求或命名的资源更是不可能。此外，开发人员在动手实现 Capsicum 功能之前，必须充分了解程序。这些原因共同解释了为什么 Capsicum 化的工作逐渐放缓。

这次实习将涉及多个项目，整体目标是振兴 Capsicum，主要目标是改善并简化开发者把现有程序 Capsicum 化的体验。Capsicum 最大的敌人是陡峭的学习曲线。要让程序支持能力模式，通常需要重构，开发者必须了解哪些操作会导致 Capsicum 违规，并知道如何重构程序来避免违规。有时这一过程相对简单，但较大的程序往往需要按需获取资源，弄清如何满足这些需求可能很困难。让开发者有更多工具可以方便地把程序 Capsicum 化，将显著降低上述学习曲线。Capsicum 化一旦变得简单，就会有更多开发者采用它。

**项目**

**1. 跟踪 Capsicum 违规**

撰写本文时，要让程序支持 Capsicum，开发者必须手动分析代码，找出 Capsicum 违规。如果能有一个工具在运行时跟踪应用程序，并确定违规发生的位置，那会很方便。这一功能可以通过在 ktrace(1) 中增加一个选项标志来实现。其思路是：在通常返回 ENOCAP 的位置挂钩，记录该位置，然后正常继续执行。David Chisnall 提出的差异修订 https://reviews.freebsd.org/D33248 也可以用来通过信号通知记录的违规。

**2. Capsicum 化 syslogd(8)**

syslogd 守护进程负责读取消息，并记录到系统控制台、日志文件和其他机器。日志记录是任何操作系统都不可缺少、且往往颇为敏感的职责，因此 syslogd 理应用 Capsicum 进行沙箱化。通过 ktrace(1) 跟踪 Capsicum 违规后，将重新设计 syslogd，使其在能力模式下运行。syslog.conf 配置文件为 syslogd 指定要监视的设施和程序，以及对应的日志文件位置。有了这一约定，我们就能解析 syslog.conf，确定 syslogd 正常运行所需的资源。在启动时就解析 syslog.conf 并完成沙箱化并不可行：只要收到 SIGHUP 信号，syslogd 就会重新处理配置，并可能需要新的资源。为解决这个问题，应把 syslogd 拆成两个并发进程：一个处理日志，另一个监听 SIGHUP、读取配置文件，并在必要时把能力传给另一个进程。

**3. Capsicum 化 NFS 守护进程**

NFS 套件由许多守护进程组成，包括 nfsd(8)、mountd(8)、rpcbind(8)、rpc.statd(8)、rpc.lockd(8) 和 rpc.tlsservd(8)。该项目的重点是 Capsicum 化 rpcbind。rpcbind 守护进程负责把 RPC 程序号转换为标准的通用 DARPA 地址。这个程序非常适合 Capsicum 化，因为它通常以 root 身份运行，是很有价值的攻击目标。快速浏览 usr.sbin/rpcbind/rpcbind.c: 152 可以发现，rpcbind 限制自己至少使用 128 个资源，这说明它可能会按需请求打开任意文件。这显然会成为 Capsicum 化的障碍，因为我们在能力模式下无法打开任意文件。我们可能需要使用类似 libcasper(3) 的机制（或其他类似机制），在需要时把能力传给 rpcbind。目前记录到的命名资产请求包括：rpc 锁文件、日志文件、网络配置文件、用于线程唤醒的管道和 rpcbind 套接字。毫无疑问，还有更多。可能还会完成对其他 NFS 守护进程的 Capsicum 化。

**4. Capsicum 化 ggatec(8) 和 ggated(8)**

GEOM Gate 网络设施提供对存储设备的远程访问，建立在 FreeBSD 的 GEOM 框架之上。与 NFS 类似，设备导出可以在导出文件 /etc/gg.exports 中管理。ggate 工具是 Capsicum 化的主要候选对象，因为它们以 root 身份运行、处理网络请求，而且还曾在 CVE-2021-29630 中遭遇远程代码执行。ggatec 是客户端工具，用于创建 ggate 设备并与 ggated 通信。远程主机和设备路径都由命令行参数指定，因此 Capsicum 化 ggatec 应该相对简单，进入能力模式前预打开文件和套接字即可。ggated 工具读取 /etc/gg.exports 或指定的替代导出文件，为 ggatec 处理 GEOM Gate 请求。所需资源似乎都在命令行参数和导出文件中指定，因此进入能力模式前预打开这些资源应该就够了。

**5. Capsicum 化 tftpd(8)**

tftpd 服务器实现了简单文件传输协议（RFC 1350），允许远程读取 tftpd 参数中指定的文件。所需资源都提前指定，因此 tftpd 的 Capsicum 化应该只需要预打开目录。

**6. Capsicum 化 ntpd(8)**

与 syslogd(8) 和 rpcbind(8) 不同，ntpd 的代码库似乎分成了大约一百个大文件。根据手册页，这些文件都有名称，很容易预打开：配置文件、漂移文件、网络接口设备、密钥文件、日志文件、pid 文件和统计文件。假设不需要任意文件，Capsicum 化过程应该相对温和。

**7. Capsicum 化 libarchive(3)**

libarchive 库负责压缩和解压缩多种流行的归档格式。我们已经注意到，iconv(3) 获取共享库时会引发 Capsicum 违规。一个临时解决方案是在 unzip(1) 中预打开这些 iconv(3) 文件，但这实际上应该由 libarchive 完成。libarchive Capsicum 化的目标，是在能力模式下实现与归档格式无关的创建和提取。这或许可以通过在标准 API 之外增加 Capsicum 专用接口来实现。如果可行，下一步就是 Capsicum 化 tar(1)。大多数 tar 文件都提取到当前目录，因此 Capsicum 化过程应包括打开当前目录的文件描述符，并把所有获取文件系统资源的调用改为对应的 at() 版本。例如，把 open() 改为 openat()。

**8. 完成 SIGCAP 违规信号实现**

David Chisnall 提出的差异修订 <https://reviews.freebsd.org/D33248> 提议在发生 Capsicum 违规时可选地发送 SIGCAP 信号。遗憾的是，该修订尚未完成，几个月来也没有更新。完成这项修订并加入 SIGCAP 信号，可以让那些利用违规信号来调试 Capsicum 违规的程序更容易调试。我们可以用 SIGCAP 告诉代码退回替代路径，而不必等待可能被调试器拦截的 SIGTRAP。此外，有了明确的 Capsicum 违规信号，违规跟踪工具就能记录 Capsicum 特有的失败。例如，设置 kern.trap enotcap = 1 后，任何 Capsicum 违规都会触发 SIGTRAP 并终止程序。但程序究竟是因为违规而终止，还是因为不相关的 SIGTRAP 信号而终止，并不清楚。把 kern.trap enotcap 改为发送 SIGCAP，就能消除这种混淆。SIGCAP 信号还可以为前述 ktrace(1) 提供另一种跟踪 Capsicum 违规的方法：ktrace(1) 可以拦截并记录 SIGCAP 调用，再用适当的信号处理程序让原程序恢复执行。

## 无线实习 {#无线实习}

**已完成**

En-Wei Wu 是 2022 年谷歌编程之夏的贡献者，他于 2023 年初开始在 FreeBSD 基金会实习，专注于 FreeBSD 的无线驱动程序和工具。工作分为三个部分。

wtap(4) 是 Monthadar Al Jaberi 和 Adrian Chadd 于 2012 年推出的 net80211(4) Wi-Fi 模拟器。En-Wei 将扩展 wtap，增加对 802.11b 之外更多 802.11 物理层的支持。wtap 的其他工作还包括加入 WPA/WPA2/WPA3 支持，以便测试 wpa supplicant(8) 和 hostapd(8)。

项目将为 hostapd(8) 添加 WPA2 预认证支持。WPA2 是 IEEE 802.11i 规范中定义的认证协议，如今通常用于把无线站点认证到接入点。该协议的一部分功能，是让站点能预先同一个或多个接入点完成认证，从而实现快速漫游。FreeBSD 用于构建支持 WPA 的接入点的 hostapd 程序，缺少对这方面协议的支持。此任务将移植现有的 Linux 代码，以支持 hostapd 中的预认证，主要工作是重写部分用户态多播代码并测试结果。对 FreeBSD 之外第三方源码的修改，应在适用时提交到相应上游项目。

802.11 驱动程序方面的工作也将完成。ath10k 驱动程序将通过接手并完成 Adrian Chadd 开始的工作来移植。同时，还将协助 Bjoern Zeeb 开发和测试 rtw88、rtw89 等 Realtek 驱动程序。

## 改进 kinst DTrace 提供程序 {#改进-kinst-dtrace-提供程序}

**已完成**

DTrace 是一个框架，让管理员和内核开发者能够实时观察内核行为。DTrace 的内核模块称为“提供程序”，它们通过“探针”在内核中执行特定的插桩。

kinst 是一个新的底层 DTrace 提供程序，由 Christos Margiolis 和 Mark Johnston 为 FreeBSD 共同开发。它允许用户跟踪任意指令，并且自 FreeBSD 14.0 起成为基础系统的一部分。

kinst 探针的形式为 \`kinst::\<function\>:\<instruction\>\`，其中 \`\<function\>\` 是要跟踪的内核函数，\`\<instruction\>\` 是相对于函数开头的指令偏移量，可以从该函数的反汇编中获得。

该项目的主要目标是实现内联函数跟踪（这是期待已久的 DTrace 功能），并把 kinst 移植到 riscv 和 arm64。对于内联跟踪，kinst 将利用 DWARF 调试标准来检测内联调用，并为每个调用创建探针。今后，这一功能还可用来弥补 FBT 的一些不足，例如尾调用优化问题（DTrace 手册第 20.4 章）以及缺少内联跟踪能力。

该项目的交付成果包括：

– 扩展 kinst，利用 FreeBSD 的 dwarf(3) 标准来跟踪内联调用。
– 为 dtrace(1) 增加新标志，在 libdtrace 进行语法转换（如果有）时转储 D 脚本。这对调试 libdtrace 本身以及新的内联跟踪功能很有用。
– 将 kinst 移植到 riscv 和 arm64。


## 使用日志化软更新的文件系统快照 {#使用日志化软更新的文件系统快照}

**已完成**

UFS/FFS 文件系统具备快照能力。快照功能是在软更新之后加入的，因此与软更新完全集成。然而，2010 年加入日志化软更新时，快照并未与之集成。因此在运行日志化软更新的文件系统上无法使用快照。

FreeBSD 加入 ZFS 支持后，快照的重要性有所下降，因为 ZFS 可以快速轻松地创建快照。不过，仍有两种情况需要 UFS 快照。首先，它们能可靠地转储正在使用的文件系统，避免可能长达数小时的停机。其次，它们可以让 fsck 在后台运行。与 ZFS 需要定期清理类似，fsck 也需要定期运行，以发现未被检测到的磁盘故障。有了快照，就能在正在使用的文件系统上运行 fsck，无需安排停机时间。

经过与开发者社区磋商，FreeBSD 基金会的工作人员一致认为，这类基础设施工作能产生积极影响。于是基金会开始赞助 Marshall Kirk McKusick，实施必要的更改，让使用日志化软更新的 UFS/FFS 文件系统也能创建快照。这项工作需要对 UFS/FFS 软更新、快照内核代码以及 fsck_ffs 实用程序做大量修改。

该项目预计 2023 年中期完成，工作分为两个里程碑。里程碑 1 完成后，运行日志化软更新时将启用快照，并可用于对正在使用的文件系统进行后台转储。里程碑 2 涉及扩展 fsck_ffs，使其能在运行日志化软更新的文件系统上利用快照进行后台检查。每个里程碑都以代码通过审查并提交到主树为完成标准。

## WireGuard 审查、更新与集成 {#wireguard-审查、更新与集成}

**已完成**

WireGuard 是一种安全的隧道协议，同时有用户态和内核实现。在初期的修复程序发布后，FreeBSD 内核中的 WireGuard 代码库更加完整、稳定。现在每次提交都会运行自动 CI，编译 wireguard-freebsd 支持的版本，并执行小规模冒烟测试。

基金会正在资助 John Baldwin 更新 WireGuard，重点是修改上游 WireGuard 驱动程序的数据路径加密，让数据路径使用内核中的 OpenCrypto 框架。通过 WireGuard 隧道发送的数据包使用 Chacha20-Poly1305 AEAD 加密算法。与 TLS 和 IPsec 不同，WireGuard 使用 8 字节随机数（nonce），而不是该算法常用的 12 字节随机数。

到目前为止，大部分工作集中在更新 OCF，以更好地支持同一加密算法使用多种随机数（nonce）和标签/MAC 长度。John 此前已开始支持全部 AES-CCM NIST KAT 向量，其中许多向量使用非默认的随机数和标签长度。相关做法经过改进，以更好地适应现有 OCF 模型：在该模型中，随机数和 MAC 长度是会话的属性（类似密钥长度）。早先的一个分支则把随机数长度当作单次操作的属性。这项工作主要是扩展 /dev/crypto 接口，允许为会话设置这些参数。现有的 OCF 测试在用户态运行，使用 /dev/crypto 接口，包括 cryptocheck 实用程序和 NIST KAT 向量测试。

在这些框架改动的基础上，John 扩展了 OCF 现有的 Chacha20-Poly1305 加密算法，使其支持 8 字节和 12 字节随机数，加速的 ossl(4) 驱动程序也在其中。针对上游 WireGuard FreeBSD 驱动程序的补丁已验证与标准 WireGuard 驱动程序互操作。

## LLDB 改进第三部分 – 内核调试支持 {#lldb-改进第三部分-–-内核调试支持}

**已完成**

FreeBSD 的基础系统中包含 LLDB，这是 LLVM 家族的调试器。与 GNU GDB 调试器相比，FreeBSD 的 LLDB 目前还有一些限制，尚未完全取代 GDB。这个多阶段项目旨在为 FreeBSD 提供现代化的调试器，让 LLDB 更接近功能齐全的 GDB 替代品。

[第一部分](https://freebsdfoundation.org/project/lldb-debugger-improvements/) 和 [第二部分](https://freebsdfoundation.org/project/lldb-improvements-part-ii-additional-cpu-support-follow-fork-operations-and-savecore-functionality/) 的 LLDB 改进项目介绍 FreeBSD 上 LLDB 的用户空间改进。第三部分则专注于内核调试。

FreeBSD 上的 LLDB 调试器仍然缺少一个可替代 [kgdb(1)](https://www.freebsd.org/cgi/man.cgi?query=kgdb&sektion=1) 的方案；kgdb 是一个包装了修改版 GDB 的调试器，依赖 libkvm 接口来调试崩溃后和运行中的 BSD 内核内存。LLDB 在 FreeBSD 内核调试中的一个主要限制，是它不兼容 GDB 的远程协议。这意味着 LLDB 前端无法与现有的 gdb-server 实现配合，尤其是 qemu 使用的实现。第三部分的主要目标之一就是解决这些不兼容问题，使内核调试不再需要安装 GDB，并让 FreeBSD 开发者用 LLDB 满足全部调试需求。

GDB 和 LLDB 都支持通过 TCP/IP 进行远程调试。不过，GDB 还支持通过串口使用 gdb-remote 协议的一种变体。由于这种方式在不依赖内核 TCP/IP 堆栈的情况下远程调试内核非常有用，LLDB 也将加入支持。

libkvm 是 FreeBSD 基础系统的一部分，提供统一的接口来访问内核虚拟内存映像，并支持运行中的内核和内核核心转储。为了便于在非 FreeBSD 平台上调试内核核心转储，libkvm 需要支持这些平台。第三部分的另一个目标，是提供一个可移植的 libkvm 变体，把原始 FreeBSD 源代码与可移植的构建系统集成，类似 openssh-portable 等其他 \*-portable 包。希望 libkvm-portable 能让 LLDB 在它支持的所有平台上处理 FreeBSD 内核核心转储，包括不同的操作系统和架构。FreeBSD 上的运行中内核调试支持也将加入，先从 amd64 开始，时间允许时再扩展到 arm64、i386 等其他平台。

## LLDB 改进第二部分 – 额外的 CPU 支持、跟踪 Fork 操作和 SaveCore 功能 {#lldb-改进第二部分-–-额外的-cpu-支持、跟踪-fork-操作和-savecore-功能}

**已完成**

FreeBSD 的基础系统有 LLDB，它是 LLVM 家族的调试器。与 GNU GDB 调试器相比，FreeBSD 的 LLDB 目前存在一些限制，尚未完全取代 GDB。这个多阶段项目旨在为 FreeBSD 提供现代化的调试器，使 LLDB 更接近于一款功能齐全的 GDB 替代品。

[LLDB 改进项目的第一部分](https://freebsdfoundation.org/project/lldb-debugger-improvements/) 介绍了如何用现代方法替换 FreeBSD x86_64 上过时的 LLDB 插件模型：在单独的 lldb-server 进程下运行目标进程。非 x86 目标仍在使用传统的单体目标支持。第二部分则把一些非 x86 CPU 架构切换到新的远程进程插件框架，并完全移除旧的本地调试进程插件。移植完成后，重点将是重新运行 ARM64 上的全部 LLDB 测试，并在时间允许时修复错误，把非平凡的问题标记为已知故障。

第二部分的其他里程碑包括：

1. 支持跟踪 fork 和 vfork，以便像 GNU GDB 那样调试子进程。
2. 添加 follow-spawn，增强进程跟踪支持（如果时间允许）。
3. SaveCore 功能，允许用户按需创建核心转储文件。
4. 在 FreeBSD 手册中记录改进后的 LLDB 支持。

## LLDB 改进第一部分 – 改进基础设施 {#lldb-改进第一部分-–-改进基础设施}

**已完成**

FreeBSD 的基础系统有 LLDB，它是 LLVM 家族的调试器。与 GNU GDB 调试器相比，FreeBSD 的 LLDB 目前存在一些限制，尚未完全取代 GDB。这个多阶段项目旨在为 FreeBSD 提供现代化的调试器，使 LLDB 更接近于一款功能齐全的 GDB 替代品。

FreeBSD 的 LLDB 使用的是传统的单体目标支持：调试器的前端和后端在同一进程空间中运行，并依赖过时的插件模型，技术债务日益增加。其他受支持目标采用的现代 LLDB 插件方法，则是在单独的 lldb-server 进程下运行目标进程。这提高了可靠性，也简化了 LLDB 自身的进程/线程模型；远程和本地调试都采用同一套方法。第一部分的工作是为 FreeBSD x86_64 开发基本的远程进程插件，并把成果提交到 LLVM 上游。迁移到新进程模型后，将审查 LLDB 测试套件，并在时间允许时做必要修复。这项工作预计在 2020 年完成。

## 针对 Linuxulator 兼容性的改进 {#针对-linuxulator-兼容性的改进}

**已完成**

基金会此前资助了改进 Linux ABI 层（“Linuxulator”）的项目，重点是基础设施和诊断工具。这些早期项目打下了良好基础，也修复了许多问题，但对用户的实际影响未必都很明确。

基金会向 Edward Tomasz Napierała 提供了开发资助，用于调查在 Linuxulator 下运行多种流行的客户端和服务器 Linux 应用程序的情况，并修复或记录发现的问题。

关注的服务器软件来自 Docker Hub 上的流行镜像。客户端应用程序则从基本的“冒烟测试”案例（如 xterm）到大型应用（如 Firefox、Chrome、VLC 等）中挑选。

该项目于 2021 年第一季度完成。

## 更新 DRM 图形驱动 {#更新-drm-图形驱动}

**已完成**

FreeBSD 目前的直接渲染管理器（DRM）图形驱动程序在源代码树之外维护，部分原因是许可证问题：它们依赖一些 GPL 许可的 Linux 代码（尽管驱动程序本身采用 BSD + GPL 双重许可）。这些驱动程序也越来越过时。

该项目将把 DRM 驱动程序更新到较新的 Linux 版本，最初以长期支持（LTS）内核 5.4 为目标，并尽可能实现 BSD 许可的内核兼容适配层。完成之后，将继续跟进更新的 Linux 内核版本。

这项工作将让我们在图形驱动程序的开发和支持上处于更有利的位置，也便于后续为非 x86 平台提供图形支持。

## ZStd 集成到 OpenZFS {#zstd-集成到-openzfs}

**已完成**

ZFS 是文件系统与逻辑卷管理器的结合体，旨在防止数据损坏并支持大容量存储。OpenZFS 提供透明的压缩功能：数据写入存储前先压缩，返回应用程序前再解压。借助高性能压缩算法，压缩不仅节省空间，还能通过减少数据总量来降低读写延迟。

OpenZFS 提供两种主要压缩算法：LZ4（速度快、节省少）和 gzip（速度慢、节省多）。目前，预期的压缩比大约在 1.1 到 2.0 倍之间。

ZStd 是一种中速、高节省的压缩算法。把它集成到 OpenZFS 中，可以在几乎不影响性能的情况下额外节省空间。使用 ZStd 时，预期压缩比在 1.1 到 3.6 倍之间。

该项目将与其他 OpenZFS 开发者合作，更新并增强 Allan Jude 的原始原型实现，为合并到正式的 OpenZFS 做准备。工作还包括补充测试、改进向后兼容性、完善文档和进行性能分析。

## 提升 if_bridge 性能 {#提升-if-bridge-性能}

**已完成**

当前的 if_bridge 实现严重依赖单个 BRIDGE_LOCK 互斥锁，因此无论系统有多少核心，性能都被限制在每秒略高于 100 万个数据包。这意味着对于小数据包，它几乎能跑满 1Gbps 链路，但也仅此而已。对于完整的（1500 字节）数据包，它可以跑满 10Gbps 链路，却无法满足 40Gbps 或更高速链路的需要。系统绝大多数时间都花在等待获取桥接锁上。

总体思路是用两个以读为主的锁取代单个互斥锁：一个保护整个桥接，另一个保护转发表。绝大多数数据包只需读锁，因此多个核心可以同时通过桥接转发数据包。

该项目**正在进行**，目标是在 2020 年春初完成。

## 可扩展性和性能提升 {#可扩展性和性能提升}

**已完成**

CPU 的核心和线程数量逐年增加，在这些新 CPU 上运行 FreeBSD，往往会暴露出新的可扩展性瓶颈。该项目将采用一些典型的用例，例如“poudriere -j 128”软件包构建和“will-it-scale”。

在此过程中，可能会发现并解决可扩展性诊断工具（如 LOCK_PROFILING）中的不足。该项目预计将改进可共享锁、VFS 名称缓存锁和进程管理，并提升多个内核子系统的性能。

## 改进 Linuxulator 诊断 {#改进-linuxulator-诊断}

**已完成**

FreeBSD 长期以来提供 Linux 系统调用兼容层，过去能运行大多数 Linux 二进制文件（在某些情况下甚至比 Linux 还快）。遗憾的是，该兼容层近年缺乏开发，逐渐落后，已无法运行大多数现代 Linux 二进制文件。

该项目将为调试运行现代 Linux 二进制文件时遇到的失败打下坚实基础，并在二进制和源代码两个层面改进 Linux 兼容性。它还将清理现有的 Linuxulator 实现，让移植那些最初为 Linux 编写、主要在 Linux 下维护的软件变得更容易、更快捷。

## FUSE 用户空间文件系统更新 {#fuse-用户空间文件系统更新}

**已完成**

FreeBSD 的 fuse(4) 驱动程序有许多错误，而且已经过时，基本上无法用于任何网络文件系统，如 CephFS、MooseFS、Tahoe-LAFS。该项目将修复 fuse 所有已知错误，更新内核 API，并增加新的测试套件。

FUSE（用户空间文件系统）让 FreeBSD 系统能够挂载由用户态守护进程提供服务的文件系统，大多数 FUSE 守护进程都很容易移植到 FreeBSD。撰写本文时，Ports 中有 41 个 FUSE 文件系统，最受欢迎的是 fuse-ntfs，这是用 FreeBSD 访问微软 NTFS 格式介质的唯一方法。

fuse(4) 可以使用，但错误不少，功能也不完整。项目开始时，错误跟踪器中有 26 个未解决的错误，其中一些已存在多年。最严重的是缓存相关的错误，它们可能导致任何 FUSE 网络文件系统中的数据损坏（Ports 中有 11 个这类文件系统，还有一些重要的非 Port 文件系统，如 CephFS 和 MooseFS）。

fuse(4) 的内核 API（内核与文件系统守护进程之间的通信协议）大约落后标准 11 年。这意味着，缓存失效、ioctl(2)、poll(2)、chflags(2)、文件锁定、utimes(2)、posix_fallocate(2) 和 ACL 等方面的一些功能我们无法支持。我们也缺少一些性能增强功能，如 readdirplus、异步直接 I/O、回写缓存、SEEK_HOLE 和异步读取。

该项目将修复所有已知的 fuse 错误，更新内核 API，并添加新的测试套件。

预计于 2019 年夏季完成。


## 集成 SDIO {#集成-sdio}

**已完成**

该项目旨在集成 SDIO 支持，作为支持 SDIO 连接 WiFi 模块的第一步，例如树莓派等设备上的模块。

树莓派 3、Zero W、3A+ 和 3B+ 都集成了基于博通 FullMAC WiFi 设备的 WLAN，这些设备通过 SDIO WiFi 连接。目前，FreeBSD 既不支持 FullMAC WLAN 驱动程序，也没有其他 SDIO WiFi 连接。

在 Ilya Bakulin 的 MMCCAM SDIO 堆栈工作基础上，该项目将帮助整合后续工作，并在必要时进行测试和增强，从而提供 SDIO WiFi 通信基础设施。


## USB 大容量存储目标 {#usb-大容量存储目标}

**已完成**

该项目提供了一个 USB 大容量存储目标，使运行在嵌入式设备上的 FreeBSD 能以 USB 闪存盘的形式出现，并为用户提供充分利用嵌入式目标所需的文档和驱动程序。无论在教学还是产品环境中，这都是非常宝贵的，是出色“开箱即用”体验的一部分。

许多嵌入式板（例如 Beaglebone Black）都提供 USB 目标或 USB On-the-Go（OTG）接口。这样嵌入式目标就能充当 USB 设备，向 USB 主机（可能运行 FreeBSD、Linux、Mac OS、Windows、Android 或其他操作系统）呈现一个或多个接口（USB 设备类）。USB 设备类包括音频输入/输出（如耳机）、大容量存储（USB 闪存驱动器）、人机接口设备（键盘、鼠标）、通信（以太网适配器）等。

## 现代化博通 Wi-Fi {#现代化博通-wi-fi}

**已完成**

基金会资助了 Landon Fuller 的工作，以更新 FreeBSD 对博通 Wi-Fi 适配器的支持，为全面支持博通 Wi-Fi 打下基础，包括采用博通以 ISC 许可发布的 Linux 驱动中的更多 softmac PHY 和 fullmac 设备支持。

此前，FreeBSD 对博通 Wi-Fi 适配器的支持由 bwn(4) 和 siba(4) 驱动程序提供，其中 siba(4) 负责协调 bwn(4) 访问通过片上 SSB 互连的硬件核心。该项目把当时的 bwn(4) 驱动程序移植到 bhnd(4)。bhnd(4) 是为替换已不再受支持的 siba(4) 驱动程序而编写的，FreeBSD/MIPS 的博通移植也在使用它；它提供统一接口，支持 SSB 和 BCMA 互连，兼容 Wi-Fi 适配器和 Wi-Fi SoC。

该项目于 2018 年 2 月完成，并将随 FreeBSD 12.0 发布。


## 开箱即用的无头模式 {#开箱即用的无头模式}

**已完成**

基金会资助了 Edward Napiarala 的工作，为 USB On-The-Go（USB OTG）提供无头操作支持。FreeBSD 虽然具备 OTG 支持，但默认未启用或未配置，而且往往无法正常工作，这使得在树莓派 Zero 等嵌入式设备上使用 FreeBSD 变得繁琐。

该项目旨在提供开箱即用的 USB OTG 支持，使 FreeBSD 对两类用户更具吸引力：一是缺少设备来设置无头操作的新手，二是寻求更友好方案的公司。

项目成功后，用户只需下载镜像、复制到 SD 卡，再用 MicroUSB 线把开发板接到笔记本电脑，然后……就完成了：控制台和网络会作为虚拟 USB 设备出现，随时可用。这将大幅降低新用户在嵌入式设备上使用 FreeBSD 的门槛，使我们与 Linux 处于同一水平。

## ZFS 的“RAID-Z 扩展”功能开发 {#zfs-的-raid-z-扩展-功能开发}

**已完成**

Zettabyte 文件系统（ZFS）是文件系统与逻辑卷管理器的结合体，旨在防止数据损坏并支持大容量存储。

基金会资助 Matthew Ahrens 开发“RAID-Z 扩展”功能。该功能允许向现有 RAID-Z 组添加一块额外的磁盘，例如把 4 盘宽的 RAID-Z1 组扩展为 5 盘宽的 RAID-Z1 组。

实现方式是“重新排列”所有现有数据，把数据重新写入新的磁盘布局，并在逻辑 RAID-Z 组末尾（也就是每个物理磁盘末尾）留出新的连续空闲空间。重新排列后的数据仍保持原有的逻辑条带宽度，数据与校验的比例不变；新写入的数据则使用新的逻辑条带宽度，数据与校验比更优。重新排列可以在线进行，期间仍可执行其他 zfs 和 zpool 操作。

该项目 **已完成**。

## 将 'blacklistd' 守护进程移植到 FreeBSD {#将-blacklistd-守护进程移植到-freebsd}

**已完成**

该项目提供了一个轻量级守护进程，能实时获知各种守护进程报告的“恶意行为”尝试。该守护进程把攻击数据存入持久化数据库，并可更新数据包过滤器，阻止来自攻击者网络地址的访问。

该项目于 2016 年 6 月完成，之后又做了进一步改进，并随 FreeBSD 11.0 发布。

## 在 FreeBSD 中集成 VIMAGE 支持 {#在-freebsd-中集成-vimage-支持}

**已完成**

该项目旨在完善 VIMAGE 网络栈代码，使其达到生产就绪状态。首先更新之前在 Perforce 仓库中审查过的工作，逐步测试补丁、向社区展示，并把它们纳入 FreeBSD SVN 基础系统仓库的 head/ 分支。重点关注两个领域：(i) 网络栈的拆卸与排序；(ii) 在拆卸过程中消除最后剩余的内存泄漏。

该项目于 2016 年中完成。VIMAGE 成为 FreeBSD 11 的一部分。2017 年 10 月，为准备 FreeBSD 12.0，VIMAGE 默认启用。

## 增强网络栈虚拟化项目 {#增强网络栈虚拟化项目}

**已完成**

FreeBSD 开发者：Bjoern Zeeb

虚拟化的网络栈将显著增强 FreeBSD 的 jail 功能，使 jail 可以拥有自己完整且本地管理的网络栈，包括防火墙、路由和 IPsec 配置。基金会将资助 FreeBSD 网络开发者 Bjoern Zeeb 来增强现有原型，目前正在合并到 FreeBSD 8.x，并提供代码审查。

该项目于 2011 年完成。

## FreeBSD 的多路径 TCP {#freebsd-的多路径-tcp}

**已完成**

多路径操作的 TCP 扩展（MPTCP）允许一个多宿主主机在单个 TCP 会话中利用多个网络接口或路径。该协议目前正在 IETF 标准化，参见 [RFC 6824](http://tools.ietf.org/html/rfc6824)。

基金会资助了一项专注于 FreeBSD 多路径 TCP 的硕士研究奖学金。研究从现有实现出发，完善网络栈设计并增加其他功能，目标是在 2015 年中期发布可用的实现。还计划在 2014 年和 2015 年初进行几次增量发布。

该项目的目标是设计并实现 FreeBSD MPTCP 栈，促进后续的 MPTCP 研究。关键在于实现可扩展的设计，简化拥塞控制、调度和路径管理方案的实验。

此前已发布一个 [实验内核补丁](http://caia.swin.edu.au/urp/newtcp/mptcp/tools.html)。HEAD 分支上的开发仍在继续。

目前**正在进行**的功能包括：扩展单路径模块的 CC 代码，使其可用于 MPTCP 连接；添加模块化的数据包调度框架。为此，还需要重构大部分现有 MPTCP 会话管理代码，并创建新的多路径专用协议挂钩；这些步骤减少了 MPTCP 代码与现有 TCP 代码之间的耦合。

基金会很高兴能支持基于 FreeBSD 的大学研究，并通过这类赞助帮助增强项目。

## 移植 FreeBSD ARMv8 64 位 ARM {#移植-freebsd-armv8-64-位-arm}

**已完成**

开发者：Andrew Turner 和 Semihalf sp.j.

64 位 ARM 架构的官方名称是 AArch64，也被称为 ARMv8 和 arm64。与广泛采用 32 位 ARM 的嵌入式和移动市场不同，64 位 ARM 架构预计将在传统服务器市场得到应用。

FreeBSD 基金会与 ARM、Cavium、Semihalf sp.j. 和 Andrew Turner 合作，把 FreeBSD 移植到 arm64。Cavium 直接向基金会提供支持，为开发社区提供工程专业知识和硬件。Cavium 的 ThunderX 平台支持单个封装中最多 48 个核心，与 FreeBSD 作为服务器操作系统的优势非常契合。ThunderX 是项目的初始参考目标，后续还会移植到其他 arm64 平台。

该项目的总体目标是使 FreeBSD/arm64 达到一级平台地位，包括提供发布介质和预构建软件包集。有关 arm64 移植的更多信息，请访问 [FreeBSD wiki](https://wiki.freebsd.org/arm64)。**正在开发**的源代码树可通过 FreeBSD 基金会的 [GitHub 账号](https://github.com/FreeBSDFoundation/freebsd/tree/arm64-dev) 获取。

## 集成 Newcons 控制台驱动 {#集成-newcons-控制台驱动}

**已完成**

FreeBSD 开发者：Aleksandr Rybalko、Ed Maste

Newcons 项目交付了更新版的 FreeBSD 控制台驱动，增加了 Unicode 支持，并改善了对图形模式的支持。这提高了与 X11 和内核模式设置（KMS）图形驱动的互操作性。

该项目已完成集成，并在 FreeBSD 10.1 中首次发布。对新控制台基础设施的其他改进仍在进行。

## 改进硬件性能计数器支持 {#改进硬件性能计数器支持}

**已完成**

FreeBSD 开发者：Joseph Koshy

在谷歌的慷慨资助下，FreeBSD 基金会与 Joseph Koshy 合作，改进 FreeBSD 的硬件性能计数器支持。该项目的目标是在 hwpmc 驱动中加入调用图支持。有了调用图，开发者可以更清楚地看到性能问题的所在，了解确切的代码路径，而不只是定位到某个函数：因为该函数可能只在一条路径上出问题，其他路径却正常。除了改进软件，谷歌还出资购买了两台现代 CPU 机器用于开发和测试。这些新机器放在由加拿大安大略省 Sentex Corp 托管的网络性能集群中。

以下是更详细的新增功能列表：

* hwpmc 驱动现在支持调用链捕获，适用于内核和用户进程。
* 针对 i386 和 amd64 架构的内核（hwpmc 可用的架构），增强了机器相关和机器无关的部分，以提供 hwpmc(4) 调用图支持所需的额外功能。
* libpmc(3) 库已增强，以处理内核模块收集的新信息。
* pmcstat(8) 工具利用捕获的调用链数据生成两类报告：(a) 传统的 gprof(1) 调用图；(b) 调用链摘要。这样就能从两个不同角度查看收集到的数据。
* hwpmc(4) 驱动、命令行工具 pmcstat(8) 和接口库 pmc(3) 的手册页现已反映新增的功能。

该项目于 2007 年完成。

## 确保安全地移除挂载文件系统的磁盘设备 {#确保安全地移除挂载文件系统的磁盘设备}

**已完成**

FreeBSD 开发者：Edward Tomasz Napierala

该项目旨在使 FreeBSD 能够适应活动磁盘设备的移除，例如用户物理上拔掉已挂载文件系统的 USB 闪存设备。目前，在这种情况下，系统可能会出现崩溃。该工作涉及在内核的关键部分添加适当的引用计数，并修改文件系统以正确处理“设备丢失”错误。

该项目于 2009 年完成。

## 对 FreeBSD TCP 堆栈的改进 {#对-freebsd-tcp-堆栈的改进}

**已完成**

FreeBSD 开发者：Lawrence Stewart 和 [斯威本科技大学](http://caia.swin.edu.au/) 的高级互联网架构中心（CAIA）

该三部分项目将包括实现适当字节计数（ABC）RFC3465 支持、将 CAIA 的 TCP 研究统计信息（SIFTR）TCP 分析工具适配并合并到 FreeBSD 中，以及对 TCP 重新组装队列进行改进。

该项目于 2009 年 7 月完成。

## 无线网状网络支持 {#无线网状网络支持}

**已完成**

FreeBSD 开发者：Rui Paulo

Rui Paulo 将为 FreeBSD 实现即将推出的 IEEE 802.11s 无线网状网络标准。预计无线网状网络将变得普遍，因为路由器和网络设备将部署它们，从而允许动态构建和扩展无线网络。对该标准的支持将使 FreeBSD 用户能够利用这一新技术。


## 扁平设备树项目 {#扁平设备树项目}

**已完成**

FreeBSD 开发者：Rafal Jaworowski

Rafal Jaworowski 和 Semihalf 获得资助，为 FreeBSD 提供对扁平设备树（FDT）技术的支持。该项目允许以平台中立、可移植的方式描述计算机系统的硬件资源及其依赖关系。

这一功能的主要使用者是嵌入式系统，因为它们的硬件资源分配无法探测或自行发现。FDT 的概念源自 Open Firmware IEEE 1275 设备树（常规 Open Firmware 实现的一部分），在其他部署中也成为 Power.org 嵌入式平台参考规范（ePAPR）的基础。

更多项目信息见 [http://wiki.freebsd.org/FlattenedDeviceTree](http://wiki.freebsd.org/FlattenedDeviceTree)。

该项目于 2010 年完成。

## 高可用存储项目 {#高可用存储项目}

FreeBSD 开发者：Pawel Jakub Dawidek

Pawel Jakub Dawidek 获得资助，开发存储复制软件，使用户能把 FreeBSD 用于高可用配置，在集群节点之间共享数据。该项目部分由 [OMCnet Internet Service GmbH](http://www.omc.net/ "OMCnet Internet Service GmbH") 和 [TransIP BV](https://www.transip.nl/ "TransIP BV") 资助。

该软件可以通过 TCP/IP 网络，对任何存储介质（用 FreeBSD 的术语说，就是 GEOM 提供者）进行同步块级复制，并能快速故障恢复。HAST 利用 GEOM 基础设施提供存储，因此与文件系统和应用程序无关，也可与任何现有 GEOM 类配合使用。主节点发生故障时，集群能切换到从节点，检查并挂载 UFS 文件系统或导入 ZFS 池，然后继续工作，不丢失任何数据。

该项目于 2010 年完成。

## 网络栈虚拟化项目 {#网络栈虚拟化项目}

**已完成**

FreeBSD 开发者：Marko Zec

网络栈虚拟化项目旨在扩展 FreeBSD 内核，使其维护多个独立的网络状态实例。这样，系统上不同 jail 之间就能实现完全的网络独立，每个 jail 都可以有自己的防火墙、虚拟网络接口、流量限制、路由表和 IPSEC 配置。

该原型与 FreeBSD -CURRENT 保持同步，目前已足够稳定，可以进行测试。它虚拟化了基本的 INET 和 INET6 内核结构与子系统，包括 IPFW 和 PF 防火墙等。下一步是完全虚拟化 IPSEC 代码，并完善、记录管理 API。短期目标是为 FreeBSD 7.0-RELEASE 提供生产级内核支持的虚拟化网络（作为可插拔内核替换），同时继续与 -CURRENT 保持代码同步，以便将来合并。

该项目于 2008 年完成。

## 基于 FreeBSD Jail 的虚拟化项目 {#基于-freebsd-jail-的虚拟化项目}

**已完成**

FreeBSD 开发者：Bjoern Zeeb

Bjoern A. Zeeb 获得资助，改进 FreeBSD 基于 jail 的虚拟化基础设施，并继续开发虚拟网络栈。他的雇主 CK Software GmbH 也以工时形式配捐基金会的资助。

在过去的十年中，FreeBSD 以其基于 jail 的虚拟化而闻名。随着虚拟网络栈的引入，FreeBSD 的操作系统级虚拟化达到了一个新的高度。

该项目包括对两年来的导入工作和开发进行清理，更重要的是提供了网络栈拆解的基础设施。在虚拟化领域，如何干净地关闭 FreeBSD 中的网络栈将是一项主要挑战，目的是让新特性在 9.x 生命周期内达到生产就绪质量。

此外，该项目还包括将虚拟网络栈框架通用化，把公共代码分离出来。这将提供一套基础设施，以最小的开销简化后续子系统（如 SYSV/Posix IPC）的虚拟化。此后所有被虚拟化的子系统都能立即受益于共享的调试设施，这对新技术的早期采用者来说是一个重要特性。

FreeBSD 开发者 Bjoern A. Zeeb 说：“改进后的基于 jail 的虚拟化支持将继续保持轻量和易管理，这将是未来几年的一大杀手级特性。”他还补充道：“这将使人们能够对 FreeBSD 服务器进行分区，无需大量硬件就能运行模拟，或者在托管环境中相对轻松、高效地提供数千个虚拟实例。这既符合绿色计算的趋势，也丰富了 FreeBSD 的虚拟化组合：它支持 Xen 或其他更重量级的虚拟机监控器，并可根据需要与 jail 混合使用。”

该项目的资助持续至 2010 年 7 月。

## DTrace 用户空间项目 {#dtrace-用户空间项目}

**已完成**

FreeBSD 开发者：Rui Paulo

Rui Paulo 获得了一项资助，在 FreeBSD 中添加 DTrace 用户空间支持。

DTrace 是一款通用、轻量的跟踪框架，能让管理员、开发者和用户调查系统故障或性能瓶颈的原因。FreeBSD 8.0 起就支持仅限内核的 DTrace，但缺少用户空间支持。有了用户空间支持，DTrace 就能检查用户空间软件及其与内核的交互，从而更清楚地了解系统内部的运行情况。

该项目首先集中于添加 libproc 支持，包括符号与地址的双向映射、断点设置以及 rtld 与 DTrace 的交互。接下来重点关注 DTrace 进程控制，导入 pid 提供者并将其适配到 FreeBSD，同时移植用户空间静态定义探测提供者（usdt）。最后引入 plockstat 提供者。

FreeBSD 开发者 Rui Paulo 说：“有了用户空间 DTrace 支持，公司可以让产品在 FreeBSD 上表现得更好，因为他们现在能用上这个出色的工具。”他还表示：“把用户空间支持与内核侧的 DTrace 支持结合起来，我们还能让 FreeBSD 成为更好的操作系统，因为调查性能瓶颈会更容易。”

该项目于 2010 年 9 月完成。

## 移植 DAHDI FreeBSD 驱动程序 {#移植-dahdi-freebsd-驱动程序}

**已完成**

FreeBSD 开发者：Max Khon

Max Khon 获得了一项资助，以完成 DAHDI FreeBSD 驱动程序的移植。

DAHDI/FreeBSD 项目的目的是使 FreeBSD 能够作为软件 PBX 解决方案的基础系统。

DAHDI（Digium/Asterisk 硬件设备接口）是一个开源设备驱动框架，以及一套用于 E1/T1、ISDN 数字卡和 FXO/FXS 模拟卡的硬件驱动（[http://www.asterisk.org/dahdi/](http://www.asterisk.org/dahdi/)）。Asterisk 是最流行的开源软件 PBX 解决方案之一（[http://www.asterisk.org/](http://www.asterisk.org/)）。

该项目将 DAHDI 框架以及 E1/T1、FXO/FXS 模拟卡和 ISDN 数字卡的硬件驱动移植到 FreeBSD，还包括 TDMoE 支持、软件和硬件回声消除（Octasic、VPMADT032）以及硬件转码支持（TC400B）。这项工作在官方 DAHDI SVN 仓库中进行，并与 Digium 的 DAHDI 团队密切合作。

目前，大部分 DAHDI 组件已经移植，包括 DAHDI 框架本身、硬件驱动、TDMoE 驱动、软件和硬件回声消除（Octasic、VPMADT032）以及硬件转码（TC400B）。该项目托管在 [官方 DAHDI SVN 仓库](http://svn.digium.com/svn/dahdi/freebsd/) 中。

FreeBSD ports 中的 [misc/dahdi](http://www.freshports.org/misc/dahdi/) 现在包含 DAHDI/FreeBSD 的最新组件，以及一些因许可和版权限制而不在 DAHDI/FreeBSD SVN 中提供的内容，包括 OSLEC 回声消除器和实验性的 zaphfc 驱动。

该项目于 2010 年 9 月完成。

## 资源容器项目 {#资源容器项目}

**已完成**

FreeBSD 开发者：Edward Tomasz Napierala

Edward Tomasz Napierala 获得了一项资助，以实现资源容器和简单的每个 jail 资源限制机制。

与 Solaris 区域（zones）不同，当前的 FreeBSD jail 实现不提供按 jail 的资源限制，因此用户常常不得不改用其他虚拟化机制。该项目旨在创建一个统一框架来控制资源使用，并利用它实现按 jail 的资源限制。将来，同一框架还可用于更复杂的资源控制，例如分层资源限制，或类似 AIX WLM 的机制；也可用于精确计量资源使用，便于管理或计费。

Edward 表示：“基金会决定资助这个项目真是太好了。这将使基于 jail 的虚拟化在许多场景中成为更好的选择，例如虚拟专用服务器提供商。”

该项目于 2011 年初完成。

## BSNMP 改进项目 {#bsnmp-改进项目}

**已完成**

FreeBSD 开发者：Shteryana Shopova

FreeBSD 基金会很高兴宣布 Shteryana Shopova 获得了一项资助，用于改进 BSNMP。

该项目包括对现有 FreeBSD SNMP 框架的几项增强，其中包括符合 SNMPv3 的用户身份验证、数据包加密和基于视图的访问控制。项目还包括一个新模块，可对 FreeBSD 无线网络栈进行完整的 SNMP 管理和监控。项目完成后，FreeBSD 将成为构建开源嵌入式无线设备的首选操作系统，因为它有先进的无线网络栈，又有 bsnmpd(1) 提供的轻量、安全而完整的管理方案。已经在用 bsnmpd(1) 监控的 FreeBSD 安装，也将从新增的安全功能和更细粒度的 SNMP 数据访问控制中受益。

FreeBSD 开发者 Shteryana Shopova 说：“SNMP 是网络监控的事实标准。”她还补充道：“SNMP 无处不在，网络服务器、交换机、路由器、防火墙、工作站、IP 电话、打印机、不间断电源和各种嵌入式设备都会用到它。很高兴有机会为 bsnmpd(1) 增加一些 FreeBSD 社区请求的功能。”

该项目于 2010 年 12 月完成。

## FreeBSD 和 PC-BSD 中的 IPv6 支持 {#freebsd-和-pc-bsd-中的-ipv6-支持}

**已完成**

FreeBSD 开发者：Bjoern Zeeb

FreeBSD 基金会很高兴地宣布，已授予 Bjoern Zeeb 资助，来提高 FreeBSD 和 PC-BSD 中 IPv6 支持的成熟度。该项目由 iXsystems 联合赞助。

FreeBSD 基于 KAME 的 IPv6 参考实现最早出现在 FreeBSD 4.0 中，并广泛应用于各种基于 FreeBSD 的商业产品。当时，IPv6 在默认 FreeBSD 内核中是可选配置的功能，但配置 IPv6 通常也意味着同时配置 IPv4。由于许多“IPv6 就绪”的应用程序依赖双栈行为，损坏的 IPv6 应用程序往往被忽视。为不带 IPv4 的内核添加 IPv6 支持，将使 FreeBSD 和 PC-BSD 成为测试和开发开源及专有 IPv6 兼容应用软件的理想平台。

Zeeb 先生说：“减少代码库对传统 IP 的依赖，将有助于我们找出需要改进的操作系统和应用组件，使它们在 IPv6 环境中运行良好。该项目将有助于确保 FreeBSD 作为全球互联网的一部分，在 IPv6 的未来继续占据重要地位：从根域名服务器、存储设备、路由器、防火墙、电视、桌面和移动系统，到全球一些最繁忙的网站。”FreeBSD 基金会董事会成员兼 FreeBSD 核心团队成员 Robert Watson 称该项目对 FreeBSD 的未来至关重要：“Bjoern 的工作不仅会提高我们 IPv6 实现的成熟度，还将推动数百万部署的 FreeBSD 及其衍生系统上应用程序的改进。”该项目还将提高 FreeBSD IPv6 栈的质量和性能。

Bjoern Zeeb 是常驻德国的顾问，自 2004 年起成为 FreeBSD 的活跃提交者。他目前也是 FreeBSD 安全和发布工程团队的成员，最近因在 FreeBSD 中的 IPv6 工作荣获 Itojun 服务奖。

该项目于 2011 年 6 月完成。

## 为 Intel 驱动程序实现 GEM、KMS 和 DRI 支持 {#为-intel-驱动程序实现-gem、kms-和-dri-支持}

**已完成**

FreeBSD 开发者：Konstantin Belousov

FreeBSD 基金会很高兴地宣布，Konstantin Belousov 已获得资助，为 Intel 驱动程序实现 GEM、KMS 和 DRI 支持。该项目由 iXsystems 共同赞助。

该项目的目标是实现 GEM、移植 KMS，并为 Intel 图形驱动编写新的 DRI 驱动，包括最新的 Sandy Bridge 集成图形单元。这项工作将使最新的 Intel 开源驱动能在 FreeBSD 上运行，从而扩大 FreeBSD 可用于桌面系统的硬件范围。

Konstantin 表示：“基金会资助的项目将让我能在这项有趣的工作上投入更多时间，并希望解决 FreeBSD 桌面系统长期使用中的一个重大问题。”

iXsystems 公司首席技术官 Matt Olander 说：“为 GEM/KMS 提供支持，将使 FreeBSD 和 PC-BSD 能在未来具有集成 3D 加速图形功能的高级架构上获得增强的原生图形支持。FreeBSD 长期在服务器市场占据主导地位，这是让 FreeBSD 成为笔记本、台式机和服务器完整平台的又一步。我们很高兴参与该项目。”

Konstantin 是居住在乌克兰基辅的软件开发者。他于 2006 年获得 src 提交权限，此后把大部分业余时间投入操作系统开发，修复错误，实现自己感兴趣的功能。他目前还担任项目的发布工程师和核心团队成员。

该项目于 2011 年 8 月完成。

## 五种新的 TCP 拥塞控制算法 {#五种新的-tcp-拥塞控制算法}

**已完成**

FreeBSD 开发者：斯威本科技大学

FreeBSD 基金会很高兴地宣布，斯威本科技大学高级互联网架构中心已获得资助，在 FreeBSD 中实现五种新的 TCP 拥塞控制算法。

正确运行的拥塞控制（CC）对互联网和 IP 网络的高效运行至关重要。拥塞控制在流的吞吐量与它对网络造成的影响之间动态权衡，必要时降低吞吐量以保护网络。

目前，FreeBSD 的 TCP 协议栈采用事实上的标准算法：基于丢包的 NewReno 拥塞控制算法。但在应对现代数据网络的许多情况（如高丢包率或大带宽、高延迟路径）时，该算法存在已知问题。研究界和工业界都在持续大量研究拥塞控制问题，特别是针对广泛部署和使用的 TCP 协议。

斯威本科技大学围绕 FreeBSD TCP 协议栈和拥塞控制实现开展了持续研究，成果已逐步成熟。该项目旨在完善我们的原型，并将其集成到 FreeBSD 中。

该项目于 2011 年 3 月完成。

## 前馈时钟同步算法 {#前馈时钟同步算法}

**已完成**

FreeBSD 开发者：墨尔本大学

FreeBSD 基金会很高兴地宣布，墨尔本大学的 Julien Ridoux 和 Darryl Veitch 获得了资助，来实现前馈时钟同步算法的支持。

网络时间协议（NTP）被广泛用于通过网络同步时间，ntpd 守护进程则是当前的参考同步算法。FreeBSD 的系统时钟目前是基于 ntpd 设计的，导致内核与同步守护进程之间形成强耦合的反馈。

[RADclock](http://www.cubinlab.ee.unimelb.edu.au/radclock/) 是基于前馈原理的另一类同步算法的一个例子。该项目将为前馈算法提供核心支持，以便开发和测试 ntpd 的替代方案。其核心动机是：这些方法在提供高度稳健、精确的同步方面具有巨大潜力。

此外，虚拟化是时间保持系统即将面临的主要挑战之一。目前的反馈同步模型过于复杂，还引入了自身的动态特性，不适合虚拟化的要求。基于前馈的同步则更简洁、更简单，能在虚拟机实时迁移时保持精确的时间。

该项目于 2011 年 9 月完成。

## 实现 xlocale API {#实现-xlocale-api}

**已完成**

FreeBSD 开发者：David Chisnall

C 标准库（libc）是 UNIX 系统中最重要的部分之一，因为大多数程序都通过用 C 编写的接口与内核交互。在 libc 实现相似的平台之间移植代码非常容易；某个功能只要 libc 支持，高级语言就可以直接使用，无需重新实现。

随着时间推移，C 语言不断演变以适应现代多核系统，但仍有一些薄弱之处，本地化支持就是其中之一。C 语言最初并不支持本地化。FreeBSD 的 libc 与 Darwin 的 libc（Mac OS X 使用的库）相似，因此从 OS X 移植代码到 FreeBSD 比移植到 Linux 容易得多。OS X 使用的 libc 支持一组扩展的本地化函数（xlocale），允许按线程设置本地化。

此外，LLVM 项目的 libc++ 最初在 Darwin 上开发，因此用 xlocale 支持大部分 C++ 本地化功能。缺少这种支持，是将 libc++ 移植到 FreeBSD 的主要障碍。

只要 FreeBSD libc 支持 xlocale，我们就能把 libc++ 移植到 FreeBSD，从而得到一个 MIT 许可的 C++11 标准库实现。再加上 Clang 和 libcxxrt，FreeBSD 的整个 C++ 栈就不再包含任何 GNU 代码。到那时，链接器将是实现完全无 GPL 的 FreeBSD 10 唯一明显的障碍。

该项目于 2011 年 9 月完成。

## 分析 FreeBSD 的 IPv6 栈性能 {#分析-freebsd-的-ipv6-栈性能}

**已完成**

FreeBSD 开发者：Bjoern Zeeb

FreeBSD 基金会很高兴宣布已向 Bjoern Zeeb 提供资助，用来分析 FreeBSD 的 IPv6 栈性能。该项目由 iXsystems 共同赞助。

过去一年，Bjoern 改进了 FreeBSD 的 IPv6 支持，使构建不含 IPv4 支持的 FreeBSD 系统成为可能。该项目将在此基础上，聚焦内核，分析 FreeBSD 的 IPv6 栈性能。用户在比较 FreeBSD 上的 IPv4 和 IPv6 性能时，发现 IPv6 有时性能较弱。不同版本的数据不尽相同，但原因大多不明。

该项目首先通过基准测试对 IPv6 和 IPv4 进行详细的性能分析，获取最新数据，帮助更好地理解现状。接下来将查明性能差异的原因，并在可能时直接解决问题，或为未来工作确定改进方向。有了初步基准数据，我们就能在变更后重新测量，评估并量化改进效果。

开发者 Bjoern Zeeb 说：“随着全球开始部署 IPv6，流量模式从 IPv4 向 IPv6 转移，我们不仅要关注正确性和稳定性，功能一致性和性能也至关重要。让性能数据与 IPv4 看齐，将确保用户使用 IPv6 时不会消耗更多资源。”

## 实现守护进程 auditdistd {#实现守护进程-auditdistd}

**已完成**

FreeBSD 开发者：Paweł Jakub Dawidek

FreeBSD 的审计功能提供针对安全相关事件的细粒度、可配置日志记录。记录安全事件的一个关键目的，是在系统遭到入侵后进行事后分析。目前，内核可以把审计记录直接写入文件，也可以通过 `/dev/auditpipe` 设备读取。由于审计日志存储在本地内核中，一旦系统被入侵，攻击者就能访问这些日志，并可能清除自己的活动痕迹。

auditdistd 项目旨在通过 TCP/IP 网络，在本地 auditdistd 守护进程和远程 auditdistd 守护进程之间安全、可靠地分发审计记录。如果源系统遭到入侵，可以借助远程系统收集的数据分析攻击者的活动，因为此时只有远程系统的审计日志可信。

该项目于 2012 年 2 月完成。

## Growfs 已挂载的文件系统 {#growfs-已挂载的文件系统}

**已完成**

FreeBSD 开发者：Edward Tomasz Napierała

该项目实现了在读写挂载状态下扩展 UFS 和 ZFS 文件系统。此功能涉及修改文件系统、GEOM 基础设施以及驱动程序。

从系统管理员的角度看，这样就能用 gpart(8) 扩展分区，再用 growfs(8) 调整其中文件系统的大小，无需先卸载文件系统。这对扩展根文件系统特别有用，对虚拟机来说尤其重要。

该项目于 2012 年 11 月完成。

## 文档项目基础设施增强 {#文档项目基础设施增强}

**已完成**

FreeBSD 开发者：Gabor Kovesdan

FreeBSD 文档项目长期依赖过时的工具来生成 FreeBSD 手册和其他文档。该项目把文档集升级到 DocBook 5.0，并提供了改进的渲染流程。

该项目于 2013 年 7 月完成。

## 支持 ARMv7 的超级页（SuperPage） {#支持-armv7-的超级页-superpage}

**已完成**

FreeBSD 开发者：Zbigniew Bodek，Semihalf

ARM 架构正在扩展到高端服务器计算市场，支持该平台的复杂特性是 FreeBSD 在这些新领域取得成功的关键。该项目为大型内存工作负载增加了超级页支持，以提升性能。

此项工作专门针对 ARMv7 架构，同时保持了与 ARMv6 的兼容性。该项目由 FreeBSD 基金会和 Semihalf 共同资助。

该项目于 2013 年 9 月完成，并随 FreeBSD 10.0 发布。

## 原生 iSCSI 内核栈 {#原生-iscsi-内核栈}

**已完成**

FreeBSD 开发者：Edward Tomasz Napierala

该项目提供了原生的内核级 iSCSI 栈（包括目标和发起者），以支持日益流行的块存储协议。虽然已有多个支持 FreeBSD 的 iSCSI 实现，但 FreeBSD 项目缺乏高性能、可靠的内核级目标。iSCSI 栈首次出现在 FreeBSD 10.0 中，后续版本将进一步优化并支持硬件卸载。

该项目于 2014 年初完成，并随 FreeBSD 11.0 发布。

## Capsicum 集成 {#capsicum-集成}

**已完成**

FreeBSD 开发者：Paweł Jakub Dawidek

该项目继续把 Capsicum 和 Casper 守护进程集成到 FreeBSD 中。新的能力权利结构把可能的能力权利数量增加到约 1000 项，既便于未来开发，又保持了 API/ABI 兼容性。该项目还将 Casper、libcapsicum 和 libcasper 合并到 FreeBSD 中。

该项目于 2014 年初完成，并随 FreeBSD 11.0 一道发布。

## 基于 Autofs 的自动挂载程序 {#基于-autofs-的自动挂载程序}

**已完成**

FreeBSD 开发者：Edward Tomasz Napierała

许多 FreeBSD 用户经常反映 amd(8) 自动挂载程序的局限性。新的自动挂载程序项目旨在解决这些问题。

该自动挂载程序独立实现了大多数其他 Unix 系统中的同类功能，其内核支持通过 autofs 文件系统提供。它支持标准的 Sun 映射格式，并与轻量级目录访问协议（LDAP）服务集成。

FreeBSD 基金会与企业和大学用户合作，在现有的基于 LDAP 的环境中测试新的自动挂载程序，其中一些环境有数千个映射条目。

该项目于 2014 年 9 月完成，并在 FreeBSD 10.1 和 11.0 中发布。

## UEFI 引导集成 {#uefi-引导集成}

**已完成**

开发者：Ed Maste

统一可扩展固件接口（UEFI）为 x86 计算机提供引导和运行时服务，取代了传统的 BIOS。本项目将调整 FreeBSD 的加载程序和内核引导过程，以兼容当今服务器、台式机和笔记本电脑上常见的 UEFI 固件。

该项目建立在 Benno Rice 的赞助项目基础上，后者旨在改进 UEFI 引导程序，并于 2013 年给出了可行性证明。

此项目于 2014 年完成，并随 FreeBSD 10.1 和 11.0 发布。

## 为 OpenCrypto 添加 AES 模式 {#为-opencrypto-添加-aes-模式}

**已完成**

开发者：John-Mark Gurney

本项目为 FreeBSD 的 OpenCrypto 加密框架添加现代 AES 模式，供 IPsec 和其他使用者使用。该项目由 FreeBSD 基金会和 Netgate 联合赞助；Netgate 是领先的基于 BSD 的防火墙和网络设备供应商。

该项目增加了新的加密模式，同时从 OpenBSD 引入基础设施更新，可为 FreeBSD 用户提供前所未有的高性能加密通信支持。新增模式包括 AES-CTR 和 AES-GCM，并可利用 Intel 的 AES-NI 指令实现硬件加速。

该项目的工作于 2014 年 12 月提交到 FreeBSD，并随 FreeBSD 11.0 发布。
