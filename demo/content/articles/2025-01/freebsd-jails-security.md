+++
title = "FreeBSD Jail 的安全性"
template = "page.html"
weight = 6
date = 2026-12-11T17:48:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/freebsd-jails-security.md"
nav_key = "articles/2025-01/freebsd-jails-security"
edit_path = "2025-01/freebsd-jails-security.md"
updated = "2026-12-11T17:48:56+08:00"
prev = { title = "FreeBSD 16.0 开发计划", path = "@/articles/2026/16.0.md" }
next = { title = "FreeBSD Jail 是容器吗？", path = "@/articles/2025-01/are-freebsd-jails-containers.md" }
+++
# FreeBSD Jail 的安全性 {#freebsd-jail-的安全性}

- 原文：[FreeBSD Jails Security](https://vermaden.wordpress.com/2025/04/11/freebsd-jails-security/)
- 作者：vermaden
- 发布时间：2025/04/11

我认为这个话题在网络上并没有得到充分讨论——而且常常伴随着种种误解。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-title.jpg)

似乎有一种普遍的看法，认为 Linux 上的 Podman 与 FreeBSD Jail 一样安全……下面我们试着深入探讨这个问题。

我将尝试揭示 FreeBSD Jail 与 Linux Podman 容器在安全性上的全部差异。

## 基本概念 {#基本概念}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-hier.png)

### Podman {#podman}

通常，创建新容器时需要从注册中心下载某个镜像——例如 **registry.fedoraproject.org/fedora-minimal:30**——再按需加入所需的文件与软件包。

