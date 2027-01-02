+++
title = "数据存储概述"
sort_by = "weight"
template = "section.html"
weight = 5
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Basic-Concepts/Data-Storage/index.md"
nav_key = "openzfs/Basic-Concepts/Data-Storage/_index.md"
edit_path = "Basic-Concepts/Data-Storage/index.md"
updated = "2026-10-20T15:16:34+08:00"
prev = { title = "ACL 与扩展属性", path = "@/openzfs/Basic-Concepts/Datasets/ACLs.md" }
next = { title = "ZFS 的校验和及其用途", path = "@/openzfs/Basic-Concepts/Data-Storage/Checksums.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 数据存储概述 {#数据存储概述}

ZFS 在块写入磁盘的过程中对它做了什么——校验、压缩、共享与加密。
