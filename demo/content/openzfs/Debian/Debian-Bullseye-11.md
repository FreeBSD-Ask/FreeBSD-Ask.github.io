+++
title = "构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)"
template = "page.html"
weight = 14
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Debian/Debian-Bullseye-11.md"
nav_key = "openzfs/Debian/Debian-Bullseye-11"
edit_path = "Debian/Debian-Bullseye-11.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)", path = "@/openzfs/Debian/Debian-Bookworm-12.md" }
next = { title = "构建以 ZFS 为根文件系统的 Debian 10 (Buster)", path = "@/openzfs/Debian/Debian-Buster-10.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye) { 构建以 zfs 为根文件系统的 debian 11 bullseye} 概述 { 概述} 有更新版本 { 有更新版本} 新安装请参阅 构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)。本指南已不再接收大多数更新，将继续保留，供已完成本指南所述安装的既有系统参考。 注意事项 { 注意事项} 本教程将使用整块物理磁盘。 本教程不适用于双系统环境。 请先备份数据。现有数据都将被清除。 系统要求 { 系统要求} 64 位 Debian GNU/Linux Bullseye Live CD（带 GUI，例如 gnome ISO） 强烈建议使用 64 位内核。 在提供 4 KiB 逻辑扇区（“4Kn”磁盘）的磁盘上安装，仅在 UEFI 启动模式下可行。这并非 ZFS 特有的问题。在 4Kn 磁盘上使用传统（BIOS）启动时，GRUB 不能也不会工作。 内存小于 2 GiB 的计算机运行 ZFS 会很慢。在基础工作负载下，建议至少 4 GiB 内存，才能获得正常性能。如果你希望使用去重（deduplication），则需要大量内存。启用去重是不可逆的永久性更改，无法轻易恢复。 支持 { 支持} 如果你需要帮助，可以通过邮件列表或在 Libera Chat 上的 IRC 频道 zfsonlinux\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye) {#构建以-zfs-为根文件系统的-debian-11-bullseye}\n概述 {#概述}\n有更新版本 {#有更新版本}\n注意事项 {#注意事项}\n系统要求 {#系统要求}\n支持 {#支持}\n贡献 {#贡献}\n加密 {#加密}\n第 1 步：准备安装环境 {#第-1-步-准备安装环境}\n第 2 步：磁盘格式化 {#第-2-步-磁盘格式化}\n第 3 步：安装系统 {#第-3-步-安装系统}\n第 4 步：系统配置 {#第-4-步-系统配置}\n第 5 步：安装 GRUB {#第-5-步-安装-grub}\n第 6 步：首次启动 {#第-6-步-首次启动}\n第 7 步：可选：配置 Swap {#第-7-步-可选-配置-swap}\n第 8 步：完整软件安装 {#第-8-步-完整软件安装}\n第 9 步：最终清理 {#第-9-步-最终清理}\n故障排除 {#故障排除}\n使用 Live CD 进行救援 {#使用-live-cd-进行救援}\n如果是镜像或 raidz 拓扑，请对额外的磁盘重复此操作。\nAreca 控制器 {#areca-控制器}\nMPT2SAS 控制器 {#mpt2sas-控制器}\nQEMU/KVM/XEN {#qemu-kvm-xen}\nVMware {#vmware}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 构建以 ZFS 为根文件系统的 Debian 11 (Bullseye) {#构建以-zfs-为根文件系统的-debian-11-bullseye}

## 概述 {#概述}

### 有更新版本 {#有更新版本}

* 新安装请参阅 [构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)](@/openzfs/Debian/Debian-Bookworm-12.md)。本指南已不再接收大多数更新，将继续保留，供已完成本指南所述安装的既有系统参考。

### 注意事项 {#注意事项}

* 本教程将使用整块物理磁盘。
* 本教程不适用于双系统环境。
* 请先备份数据。现有数据都将被清除。

### 系统要求 {#系统要求}