另一种做法是使用 [scratch](https://docs.docker.com/build/building/base-images/#create-a-minimal-base-image-using-scratch) 作为“空”镜像来创建 Podman 容器，其中只放所需的二进制文件。

### Jail {#jail}

历史上，Jail 被用作内部一套大体完整的 FreeBSD 系统——其版本等于或低于宿主机版本。

其理念很简单——你创建一个目录（或 ZFS 数据集）作为根目录，并在其中解压 FreeBSD **基本系统**：

```sh,label=sh
freebsd # mkdir -p /jail/test
freebsd # fetch https://download.freebsd.org/releases/amd64/14.2-RELEASE/base.txz
freebsd # tar -C /jail/test --unlink -xf base.txz
```

然后在 **/etc/jail.conf** 中做少量配置，或写成单独的文件 **/etc/jail.conf.d/test**，就可以启动并使用该 Jail 了。

大多数人并不知道，完全可以像使用 Podman 或 Docker 那样使用 Jail——根本不需要最小系统镜像。甚至可以创建只含一个文件的 Jail——下面我来演示：

```sh,label=sh
freebsd # mkdir -p /jail/minimal/dev
freebsd # cp /rescue/sh /jail/minimal
```

甚至连 **/etc/jail.conf** 或 **/etc/jail.conf.d/minimal** 配置文件都不需要。

我们只需在命令行上带上必要的选项直接启动 Jail——执行下面这条 **jail(8)** 命令后，你就会进入 **minimal** 这个 Jail：

```sh,label=sh
freebsd # jail -n minimal            \
            -c path=/jail/minimal    \
               host.hostname=minimal \
               ip4.addr=10.0.0.111   \
               mount.devfs           \
               command=/sh

minimal # /sh
Cannot read termcap database;
using dumb terminal settings.

minimal # for I in 1 2 3; do echo ${I}; done
1
2
3

minimal # echo /*
/dev /sh
```

在宿主系统的另一个终端上检查，即可确认它正在运行：

```sh,label=sh
freebsd # jls
   JID  IP Address      Hostname                      Path
     1  10.0.0.111      minimal                      /jail/minimal
```

### 基本概念的安全总结 {#基本概念的安全总结}

UNIX 界有句老话：少即是多……同时也更安全。各类安全指南与最佳实践都表达了同样的意思——服务中包含的东西越少，方案就越安全，潜在攻击面也越小。Jail 和 Podman 都不需要任何最小系统或镜像即可起步——只需为你的服务准备必要的文件/可执行程序（当然还要带上依赖库）。

## Root 用户 {#root-用户}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-root.png)

这一点简单快捷。处于 'rootless' 模式的 Podman 不使用宿主机的 **root** 用户——Jail 也是如此，它们同样拥有一个虚拟的 **root**，与宿主系统上的 **root** 用户毫无关系。

## 隔离层 {#隔离层}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-onion.png)

### 单纯的 Podman 与 Jail {#单纯的-podman-与-jail}

所谓的 'rootless' Podman 常被宣传为与 Jail 处于同一隔离级别——但前提是你运行 Podman 时已正确配置并启用了 SELinux/AppArmor。若没有 SELinux/AppArmor，Jail 提供的隔离要远强于 'rootless' Podman。

### 加上额外安全层后的 Podman 与 Jail {#加上额外安全层后的-podman-与-jail}

那么——当你运行 Podman 并正确配置了 SELinux/AppArmor 之后，再在 FreeBSD 上添加 MAC 框架模块，例如：

* **mac_sebsd**
* **mac_jail**
* **mac_bsdextended**
* **mac_portacl**

此时 Jail 的隔离性又更胜一筹。

### 隔离层的安全总结 {#隔离层的安全总结}

FreeBSD Jail 在未搭配任何其他附加方案单独运行时，隔离性就优于 Podman——即便你再加一层隔离，Jail 仍然更安全。

## 内核系统调用表面 {#内核系统调用表面}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-syscall.png)

### Podman {#podman-1}

即便是 'rootless' Podman，也能完全访问 Linux 内核的全部系统调用——除非再用 **seccomp** 命令/方案配合某种默认的任务配置文件，或自定义/生成的配置文件额外加以限制。

### Jail {#jail-1}

Jail 无需任何额外工具，就对 FreeBSD 内核系统调用的使用有所限制——必要时还可以通过 MAC 框架进一步收窄。反过来，在 FreeBSD 上你也可以用 **devfs(8)** 命令/方案增加额外的系统调用。

### 内核系统调用表面的安全总结 {#内核系统调用表面的安全总结}

就内核系统调用的攻击面而言，Jail 比 Podman 更安全：Podman 需要额外的工具（和配置文件）来限制系统调用范围，而 FreeBSD Jail 默认就将系统调用暴露降到最低。

## 专用网络接口 {#专用网络接口}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-network.png)

### Podman {#podman-2}

你无法将任何物理接口专用于 'rootless' Podman 容器。

不过有一些变通办法：

* 使用 **root** 权限的辅助方案，如 **macvlan**——但它在 **root** 上下文/权限下运行。
* 牺牲安全性，改用 'rootful' Podman，此时 Podman 容器里的 **root** 与宿主机的 **root** 用户完全相同。

### Jail {#jail-2}

FreeBSD Jail 方案可以拥有：

* 零个网络接口。
* 虚拟 **tap(4)** 网络接口。
* 虚拟 **tun(4)** 网络接口。
* 虚拟 **epair(4)** 网络接口。
* 虚拟 **ng_ether(4)** Netgraph 网络接口。
* 来自宿主机的任意专用物理网络接口。
* 来自宿主机的 SR-IOV 专用物理网络接口的任意部分/切片。

这意味着你可以创建一个甚至无法从宿主系统访问、只能从网络访问的 Jail。

### 专用网络接口的安全总结 {#专用网络接口的安全总结}

Podman 在这一项上失分严重。无法使用任何宿主机物理网络接口，极大地限制了安全上的可能性。

## 容器内专用防火墙 {#容器内专用防火墙}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-firewall.png)

### Podman {#podman-3}

你无法在 'rootless' Podman 容器内运行任何防火墙。

### Jail {#jail-3}

你可以在 Jail 内运行一整条专用的（与宿主隔离的）网络栈——并且可以在 VNET Jail 内运行 **pf(4)** 或 **ipfw(4)** 等任何防火墙，且独立于宿主机。

### 容器内专用防火墙的安全总结 {#容器内专用防火墙的安全总结}

每个 Jail 内都运行专用防火墙，无疑会提升其安全级别。

## 实战检验程度 {#实战检验程度}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-battle.jpg)

### Podman {#podman-4}

Docker——Podman 的前身——自 2014 年起与我们相伴，也就是说比 1999 年开发的 Jail 晚了约 15 年。

Podman 最安全的变体——'rootless' 模式——首次出现在 2019 年末（1.6 版本发布），投入使用仅略多于 5 年。

### Jail {#jail-4}

Jail 自 1999/2000 年推出以来就投入生产环境——已稳健运行 25 年，久经实战检验。

这意味着在所有方案中，Jail 是经过最多实战检验的。

**小结**：FreeBSD Jail 开箱即用时通常就比 Podman 容器更安全；若你愿意花时间再叠加额外的安全层，它还会更安全。

## CVE 漏洞 {#cve-漏洞}

![](https://vermaden.wordpress.com/wp-content/uploads/2025/04/containers-security-cve.jpg)

CVE 事件有官方数据库，你大可查一查自己关心的项目被发现过多少安全漏洞。

### Podman {#podman-5}

我们先来统计一下已知与 Linux 相关的 CVE 数量：

```sh,label=sh
% links -dump -width 512 'https://app.opencve.io/cve/?vendor=linux' | grep -i TOTAL
   Total 10064 CVE
```

数量是 **10064** 个。

那么 Podman 有多少：

```sh,label=sh
% links -dump -width 512 'https://app.opencve.io/cve/?search=podman' | grep -i TOTAL
   Total 24 CVE
```

在其进入市场的 5 年间共有 **24** 个，也就是说每年约 **5** 个。

### Jail {#jail-5}

现在轮到 FreeBSD：

```sh,label=sh
% links -dump -width 512 'https://app.opencve.io/cve/?vendor=freebsd' | grep -i TOTAL
   Total 557 CVE

% links -dump -width 512 https://www.freebsd.org/security/advisories/ | grep -c BSD-SA
649
```

看起来 FreeBSD 项目发布的安全公告（**649** 份）比 FreeBSD 的 CVE（**557** 个）还多 🙂

再看看 Jail 的漏洞记录：

```sh,label=sh
% links -dump -width 512 https://freebsd.org/security/advisories/ | grep -i jail 
   2021-04-06 FreeBSD-SA-21:10.jail_mount            
   2021-02-24 FreeBSD-SA-21:05.jail_chdir            
   2021-02-24 FreeBSD-SA-21:04.jail_remove           
   2020-03-19 FreeBSD-SA-20:08.jail                  
   2010-05-27 FreeBSD-SA-10:04.jail                  
   2007-01-11 FreeBSD-SA-07:01.jail                  
   2004-06-07 FreeBSD-SA-04:12.jailroute             
   2004-02-25 FreeBSD-SA-04:03.jail                  

% links -dump -width 512 https://freebsd.org/security/advisories/ | grep -c jail
8
```

在 FreeBSD 项目内部，已知与 Jail 相关的安全问题有 **8** 个。

再与 CVE 数据库对照：

```sh,label=sh
% links -dump -width 512 'https://app.opencve.io/cve/?search=jail&vendor=freebsd' | grep -i TOTAL
   Total 18 CVE
```

在超过 25 年的时间里总共只有 **18** 个 CVE——也就是说每年不到一个，准确说是 **0.7** 个。

### CVE 的安全总结 {#cve-的安全总结}

Linux 系统已知的安全 CVE 有 **10064** 个，而 FreeBSD 只有 **557–649** 个——也就是说 FreeBSD 比 Linux 少了一个数量级以上。

Jail 每年约有 **0.7** 个 CVE 安全问题，而 Podman 每年约有 **5** 个。

赢家一目了然——还是 FreeBSD Jail。

## 最终总结 {#最终总结}

众所周知且有据可查：与 Linux 上的 Podman（即便是 'rootless' 模式）相比，FreeBSD Jail 在安全性与灵活性上都要好得多。

欢迎你加入讨论、发表看法。

## 更新——来自评论的感想 {#更新——来自评论的感想}

### 失望 {#失望}

当我只写 FreeBSD 相关的内容——不碰 Linux 世界——大家似乎都很喜欢；可我越是深入 Linux 领域做对比、论优劣，招来的反对就越多。正如那句名言所说：**“你有敌人？很好。那说明你在人生中的某个时刻，曾为某样东西挺身而出。”**——这大概就是我发布最近三篇文章后的最佳总结。顺带列出它们：

* [Minecraft Server in FreeBSD Jail Container](https://vermaden.wordpress.com/2025/04/05/minecraft-server-freebsd-jails-container/)
* [Are FreeBSD Jails a Containers?](https://vermaden.wordpress.com/2025/04/08/are-freebsd-jails-containers/)
* [FreeBSD Jails Security](https://vermaden.wordpress.com/2025/04/11/freebsd-jails-security/)

把它们串成一个整体的，是把 FreeBSD Jail 放到**容器**与**容器安全**的语境下讨论。

有人指责我不公平、不了解情况……但要深入 Podman 容器的内部细节，确实非常困难。

举个例子——当 Podman 容器启动时，会运行 **seccomp** 命令，采用默认策略（准确说是 **--seccomp-policy=POLICY** 参数）来限制/约束内核系统调用……但具体限制哪些？你试过在网上找这个信息吗？我的意思是——没错，我可以从头装好一切，再去翻软件包里的文件……可它究竟记录在哪里？面向哪个 Linux 发行版？毕竟发行版那么多。

这只是一个例子。

再举一个。我说过借助 VNET Jail，你可以为 FreeBSD Jail 获得独立的网络栈，并在其中运行自己的专用防火墙，比如 **pf(4)** 或 **ipfw(4)**。有人在评论里说，用 **CAP_NET_ADMIN** 能力（配合 **--cap-add=NET_ADMIN** 参数）也能达到同样的效果……好，可我去查 Linux 的 **capabilities(7)** 手册页，它写的是：

```sh,label=sh
linux # man 7 capabilities | grep -m 1 firewall
- administration of IP firewall, masquerading, and accounting;
```

很好。但这个防火墙是宿主机的防火墙，还是 Podman 容器内与宿主隔离的防火墙？……即便它就在 Podman 容器内，又能与宿主机不同吗，还是同一个？

……而如果我去问“它究竟在哪里有详细记载”，最常见的回答大概是：**“在源代码里。”**

### 无知 {#无知}

我甚至和一位朋友聊过这件事——我们叫他 *Marian*（当然是化名），因为我不想透露他的身份。他过去同时使用过 FreeBSD 和 OpenBSD（还有 Solaris/AIX/HP-UX 等），在最近的几份工作里担任 SRE，用 AWS（Amazon Web Services，简称亚马逊云）来交付所需方案。他说他很喜欢我最近这组 FreeBSD Jail 文章，而在他那个与云相关的 Linux/容器圈子里，几乎没人会去深究这些差异或实际安全性。

他们只是在某个 AWS 托管 K8S 服务里用容器，确保所需的服务提供“构建块”，仅此而已。没人真的去追究到这种细节。没人在意。

### OCI 容器 {#oci-容器}

灵感来自那种常见的指责——说 FreeBSD Jail 不是容器。在我看来，FreeBSD Jail 就是现有容器方案之一；但如果你想要基于 FreeBSD Jail 且有 OCI 兼容性的容器方案，那就把它与 **pot** 或 **nomad** 搭配使用，这样你就得到了基于 FreeBSD Jail 容器的 OCI 兼容方案。