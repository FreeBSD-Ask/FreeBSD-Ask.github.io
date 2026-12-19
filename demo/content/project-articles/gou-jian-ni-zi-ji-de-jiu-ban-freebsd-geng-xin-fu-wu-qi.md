+++
title = "构建你自己的旧版 FreeBSD 更新服务器"
template = "page.html"
weight = 43
date = 2026-12-15T23:17:30+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/gou-jian-ni-zi-ji-de-jiu-ban-freebsd-geng-xin-fu-wu-qi.md"
nav_key = "project-articles/gou-jian-ni-zi-ji-de-jiu-ban-freebsd-geng-xin-fu-wu-qi"
edit_path = "gou-jian-ni-zi-ji-de-jiu-ban-freebsd-geng-xin-fu-wu-qi.md"
updated = "2026-12-15T23:17:30+08:00"
prev = { title = "x86 汇编语言", path = "@/project-articles/x86-hui-bian-yu-yan.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "构建你自己的旧版 FreeBSD 更新服务器\n构建你自己的旧版 FreeBSD 更新服务器 { 构建你自己的旧版 freebsd 更新服务器} 原文：Build Your Own Legacy FreeBSD Update Server 警告 本文的操作针对 FreeBSD 的历史版本。若要构建分发基本系统包的更新服务器，请参阅构建你自己的 FreeBSD 更新服务器。 摘要 { 摘要} 本文介绍如何构建一台内部使用的 FreeBSD 更新服务器。freebsd update server 由 FreeBSD 荣休安全官 Colin Percival 编写。若你认为用官方更新服务器更新系统已经足够方便，自建更新服务器还能扩展其能力：既可以为人工调整过的 FreeBSD 发行版提供支持，也可以提供本地镜像，让多台机器更快完成更新。 1. 致谢 { 1 致谢} 本文随后刊载于 BSD Magazine。 2. 引言 { 2 引言} 有经验的用户或管理员往往负责多台机器或多个环境，他们清楚维护这类基础设施的困难与挑战。运行一台 FreeBSD 更新服务器，可以先向选定的测试机器部署安全补丁与软件补丁，再推广到生产环境；也意味着多台系统可以从本地网络更新，而不必走可能较慢的互联网连接。本文概述构建内部 FreeBSD 更新服务器的各个步骤。 3. 前置条件 { 3 前置条件} 构建内部 FreeBSD 更新服务器需要满足若干条件。 一\n构建你自己的旧版 FreeBSD 更新服务器 {#构建你自己的旧版-freebsd-更新服务器}\n摘要 {#摘要}\n1. 致谢 {#_1-致谢}\n2. 引言 {#_2-引言}\n3. 前置条件 {#_3-前置条件}\n4. 配置：安装与设置 {#_4-配置-安装与设置}\nFreeBSD Update 构建的主配置文件。各发行版专用的\n配置数据位于脚本树中更靠下的位置。\n发行版的获取位置\n宿主平台\n在 Jail 内使用的主机名\nSSH 密钥位置\n文件上传所用的 SSH 账户\n文件上传到的目录\n5. 构建更新代码 {#_5-构建更新代码}\nsh scripts/make.sh\ncd /usr/local/freebsd-update-server\nsh scripts/init.sh amd64 7.2-RELEASE\nsh scripts/init.sh amd64 7.2-RELEASE\ncd /usr/local/freebsd-update-server\nsh scripts/mountkey.sh\nsh -e scripts/approve.sh amd64 7.2-RELEASE\ncd /usr/local/freebsd-update-server\nsh scripts/upload.sh amd64 7.2-RELEASE\n6. 构建补丁 {#_6-构建补丁}\ncd /usr/local/freebsd-update-server\nsh scripts/diff.sh amd64 7.1-RELEASE 7\nsh -e scripts/diff.sh amd64 7.1-RELEASE 7\nsh -e scripts/approve.sh amd64 7.1-RELEASE\ncd /usr/local/freebsd-update-server\nsh scripts/upload.sh amd64 7.1-RELEASE\n7. 提示 {#_7-提示}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 构建你自己的旧版 FreeBSD 更新服务器 {#构建你自己的旧版-freebsd-更新服务器}

- 原文：[Build Your Own Legacy FreeBSD Update Server](https://docs.freebsd.org/en/articles/distset-update-server/)

> **警告**
>
>本文的操作针对 FreeBSD 的历史版本。若要构建分发基本系统包的更新服务器，请参阅[构建你自己的 FreeBSD 更新服务器](https://docs.freebsd.org/en/articles/freebsd-update-server/)。

## 摘要 {#摘要}

本文介绍如何构建一台内部使用的 FreeBSD 更新服务器。[freebsd-update-server](https://github.com/freebsd/freebsd-update-build/) 由 FreeBSD 荣休安全官 Colin Percival 编写。若你认为用官方更新服务器更新系统已经足够方便，自建更新服务器还能扩展其能力：既可以为人工调整过的 FreeBSD 发行版提供支持，也可以提供本地镜像，让多台机器更快完成更新。

## 1. 致谢 {#_1-致谢}

本文随后刊载于 [BSD Magazine](https://people.freebsd.org/~jgh/files/fus/BSD_03_2010_EN.pdf)。

## 2. 引言 {#_2-引言}

有经验的用户或管理员往往负责多台机器或多个环境，他们清楚维护这类基础设施的困难与挑战。运行一台 FreeBSD 更新服务器，可以先向选定的测试机器部署安全补丁与软件补丁，再推广到生产环境；也意味着多台系统可以从本地网络更新，而不必走可能较慢的互联网连接。本文概述构建内部 FreeBSD 更新服务器的各个步骤。

## 3. 前置条件 {#_3-前置条件}

构建内部 FreeBSD 更新服务器需要满足若干条件。

- 一台正在运行的 FreeBSD 系统。
  > **注意**
  >
  >至少要在不低于目标分发发行版版本的 FreeBSD 上构建更新。
- 一个至少有 4 GB 可用空间的用户账户。这足以创建 7.1 与 7.2 的更新，但具体空间需求可能随版本而变化。
- 远程机器上的一个 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 账户，用于上传分发的更新。
- 一个 Web 服务器，例如 [Apache](https://docs.freebsd.org/en/books/handbook/network-servers/#network-apache)，空间要超过构建所需空间的一半。例如 7.1 与 7.2 的测试构建共占用 4 GB，分发这些更新所需的 Web 服务器空间为 2.6 GB。
- 具备 POSIX® shell 脚本基础，即 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html)。

## 4. 配置：安装与设置 {#_4-配置-安装与设置}

安装 [devel/git](https://cgit.freebsd.org/ports/tree/devel/git/) 与 [security/ca_root_nss](https://cgit.freebsd.org/ports/tree/security/ca_root_nss/) 两个包，然后执行下面的命令下载 [freebsd-update-server](https://github.com/freebsd/freebsd-update-build/) 软件：

```sh,label=sh
% git clone https://github.com/freebsd/freebsd-update-build.git freebsd-update-server
```

按需修改 **scripts/build.conf**。所有构建操作都会读取该文件。

下面是默认的 **build.conf**，应针对你的环境作修改。

```ini,label=ini
# FreeBSD Update 构建的主配置文件。各发行版专用的
# 配置数据位于脚本树中更靠下的位置。

# 发行版的获取位置
export FTP=ftp://ftp2.freebsd.org/pub/FreeBSD/releases

# 宿主平台
export HOSTPLATFORM=`uname -m`

# 在 Jail 内使用的主机名
export BUILDHOSTNAME=${HOSTPLATFORM}-builder.daemonology.net

# SSH 密钥位置
export SSHKEY=/root/.ssh/id_dsa

# 文件上传所用的 SSH 账户
MASTERACCT=builder@wadham.daemonology.net

# 文件上传到的目录
MASTERDIR=update-master.freebsd.org
```

各项参数的含义如下：

- `FTP`：ISO 镜像的下载位置（由 **scripts/build.subr** 中的 `fetchiso()` 子例程使用）。该位置不限于 FTP URI，标准 [fetch(1)](https://man.freebsd.org/cgi/man.cgi?query=fetch&sektion=1&format=html) 工具支持的任何 URI 方案都可用。若要定制 `fetchiso()` 代码，可把默认的 **build.subr** 脚本复制到发行版与架构对应的位置 **scripts/RELEASE/ARCHITECTURE/build.subr**，再施加本地改动。
- `BUILDHOSTNAME`：构建主机的名称。在已更新的系统上执行 `uname -v` 时会显示这一信息。
- `SSHKEY`：向更新服务器上传文件所用的 SSH 密钥。可以用 `ssh-keygen -t dsa` 生成密钥对。该参数可选；未定义 `SSHKEY` 时会回退为标准的密码身份验证。[ssh-keygen(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-keygen&sektion=1&format=html) 手册页对 SSH 以及生成、使用密钥的步骤有更详细的说明。
- `MASTERACCT`：向更新服务器上传文件所用的账户。
- `MASTERDIR`：更新服务器上接收文件的目录。

freebsd-update-server 源码附带的默认 **build.conf** 适用于构建 i386 发行版。若要为其他架构构建更新服务器，以下步骤以 amd64 为例说明需要调整的配置：

1. 为 amd64 创建构建环境：

```sh,label=sh
   % mkdir -p /usr/local/freebsd-update-server/scripts/7.2-RELEASE/amd64
```

2. 在新建的构建目录中放置 **build.conf**。FreeBSD 7.2-RELEASE 在 amd64 上的构建配置选项大致如下：

```ini,label=ini
   # RELEASE disc1.iso 镜像的 SHA256 哈希。
   export RELH=1ea1f6f652d7c5f5eab7ef9f8edbed50cb664b08ed761850f95f48e86cc71ef5
   # world、source 与内核的组成
   export WORLDPARTS="base catpages dict doc games info manpages proflibs lib32"
   export SOURCEPARTS="base bin contrib crypto etc games gnu include krb5  \
                   lib libexec release rescue sbin secure share sys tools  \
                   ubin usbin cddl"
   export KERNELPARTS="generic"

   # 停止支持日期
   export EOL=1275289200
```

   其中 `RELH` 是目标发行版的 [sha256(1)](https://man.freebsd.org/cgi/man.cgi?query=sha256&sektion=1&format=html) 哈希键，随对应的[发行公告](https://www.FreeBSD.org/releases/)公布。`EOL` 的“停止支持”数值可参考 [FreeBSD 安全网站](https://www.FreeBSD.org/security/security/)上公布的“Estimated EOL”，用 [date(1)](https://man.freebsd.org/cgi/man.cgi?query=date&sektion=1&format=html) 工具从该日期换算得到，例如：

```sh,label=sh
   % date -j -f '%Y%m%d-%H%M%S' '20090401-000000' '+%s'
```

## 5. 构建更新代码 {#_5-构建更新代码}

第一步是运行 **scripts/make.sh**。它会构建若干二进制文件、创建目录，并生成一对称号用于批准构建的 RSA 签名密钥。这一步需要为签名密钥的最终生成提供口令。

```sh,label=sh
# sh scripts/make.sh
cc -O2 -fno-strict-aliasing -pipe   findstamps.c  -o findstamps
findstamps.c: In function 'usage':
findstamps.c:45: warning: incompatible implicit declaration of built-in function 'exit'
cc -O2 -fno-strict-aliasing -pipe   unstamp.c  -o unstamp
install findstamps ../bin
install unstamp ../bin
rm -f findstamps unstamp
Generating RSA private key, 4096 bit long modulus
................................................................................++
...................++
e is 65537 (0x10001)

Public key fingerprint:
27ef53e48dc869eea6c3136091cc6ab8589f967559824779e855d58a2294de9e

Encrypting signing key for root
enter aes-256-cbc encryption password:
Verifying - enter aes-256-cbc encryption password:
```

> **注意**
>
>请记下生成的密钥指纹。进行二进制更新时，**/etc/freebsd-update.conf** 中需要填写该值。

至此可以开始准备构建了。

```sh,label=sh
# cd /usr/local/freebsd-update-server
# sh scripts/init.sh amd64 7.2-RELEASE
```

下面是一次**初始**构建运行的示例输出。

```sh,label=sh
# sh scripts/init.sh amd64 7.2-RELEASE
Mon Aug 24 16:04:36 PDT 2009 Starting fetch for FreeBSD/amd64 7.2-RELEASE
/usr/local/freebsd-update-server/work/7.2-RELE100 of  588 MB  359 kBps 00m00s
Mon Aug 24 16:32:38 PDT 2009 Verifying disc1 hash for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 16:32:44 PDT 2009 Extracting components for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 16:34:05 PDT 2009 Constructing world+src image for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 16:35:57 PDT 2009 Extracting world+src for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 23:36:24 UTC 2009 Building world for FreeBSD/amd64 7.2-RELEASE
Tue Aug 25 00:31:29 UTC 2009 Distributing world for FreeBSD/amd64 7.2-RELEASE
Tue Aug 25 00:32:36 UTC 2009 Building and distributing kernels for FreeBSD/amd64 7.2-RELEASE
Tue Aug 25 00:44:44 UTC 2009 Constructing world components for FreeBSD/amd64 7.2-RELEASE
Tue Aug 25 00:44:56 UTC 2009 Distributing source for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 17:46:18 PDT 2009 Moving components into staging area for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 17:46:33 PDT 2009 Identifying extra documentation for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 17:47:13 PDT 2009 Extracting extra docs for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 17:47:18 PDT 2009 Indexing release for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 17:50:44 PDT 2009 Indexing world0 for FreeBSD/amd64 7.2-RELEASE

Files built but not released:
Files released but not built:
Files which differ by more than contents:
Files which differ between release and build:
kernel|generic|/GENERIC/hptrr.ko
kernel|generic|/GENERIC/kernel
src|sys|/sys/conf/newvers.sh
world|base|/boot/loader
world|base|/boot/pxeboot
world|base|/etc/mail/freebsd.cf
world|base|/etc/mail/freebsd.submit.cf
world|base|/etc/mail/sendmail.cf
world|base|/etc/mail/submit.cf
world|base|/lib/libcrypto.so.5
world|base|/usr/bin/ntpq
world|base|/usr/lib/libalias.a
world|base|/usr/lib/libalias_cuseeme.a
world|base|/usr/lib/libalias_dummy.a
world|base|/usr/lib/libalias_ftp.a
...
```

随后会带着 world 补丁再构建一次 world。更详细的说明见 **scripts/build.subr**。

> **警告**
>
>在这第二轮构建中，网络时间协议守护进程 [ntpd(8)](https://man.freebsd.org/cgi/man.cgi?query=ntpd&sektion=8&format=html) 会被关闭。据 FreeBSD 荣休安全官 Colin Percival 的说法，“[freebsd-update-server](https://github.com/freebsd/freebsd-update-build/) 的构建代码需要识别存放在文件中的时间戳，以便在比较两次构建、判断哪些文件需要更新时忽略这些时间戳。查找时间戳的办法是相隔 400 天做两次构建，再比较结果。”

```sh,label=sh
Mon Aug 24 17:54:07 PDT 2009 Extracting world+src for FreeBSD/amd64 7.2-RELEASE
Wed Sep 29 00:54:34 UTC 2010 Building world for FreeBSD/amd64 7.2-RELEASE
Wed Sep 29 01:49:42 UTC 2010 Distributing world for FreeBSD/amd64 7.2-RELEASE
Wed Sep 29 01:50:50 UTC 2010 Building and distributing kernels for FreeBSD/amd64 7.2-RELEASE
Wed Sep 29 02:02:56 UTC 2010 Constructing world components for FreeBSD/amd64 7.2-RELEASE
Wed Sep 29 02:03:08 UTC 2010 Distributing source for FreeBSD/amd64 7.2-RELEASE
Tue Sep 28 19:04:31 PDT 2010 Moving components into staging area for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 19:04:46 PDT 2009 Extracting extra docs for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 19:04:51 PDT 2009 Indexing world1 for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 19:08:04 PDT 2009 Locating build stamps for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 19:10:19 PDT 2009 Cleaning staging area for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 19:10:19 PDT 2009 Preparing to copy files into staging area for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 19:10:20 PDT 2009 Copying data files into staging area for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 12:16:57 PDT 2009 Copying metadata files into staging area for FreeBSD/amd64 7.2-RELEASE
Mon Aug 24 12:16:59 PDT 2009 Constructing metadata index and tag for FreeBSD/amd64 7.2-RELEASE

Files found which include build stamps:
kernel|generic|/GENERIC/hptrr.ko
kernel|generic|/GENERIC/kernel
world|base|/boot/loader
world|base|/boot/pxeboot
world|base|/etc/mail/freebsd.cf
world|base|/etc/mail/freebsd.submit.cf
world|base|/etc/mail/sendmail.cf
world|base|/etc/mail/submit.cf
world|base|/lib/libcrypto.so.5
world|base|/usr/bin/ntpq
world|base|/usr/include/osreldate.h
world|base|/usr/lib/libalias.a
world|base|/usr/lib/libalias_cuseeme.a
world|base|/usr/lib/libalias_dummy.a
world|base|/usr/lib/libalias_ftp.a
...
```

最后构建完成。

```sh,label=sh
Values of build stamps, excluding library archive headers:
v1.2 (Aug 25 2009 00:40:36)
v1.2 (Aug 25 2009 00:38:22)
@()FreeBSD 7.2-RELEASE 0: Tue Aug 25 00:38:29 UTC 2009
FreeBSD 7.2-RELEASE 0: Tue Aug 25 00:38:29 UTC 2009
    root@server.myhost.com:/usr/obj/usr/src/sys/GENERIC
7.2-RELEASE
Mon Aug 24 23:55:25 UTC 2009
Mon Aug 24 23:55:25 UTC 2009
 built by root@server.myhost.com on Tue Aug 25 00:16:15 UTC 2009
 built by root@server.myhost.com on Tue Aug 25 00:16:15 UTC 2009
 built by root@server.myhost.com on Tue Aug 25 00:16:15 UTC 2009
 built by root@server.myhost.com on Tue Aug 25 00:16:15 UTC 2009
Mon Aug 24 23:46:47 UTC 2009
ntpq 4.2.4p5-a Mon Aug 24 23:55:53 UTC 2009 (1)
 * Copyright (c) 1992-2009 The FreeBSD Project.
Mon Aug 24 23:46:47 UTC 2009
Mon Aug 24 23:55:40 UTC 2009
Aug 25 2009
ntpd 4.2.4p5-a Mon Aug 24 23:55:52 UTC 2009 (1)
ntpdate 4.2.4p5-a Mon Aug 24 23:55:53 UTC 2009 (1)
ntpdc 4.2.4p5-a Mon Aug 24 23:55:53 UTC 2009 (1)
Tue Aug 25 00:21:21 UTC 2009
Tue Aug 25 00:21:21 UTC 2009
Tue Aug 25 00:21:21 UTC 2009
Mon Aug 24 23:46:47 UTC 2009

FreeBSD/amd64 7.2-RELEASE initialization build complete.  Please
review the list of build stamps printed above to confirm that
they look sensible, then run
 sh -e approve.sh amd64 7.2-RELEASE
to sign the release.
```

若一切正常，即可批准这次构建。判断依据的更多信息见随源码分发的 **USAGE** 文件。按提示执行 **scripts/approve.sh**，它会签名该发行版，并把各组件的暂存区整理到适合上传的状态。

```sh,label=sh
# cd /usr/local/freebsd-update-server
# sh scripts/mountkey.sh
```

```sh,label=sh
# sh -e scripts/approve.sh amd64 7.2-RELEASE
Wed Aug 26 12:50:06 PDT 2009 Signing build for FreeBSD/amd64 7.2-RELEASE
Wed Aug 26 12:50:06 PDT 2009 Copying files to patch source directories for FreeBSD/amd64 7.2-RELEASE
Wed Aug 26 12:50:06 PDT 2009 Copying files to upload staging area for FreeBSD/amd64 7.2-RELEASE
Wed Aug 26 12:50:07 PDT 2009 Updating databases for FreeBSD/amd64 7.2-RELEASE
Wed Aug 26 12:50:07 PDT 2009 Cleaning staging area for FreeBSD/amd64 7.2-RELEASE
```

批准流程完成后即可开始上传。

```sh,label=sh
# cd /usr/local/freebsd-update-server
# sh scripts/upload.sh amd64 7.2-RELEASE
```

> **注意**
>
>若需要重新上传更新代码，可进入目标发行版的公共分发目录，修改**已上传**文件的属性：
>
>```sh
># cd /usr/local/freebsd-update-server/pub/7.2-RELEASE/amd64
># touch -t 200801010101.01 uploaded
>```

上传的文件必须位于 Web 服务器的文档根目录下，更新才能被分发。具体配置随所用 Web 服务器而异。若使用 Apache，请参阅 FreeBSD 手册中的 [Apache 服务器配置](https://docs.freebsd.org/en/books/handbook/network-servers/#network-apache)一节。

在客户端 **/etc/freebsd-update.conf** 中修改 `KeyPrint` 与 `ServerName`，并按 FreeBSD 手册中 [FreeBSD 更新](https://docs.freebsd.org/en/books/handbook/cutting-edge/#updating-upgrading-freebsdupdate)一节的说明执行更新。

> **重要**
>
>要让 FreeBSD 更新服务器正常工作，必须同时构建**当前**发行版与**目标**发行版的更新。判断发行版之间文件的差异需要这样做。例如把 FreeBSD 系统从 7.1-RELEASE 升级到 7.2-RELEASE 时，两个版本的更新都要构建并上传到你的分发服务器。

供参考，完整运行 [init.sh](https://docs.freebsd.org/source/articles/freebsd-update-server/init.txt) 的日志一并附上。

## 6. 构建补丁 {#_6-构建补丁}

每当发布[安全公告](https://www.FreeBSD.org/security/advisories/)或[安全通报](https://www.FreeBSD.org/security/notices/)，都可以构建一次补丁更新。

本例以 7.1-RELEASE 为例。

针对其他发行版构建时，需要先做两项准备：

- 为初始构建建立正确的目录结构。
- 完成 7.1-RELEASE 的初始构建。

在 **/usr/local/freebsd-update-server/patches/** 下创建相应发行版的补丁目录。

```sh,label=sh
% mkdir -p /usr/local/freebsd-update-server/patches/7.1-RELEASE/
% cd /usr/local/freebsd-update-server/patches/7.1-RELEASE
```

以 [named(8)](https://man.freebsd.org/cgi/man.cgi?query=named&sektion=8&format=html) 的补丁为例。阅读公告，从 [FreeBSD 安全公告](https://www.FreeBSD.org/security/advisories/)页面取得所需文件。如何解读公告，见 FreeBSD 手册的[安全公告](https://docs.freebsd.org/en/books/handbook/security/#security-advisories)一节。

在这份[安全简报](https://security.freebsd.org/advisories/FreeBSD-SA-09:12.bind.asc)中，该公告编号为 `SA-09:12.bind`。下载文件后，需要将其重命名为合适的补丁级别。建议与 FreeBSD 官方补丁级别保持一致，但名称可以自由选择。本次构建沿用 FreeBSD 现行的做法，把它叫作 `p7`：

```sh,label=sh
% cd /usr/local/freebsd-update-server/patches/7.1-RELEASE/; mv bind.patch 7-SA-09:12.bind
```

> **注意**
>
>运行补丁级别构建时，假定额定补丁均已就位。补丁构建会执行补丁目录中的全部补丁。
>
>任何构建都可以加入自定义补丁，编号用零或其他数字均可。

> **警告**
>
>核实每一份补丁的真实性，由 FreeBSD 更新服务器的管理员自行采取适当措施。

至此可以构建 **diff** 了。软件会先检查对应发行版上是否已运行过 **scripts/init.sh**，然后再执行差异构建。

```sh,label=sh
# cd /usr/local/freebsd-update-server
# sh scripts/diff.sh amd64 7.1-RELEASE 7
```

下面是一次**差异**构建运行的示例输出。

```sh,label=sh
# sh -e scripts/diff.sh amd64 7.1-RELEASE 7
Wed Aug 26 10:09:59 PDT 2009 Extracting world+src for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 17:10:25 UTC 2009 Building world for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 18:05:11 UTC 2009 Distributing world for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 18:06:16 UTC 2009 Building and distributing kernels for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 18:17:50 UTC 2009 Constructing world components for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 18:18:02 UTC 2009 Distributing source for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 11:19:23 PDT 2009 Moving components into staging area for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 11:19:37 PDT 2009 Extracting extra docs for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 11:19:42 PDT 2009 Indexing world0 for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 11:23:02 PDT 2009 Extracting world+src for FreeBSD/amd64 7.1-RELEASE-p7
Thu Sep 30 18:23:29 UTC 2010 Building world for FreeBSD/amd64 7.1-RELEASE-p7
Thu Sep 30 19:18:15 UTC 2010 Distributing world for FreeBSD/amd64 7.1-RELEASE-p7
Thu Sep 30 19:19:18 UTC 2010 Building and distributing kernels for FreeBSD/amd64 7.1-RELEASE-p7
Thu Sep 30 19:30:52 UTC 2010 Constructing world components for FreeBSD/amd64 7.1-RELEASE-p7
Thu Sep 30 19:31:03 UTC 2010 Distributing source for FreeBSD/amd64 7.1-RELEASE-p7
Thu Sep 30 12:32:25 PDT 2010 Moving components into staging area for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:32:39 PDT 2009 Extracting extra docs for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:32:43 PDT 2009 Indexing world1 for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:35:54 PDT 2009 Locating build stamps for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:36:58 PDT 2009 Reverting changes due to build stamps for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:37:14 PDT 2009 Cleaning staging area for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:37:14 PDT 2009 Preparing to copy files into staging area for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:37:15 PDT 2009 Copying data files into staging area for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:43:23 PDT 2009 Copying metadata files into staging area for FreeBSD/amd64 7.1-RELEASE-p7
Wed Aug 26 12:43:25 PDT 2009 Constructing metadata index and tag for FreeBSD/amd64 7.1-RELEASE-p7
...
Files found which include build stamps:
kernel|generic|/GENERIC/hptrr.ko
kernel|generic|/GENERIC/kernel
world|base|/boot/loader
world|base|/boot/pxeboot
world|base|/etc/mail/freebsd.cf
world|base|/etc/mail/freebsd.submit.cf
world|base|/etc/mail/sendmail.cf
world|base|/etc/mail/submit.cf
world|base|/lib/libcrypto.so.5
world|base|/usr/bin/ntpq
world|base|/usr/include/osreldate.h
world|base|/usr/lib/libalias.a
world|base|/usr/lib/libalias_cuseeme.a
world|base|/usr/lib/libalias_dummy.a
world|base|/usr/lib/libalias_ftp.a
...
Values of build stamps, excluding library archive headers:
v1.2 (Aug 26 2009 18:13:46)
v1.2 (Aug 26 2009 18:11:44)
@()FreeBSD 7.1-RELEASE-p7 0: Wed Aug 26 18:11:50 UTC 2009
FreeBSD 7.1-RELEASE-p7 0: Wed Aug 26 18:11:50 UTC 2009
    root@server.myhost.com:/usr/obj/usr/src/sys/GENERIC
7.1-RELEASE-p7
Wed Aug 26 17:29:15 UTC 2009
Wed Aug 26 17:29:15 UTC 2009
 built by root@server.myhost.com on Wed Aug 26 17:49:58 UTC 2009
 built by root@server.myhost.com on Wed Aug 26 17:49:58 UTC 2009
 built by root@server.myhost.com on Wed Aug 26 17:49:58 UTC 2009
 built by root@server.myhost.com on Wed Aug 26 17:49:58 UTC 2009
Wed Aug 26 17:20:39 UTC 2009
ntpq 4.2.4p5-a Wed Aug 26 17:29:42 UTC 2009 (1)
 * Copyright (c) 1992-2009 The FreeBSD Project.
Wed Aug 26 17:20:39 UTC 2009
Wed Aug 26 17:29:30 UTC 2009
Aug 26 2009
ntpd 4.2.4p5-a Wed Aug 26 17:29:41 UTC 2009 (1)
ntpdate 4.2.4p5-a Wed Aug 26 17:29:42 UTC 2009 (1)
ntpdc 4.2.4p5-a Wed Aug 26 17:29:42 UTC 2009 (1)
Wed Aug 26 17:55:02 UTC 2009
Wed Aug 26 17:55:02 UTC 2009
Wed Aug 26 17:55:02 UTC 2009
Wed Aug 26 17:20:39 UTC 2009
...
```

随后会列出更新内容并请求批准。

```sh,label=sh
New updates:
kernel|generic|/GENERIC/kernel.symbols|f|0|0|0555|0|7c8dc176763f96ced0a57fc04e7c1b8d793f27e006dd13e0b499e1474ac47e10|
kernel|generic|/GENERIC/kernel|f|0|0|0555|0|33197e8cf15bbbac263d17f39c153c9d489348c2c534f7ca1120a1183dec67b1|
kernel|generic|/|d|0|0|0755|0||
src|base|/|d|0|0|0755|0||
src|bin|/|d|0|0|0755|0||
src|cddl|/|d|0|0|0755|0||
src|contrib|/contrib/bind9/bin/named/update.c|f|0|10000|0644|0|4d434abf0983df9bc47435670d307fa882ef4b348ed8ca90928d250f42ea0757|
src|contrib|/contrib/bind9/lib/dns/openssldsa_link.c|f|0|10000|0644|0|c6805c39f3da2a06dd3f163f26c314a4692d4cd9a2d929c0acc88d736324f550|
src|contrib|/contrib/bind9/lib/dns/opensslrsa_link.c|f|0|10000|0644|0|fa0f7417ee9da42cc8d0fd96ad24e7a34125e05b5ae075bd6e3238f1c022a712|
...
FreeBSD/amd64 7.1-RELEASE update build complete.  Please review
the list of build stamps printed above and the list of updated
files to confirm that they look sensible, then run
 sh -e approve.sh amd64 7.1-RELEASE
to sign the build.
```

批准构建的流程与前面相同：

```sh,label=sh
# sh -e scripts/approve.sh amd64 7.1-RELEASE
Wed Aug 26 12:50:06 PDT 2009 Signing build for FreeBSD/amd64 7.1-RELEASE
Wed Aug 26 12:50:06 PDT 2009 Copying files to patch source directories for FreeBSD/amd64 7.1-RELEASE
Wed Aug 26 12:50:06 PDT 2009 Copying files to upload staging area for FreeBSD/amd64 7.1-RELEASE
Wed Aug 26 12:50:07 PDT 2009 Updating databases for FreeBSD/amd64 7.1-RELEASE
Wed Aug 26 12:50:07 PDT 2009 Cleaning staging area for FreeBSD/amd64 7.1-RELEASE

The FreeBSD/amd64 7.1-RELEASE update build has been signed and is
ready to be uploaded.  Remember to run
 sh -e umountkey.sh
to unmount the decrypted key once you have finished signing all
the new builds.
```

批准之后即可上传软件：

```sh,label=sh
# cd /usr/local/freebsd-update-server
# sh scripts/upload.sh amd64 7.1-RELEASE
```

供参考，完整运行 [diff.sh](https://docs.freebsd.org/source/articles/freebsd-update-server/diff.txt) 的日志一并附上。

## 7. 提示 {#_7-提示}

- 若用原生的 `make release` [流程](https://docs.freebsd.org/en/articles/freebsd-releng/#release-build)构建了自定义发行版，freebsd-update-server 的代码同样可用。例如要构建一个不含 Ports 与文档的发行版，可在 **scripts/build.subr** 中分别清空与文档相关的子例程 `findextradocs ()`、`addextradocs ()` 的功能，并调整 `fetchiso ()` 中的下载位置。最后一步是在 **build.conf** 中针对相应发行版与架构改掉 [sha256(1)](https://man.freebsd.org/cgi/man.cgi?query=sha256&sektion=1&format=html) 哈希，之后便能基于自定义发行版构建。

```sh,label=sh
  # Compare ${WORKDIR}/release and ${WORKDIR}/$1, identify which parts
  # of the world|doc subcomponent are missing from the latter, and
  # build a tarball out of them.
  findextradocs () {
  }
  # Add extra docs to ${WORKDIR}/$1
  addextradocs () {
  }
```

- 在 **scripts/build.subr** 脚本中给 `buildworld` 与 `obj` 目标加上 `-j _NUMBER_` 标志，视硬件情况可能加快处理，但并非必需。不建议在其他目标上使用该标志，这会让构建变得不可靠。

```sh,label=sh
                # 构建 world
  			   log "Building world"
  			   cd /usr/src &&
  			   make -j 2 ${COMPATFLAGS} buildworld 2>&1
  			# 分发 world
  			   log "Distributing world"
  			   cd /usr/src/release &&
  			   make -j 2 obj &&
  			   make ${COMPATFLAGS} release.1 release.2 2>&1
```

- 为更新服务器创建一条合适的 [DNS](https://docs.freebsd.org/en/books/handbook/network-servers/#network-dns) SRV 记录，并把其他服务器放在它后面、赋予不同权重。这样可以得到更新镜像，不过除非你需要冗余服务，这条提示并非必需。

```ini,label=ini
  _http._tcp.update.myserver.com.		IN SRV   0 2 80   host1.myserver.com.
  					IN SRV   0 1 80   host2.myserver.com.
  					IN SRV   0 0 80   host3.myserver.com.
```
