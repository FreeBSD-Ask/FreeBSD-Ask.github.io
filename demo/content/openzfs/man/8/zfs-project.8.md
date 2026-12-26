+++
title = "zfs-project(8)"
template = "page.html"
weight = 119
slug = "zfs-project-8"
date = 2026-10-20T12:32:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zfs-project.8.md"
nav_key = "openzfs/man/8/zfs-project.8.md"
edit_path = "man/8/zfs-project.8.md"
updated = "2026-10-20T12:32:47+08:00"
prev = { title = "zfs-program(8)", path = "@/openzfs/man/8/zfs-program.8.md" }
next = { title = "zfs-promote(8)", path = "@/openzfs/man/8/zfs-promote.8.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zfs-project(8)\nzfs project(8) 名称 — 管理 ZFS 文件系统中的项目 概述 说明 列出文件和目录的项目标识符（ID）与继承标志。 显示目录自身的项目 ID 和继承标志，而不显示其子项的。 递归列出子目录。 清除文件和目录上的项目继承标志和/或项目 ID。 保持项目 ID 不变。若未指定，项目 ID 将重置为零。 递归清除子目录的标志。 检查文件和目录上的项目 ID 与继承标志，报告没有项目继承标志、或项目 ID 与目标目录的项目 ID 或 指定的 ID 不一致的条目。 用 NUL 字节而不是换行符分隔文件名，且不输出诊断信息。 检查目录自身的项目 ID 和继承标志，而不检查其子项的。 与 比较，而不是与目标文件和目录各自的项目 ID 比较。 递归检查子目录。 在文件和目录上设置项目 ID 和/或继承标志。 将项目 ID 设为给定值。 递归应用到子目录。 在给定的文件和目录上设置项目继承标志。这通常与 配合使用来设置目录树配额。此时，除非用 显式指定，目录的项目 ID 会设置给它的所有后代。 参考文献 zfs projectspace(8) 2022 年 7 月 11 日\nzfs-project(8)\n名称\n概述\n说明\n`zfs project [-d|-r] file|directory …`\n`-d`\n`-r`\n`zfs project -C [-kr] file|directory …`\n`-k`\n`-r`\n`zfs project -c [-0] [-d|-r] [-p id] file|directory …`\n`-0`\n`-d`\n`-p id`\n`-r`\n`zfs project [-p id] [-rs] file|directory …`\n`-p id`\n`-r`\n`-s`\n参考文献\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zfs-project(8) {#zfs-project-8}

## 名称 {#名称}

`zfs-project` — 管理 ZFS 文件系统中的项目

## 概述 {#概述}

```sh,label=sh
zfs project [-d|-r] 文件|目录…
```

```sh,label=sh
zfs project -C [-kr] 文件|目录…
```

```sh,label=sh
zfs project -c [-0] [-d|-r] [-p id] 文件|目录…
```

```sh,label=sh
zfs project [-p id] [-rs] 文件|目录…
```

## 说明 {#说明}

### `zfs project [-d|-r] file|directory …` {#zfs-project-d-r-file-directory}

列出文件和目录的项目标识符（ID）与继承标志。

#### `-d` {#d}

显示目录自身的项目 ID 和继承标志，而不显示其子项的。

#### `-r` {#r}

递归列出子目录。

### `zfs project -C [-kr] file|directory …` {#zfs-project-c-kr-file-directory}

清除文件和目录上的项目继承标志和/或项目 ID。

#### `-k` {#k}

保持项目 ID 不变。若未指定，项目 ID 将重置为零。

#### `-r` {#r-1}

递归清除子目录的标志。

### `zfs project -c [-0] [-d|-r] [-p id] file|directory …` {#zfs-project-c-0-d-r-p-id-file-directory}

检查文件和目录上的项目 ID 与继承标志，报告没有项目继承标志、或项目 ID 与目标目录的项目 ID 或 `-p` 指定的 ID 不一致的条目。

#### `-0` {#_0}

用 NUL 字节而不是换行符分隔文件名，且不输出诊断信息。

#### `-d` {#d-1}

检查目录自身的项目 ID 和继承标志，而不检查其子项的。

#### `-p id` {#p-id}

与 `id` 比较，而不是与目标文件和目录各自的项目 ID 比较。

#### `-r` {#r-2}

递归检查子目录。

### `zfs project [-p id] [-rs] file|directory …` {#zfs-project-p-id-rs-file-directory}

在文件和目录上设置项目 ID 和/或继承标志。

#### `-p id` {#p-id-1}

将项目 ID 设为给定值。

#### `-r` {#r-3}

递归应用到子目录。

#### `-s` {#s}

在给定的文件和目录上设置项目继承标志。这通常与 `-r` 配合使用来设置目录树配额。此时，除非用 `-p` 显式指定，目录的项目 ID 会设置给它的所有后代。

## 参考文献 {#参考文献}

zfs-projectspace(8)

2022 年 7 月 11 日
