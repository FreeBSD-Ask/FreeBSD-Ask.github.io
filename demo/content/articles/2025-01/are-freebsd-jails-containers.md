+++
title = "FreeBSD Jail 是容器吗？"
template = "page.html"
weight = 7
date = 2026-12-18T01:05:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/are-freebsd-jails-containers.md"
nav_key = "articles/2025-01/are-freebsd-jails-containers"
edit_path = "2025-01/are-freebsd-jails-containers.md"
updated = "2026-12-18T01:05:31+08:00"
prev = { title = "FreeBSD Jail 的安全性", path = "@/articles/2025-01/freebsd-jails-security.md" }
next = { title = "FrankenPad T25 上的 FreeBSD 14.3", path = "@/articles/2025-01/freebsd-14-3-on-frankenpad-t25.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD Jail 是容器吗？\nFreeBSD Jail 是容器吗？ { freebsd jail 是容器吗} 原文：Are FreeBSD Jails a Containers? 作者：vermaden 发布时间：2025/04/08 我想这不是第一次：只要我发布的文章在同一句话里同时提到 FreeBSD Jail 和 容器 ，就会引来激烈争论。 至少有以下几篇： FreeBSD Jail Container 中的 Minecraft 服务器 安全的容器化浏览器 FreeBSD Jail Containers FreeBSD Containers 上的 RabbitMQ 集群 有些人认同我的看法，认为 FreeBSD Jail 就是 容器 ；也有人完全不同意。 今天我就试着给这个问题找出最终且唯一的答案。 支持的理由 { 支持的理由} 依我看， 容器 这个术语并不专属于 Linux 的 Podman / Docker 方案。早在 Docker 或 Podman 问世之前， 容器 一词就已存在于 BSD/UNIX 世界；可如今，反倒轮到这些后来者来决定什么才叫 容器 ？ FreeBSD Jail 于 2000 年作为一种 容器 技术问世，有人还把它称作打了鸡血的增强版 chroot(8) 。 Allan Jude 的名字不只在 FreeBSD 圈子里为人熟知。最近他在 Changelog Interviews –\nFreeBSD Jail 是容器吗？ {#freebsd-jail-是容器吗}\n支持的理由 {#支持的理由}\n反对的理由 {#反对的理由}\n容器与 OCI 容器 {#容器与-oci-容器}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD Jail 是容器吗？ {#freebsd-jail-是容器吗}

- 原文：[Are FreeBSD Jails a Containers?](https://vermaden.wordpress.com/2025/04/08/are-freebsd-jails-containers/)
- 作者：vermaden
- 发布时间：2025/04/08

我想这不是第一次：只要我发布的文章在同一句话里同时提到 **FreeBSD Jail** 和**容器**，就会引来激烈争论。

至少有以下几篇：

- [FreeBSD Jail Container 中的 Minecraft 服务器](https://vermaden.wordpress.com/2025/04/05/minecraft-server-freebsd-Jail-container/)
- [安全的容器化浏览器](https://vermaden.wordpress.com/2021/12/15/secure-containerized-browser/)
- [FreeBSD Jail Containers](https://vermaden.wordpress.com/2023/06/28/freebsd-Jail-containers/)
- [FreeBSD Containers 上的 RabbitMQ 集群](https://vermaden.wordpress.com/2019/06/05/rabbitmq-cluster-on-freebsd-containers/)

有些人认同我的看法，认为 **FreeBSD Jail** 就是**容器**；也有人完全不同意。

今天我就试着给这个问题找出最终且唯一的答案。

## 支持的理由 {#支持的理由}

依我看，**容器**这个术语并不专属于 Linux 的 **Podman**/**Docker** 方案。早在 Docker 或 Podman 问世之前，**容器**一词就已存在于 BSD/UNIX 世界；可如今，反倒轮到这些后来者来决定什么才叫**容器**？

**FreeBSD Jail** 于 2000 年作为一种**容器**技术问世，有人还把它称作打了鸡血的增强版 **chroot(8)**。

**[Allan Jude](http://allanjude.com/)** 的名字不只在 FreeBSD 圈子里为人熟知。最近他在 [Changelog Interviews – 574 – Lets Talk FreeBSD](https://changelog.com/podcast/574) 节目中说了下面这几段话：

>“FreeBSD 在 2000 年就率先做出了实用的容器实现，而 Linux 上出现**容器**和**命名空间**，已经是很多很多年以后的事了。此后也许又在其上叠加了许多东西，但这个概念最初来自 BSD。”

……同一期采访中，他后来说：

>“FreeBSD 的**容器**概念叫做 **Jail**。它本质上是一个 **chroot(8)**，里面是另一套独立安装的操作系统，可以包含其他软件包等等。它能用哪些 IP 地址是有限制的，你还可以把它锁死。后来它又增加了许多功能，比如类似 Linux 的网络**命名空间**，使它几乎就像一台轻量级虚拟机。它有自己独立的网络栈、自己的文件，什么都是自己的……我在 FreeBSD ZFS 机器上运行 Plex 就是这么做的：我有一个 **Jail**，然后在里面用 FreeBSD 的包管理器安装 Plex 软件包。”

……再往下：

>“这个概念不断发展，Sun 看到之后，在它的基础上构建了自己的 **Zones** 概念……这也是 ZFS 专门支持把数据集委托给容器的原因：Solaris 那个概念，想法是从 FreeBSD 借来的。后来兜了一圈，ZFS 又回到 FreeBSD 和 Linux，对这些的支持也落地了。”

……再后来：

>“它还有个叫 **VNET** 的概念，你可以拥有一份完全隔离的 FreeBSD 网络栈副本。所以这些**容器**能拥有自己完整的网络栈，也就意味着能拥有自己的防火墙。每个**容器**都可以有自己完整独立的防火墙和防火墙规则，甚至可以有互相冲突的 IP 地址。比如你有两个 IP 地址相同的**容器**，只要不把它们连接起来，它们就互相看不见，也不会冲突。”

换句话说，**Allan Jude** 一直把 **FreeBSD Jail** 称作**容器**。

2004 年，Sun 推出了 [**Solaris 容器**](https://en.m.wikipedia.org/wiki/Solaris_Containers)（又称 **Solaris Zones**），比 **FreeBSD Jail** 晚了四年；两者做的完全是同一种**操作系统级虚拟化**。

HP 的 **HP-UX** 系统（最后一个官方版本 **11i v3**（B.11.31）发布于 2007 年，此后还有一些补丁）有 **HP-UX 虚拟分区**，官方也称作 [**vPars 容器**](https://docs.microfocus.com/SA/10.51/Content/V12N/hpux_v12n/ManagingHP-UXVirtualServers.htm)，此外还有 [**HP-UX 容器（SRP）**](https://support.hpe.com/connect/s/product?language=en_US&kmpmoid=4164838) 和 [**HP 9000 容器**](https://serviceitdirect.com/modernizing-legacy-hp-ux-servers-and-application/) 方案。

只有 IBM 在 **AIX** 系统中把自家的**操作系统级虚拟化**方案命名为 **WPAR**，即 Workload Partition（工作负载分区），而不是**容器**，也许是为了规避潜在的法律问题……

看来连微软在 **Windows** 系统上也用了**容器**这个术语，这我以前并不知道；他们把自己的方案称为 [**Windows 容器**](https://techtarget.com/searchitoperations/tip/Windows-Server-containers-and-Hyper-V-containers-explained)。

不妨拿汽车打个比方……比如 **Ford Mustang** 从 1964 年起就被定义为搭载 2.8L-4.7L I6-V8 大排量发动机的 **Pony Car**。到了 1990 年，**本田**开始把搭载 1.4L I4 发动机的 **Civic** 也称作 *Pony Car*，还宣称：从此以后，60/70 年代那些原本叫 *Pony Car* 的车型要改叫 *Truck*……我不喜欢这种改写历史的做法。

**[johnklos](https://lobste.rs/~johnklos)** 的评论：

>“那么，**容器**的通俗用法是否压倒了它的正确定义？Linux 的通俗用法是否压倒了它的正确定义？”

**[satanist](https://lobste.rs/~satanist)** 的评论：

>“我认为 **Docker**/**Podman**/…… 并不是**容器**（方案）。它是**容器**管理工具（或者类似的东西）。当有人讲解如何在 Linux 上用 **cgroups** 和**命名空间**构建类似 **Jail** 的东西时，我也会接受标题里出现容器；别的文章按行业定义来写，我也接受。”

……**satanist** 后来又写道：

>“我能理解，如果你只知道 **OCI 容器**这个概念，听到有人说 **Jail** 是**容器**，会觉得意外。但在 FreeBSD 上，早在 Docker（或 OCI）出现之前，你就已经拥有构建类似 Docker 的一切工具。只是直到 Podman 移植过来，都还没人写过或移植过一个类似 Docker 的方案。不过，用 FreeBSD 也确实有办法管理大型基础设施，你只要多四处看看，不要只透过 OCI 的视角看世界。”

说到**容器**，你也可以用单进程的 **FreeBSD Jail**，就像用 **Docker**/**Podman** 一样：

- [FreeBSD Jail Containers 中的单进程 Jail](https://vermaden.wordpress.com/2023/06/28/freebsd-Jail-containers/#single-process-Jail)

你也可以像在 *BastilleBSD* 里用 **Dockerfile** 那样，使用 **Bastillefile**：

- [Bastille 默认模板与自定义](https://bastillebsd.org/blog/2021/01/06/bastille-default-templates-and-customization/)

**satanist** 的更多看法：

>“说得更清楚些：比如我用 **Podman** 时，我会拿到或创建某个应用镜像（或镜像描述），交给 **Podman**。**Podman** 随后创建一个**容器**，在其中启动应用。在 Linux 上，这靠 **cgroups** 和**命名空间**组合实现；在 FreeBSD 上，只需要 **Jail**。所以我会把 **Jail** 称为**容器**。

>区别在于，在 Linux 上手动创建自己的**容器**并不容易。你多半需要 **Docker**、**Podman** 之类的**容器**部署方案；而在 FreeBSD 上，你可以非常轻松地摆弄手工打造的**容器**。

>这就是我讨厌 Docker 以及所有现代**容器**玩意儿的原因。这等于是说，你必须靠 Docker 式的**容器**部署，才能在大系统里使用软件，结果 Docker 就成了你的主操作系统。我知道搞 DevOps 的人喜欢这一套，但我认为 DevOps 是个大错误。”

我个人不接受那些出身于 Linux、或凡事以 Linux 为中心的人“偷走”**容器**这个词。UNIX 系统几十年来一直把它当作**操作系统级虚拟化**技术的别称。

## 反对的理由 {#反对的理由}

人们叫我别再把这些 **FreeBSD Jail** 称作**容器**，因为它们几乎不具备 **OCI 容器**的任何特性。

据我看，反对意见大多出自 [**David Chisnall**](https://lobste.rs/~david_chisnall)，比如这几段：

>“**容器**有一种镜像抽象，有了它，你就可以把增量应用到 CoW 快照上，进而构建文件系统。这些是分发与部署模型的基本构件。**容器**把镜像与每次部署的状态分开（状态可以是临时的，也可以是作为额外一层构建出来的，还可以是跨多次**容器**调用持续存在、可共享的卷）。

>**Jail** 是实现**容器**模型的 FreeBSD 特性之一，ZFS 是另一个，**RACCT** 和 **pf(4)** 也是。

>仅仅使用 **Jail** 并不等于构建了一套**容器**部署，那只是 **Jail** 部署。这对某些用例是有用的，但每当你发布这样的东西、声称它是**容器**，Linux 用户就更不可能转过来：他们看到这些，会以为 FreeBSD 根本没有**容器**方案，而事实并非如此（**containerd**/**Podman**、**xc** 和 **potluck** 都是 FreeBSD 上可行的**容器**系统，尽管我认为只有前三个符合 OCI 标准）。”

……另一条评论里还说：

>“因为在管理大规模**容器**部署的人看来，**容器**首先是一套打包、分发、部署与编排的模型。它们依赖某种隔离技术（可选方案很多，包括 Linux 上的 **Kata 容器**：它创建非常轻量的 **Firecracker VM**，并与宿主 OS 共享文件系统），但那是实现细节。

>反过来看：如果有人写教程，讲解如何设置 **cgroups** 和**命名空间**，然后把它称作**容器**教程，你会觉得合理吗？还是会觉得这人根本不懂**容器**？

>再设想一下：如果 FreeBSD 才是占主导地位的开源平台，人人都用 Docker 或 Podman 在 FreeBSD 上做**容器**部署。这时你看到一篇文章，讲如何在 Linux 上设置**命名空间**、用 **cgroups** 限制它们，再把一个程序装进去运行。你的反应会是“哦，太好了，Linux 有一套不错的**容器**方案”，还是“搞 Linux 的人根本不知道**容器**是什么”？”

……还有：

>“别人写教程讲如何在 FreeBSD 上用 **Jail** 做事，我完全没问题。它们是自包含的抽象，可以配合容器使用，也可以单独使用，这很有价值。写一篇文章说“FreeBSD 有几个很棒的**容器**方案，但它们都使用这个核心原语做隔离；你愿意的话，也可以不要整套**容器**基础设施，直接用它，方法如下”，这是极好的 FreeBSD 宣传。

>但业界已经把“**容器**”理解成某种东西。这时你写一篇文章，标题带“**容器**”，内容却跟这些东西毫不相干，那就是极好的反 FreeBSD 宣传。”

网上大概还有类似的意见。如果我漏掉了什么重要观点，你知道怎么提醒我。

## 容器与 OCI 容器 {#容器与-oci-容器}

这似乎就是这一切误解的根源。

依我看，**FreeBSD Jail** 是一种**容器**技术，但它们本身并不是 **OCI 容器**……而如今很多人觉得**容器**就等同于 **OCI 容器**。

依我看，这正是问题的根源，也是一切误解的来源。