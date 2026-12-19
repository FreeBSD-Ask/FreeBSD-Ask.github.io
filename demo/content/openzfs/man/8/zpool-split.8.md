+++
title = "zpool-split(8)"
template = "page.html"
weight = 164
date = 2026-10-20T12:32:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-split.8.md"
nav_key = "openzfs/man/8/zpool-split.8"
edit_path = "man/8/zpool-split.8.md"
updated = "2026-10-20T12:32:47+08:00"
prev = { title = "zpool-scrub(8)", path = "@/openzfs/man/8/zpool-scrub.8.md" }
next = { title = "zpool-status(8)", path = "@/openzfs/man/8/zpool-status.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-split(8)\nzpool split(8) { zpool split 8} 名称 { 名称} — 从 ZFS 存储池中拆分出设备，创建新池 概述 { 概述} 说明 { 说明} 从池中拆分出设备以创建新池。池中的所有 vdev 必须都是镜像，且池不能正在执行 resilver。拆分时，新池将是原池的一个副本。默认情况下，每个镜像中的最后一个设备会从原池中拆出，用于创建新池。 可选的设备指定会使指定设备被纳入新池；如果有设备未指定，则按默认方式使用每个镜像中的最后一个设备。 新池会获得新的 GUID。在 Linux 上，新池的文件系统因此在首次挂载时会获得新的文件系统 UUID；参见 zfsprops(7) 中的 属性，以及 zpool reguid(8) 的“文件系统 UUID 与 overlayfs”一节中所述其对 overlayfs 的影响。 { g} 显示 vdev 的 GUID，而不是通常的设备名。这些 GUID 可以在 zpool 的 detach/offline/remove/replace 命令中代替设备名使用。 { l} 显示 vdev 的真实路径，解析所有符号链接。无论打开设备时使用的 路径是什么，都可以用它查找当前的块设备名。 { l 1} 表示此命令在使新池上线时，会为其尝试挂载的所有加密数据集请求加密密钥。注意，如果任何数据集的 为 ，此命令将阻塞，等待输入密钥。不使用此\nzpool-split(8) {#zpool-split-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-g` {#g}\n`-L` {#l}\n`-l` {#l-1}\n`-n` {#n}\n`-P` {#p}\n`-o property=value` {#o-property-value}\n`-R root` {#r-root}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-split(8) {#zpool-split-8}

## 名称 {#名称}

`zpool-split` — 从 ZFS 存储池中拆分出设备，创建新池

## 概述 {#概述}

```sh,label=sh
zpool split [-gLlnP] [-o 属性=值]… [-R 根目录] 池名 新池名 [设备…]
```

## 说明 {#说明}

从池中拆分出设备以创建新池。池中的所有 vdev 必须都是镜像，且池不能正在执行 resilver。拆分时，新池将是原池的一个副本。默认情况下，每个镜像中的最后一个设备会从原池中拆出，用于创建新池。

可选的设备指定会使指定设备被纳入新池；如果有设备未指定，则按默认方式使用每个镜像中的最后一个设备。

新池会获得新的 GUID。在 Linux 上，新池的文件系统因此在首次挂载时会获得新的文件系统 UUID；参见 zfsprops(7) 中的 `guid` 属性，以及 zpool-reguid(8) 的“文件系统 UUID 与 overlayfs”一节中所述其对 overlayfs 的影响。

### `-g` {#g}

显示 vdev 的 GUID，而不是通常的设备名。这些 GUID 可以在 zpool 的 detach/offline/remove/replace 命令中代替设备名使用。

### `-L` {#l}

显示 vdev 的真实路径，解析所有符号链接。无论打开设备时使用的 `/dev/disk/` 路径是什么，都可以用它查找当前的块设备名。

### `-l` {#l-1}

表示此命令在使新池上线时，会为其尝试挂载的所有加密数据集请求加密密钥。注意，如果任何数据集的 `keylocation` 为 `prompt`，此命令将阻塞，等待输入密钥。不使用此标志时，在加载密钥之前，加密数据集将一直不可用。

### `-n` {#n}

执行一次试运行（“no-op”）性质的拆分：并不真正执行，而是打印新池的预期配置。

### `-P` {#p}

显示 vdev 的完整路径，而不只是路径的最后一个组成部分。此选项可以与 `-L` 标志配合使用。

### `-o property=value` {#o-property-value}

为新池设置指定的属性。有关可用池属性的更多信息，参见 zpoolprops(7) 手册页。

### `-R root` {#r-root}

把新池的 `altroot` 属性设为 `root`，并自动导入它。

## 参考文献 {#参考文献}

zpool-import(8)、zpool-list(8)、zpool-remove(8)

2026 年 9 月 9 日
