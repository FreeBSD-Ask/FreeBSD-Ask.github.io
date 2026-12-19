+++
title = "2023 年 7 月软件开发项目进展报道"
template = "page.html"
weight = 119
date = 2026-12-17T19:50:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/july-2023-software-development-projects-update.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/july-2023-software-development-projects-update"
edit_path = "2023-nian-9-yue-yi-qian/july-2023-software-development-projects-update.md"
updated = "2026-12-17T19:50:55+08:00"
prev = { title = "2023 年 FreebBSD 谷歌编程之夏学生介绍：Raghav Sharma", path = "@/articles/2023-nian-9-yue-yi-qian/meet-the-2023-freebsd-google-summer-of-code-students-raghav-sharma.md" }
next = { title = "用于研究的 FreeBSD：CHERI/Morello", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-for-research-cherimorello.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "2023 年 7 月软件开发项目进展报道\n2023 年 7 月软件开发项目进展报道 { 2023 年 7 月软件开发项目进展报道} 原地址： 发布日期：2023 年 8 月 16 日 译者：ykla & ChatGPT 衡量 FreeBSD 进展的方式有很多，比如提交频率、开发者人数、FreeBSD Port 的数量等等。单看基金会资助的项目数量，我们正处在繁荣期。截至本文写作时，FreeBSD 基金会手上共有 12 个项目的合同。其中一些项目我们在此前的文章里介绍过，另一些则是最近才启动的。下面概述这些承包项目，以及基金会员工的一些值得注意的开发成果。 承包的工作 文档和测试实习 { 文档和测试实习} 从 7 月起，Yan Hao Wang 开始在基金会参加暑期实习，承担多项任务。首先，Yan Hao 将专注于改进我们的文档工具。一项交付成果是构建一个在线编辑器，专门用来让 man 页面的创建和编辑尽可能简单。第二项是为 FreeBSD man 页面和其他文档开发一个“专家系统”。这项交付成果尽力而为，属于概念验证：把 man 页面、手册等 FreeBSD 文档导入向量数据库，这样 ChatGPT 之类的大语言模型在回答 FreeBSD 问题时可以先“读”到这些内容，给出更好的答案。夏季工作的第二个总体目标是改进测试框架。例如，Yan Hao 会为 、 、 、 下的许多用户空间工具以及 libxo 补充缺失的测试用例。最\n2023 年 7 月软件开发项目进展报道 {#_2023-年-7-月软件开发项目进展报道}\n文档和测试实习 {#文档和测试实习}\n解决 OpenSSL 3 与 LLVM 16 给 Ports 带来的问题 {#解决-openssl-3-与-llvm-16-给-ports-带来的问题}\n为 amd64 提供 SIMD 增强的 libc {#为-amd64-提供-simd-增强的-libc}\n网络暑期实习 {#网络暑期实习}\n用 ktrace(1) 做安全沙箱 {#用-ktrace-1-做安全沙箱}\n无线实习 {#无线实习}\n持续集成改进 {#持续集成改进}\n改进 kinst DTrace 提供程序 {#改进-kinst-dtrace-提供程序}\nFreeBSD 作为一级 cloud-init 平台 {#freebsd-作为一级-cloud-init-平台}\nFreeBSD 上的 OpenStack {#freebsd-上的-openstack}\n在使用日志式软更新的文件系统上做快照 {#在使用日志式软更新的文件系统上做快照}\nWiFi {#wifi}\n其他基金会工作 {#其他基金会工作}\n基本系统中的 OpenSSL 3 更新 {#基本系统中的-openssl-3-更新}\n把 amd64 的最大 CPU 数从 256 提高到 1024 {#把-amd64-的最大-cpu-数从-256-提高到-1024}\n谷歌代码之夏 {#谷歌代码之夏}\n引导加载程序的 CI 测试框架 {#引导加载程序的-ci-测试框架}\n为 FreeBSD 内核压缩物理内存 {#为-freebsd-内核压缩物理内存}\n将 mfsBSD 集成到发布构建工具中 {#将-mfsbsd-集成到发布构建工具中}\nFreeBSD 对 Microsoft HyperV 和 Azure 的支持 {#freebsd-对-microsoft-hyperv-和-azure-的支持}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 2023 年 7 月软件开发项目进展报道 {#_2023-年-7-月软件开发项目进展报道}

- 原地址：<https://freebsdfoundation.org/blog/july-2023-software-development-projects-update/>
- 发布日期：2023 年 8 月 16 日
- 译者：ykla & ChatGPT

衡量 FreeBSD 进展的方式有很多，比如提交频率、开发者人数、FreeBSD Port 的数量等等。单看基金会资助的项目数量，我们正处在繁荣期。截至本文写作时，FreeBSD 基金会手上共有 12 个项目的合同。其中一些项目我们在此前的文章里介绍过，另一些则是最近才启动的。下面概述这些承包项目，以及基金会员工的一些值得注意的开发成果。

**承包的工作**

## 文档和测试实习 {#文档和测试实习}

从 7 月起，Yan-Hao Wang 开始在基金会参加暑期实习，承担多项任务。首先，Yan-Hao 将专注于改进我们的文档工具。一项交付成果是构建一个在线编辑器，专门用来让 man 页面的创建和编辑尽可能简单。第二项是为 FreeBSD man 页面和其他文档开发一个“专家系统”。这项交付成果尽力而为，属于概念验证：把 man 页面、手册等 FreeBSD 文档导入向量数据库，这样 ChatGPT 之类的大语言模型在回答 FreeBSD 问题时可以先“读”到这些内容，给出更好的答案。夏季工作的第二个总体目标是改进测试框架。例如，Yan-Hao 会为 `/bin`、`/sbin`、`/usr/bin`、`/usr/sbin` 下的许多用户空间工具以及 libxo 补充缺失的测试用例。最后，其他交付成果还包括更新 FreeBSD Jenkins tinderbox，以及为树莓派 4 支持制定开发路线图。

## 解决 OpenSSL 3 与 LLVM 16 给 Ports 带来的问题 {#解决-openssl-3-与-llvm-16-给-ports-带来的问题}

发布 FreeBSD 14.0 的一个主要障碍，也是原定发布计划推迟的原因，是基本系统中的 OpenSSL 版本。由于 OpenSSL 1.1.1 计划于 2023 年 9 月终止支持，必须赶在发布前升级到 OpenSSL 3。基金会团队成员 Pierre Pronchery 与 FreeBSD 开发社区的其他成员大体上完成了更新，但基本系统和 Ports 里大量依赖 OpenSSL 的代码需要修复，才能适配这个新的主版本。基本系统更新 OpenSSL 的同时，LLVM 也升到了 16 版，同样带来了一些不兼容的改动，Ports 里尤其明显。与 OpenSSL 3 和 LLVM 15 相关的大部分关键问题已经解决，但在 LLVM 16 下，另有约 800 个 Port 构建失败，连带约 2800 个依赖它们的 Port 在完整构建 Ports 时被跳过。Muhammad Moinur（Moin）Rahman 将完成这项耗时又繁琐的工作：修复所有与 OpenSSL 3 和 LLVM 16 更新相关的 Port 问题。

## 为 amd64 提供 SIMD 增强的 libc {#为-amd64-提供-simd-增强的-libc}

现代计算机架构提供 SIMD（单指令多数据）指令集扩展，能一次处理多组数据。SSE、AVX、NEON 等 SIMD 扩展在今天的计算机上随处可见，也让许多应用获得了性能优势。本项目的目标是为常见的 libc 函数（主要是 string(3) 中描述的那些）提供 SIMD 增强版本，让大多数 C 程序跑得更快。

SIMD 技术常用于视频编解码、图形渲染、科学计算等数值应用，也能加速 libc 函数所实现的基本数据处理任务。其他 libc 实现早已为标准 libc 函数提供 SIMD 增强版本，FreeBSD libc 却基本没有。Robert Clausecker 的这个项目就是要为相关的 libc 函数提供 SIMD 增强版本，提升链接这些函数的软件的性能。FreeBSD 上大多数软件都会用到这些 libc 函数，因此预计各类程序都能广泛受益。项目主要针对 amd64 架构，按 x86_64 psABI 定义的架构级别生成经过 SIMD 优化的实现。

每个优化的函数最多提供四个实现：

- 针对 amd64 进行优化的标量实现，但不使用任何 SIMD。
- 基线实现，使用 SSE 和 SSE2；或者采用 x86-64-v2 实现，用上直至 SSE4.2 的全部 SSE 扩展。
- 使用 AVX 和 AVX2 的 x86-64-v3 实现。
- 使用 AVX-512F/BW/CD/DQ 的 x86-64-v4 实现。

用户可以通过设置环境变量 `AMD64_ARCHLEVEL` 来选择要使用的 SIMD 增强级别。虽然当前项目仅涉及 amd64 架构，但未来可能会扩展到其他架构，如 arm64。

## 网络暑期实习 {#网络暑期实习}

Naman Sood 是 FreeBSD 基金会的暑期实习生，一直从事网络相关的任务，例如：

- 完成 Luiz Amaral 开始的工作，让 pfsync 流量能够通过 IPv6 传输。
- 更新相关工作，为 pf 的 full cone NAT 实现 RFC 4787 的要求 1 和 3。

Naman 还修复了 pw(8) 和 du(1) 的缺陷，并开始研究如何完成 Klaus P. Ohrhallinger 启动的 tcp 检查点与故障转移工作。

## 用 ktrace(1) 做安全沙箱 {#用-ktrace-1-做安全沙箱}

从 6 月起，Jake Freeland 开始在基金会实习，参与 Capsicum 相关项目。Capsicum 是一种用于限制赋予应用和库的能力的工具。核心思想很直观：一旦进入能力模式，资源获取和对外通信就会受到限制。按这个原则设计程序相当容易，麻烦的是，有些应用本来不是为沙箱设计的，却要在这个环境中运行。很难判断哪些操作会触发 Capsicum 违规，而且对于尚未请求或命名的资源，也无法预先打开。此外，开发者在实现 Capsicum 功能之前，还得把程序摸透。由于这些挑战，近年来围绕该框架的工作日渐冷清。

这次实习会涉及多个项目，总体目标是复兴 Capsicum。主要目标是改善并简化开发者把现有程序 Capsicum 化的体验。Capsicum 最大的敌人就是陡峭的学习曲线。要把程序改造成支持能力模式，开发者通常得知道什么会触发 Capsicum 违规，还要知道如何调整程序结构来避开违规。有时这一步很简单，但较大的程序往往要按需获取资源，怎么满足这些需求可能很棘手。给开发者提供更多顺手的 Capsicum 化工具，可以降低学习曲线。Capsicum 化变容易了，采用它的开发者自然会多起来。

做 Capsicum 化，合乎逻辑的第一步是弄清程序在什么时候触发能力违规。你可以翻看源码、删掉与 Capsicum 不兼容的代码，但这可能很繁琐，还要求开发者熟悉能力模式下所有不被允许的操作。手工查找之外的另一条路是用 ktrace(1)，它可以记录指定进程的内核活动。ktrace 能记录并返回关于程序违规的额外信息，可也有不便之处：程序终止之前，它只报告第一个能力违规。

Jake 新写的 ktrace 扩展可以在程序不处于能力模式时记录违规。这意味着可以直接在未改动的程序上跟踪能力违规；而且程序不必运行在能力模式下，所以即便发生能力违规，它仍能获取资源、正常执行。

ktrace 扩展完成后，Jake 将着手把各种工具 Capsicum 化，包括 syslogd(8)、NFS 守护进程、ggatec(8)/ggated(8)、tftpd(8)、ntpd(8) 和 libarchive(8)。

## 无线实习 {#无线实习}

En-Wei Wu 是 2022 年谷歌代码之夏的贡献者，2023 年初开始在 FreeBSD 基金会实习，负责 FreeBSD 无线驱动和工具。工作分为三部分。

- 目前 wtap 只支持 802.11b，将扩展它，支持更多 802.11 物理层。wtap 的其他工作还包括加入 WPA/WPA2/WPA3 支持，以便测试 wpa supplicant(8) 和 hostapd(8)。
- 在 hostapd(8) 中加入 WPA2 预认证支持。WPA2 是 IEEE 802.11i 规范中定义的一种身份验证协议，如今无线站点接入接入点时常用它来认证。协议的一项功能是：站点可在一个或多个接入点上预先认证，从而快速漫游。FreeBSD 用来搭建 WPA 接入点的 hostapd 程序也缺少这项协议支持。本任务会移植 Linux 现有的代码，让 hostapd 支持预认证，主要涉及重写一些用户态多播代码并测试结果。如果改动了托管在 FreeBSD 之外的第三方源码，应视情况向上游项目提交。
- 802.11 驱动方面的工作也将完成。将接手 Adrian Chadd 在该驱动上未完成的工作，把 ath10k 移植过来。还会协助 Bjoern Zeeb 开发和测试 rtw88、rtw89 等 Realtek 驱动。

## 持续集成改进 {#持续集成改进}

FreeBSD 的 CI 基础设施基于 Jenkins，目前开发者每向 FreeBSD 源码库推送一次提交，它就会启动一个作业。这对发现新引入的问题很有价值，但更好的做法是在推送到主分支之前就把问题找出来。要做到这一点，一是让 CI 测试在预提交环境中对开发者更易用，二是建立私有的 FreeBSD runner，让流行的 git 托管服务借此为推送到私有分支的人搭建 CI 基础设施。为此，Muhammad Moinur Rahman 打算把 Li-Wen Hsu 编写的 CI 脚本整理出来，作为构建系统的一部分提供给开发者。make universe 和 make tinderbox 能构建所有支持的架构，make ci 则会对所有支持的构建做类似的事。另一个目标是让开发者在调试问题时能单独运行某个 CI 作业。希望这种灵活性也能让其他人把这些构建和脚本接入其他 CI 工具，比如从 Github 运行的 Cirrus CI。

## 改进 kinst DTrace 提供程序 {#改进-kinst-dtrace-提供程序}

DTrace 是一个框架，让管理员和内核开发者能够实时观察内核行为。DTrace 有称为“提供程序”（provider）的内核模块，它们借助“探针”在内核中完成特定的插桩。kinst 是 Christos Margiolis 和 Mark Johnston 在 GSOC 2022 期间新写的 DTrace 提供程序，支持指令级跟踪：对给定的内核函数，用户可以跟踪其中的每条指令。该提供程序已随 FreeBSD 14.0 提供。

kinst 探针的形式是 `kinst::<function>:<offset>`，其中 `<function>` 是要跟踪的内核函数，`<offset>` 是具体指令。可以用 kgdb(1) 从函数的反汇编中得到这些偏移量。例如，下面的命令会在 vm_fault() 每次执行时跟踪它的第一条指令：［ 注：原文如此 ］

这个项目于 7 月下旬完成，实现了内联函数跟踪。为此，项目采用 DWARF 调试标准，以检测内联调用并作相应处理。借助 DWARF 和 kinst 的能力，弥补了 FBT 的一些短板，比如尾调用优化问题（DTrace 手册第 20.4 章）和缺少内联跟踪能力。

项目交付成果包括：

- 为 kinst 添加入口和返回探针，作用类似于内联跟踪所需的 FBT 探针
- 扩展 kinst，借助 FreeBSD 的 dwarf(3) 跟踪内联调用
- 添加“locals”结构，存放被跟踪函数的局部变量。例如对于 kinst::foo:<x>，可以在 D 脚本里用 print(locals->bar) 打印局部变量 bar
- 为 dtrace(1) 添加新参数，在 dt_sugar 完成转换后转储 D 程序。这对调试 dt_sugar 本身很有用。
- 将 kinst 移植到 riscv 和/或 arm64。

## FreeBSD 作为一级 cloud-init 平台 {#freebsd-作为一级-cloud-init-平台}

cloud-init 是在云中配置服务器的标准方式。遗憾的是，除 Linux 外，各操作系统对它的支持都相当有限；FreeBSD 缺少 cloud-init 支持，这让想把 FreeBSD 作为一级平台提供的云提供商很为难。为此，FreeBSD 基金会与 Mina Galić 签约，让 FreeBSD 的 cloud-init 支持达到与 Linux 相当的水平。项目交付成果包括：完成某些网络类的抽取，实现 ifconfig(8) 和 login.conf(5) 解析器，实现 IPv6 配置，为 Azure 创建 devd 规则，以及编写手册文档，说明如何把 FreeBSD 用于生产环境。

上个季度完成了几个项目里程碑：

- 临时网络类已经重写，并与平台无关。

多家云提供商使用这些类，在获取实际配置之前先初始化临时网络。

- cloud-init 已在 Vultr 上测试通过。

希望在下一个 cloud-init 发布时，可以说服 Vultr 将其 FreeBSD 镜像切换到 cloud-init。

- 扩展了 BSD 的 rsyslog 支持。
- 为 cloud-init 的 ds-identify 添加了 rc 脚本，应该能让零配置设置快上几个数量级。

ds-identify 最先运行，很快猜出机器所在的云提供商。cloud-init 随后只用这个猜测，而不必遍历所有可能的云提供商、逐个失败。自己构建镜像的人可以轻松禁用它（删掉“/usr/local/etc/rc.d/dsidentify”），自行提供指定列表，这样还能再省下几毫秒的启动时间。

下一步是继续网络重构，并为 FreeBSD 添加 LXD 支持，以便纳入 CI 测试。后者既涉及 [LXD](https://github.com/canonical/lxd/pull/11761) 的开发，也涉及 [FreeBSD virtio](https://bugs.freebsd.org/bugzilla/show_bug.cgi?id=271793) 子系统。

## FreeBSD 上的 OpenStack {#freebsd-上的-openstack}

OpenStack 是一个开源云操作系统，可管理虚拟机、容器、裸金属服务器等多种资源。OpenStack 的控制平面主要面向 Linux，FreeBSD 只作为客户操作系统得到非官方支持。用户可以在开放云平台上创建 FreeBSD 实例，但目前管理员或运营商还无法在 FreeBSD 主机上部署运行 OpenStack。鉴于云部署越来越重要，OpenStack 又在各大云提供商中广受欢迎，FreeBSD 基金会已与 Chin-Hsin Chang 签约，把 OpenStack 组件移植到 FreeBSD 主机，让整套系统都能跑在 FreeBSD 上。

要移植到 FreeBSD/amd64 的基于 Linux 的 OpenStack 组件包括但不限于：

- Keystone（身份和服务目录）
- Ironic（裸金属供应）
- Nova（实例生命周期管理）
- Neutron（覆盖网络管理）。

截至 2023 年第二季度，主要成果包括：

- 解决了实例内部的网络连接问题
- 可以同时创建多个实例
- 从 Python 3.8 迁移到 3.9
- 完成了 Keystone 的移植
- nova-compute 现在为每个创建的实例（虚拟机）生成各自的控制台

已开始移植 nova-novncproxy 和 nova-serialproxy，实例控制台的访问方式将因此增多。为了降低想测试这项成果的人的门槛，开发环境也已从物理机迁到虚拟机。有意测试的人需要注意，在 Linux KVM 上运行 bhyve 虚拟机仍有问题。问题的详细说明见 <https://hackmd.io/@starbops/SkdJON2un>。近期计划的其他工作包括改进控制台代理服务，让整个工作流程更顺畅。搭建概念验证站点的分步文档见 <https://github.com/openstack-on-freebsd/docs>。每个 OpenStack 组件打过补丁的版本都在同一 GitHub 组织下。

## 在使用日志式软更新的文件系统上做快照 {#在使用日志式软更新的文件系统上做快照}

UFS/FFS 文件系统支持快照。快照功能是在软更新之后加入的，因此与软更新完全集成。但 2010 年加入日志式软更新时，却始终没有与快照集成。因此，启用日志式软更新的文件系统上用不了快照。有两种情况仍然离不开 UFS 快照：其一，它们能可靠地转储在线文件系统，避免可能长达数小时的停机；其二，它们允许在后台运行 fsck。如同 ZFS 需要 scrub，fsck 也要定期运行，才能发现未被察觉的磁盘故障。有了快照，就能在在线文件系统上运行 fsck，无需安排停机。这项工作需要大幅改动 UFS/FFS 软更新与快照的内核代码，以及 fsck_ffs 工具。

工作分两个里程碑。里程碑 1 于 2022 年底完成，让启用日志式软更新的文件系统也能做快照。这些快照可用于在后台转储在线文件系统。里程碑 2 是扩展 fsck_ffs，使其能利用启用日志式软更新的文件系统上的快照做后台检查。截至 8 月中旬，内核和 fsck_ffs 所需的改动已经完成，测试进展顺利。

与此项目相关，Kirk 还处理了一些最近报告的文件系统 panic，以及几个较旧的 UFS 缺陷。其中包括可能让 UFS 超级块完整性检查误报损坏的错误。所有修复都经过测试，赶上了 FreeBSD 14 的收录；与 FreeBSD 13 相关的修复也已 MFC。

## WiFi {#wifi}

FreeBSD 的 WiFi 协议栈需要持续维护和开发，才能跟上新标准和设备。基金会资助 Bjoern Zeeb，把支持当前一代英特尔 WiFi 设备的工作迁移到 Linux 内核中双重许可的上游驱动上。按合同，Bjoern 还承担相关的无线工作，例如开发 802.11 LinuxKPI，并集成 Realtek 等其他厂商的无线驱动。

上个季度，Bjoern 几乎把全部时间都花在 LinuxKPI 更新上，为 iwlwifi(4) 的更新做准备；同时也更新了 rtw88、rtw89、mt76、ath10k 等其他驱动，并为 ath11k、ath12k 做准备。大部分工作已经进入代码库，很快就会接入构建，供大家测试。

## 其他基金会工作 {#其他基金会工作}

正如我们在 2023 年第二季度状态报告中所述，有 339 个 src 提交、155 个 ports 提交和 20 个 doc tree 提交将 FreeBSD 基金会列为赞助方。其中一部分工作包括：

- 修复 man:fsck_ffs[8] 的缺陷
- 修复 man:killpg[2] 的缺陷
- 改进 hwpmc
- 改进 vmm
- 更新 libfido2 至 1.9.0 版本
- 各种 LinuxKPI 802.11 的改进
- 各种 riscv 的改进
- 从版本 4.9.3 到版本 4.99.4 的 tcpdump 供应商导入和更新


5 月 17 日至 18 日，基金会技术团队成员在加拿大渥太华的开发者峰会上做了演讲，包括主持谷歌代码之夏、[FreeBSD 基金会](https://wiki.freebsd.org/DevSummit/202305?action=AttachFile&do=view&target=FreeBSD_Foundation_Devsummit_Spring_2023_Day_2.pdf) [技术审查](https://wiki.freebsd.org/DevSummit/202305?action=AttachFile&do=view&target=FreeBSD_Foundation_Devsummit_Spring_2023_Day_2_part1.pdf) 和 [工作流](https://docs.google.com/presentation/d/e/2PACX-1vSnEW5Z0ttQOAeqEEY8KHkfiRGeFUm4i8XrYsfY8TNYD--yx1P6MUu2_u-mCcpe6PMMITjeDIgT31CC/pub) 工作组会议。基金会团队成员 Pierre Pronchery 讨论了 [BSD 各家驱动之间的协调](https://www.bsdcan.org/events/bsdcan_2023/schedule/speaker/89-pierre-pronchery/)，En-Wei Wu 则讨论了在基金会合同下完成的 [wtap 工作](https://www.bsdcan.org/events/bsdcan_2023/schedule/session/139-add-operating-modes-to-wtap4/)。

## 基本系统中的 OpenSSL 3 更新 {#基本系统中的-openssl-3-更新}

如前所述，上游对 OpenSSL 1.1 分支的支持即将结束，这是发布 FreeBSD 14.0 的主要障碍。基金会新成员 Pierre Pronchery 与 Ed Maste 及 FreeBSD 开发社区的其他成员一起，着手把基本系统中的 OpenSSL 更新到 3.0 版。

OpenSSL 是一个通用加密与安全通信库。它提供 SSL 和 TLS 网络协议的开源实现，这些协议广泛用于电子邮件、即时通讯、IP 语音（VoIP），更不用说全球 Web（即 HTTPS）。假设 Apache 和 nginx 都使用 OpenSSL，两者在 Web 流量中的合计份额超过 50%，这更加坐实了 OpenSSL 在互联网基础设施中的领先地位和关键作用。

自 2016 年 8 月首次发布以来，大多数 Linux 和 BSD 系统都采用了 OpenSSL 1.1 分支，上游维护者也通过长期支持政策继续支持它。然而，官方支持计划于今年 9 月中旬结束，因此迫切需要考虑采用它的继任者 3.0 分支来获得长期支持。

OpenSSL 这些年来规模大了许多，如今有 50 万行以上的代码，分布在 2000 多个文件里。也许正因如此，它的构建系统相对复杂，一般要用 Perl，而 FreeBSD 自 5.0-RELEASE 起就把 Perl 移出了基本系统。所幸，我们按 FreeBSD 的方式导入并配置了 OpenSSL 3.0.9，它如今已成为计划中的 FreeBSD 14.0-RELEASE 基本系统的一部分。

说 OpenSSL 3 是一次新的重大发布，都算轻描淡写。首先，它棘手的许可问题终于解决，完全转向 Apache License 2.0。接着，OpenSSL 3 引入了提供程序模块的概念。过时的加密算法被隔离到“legacy”模块；同时也可以把实现限定为符合 [FIPS](https://en.wikipedia.org/wiki/Federal_Information_Processing_Standards) 标准的部分，这就是 fips 模块。后者还能走专门的认证流程，获得官方验证（撰写本文时是 3.0.8 版本）。

此外，新版库升了版本号，使用 OpenSSL 1.1 的应用必须重新编译才能用 3.0。许多 API 函数已被弃用，取而代之的是更新、更通用的接口，但仍可以显式请求旧 API，OpenSSL 3 会照此提供。FreeBSD 就利用这一点帮助过渡：把一些库和应用直接配置成请求 OpenSSL 1.1 API。这些组件将逐步更新，最终改用 OpenSSL 3 的原生 API。

已知这次更新会影响小输入块下的性能，但处理 1KB 及以上的块时影响很小。另一个挑战是 FIPS 提供程序模块，目前还得手动操作一番才能用。我们正在寻找办法，让 FreeBSD 默认就附带可用的 FIPS 提供程序。

## 把 amd64 的最大 CPU 数从 256 提高到 1024 {#把-amd64-的最大-cpu-数从-256-提高到-1024}

默认的 amd64 和 arm64 FreeBSD 内核配置目前最多支持 256 个 CPU。设置内核选项 MAXCPU，即可构建支持更多核心的自定义内核。然而，拥有超过 256 个 CPU 的商用系统越来越常见，在 FreeBSD 14 的支持周期内还会更普遍。我们希望把默认最大 CPU 数提高到 1024，让 FreeBSD 14 开箱就能支持这些系统。基金会团队成员 Ed Maste 和其他开发者已经做了许多改动来支持更大的默认 MAXCPU，包括把 cpuset_t 的用户空间上限修正为 1024。还有一些改动旨在避免按 MAXCPU 大小静态分配数组，改为按需分配内存。还需要继续减少按 MAXCPU 大小进行的静态分配，并解决核心数极高的系统上的可扩展性瓶颈，但目标是在支持大量 CPU 的同时，让 FreeBSD 14 以稳定的 ABI 和 KBI 发布。

## 谷歌代码之夏 {#谷歌代码之夏}

2023 年谷歌代码之夏的编码阶段刚刚过半，七个 FreeBSD 项目的进展记录在 WIKI 上。基金会团队成员担任本组织的管理员，三个项目的导师与基金会有关系。

## 引导加载程序的 CI 测试框架 {#引导加载程序的-ci-测试框架}

FreeBSD 支持多种体系结构、文件系统和磁盘分区方案。在这个项目中，Sudhanshu Mohan Kashyap <smk@FreeBSD.org> 正在编写 Lua 脚本，用于对一级和二级架构上所有这些组合的引导加载程序进行测试。如果时间允许，还可以进一步探索把脚本集成到现有构建基础设施（Jenkins 或 Github Actions）中，以生成测试结果的汇总摘要。

目前，开发者的任何改动都可能让操作系统在某些特定环境中无法启动。这些脚本可以确保改动不会让已测试的环境出现退化。脚本设计得很高效，成本远低于目前所需的完整 make universe。因此开发者可以经常运行，也能把它接入 CI 流程，而不必担心成本过高。

## 为 FreeBSD 内核压缩物理内存 {#为-freebsd-内核压缩物理内存}

多数现代 CPU 架构支持大于标准页的页面，从而提升性能。可惜由于物理内存碎片严重，分配这类页面可能失败。这项工作实现物理内存压缩，主动减少运行中系统的碎片。这个谷歌代码之夏项目的目标，是为虚拟内存子系统加入多种防止物理内存碎片的措施。

Differential 修订 [D40575](https://reviews.freebsd.org/D40575) 实现了一个众所周知的指标，用来量化物理内存碎片程度。Differential 修订 [D40772](https://reviews.freebsd.org/D40772) 实现物理内存压缩，并加入一个守护进程，监视系统，在需要时进行压缩。

未来的计划包括设计合适的基准测试套件、运行测试，并根据评审和测试结果调整代码。这项工作仍在进行中，欢迎任何测试、评审和反馈。

## 将 mfsBSD 集成到发布构建工具中 {#将-mfsbsd-集成到发布构建工具中}

mfsBSD 是 Martin Matuška 创建的工具集，用来制作基于 mfsroot 的小巧而功能齐全的 FreeBSD 发行版。也就是说，它把文件从存储设备读出，经由内存文件系统（MFS）存放在内存里。在这个项目中，Soobin Rho <soobinrho@FreeBSD.org> 将在 src/release 的 makefile 中新增一个目标，用于生成 -current 和 -stable 版本 mfsBSD 镜像的每周快照。目前只能生成 RELEASE 版本的 mfsBSD 镜像，因此它们常与基本系统中的工具不同步。该项目旨在解决这个问题。

## FreeBSD 对 Microsoft HyperV 和 Azure 的支持 {#freebsd-对-microsoft-hyperv-和-azure-的支持}

FreeBSD Azure Release Engineering 团队的 Li-Wen Hsu、Wei Hu <whu@FreeBSD.org> 等人，与 Microsoft FreeBSD Integration Services 团队的 Souradeep Chakrabarti <schakrabarti@microsoft.com> 等人（<bsdic@microsoft.com>），一直在努力为 Azure 平台添加 FreeBSD ARM64 架构支持。其中一部分工作是把镜像发布到 Azure 社区库。项目的测试公共库中有一些测试镜像，名为 `FreeBSDCGTest-d8a43fa5-745a-4910-9f71-0c9da2ac22bf`：

- FreeBSD-CURRENT-testing
- FreeBSD-CURRENT-gen2-testing
- FreeBSD-CURRENT-arm64-testing

要使用这些镜像，创建虚拟机时请按以下步骤操作：

1. 在 *Select an Image* 步骤，从 *Other items* 中选择 *Community Images (PREVIEW)*。
2. 搜索 *FreeBSD*。

正在进行的工作包括：

- 实现镜像构建与发布流程自动化，并合并到 `src/release/`。
- 构建基于 ZFS 的镜像并发布到 Azure Marketplace：
  - 所需代码均已合并到主分支，指定 `VMFS=zfs` 即可创建基于 ZFS 的镜像。
  - 待办事项包括改进构建自动化，并与发布工程协作，开始生成快照。
- 构建 Hyper-V gen2 虚拟机镜像并发布到 Azure Marketplace。
- 构建快照版本并发布到 Azure 社区库。


以上任务由 FreeBSD 基金会赞助，资源由微软提供。

Wei Hu 和 Souradeep Chakrabarti 的工作涉及多项微软赞助的任务，包括：

- 将 Hyper-V 客户端支持移植到 aarch64 架构
  - <https://bugs.freebsd.org/267654>
  - <https://bugs.freebsd.org/272461>

待办任务：

- 在 Microsoft Learn 上更新与 FreeBSD 相关的文档
- 在 Azure Pipelines 中支持 FreeBSD
- 将 Azure 代理的 Port 更新到最新版本
- 将 Azure 代理的本地修改提交到上游
