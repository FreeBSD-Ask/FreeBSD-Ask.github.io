+++
title = "zgenhostid(8)"
template = "page.html"
weight = 135
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zgenhostid.8.md"
nav_key = "openzfs/man/8/zgenhostid.8"
edit_path = "man/8/zgenhostid.8.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "zfs_prepare_disk(8)", path = "@/openzfs/man/8/zfs_prepare_disk.8.md" }
next = { title = "zinject(8)", path = "@/openzfs/man/8/zinject.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "zgenhostid(8)\nzgenhostid(8) { zgenhostid 8} 名称 { 名称} — 生成主机 ID 并写入 概述 { 概述} 说明 { 说明} 创建 文件并在其中存储主机 ID。如果提供了主机 ID，则校验并存储该值；否则随机生成一个 ID。 选项 { 选项} { h} 显示命令行选项的摘要。 { f} 允许覆盖输出文件。 { o 文件名} 写入 ，而不是默认的 。 { 主机 id} 指定要写入 的值。它应为 1 到 2^32 1 之间的数字；如果为 0 ，则生成随机 ID。该值在你的各系统之间 必须 唯一，并且 必须 是 8 位长的十六进制数，可以选择加上“0x”前缀。 文件 { 文件} 示例 { 示例} 生成随机主机 ID 并存储 { 生成随机主机 id 并存储} 将 libc 生成的主机 ID 记录到 /etc/hostid { 将 libc 生成的主机 id 记录到 etc hostid} 将自定义主机 ID（0xdeadbeef）记录到 /etc/hostid { 将自定义主机 id 0xdeadbeef 记录到 etc hostid} 将自定义主机 ID（0x01234567）记录到 ，并在文件存在时覆盖 { 将自定义主机 id 0x01234567 记录到 tmp hostid 并在文件存在时覆盖} 参考文献 { 参考文献} genhostid(1)、hostid(1)\nzgenhostid(8) {#zgenhostid-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n`-h` {#h}\n`-f` {#f}\n`-o 文件名` {#o-文件名}\n`主机 ID` {#主机-id}\n文件 {#文件}\n示例 {#示例}\n生成随机主机 ID 并存储 {#生成随机主机-id-并存储}\nzgenhostid\n将 libc 生成的主机 ID 记录到 /etc/hostid {#将-libc-生成的主机-id-记录到-etc-hostid}\nzgenhostid \"$(hostid)\"\n将自定义主机 ID（0xdeadbeef）记录到 /etc/hostid {#将自定义主机-id-0xdeadbeef-记录到-etc-hostid}\nzgenhostid deadbeef\n将自定义主机 ID（0x01234567）记录到 `/tmp/hostid`，并在文件存在时覆盖 {#将自定义主机-id-0x01234567-记录到-tmp-hostid-并在文件存在时覆盖}\nzgenhostid -f -o /tmp/hostid 0x01234567\n参考文献 {#参考文献}\n历史 {#历史}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zgenhostid(8) {#zgenhostid-8}

## 名称 {#名称}

`zgenhostid` — 生成主机 ID 并写入 `/etc/hostid`

## 概述 {#概述}

```sh,label=sh
zgenhostid [-f] [-o 文件名] [主机 ID]
```

## 说明 {#说明}

创建 `/etc/hostid` 文件并在其中存储主机 ID。如果提供了主机 ID，则校验并存储该值；否则随机生成一个 ID。

## 选项 {#选项}

### `-h` {#h}

显示命令行选项的摘要。

### `-f` {#f}

允许覆盖输出文件。

### `-o 文件名` {#o-文件名}

写入 `filename`，而不是默认的 `/etc/hostid`。

### `主机 ID` {#主机-id}

指定要写入 `/etc/hostid` 的值。它应为 1 到 2^32-1 之间的数字；如果为 **0** ，则生成随机 ID。该值在你的各系统之间 **必须** 唯一，并且 **必须** 是 8 位长的十六进制数，可以选择加上“0x”前缀。

## 文件 {#文件}

`/etc/hostid`

## 示例 {#示例}

### 生成随机主机 ID 并存储 {#生成随机主机-id-并存储}

```sh,label=sh
# zgenhostid
```

### 将 libc 生成的主机 ID 记录到 /etc/hostid {#将-libc-生成的主机-id-记录到-etc-hostid}

```sh,label=sh
# zgenhostid "$(hostid)"
```

### 将自定义主机 ID（0xdeadbeef）记录到 /etc/hostid {#将自定义主机-id-0xdeadbeef-记录到-etc-hostid}

```sh,label=sh
# zgenhostid deadbeef
```

### 将自定义主机 ID（0x01234567）记录到 `/tmp/hostid`，并在文件存在时覆盖 {#将自定义主机-id-0x01234567-记录到-tmp-hostid-并在文件存在时覆盖}

```sh,label=sh
# zgenhostid -f -o /tmp/hostid 0x01234567
```

## 参考文献 {#参考文献}

genhostid(1)、hostid(1)、sethostid(3)、spl(4)

## 历史 {#历史}

`zgenhostid` 模拟 genhostid(1) 工具，为不包含该工具或不提供 sethostid(3) 函数的系统而提供。

2022 年 7 月 11 日
