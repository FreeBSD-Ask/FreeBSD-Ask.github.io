+++
title = "FreeBSD OCI 容器简介"
template = "page.html"
weight = 30
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/oci-containers-on-freebsd.md"
nav_key = "articles/2025-01/oci-containers-on-freebsd"
edit_path = "2025-01/oci-containers-on-freebsd.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "FreeBSD 在 OCI 运行时规范 v1.3 中获得正式支持", path = "@/articles/2025-01/freebsd-officially-supported-in-oci-runtime-specification-v1-3.md" }
next = { title = "为什么你应该将所有东西从 Linux 迁移到 BSD", path = "@/articles/2023-nian-9-yue-yi-qian/why-you-should-migrate-everything-from-linux-to-bsd.md" }
font_preload = [5, 6, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD OCI 容器简介\nFreeBSD OCI 容器简介 { freebsd oci 容器简介} 原文 An introduction to OCI Containers on FreeBSD 发布日期：2025 年 10 月 31 日 《在 FreeBSD 上运行 Linux 容器！》 我想你在过去十年里大概没有与世隔绝，所以我就不解释什么是 容器 了。不过我会提到什么是开放容器倡议（Open Container Initiative，简称 OCI），因为 FreeBSD 刚刚成为了它的一部分。引用 OCI 官网 上的话： “开放容器倡议（OCI）是一个轻量级的开放治理结构，其明确目的是围绕容器格式和运行时制定开放的行业标准。” 很好。要在这个体系下工作，我们需要一个工具。于是 Podman 登场了： “Podman 是一款功能齐全的容器引擎，也是一个简单的无守护进程工具。Podman 提供与 Docker CLI 类似的命令行，让从其他容器引擎迁移变得容易，并可管理 pod、容器和镜像。” 规则定好了。接下来看看 Podman 口中的“简单”是否名副其实。 安装与设置 { 安装与设置} 我从一个全新、干净的 FreeBSD 15.0 BETA3 安装开始，但也在当前的稳定版 14.3 上测试过，结果完全一致。先安装所需的软件包： Podman 默认把容器存储在 ，所以不妨为它建一个专用的 ZFS 文件\nFreeBSD OCI 容器简介 {#freebsd-oci-容器简介}\n安装与设置 {#安装与设置}\npkg install -y podman-suite\nzfs create -o mountpoint=/var/db/containers zroot/containers\ncp /usr/local/etc/containers/pf.conf.sample /etc/pf.conf\nsysctl net.pf.filter_local=1\nservice pf enable\nservice pf start\nservice linux enable\nservice linux start\n测试一些有用的东西 {#测试一些有用的东西}\n这对我有什么好处？ {#这对我有什么好处}\n快速又简单 {#快速又简单}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD OCI 容器简介 {#freebsd-oci-容器简介}

- 原文 [An introduction to OCI Containers on FreeBSD](https://freebsdfoundation.org/blog/oci-containers-on-freebsd/)
- 发布日期：2025 年 10 月 31 日

《在 FreeBSD 上运行 Linux 容器！》<https://www.youtube.com/watch?v=HV-wUUzRCMo>

我想你在过去十年里大概没有与世隔绝，所以我就不解释什么是 [容器](https://en.wikipedia.org/wiki/Containerization_%28computing%29) 了。不过我会提到什么是开放容器倡议（Open Container Initiative，简称 OCI），因为 FreeBSD 刚刚成为了它的一部分。引用 [OCI 官网](https://opencontainers.org/) 上的话：

> “开放容器倡议（OCI）是一个轻量级的开放治理结构，其明确目的是围绕容器格式和运行时制定开放的行业标准。”

很好。要在这个体系下工作，我们需要一个工具。于是 Podman 登场了：

> “Podman 是一款功能齐全的容器引擎，也是一个简单的无守护进程工具。Podman 提供与 Docker CLI 类似的命令行，让从其他容器引擎迁移变得容易，并可管理 pod、容器和镜像。”

规则定好了。接下来看看 Podman 口中的“简单”是否名副其实。

## 安装与设置 {#安装与设置}

我从一个全新、干净的 FreeBSD 15.0-BETA3 安装开始，但也在当前的稳定版 14.3 上测试过，结果完全一致。先安装所需的软件包：

```sh,label=sh
# pkg install -y podman-suite
```

Podman 默认把容器存储在 `/var/db/containers`，所以不妨为它建一个专用的 ZFS 文件系统：

```sh,label=sh
# zfs create -o mountpoint=/var/db/containers zroot/containers
```

如果想访问容器中运行的任何服务，就需要用到 pf 防火墙。podman 软件包自带一份示例配置，省了我们不少事：

```sh,label=sh
# cp /usr/local/etc/containers/pf.conf.sample /etc/pf.conf
# sysctl net.pf.filter_local=1
```

**别忘了更新接口变量**（就在你复制过来的那份文件里），然后再启用并启动 pf 服务。当然，如果你已经在运行 pf，并且已有配置文件，请不要直接覆盖。只需从示例中挑出相关部分，加进现有配置即可。

```sh,label=sh
# service pf enable
# service pf start
```

如果想用 Linux 容器，还需要启用 Linux 服务：

```sh,label=sh
# service linux enable
# service linux start
```

准备就绪。我们来运行一个 FreeBSD 容器（这里以普通用户身份操作，而 podman 目前需要 root，所以得先提权——我习惯用 doas，小巧又简单）：

```sh,label=sh
$ doas podman run ghcr.io/freebsd/freebsd-runtime:14.3 freebsd-version
14.3-RELEASE
```

非常简单！我们再测试一个 Linux 容器：

```sh,label=sh
$ doas podman run --rm --os=linux docker.io/alpine cat /etc/os-release | head -1
NAME="Alpine Linux"
```

同样非常简单。

你可以在 [GitHub](https://github.com/orgs/freebsd/packages) 和 [Docker Hub](https://hub.docker.com/u/freebsd) 上找到 FreeBSD OCI 镜像。不过可以想见，很多人会想用 Linux 镜像。

## 测试一些有用的东西 {#测试一些有用的东西}

我前段时间听说过 Caddy，当时正和一家 FreeBSD 公司讨论大型多人在线游戏服务（那是另一个有趣的故事，以后再说）。粗略了解后我发现，它可能是一种在容器里安全地提供网站服务的极简方式。于是我用 Hugo 生成的静态网站做了测试——只是把 `public` 文件夹提供出去。

```sh,label=sh
$ doas podman run --os=linux -p 80:80 -v $PWD/website:/usr/share/caddy -v caddy_data:/data docker.io/caddy
```

![](https://freebsdfoundation.org/wp-content/uploads/2025/10/running-caddy-1024x721.png "运行 Caddy")

哇，太简单了！

## 这对我有什么好处？ {#这对我有什么好处}

除了让现有的 FreeBSD 用户用上容器，Podman 即将为 FreeBSD 带来一大批新用户。我们已经看到，访问 [YouTube 频道](https://youtube.com/@freebsdproject) 和 [Subreddit](https://reddit.com/r/freebsd) 的新用户大幅增加，他们想在 FreeBSD 众所周知的简洁与可靠之上搭建自己的数字世界。ZFS 万岁 💪

于是，我心血来潮，想试一个有点冷门的挑战。很多年前，我在 Docker Hub 上发布过一个容器：基于 CentOS 的 Python Pandas。我能在我崭新的 OCI FreeBSD 服务器上运行它吗？

```sh,label=sh
doas podman run -it --os=linux docker.io/phips/pandas:v3 /bin/bash
```

![](https://freebsdfoundation.org/wp-content/uploads/2025/10/running-old-pandas-1024x721.png "运行旧版 Pandas")

可以！太棒了！看来把旧工作负载迁移到新平台是有办法的。

### 快速又简单 {#快速又简单}

就是这样。在 FreeBSD 上把容器跑起来既简单又快捷。运行老旧的容器也同样轻松——这为把底层平台迁移到一个精心设计、坚如磐石的操作系统提供了一条路径。

FreeBSD 手册很快会更新，加入 OCI 容器的正式文档；在此之前，你可以先翻阅核心团队成员 Dave Cottlehuber 的[工作文档](https://docs.skunkwerks.at/s/fUiAmi4pE)。

我们会定期发布新的技术文章和视频，所以请订阅 [YouTube 频道](https://youtube.com/@freebsdproject)，并在你常用的 RSS 阅读器中关注[这个订阅源](https://freebsdfoundation.org/our-work/latest-updates/)。如果你想通过电子邮件接收更新，也可以订阅[我们的通讯](https://mailchi.mp/freebsdfoundation.org/newsletter-sign-up)。
