+++
title = "zpool-detach(8)"
template = "page.html"
weight = 146
slug = "zpool-detach-8"
date = 2026-10-20T00:51:15+08:00
updated = 2026-10-20T00:51:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-detach.8.md"
nav_key = "openzfs/man/8/zpool-detach.8.md"
edit_path = "man/8/zpool-detach.8.md"
updated = "2026-10-20T00:51:15+08:00"
prev = { title = "zpool-destroy(8)", path = "@/openzfs/man/8/zpool-destroy.8.md" }
next = { title = "zpool-events(8)", path = "@/openzfs/man/8/zpool-events.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# zpool-detach(8) {#zpool-detach-8}

## 名称 {#名称}

`zpool-detach` — 从 ZFS 镜像中分离设备

## 概述 {#概述}

```sh,label=sh
zpool detach 池名 设备
```

## 说明 {#说明}

从镜像中分离指定设备。如果数据没有其他有效副本，该操作会被拒绝。如果该设备之后可能会重新加入池，请考虑改用 `zpool offline` 命令。

## 参考文献 {#参考文献}

zpool-attach(8)、zpool-labelclear(8)、zpool-offline(8)、zpool-remove(8)、zpool-replace(8)、zpool-split(8)

2022 年 7 月 11 日
