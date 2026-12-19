+++
title = "签名密钥"
template = "page.html"
weight = 40
date = 2026-10-19T00:39:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Project-and-Community/SigningKeys.md"
nav_key = "openzfs/Project-and-Community/SigningKeys"
edit_path = "Project-and-Community/SigningKeys.md"
updated = "2026-10-19T00:39:29+08:00"
prev = { title = "邮件列表", path = "@/openzfs/Project-and-Community/MailingLists.md" }
next = { title = "自定义软件包", path = "@/openzfs/DeveloperResources/CustomPackages.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "签名密钥\n签名密钥 { 签名密钥} 所有带标签的 ZFS on Linux 发布版本 都由官方维护者之一签名。这些签名会被 GitHub 自动验证，也可以通过下载维护者的公钥在本地进行验证。 维护者 { 维护者} 发布分支 (spl/zfs release) { 发布分支 spl zfs release} 维护者（非活跃）： Ned Bass 下载： pgp.mit.edu 密钥 ID： C77B9667 指纹： 29D5 610E AE29 41E3 55A2 FE8A B974 67AA C77B 9667 维护者： Tony Hutter 下载： pgp.mit.edu 密钥 ID： D4598027 指纹： 4F3B A9AB 6D1F 8D68 3DC2 DFB5 6AD8 60EE D459 8027 主分支 (master) { 主分支 master} 维护者： Brian Behlendorf 下载： pgp.mit.edu 密钥 ID： C6AF658B 指纹： C33D F142 657E D1F7 C328 A296 0AB9 E991 C6AF 658B 检查 Git 标签的签名 { 检查 git 标签的签名} 首先将上面列出的公钥导入到你的密钥环中。 导入公钥后，可以按如下方式验证 git 标签的签名。\n签名密钥 {#签名密钥}\n维护者 {#维护者}\n发布分支 (spl/zfs-*-release) {#发布分支-spl-zfs-release}\n主分支 (master) {#主分支-master}\n检查 Git 标签的签名 {#检查-git-标签的签名}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 签名密钥 {#签名密钥}

所有带标签的 ZFS on Linux [发布版本](https://github.com/zfsonlinux/zfs/releases) 都由官方维护者之一签名。这些签名会被 GitHub 自动验证，也可以通过下载维护者的公钥在本地进行验证。

## 维护者 {#维护者}

### 发布分支 (spl/zfs-*-release) {#发布分支-spl-zfs-release}

**维护者（非活跃）：** [Ned Bass](https://github.com/nedbass)

**下载：** [pgp.mit.edu](http://pgp.mit.edu/pks/lookup?op=vindex&search=0xB97467AAC77B9667&fingerprint=on)

**密钥 ID：** C77B9667

**指纹：** 29D5 610E AE29 41E3 55A2 FE8A B974 67AA C77B 9667

**维护者：** [Tony Hutter](https://github.com/tonyhutter)

**下载：** [pgp.mit.edu](http://pgp.mit.edu/pks/lookup?op=vindex&search=0x6ad860eed4598027&fingerprint=on)

**密钥 ID：** D4598027

**指纹：** 4F3B A9AB 6D1F 8D68 3DC2 DFB5 6AD8 60EE D459 8027

### 主分支 (master) {#主分支-master}

**维护者：** [Brian Behlendorf](https://github.com/behlendorf)

**下载：** [pgp.mit.edu](http://pgp.mit.edu/pks/lookup?op=vindex&search=0x0AB9E991C6AF658B&fingerprint=on)

**密钥 ID：** C6AF658B

**指纹：** C33D F142 657E D1F7 C328 A296 0AB9 E991 C6AF 658B

## 检查 Git 标签的签名 {#检查-git-标签的签名}

首先将上面列出的公钥导入到你的密钥环中。

```sh,label=sh
$ gpg --keyserver pgp.mit.edu --recv C6AF658B
gpg: requesting key C6AF658B from hkp server pgp.mit.edu
gpg: key C6AF658B: "Brian Behlendorf <behlendorf1@llnl.gov>" not changed
gpg: Total number processed: 1
gpg:              unchanged: 1
```

导入公钥后，可以按如下方式验证 git 标签的签名。

```sh,label=sh
$ git tag --verify zfs-0.6.5
object 7a27ad00ae142b38d4aef8cc0af7a72b4c0e44fe
type commit
tag zfs-0.6.5
tagger Brian Behlendorf <behlendorf1@llnl.gov> 1441996302 -0700

ZFS Version 0.6.5
gpg: Signature made Fri 11 Sep 2015 11:31:42 AM PDT using DSA key ID C6AF658B
gpg: Good signature from "Brian Behlendorf <behlendorf1@llnl.gov>"
gpg:                 aka "Brian Behlendorf (LLNL) <behlendorf1@llnl.gov>"
```
