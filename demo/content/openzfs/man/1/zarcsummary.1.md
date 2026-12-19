+++
title = "zarcsummary(1)"
template = "page.html"
weight = 84
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/zarcsummary.1.md"
nav_key = "openzfs/man/1/zarcsummary.1"
edit_path = "man/1/zarcsummary.1.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "zarcstat(1)", path = "@/openzfs/man/1/zarcstat.1.md" }
next = { title = "zhack(1)", path = "@/openzfs/man/1/zhack.1.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 166, 257]
critical_text = "zarcsummary(1)\nzarcsummary(1) { zarcsummary 1} 名称 { 名称} — 打印 ZFS ARC 和子系统统计信息 概述 { 概述} 说明 { 说明} 从正在运行的内核收集统计信息，并打印一份易于阅读的报告，说明 ZFS 自适应替换缓存（Adaptive Replacement Cache，ARC）及若干相关子系统的状态。输出是某一时刻的快照；如需周期性采样，请改用 zarcstat(1)。 不带参数调用时， 会依次打印所有小节。使用 选项可以选择单个小节。 报告分为以下小节： arc { arc} 当前与目标的 ARC 大小、最近使用（Most Recently Used，MRU）列表与最常使用（Most Frequently Used，MFU）列表之间的划分、总体命中率与未命中率、压缩节省量，以及 ARC 是否正承受内存压力。 archits { archits} 从按需读取与预取、数据与元数据两个维度划分的 ARC 命中与未命中明细。 dmu { dmu} 数据管理单元预测性预取器的统计信息，包括流的命中次数、未命中次数，以及在当前流之前和之后发出的 I/O。 l2arc { l2arc} 附加到已导入存储池的任何缓存设备的二级 ARC 统计信息。仅当存在 L2ARC 设备时才显示此小节，内容涵盖读取和写入的字节数、命中率以及淘汰活动。 spl { spl} Sol\nzarcsummary(1) {#zarcsummary-1}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\narc {#arc}\narchits {#archits}\ndmu {#dmu}\nl2arc {#l2arc}\nspl {#spl}\ntunables {#tunables}\nzil {#zil}\n选项 {#选项}\n`-a`、`--alternate` {#a、-alternate}\n`-d`、`--description` {#d、-description}\n`-h`、`--help` {#h、-help}\n`-g`、`--graph` {#g、-graph}\n`-p page`、`--page page` {#p-page、-page-page}\n`-r`、`--raw` {#r、-raw}\n`-s section`、`--section section` {#s-section、-section-section}\n环境 {#环境}\nLinux {#linux}\nFreeBSD {#freebsd}\n退出状态 {#退出状态}\n示例 {#示例}\nzarcsummary\nzarcsummary -s arc\nzarcsummary -g\nzarcsummary -r | grep hit\nzarcsummary -d -s tunables\n参考文献 {#参考文献}\n历史 {#历史}\n作者 {#作者}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zarcsummary(1) {#zarcsummary-1}

## 名称 {#名称}

`zarcsummary` — 打印 ZFS ARC 和子系统统计信息

## 概述 {#概述}

```sh,label=sh
zarcsummary [-adghr] [-p 页] [-s 小节]
```

## 说明 {#说明}

`zarcsummary` 从正在运行的内核收集统计信息，并打印一份易于阅读的报告，说明 ZFS 自适应替换缓存（Adaptive Replacement Cache，ARC）及若干相关子系统的状态。输出是某一时刻的快照；如需周期性采样，请改用 zarcstat(1)。

不带参数调用时，`zarcsummary` 会依次打印所有小节。使用 `-s` 选项可以选择单个小节。

报告分为以下小节：

### arc {#arc}

当前与目标的 ARC 大小、最近使用（Most Recently Used，MRU）列表与最常使用（Most Frequently Used，MFU）列表之间的划分、总体命中率与未命中率、压缩节省量，以及 ARC 是否正承受内存压力。

### archits {#archits}

从按需读取与预取、数据与元数据两个维度划分的 ARC 命中与未命中明细。

### dmu {#dmu}

数据管理单元预测性预取器的统计信息，包括流的命中次数、未命中次数，以及在当前流之前和之后发出的 I/O。

### l2arc {#l2arc}

附加到已导入存储池的任何缓存设备的二级 ARC 统计信息。仅当存在 L2ARC 设备时才显示此小节，内容涵盖读取和写入的字节数、命中率以及淘汰活动。

### spl {#spl}

Solaris 移植层（Solaris Porting Layer）内存分配器的统计信息。此小节仅在 Linux 上可用。

### tunables {#tunables}

控制 ARC 行为的内核可调参数的当前值，包括 `zfs_arc_max` 和 `zfs_arc_min`。将此小节与 `-d` 结合使用，会为每个可调参数附加简要说明。

### zil {#zil}

ZFS 意图日志的统计信息：提交的事务计数、发往稳定存储的刷新请求，以及普通 vdev 与任何独立日志（SLOG）设备之间的字节级划分。

## 选项 {#选项}

### `-a`、`--alternate` {#a、-alternate}

为 tunables 和 SPL 小节使用替代布局。

### `-d`、`--description` {#d、-description}

在每个可调参数和 SPL 条目旁打印简短说明。

### `-h`、`--help` {#h、-help}

显示帮助信息。

### `-g`、`--graph` {#g、-graph}

打印当前 ARC 使用情况的 ASCII 图表并退出。

### `-p page`、`--page page` {#p-page、-page-page}

按旧版页码打印小节。 **不推荐使用** ；请改用 `-s`。

### `-r`、`--raw` {#r、-raw}

以最少的格式化输出所有可用数据。

### `-s section`、`--section section` {#s-section、-section-section}

仅打印指定名称的小节。有效的小节名称列表见“说明”一节。

## 环境 {#环境}

### Linux {#linux}

统计信息读取自 `/proc/spl/kstat/zfs/`。

### FreeBSD {#freebsd}

统计信息通过 sysctl(3) 从 `vfs.zfs` 和 `kstat.zfs.misc` 树中读取。必须安装 `py-sysctl` 包，`zarcsummary` 才能正常工作。

## 退出状态 {#退出状态}

`zarcsummary` 成功时退出状态为 0，出错时大于 0。

## 示例 {#示例}

打印完整报告：

```sh,label=sh
# zarcsummary
```

仅显示 ARC 大小和命中率信息：

```sh,label=sh
# zarcsummary -s arc
```

以可视化方式概览 ARC 的健康状况：

```sh,label=sh
# zarcsummary -g
```

搜索所有包含 “hit” 的统计信息：

```sh,label=sh
# zarcsummary -r | grep hit
```

查看所有可调参数及其说明：

```sh,label=sh
# zarcsummary -d -s tunables
```

## 参考文献 {#参考文献}

zarcstat(1)、zpool-status(8)

## 历史 {#历史}

`zarcsummary` 最初是名为 `arc_summary` 的 Perl 脚本，由 Ben Rockwood 于 2008 年为 Solaris 编写。Martin Matuska 于 2010 年将其移植到 FreeBSD，随后由 Jason J. Hellenthal 接手维护。Scot W. Stevenson 于 2017 年贡献了用 Python 3 完成的彻底重写，引入了 `-g`、`-r`、`-s` 选项以及基于小节的输出布局。2025 年，为与 OpenZFS 的命令命名约定保持一致，该工具由 `arc_summary` 更名为 `zarcsummary`。

## 作者 {#作者}

本手册页由 Christos Longros `<chris.longros@gmail.com>` 编写。

2026 年 3 月 14 日  Debian
