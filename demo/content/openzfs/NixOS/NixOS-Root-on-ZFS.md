+++
title = "构建以 ZFS 为根文件系统的 NixOS"
template = "page.html"
weight = 21
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/NixOS/NixOS-Root-on-ZFS.md"
nav_key = "openzfs/NixOS/NixOS-Root-on-ZFS"
edit_path = "NixOS/NixOS-Root-on-ZFS.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "在 NixOS 中启用 ZFS 支持", path = "@/openzfs/NixOS/_index.md" }
next = { title = "在 openSUSE 中启用 ZFS 支持", path = "@/openzfs/openSUSE/_index.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "构建以 ZFS 为根文件系统的 NixOS\n构建以 ZFS 为根文件系统的 NixOS { 构建以 zfs 为根文件系统的 nixos} 自定义 除非另有说明，否则不建议在重启到新系统之前进行自定义系统配置。 仅支持 UEFI 本指南仅支持 UEFI。请确保你的计算机以 UEFI 模式启动。 准备工作 { 准备工作} 1. 下载 NixOS Live 镜像，然后从其启动。 2. 连接到互联网。 3. 设置 root 密码或 。 4. 启动 SSH 服务。 5. 从另一台计算机连接。 6. 目标磁盘 使用以下命令列出可用磁盘： 如果使用 virtio 作为磁盘总线，请关闭虚拟机并为磁盘设置序列号。对于 QEMU，使用 。对于 libvirt，编辑 domain XML。示例参见 此页面。 声明磁盘数组： 对于单块磁盘安装，使用： 7. 设置挂载点： 8. 设置分区大小： 设置 swap 大小（单位 GB），如果不希望 swap 占用过多空间则设为 1。 设置磁盘末尾保留空间大小，最少 1GB。 系统安装 { 系统安装} 1. 对磁盘进行分区。 注意：必须清除目标磁盘上所有现有的分区表和数据结构。 对于基于闪存的存储，可使用下面的 blkdiscard 命令完成： 2. 仅为本次安装设置临时加密 swap。这在可用内存较小时非常有用： 3. 仅 LUKS ：为根存储池设置加密的 LUKS 容器： 4. 创建根存储池 未加密 LU\n构建以 ZFS 为根文件系统的 NixOS {#构建以-zfs-为根文件系统的-nixos}\n准备工作 {#准备工作}\n系统安装 {#系统安装}\n系统配置 {#系统配置}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 构建以 ZFS 为根文件系统的 NixOS {#构建以-zfs-为根文件系统的-nixos}


**自定义**

除非另有说明，否则不建议在重启到新系统之前进行自定义系统配置。

**仅支持 UEFI**

本指南仅支持 UEFI。请确保你的计算机以 UEFI 模式启动。

## 准备工作 {#准备工作}

1. 下载 [NixOS Live 镜像](https://nixos.org/download.html#nixos-iso)，然后从其启动。

```sh,label=sh
   sha256sum -c ./nixos-*.sha256

   dd if=input-file of=output-file bs=1M
```

2. 连接到互联网。

3. 设置 root 密码或 `/root/.ssh/authorized_keys`。

4. 启动 SSH 服务。

```sh,label=sh
   systemctl restart sshd
```

5. 从另一台计算机连接。

```sh,label=sh
   ssh root@192.168.1.91
```

6. 目标磁盘

   使用以下命令列出可用磁盘：

```sh,label=sh
   find /dev/disk/by-id/
```

   如果使用 virtio 作为磁盘总线，请关闭虚拟机并为磁盘设置序列号。对于 QEMU，使用 `-drive format=raw,file=disk2.img,serial=AaBb`。对于 libvirt，编辑 domain XML。示例参见 [此页面](https://bugzilla.redhat.com/show_bug.cgi?id=1245013)。

   声明磁盘数组：

```sh,label=sh
   DISK='/dev/disk/by-id/ata-FOO /dev/disk/by-id/nvme-BAR'
```

   对于单块磁盘安装，使用：

```ini,label=ini
   DISK='/dev/disk/by-id/disk1'
```

7. 设置挂载点：

```ini,label=ini
   MNT=$(mktemp -d)
```

8. 设置分区大小：

   设置 swap 大小（单位 GB），如果不希望 swap 占用过多空间则设为 1。

```ini,label=ini
   SWAPSIZE=4
```

   设置磁盘末尾保留空间大小，最少 1GB。

```ini,label=ini
   RESERVE=1
```

## 系统安装 {#系统安装}

1. 对磁盘进行分区。

   注意：必须清除目标磁盘上所有现有的分区表和数据结构。

   对于基于闪存的存储，可使用下面的 blkdiscard 命令完成：

```sh,label=sh
   partition_disk () {
    local disk="${1}"
    blkdiscard -f "${disk}" || true

    parted --script --align=optimal  "${disk}" -- \
    mklabel gpt \
    mkpart EFI 1MiB 4GiB \
    mkpart rpool 4GiB -$((SWAPSIZE + RESERVE))GiB \
    mkpart swap  -$((SWAPSIZE + RESERVE))GiB -"${RESERVE}"GiB \
    set 1 esp on \

    partprobe "${disk}"
   }

   for i in ${DISK}; do
      partition_disk "${i}"
   done
```

2. 仅为本次安装设置临时加密 swap。这在可用内存较小时非常有用：

```sh,label=sh
   for i in ${DISK}; do
      cryptsetup open --type plain --key-file /dev/random "${i}"-part3 "${i##*/}"-part3
      mkswap /dev/mapper/"${i##*/}"-part3
      swapon /dev/mapper/"${i##*/}"-part3
   done
```

3. **仅 LUKS** ：为根存储池设置加密的 LUKS 容器：

```sh,label=sh
   for i in ${DISK}; do
      # 参见 cryptsetup(8) 中的 PASSPHRASE PROCESSING 部分
      printf "YOUR_PASSWD" | cryptsetup luksFormat --type luks2 "${i}"-part2 -
      printf "YOUR_PASSWD" | cryptsetup luksOpen "${i}"-part2 luks-rpool-"${i##*/}"-part2 -
   done
```

4. 创建根存储池

   * 未加密

```sh,label=sh
     # shellcheck disable=SC2046
     zpool create \
         -o ashift=12 \
         -o autotrim=on \
         -R "${MNT}" \
         -O acltype=posixacl \
         -O canmount=off \
         -O dnodesize=auto \
         -O normalization=formD \
         -O relatime=on \
         -O xattr=sa \
         -O mountpoint=none \
         rpool \
         mirror \
        $(for i in ${DISK}; do
           printf '%s ' "${i}-part2";
          done)
```

   * LUKS 加密

```sh,label=sh
     # shellcheck disable=SC2046
     zpool create \
         -o ashift=12 \
         -o autotrim=on \
         -R "${MNT}" \
         -O acltype=posixacl \
         -O canmount=off \
         -O dnodesize=auto \
         -O normalization=formD \
         -O relatime=on \
         -O xattr=sa \
         -O mountpoint=none \
         rpool \
         mirror \
        $(for i in ${DISK}; do
           printf '/dev/mapper/luks-rpool-%s ' "${i##*/}-part2";
          done)
```

   如果不是多磁盘配置，请移除 `mirror`。

5. 创建根系统容器：

```sh,label=sh
   zfs create -o canmount=noauto -o mountpoint=legacy rpool/root
```

   创建系统数据集，使用 `mountpoint=legacy` 管理挂载点：

```sh,label=sh
   zfs create -o mountpoint=legacy rpool/home
   mount -o X-mount.mkdir -t zfs rpool/root "${MNT}"
   mount -o X-mount.mkdir -t zfs rpool/home "${MNT}"/home
```

6. 格式化并挂载 ESP。仅使用其中一个作为 `/boot`，之后需要设置镜像：

```sh,label=sh
   for i in ${DISK}; do
    mkfs.vfat -n EFI "${i}"-part1
   done

   for i in ${DISK}; do
    mount -t vfat -o fmask=0077,dmask=0077,iocharset=iso8859-1,X-mount.mkdir "${i}"-part1 "${MNT}"/boot
    break
   done
```

## 系统配置 {#系统配置}

1. 生成系统配置：

```sh,label=sh
   nixos-generate-config --root "${MNT}"
```

2. 编辑系统配置：

```sh,label=sh
   nano "${MNT}"/etc/nixos/hardware-configuration.nix
```

3. 设置 `networking.hostId`：

```sh,label=sh
   networking.hostId = "abcd1234";
```

4. 如果使用 LUKS，将以下命令的输出添加到系统配置中：

```sh,label=sh
   tee <<EOF
     boot.initrd.luks.devices = {
   EOF

   for i in ${DISK}; do echo \"luks-rpool-"${i##*/}-part2"\".device = \"${i}-part2\"\; ; done

   tee <<EOF
   };
   EOF
```

5. 安装系统并应用配置：

```sh,label=sh
   nixos-install  --root "${MNT}"
```

   等待出现重置 root 密码的提示。

6. 卸载文件系统：

```sh,label=sh
   cd /
   umount -Rl "${MNT}"
   zpool export -a
```

7. 重启：

```sh,label=sh
   reboot
```

8. 设置网络、桌面环境和 swap。

9. 挂载其他 EFI 系统分区，然后设置服务同步其内容。
