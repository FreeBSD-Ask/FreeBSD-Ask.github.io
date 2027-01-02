+++
title = "zpool-labelclear(8)"
template = "page.html"
weight = 154
slug = "zpool-labelclear-8"
date = 2026-10-20T20:34:13+08:00
updated = 2026-10-20T20:34:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-labelclear.8.md"
nav_key = "openzfs/man/8/zpool-labelclear.8.md"
edit_path = "man/8/zpool-labelclear.8.md"
updated = "2026-10-20T20:34:13+08:00"
prev = { title = "zpool-iostat(8)", path = "@/openzfs/man/8/zpool-iostat.8.md" }
next = { title = "zpool-list(8)", path = "@/openzfs/man/8/zpool-list.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# zpool-labelclear(8) {#zpool-labelclear-8}

## 名称 {#名称}

`zpool-labelclear` — 从设备移除 ZFS 标签信息

## 概述 {#概述}

```sh,label=sh
zpool labelclear [-f] 设备
```

## 说明 {#说明}

从指定设备移除 ZFS 标签信息。如果该设备是缓存设备，还会一并移除 L2ARC 头部（持久化 L2ARC）。该设备不能属于活动池配置。

该操作会覆盖池元数据，导致设备上的所有数据在没有专用恢复工具的情况下无法访问。与 `zpool destroy` 不同，此操作无法通过 ZFS 工具撤销。只有当你不在意设备上的数据时才可使用。

### `-f` {#f}

把已导出或外来的设备视为非活动设备。

## 参考文献 {#参考文献}

zpool-destroy(8)、zpool-detach(8)、zpool-remove(8)、zpool-replace(8)

2022 年 7 月 11 日
