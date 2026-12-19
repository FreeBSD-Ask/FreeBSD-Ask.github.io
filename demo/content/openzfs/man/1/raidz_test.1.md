+++
title = "raidz_test(1)"
template = "page.html"
weight = 81
date = 2026-10-20T20:34:13+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/1/raidz_test.1.md"
nav_key = "openzfs/man/1/raidz_test.1"
edit_path = "man/1/raidz_test.1.md"
updated = "2026-10-20T20:34:13+08:00"
prev = { title = "dbufstat(1)", path = "@/openzfs/man/1/dbufstat.1.md" }
next = { title = "test-runner(1)", path = "@/openzfs/man/1/test-runner.1.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "raidz_test(1)\nraidz test(1) { raidz test 1} 名称 { 名称} — RAIDZ 实现验证与基准测试工具 概述 { 概述} 说明 { 说明} 该工具旨在运行所有受支持的 RAIDZ 实现并验证所有方法的结果。它还包含参数扫描选项，可验证影响 RAID Z 块的所有参数（如 ashift 大小、数据偏移、数据大小等）。该工具还支持使用 选项进行的基准测试模式。 选项 { 选项} { h} 打印帮助摘要。 ashift（默认值: ） { a ashift 默认值 9} 设置 ashift 值。 zio off shift（默认值: ） { o zio off shift 默认值 0} 每个 RAID Z 块的 ZIO 偏移量。实际偏移量为 。 raidz data disks（默认值: ） { d raidz data disks 默认值 8} RAID Z 数据盘数量。额外的磁盘将用于奇偶校验。 zio size shift（默认值: ） { s zio size shift 默认值 19} RAID Z 块的数据大小。实际大小为 。 reflow offset（默认值: ） { r reflow offset 默认值 uint max} 设置 RAID Z 扩展偏移。扩展的 RAID Z 映射分配函数会根据此值生成不同的映射配置。 （Sweep） { s sweep} \nraidz_test(1) {#raidz-test-1}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n`-h` {#h}\n`-a` ashift（默认值: `9`） {#a-ashift-默认值-9}\n`-o` zio_off_shift（默认值: `0`） {#o-zio-off-shift-默认值-0}\n`-d` raidz_data_disks（默认值: `8`） {#d-raidz-data-disks-默认值-8}\n`-s` zio_size_shift（默认值: `19`） {#s-zio-size-shift-默认值-19}\n`-r` reflow_offset（默认值: `uint max`） {#r-reflow-offset-默认值-uint-max}\n`-S`（Sweep） {#s-sweep}\n`-t`（Timeout） {#t-timeout}\n`-B`（Benchmark） {#b-benchmark}\n`-e`（Expansion） {#e-expansion}\n`-v`（Verbose） {#v-verbose}\n`-T`（Test the test） {#t-test-the-test}\n`-D`（Debug） {#d-debug}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# raidz_test(1) {#raidz-test-1}

## 名称 {#名称}

`raidz_test` — RAIDZ 实现验证与基准测试工具

## 概述 {#概述}

```sh,label=sh
raidz_test [-StBevTD] [-a 对齐位数 (ashift)] [-o ZIO 偏移量 (zio_off_shift)] [-d RAIDZ 数据盘数量 (raidz_data_disks)] [-s ZIO 大小偏移 (zio_size_shift)] [-r 扩展偏移 (reflow_offset)]
```

## 说明 {#说明}

该工具旨在运行所有受支持的 RAIDZ 实现并验证所有方法的结果。它还包含参数扫描选项，可验证影响 RAID-Z 块的所有参数（如 ashift 大小、数据偏移、数据大小等）。该工具还支持使用 `-B` 选项进行的基准测试模式。

## 选项 {#选项}

### `-h` {#h}

打印帮助摘要。

### `-a` ashift（默认值: `9`） {#a-ashift-默认值-9}

设置 ashift 值。

### `-o` zio_off_shift（默认值: `0`） {#o-zio-off-shift-默认值-0}

每个 RAID-Z 块的 ZIO 偏移量。实际偏移量为 `2^zio_off_shift`。

### `-d` raidz_data_disks（默认值: `8`） {#d-raidz-data-disks-默认值-8}

RAID-Z 数据盘数量。额外的磁盘将用于奇偶校验。

### `-s` zio_size_shift（默认值: `19`） {#s-zio-size-shift-默认值-19}

RAID-Z 块的数据大小。实际大小为 `2^zio_size_shift`。

### `-r` reflow_offset（默认值: `uint max`） {#r-reflow-offset-默认值-uint-max}

设置 RAID-Z 扩展偏移。扩展的 RAID-Z 映射分配函数会根据此值生成不同的映射配置。

### `-S`（Sweep） {#s-sweep}

在验证 RAID-Z 实现的同时扫描参数空间。此选项会遍历 `-aods` 选项的大部分有效值，运行时间较长。

### `-t`（Timeout） {#t-timeout}

扫描测试的总时间（秒）。实际运行时间可能更长。

### `-B`（Benchmark） {#b-benchmark}

对所有实现进行基于单盘数据大小递增的基准测试，结果以每盘吞吐量（MiB/s）表示。

### `-e`（Expansion） {#e-expansion}

使用扩展的 RAID-Z 映射分配函数。

### `-v`（Verbose） {#v-verbose}

增加输出详细程度。

### `-T`（Test the test） {#t-test-the-test}

调试选项：使所有测试失败，用于检查测试是否能正确验证位精确性。

### `-D`（Debug） {#d-debug}

调试选项：在收到 SIGSEGV 或 SIGABRT 信号时附加 gdb 调试器。

## 参考文献 {#参考文献}

ztest(1)

2021 年 5 月 26 日 Debian
