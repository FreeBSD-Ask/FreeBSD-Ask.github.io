+++
title = "zvol_wait(1)"
template = "page.html"
weight = 88
slug = "zvol_wait-1"
date = 2026-10-18T21:34:32+08:00
updated = 2026-10-18T21:34:32+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/zvol_wait.1.md"
nav_key = "openzfs/man/1/zvol_wait.1.md"
edit_path = "man/1/zvol_wait.1.md"
updated = "2026-10-18T21:34:32+08:00"
prev = { title = "ztest(1)", path = "@/openzfs/man/1/ztest.1.md" }
next = { title = "spl(4)", path = "@/openzfs/man/4/spl.4.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
+++
# zvol_wait(1) {#zvol-wait-1}

## 名称 {#名称}

`zvol_wait` — 等待 ZFS 卷的链接在 `/dev` 中出现

## 概述 {#概述}

```sh,label=sh
zvol_wait
```

## 说明 {#说明}

当导入某 ZFS 池时，其内部的卷会作为块设备出现。随着它们的注册，udev(7) 会异步地在 `/dev/zvol` 下使用卷名创建符号链接。`zvol_wait` 会等待上述全部的符号链接创建完成后再退出。

## 参考文献 {#参考文献}

udev(7)

2021 年 5 月 27 日  Debian
