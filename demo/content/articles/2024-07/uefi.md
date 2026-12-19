+++
title = "使用 BIOS 引导和 UEFI 引导的 GPT 分区的区别和制作方法"
template = "page.html"
weight = 66
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/uefi.md"
nav_key = "articles/2024-07/uefi"
edit_path = "2024-07/uefi.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "如何在 FreeBSD 中指定 CPU 类型", path = "@/articles/2024-07/cpu.md" }
next = { title = "通过替换 ZFS 镜像池中的磁盘来扩容", path = "@/articles/2024-07/disk.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 42, 59, 257]
critical_text = "使用 BIOS 引导和 UEFI 引导的 GPT 分区的区别和制作方法\n使用 BIOS 引导和 UEFI 引导的 GPT 分区的区别和制作方法 { 使用 bios 引导和 uefi 引导的 gpt 分区的区别和制作方法} 原文：BIOS ブートと UEFI ブートで GPT パーティションの 違 いと 作 り 方 作者：重村法克 2020 11 11 在当前的 FreeBSD 中，不论磁盘大小，分区几乎都可以说只有 GPT（GUID 分区表）一个选择。然而，所谓的“BIOS 启动”和“UEFI 启动”，分区配置会有所不同 [1]。下面说明两者的区别，并给出可以正常启动的分区配置示例。 前提条件 { 前提条件} 这里假设操作的是 SATA 磁盘，设备名写作 。若是 SAS/USB 磁盘，请把设备名读作 ；NVMe 磁盘为 ，eMMC 磁盘为 （ 为大于等于 0 的整数）。 通用操作 { 通用操作} 既然是 GPT 分区，无论哪种步骤，都有一条必须执行的命令 [2]： 为了简化讨论，假设我们分配了以下分区： 设备名 分区类型 用途 ada0p1 freebsd boot 或 efi 启动分区 ada0p2 freebsd ufs [3] FreeBSD 分区 ada0p3 freebsd swap 交换分区 在本讨论中， 和 走的是同样的通用步骤，也就是执行下面这些“眼下并没有什么实际用处”的命令 4[6]： 在 BIOS 启动情况下 { 在 bios 启\n使用 BIOS 引导和 UEFI 引导的 GPT 分区的区别和制作方法 {#使用-bios-引导和-uefi-引导的-gpt-分区的区别和制作方法}\n前提条件 {#前提条件}\n通用操作 {#通用操作}\n在 BIOS 启动情况下 {#在-bios-启动情况下}\n在 UEFI 启动情况下 {#在-uefi-启动情况下}\n常见问题与解答 {#常见问题与解答}\n问：为什么与 [Bootable UEFI memory stick or Hard Disk](https://wiki.freebsd.org/UEFI#Bootable_UEFI_memory_stick_or_Hard_Disk) 上的步骤不同？ {#问-为什么与-bootable-uefi-memory-stick-or-hard-disk-上的步骤不同}\n问：查了各种资料，把 `/boot/boot1.efifat` 写入分区似乎有很多种步骤，到底哪种才对？ {#问-查了各种资料-把-boot-boot1-efifat-写入分区似乎有很多种步骤-到底哪种才对}\n问：在操作系统更新时，是否需要更新启动分区？ {#问-在操作系统更新时-是否需要更新启动分区}\n问：如果分区号不是 1，那么是否可以随意设置？ {#问-如果分区号不是-1-那么是否可以随意设置}\n问：我们使用的是 GPT 分区，为什么还要管 MBR？ {#问-我们使用的是-gpt-分区-为什么还要管-mbr}\n问：我不确定系统是 UEFI 启动还是 BIOS 启动，怎么确定？ {#问-我不确定系统是-uefi-启动还是-bios-启动-怎么确定}\n【附录】启动加载器更新 {#【附录】启动加载器更新}\nBIOS 启动情况下 {#bios-启动情况下}\nUEFI 启动的情况 {#uefi-启动的情况}\nDevice    Mountpoint FStype  Options Dump Pass #\n参考文献 {#参考文献}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 使用 BIOS 引导和 UEFI 引导的 GPT 分区的区别和制作方法 {#使用-bios-引导和-uefi-引导的-gpt-分区的区别和制作方法}

- 原文：[BIOS ブートと UEFI ブートで GPT パーティションの 違 いと 作 り 方](https://qiita.com/nanorkyo/items/429d7382a418b38de4d3)
- 作者：重村法克
- 2020-11-11

在当前的 FreeBSD 中，不论磁盘大小，分区几乎都可以说只有 GPT（GUID 分区表）一个选择。然而，所谓的“BIOS 启动”和“UEFI 启动”，分区配置会有所不同 [1]。下面说明两者的区别，并给出可以正常启动的分区配置示例。

## 前提条件 {#前提条件}

这里假设操作的是 SATA 磁盘，设备名写作 `/dev/ada0`。若是 SAS/USB 磁盘，请把设备名读作 `dan`；NVMe 磁盘为 `nvdn`，eMMC 磁盘为 `mmcsdn`（`n` 为大于等于 0 的整数）。

## 通用操作 {#通用操作}

既然是 GPT 分区，无论哪种步骤，都有一条必须执行的命令 [2]：

```sh,label=sh
gpart create -s GPT ada0
```

为了简化讨论，假设我们分配了以下分区：

| 设备名    | 分区类型               | 用途         |
| ------ | ------------------ | ---------- |
| ada0p1 | freebsd-boot 或 efi | 启动分区       |
| ada0p2 | freebsd-ufs [3]        | FreeBSD 分区 |
| ada0p3 | freebsd-swap       | 交换分区       |

在本讨论中，`ada0p2` 和 `ada0p3` 走的是同样的通用步骤，也就是执行下面这些“眼下并没有什么实际用处”的命令 [4][5][6]：

```sh,label=sh
gpart add -t freebsd-ufs  ada0
gpart add -t freebsd-swap ada0
```

## 在 BIOS 启动情况下 {#在-bios-启动情况下}

```sh,label=sh
gpart add -t freebsd-boot -b 40 -s 984  ada0
```

- 我们为启动分区定义了 freebsd-boot 类型。如果不是 freebsd-boot，引导加载器将无法发现该分区。
- 起始位置（`-b`）设为第 40 扇区（LBA 40）。

  - GPT 表头大小为 34 扇区 [7]，但在支持 4KiB 扇区的磁盘上，起始扇区位置会被舍入到 8 的倍数。
  - 最近 GPT 表头大小似乎变成了 40 扇区（从哪个版本开始尚未确认）。
- 分区大小（`-s`）我个人推荐 984 扇区。

  - 这样可以确保下一分区（freebsd-ufs）从 512KiB 边界开始 [8]。
  - 由于引导加载器的限制，分区大小必须小于 545KiB（这里的大小是 492KiB）。
  - 因此，既没有缩小的必要，也没有继续扩大的余地。

```sh,label=sh
gpart bootcode -b /boot/pmbr -p /boot/gptboot    -i 1 ada0
        或者
gpart bootcode -b /boot/pmbr -p /boot/gptzfsboot -i 1 ada0
```

以上步骤完成后，引导加载器就安装好了。引导加载器会查找 FreeBSD 分区 [9][10]，再把控制权交给 `/boot/loader` 或 `/boot/zfsloader`。

## 在 UEFI 启动情况下 {#在-uefi-启动情况下}

```sh,label=sh
gpart add -t efi -b 40 -s 409560 ada0
```

- 我们为启动分区定义了 efi 类型。如果不是 efi，UEFI 将无法发现该分区。
- 起始位置（`-b`）设为第 40 扇区（LBA 40）。

  - GPT 表头的大小为 34 扇区 [7]，但在支持 4KiB 扇区的磁盘上，起始扇区位置会被舍入到 8 的倍数。
  - 最近 GPT 表头大小似乎变成了 40 扇区（从哪个版本开始尚未确认）。
- 分区大小（`-s`）建议设置为 409560 扇区。

  - 这个设置确保下一个分区（freebsd-ufs）从 200MiB 边界开始。
  - 严格来说，该分区比 200MiB 略小（少 40 扇区，即 20KB），不过算是误差。
  - 目前，11.2-R 的启动分区（`/boot/boot1.efifat`）大小为 800KiB。
  - 在 10.4-R 或 11.1-R 中，推荐为该分区留出 200MiB，这是为了兼顾与其他操作系统（如 macOS）的兼容性；如果只启动 FreeBSD，目前 800KiB 也没有问题。
  - [bsdinstall: 增加 EFI 分区大小至 200MB](https://reviews.freebsd.org/D6935) 的讨论中提到，还需要为固件更新工具之类的 EFI 应用程序留出空间，所以 800KiB 显然太小了。

```sh,label=sh
newfs_msdos -F 32 -c 1 -L EFISYS /dev/ada0p1
mount -t msdosfs /dev/ada0p1 /mnt
mkdir -p /mnt/EFI/BOOT
cp /boot/loader.efi /mnt/EFI/BOOT/BOOTX64.efi
umount /mnt
        或者
gpart bootcode -p /boot/boot1.efifat -i 1 ada0
```

完成上述步骤后，启动加载器就安装好了。启动加载器会查找 FreeBSD 分区，然后继续启动过程。

## 常见问题与解答 {#常见问题与解答}

### 问：为什么与 [Bootable UEFI memory stick or Hard Disk](https://wiki.freebsd.org/UEFI#Bootable_UEFI_memory_stick_or_Hard_Disk) 上的步骤不同？ {#问-为什么与-bootable-uefi-memory-stick-or-hard-disk-上的步骤不同}

答：没问题，完全没问题。时代已经追上我了。

### 问：查了各种资料，把 `/boot/boot1.efifat` 写入分区似乎有很多种步骤，到底哪种才对？ {#问-查了各种资料-把-boot-boot1-efifat-写入分区似乎有很多种步骤-到底哪种才对}

答：没问题，哪种方法都行。但哪种方法我都不推荐。

`/boot/boot1.efifat` 实际上是分区镜像本身。极端地说，可以认为是 `dd if=/dev/ada0p1 of=/boot/boot1.efifat` 的结果。实际构建时也会做类似的操作。

因此，无论是使用 dd(8) 还是 gpart(8) 写入都没问题，但显然，gpart(8) 是更聪明的选择。

不过，最好别用 `/boot/boot1.efifat`。前面提到过要把分区扩到 200MiB，而用了它，这 200MiB 里只有 800KiB 能访问。

好不容易留出 200MiB，EFI 应用程序却完全无法运行。

全新安装没问题，但更新时，这套步骤会删得比需要的多。

### 问：在操作系统更新时，是否需要更新启动分区？ {#问-在操作系统更新时-是否需要更新启动分区}

答：并非每次都需要，但有时需要，具体情况如下：

1. **从 UFS 启动**时，UFS 格式本身比较稳定，启动加载器代码通常不会变化，所以几乎不会出问题。真有问题，大概也就是 UFS1→UFS2 的时候。因此即便没有更新启动分区，也不会出问题，或者问题不会被发现。
2. **从 ZFS 启动**时，ZFS 格式本身不稳定，启动加载器代码会变化。因此必须定期维护启动分区，否则可能无法启动。关于这一点，`/usr/src/UPDATING` 中的 `ZFS notes` 写道：“升级用于启动的 ZFS 池版本时，务必更新启动加载器。”

因此，除了更新步骤外，更新启动加载器的步骤也应纳入操作流程。

freebsd-boot 分区可以用 `gpart bootcode -p` 命令覆盖；EFI 分区则需要先挂载，再用 `cp` 覆盖（[后续说明](https://qiita.com/nanorkyo/items/429d7382a418b38de4d3#%E4%BB%98%E9%8C%B2%E3%83%96%E3%83%BC%E3%83%88%E3%83%AD%E3%83%BC%E3%83%80%E3%83%BC%E3%81%AE%E6%9B%B4%E6%96%B0)）。

### 问：如果分区号不是 1，那么是否可以随意设置？ {#问-如果分区号不是-1-那么是否可以随意设置}

答：不行，最好不要这样做。

由于 MBR 存在 2TiB 的限制，如果把启动分区放在靠后的位置，BIOS 可能找不到启动加载器（freebsd-boot）。

另外，分区号和分区顺序一旦对不上，管理起来肯定很麻烦。

### 问：我们使用的是 GPT 分区，为什么还要管 MBR？ {#问-我们使用的是-gpt-分区-为什么还要管-mbr}

答：很遗憾，GPT 是对 MBR 的向上兼容，所以认命吧。

对 UEFI 启动来说，GPT 就按 GPT 解释，大可以说“没关系”。

但对 BIOS 启动来说，GPT 会表现得像 MBR。因此启动加载器（freebsd-boot）必须位于前 2TiB 之内。不过，分区号是不是 1 倒不重要。

### 问：我不确定系统是 UEFI 启动还是 BIOS 启动，怎么确定？ {#问-我不确定系统是-uefi-启动还是-bios-启动-怎么确定}

答：很简单！用安装 CD 以 LiveCD 方式启动，执行 `sysctl machdep.bootmethod`。显示 UEFI 就是 UEFI 启动，显示 BIOS 就是 BIOS 启动。

## 【附录】启动加载器更新 {#【附录】启动加载器更新}

### BIOS 启动情况下 {#bios-启动情况下}

```sh,label=sh
gpart bootcode -p /boot/gptboot    -i 1 ada0
        或
gpart bootcode -p /boot/gptzfsboot -i 1 ada0
```

### UEFI 启动的情况 {#uefi-启动的情况}

首先，在 `/etc/fstab` 中添加以下设置。

```sh,label=sh
# Device    Mountpoint FStype  Options Dump Pass #
/dev/ada0p1 /boot/efi  msdosfs rw      0    0
```

接着，创建 `/boot/efi` 目录。

```sh,label=sh
mkdir -p /boot/efi
```

先手动挂载一次。当然，重启后不管它也行。

```sh,label=sh
mount /boot/efi
```

之后的更新操作如下：

```sh,label=sh
cp /boot/loader.efi /boot/efi/EFI/BOOT/BOOTX64.efi
```

### 参考文献 {#参考文献}

- [gpart(8) 的手册](https://www.freebsd.org/cgi/man.cgi?gpart%288%29)
- [FreeBSD 的启动过程](https://qiita.com/mzaki/items/76acac14c16ac6789e68)
- [UEFI - FreeBSD Wiki](https://wiki.freebsd.org/UEFI)
- [FreeBSD 10.4 版本说明](https://www.freebsd.org/releases/10.4R/relnotes.html)
- [FreeBSD 11.1 版本说明](https://www.freebsd.org/releases/11.1R/relnotes.html)
- [bsdinstall: 增加 EFI 分区大小至 200MB](https://reviews.freebsd.org/D6935)
- [GPT 和 MBR 的区别是什么？](http://syuu1228.hatenablog.com/entry/20130103/1357165915)
- [通过命令行创建 FreeBSD 启动分区等](http://nao550.hateblo.jp/entry/2018/02/12/214146)
- [FreeBSD/UEFI 相关信息](http://zenno.com/pukiwiki/index.php?FreeBSD%2FUEFI%A4%CB%A4%C4%A4%A4%A4%C6)

---

1. BIOS 下通常采用所谓的“MBR（主引导记录）引导”，但受制于 2 TiB 限制，加上如今几乎没有多重启动需求，所以统一成了 GPT 引导（？）
2. 执行此命令没有过多或不足之处。从兼容性的角度来看，根本没有修改默认值的余地。
3. 虽然有时可能希望将 freebsd-ufs 改为 freebsd-zfs，但在本次讨论中暂且省略这一点。
4. 实际上，需要使用 `-s 尺寸` 选项来指定大小。如果没有指定，意味着使用剩余的所有空间。也就是说，如果直接执行，将无法为交换空间分配空间。
5. 执行顺序需要注意。如果按此顺序执行，将无法分配启动分区（分区号会错位）。
6. 可以使用 `-i 分区号` 或 `-b 起始位置 -i 分区号` 选项来进行控制，但作为基本说明，建议不使用这些选项。
7. LBA 0 到 LBA 33 是 GPT 头区域。
8. 对于现代各种介质（比如 4 KiB 扇区的 HDD 或 NAND 闪存等），取**边界**的最小公倍数（有 512 KiB 的话，任何介质都适用）是相当合理的数值（大概吧）。
9. gptboot 会查找 freebsd-ufs 分区中的 /boot/loader，gptzfsboot 会查找 freebsd-zfs 分区中的 /boot/zfsloader。
10. “/boot/(zfs)loader”与存放它的分区的文件系统绑定，因此引导时按 UFS 来解释；即使根文件系统是 ZFS，也会被解释成 UFS，形成混合环境。
11. 会查找 freebsd-ufs 或 freebsd-zfs 分区，但其优先级和控制方式较难解释，因此请参考 [参考文献](https://qiita.com/mzaki/items/76acac14c16ac6789e68#loaderefi)。虽然并不复杂，但因为必须在文件系统层面做调整，所以需要再深入一些。