* [64 位 Debian GNU/Linux Bullseye Live CD（带 GUI，例如 gnome ISO）](https://cdimage.debian.org/mirror/cdimage/release/current-live/amd64/iso-hybrid/)
* 强烈建议使用 [64 位内核](https://github.com/zfsonlinux/zfs/wiki/FAQ#32-bit-vs-64-bit-systems)。
* 在提供 4 KiB 逻辑扇区（“4Kn”磁盘）的磁盘上安装，仅在 UEFI 启动模式下可行。这并非 ZFS 特有的问题。[在 4Kn 磁盘上使用传统（BIOS）启动时，GRUB 不能也不会工作](http://savannah.gnu.org/bugs/?46700)。

内存小于 2 GiB 的计算机运行 ZFS 会很慢。在基础工作负载下，建议至少 4 GiB 内存，才能获得正常性能。如果你希望使用去重（deduplication），则需要[大量内存](http://wiki.freebsd.org/ZFSTuningGuide#Deduplication)。启用去重是不可逆的永久性更改，无法轻易恢复。

### 支持 {#支持}

如果你需要帮助，可以通过[邮件列表](@/openzfs/Project-and-Community/MailingLists.md)或在 [Libera Chat](https://libera.chat/) 上的 IRC 频道 [#zfsonlinux](ircs://irc.libera.chat/#zfsonlinux) 联系社区。如果你有与本教程相关的 Bug 报告或功能请求，请[提交新的 issue 并提及 @rlaager](https://github.com/openzfs/openzfs-docs/issues/new?body=@rlaager,%20I%20have%20the%20following%20issue%20with%20the%20Debian%20Bullseye%20Root%20on%20ZFS%20HOWTO:)。

### 贡献 {#贡献}

1. 复刻并克隆：<https://github.com/openzfs/openzfs-docs>

2. 安装工具：

```sh,label=sh
   sudo apt install python3-pip

   pip3 install -r docs/requirements.txt

   # 将 ~/.local/bin 加入 $PATH，例如在 ~/.bashrc 中添加：
   PATH=$HOME/.local/bin:$PATH
```

3. 进行更改。

4. 测试：

```sh,label=sh
   cd docs
   make html
   sensible-browser _build/html/index.html
```

5. 将更改 `git commit --signoff` 到某个分支，`git push`，并创建拉取请求，提及 @rlaager。

### 加密 {#加密}

本指南支持三种不同的加密方案：不加密、ZFS 原生加密、以及 LUKS。无论选择何种，都能完整使用所有的 ZFS 特性。

不加密自然不会对任何内容进行加密。在未加密的情况下，该方案自然具有最佳性能。

ZFS 原生加密会对根池中的数据以及大多数元数据进行加密。它不会加密数据集或快照的名称和属性。完全不会加密启动池，但它只包含引导加载器、内核和 initrd（除非你在 `/etc/fstab` 中设置了密码，否则 initrd 中通常未包含敏感数据）。系统在控制台输入口令之前无法启动。性能表现良好。由于加密发生在 ZFS 内部，即使使用多块磁盘（mirror 或 raidz 拓扑），数据也只需要加密一次。

LUKS 会对几乎所有内容进行加密。唯一未加密的数据是引导加载器、内核和 initrd。系统在控制台输入口令之前无法启动。性能表现良好，但 LUKS 位于 ZFS 之下，因此如果使用多块磁盘（mirror 或 raidz 拓扑），数据需要在每块磁盘上分别加密一次。

## 第 1 步：准备安装环境 {#第-1-步-准备安装环境}

1. 启动 Debian GNU/Linux Live CD。如果提示登录，请使用用户名 `user` 和密码 `live`。根据需要将系统连接到互联网（例如接入你的 WiFi 网络）。打开终端。
2. 配置并更新软件源：

```sh,label=sh
   sudo vi /etc/apt/sources.list
```

```ini,label=ini
   deb http://deb.debian.org/debian bullseye main contrib
```

```sh,label=sh
   sudo apt update
```

3. 可选：在 Live CD 环境中安装并启动 OpenSSH 服务器：
   如果你有第二台系统，通过 SSH 访问目标系统会更方便：

```sh,label=sh
   sudo apt install --yes openssh-server

   sudo systemctl restart ssh
```

   **提示：** 你可以使用 `ip addr show scope global | grep inet` 查找你的 IP 地址。然后在主机上使用 `ssh user@IP` 进行连接。
4. 禁用自动挂载：
   如果磁盘之前被使用过（在相同偏移处存在分区），在未禁用的情况下，之前的文件系统（例如 ESP）会被自动挂载：

```sh,label=sh
   gsettings set org.gnome.desktop.media-handling automount false
```

5. 切换为 root：

```sh,label=sh
   sudo -i
```

6. 在 Live CD 环境中安装 ZFS：

```sh,label=sh
   apt install --yes debootstrap gdisk zfsutils-linux
```

## 第 2 步：磁盘格式化 {#第-2-步-磁盘格式化}

1. 使用磁盘名称设置变量：

```sh,label=sh
   DISK=/dev/disk/by-id/scsi-SATA_disk1
```

   在使用 ZFS 时，应始终使用完整的别名 `/dev/disk/by-id/*`。直接使用设备节点 `/dev/sd*` 可能会导致偶发的导入失败，尤其是在拥有多个存储池的系统上。

   **提示：**

   * `ls -la /dev/disk/by-id` 可列出这些别名。
   * 你是在虚拟机中操作吗？如果你的虚拟磁盘在 `/dev/disk/by-id` 中未被列出，使用 KVM virtio 时请使用 `/dev/vda`；否则，请查阅故障排除部分。
   * 对于 mirror 或 raidz 拓扑，请使用 `DISK1`、`DISK2` 等。
   * 在选择 boot 存储池大小时，请考虑你将如何使用这些空间。单个内核和 initrd 可能会占用大约 100M。如果你有多个内核并且会创建快照，boot 存储池空间可能会变得紧张，尤其是在需要重新生成 initramfs 镜像时，每个镜像可能约为 85M。请根据你的需求合理规划 boot 存储池的大小。
2. 如果你正在复用磁盘，请按需进行清理：
   确保 swap 分区未在使用中：

```sh,label=sh
   swapoff --all
```

   如果该磁盘之前用于 MD 阵列：

```sh,label=sh
   apt install --yes mdadm

   # 查看是否有一个或多个 MD 阵列处于活动状态：
   cat /proc/mdstat
   # 如果有，则停止它们（根据需要替换 md0）：
   mdadm --stop /dev/md0

   # 对于使用整个磁盘的阵列：
   mdadm --zero-superblock --force $DISK
   # 对于使用分区的阵列：
   mdadm --zero-superblock --force ${DISK}-part2
```

   如果该磁盘曾用于 ZFS：

```sh,label=sh
   wipefs -a $DISK
```

   对于基于闪存的存储设备，如果磁盘之前被使用过，你可能希望执行一次全盘 discard（TRIM/UNMAP），这有助于提升性能：

```sh,label=sh
   blkdiscard -f $DISK
```

   清除分区表：

```sh,label=sh
   sgdisk --zap-all $DISK
```

   如果出现内核仍在使用旧分区表的提示，可以请求内核重新加载分区信息：

```ini,label=ini
   partprobe $DISK
```

   如果新分区仍未显示，可以重启并重新开始（不过可以跳过本步骤）。
3. 对磁盘进行分区：
   如果需要传统（BIOS）启动，请运行：

```ini,label=ini
   sgdisk -a1 -n1:24K:+1000K -t1:EF02 $DISK
```

   如果使用 UEFI 启动（当前或后续），请运行：

```ini,label=ini
   sgdisk     -n2:1M:+512M   -t2:EF00 $DISK
```

   创建 boot 存储池分区：

```ini,label=ini
   sgdisk     -n3:0:+1G      -t3:BF01 $DISK
```

   在以下方案中选择其一：

   * 未加密或 ZFS 原生加密：

```ini,label=ini
     sgdisk     -n4:0:0        -t4:BF00 $DISK
```

   * LUKS：

```ini,label=ini
     sgdisk     -n4:0:0        -t4:8309 $DISK
```

   如果你要创建 mirror 或 raidz 拓扑，请对将要加入存储池的所有磁盘重复上述分区命令。
4. 创建 boot 存储池：

```sh,label=sh
     zpool create \
         -o ashift=12 \
         -o autotrim=on -d \
         -o cachefile=/etc/zfs/zpool.cache \
         -o feature@async_destroy=enabled \
         -o feature@bookmarks=enabled \
         -o feature@embedded_data=enabled \
         -o feature@empty_bpobj=enabled \
         -o feature@enabled_txg=enabled \
         -o feature@extensible_dataset=enabled \
         -o feature@filesystem_limits=enabled \
         -o feature@hole_birth=enabled \
         -o feature@large_blocks=enabled \
         -o feature@livelist=enabled \
         -o feature@lz4_compress=enabled \
         -o feature@spacemap_histogram=enabled \
         -o feature@zpool_checkpoint=enabled \
         -O devices=off \
         -O acltype=posixacl -O xattr=sa \
         -O compression=lz4 \
         -O normalization=formD \
         -O relatime=on \
         -O canmount=off -O mountpoint=/boot -R /mnt \
         bpool ${DISK}-part3
```


   你通常不需要为启动池自定义任何选项。

   GRUB 并不支持所有的 ZFS 存储池特性。参见 [`grub-core/fs/zfs/zfs.c`](http://git.savannah.gnu.org/cgit/grub.git/tree/grub-core/fs/zfs/zfs.c#n276) 中的 `spa_feature_names`。这一步为 `/boot` 创建了一个独立的启动池，其特性限制在 GRUB 支持的范围内，从而能让根池使用任意/所有特性。请注意，GRUB 以只读方式打开池，因此所有只读兼容的特性都被 GRUB 视为“支持”。

   **提示：**

   * 如果你要创建 mirror 拓扑，可以使用：

```sh,label=sh
     zpool create \
         ... \
         bpool mirror \
         /dev/disk/by-id/scsi-SATA_disk1-part3 \
         /dev/disk/by-id/scsi-SATA_disk2-part3
```

   * 对于 raidz 拓扑，请将上述命令中的 `mirror` 替换为 `raidz`、`raidz2` 或 `raidz3`，并列出来自其他磁盘的分区。
   * 存储池名称是任意的。如果更改了名称，必须在后续步骤中保持一致。`bpool` 这一约定源自本教程。

**特性说明：**

* `allocation_classes` 特性应该能安全使用。然而，除非你确实在使用它（例如作为特殊 vdev），否则启用它没有意义。几乎不可能有人会在启动池上使用此特性。如果想让启动池更快，更合理的做法是将整个池放在更快的磁盘上，而不是将其用作特殊 vdev。
* `device_rebuild` 特性应该可以安全使用（raidz 上除外，因为它不兼容），但启动池本身很小，因此在实际中影响不大。
* `log_spacemap` 和 `spacemap_v2` 特性经过测试，可安全使用。启动池较小，所以在实际中影响不大。
* `project_quota` 特性经过测试，可安全使用。对于启动池，这个特性几乎不会有实际意义。
* `resilver_defer` 特性应该安全，但由于启动池足够小，通常不需要启用。
* 作为只读兼容特性，`userobj_accounting` 特性理论上应兼容，但在实际中，GRUB 可能会出现报错“invalid dnode type”。无论如何，这个特性对 `/boot` 并不重要。


5. 创建根存储池：
   在以下方案中选择其一：

   * 未加密：

```sh,label=sh
     zpool create \
         -o ashift=12 \
         -o autotrim=on \
         -O acltype=posixacl -O xattr=sa -O dnodesize=auto \
         -O compression=lz4 \
         -O normalization=formD \
         -O relatime=on \
         -O canmount=off -O mountpoint=/ -R /mnt \
         rpool ${DISK}-part4
```

   * ZFS 原生加密：

```sh,label=sh
     zpool create \
         -o ashift=12 \
         -o autotrim=on \
         -O encryption=on -O keylocation=prompt -O keyformat=passphrase \
         -O acltype=posixacl -O xattr=sa -O dnodesize=auto \
         -O compression=lz4 \
         -O normalization=formD \
         -O relatime=on \
         -O canmount=off -O mountpoint=/ -R /mnt \
         rpool ${DISK}-part4
```

   * LUKS：

```sh,label=sh
     apt install --yes cryptsetup

     cryptsetup luksFormat -c aes-xts-plain64 -s 512 -h sha256 ${DISK}-part4
     cryptsetup luksOpen ${DISK}-part4 luks1
     zpool create \
         -o ashift=12 \
         -o autotrim=on \
         -O acltype=posixacl -O xattr=sa -O dnodesize=auto \
         -O compression=lz4 \
         -O normalization=formD \
         -O relatime=on \
         -O canmount=off -O mountpoint=/ -R /mnt \
         rpool /dev/mapper/luks1
```

**注意事项：**

* 这里推荐使用 `ashift=12`，因为如今许多磁盘即使对外呈现为 512 B 逻辑扇区，实际上也具有 4 KiB（或更大）的物理扇区。此外，后续更换的磁盘也可能具有 4 KiB 物理扇区（此时 `ashift=12` 是理想选择），或者具有 4 KiB 逻辑扇区（此时 `ashift=12` 是必需的）。
* 设置 `-O acltype=posixacl` 将在全局启用 POSIX ACL。如果你不希望如此，可以移除此选项，但需要在之后为 `/var/log` 的 `zfs create` 命令添加 `-o acltype=posixacl`（注意：小写的“o”），因为 [journald 需要 ACL](https://askubuntu.com/questions/970886/journalctl-says-failed-to-search-journal-acl-operation-not-supported)。
* 设置 `xattr=sa` [可以极大地提升扩展属性的性能](https://github.com/zfsonlinux/zfs/commit/82a37189aac955c81a59a5ecc3400475adb56355)。在 ZFS 内部，扩展属性用于实现 POSIX ACL。扩展属性也可被用户空间应用程序使用，[一些桌面 GUI 应用会用到它们](https://en.wikipedia.org/wiki/Extended_file_attributes#Linux)。[Samba 也可以使用扩展属性来存储 Windows ACL 和 DOS 属性；它们对于 Samba Active Directory 域控制器是必需的](https://wiki.samba.org/index.php/Setting_up_a_Share_Using_Windows_ACLs)。需要注意的是，`xattr=sa` [是 Linux 特有的](https://openzfs.org/wiki/Platform_code_differences)。如果你将启用了 `xattr=sa` 的存储池移动到除 ZFS-on-Linux 之外的其他 OpenZFS 实现上，扩展属性将无法读取（但数据本身仍可读取）。如果扩展属性的可移植性对你很重要，请省略上面的 `-O xattr=sa`。即使你不希望整个存储池使用 `xattr=sa`，对 `/var/log` 使用它通常也是合适的。
* 设置 `normalization=formD` 可以消除与 UTF-8 文件名规范化相关的一些极端情况。它还隐含启用了 `utf8only=on`，这意味着只允许 UTF-8 文件名。如果你希望支持非 UTF-8 文件名，请勿使用此选项。关于为何强制要求仅使用 UTF-8 文件名可能并非好主意的讨论，请参见 [The problems with enforced UTF-8 only filenames](http://utcc.utoronto.ca/~cks/space/blog/linux/ForcedUTF8Filenames)。
* `recordsize` 未设置（保持默认的 128 KiB）。如果你希望进行调优（例如 `-O recordsize=1M`），请参阅[这些](https://jrs-s.net/2019/04/03/on-zfs-recordsize/) [博客](http://blog.programster.org/zfs-record-size) [文章](https://utcc.utoronto.ca/~cks/space/blog/solaris/ZFSFileRecordsizeGrowth) [帖子](https://utcc.utoronto.ca/~cks/space/blog/solaris/ZFSRecordsizeAndCompression)。
* 设置 `relatime=on` 在传统 POSIX `atime` 行为（具有显著性能开销）与 `atime=off`（完全禁用 atime 更新来获得最佳性能）之间取得了折中。自 Linux 2.6.30 起，`relatime` 已成为其他文件系统的默认选项。更多信息请参见 [RedHat 的文档](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/6/html/power_management_guide/relatime)。
* 请务必包含驱动器路径中的 `-part4` 这一部分。如果忘记这一点，就会指定整个磁盘，ZFS 将重新对其分区，从而导致你丢失引导加载器分区。
* ZFS 原生加密[现](https://github.com/openzfs/zfs/commit/31b160f0a6c673c8f926233af2ed6d5354808393)默认使用 `aes-256-gcm`。
* 对于 LUKS，这里选择的密钥长度是 512 位。但 XTS 模式需要两个密钥，因此 LUKS 密钥会被一分为二。也就是说，`-s 512` 实际表示 AES-256。
* 你的口令短语很可能是最薄弱的一环。请慎重选择。相关指导请参见 [cryptsetup FAQ 的第 5 节](https://gitlab.com/cryptsetup/cryptsetup/wikis/FrequentlyAskedQuestions#5-security-aspects)。

**提示：**

* 如果你要创建 mirror 拓扑，可以使用：

```sh,label=sh
  zpool create \
      ... \
      rpool mirror \
      /dev/disk/by-id/scsi-SATA_disk1-part4 \
      /dev/disk/by-id/scsi-SATA_disk2-part4
```

* 对于 raidz 拓扑，请将上述命令中的 `mirror` 替换为 `raidz`、`raidz2` 或 `raidz3`，并列出来自其他磁盘的分区。
* 在使用 LUKS 的 mirror 或 raidz 拓扑时，请使用 `/dev/mapper/luks1`、`/dev/mapper/luks2` 等，这些需要通过 `cryptsetup` 创建。
* 存储池名称是任意的。如果更改了名称，必须在各处保持一致。在能够自动安装到 ZFS 的系统上，根存储池默认命名为 `rpool`。

## 第 3 步：安装系统 {#第-3-步-安装系统}

1. 创建作为容器的文件系统数据集：

```sh,label=sh
   zfs create -o canmount=off -o mountpoint=none rpool/ROOT
   zfs create -o canmount=off -o mountpoint=none bpool/BOOT
```

   在 Solaris 系统中，root 文件系统会被克隆，并在通过 `pkg image-update` 或 `beadm` 进行重大系统变更时递增后缀。Ubuntu 中通过 `zsys` 工具实现了类似功能，不过其数据集布局更为复杂，而且 `zsys` [已基本停止维护](https://bugs.launchpad.net/ubuntu/+source/ubiquity/+bug/1968150)。即便没有此类工具，仍可手动创建 `rpool/ROOT` 和 `bpool/BOOT` 容器的克隆。尽管如此，为了简化起见，本教程假定 `/boot` 仅使用单一文件系统。
2. 为 root 和 boot 文件系统创建文件系统数据集：

```sh,label=sh
   zfs create -o canmount=noauto -o mountpoint=/ rpool/ROOT/debian
   zfs mount rpool/ROOT/debian

   zfs create -o mountpoint=/boot bpool/BOOT/debian
```

   在 ZFS 中，通常不需要使用挂载命令（无论是 `mount` 还是 `zfs mount`）。此处是例外，因为使用了 `canmount=noauto`。
3. 创建数据集：

```sh,label=sh
   zfs create                     rpool/home
   zfs create -o mountpoint=/root rpool/home/root
   chmod 700 /mnt/root
   zfs create -o canmount=off     rpool/var
   zfs create -o canmount=off     rpool/var/lib
   zfs create                     rpool/var/log
   zfs create                     rpool/var/spool
```

   以下数据集是可选的，取决于你的偏好及使用的软件。
   如果你希望将它们分离以排除在快照之外：

```sh,label=sh
   zfs create -o com.sun:auto-snapshot=false rpool/var/cache
   zfs create -o com.sun:auto-snapshot=false rpool/var/lib/nfs
   zfs create -o com.sun:auto-snapshot=false rpool/var/tmp
   chmod 1777 /mnt/var/tmp
```

   如果该系统使用 `/srv`：

```sh,label=sh
   zfs create rpool/srv
```

   如果该系统使用 `/usr/local`：

```sh,label=sh
   zfs create -o canmount=off rpool/usr
   zfs create                 rpool/usr/local
```

   如果该系统将安装游戏：

```sh,label=sh
   zfs create rpool/var/games
```

   如果该系统将使用 GUI：

```sh,label=sh
   zfs create rpool/var/lib/AccountsService
   zfs create rpool/var/lib/NetworkManager
```

   如果该系统将使用 Docker（它会管理自己的数据集和快照）：

```sh,label=sh
   zfs create -o com.sun:auto-snapshot=false rpool/var/lib/docker
```

   如果该系统将在 `/var/mail` 中存储本地邮件：

```sh,label=sh
   zfs create rpool/var/mail
```

   如果该系统将使用 Snap 软件包：

```sh,label=sh
   zfs create rpool/var/snap
```

   如果该系统使用 `/var/www`：

```sh,label=sh
   zfs create rpool/var/www
```

   后续推荐使用 tmpfs，但如果你希望为 `/tmp` 创建单独的数据集：

```sh,label=sh
   zfs create -o com.sun:auto-snapshot=false  rpool/tmp
   chmod 1777 /mnt/tmp
```

   这种数据集布局的主要目标是将操作系统与用户数据分离。这样可以在回滚 root 文件系统时不回滚用户数据。

   如果你不做额外配置，`/tmp` 将作为 root 文件系统的一部分进行存储。或者，你也可以像上面那样为 `/tmp` 创建一个单独的数据集，从而将 `/tmp` 数据排除在 root 文件系统快照之外。你还能为 `rpool/tmp` 设置配额，限制其最大使用空间。否则，你也可以在后续使用 tmpfs（内存文件系统）。

   > **注意**
   >
   >如果你将启动所需的目录（例如 `/etc`）分离为单独的数据集，必须将其添加到 `/etc/default/zfs` 中的 `ZFS_INITRD_ADDITIONAL_DATASETS`。设置了 `canmount=off` 的数据集（如上面的 `rpool/usr`）不受此影响。
4. 在 `/run` 挂载 tmpfs：

```sh,label=sh
   mkdir /mnt/run
   mount -t tmpfs tmpfs /mnt/run
   mkdir /mnt/run/lock
```

5. 安装最小系统：

```sh,label=sh
   debootstrap bullseye /mnt
```

   `debootstrap` 命令会使新系统处于未配置状态。作为替代方案，你也可以将一个可用系统的全部内容复制到新的 ZFS root 中。
6. 复制 `zpool.cache`：

```sh,label=sh
   mkdir /mnt/etc/zfs
   cp /etc/zfs/zpool.cache /mnt/etc/zfs/
```

## 第 4 步：系统配置 {#第-4-步-系统配置}

1. 配置主机名：
   将 `HOSTNAME` 替换为所需的主机名：

```ini,label=ini
   hostname HOSTNAME
   hostname > /mnt/etc/hostname
   vi /mnt/etc/hosts
```

```ini,label=ini
   添加一行：
   127.0.1.1       HOSTNAME
   或者如果系统在 DNS 中有正式名称：
   127.0.1.1       FQDN HOSTNAME
```

   **提示：** 如果你觉得 `vi` 难以使用，可以使用 `nano`。
2. 配置网络接口：
   查找接口名称：

```sh,label=sh
   ip addr show
```

   将下面的 `NAME` 调整为你接口的名称：

```sh,label=sh
   vi /mnt/etc/network/interfaces.d/NAME
```

```sh,label=sh
   auto NAME
   iface NAME inet dhcp
```

   如果系统不是 DHCP 客户端，请根据需要自定义此文件。
3. 配置软件包源：

```sh,label=sh
   vi /mnt/etc/apt/sources.list
```

```ini,label=ini
   deb http://deb.debian.org/debian bullseye main contrib
   deb-src http://deb.debian.org/debian bullseye main contrib

   deb http://deb.debian.org/debian-security bullseye-security main contrib
   deb-src http://deb.debian.org/debian-security bullseye-security main contrib

   deb http://deb.debian.org/debian bullseye-updates main contrib
   deb-src http://deb.debian.org/debian bullseye-updates main contrib
```

4. 将 LiveCD 环境中的虚拟文件系统绑定到新系统，然后 `chroot` 进入：

```sh,label=sh
   mount --make-private --rbind /dev  /mnt/dev
   mount --make-private --rbind /proc /mnt/proc
   mount --make-private --rbind /sys  /mnt/sys
   chroot /mnt /usr/bin/env DISK=$DISK bash --login
```

   > **注意**
   >
   >此处使用的是 `--rbind`，而不是 `--bind`。
6. 配置基础系统环境：

```sh,label=sh
   ln -s /proc/self/mounts /etc/mtab
   apt update

   apt install --yes console-setup locales
```

   即使你偏好非英语的系统语言，也请务必确保 `en_US.UTF-8` 可用：

```sh,label=sh
   dpkg-reconfigure locales tzdata keyboard-configuration console-setup
```

7. 在 chroot 环境中为新系统安装 ZFS：

```sh,label=sh
   apt install --yes dpkg-dev linux-headers-generic linux-image-generic

   apt install --yes zfs-initramfs

   echo REMAKE_INITRD=yes > /etc/dkms/zfs.conf
```

   > **注意**
   >
   >请忽略任何类似 `ERROR: Couldn't resolve device` 和 `WARNING: Couldn't determine root device` 的报错提示。[cryptsetup 不支持 ZFS](https://bugs.launchpad.net/ubuntu/+source/cryptsetup/+bug/1612906)。
8. 仅针对 LUKS 安装，配置 `/etc/crypttab`：

```sh,label=sh
   apt install --yes cryptsetup cryptsetup-initramfs

   echo luks1 /dev/disk/by-uuid/$(blkid -s UUID -o value ${DISK}-part4) \
       none luks,discard,initramfs > /etc/crypttab
```

   使用 `initramfs` 是针对 [cryptsetup 不支持 ZFS](https://bugs.launchpad.net/ubuntu/+source/cryptsetup/+bug/1612906) 的一种变通方案。

   > **提示**
   >
   >如果你创建的是 mirror 或 raidz 拓扑，请为 `luks2` 等重复添加 `/etc/crypttab` 条目，并根据每块磁盘进行相应调整。

9. 安装 NTP 服务以同步时间。此步骤仅适用于 Bullseye，因为它在 bootstrap 过程中不会安装该软件包。虽然这一步对 ZFS 不是必须的，但在浏览互联网时很有用，因为本地时钟漂移可能导致登录失败：

```sh,label=sh
   apt install systemd-timesyncd
   timedatectl
```

   现在，在上述 `timedatectl` 输出中，你应该能看到 “NTP service: active” 字样。

10. 安装 GRUB

    从以下方案中选择其一：

    * 为传统（BIOS）启动安装 GRUB：

```sh,label=sh
      apt install --yes grub-pc
```

    * 为 UEFI 启动安装 GRUB：

```sh,label=sh
      apt install dosfstools

      mkdosfs -F 32 -s 1 -n EFI ${DISK}-part2
      mkdir /boot/efi
      echo /dev/disk/by-uuid/$(blkid -s UUID -o value ${DISK}-part2) \
         /boot/efi vfat defaults 0 0 >> /etc/fstab
      mount /boot/efi
      apt install --yes grub-efi-amd64 shim-signed
```

      **注意：**

      * 仅在磁盘提供 4 KiB 逻辑扇区（“4Kn”磁盘）时才需要 `mkdosfs` 中的 `-s 1`，用于满足 FAT32 的最小簇大小要求（在分区大小为 512 MiB 的情况下）。在提供 512 B 扇区的磁盘上同样可以正常工作。
      * 对于 mirror 或 raidz 拓扑，此步骤只会在第一块磁盘上安装 GRUB，其他磁盘将在后续步骤中处理。
11. 可选：卸载 os-prober：

```sh,label=sh
    apt purge --yes os-prober
```

    这样可以避免 `update-grub` 输出错误信息。仅在双系统配置中才需要 `os-prober`。
12. 设置 root 密码：

```sh,label=sh
    passwd
```

13. 启用导入 bpool

    这样可确保 `bpool` 始终被导入，无论 `/etc/zfs/zpool.cache` 是否存在、是否位于 cachefile 中，或 `zfs-import-scan.service` 是否启用。

```sh,label=sh
    vi /etc/systemd/system/zfs-import-bpool.service
```

```ini,label=ini
    [Unit]
    DefaultDependencies=no
    Before=zfs-import-scan.service
    Before=zfs-import-cache.service

    [Service]
    Type=oneshot
    RemainAfterExit=yes
    ExecStart=/sbin/zpool import -N -o cachefile=none bpool
    # 用于保留 zpool cache 的变通方案：
    ExecStartPre=-/bin/mv /etc/zfs/zpool.cache /etc/zfs/preboot_zpool.cache
    ExecStartPost=-/bin/mv /etc/zfs/preboot_zpool.cache /etc/zfs/zpool.cache

    [Install]
    WantedBy=zfs-import.target
```

```sh,label=sh
    systemctl enable zfs-import-bpool.service
```

   > **注意**
   >
   > 在某些磁盘配置（例如 NVMe？）下，此服务[可能会失败](https://github.com/openzfs/openzfs-docs/issues/349)，提示找不到 `bpool`。如果发生这种情况，请在 `zpool import` 命令中添加 `-d DISK-part3`（将 `DISK` 替换为正确的设备路径）。

14. 可选（但建议）：将 tmpfs 挂载到 `/tmp`

    如果你在前面选择创建了 `/tmp` 数据集，请跳过此步骤，因为二者只能择其一。或者，可以通过启用 `tmp.mount` 单元将 `/tmp` 放在 tmpfs（内存文件系统）上。

```sh,label=sh
    cp /usr/share/systemd/tmp.mount /etc/systemd/system/
    systemctl enable tmp.mount
```

15. 可选：安装 SSH：

```sh,label=sh
    apt install --yes openssh-server

    vi /etc/ssh/sshd_config
    # 设置：PermitRootLogin yes
```

16. 可选：针对 ZFS 原生加密或 LUKS，配置 Dropbear 实现远程解锁：

```sh,label=sh
    apt install --yes --no-install-recommends dropbear-initramfs
    mkdir -p /etc/dropbear-initramfs

    # 可选：将 OpenSSH 服务器密钥转换供 Dropbear 使用
    for type in ecdsa ed25519 rsa ; do
        cp /etc/ssh/ssh_host_${type}_key /tmp/openssh.key
        ssh-keygen -p -N "" -m PEM -f /tmp/openssh.key
        dropbearconvert openssh dropbear \
            /tmp/openssh.key \
            /etc/dropbear-initramfs/dropbear_${type}_host_key
    done
    rm /tmp/openssh.key

    # 以与 ~/.ssh/authorized_keys 相同的格式添加用户密钥
    vi /etc/dropbear-initramfs/authorized_keys

    # 如果使用静态 IP，为 initramfs 环境设置它：
    vi /etc/initramfs-tools/initramfs.conf
    # 语法为：IP=ADDRESS::GATEWAY:MASK:HOSTNAME:NIC
    # 例如：
    # IP=192.168.1.100::192.168.1.1:255.255.255.0:myhostname:ens3
    # HOSTNAME 和 NIC 为可选项。

    # 重建 initramfs（当上述任意内容发生变动时都需要）：
    update-initramfs -u -k all
```

    **注意：**

    * 转换服务器密钥可以让 Dropbear 使用与 OpenSSH 相同的密钥，从而避免主机密钥不匹配警告。目前，[dropbearconvert 无法识别新的 OpenSSH 私钥格式](https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=955384)，因此需要先使用 `ssh-keygen` 将密钥转换为旧的 PEM 格式。为 OpenSSH 和 Dropbear 使用相同密钥的缺点是，OpenSSH 的密钥会以未加密的形式存放在 initramfs 的磁盘上。
    * 之后使用该功能时，在系统启动过程中提示输入口令时，以 root 身份通过 SSH 连接到系统。对于 ZFS 原生加密，运行 `zfsunlock`；对于 LUKS，运行 `cryptroot-unlock`。
    * 你也可以在 `authorized_keys` 行前添加 `command="/usr/bin/zfsunlock"` 或 `command="/bin/cryptroot-unlock"` 来强制执行解锁命令。这样解锁命令会自动运行，且只能运行该命令。
17. 可选（但诚恳请求）：安装 popcon

    `popularity-contest` 软件包会报告系统中已安装的软件包列表。表明 ZFS 受欢迎，可能有助于它在发行版中获得长期关注。

```sh,label=sh
    apt install --yes popularity-contest
```

    在出现提示时选择 `Yes`。

## 第 5 步：安装 GRUB {#第-5-步-安装-grub}

1. 验证是否识别了 ZFS 启动文件系统：

```sh,label=sh
   grub-probe /boot
```

2. 刷新 initrd 文件：

```sh,label=sh
   update-initramfs -c -k all
```

   **注意：** 请忽略任何类似 `ERROR: Couldn't resolve device` 和 `WARNING: Couldn't determine root device` 的报错信息。[cryptsetup 不支持 ZFS](https://bugs.launchpad.net/ubuntu/+source/cryptsetup/+bug/1612906)。
3. 解决 GRUB 缺少 zpool-features 支持的问题：

```sh,label=sh
   vi /etc/default/grub
   # 设置：GRUB_CMDLINE_LINUX="root=ZFS=rpool/ROOT/debian"
```

4. 可选（但强烈推荐）：让 GRUB 调试更容易：

```sh,label=sh
   vi /etc/default/grub
   # 从 GRUB_CMDLINE_LINUX_DEFAULT 中删除 quiet
   # 取消注释：GRUB_TERMINAL=console
   # 保存并退出。
```

   稍后，在系统已经成功重启两次，并且你确认一切工作正常之后，如有需要，可以撤销这些更改。
5. 更新启动配置：

```sh,label=sh
   update-grub
```

   > **注意**
   >
   >请忽略来自 `osprober` 的报错（若有）。
6. 安装引导加载器：

   * 对于传统（BIOS）启动，将 GRUB 安装到 MBR：

```sh,label=sh
     grub-install $DISK
```

     请注意，你是将 GRUB 安装到整个磁盘，而不是某个分区。

     如果你正在创建 mirror 或 raidz 拓扑，请对池中的每一块磁盘重复执行命令 `grub-install`。

   * 对于 UEFI 启动，将 GRUB 安装到 ESP：

```sh,label=sh
     grub-install --target=x86_64-efi --efi-directory=/boot/efi \
          --bootloader-id=debian --recheck --no-floppy
```

     这里不必指定磁盘。如果你正在创建 mirror 或 raidz 拓扑，额外的磁盘将在后续步骤中处理。

7. 修复文件系统挂载顺序：
   我们需要启用 `zfs-mount-generator`。这能让 systemd 识别到各个独立的挂载点，这对于诸如 `/var/log` 和 `/var/tmp` 之类的路径非常重要。相应地，`rsyslog.service` 通过 `local-fs.target` 依赖于 `var-log.mount`，而使用 systemd 的 `PrivateTmp` 特性的服务会自动使用 `After=var-tmp.mount`。

```sh,label=sh
   mkdir /etc/zfs/zfs-list.cache
   touch /etc/zfs/zfs-list.cache/bpool
   touch /etc/zfs/zfs-list.cache/rpool
   zed -F &
```

   通过确认以下文件不为空，来验证 `zed` 是否更新了缓存：

```sh,label=sh
   cat /etc/zfs/zfs-list.cache/bpool
   cat /etc/zfs/zfs-list.cache/rpool
```

   如果其中任意一个为空，强制更新缓存并再次检查：

```sh,label=sh
   zfs set canmount=on     bpool/BOOT/debian
   zfs set canmount=noauto rpool/ROOT/debian
```

   如果它们仍然为空，请停止 zed（如下所示），然后重新启动 zed（如上所示）并再次尝试。
   待这些文件中有了数据，就停止 `zed`：

```sh,label=sh
   fg
   按 Ctrl-C。
```

   修正路径，消除 `/mnt`：

```sh,label=sh
   sed -Ei "s|/mnt/?|/|" /etc/zfs/zfs-list.cache/*
```

## 第 6 步：首次启动 {#第-6-步-首次启动}

1. 可选：对初始安装创建快照：

```sh,label=sh
   zfs snapshot bpool/BOOT/debian@install
   zfs snapshot rpool/ROOT/debian@install
```

   将来，你很可能会在每次升级之前创建快照，并在某个时间点删除旧的快照（包括这个），以节省空间。
2. 从 `chroot` 环境退出，返回到 LiveCD 环境：

```sh,label=sh
   exit
```

3. 在 LiveCD 环境中运行以下命令以卸载所有文件系统：

```sh,label=sh
   mount | grep -v zfs | tac | awk '/\/mnt/ {print $3}' | \
       xargs -i{} umount -lf {}
   zpool export -a
```

4. 如果 rpool 导入失败，引导时挂载将会失败，你需要在 initramfs 提示符下执行 `zpool import -f rpool`，然后 `exit`。
5. 如果即便如此池仍然处于 busy 状态，那么在启动时挂载它将会失败，你需要在 initramfs 提示符下执行 `zpool import -f rpool`，然后再执行 `exit`。
6. 重启：

```sh,label=sh
   reboot
```

   等待新安装的系统正常启动。以 root 身份登录。
7. 创建用户账户：
   将 `你的用户名` 替换为你想要使用的用户名：

```sh,label=sh
   username=你的用户名

   zfs create rpool/home/$username
   adduser $username

   cp -a /etc/skel/. /home/$username
   chown -R $username:$username /home/$username
   usermod -a -G audio,cdrom,dip,floppy,netdev,plugdev,sudo,video $username
```

8. 镜像 GRUB
   如果你安装到了多块磁盘上，请在额外的磁盘上安装 GRUB。

   * 对于传统（BIOS）启动：

```sh,label=sh
     dpkg-reconfigure grub-pc
```

     一直按回车，直到进入设备选择界面。使用空格键选定池中所有的磁盘（而不是分区）。
   * 对于 UEFI 启动：

```sh,label=sh
     umount /boot/efi
```

     对于第二块及之后的磁盘（将 debian-2 递增为 -3，依此类推）：

```sh,label=sh
     dd if=/dev/disk/by-id/scsi-SATA_disk1-part2 \
        of=/dev/disk/by-id/scsi-SATA_disk2-part2
     efibootmgr -c -g -d /dev/disk/by-id/scsi-SATA_disk2 \
         -p 2 -L "debian-2" -l '\EFI\debian\grubx64.efi'

     mount /boot/efi
```

## 第 7 步：可选：配置 Swap {#第-7-步-可选-配置-swap}

> **注意**
>
>在内存压力极高的系统上，无论还剩多少 swap 空间可用，使用 zvol 作为 swap 都可能导致系统死锁。[上游有相关 bug 报告](https://github.com/zfsonlinux/zfs/issues/7734)。

1. 创建用于 swap 的 zvol：

```sh,label=sh
   zfs create -V 4G -b $(getconf PAGESIZE) -o compression=zle \
       -o logbias=throughput -o sync=always \
       -o primarycache=metadata -o secondarycache=none \
       -o com.sun:auto-snapshot=false rpool/swap
```

   你可以根据需要调整大小（即 `4G` 部分）。

   压缩算法选择 `zle`，因为它是开销最低的算法。由于本指南推荐 `ashift=12`（磁盘上 4 KiB 块），在常见的 4 KiB 页面大小情况下，没有压缩算法能减少 I/O。唯一例外是全零页面，ZFS 会自动丢弃；但必须启用某种压缩才能达到这一效果。

2. 配置 swap 设备：

   > **注意**
   >
   >在配置文件中应始终使用完整的 `/dev/zvol` 别名，绝不可使用简短的 `/dev/zdX` 设备名。

```sh,label=sh
   mkswap -f /dev/zvol/rpool/swap
   echo /dev/zvol/rpool/swap none swap discard 0 0 >> /etc/fstab
   echo RESUME=none > /etc/initramfs-tools/conf.d/resume
```

   `RESUME=none` 用于禁用从休眠恢复。这之所以必要，是因为恢复脚本运行之时 zvol 尚不存在（此时存储池尚未导入），恢复功能无法生效。若不将其禁用，启动过程会因等待 swap zvol 出现而停滞约 30 秒。

3. 启用 swap 设备：

```sh,label=sh
   swapon -av
```

## 第 8 步：完整软件安装 {#第-8-步-完整软件安装}

1. 更新最小系统：

```sh,label=sh
   apt dist-upgrade --yes
```

2. 安装常规软件集：

```sh,label=sh
   tasksel --new-install
```

   > **注意**
   >
   >默认会勾选“Debian 桌面环境”和“打印服务器”。如果你需要安装服务器，请取消勾选这些选项。
3. 可选：禁用日志压缩：
   由于 `/var/log` 已由 ZFS 压缩，logrotate 的压缩会消耗 CPU 和磁盘 I/O，而收益通常不大。如果你对 `/var/log` 进行快照，logrotate 的压缩实际上会浪费空间，因为未压缩的数据仍存在快照中。可以手动编辑 `/etc/logrotate.d` 下的文件注释掉 `compress`，或者使用以下循环（推荐复制粘贴执行）：

```sh,label=sh
   for file in /etc/logrotate.d/* ; do
       if grep -Eq "(^|[^#y])compress" "$file" ; then
           sed -i -r "s/(^|[^#y])(compress)/\1#\2/" "$file"
       fi
   done
```

4. 重启系统：

```sh,label=sh
   reboot
```

## 第 9 步：最终清理 {#第-9-步-最终清理}

1. 等待系统正常启动。使用你创建的账户登录，确保系统（包括网络）正常运行。
2. 可选：删除初始安装的快照：

```sh,label=sh
   sudo zfs destroy bpool/BOOT/debian@install
   sudo zfs destroy rpool/ROOT/debian@install
```

3. 可选：禁用 root 密码：

```sh,label=sh
   sudo usermod -p '*' root
```

4. 可选（强烈建议）：禁用 root SSH 登录：
   如果之前安装了 SSH，请撤销临时修改：

```sh,label=sh
   sudo vi /etc/ssh/sshd_config
   # 删除：PermitRootLogin yes

   sudo systemctl restart ssh
```

5. 可选：重新启用图形化启动过程：
   如果你喜欢图形化启动界面，现在就可以重新启用。在使用 LUKS 时，界面看起来会更美观。

```sh,label=sh
   sudo vi /etc/default/grub
   # 在 GRUB_CMDLINE_LINUX_DEFAULT 中添加 quiet
   # 注释掉 GRUB_TERMINAL=console
   # 保存并退出

   sudo update-grub
```

   > **注意**
   >
   >如果存在来自 `osprober` 的报错，请忽略。

6. 可选：仅针对 LUKS 安装，备份 LUKS 头：

```sh,label=sh
   sudo cryptsetup luksHeaderBackup /dev/disk/by-id/scsi-SATA_disk1-part4 \
       --header-backup-file luks1-header.dat
```

   将备份妥善保存（例如存储在云端）。它受你的 LUKS 口令短语保护，但你可能想使用额外的加密。

   > **提示**
   >
   >如果你创建了镜像或 raidz 拓扑，请对每个 LUKS 卷（如 `luks2` 等）重复此操作。

## 故障排除 {#故障排除}

### 使用 Live CD 进行救援 {#使用-live-cd-进行救援}

按照 [第 1 步：准备安装环境](https://openzfs.github.io/openzfs-docs/Getting%20Started/Debian/Debian%20Bullseye%20Root%20on%20ZFS.html#step-1-prepare-the-install-environment) 操作。

对于 LUKS，首先解锁磁盘：

```sh,label=sh
apt install --yes cryptsetup

cryptsetup luksOpen /dev/disk/by-id/scsi-SATA_disk1-part4 luks1
# 如果是镜像或 raidz 拓扑，请对额外的磁盘重复此操作。
```

正确挂载所有文件系统：

```sh,label=sh
zpool export -a
zpool import -N -R /mnt rpool
zpool import -N -R /mnt bpool
zfs load-key -a
zfs mount rpool/ROOT/debian
zfs mount -a
```

如有需要，可 `chroot` 进入新安装的系统环境：

```sh,label=sh
mount --make-private --rbind /dev  /mnt/dev
mount --make-private --rbind /proc /mnt/proc
mount --make-private --rbind /sys  /mnt/sys
mount -t tmpfs tmpfs /mnt/run
mkdir /mnt/run/lock
chroot /mnt /bin/bash --login
mount /boot/efi
mount -a
```

在完成所需修复后，执行清理：

```sh,label=sh
exit
mount | grep -v zfs | tac | awk '/\/mnt/ {print $3}' | \
    xargs -i{} umount -lf {}
zpool export -a
reboot
```

### Areca 控制器 {#areca-控制器}

那些需要 `arcsas` 驱动的系统，应将 `arcsas` 添加到文件 `/etc/initramfs-tools/modules` 中，随后运行：

```sh,label=sh
update-initramfs -c -k all
```

如果内核日志中出现类似如下错误：

```sh,label=sh
RIP: 0010:[<ffffffff8101b316>]  [<ffffffff8101b316>] native_read_tsc+0x6/0x20
```

请升级或降级 Areca 驱动。在出现此错误信息的系统上，ZoL 不稳定。

### MPT2SAS 控制器 {#mpt2sas-控制器}

本教程的大多数问题报告都与硬件 `mpt2sas` 相关，这类硬件会进行缓慢的异步磁盘初始化，例如某些 IBM M1015 或刷成参考 LSI 固件的 OEM 卡。

基本问题是，这些控制器上的磁盘要等到常规系统启动完成之后才对 Linux 内核可见，而 ZoL 不会热插拔存储池成员。详见 <https://github.com/zfsonlinux/zfs/issues/330>。

大多数 LSI 卡可与 ZoL 完全兼容。如果你的 LSI 卡出现了上述问题，可在文件 `/etc/default/zfs` 中设置：

```ini,label=ini
ZFS_INITRD_PRE_MOUNTROOT_SLEEP=X
```

系统将在导入存储池之前等待 `X` 秒，以确保所有磁盘都能被识别。

### QEMU/KVM/XEN {#qemu-kvm-xen}

为每块虚拟磁盘设置唯一的序列号（通过 libvirt 或 qemu），例如：

```ini,label=ini
-drive if=none,id=disk1,file=disk1.qcow2,serial=1234567890
```

如果希望在虚拟机中使用 UEFI（而不仅仅是 BIOS 引导），在宿主机上执行：

```sh,label=sh
sudo apt install ovmf
sudo vi /etc/libvirt/qemu.conf
```

取消对以下行的注释：

```ini,label=ini
nvram = [
   "/usr/share/OVMF/OVMF_CODE.fd:/usr/share/OVMF/OVMF_VARS.fd",
   "/usr/share/OVMF/OVMF_CODE.secboot.fd:/usr/share/OVMF/OVMF_VARS.fd",
   "/usr/share/AAVMF/AAVMF_CODE.fd:/usr/share/AAVMF/AAVMF_VARS.fd",
   "/usr/share/AAVMF/AAVMF32_CODE.fd:/usr/share/AAVMF/AAVMF32_VARS.fd"
]
```

然后重启 libvirt 服务：

```sh,label=sh
sudo systemctl restart libvirtd.service
```

### VMware {#vmware}

* 在 vmx 文件或 vSphere 配置中设置：

```ini,label=ini
disk.EnableUUID = "TRUE"
```

这样可以确保在虚拟机中创建别名 `/dev/disk`。
