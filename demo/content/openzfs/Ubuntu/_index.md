+++
title = "在 Ubuntu 中启用 ZFS 支持"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Ubuntu/index.md"
nav_key = "openzfs/Ubuntu/_index.md"
edit_path = "Ubuntu/index.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "构建以 ZFS 为根文件系统的 Slackware", path = "@/openzfs/Slackware/zfs-on-Slackware.md" }
next = { title = "构建以 ZFS 为根文件系统的 Ubuntu 22.04", path = "@/openzfs/Ubuntu/22.04-zfs.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 在 Ubuntu 中启用 ZFS 支持 {#在-ubuntu-中启用-zfs-支持}

## 安装 {#安装}

> **注意**
>
>如果你想将 ZFS 用作根文件系统，请参阅下方“以 ZFS 为根文件系统”相关页面。

在 Ubuntu 上，ZFS 已包含在默认的 Linux 内核包中。要安装 ZFS 工具，请先确保在 `/etc/apt/sources.list` 中启用了 `universe`：

```ini,label=ini
deb http://archive.ubuntu.com/ubuntu <Ubuntu 版本代号> main universe
```

然后安装 `zfsutils-linux`：

```sh,label=sh
apt update
apt install zfsutils-linux
```
