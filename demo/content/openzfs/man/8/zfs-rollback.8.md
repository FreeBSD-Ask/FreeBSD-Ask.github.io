+++
title = "zfs-rollback(8)"
template = "page.html"
weight = 124
slug = "zfs-rollback-8"
date = 2026-10-20T03:24:01+08:00
updated = 2026-10-20T03:24:01+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-rollback.8.md"
nav_key = "openzfs/man/8/zfs-rollback.8.md"
edit_path = "man/8/zfs-rollback.8.md"
updated = "2026-10-20T03:24:01+08:00"
prev = { title = "zfs-rewrite(8)", path = "@/openzfs/man/8/zfs-rewrite.8.md" }
next = { title = "zfs-send(8)", path = "@/openzfs/man/8/zfs-send.8.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# zfs-rollback(8) {#zfs-rollback-8}

## 名称 {#名称}

`zfs-rollback` — 将 ZFS 数据集回退到快照

## 概述 {#概述}

```sh,label=sh
zfs rollback [-Rfr] 快照
```

## 说明 {#说明}

数据集回退时，自快照创建以来变更的所有数据都会被丢弃，数据集恢复到该快照所记录的状态。默认情况下，该命令拒绝回退到除最近一个快照以外的快照。若要回退到更早的快照，必须通过指定 `-r` 选项销毁所有中间的快照与书签。

`-r` 与 `-R` 选项不会递归销毁递归快照的子快照。这两个选项只会销毁指定文件系统的直接快照。要完全回退一个递归快照，你必须逐个回退其子快照。

### `-R` {#r}

销毁所有比目标快照更新的快照与书签，以及这些快照的所有克隆。

### `-f` {#f}

与 `-R` 选项配合使用，强制卸载任何将被销毁的克隆文件系统。

### `-r` {#r-1}

销毁所有比指定快照更新的快照与书签。

## 示例 {#示例}

### 示例 1：回退 ZFS 文件系统 {#示例-1-回退-zfs-文件系统}

以下命令将 `pool/home/anne` 的内容回退到名为 `yesterday` 的快照，并删除所有中间快照：

```sh,label=sh
# zfs rollback -r pool/home/anne@yesterday
```

## 参考文献 {#参考文献}

zfs-snapshot(8)

2025 年 4 月 28 日
