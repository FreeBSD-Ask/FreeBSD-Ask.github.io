+++
title = "概述"
sort_by = "weight"
template = "section.html"
weight = 5
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Basic-Concepts/index.md"
nav_key = "openzfs/Basic-Concepts/_index.md"
edit_path = "Basic-Concepts/index.md"
updated = "2026-10-20T15:16:34+08:00"
prev = { title = "ZFS I/O (ZIO) 调度器", path = "@/openzfs/Performance-Tuning/ZIO-Scheduler.md" }
next = { title = "写时复制", path = "@/openzfs/Basic-Concepts/Copy-on-write.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# 概述 {#概述}

OpenZFS 由哪些部分组成，它的各项特性实际在做什么。

如果你是 ZFS 新手，请先阅读[写时复制](@/openzfs/Basic-Concepts/Copy-on-write.md)——后文的绝大部分内容都是它的推论——再读[虚拟设备（VDEV）](@/openzfs/Basic-Concepts/Pool-Structure/VDEV.md)，因为存储池布局是事后最难更改的决定。

这些页面讲的是概念与权衡；确切的语法与选项仍以手册页为准。
