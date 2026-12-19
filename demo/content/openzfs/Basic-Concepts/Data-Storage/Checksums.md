+++
title = "ZFS 的校验和及其用途"
template = "page.html"
weight = 66
date = 2026-10-20T19:18:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Basic-Concepts/Data-Storage/Checksums.md"
nav_key = "openzfs/Basic-Concepts/Data-Storage/Checksums"
edit_path = "Basic-Concepts/Data-Storage/Checksums.md"
updated = "2026-10-20T19:18:21+08:00"
prev = { title = "数据存储概述", path = "@/openzfs/Basic-Concepts/Data-Storage/_index.md" }
next = { title = "压缩", path = "@/openzfs/Basic-Concepts/Data-Storage/Compression.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "ZFS 的校验和及其用途\nZFS 的校验和及其用途 { zfs 的校验和及其用途} 端到端校验和是 ZFS 的核心特性，也是 ZFS 有别于其他 RAID 实现和文件系统的重要特性。端到端校验和的优势包括： 在从介质读取数据时检测数据损坏 借助经适当配置的池中的 RAID 保护或冗余副本，在可能的情况下自动修复检测为损坏的块（参见 ZFS 属性 ） 定期 scrub 可检查数据，以检测并修复潜在的介质退化（bit rot）以及来自其他来源的损坏 ZFS 复制流、 和 上的校验和确保接收的数据未被中间存储或传输机制损坏 校验和算法 { 校验和算法} 可以更改 ZFS 中数据集（文件系统或卷）的校验和算法。每个块使用的校验和算法都存储在块指针（元数据）中。块的校验和在写入时计算，因此更改算法仅影响修改后发生的写入操作。 可以通过设置属性 更改数据集的校验和算法： 校验和 是否适用于去重和 nopwrite？ 是否兼容其他 ZFS 实现？ 备注 on 见备注 是 对非去重数据集为 的简写，对去重数据集为 的简写 off 否 是 不要使用 fletcher2 否 是 Fletcher 校验和的已弃用实现，请使用 fletcher4 否 是 Fletcher 算法，也用于 流 sha256 是 是 去重数据集的默认值 noparity 否 是 不要使用 sha512 是 需要池特性 带盐的 目前不支持用于启动池上的任\nZFS 的校验和及其用途 {#zfs-的校验和及其用途}\n校验和算法 {#校验和算法}\n校验和加速器 {#校验和加速器}\n校验和微基准测试 {#校验和微基准测试}\n禁用校验和 {#禁用校验和}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# ZFS 的校验和及其用途 {#zfs-的校验和及其用途}

端到端校验和是 ZFS 的核心特性，也是 ZFS 有别于其他 RAID 实现和文件系统的重要特性。端到端校验和的优势包括：

* 在从介质读取数据时检测数据损坏
* 借助经适当配置的池中的 RAID 保护或冗余副本，在可能的情况下自动修复检测为损坏的块（参见 ZFS 属性 `copies`）
* 定期 scrub 可检查数据，以检测并修复潜在的介质退化（bit rot）以及来自其他来源的损坏
* ZFS 复制流、`zfs send` 和 `zfs receive` 上的校验和确保接收的数据未被中间存储或传输机制损坏

## 校验和算法 {#校验和算法}

可以更改 ZFS 中数据集（文件系统或卷）的校验和算法。每个块使用的校验和算法都存储在块指针（元数据）中。块的校验和在写入时计算，因此更改算法仅影响修改后发生的写入操作。

可以通过设置属性 `checksum` 更改数据集的校验和算法：

```sh,label=sh
zfs set checksum=sha256 pool_name/dataset_name
```

| 校验和    | 是否适用于去重和 nopwrite？ | 是否兼容其他 ZFS 实现？         | 备注                                                                                                                            |
| :-------- | :-------------------------- | :------------------------------ | :------------------------------------------------------------------------------------------------------------------------------ |
| on        | 见备注                      | 是                              | `on` 对非去重数据集为 `fletcher4` 的简写，对去重数据集为 `sha256` 的简写                                                        |
| off       | 否                          | 是                              | 不要使用 `off`                                                                                                                  |
| fletcher2 | 否                          | 是                              | Fletcher 校验和的已弃用实现，请使用 `fletcher4`                                                                                 |
| fletcher4 | 否                          | 是                              | Fletcher 算法，也用于 `zfs send` 流                                                                                             |
| sha256    | 是                          | 是                              | 去重数据集的默认值                                                                                                              |
| noparity  | 否                          | 是                              | 不要使用 `noparity`                                                                                                             |
| sha512    | 是                          | 需要池特性 `org.illumos:sha512` | 带盐的 `sha512` 目前不支持用于启动池上的任何文件系统                                                                            |
| skein     | 是                          | 需要池特性 `org.illumos:skein`  | 带盐的 `skein` 目前不支持用于启动池上的任何文件系统                                                                             |
| edonr     | 见备注                      | 需要池特性 `org.illumos:edonr`  | 带盐的 `edonr` 目前不支持用于启动池上的任何文件系统。为了谨慎起见，Edon-R 在与去重一起使用时需要验证，因此会自动使用 `verify`。 |
| blake3    | 是                          | 需要池特性 `org.openzfs:blake3` | 带盐的 `blake3` 目前不支持用于启动池上的任何文件系统                                                                            |

## 校验和加速器 {#校验和加速器}

ZFS 能够将校验和操作卸载到 Intel QuickAssist Technology (QAT) 适配器上。

## 校验和微基准测试 {#校验和微基准测试}

某些 ZFS 功能在加载 `zfs.ko` 内核模块时会使用微基准测试来确定校验和的最优算法。微基准测试的结果可以在 `/proc/spl/kstat/zfs` 目录中观察到。获胜算法会被报告为“最快”，并成为默认值。可以通过设置 ZFS 模块参数来覆盖默认值。

| 校验和    | 结果文件名                             | `zfs` 模块参数                                          |
| :-------- | :------------------------------------- | :------------------------------------------------------ |
| Fletcher4 | `/proc/spl/kstat/zfs/fletcher_4_bench` | `zfs_fletcher_4_impl`                                   |
| 其他全部  | `/proc/spl/kstat/zfs/chksum_bench`     | `zfs_blake3_impl`、`zfs_sha256_impl`、`zfs_sha512_impl` |

## 禁用校验和 {#禁用校验和}

虽然为了提升 CPU 性能而禁用校验和可能很有诱惑力，但 ZFS 社区普遍认为这是极其不明智的做法。请不要禁用校验和。
