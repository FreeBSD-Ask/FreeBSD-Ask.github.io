+++
title = "zilstat(1)"
template = "page.html"
weight = 86
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/zilstat.1.md"
nav_key = "openzfs/man/1/zilstat.1"
edit_path = "man/1/zilstat.1.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "zhack(1)", path = "@/openzfs/man/1/zhack.1.md" }
next = { title = "ztest(1)", path = "@/openzfs/man/1/ztest.1.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "zilstat(1)\nzilstat(1) { zilstat 1} 名称 { 名称} — 报告 ZFS 意图日志（Intent Log）统计信息 概述 { 概述} 说明 { 说明} 将显示 ZFS 意图日志（ZFS Intent Log，ZIL）的统计信息。ZIL 用于记录同步写操作，如果系统在这些写入提交到主存储池之前崩溃，则在池导入时会重放这些日志。 在默认情况下，将显示全局 ZIL 统计信息。如果指定了存储池或数据集，则显示每个数据集的统计信息。 如果指定了间隔，输出会每隔指定秒数重复一次，显示自上一次采样以来的变化值。未指定间隔时，显示累积值。 可用的字段如下： time { time} 当前时间 pool { pool} 存储池名称 ds { ds} 数据集名称 obj { obj} 对象集 ID cc { cc} 提交次数 cwc { cwc} 提交写入器次数 cec { cec} 提交错误次数 csc { csc} 提交阻塞次数 cSc { csc 1} 提交挂起次数 cCc { ccc} 提交崩溃次数 ic { ic} 事务内计数 iic { iic} 间接事务内计数 iib { iib} 间接事务内字节数 icc { icc} 复制事务内计数 icb { icb} 复制事务内字节数 inc { inc} 需要复制事务内计数 inb { inb} 需要复制事务内字节数 idc { id\nzilstat(1) {#zilstat-1}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\ntime {#time}\npool {#pool}\nds {#ds}\nobj {#obj}\ncc {#cc}\ncwc {#cwc}\ncec {#cec}\ncsc {#csc}\ncSc {#csc-1}\ncCc {#ccc}\nic {#ic}\niic {#iic}\niib {#iib}\nicc {#icc}\nicb {#icb}\ninc {#inc}\ninb {#inb}\nidc {#idc}\nidb {#idb}\niwc {#iwc}\niwb {#iwb}\nimnc {#imnc}\nimnb {#imnb}\nimnw {#imnw}\nimna {#imna}\nimsc {#imsc}\nimsb {#imsb}\nimsw {#imsw}\nimsa {#imsa}\nimc {#imc}\nimb {#imb}\nimw {#imw}\nima {#ima}\nse% {#se}\nsen% {#sen}\nses% {#ses}\nte% {#te}\nten% {#ten}\ntes% {#tes}\n选项 {#选项}\n`-h` {#h}\n`-a` {#a}\n`-d dataset` {#d-dataset}\n`-f field` {#f-field}\n`-i interval` {#i-interval}\n`-p pool` {#p-pool}\n`-s separator` {#s-separator}\n`-v` {#v}\n环境 {#环境}\nLinux {#linux}\nFreeBSD {#freebsd}\n参考文献 {#参考文献}\n作者 {#作者}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zilstat(1) {#zilstat-1}



## 名称 {#名称}

`zilstat` — 报告 ZFS 意图日志（Intent Log）统计信息

## 概述 {#概述}

```sh,label=sh
zilstat [-v] [-a|-p 存储池|-d 数据集[,数据集…]] [-f 字段[,字段…]] [-s 分隔符] [-i 间隔]
```

## 说明 {#说明}

`zilstat` 将显示 ZFS 意图日志（ZFS Intent Log，ZIL）的统计信息。ZIL 用于记录同步写操作，如果系统在这些写入提交到主存储池之前崩溃，则在池导入时会重放这些日志。

在默认情况下，将显示全局 ZIL 统计信息。如果指定了存储池或数据集，则显示每个数据集的统计信息。

如果指定了间隔，输出会每隔指定秒数重复一次，显示自上一次采样以来的变化值。未指定间隔时，显示累积值。

可用的字段如下：

### time {#time}

当前时间

### pool {#pool}

存储池名称

### ds {#ds}

数据集名称

### obj {#obj}

对象集 ID

### cc {#cc}

提交次数

### cwc {#cwc}

提交写入器次数

### cec {#cec}

提交错误次数

### csc {#csc}

提交阻塞次数

### cSc {#csc-1}

提交挂起次数

### cCc {#ccc}

提交崩溃次数

### ic {#ic}

事务内计数

### iic {#iic}

间接事务内计数

### iib {#iib}

间接事务内字节数

### icc {#icc}

复制事务内计数

### icb {#icb}

复制事务内字节数

### inc {#inc}

需要复制事务内计数

### inb {#inb}

需要复制事务内字节数

### idc {#idc}

直接（复制 + 需要复制）计数

### idb {#idb}

直接（复制 + 需要复制）字节数

### iwc {#iwc}

总写入次数（间接 + 直接）


### iwb {#iwb}

总写入字节数（间接 + 直接）

### imnc {#imnc}

普通 metaslab 数量

### imnb {#imnb}

普通 metaslab 字节数

### imnw {#imnw}

普通 metaslab 写入字节数

### imna {#imna}

普通 metaslab 分配字节数

### imsc {#imsc}

SLOG metaslab 数量

### imsb {#imsb}

SLOG metaslab 字节数

### imsw {#imsw}

SLOG metaslab 写入字节数

### imsa {#imsa}

SLOG metaslab 分配字节数

### imc {#imc}

总 metaslab 数量（普通 + SLOG）

### imb {#imb}

总 metaslab 字节数（普通 + SLOG）

### imw {#imw}

总 metaslab 写入字节数（普通 + SLOG）

### ima {#ima}

总 metaslab 分配字节数（普通 + SLOG）

### se% {#se}

空间效率百分比（字节 / 分配）

### sen% {#sen}

普通空间效率百分比

### ses% {#ses}

SLOG 空间效率百分比

### te% {#te}

总效率百分比（字节 / 写入）

### ten% {#ten}

普通总效率百分比

### tes% {#tes}

SLOG 总效率百分比

## 选项 {#选项}

### `-h` {#h}

显示帮助信息。

### `-a` {#a}

打印所有存储池中所有数据集的统计信息。

### `-d dataset` {#d-dataset}

打印指定数据集的统计信息。可以通过逗号分隔提供多个数据集。

### `-f field` {#f-field}

仅显示指定字段。可以通过逗号分隔提供多个字段。可用字段请参见说明。

### `-i interval` {#i-interval}

每隔“间隔”秒打印一次统计信息。数值报告速率为每秒一次。

### `-p pool` {#p-pool}

打印指定存储池中所有数据集的统计信息。

### `-s separator` {#s-separator}

用自定义字符串替换默认字段分隔符（两个空格）。

### `-v` {#v}

列出所有可用字段标题及其定义。

## 环境 {#环境}

### Linux {#linux}

将从 `/proc/spl/kstat/zfs/zil` 读取全局统计信息，从 `/proc/spl/kstat/zfs/pool/` 下的 objset 文件读取单个存储池统计信息。

### FreeBSD {#freebsd}

通过 sysctl(8) 从 `kstat.zfs` 树中读取统计信息。

## 参考文献 {#参考文献}

zarcstat(1)、zpool-status(8)

## 作者 {#作者}

本手册页由 Christos Longros `<chris.longros@gmail.com>` 编写。


2026 年 3 月 9 日 Debian
