+++
title = "zpool-ddtprune(8)"
template = "page.html"
weight = 144
slug = "zpool-ddtprune-8"
date = 2026-10-19T12:58:37+08:00
updated = 2026-10-19T12:58:37+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-ddtprune.8.md"
nav_key = "openzfs/man/8/zpool-ddtprune.8.md"
edit_path = "man/8/zpool-ddtprune.8.md"
updated = "2026-10-19T12:58:37+08:00"
prev = { title = "zpool-create(8)", path = "@/openzfs/man/8/zpool-create.8.md" }
next = { title = "zpool-destroy(8)", path = "@/openzfs/man/8/zpool-destroy.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# zpool-ddtprune(8) {#zpool-ddtprune-8}

## 名称 {#名称}

`zpool-ddtprune` — 从单引用去重表中清理最旧的条目

## 概述 {#概述}

```sh,label=sh
zpool ddtprune -d 天数 | -p 百分比 池名
```

## 说明 {#说明}

该命令从去重表中清理较旧的唯一（单引用）条目。作为去重配额功能的补充，`ddtprune` 允许删除较旧的非重复条目，为较新的重复条目腾出空间。

清理量可以基于唯一条目的目标百分比，也可以基于存在时间（即清理所有早于 N 天的唯一条目）。

## 参考文献 {#参考文献}

zdb(8)、zpool-status(8)

2024 年 6 月 17 日
