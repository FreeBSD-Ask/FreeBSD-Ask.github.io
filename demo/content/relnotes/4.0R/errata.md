+++
title = "FreeBSD 4.0-RELEASE 勘误"
template = "page.html"
weight = 782
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/4.0R/errata.md"
nav_key = "relnotes/4.0R/errata"
edit_path = "4.0R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 4.0-RELEASE 发行公告", path = "@/relnotes/4.0R/announce.md" }
next = { title = "FreeBSD 3.5-RELEASE 发行说明", path = "@/relnotes/3.5R/notes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 4.0-RELEASE 勘误\nFreeBSD 4.0 RELEASE 勘误 { freebsd 4 0 release 勘误} 在安装此版本 FreeBSD 之前，如果你不打算阅读其他任何文档，至少无论如何都应该 阅读勘误 ，以免遇到已经发现并修复的问题。顾名思义，这个 文件显然已经过时，但其他副本会在网络上持续更新，应作为你所用发行版的“当前勘误”查阅。这些勘误副本位于： 1. 2. ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/ /ERRATA.TXT （以及任何保持该位置最新镜像的站点）。 对此文件的任何更改也会自动通过电子邮件发送到： 有关所有 FreeBSD 安全公告，请参阅： 以获取最新的安全事件信息。 安全公告 { 安全公告} 当前有效的安全公告：无 系统更新信息 { 系统更新信息} bin 分发集中的 tcpdump 二进制文件错误地链接到了 libcrypto.so 库，而该库只存在于单独的 crypto 分发集中。 因此，如果你只安装 bin 分发集而不安装 crypto 分发集，tcpdump 安装后将无法正常工作。 修复方法： 从以下位置下载新的 tcpdump 二进制文件： （i386） （alpha） 此文件的 MD5 校验和为： 要验证所下载副本的校验和，请执行以下命令： 并与上面的值比较。 工具源代码未由 install.sh 安装（sys\nFreeBSD 4.0-RELEASE 勘误 {#freebsd-4-0-release-勘误}\n安全公告 {#安全公告}\n系统更新信息 {#系统更新信息}\n工具源代码未由 install.sh 安装（sysinstall 之外） {#工具源代码未由-install-sh-安装-sysinstall-之外}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 4.0-RELEASE 勘误 {#freebsd-4-0-release-勘误}

在安装此版本 FreeBSD 之前，如果你不打算阅读其他任何文档，至少无论如何都应该**阅读勘误**，以免遇到已经发现并修复的问题。顾名思义，这个 `ERRATA.TXT` 文件显然已经过时，但其他副本会在网络上持续更新，应作为你所用发行版的“当前勘误”查阅。这些勘误副本位于：

1. <http://www.FreeBSD.org/releases/>
2. **ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/<your-release>/ERRATA.TXT**（以及任何保持该位置最新镜像的站点）。

对此文件的任何更改也会自动通过电子邮件发送到：

<freebsd-current@FreeBSD.org>

有关所有 FreeBSD 安全公告，请参阅：

<http://www.FreeBSD.org/security/>

以获取最新的安全事件信息。

## 安全公告 {#安全公告}

当前有效的安全公告：无

## 系统更新信息 {#系统更新信息}

bin 分发集中的 tcpdump 二进制文件错误地链接到了 libcrypto.so 库，而该库只存在于单独的 crypto 分发集中。

因此，如果你只安装 bin 分发集而不安装 crypto 分发集，tcpdump 安装后将无法正常工作。

**修复方法：** 从以下位置下载新的 tcpdump 二进制文件：

- <http://people.FreeBSD.org/~kris/4.0R/i386/tcpdump>（i386）
- <http://people.FreeBSD.org/~kris/4.0R/alpha/tcpdump>（alpha）

此文件的 MD5 校验和为：

```sh,label=sh
i386 version: MD5 (tcpdump) = 0b3d32b367e7312d546ccae8f1824391
alpha version: MD5 (tcpdump) = 2d113fa4c38c8a0299d558acb5c6ad57
```

要验证所下载副本的校验和，请执行以下命令：

```sh,label=sh
/sbin/md5 /path/to/downloaded/tcpdump
```

并与上面的值比较。

### 工具源代码未由 install.sh 安装（sysinstall 之外） {#工具源代码未由-install-sh-安装-sysinstall-之外}

如果你试图从 CDROM 中提取完整源代码（在 sysinstall 程序之外），最终会缺少工具源代码。

**修复方法：** 如果你从 **/cdrom/src** 运行 install.sh，还需要运行：

```sh,label=sh
cat stool.?? | tar --unlink -xpzf - -C /usr/src
```

以安装工具源代码（**/usr/src/tools** 层级）。成功构建 world 需要这些源代码。

[发行版首页](https://www.freebsd.org/releases/)
