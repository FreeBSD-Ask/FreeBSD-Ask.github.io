+++
title = "构建 FreeBSD 基本系统软件包仓库"
template = "page.html"
weight = 7
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/gou-jian-ni-zi-ji-de-freebsd-geng-xin-fu-wu-qi.md"
nav_key = "project-articles/gou-jian-ni-zi-ji-de-freebsd-geng-xin-fu-wu-qi"
edit_path = "gou-jian-ni-zi-ji-de-freebsd-geng-xin-fu-wu-qi.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "提交者指南", path = "@/project-articles/ti-jiao-zhe-zhi-nan.md" }
next = { title = "使用 FreeBSD 开发产品", path = "@/project-articles/shi-yong-freebsd-kai-fa-chan-pin.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "构建 FreeBSD 基本系统软件包仓库\n构建 FreeBSD 基本系统软件包仓库 { 构建 freebsd 基本系统软件包仓库} 原文：Building a FreeBSD Base System Package Repository 摘要 { 摘要} 构建并签署一份 FreeBSD 基本系统软件包的私有仓库，系统管理员就能从本地可信源更新多台机器。本文面向管理多台 FreeBSD 主机的管理员，逐步说明构建仓库、为其签名并让各机器指向它的过程；有了本地仓库，安全补丁可以先在几台测试机器上验证，也便于分发自定义内核配置或本地修复，并让每台机器经局域网而非互联网更新。 1. 引言 { 1 引言} 长期以来，搭建私有更新服务的办法是使用 freebsd update build，即 freebsd update(8) 的服务端。它确实能用，但操作繁琐。其中的一项麻烦是：为了判断哪些文件含时间戳，它要把 world 构建两次，两次构建相隔 400 天。 自 FreeBSD 15.0 起，基本系统也可以作为由 pkg(8) 管理的软件包提供，详见 freebsd base(7)，通常称为 pkgbase 。这些软件包旨在同时取代 bsdinstall(8) 使用的分发集与 freebsd update(8) 本身。对运行私有更新服务器的人来说，好消息是源码树现在承担了大部分工作：它构建软件包、签署仓库目录（catalogue），\n构建 FreeBSD 基本系统软件包仓库 {#构建-freebsd-基本系统软件包仓库}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 前提条件 {#_2-前提条件}\n3. 创建签名密钥 {#_3-创建签名密钥}\nmkdir -m 0700 /root/pkgbase-keys\ncd /root/pkgbase-keys\npkg key --create -t eddsa repo.key > repo.pub\n4. 构建软件包 {#_4-构建软件包}\ngit clone -b releng/15.2 https://git.FreeBSD.org/src.git /usr/src\ncd /usr/src\nmake -j \"$(sysctl -n hw.ncpu)\" buildworld buildkernel\nmake update-packages PKG_REPO_SIGNING_KEY=eddsa:/root/pkgbase-keys/repo.key\n4.1. 构建补丁版本 {#_4-1-构建补丁版本}\ncd /usr/src\ngit pull\nmake -j \"$(sysctl -n hw.ncpu)\" buildworld buildkernel\nmake update-packages PKG_REPO_SIGNING_KEY=eddsa:/root/pkgbase-keys/repo.key\n4.2. 构建本地改动 {#_4-2-构建本地改动}\nmake update-packages PKG_VERSION=15.2p1.1 PKG_REPO_SIGNING_KEY=eddsa:/root/pkgbase-keys/repo.key\n5. 发布仓库 {#_5-发布仓库}\nrsync -a --delete --delay-updates /usr/obj/usr/src/repo/ www@pkg.example.org:/usr/local/www/pkgbase/\n6. 配置客户端 {#_6-配置客户端}\nmkdir -p /usr/local/etc/pkg/keys\ninstall -m 0444 repo.pub /usr/local/etc/pkg/keys/pkgbase-local.pub\npkg update -f -r FreeBSD-base\npkg upgrade -r FreeBSD-base\n7. 大版本升级 {#_7-大版本升级}\n8. 技巧 {#_8-技巧}\n9. 致谢 {#_9-致谢}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 构建 FreeBSD 基本系统软件包仓库 {#构建-freebsd-基本系统软件包仓库}

- 原文：[Building a FreeBSD Base System Package Repository](https://docs.freebsd.org/en/articles/freebsd-update-server/)

## 摘要 {#摘要}

构建并签署一份 FreeBSD 基本系统软件包的私有仓库，系统管理员就能从本地可信源更新多台机器。本文面向管理多台 FreeBSD 主机的管理员，逐步说明构建仓库、为其签名并让各机器指向它的过程；有了本地仓库，安全补丁可以先在几台测试机器上验证，也便于分发自定义内核配置或本地修复，并让每台机器经局域网而非互联网更新。

## 1. 引言 {#_1-引言}

长期以来，搭建私有更新服务的办法是使用 freebsd-update-build，即 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 的服务端。它确实能用，但操作繁琐。其中的一项麻烦是：为了判断哪些文件含时间戳，它要把 world 构建两次，两次构建相隔 400 天。

自 FreeBSD 15.0 起，基本系统也可以作为由 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 管理的软件包提供，详见 [freebsd-base(7)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-base&sektion=7&format=html)，通常称为 *pkgbase*。这些软件包旨在同时取代 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html) 使用的分发集与 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 本身。对运行私有更新服务器的人来说，好消息是源码树现在承担了大部分工作：它构建软件包、签署仓库目录（catalogue），并在后续构建中保留内容未变的每一个软件包。构建产物是一个普通目录树，任何 Web 服务器都能对外提供。

> **注意**
>
>[freebsd-base(7)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-base&sektion=7&format=html) 在 FreeBSD 15 中属于技术预览。在生产系统上转换之前，应先阅读手册中[用软件包更新 FreeBSD](https://docs.freebsd.org/en/books/handbook/cutting-edge/#pkgbase) 一节。

## 2. 前提条件 {#_2-前提条件}

需要以下条件：

- 一台 FreeBSD 构建主机。它运行的发行版可以比待构建的版本更旧；**/usr/src/UPDATING** 列出了受支持的最旧构建主机。
- **/usr/obj** 下有足够空间，容纳一次完整的 `buildworld` 与 `buildkernel`，以及仓库中保留的每个发行版和补丁级别各一套软件包。
- Port `devel/git`，用于获取源码树。
- 一台 Web 服务器，例如 Port `www/nginx`，其 TLS 证书应为客户端所信任。
- 运行 FreeBSD 15.0 或更新版本的客户端。FreeBSD 14 也可以，但须注意手册中列出的限制。

## 3. 创建签名密钥 {#_3-创建签名密钥}

从密钥开始，因为其余一切都依赖它。只有当仓库目录由客户端所信任的密钥签署时，客户端才会接受该仓库。即使在内网这种“可信”环境中也不要跳过这一步：任何能篡改未签名基本系统仓库的人，都可以替换内核，以及每台从该仓库更新的机器上的每一个二进制文件。

用 [pkg-key(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-key&sektion=8&format=html) 在构建主机上创建 EdDSA 密钥对：

```sh,label=sh
# mkdir -m 0700 /root/pkgbase-keys
# cd /root/pkgbase-keys
# pkg key --create -t eddsa repo.key > repo.pub
```

[pkg-key(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-key&sektion=8&format=html) 会自动把 **repo.key** 的权限模式设为 `0400`。要像对待其他签名密钥一样备份它；一旦丢失，就得给每个客户端分发新的公钥。应通过已经可信的渠道把 **repo.pub** 送到客户端，例如配置管理系统。从它本应保护的仓库服务器上下载公钥，就失去了意义。

> **注意**
>
>EdDSA 要求每台客户端上的 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 支持 `eddsa` 签名类型；[pkg-repo(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-repo&sektion=8&format=html) 列出了特定版本已知的签名类型。如果仍有较旧的客户端，按 [pkg-repo(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-repo&sektion=8&format=html) 所示用 [openssl(1)](https://man.freebsd.org/cgi/man.cgi?query=openssl&sektion=1&format=html) 创建 RSA 密钥，并在本文出现 `eddsa:` 的地方改用 `rsa:` 前缀。

若想让私钥完全不留在构建主机上，可以让 [pkg-repo(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-repo&sektion=8&format=html) 改为调用外部的 `signing_command`，例如通过 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 连接到专用的签名主机。下文使用的 `PKG_REPO_SIGNING_KEY` 变量也接受这种形式。[pkg-repo(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-repo&sektion=8&format=html) 的 EXAMPLES 一节说明了该协议，以及客户端上与之配套的 `FINGERPRINTS` 配置。

## 4. 构建软件包 {#_4-构建软件包}

先获取待构建发行版的源码树。本文示例使用 `releng/15.2` 分支，该分支包含 15.2-RELEASE 及其安全与勘误补丁：

```sh,label=sh
# git clone -b releng/15.2 https://git.FreeBSD.org/src.git /usr/src
```

接着构建 world 与内核，然后创建并签署软件包：

```sh,label=sh
# cd /usr/src
# make -j "$(sysctl -n hw.ncpu)" buildworld buildkernel
# make update-packages PKG_REPO_SIGNING_KEY=eddsa:/root/pkgbase-keys/repo.key
```

完成后，软件包与已签署的仓库目录位于 **/usr/obj/usr/src/repo/FreeBSD:15:amd64/15.2/**。该目录旁边有一个名为 **latest** 的符号链接，始终指向最新的软件包集。首次运行时，`update-packages` 没有可比较的对象，因此会打印 `Bootstrapping repository, not checking for new packages`。这是正常现象。

### 4.1. 构建补丁版本 {#_4-1-构建补丁版本}

当[安全公告](https://www.FreeBSD.org/security/advisories/)或[勘误通知](https://www.FreeBSD.org/security/notices/)发布后，修复会进入 `releng` 分支，**sys/conf/newvers.sh** 中的补丁级别随之加一。只需更新源码树并重新构建：

```sh,label=sh
# cd /usr/src
# git pull
# make -j "$(sysctl -n hw.ncpu)" buildworld buildkernel
# make update-packages PKG_REPO_SIGNING_KEY=eddsa:/root/pkgbase-keys/repo.key
```

这样会生成新的软件包集，例如 **15.2p1/**，并把 **latest** 指向它。

`update-packages` 这个名字正是由此而来。它把每个新软件包与上一套中同名的软件包比较。若内容完全相同，就丢弃新的，换用旧的，连旧的版本号一起保留。于是客户端只下载补丁真正触及的软件包，而不是整个基本系统。

这种比较之所以可行，是因为构建默认可复现。不要在 [src.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=src.conf&sektion=5&format=html) 中设置 `WITHOUT_REPRODUCIBLE_BUILD`，否则每次构建出的每个软件包看起来都不一样。

每一套软件包自身都是完整的，因此当不再有客户端需要旧的软件包集时，就可以将其删除。

### 4.2. 构建本地改动 {#_4-2-构建本地改动}

在本地修改源码树时有一个陷阱。`update-packages` 的软件包版本取自发行版与补丁级别，因此同一补丁级别下的本地修改构建会得到与上一套相同的版本，客户端不会安装它。要发布本地改动，把 `PKG_VERSION` 设为 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 排序在当前版本之后的值。用 `pkg version -t` 可以快速验证：

```sh,label=sh
% pkg version -t 15.2p1 15.2p1.1
<
# make update-packages PKG_VERSION=15.2p1.1 PKG_REPO_SIGNING_KEY=eddsa:/root/pkgbase-keys/repo.key
```

下一个官方补丁级别 `15.2p2` 仍然排在 `15.2p1.1` 之后，因此客户端会自行回到正常的版本序列。

> **警告**
>
>要核查每个所应用补丁的来源。签署仓库只能证明软件包来自构建主机，并不能说明构建它们所用的源码是否值得信任。

## 5. 发布仓库 {#_5-发布仓库}

构建主机与 Web 服务器不必是同一台机器，通常分开更好。把仓库复制到 Web 服务器的文档根目录，并保持 **latest** 链接完整。Port `net/rsync` 很适合做这件事：

```sh,label=sh
# rsync -a --delete --delay-updates /usr/obj/usr/src/repo/ www@pkg.example.org:/usr/local/www/pkgbase/
```

`--delay-updates` 会把新文件保留到传输结束才生效，这样在传输中途更新的客户端不会看到复制了一半的软件包集。

Web 服务器只需提供静态文件。一份最小的 Port `www/nginx` 配置如下：

```ini,label=ini
server {
    listen 443 ssl;
    server_name pkg.example.org;

    ssl_certificate     /usr/local/etc/nginx/pkg.example.org.crt;
    ssl_certificate_key /usr/local/etc/nginx/pkg.example.org.key;

    root /usr/local/www/pkgbase;
}
```

即使仓库目录已经签名，也要使用 HTTPS。签名只告诉客户端仓库目录由谁生成，并不说明它是否最新。若不用 HTTPS，网络上的攻击者可以一直提供一份更旧的、签名完全有效的仓库目录，而其中缺少最新的安全修复。

## 6. 配置客户端 {#_6-配置客户端}

在每台客户端上安装公钥：

```sh,label=sh
# mkdir -p /usr/local/etc/pkg/keys
# install -m 0444 repo.pub /usr/local/etc/pkg/keys/pkgbase-local.pub
```

然后创建 **/usr/local/etc/pkg/repos/FreeBSD-base.conf**：

```ini,label=ini
FreeBSD-base: {
  url: "https://pkg.example.org/${ABI}/latest",
  mirror_type: "none",
  signature_type: "pubkey",
  pubkey: "/usr/local/etc/pkg/keys/pkgbase-local.pub",
  enabled: yes
}
```

这里的诀窍是复用 **/etc/pkg/FreeBSD.conf** 中的 `FreeBSD-base` 仓库名。这些设置会取代官方配置，因此手册中关于 `FreeBSD-base` 的说明对本地仓库同样适用，无需改动。[pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 会自行填入 `${ABI}`，例如 `FreeBSD:15:amd64`。

确认客户端接受该签名：

```sh,label=sh
# pkg update -f -r FreeBSD-base
```

仍在使用分发集的主机必须先转换为基本系统软件包；手册中的 [pkgbase 一节](https://docs.freebsd.org/en/books/handbook/cutting-edge/#pkgbase) 说明了做法。此后，从本地仓库更新只需一条命令：

```sh,label=sh
# pkg upgrade -r FreeBSD-base
```

## 7. 大版本升级 {#_7-大版本升级}

软件包集按 ABI 存放，因此一个仓库可以并列容纳多个大版本。为升级做准备时，要在独立的源码树与 obj 目录中构建目标分支，例如 `releng/16.0`，并发布到同一个文档根目录。它的软件包会落在 **FreeBSD:16:amd64/** 下。

客户端通过覆盖 `ABI` 切换到新的大版本，具体做法见手册[大版本升级](https://docs.freebsd.org/en/books/handbook/cutting-edge/#pkgbase-major-upgrade)一节。由于客户端配置的 URL 中已经使用 `${ABI}`，无需再改动其他内容。

## 8. 技巧 {#_8-技巧}

- 要打包自定义内核，在 `buildkernel` 与 `update-packages` 中都把它们列入 `KERNCONF`。每个内核都会生成一个以配置文件命名的软件包，例如 `FreeBSD-kernel-mykernel`。

```sh,label=sh
  # make -j "$(sysctl -n hw.ncpu)" buildworld buildkernel KERNCONF="GENERIC MYKERNEL"
  # make update-packages KERNCONF="GENERIC MYKERNEL" PKG_REPO_SIGNING_KEY=eddsa:/root/pkgbase-keys/repo.key
```

- Port `devel/ccache` 能让小补丁后的重建快得多。

- 要把负载分散到多台镜像，可按 [pkg.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=pkg.conf&sektion=5&format=html) 的说明发布一条 [DNS](https://docs.freebsd.org/en/books/handbook/network-servers/#network-dns) SRV 记录，并在客户端配置中设置 `mirror_type: "srv"` 与 `pkg+https://` 形式的 URL。

```ini,label=ini
  _https._tcp.pkg.example.org.	IN SRV	0 2 443	host1.example.org.
  				IN SRV	0 1 443	host2.example.org.
```

## 9. 致谢 {#_9-致谢}

本文的早期版本由 Jason Helfman 撰写，介绍如何用 freebsd-update-build 运行私有的 [freebsd-update(8)](https://man.freebsd.org/cgi/man.cgi?query=freebsd-update&sektion=8&format=html) 服务器。该版本还曾刊载于 [BSD Magazine](https://people.freebsd.org/~jgh/files/fus/BSD_03_2010_EN.pdf)。
