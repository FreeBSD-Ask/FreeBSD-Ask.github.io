+++
title = "zarcstat(1)"
template = "page.html"
weight = 83
slug = "zarcstat-1"
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/zarcstat.1.md"
nav_key = "openzfs/man/1/zarcstat.1.md"
edit_path = "man/1/zarcstat.1.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "test-runner(1)", path = "@/openzfs/man/1/test-runner.1.md" }
next = { title = "zarcsummary(1)", path = "@/openzfs/man/1/zarcsummary.1.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zarcstat(1)\nzarcstat(1) 名称 — 报告 ZFS ARC 和 L2ARC 统计信息 概述 说明 将以类似 vmstat 的方式打印 ZFS ARC 和 L2ARC 的各种统计信息。 c ARC 目标大小 dh% 按需命中百分比 di% 按需 I/O 命中百分比 dm% 按需未命中百分比 ddh% 按需数据命中百分比 ddi% 按需数据 I/O 命中百分比 ddm% 按需数据未命中百分比 dmh% 按需元数据命中百分比 dmi% 按需元数据 I/O 命中百分比 dmm% 按需元数据未命中百分比 mfu MFU 列表每秒命中次数 mh% 元数据命中百分比 mi% 元数据 I/O 命中百分比 mm% 元数据未命中百分比 mru MRU 列表每秒命中次数 ph% 预取命中百分比 pi% 预取 I/O 命中百分比 pm% 预取未命中百分比 pdh% 预取数据命中百分比 pdi% 预取数据 I/O 命中百分比 pdm% 预取数据未命中百分比 pmh% 预取元数据命中百分比 pmi% 预取元数据 I/O 命中百分比 pmm% 预取元数据未命中百分比 dhit 每秒按需命中次数 dioh 每秒按需 I/O 命中次数 dmis 每秒按需未命中次数 ddhit 每秒按需数据命中次数 ddioh 每秒按需数据 I/O 命中次数 ddmis 每秒按需数据未命中次数 dmhit 每秒按需元数据命中次数 dmi\nzarcstat(1)\n名称\n概述\n说明\nc\ndh%\ndi%\ndm%\nddh%\nddi%\nddm%\ndmh%\ndmi%\ndmm%\nmfu\nmh%\nmi%\nmm%\nmru\nph%\npi%\npm%\npdh%\npdi%\npdm%\npmh%\npmi%\npmm%\ndhit\ndioh\ndmis\nddhit\nddioh\nddmis\ndmhit\ndmioh\ndmmis\nhit%\nhits\nioh%\niohs\nmfug\nmhit\nmioh\nmiss\nmmis\nmrug\nphit\npioh\npmis\npdhit\npdioh\npdmis\npmhit\npmioh\npmmis\nread\ntime\nsize\narcsz\nunc\ndread\nddread\ndmread\neskip\nmiss%\nmread\npread\npdread\npmread\nl2hit%\nl2hits\nl2miss\nl2read\nl2pref\nl2pref%\nl2mfu\nl2mfu%\nl2mru\nl2mru%\nl2data\nl2data%\nl2meta\nl2meta%\nl2size\nmtxmis\nl2bytes\nl2wbytes\nl2miss%\nl2asize\ncmpsz\ncmpsz%\novhsz\novhsz%\nbonsz\nbonsz%\ndnosz\ndnosz%\ndbusz\ndbusz%\nhdrsz\nhdrsz%\nl2hsz\nl2hsz%\nabdsz\nabdsz%\ndatatg\ndatatg%\ndatasz\ndatasz%\nmetatg\nmetatg%\nmetasz\nmetasz%\nanosz\nanosz%\nanoda\nanoda%\nanome\nanome%\nanoed\nanoed%\nanoem\nanoem%\nmfutg\nmfutg%\nmfudt\nmfudt%\nmfumt\nmfumt%\nmfusz\nmfusz%\nmfuda\nmfuda%\nmfume\nmfume%\nmfued\nmfued%\nmfuem\nmfuem%\nmfugsz\nmfugd\nmfugm\nmrutg\nmrutg%\nmrudt\nmrudt%\nmrumt\nmrumt%\nmrusz\nmrusz%\nmruda\nmruda%\nmrume\nmrume%\nmrued\nmrued%\nmruem\nmruem%\nmrugsz\nmrugd\nmrugm\nuncsz\nuncsz%\nuncda\nuncda%\nuncme\nuncme%\nunced\nunced%\nuncem\nuncem%\ngrow\nneed\nfree\navail\n选项\n`-a`\n`-f`\n`-h`\n`-o`\n`-p`\n`-s`\n`-x`\n`-v`\n操作数\ninterval\ncount\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zarcstat(1) {#zarcstat-1}


## 名称 {#名称}

`zarcstat` — 报告 ZFS ARC 和 L2ARC 统计信息

## 概述 {#概述}

```sh,label=sh
zarcstat [-havxp] [-f 字段[,字段…]] [-o 文件] [-s 字符串] [interval] [count]
```

## 说明 {#说明}

`zarcstat` 将以类似 vmstat 的方式打印 ZFS ARC 和 L2ARC 的各种统计信息。

### c {#c}

ARC 目标大小

### dh% {#dh}

按需命中百分比

### di% {#di}

按需 I/O 命中百分比

### dm% {#dm}

按需未命中百分比

### ddh% {#ddh}

按需数据命中百分比

### ddi% {#ddi}

按需数据 I/O 命中百分比

### ddm% {#ddm}

按需数据未命中百分比

### dmh% {#dmh}

按需元数据命中百分比

### dmi% {#dmi}

按需元数据 I/O 命中百分比

### dmm% {#dmm}

按需元数据未命中百分比

### mfu {#mfu}

MFU 列表每秒命中次数

### mh% {#mh}

元数据命中百分比

### mi% {#mi}

元数据 I/O 命中百分比

### mm% {#mm}

元数据未命中百分比

### mru {#mru}

MRU 列表每秒命中次数

### ph% {#ph}

预取命中百分比

### pi% {#pi}

预取 I/O 命中百分比

### pm% {#pm}

预取未命中百分比

### pdh% {#pdh}

预取数据命中百分比

### pdi% {#pdi}

预取数据 I/O 命中百分比

### pdm% {#pdm}

预取数据未命中百分比

### pmh% {#pmh}

预取元数据命中百分比

### pmi% {#pmi}

预取元数据 I/O 命中百分比

### pmm% {#pmm}

预取元数据未命中百分比

### dhit {#dhit}

每秒按需命中次数

### dioh {#dioh}

每秒按需 I/O 命中次数

### dmis {#dmis}

每秒按需未命中次数

### ddhit {#ddhit}

每秒按需数据命中次数

### ddioh {#ddioh}

每秒按需数据 I/O 命中次数

### ddmis {#ddmis}

每秒按需数据未命中次数

### dmhit {#dmhit}

每秒按需元数据命中次数

### dmioh {#dmioh}

每秒按需元数据 I/O 命中次数

### dmmis {#dmmis}

每秒按需元数据未命中次数

### hit% {#hit}

ARC 命中百分比

### hits {#hits}

每秒 ARC 命中次数

### ioh% {#ioh}

ARC I/O 命中百分比

### iohs {#iohs}

每秒 ARC I/O 命中次数

### mfug {#mfug}

每秒 MFU 幽灵列表命中次数

### mhit {#mhit}

每秒元数据命中次数

### mioh {#mioh}

每秒元数据 I/O 命中次数

### miss {#miss}

每秒 ARC 未命中次数

### mmis {#mmis}

每秒元数据未命中次数

### mrug {#mrug}

每秒 MRU 幽灵列表命中次数

### phit {#phit}

每秒预取命中次数

### pioh {#pioh}

每秒预取 I/O 命中次数

### pmis {#pmis}

每秒预取未命中次数

### pdhit {#pdhit}

每秒预取数据命中次数

### pdioh {#pdioh}

每秒预取数据 I/O 命中次数

### pdmis {#pdmis}

每秒预取数据未命中次数

### pmhit {#pmhit}

每秒预取元数据命中次数

### pmioh {#pmioh}

每秒预取元数据 I/O 命中次数

### pmmis {#pmmis}

每秒预取元数据未命中次数

### read {#read}

每秒 ARC 总访问次数

### time {#time}

当前时间

### size {#size}

ARC 大小

### arcsz {#arcsz}

size 的别名

### unc {#unc}

每秒未缓存列表命中次数

### dread {#dread}

每秒按需访问次数

### ddread {#ddread}

每秒按需数据访问次数

### dmread {#dmread}

每秒按需元数据访问次数

### eskip {#eskip}

每秒 evict_skip 次数

### miss% {#miss-1}

ARC 未命中百分比

### mread {#mread}

每秒元数据访问次数

### pread {#pread}

每秒预取访问次数

### pdread {#pdread}

每秒预取数据访问次数

### pmread {#pmread}

每秒预取元数据访问次数

### l2hit% {#l2hit}

L2ARC 访问命中百分比

### l2hits {#l2hits}

每秒 L2ARC 命中次数

### l2miss {#l2miss}

每秒 L2ARC 未命中次数

### l2read {#l2read}

每秒 L2ARC 总访问次数

### l2pref {#l2pref}

每秒 L2ARC 分配的预取大小

### l2pref% {#l2pref-1}

L2ARC 分配的预取大小百分比

### l2mfu {#l2mfu}

每秒 L2ARC MFU 分配大小

### l2mfu% {#l2mfu-1}

L2ARC MFU 分配大小百分比

### l2mru {#l2mru}

每秒 L2ARC MRU 分配大小

### l2mru% {#l2mru-1}

L2ARC MRU 分配大小百分比

### l2data {#l2data}

每秒 L2ARC 数据（缓冲内容）分配大小

### l2data% {#l2data-1}

L2ARC 数据（缓冲内容）分配大小百分比

### l2meta {#l2meta}

每秒 L2ARC 元数据（缓冲内容）分配大小

### l2meta% {#l2meta-1}

L2ARC 元数据（缓冲内容）分配大小百分比

### l2size {#l2size}

L2ARC 大小

### mtxmis {#mtxmis}

每秒互斥锁未命中次数

### l2bytes {#l2bytes}

每秒从 L2ARC 读取的字节数

### l2wbytes {#l2wbytes}

每秒写入到 L2ARC 的字节数

### l2miss% {#l2miss-1}

L2ARC 访问未命中百分比

### l2asize {#l2asize}

L2ARC 实际（压缩后）大小

### cmpsz {#cmpsz}

压缩大小

### cmpsz% {#cmpsz-1}

压缩大小百分比

### ovhsz {#ovhsz}

开销大小

### ovhsz% {#ovhsz-1}

开销大小百分比

### bonsz {#bonsz}

Bonus 大小

### bonsz% {#bonsz-1}

Bonus 大小百分比

### dnosz {#dnosz}

Dnode 大小

### dnosz% {#dnosz-1}

Dnode 大小百分比

### dbusz {#dbusz}

Dbuf 大小

### dbusz% {#dbusz-1}

Dbuf 大小百分比

### hdrsz {#hdrsz}

Header 大小

### hdrsz% {#hdrsz-1}

Header 大小百分比

### l2hsz {#l2hsz}

L2 header 大小

### l2hsz% {#l2hsz-1}

L2 header 大小百分比

### abdsz {#abdsz}

ABD 块浪费大小

### abdsz% {#abdsz-1}

ABD 块浪费大小百分比

### datatg {#datatg}

ARC 数据目标

### datatg% {#datatg-1}

ARC 数据目标百分比

### datasz {#datasz}

ARC 数据大小

### datasz% {#datasz-1}

ARC 数据大小百分比

### metatg {#metatg}

ARC 元数据目标

### metatg% {#metatg-1}

ARC 元数据目标百分比

### metasz {#metasz}

ARC 元数据大小

### metasz% {#metasz-1}

ARC 元数据大小百分比

### anosz {#anosz}

匿名大小

### anosz% {#anosz-1}

匿名大小百分比

### anoda {#anoda}

匿名数据大小

### anoda% {#anoda-1}

匿名数据大小百分比

### anome {#anome}

匿名元数据大小

### anome% {#anome-1}

匿名元数据大小百分比

### anoed {#anoed}

匿名可回收数据大小

### anoed% {#anoed-1}

匿名可回收数据大小百分比

### anoem {#anoem}

匿名可回收元数据大小

### anoem% {#anoem-1}

匿名可回收元数据大小百分比

### mfutg {#mfutg}

MFU 目标

### mfutg% {#mfutg-1}

MFU 目标百分比

### mfudt {#mfudt}

MFU 数据目标

### mfudt% {#mfudt-1}

MFU 数据目标百分比

### mfumt {#mfumt}

MFU 元数据目标

### mfumt% {#mfumt-1}

MFU 元数据目标百分比

### mfusz {#mfusz}

MFU 大小

### mfusz% {#mfusz-1}

MFU 大小百分比

### mfuda {#mfuda}

MFU 数据大小

### mfuda% {#mfuda-1}

MFU 数据大小百分比

### mfume {#mfume}

MFU 元数据大小

### mfume% {#mfume-1}

MFU 元数据大小百分比

### mfued {#mfued}

MFU 可回收数据大小

### mfued% {#mfued-1}

MFU 可回收数据大小百分比

### mfuem {#mfuem}

MFU 可回收元数据大小

### mfuem% {#mfuem-1}

MFU 可回收元数据大小百分比

### mfugsz {#mfugsz}

MFU ghost 大小

### mfugd {#mfugd}

MFU ghost 数据大小

### mfugm {#mfugm}

MFU ghost 元数据大小

### mrutg {#mrutg}

MRU 目标

### mrutg% {#mrutg-1}

MRU 目标百分比

### mrudt {#mrudt}

MRU 数据目标

### mrudt% {#mrudt-1}

MRU 数据目标百分比

### mrumt {#mrumt}

MRU 元数据目标

### mrumt% {#mrumt-1}

MRU 元数据目标百分比

### mrusz {#mrusz}

MRU 大小

### mrusz% {#mrusz-1}

MRU 大小百分比

### mruda {#mruda}

MRU 数据大小

### mruda% {#mruda-1}

MRU 数据大小百分比

### mrume {#mrume}

MRU 元数据大小

### mrume% {#mrume-1}

MRU 元数据大小百分比

### mrued {#mrued}

MRU 可回收数据大小

### mrued% {#mrued-1}

MRU 可回收数据大小百分比

### mruem {#mruem}

MRU 可回收元数据大小

### mruem% {#mruem-1}

MRU 可回收元数据大小百分比

### mrugsz {#mrugsz}

MRU ghost 大小

### mrugd {#mrugd}

MRU ghost 数据大小

### mrugm {#mrugm}

MRU ghost 元数据大小

### uncsz {#uncsz}

未缓存大小

### uncsz% {#uncsz-1}

未缓存大小百分比

### uncda {#uncda}

未缓存数据大小

### uncda% {#uncda-1}

未缓存数据大小百分比

### uncme {#uncme}

未缓存元数据大小

### uncme% {#uncme-1}

未缓存元数据大小百分比

### unced {#unced}

未缓存可回收数据大小

### unced% {#unced-1}

未缓存可回收数据大小百分比

### uncem {#uncem}

未缓存可回收元数据大小

### uncem% {#uncem-1}

未缓存可回收元数据大小百分比

### grow {#grow}

ARC 增长（grow）已禁用

### need {#need}

需要 ARC 回收

### free {#free}

ARC 理解的空闲内存量，包括页面缓存中可回收的内存。由于 ARC 尝试保持 avail 大于零，观察 avail 通常比 free 更有意义。

### avail {#avail}

ARC 理解的可用内存量，比 free 略少。可能暂时为负，此时 ARC 会减小目标大小 c。

## 选项 {#选项}

### `-a` {#a}

显示所有可能的统计信息。

### `-f` {#f}

仅显示指定字段。支持的统计字段见说明一节。

### `-h` {#h}

显示帮助信息。

### `-o` {#o}

将统计结果写入文件，而非标准输出。

### `-p` {#p}

禁用数值字段的自动缩放（用于原始、机器可解析的值）。

### `-s` {#s}

使用指定分隔符显示数据（默认值: 两个空格）。

### `-x` {#x}

显示扩展统计信息（等同于 `-f time,mfu,mru,mfug,mrug,eskip,mtxmis,dread,pread,read`）。

### `-v` {#v}

显示字段标题和定义。

## 操作数 {#操作数}

支持如下操作数：

### interval {#interval}

指定采样间隔（秒）。

### count {#count}

仅显示指定次数的报告。


2024 年 9 月 19 日 Debian

