+++
title = "zpool-condense(8)"
template = "page.html"
weight = 142
date = 2026-10-20T21:53:59+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-condense.8.md"
nav_key = "openzfs/man/8/zpool-condense.8"
edit_path = "man/8/zpool-condense.8.md"
updated = "2026-10-20T21:53:59+08:00"
prev = { title = "zpool-clear(8)", path = "@/openzfs/man/8/zpool-clear.8.md" }
next = { title = "zpool-create(8)", path = "@/openzfs/man/8/zpool-create.8.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-condense(8)\nzpool condense(8) { zpool condense 8} 名称 { 名称} — 压缩、刷新、垃圾回收或以其他方式清理池元数据 概述 { 概述} 说明 { 说明} 许多池内部元数据更新都会在后台执行，其速率经过特意选择，以限制对池正常使用的性能影响。有时最好能加速这些操作，即便这会影响整体性能。 允许管理员请求将某个特定的后台操作提升优先级，使其尽快完成。 、 { t、 type} 要压缩的内容。未指定时将压缩所有类型。以下是 的可能取值： { log spacemap} 将 log spacemap（日志空间映射）条目刷新到底层的 metaslab。 、 { a、 all} 对所有池开始、取消或等待压缩。 、 { c、 cancel} 取消先前的 。这将使后台更新恢复到正常速率。 、 { w、 wait} 等待压缩完成后再返回。 { types} 列出此 构建所支持的压缩类型。 示例 { 示例} 示例 1 { 示例 1} log spacemap 压缩进行中的池状态： 参考文献 { 参考文献} zpool status(8)、zpool wait(8) 2026 年 5 月 26 日\nzpool-condense(8) {#zpool-condense-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-t`、`--type` {#t、-type}\n`log_spacemap` {#log-spacemap}\n`-a`、`--all` {#a、-all}\n`-c`、`--cancel` {#c、-cancel}\n`-w`、`--wait` {#w、-wait}\n`--types` {#types}\n示例 {#示例}\n示例 1 {#示例-1}\nzpool condense -t log_spacemap\nzpool status\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-condense(8) {#zpool-condense-8}

## 名称 {#名称}

`zpool-condense` — 压缩、刷新、垃圾回收或以其他方式清理池元数据

## 概述 {#概述}

```sh,label=sh
zpool condense [-t 类型] [-c | w] -a | 池名…
```

```sh,label=sh
zpool condense --types
```

## 说明 {#说明}

许多池内部元数据更新都会在后台执行，其速率经过特意选择，以限制对池正常使用的性能影响。有时最好能加速这些操作，即便这会影响整体性能。`condense` 允许管理员请求将某个特定的后台操作提升优先级，使其尽快完成。

### `-t`、`--type` {#t、-type}

要压缩的内容。未指定时将压缩所有类型。以下是 `type` 的可能取值：

#### `log_spacemap` {#log-spacemap}

将 log spacemap（日志空间映射）条目刷新到底层的 metaslab。

### `-a`、`--all` {#a、-all}

对所有池开始、取消或等待压缩。

### `-c`、`--cancel` {#c、-cancel}

取消先前的 `condense`。这将使后台更新恢复到正常速率。

### `-w`、`--wait` {#w、-wait}

等待压缩完成后再返回。

### `--types` {#types}

列出此 `condense` 构建所支持的压缩类型。

## 示例 {#示例}

### 示例 1 {#示例-1}

log_spacemap 压缩进行中的池状态：

```sh,label=sh
# zpool condense -t log_spacemap
# zpool status
  pool: tank
  state: ONLINE
  condense: log_spacemap: condensing, 104/321 metaslabs done in 00:00:15
  ...
```

## 参考文献 {#参考文献}

zpool-status(8)、zpool-wait(8)

2026 年 5 月 26 日
