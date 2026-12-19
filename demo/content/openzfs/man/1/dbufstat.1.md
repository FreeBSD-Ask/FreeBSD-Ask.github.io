+++
title = "dbufstat(1)"
template = "page.html"
weight = 80
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/dbufstat.1.md"
nav_key = "openzfs/man/1/dbufstat.1"
edit_path = "man/1/dbufstat.1.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "cstyle(1)", path = "@/openzfs/man/1/cstyle.1.md" }
next = { title = "raidz_test(1)", path = "@/openzfs/man/1/raidz_test.1.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "dbufstat(1)\ndbufstat(1) { dbufstat 1} 名称 { 名称} — 显示 DMU 缓冲区缓存的统计信息 概述 { 概述} 说明 { 说明} 显示 DMU（数据管理单元，Data Management Unit）缓冲区缓存的统计信息，该缓存也称为 dbuf 缓存。这些信息读取自 kstat（Linux 上为 ，FreeBSD 上为 ）。 能以三种模式显示数据： { b} 为每个单独的 dbuf（缓冲区）显示一张信息表。这是最详细的视图。 { d} 为每个 dnode 显示一张信息表（默认模式）。属于同一 dnode 的多个 dbuf 会被聚合。 { t} 为每种 dnode 类型显示一张信息表。同一类型的多个 dnode 会被聚合。 以下字段可供显示。并非所有字段都兼容所有模式；使用 可以查看各模式下不兼容的字段。 pool { pool} 存储池名称。 objset { objset} 数据集标识号。 object { object} 对象编号。 level { level} 缓冲区的间接层级。 blkid { blkid} 缓冲区的块编号。 offset { offset} 缓冲区在对象中的偏移量。 dbsize { dbsize} 缓冲区大小。 usize { usize} 附加用户数据的大小。 meta { meta} 此缓冲区是否为元数据。 state { state\ndbufstat(1) {#dbufstat-1}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`-b` {#b}\n`-d` {#d}\n`-t` {#t}\npool {#pool}\nobjset {#objset}\nobject {#object}\nlevel {#level}\nblkid {#blkid}\noffset {#offset}\ndbsize {#dbsize}\nusize {#usize}\nmeta {#meta}\nstate {#state}\ndbholds {#dbholds}\ndbc {#dbc}\nlist {#list}\natype {#atype}\nflags {#flags}\ncount {#count}\nasize {#asize}\naccess {#access}\nmru {#mru}\ngmru {#gmru}\nmfu {#mfu}\ngmfu {#gmfu}\nl2 {#l2}\nl2_dattr {#l2-dattr}\nl2_asize {#l2-asize}\nl2_comp {#l2-comp}\naholds {#aholds}\ndtype {#dtype}\nbtype {#btype}\ndata_bs {#data-bs}\nmeta_bs {#meta-bs}\nbsize {#bsize}\nlvls {#lvls}\ndholds {#dholds}\nblocks {#blocks}\ndsize {#dsize}\ncached {#cached}\ndirect {#direct}\nindirect {#indirect}\nbonus {#bonus}\nspill {#spill}\n选项 {#选项}\n`-b` {#b-1}\n`-d` {#d-1}\n`-f field[,field…]` {#f-field-field}\n`-F field=value[,…]` {#f-field-value}\n`-h` {#h}\n`-i file` {#i-file}\n`-n` {#n}\n`-o file` {#o-file}\n`-r` {#r}\n`-s separator` {#s-separator}\n`-t` {#t-1}\n`-v` {#v}\n`-x` {#x}\n示例 {#示例}\ndbufstat -d\ndbufstat -t\ndbufstat -b\ndbufstat -d -f pool,object,objset,dsize,cached\ndbufstat -t -s \",\"\ndbufstat -bx -F dbc=1,pool=zroot\n参考文献 {#参考文献}\n作者 {#作者}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# dbufstat(1) {#dbufstat-1}

## 名称 {#名称}

`dbufstat` — 显示 DMU 缓冲区缓存的统计信息

## 概述 {#概述}

```sh,label=sh
dbufstat [-bdhnrtvx] [-f 字段[,字段…]] [-F 字段=值[,…]] [-i 文件] [-o 文件] [-s 分隔符]
```

## 说明 {#说明}

`dbufstat` 显示 DMU（数据管理单元，Data Management Unit）缓冲区缓存的统计信息，该缓存也称为 dbuf 缓存。这些信息读取自 `dbufs` kstat（Linux 上为 `/proc/spl/kstat/zfs/dbufs`，FreeBSD 上为 `kstat.zfs.misc.dbufs`）。

`dbufstat` 能以三种模式显示数据：

### `-b` {#b}

为每个单独的 dbuf（缓冲区）显示一张信息表。这是最详细的视图。

### `-d` {#d}

为每个 dnode 显示一张信息表（默认模式）。属于同一 dnode 的多个 dbuf 会被聚合。

### `-t` {#t}

为每种 dnode 类型显示一张信息表。同一类型的多个 dnode 会被聚合。

以下字段可供显示。并非所有字段都兼容所有模式；使用 `-v` 可以查看各模式下不兼容的字段。

### pool {#pool}

存储池名称。

### objset {#objset}

数据集标识号。

### object {#object}

对象编号。

### level {#level}

缓冲区的间接层级。

### blkid {#blkid}

缓冲区的块编号。

### offset {#offset}

缓冲区在对象中的偏移量。

### dbsize {#dbsize}

缓冲区大小。

### usize {#usize}

附加用户数据的大小。

### meta {#meta}

此缓冲区是否为元数据。

### state {#state}

缓冲区的状态（read、cached 等）。

### dbholds {#dbholds}

缓冲区上的持有数。

### dbc {#dbc}

此缓冲区是否位于 dbuf 缓存中。

### list {#list}

此缓冲区位于哪个 ARC 列表中。

### atype {#atype}

ARC 头部类型（data 或 metadata）。

### flags {#flags}

ARC 读取标志。

### count {#count}

ARC 数据计数。

### asize {#asize}

此 ARC 缓冲区的大小。

### access {#access}

此 ARC 缓冲区上次访问的时间。

### mru {#mru}

位于 ARC 的 MRU 列表时的命中次数。

### gmru {#gmru}

位于 ARC 的 MRU 幽灵列表时的命中次数。

### mfu {#mfu}

位于 ARC 的 MFU 列表时的命中次数。

### gmfu {#gmfu}

位于 ARC 的 MFU 幽灵列表时的命中次数。

### l2 {#l2}

位于 L2ARC 时的命中次数。

### l2_dattr {#l2-dattr}

L2ARC 磁盘地址/偏移量。

### l2_asize {#l2-asize}

L2ARC 已分配的大小（取决于压缩情况）。

### l2_comp {#l2-comp}

缓冲区所用的 L2ARC 压缩算法。

### aholds {#aholds}

此 ARC 缓冲区上的持有数。

### dtype {#dtype}

Dnode 类型。

### btype {#btype}

Bonus 缓冲区类型。

### data_bs {#data-bs}

数据块大小。

### meta_bs {#meta-bs}

元数据块大小。

### bsize {#bsize}

Bonus 缓冲区大小。

### lvls {#lvls}

间接层级数量。

### dholds {#dholds}

dnode 上的持有数。

### blocks {#blocks}

已分配的块数量。

### dsize {#dsize}

Dnode 大小。

### cached {#cached}

所有块缓存的字节数。

### direct {#direct}

直接块缓存的字节数。

### indirect {#indirect}

间接块缓存的字节数。

### bonus {#bonus}

Bonus 缓冲区缓存的字节数。

### spill {#spill}

spill 块缓存的字节数。

## 选项 {#选项}

### `-b` {#b-1}

为每个单独的 dbuf 显示信息。

### `-d` {#d-1}

为每个 dnode 显示信息（默认）。

### `-f field[,field…]` {#f-field-field}

仅显示指定的字段。

### `-F field=value[,…]` {#f-field-value}

按字段值或正则表达式筛选输出。可以逗号分隔列表的形式指定多个筛选条件。

### `-h` {#h}

显示帮助信息。

### `-i file` {#i-file}

从指定文件而非 `dbufs` kstat 重定向输入。

### `-n` {#n}

在输出中排除表头。

### `-o file` {#o-file}

将输出重定向到指定文件而非标准输出。

### `-r` {#r}

显示原始值。指定两次时，还会显示数字形式的类型和压缩标识符，而不是名称。

### `-s separator` {#s-separator}

用自定义字符或字符串覆盖默认的字段分隔符（两个空格）。

### `-t` {#t-1}

为每种 dnode 类型显示信息。

### `-v` {#v}

列出所有可能的字段标题、定义以及各模式下的不兼容项。

### `-x` {#x}

显示扩展统计信息。

## 示例 {#示例}

显示按 dnode 划分的统计信息（默认模式）：

```sh,label=sh
# dbufstat -d
       pool  objset  object                      dtype  cached
      zroot      30   34466  DMU_OT_DIRECTORY_CONTENTS    240K
      zroot      30       0               DMU_OT_DNODE     14M
      zroot      30   36343  DMU_OT_DIRECTORY_CONTENTS    1024
      zroot      30   32921 DMU_OT_PLAIN_FILE_CONTENTS    2.5K
```

显示按类型划分的统计信息：

```sh,label=sh
# dbufstat -t
       pool  objset                      dtype  cached
      zroot      30  DMU_OT_DIRECTORY_CONTENTS    1.9M
      zroot      30               DMU_OT_DNODE     14M
      zroot      30 DMU_OT_PLAIN_FILE_CONTENTS    8.4M
      zroot       0           DMU_OT_DSL_PROPS    2.6M
```

显示按缓冲区划分的统计信息：

```sh,label=sh
# dbufstat -b
       pool  objset  object  level  blkid  offset  dbsize
      zroot      30   34466      1      0       0    128K
      zroot      30       0      0    292    4.6M     16K
      zroot      30   34466      0      8    128K     16K
      zroot       0       4      0      0       0    128K
```

显示每个 dnode 的指定字段：

```sh,label=sh
# dbufstat -d -f pool,object,objset,dsize,cached
```

显示按类型划分的统计信息，并以逗号分隔输出：

```sh,label=sh
# dbufstat -t -s ","
```

显示按缓冲区划分的扩展统计信息，并应用筛选条件：

```sh,label=sh
# dbufstat -bx -F dbc=1,pool=zroot
```

## 参考文献 {#参考文献}

zarcstat(1)、zfs(8)、zpool-iostat(8)

## 作者 {#作者}

本手册页由 Christos Longros `<chris.longros@gmail.com>` 编写。

2026 年 3 月 19 日  Debian
