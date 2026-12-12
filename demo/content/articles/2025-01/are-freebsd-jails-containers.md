+++
title = "FreeBSD Jail 是容器吗？"
template = "page.html"
weight = 7
date = 2026-12-11T17:48:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/are-freebsd-jails-containers.md"
nav_key = "articles/2025-01/are-freebsd-jails-containers"
edit_path = "2025-01/are-freebsd-jails-containers.md"
updated = "2026-12-11T17:48:56+08:00"
prev = { title = "FreeBSD Jail 的安全性", path = "@/articles/2025-01/freebsd-jails-security.md" }
next = { title = "FrankenPad T25 上的 FreeBSD 14.3", path = "@/articles/2025-01/freebsd-14-3-on-frankenpad-t25.md" }
+++
# FreeBSD Jail 是容器吗？ {#freebsd-jail-是容器吗}

- 原文：[Are FreeBSD Jails a Containers?](https://vermaden.wordpress.com/2025/04/08/are-freebsd-jails-containers/)
- 作者：vermaden
- 发布时间：2025/04/08

我想这已不是第一次了——每当我发布某篇文章，而它在同一句话里同时出现 **FreeBSD Jail** 与**容器**时，就会引发激烈争论。

至少有以下几篇：

- [FreeBSD Jail Container 中的 Minecraft 服务器](https://vermaden.wordpress.com/2025/04/05/minecraft-server-freebsd-Jail-container/)
- [安全的容器化浏览器](https://vermaden.wordpress.com/2021/12/15/secure-containerized-browser/)
- [FreeBSD Jail Containers](https://vermaden.wordpress.com/2023/06/28/freebsd-Jail-containers/)
- [FreeBSD Containers 上的 RabbitMQ 集群](https://vermaden.wordpress.com/2019/06/05/rabbitmq-cluster-on-freebsd-containers/)

有些人认同我的看法——认为 **FreeBSD Jail** 就是**容器**——有些人则完全不同意。

今天我要试着为这件事找出最终且唯一的答案。

## 支持的理由 {#支持的理由}

依我看，**容器**这个术语并不专属于 Linux 的 **Podman**/**Docker** 方案。在 Docker 或 Podman 问世之前，**容器**一词早已存在于 BSD/UNIX 世界——可如今，反倒要由这些后来者来决定什么才叫**容器**？

**FreeBSD Jail** 于 2000 年作为一种**容器**技术被引入——有人还把它称作打了鸡血的、增强版的 **chroot(8)**。

不仅在 FreeBSD 圈子里众所周知，**[Allan Jude](http://allanjude.com/)** 最近在 [Changelog Interviews – 574 – Lets Talk FreeBSD](https://changelog.com/podcast/574) 中也说过以下内容：

>“FreeBSD 在 2000 年就开创了容器的实用化实现，而 Linux 上的**容器**和**命名空间**要晚得多才出现。此后也许在其上叠加了许多东西，但这个概念最初来自 BSD。”

……同一期采访中他后来还说：

>“FreeBSD 的**容器**概念叫做 **Jail**。它本质上是一个 **chroot(8)**，其中装着一套不同的操作系统，可以包含其他软件包等等。它对能使用哪些 IP 地址有所限制，你可以把它锁死。此后它又发展出许多特性，比如类似 Linux 的网络**命名空间**，让它几乎就像一台轻量级虚拟机。它有自己独立的网络栈、自己的文件系统等等……我在 FreeBSD ZFS 机器上运行 Plex 就是这么做的：我有一个 **Jail**，然后在里面用 FreeBSD 的包管理器安装 Plex 软件包。”

……再往下：

>“这个概念不断演进，Sun 看到了它，并在此基础上构建了自己的 **Zones** 概念……这也是为什么 ZFS 对把数据集委托给容器有专门支持，因为 Solaris 从 FreeBSD 借鉴了这个想法。最终兜了一圈，ZFS 又回到 FreeBSD 和 Linux，对这些的支持也落地了。”

……再后来：

>“它还有个叫 **VNET** 的概念，你可以拥有完全隔离的一份 FreeBSD 网络栈副本。于是在这些**容器**里，它们能有自己完整的网络栈；这意味着它们能有自己的防火墙。每个**容器**都能有自己完整独立的防火墙和防火墙规则，甚至可以拥有互相冲突的 IP 地址。你有两个 IP 地址相同的**容器**，只要你不把它们连接起来，它们就互相看不见，也不会冲突。”

换句话说——**Allan Jude** 一直把 **FreeBSD Jail** 称为**容器**。

2004 年，Sun 推出了 [**Solaris 容器**](https://en.m.wikipedia.org/wiki/Solaris_Containers)（又称 **Solaris Zones**）——比 **FreeBSD Jail** 晚了四年，而两者做的完全是同一种**操作系统级虚拟化**。

HP 的 **HP-UX** 系统（最后一次官方发布 **11i v3**，B.11.31，在 2007 年，之后还有一些补丁）有 **HP-UX 虚拟分区**，官方也称作 [**vPars 容器**](https://docs.microfocus.com/SA/10.51/Content/V12N/hpux_v12n/ManagingHP-UXVirtualServers.htm)，此外还有 [**HP-UX 容器（SRP）**](https://support.hpe.com/connect/s/product?language=en_US&kmpmoid=4164838) 与 [**HP 9000 容器**](https://serviceitdirect.com/modernizing-legacy-hp-ux-servers-and-application/) 方案。

只有 IBM 在 **AIX** 系统中把它的**操作系统级虚拟化**方案命名为 **WPAR**——Workload Partition（工作负载分区），而不是**容器**——也许是为了规避潜在的法律问题……

看起来连微软在 **Windows** 系统上也用了**容器**这个术语——这我以前并不知道——他们把自己的方案称为 [**Windows 容器**](https://techtarget.com/searchitoperations/tip/Windows-Server-containers-and-Hyper-V-containers-explained)。

不妨拿汽车打个比方……例如 **Ford Mustang** 从 1964 年起被定义为搭载 2.8L–4.7L I6–V8 大排量发动机的 **Pony Car**。到了 1990 年，**本田**开始把搭载 1.4L I4 发动机的 **Civic** 称作 *Pony Car*，并宣称从此以后，60/70 年代那些原本被称为 *Pony Car* 的车型要改叫 *Truck*……我不喜欢这种改写历史的做法。

**[johnklos](https://lobste.rs/~johnklos)** 的评论：

>“那么，**容器**的通俗用法是否压倒了它的正确定义？Linux 的通俗用法是否压倒了它的正确定义？”

**[satanist](https://lobste.rs/~satanist)** 的评论：

>“我认为 **Docker**/**Podman**/…… 并不是**容器**（方案）。它是**容器**管理工具（或者类似的东西）。是的，当有人讲解如何在 Linux 上用 **cgroups** 和**命名空间**构建类似 **Jail** 的东西时，我也会接受标题里出现容器。我也接受其他文章在该文中使用行业定义。”

……**satanist** 后来又写道：

>“我能理解，当你只知道 **OCI 容器**这个概念时，听到有人说 **Jail** 是**容器**会感到意外。但在 FreeBSD 上，早在 Docker（或 OCI）出现之前，你就已经拥有构建类似 Docker 的一切工具。只是直到 Podman 被移植过来，都还没人写过一个类似 Docker 的方案。但用 FreeBSD 完全可以管理大型基础设施，你只要多四处看看，而不是只透过 OCI 的视角看世界。”

说到**容器**，你可以在 **FreeBSD Jail** 中运行单进程，就像用 **Docker**/**Podman** 一样：

- [FreeBSD Jail Containers 中的单进程 Jail](https://vermaden.wordpress.com/2023/06/28/freebsd-Jail-containers/#single-process-Jail)

你也可以用 **Bastillefile**，就像在 *BastilleBSD* 里用 **Dockerfile** 一样：

- [Bastille 默认模板与自定义](https://bastillebsd.org/blog/2021/01/06/bastille-default-templates-and-customization/)

**satanist** 的更多看法：

>“说得更清楚些：比如我用 **Podman** 时，我会取得或创建某个应用镜像（或镜像描述）并交给 **Podman**。**Podman** 随后创建一个**容器**，并在其中启动应用。在 Linux 上，这靠 **cgroups** 和**命名空间**的组合实现。在 FreeBSD 上，只需要 **Jail** 就够了。所以我会把 **Jail** 称为**容器**。

>区别在于，在 Linux 上手动创建你自己的**容器**并不容易。你多半需要 **Docker**、**Podman** 之类的**容器**部署方案。而在 FreeBSD 上，你可以非常轻松地摆弄手工打造的**容器**。

>这就是我讨厌 Docker 以及所有现代**容器**方案的原因。它暗示你必须依赖 Docker 式的**容器**部署，才能在大系统里使用软件。这会使得 Docker 成为你的主要操作系统。我知道 DevOps 很喜欢这一套，但我认为 DevOps 是个大错误。”

我个人不接受那些出身或取向以 Linux 为中心的人，能“偷走”**容器**这个在 UNIX 系统中被用作**操作系统级虚拟化**技术别称已数十年的术语。

## 反对的理由 {#反对的理由}

人们叫我别再把这些几乎不具备 **OCI 容器**任何特性的 **FreeBSD Jail** 称作**容器**。

我相信大部分反对意见来自 [**David Chisnall**](https://lobste.rs/~david_chisnall)，例如：

>“**容器**有一种镜像抽象，让你可以通过对 CoW 快照施加增量来构建文件系统。这些是分发与部署模型中的构建块。**容器**把镜像与每次部署的状态分离（状态可以是临时的、作为额外一层构建出来的，也可以是跨多次**容器**调用持续存在并可共享的卷）。

>**Jail** 是实现**容器**模型的 FreeBSD 特性之一。ZFS 是另一个。**RACCT** 和 **pf(4)** 则是其他手段。

>仅仅使用 **Jail** 并不等于构建了一套**容器**部署，那只是 **Jail** 部署。这对某些用例是有用的，但每当你发布这样的东西、声称它是**容器**时，就会让 Linux 用户更不可能转过来，因为他们看到这些会以为 FreeBSD 根本没有**容器**方案，而这是不对的（**containerd**/**Podman**、**xc** 和 **potluck** 都是 FreeBSD 上可行的**容器**系统，尽管我认为只有前三个符合 OCI 标准）。”

……另一条评论里还说：

>“因为，对于管理大规模**容器**部署的人来说，**容器**首先是一种打包、分发、部署与编排的模型。它们依赖某种隔离技术（可选方案很多，包括 Linux 上的 **Kata 容器**——它创建非常轻量的 **Firecracker VM**，与宿主 OS 共享文件系统），但那是实现细节。

>反过来想。如果有人写教程，讲解如何设置 **cgroups** 和**命名空间**，然后把这称作**容器**教程，你会觉得合理吗？还是会觉得这人根本不懂**容器**？

>再设想一下，如果 FreeBSD 才是占主导地位的开源平台，人人都用 Docker 或 Podman 在 FreeBSD 上做**容器**部署。你看到一篇讲如何在 Linux 上设置**命名空间**、用 **cgroups** 限制它们，然后把一个程序装进去运行的文章。你的反应会是‘哦，太好了，Linux 有一套不错的**容器**方案’，还是‘Linux 人根本不知道**容器**是什么’？”

……还有：

>“我完全没问题别人写教程讲如何在 FreeBSD 上用 **Jail** 做事。它们是自包含的抽象，可以配合容器使用，也可以单独使用，这很有价值。写一篇文章说‘FreeBSD 有几个很棒的**容器**方案，但它们都使用这个核心原语做隔离，你甚至可以在没有整套**容器**基础设施的情况下使用它，方法如下’——这是极好的 FreeBSD 宣传。

>但当业界已经理解‘**容器**’指的是某样东西，而你写了一篇标题带‘**容器**’、内容却与这些毫不相干的文章时，那就是极好的反 FreeBSD 宣传。”

网上大概还有类似的声音——如果我漏掉了什么重要观点，你知道怎么提醒我。

## 容器与 OCI 容器 {#容器与-oci-容器}

这似乎就是这一切误解的根源。

依我看，**FreeBSD Jail** 是一种**容器**技术——但单靠它们本身并不是 **OCI 容器**……而如今很多人觉得**容器**就等同于 **OCI 容器**。

依我看，这正是问题的根源，也是一切误解的来源。