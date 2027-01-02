+++
title = "zpool-reopen(8)"
template = "page.html"
weight = 160
slug = "zpool-reopen-8"
date = 2026-10-19T12:58:37+08:00
updated = 2026-10-19T12:58:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-reopen.8.md"
nav_key = "openzfs/man/8/zpool-reopen.8.md"
edit_path = "man/8/zpool-reopen.8.md"
updated = "2026-10-19T12:58:37+08:00"
prev = { title = "zpool-remove(8)", path = "@/openzfs/man/8/zpool-remove.8.md" }
next = { title = "zpool-replace(8)", path = "@/openzfs/man/8/zpool-replace.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# zpool-reopen(8) {#zpool-reopen-8}

## 名称 {#名称}

`zpool-reopen` — 重新打开 ZFS 存储池关联的 vdev

## 概述 {#概述}

```sh,label=sh
zpool reopen [-n] [池名…]
```

## 说明 {#说明}

重新打开指定池（未指定时为所有池）关联的全部 vdev。

## 选项 {#选项}

### `-n` {#n}

不要重新开始正在进行的 scrub 操作。不建议这样做：除非再执行一次 scrub，否则可能导致设备只被部分 resilver。

2022 年 7 月 11 日
