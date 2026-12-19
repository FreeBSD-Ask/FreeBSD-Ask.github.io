+++
title = "安装 DragonFly BSD"
template = "page.html"
weight = 90
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/Installation.md"
nav_key = "dragonflybsd/handbook/Installation"
edit_path = "handbook/Installation.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "简介", path = "@/dragonflybsd/handbook/introduction.md" }
next = { title = "UNIX 基础", path = "@/dragonflybsd/handbook/UnixBasics.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "安装 DragonFly BSD\n安装 DragonFly BSD { 安装 dragonfly bsd} 译者注： 原文“给 Linux 切片打标签”的命令漏写了设备参数 ，执行时应为 。 本文档介绍 DragonFly BSD 的安装。此过程使用可启动的 DragonFly CD 或 USB 磁盘镜像，通常称为“Live CD”或“USB 磁盘镜像”。这些镜像可从任一当前镜像站点获取；各镜像站点通过多种协议分发镜像。 建议使用 USB 安装 DragonFly，因为 USB 更快、更灵活。 从 CD 或 USB 安装 { 从 cd 或 usb 安装} 下载 DragonFly BSD { 下载 dragonfly bsd} 选择最近的镜像站点，进入 目录。然后选择安装镜像： 镜像 说明 dfly x86 64 X.X.X REL.iso 用于 CD 与 VM 的未压缩镜像。 dfly x86 64 X.X.X REL.iso.bz2 用于 CD 与 VM 的压缩镜像。 dfly x86 64 X.X.X REL.img.bz2 用于 USB 的压缩镜像。 然后下载 并验证镜像： 创建安装介质 { 创建安装介质} 如果下载的镜像已压缩，请先解压： 闪存盘 { 闪存盘} 接入目标设备并用 dd(1) 复制镜像，即可创建可启动 USB 闪存盘。 在 DragonFly BSD 中，假设设备被识别为 sd8： CD {\n安装 DragonFly BSD {#安装-dragonfly-bsd}\n从 CD 或 USB 安装 {#从-cd-或-usb-安装}\n下载 DragonFly BSD {#下载-dragonfly-bsd}\n创建安装介质 {#创建安装介质}\n闪存盘 {#闪存盘}\ndd if=dfly-x86_64-*_REL.img of=/dev/sd8 bs=1m\nCD {#cd}\ncdrecord -tao dfly-x86_64-*_REL.iso\n执行简单安装 {#执行简单安装}\n手动安装（所有类型，假定整盘） {#手动安装-所有类型-假定整盘}\nfdisk -IB /dev/da0\ndisklabel -r -w -B /dev/da0s1 auto\ndisklabel -e da0s1\n手动非加密安装 {#手动非加密安装}\nnewfs /dev/da0s1a\nnewfs_hammer -L ROOT /dev/da0s1d # HAMMER2 请使用 newfs_hammer2\nmount /dev/da0s1d /mnt\nmkdir /mnt/boot\nmount /dev/da0s1a /mnt/boot\ncpdup /boot /mnt/boot\ncpdup / /mnt\nmv /mnt/etc /mnt/etc.live\nmv /mnt/etc.hdd /mnt/etc\npwd_mkdb -p -d /mnt/etc /mnt/etc/master.passwd\npw -V /mnt/etc userdel installer\n下一行为 HAMMER2\numount /mnt/boot\numount /mnt\nreboot\n手动加密安装 {#手动加密安装}\ndd if=/dev/urandom of=/dev/da0s1b bs=32k\ndd if=/dev/urandom of=/dev/da0s1d bs=32k\nkldload dm\ncryptsetup --key-size 256 --hash sha512 -y luksFormat /dev/da0s1b\ncryptsetup --key-size 256 --hash sha512 -y luksFormat /dev/da0s1d\ncryptsetup luksOpen /dev/da0s1b swap\ncryptsetup luksOpen /dev/da0s1d root # HAMMER2 请使用 rootd 代替 root\nnewfs /dev/da0s1a\nnewfs_hammer -L ROOT /dev/mapper/root # HAMMER2 请使用 newfs_hammer2 /dev/mapper/rootd\nmount /dev/mapper/root /mnt           # HAMMER2 请使用 mount_hammer2 /dev/mapper/rootd /mnt\nmkdir /mnt/boot\nmount /dev/da0s1a /mnt/boot\ncpdup /boot /mnt/boot\ncpdup / /mnt\nmv /mnt/etc /mnt/etc.live\nmv /mnt/etc.hdd /mnt/etc\npwd_mkdb -p -d /mnt/etc /mnt/etc/master.passwd\npw -V /mnt/etc userdel installer\n下一行为 HAMMER2\ncryptsetup luksOpen /dev/serno/SERIALNUMOFDISK.s1b swap\numount /mnt/boot\numount /mnt\nreboot\n使用 rEFInd 在多启动环境中安装到磁盘切片 {#使用-refind-在多启动环境中安装到磁盘切片}\ncamcontrol devlist\nnvmectl info\n对硬盘分区 {#对硬盘分区}\ndd if=/dev/zero of=/dev/nvme0 count=1024 bs=1m\ngpt destroy nvme0\ngpt create -f nvme0\ngpt -v show -l nvme0\ndmesg | grep blksize\ngpt add -i 0 -s 1048576 -t efi nvme0\ngpt label -i 0 -l \"EFI System\" nvme0\ngpt add -i 1 -s 419430400 -t dfly nvme0\ngpt label -i 1 -l \"DragonFly BSD\" nvme0\ndisklabel64 -r -w nvme0s1 auto\ndisklabel64 -e nvme0s1\ngpt add -i 2 -s  419430400 -t \"Unused\" nvme0\ngpt label -i 2 -l \"OpenBSD\" nvme0\ngpt add -i 3 -t linux nvme0\ngpt label -i 3 -l \"Linux\"\n将 rEFInd 安装到 ESP {#将-refind-安装到-esp}\nnewfs_msdos nvme0s0\nmkdir /efimnt\nmount_msdos /dev/nvme0s0 /efimnt\nmkdir -p /efimnt/EFI/BOOT\nmkdir /usb\ncd /efimnt/EFI/BOOT\ncamcontrol devlist\nmount_msdos /dev/da9s1 /usb\ncp -r /usb/refind-bin-x.y.z/refind/* .\numount /usb\nrmdir /usb\nrm -rf *aa64* *ia32*\nmv refind_x64.efi bootx64.efi\ncp /boot/boot1.efi bootx64-dragonflybsd.efi\nmv refind.conf-sample refind.conf\nvi refind.conf\ncd\numount /efimnt\nrmdir /efimnt\n使用扩展 HAMMER2 磁盘布局的手动安装 {#使用扩展-hammer2-磁盘布局的手动安装}\nmount -p\nmount_hammer2 nvme0s1d /mnt\nmkdir /mnt/boot\nmount nvme0s1a /mnt/boot\nhammer2 -s /mnt pfs-create usr\nhammer2 -s /mnt pfs-create usr.dports\nhammer2 -s /mnt pfs-create usr.local\nhammer2 -s /mnt pfs-create usr.src\nhammer2 -s /mnt pfs-create var\nhammer2 -s /mnt pfs-create home\nhammer2 -s /mnt pfs-create build\nhammer2 pfs-list /mnt\nmkdir /mnt/usr\nmount_hammer2 @usr /mnt/usr\nmkdir /mnt/usr/dports\nmkdir /mnt/usr/local\nmkdir /mnt/usr/src\nmkdir /mnt/var\nmkdir /mnt/build\nmount_hammer2 @usr.dports /mnt/usr/dports\nmount_hammer2 @usr.local /mnt/usr/local\nmount_hammer2 @usr.src /mnt/usr/src\nmount_hammer2 @var /mnt/var\nmount_hammer2 @build /mnt/build\nmkdir /mnt/build/usr.distfiles\nmkdir /mnt/build/usr.obj\nmkdir /mnt/build/var.cache\nmkdir /mnt/build/var.crash\nmkdir /mnt/build/var.log\nmkdir /mnt/build/var.run\nmkdir /mnt/build/var.spool\nmkdir /mnt/usr/distfiles\nmkdir /mnt/var/crash\nmkdir /mnt/var/log\nmkdir /mnt/var/run\nmkdir /mnt/var/spool\nmount_null /mnt/build/var.crash /mnt/var/crash\nmount_null /mnt/build/var.log /mnt/var/log\nmount_null /mnt/build/var.run /mnt/var/run\nmount_null /mnt/build/var.spool /mnt/var/spool\nmount_null /mnt/build/usr.distfiles /mnt/usr/distfiles\ncpdup / /mnt\ncpdup /boot /mnt/boot\ncpdup /usr /mnt/usr\ncpdup /usr/local /mnt/usr/local\ncpdup /var /mnt/var\ncpdup /var/crash /mnt/var/crash\ncpdup /var/log /mnt/var/log\ncpdup /var/run /mnt/var/run\ncpdup /var/spool /mnt/var/spool\nmv /mnt/etc /mnt/etc.live\nmv /mnt/etc.hdd /mnt/etc\npwd_mkdb -p -d /mnt/etc /mnt/etc/master.passwd\npw -V /mnt/etc userdel installer\ncp /mnt/etc.live/fstab.example /mnt/etc/fstab\nvi /mnt/etc/fstab\nvi /mnt/boot/loader.conf\numount /mnt/boot\numount /mnt/usr/distfiles\numount /mnt/usr/dports\numount /mnt/usr/local\numount /mnt/usr/src\numount /mnt/var/crash\numount /mnt/var/log\numount /mnt/var/run\numount /mnt/var/spool\numount /mnt/usr\numount /mnt/var\numount /mnt/build\numount /mnt\nhalt\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 安装 DragonFly BSD {#安装-dragonfly-bsd}

> **译者注：** 原文“给 Linux 切片打标签”的命令漏写了设备参数 `nvme0`，执行时应为 `gpt label -i 3 -l "Linux" nvme0`。

本文档介绍 DragonFly BSD 的安装。此过程使用可启动的 DragonFly CD 或 USB 磁盘镜像，通常称为“Live CD”或“USB 磁盘镜像”。这些镜像可从任一当前镜像站点获取；各镜像站点通过多种协议分发镜像。

建议使用 USB 安装 DragonFly，因为 USB 更快、更灵活。

------------------------------------------------------------------------

## 从 CD 或 USB 安装 {#从-cd-或-usb-安装}

### 下载 DragonFly BSD {#下载-dragonfly-bsd}

选择最近的[镜像](https://www.dragonflybsd.org/mirrors/)站点，进入 `iso-images/` 目录。然后选择安装镜像：

| 镜像 | 说明 |
| --- | --- |
| **dfly-x86_64-X.X.X_REL.iso** | 用于 CD 与 VM 的未压缩镜像。 |
| **dfly-x86_64-X.X.X_REL.iso.bz2** | 用于 CD 与 VM 的压缩镜像。 |
| **dfly-x86_64-X.X.X_REL.img.bz2** | 用于 USB 的压缩镜像。 |

然后下载 `md5.txt` 并验证镜像：

```console,label=console
$ md5 -C md5.txt dfly-x86_64-X.X.X_REL.*
(MD5) dfly-x86_64-X.X.X_REL.img.bz2: OK
(MD5) dfly-x86_64-X.X.X_REL.iso: OK
(MD5) dfly-x86_64-X.X.X_REL.iso.bz2: OK
```

### 创建安装介质 {#创建安装介质}

如果下载的镜像已压缩，请先解压：

```sh,label=sh
$ bzip2 -d dfly-x86_64-X.X.X_REL.iso.bz2
```

#### 闪存盘 {#闪存盘}

接入目标设备并用 [dd(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=dd&section=1) 复制镜像，即可创建可启动 USB 闪存盘。

在 DragonFly BSD 中，假设设备被识别为 sd8：

```sh,label=sh
# dd if=dfly-x86_64-*_REL.img of=/dev/sd8 bs=1m
```

#### CD {#cd}

DragonFly 的镜像太大，无法放入 CD-ROM，但可以放入 DVD。

你可以使用 [cdrecord(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=cdrecord&section=1) 在 DragonFly BSD 上创建可启动 CD：

```sh,label=sh
# cdrecord -tao dfly-x86_64-*_REL.iso
```

### 执行简单安装 {#执行简单安装}

安装程序的目标是以最少的用户干预完成 DragonFly BSD 安装。事实上，你通常只需按 \[Enter\] 就能获得良好的 DragonFly BSD 安装，只有在做选择时才需要把手移到键盘其他位置。

显示 [dmesg(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dmesg&section=8) 后，你会看到安装程序的第一个问题：

```console,label=console
...
Welcome to DragonFly!

To start the installer, login as 'installer'. To just get a shell prompt, login as 'root'

DragonFly/x86_64 (Amnesiac) (ttyv0)

login:
```

输入 `installer` 并按 \[Enter\]，然后按说明操作。

## 手动安装（所有类型，假定整盘） {#手动安装-所有类型-假定整盘}

**警告！** 这些说明假定 `da0` 是你要安装到的驱动器，并且你从其他地方启动。这些说明中的 `da0` 不得包含你用于启动系统的任何内容。通常你会从其他介质启动，例如 USB 盘、CD 或网络。

**警告！** 这些说明假定你不与任何其他操作系统共享该驱动器，并且驱动器上没有你希望保留的数据。一般来说，我的建议是不要设置多操作系统启动（在折腾其他安装时太容易误把它们抹掉）。相反，不妨购置一个热插拔硬盘位，把每个操作系统放在各自的 SSD 上。

要手动安装，需要初始化磁盘。DragonFlyBSD 使用修改过的 fdisk，它让内核识别 fdisk 支持的最大尺寸，并把这个尺寸转换为整个磁盘的实际尺寸，因此适用于任意大小的磁盘。你需要安装引导扇区，还要设置可启动的 DragonFlyBSD 磁盘标签。

```sh,label=sh
# fdisk -IB /dev/da0
```

```sh,label=sh
# disklabel -r -w -B /dev/da0s1 auto
```

编辑标签并创建三个分区：a、b 与 d。`a` 分区将作为 /boot，需要是 1GB 的 UFS 分区。`b` 是交换分区，大小应约为主内存的 2 倍（我们建议至少 4GB 或更多，尤其是如果你将运行浏览器）。`d` 是你的根分区。

```sh,label=sh
# disklabel -e da0s1
```

```ini,label=ini
a: 1G 0 4.2BSD
b: 8G * swap
d: * * HAMMER
```

如果打算使用 HAMMER2 文件系统，只需在 d: 行用 HAMMER2 代替 HAMMER。

## 手动非加密安装 {#手动非加密安装}

格式化文件系统并挂载它们：

```sh,label=sh
# newfs /dev/da0s1a
# newfs_hammer -L ROOT /dev/da0s1d # HAMMER2 请使用 newfs_hammer2
# mount /dev/da0s1d /mnt
# mkdir /mnt/boot
# mount /dev/da0s1a /mnt/boot
```

挂载后，从可用的 DragonFly 安装复制。来源可以是安装介质，也可以是在你已设置网络并且某处有服务器时通过 NFS。由于我们有两个分区，需要两条 cpdup 命令。如果镜像来源被分成额外的分区，你可能需要分别 cpdup 每个分区（cpdup 名义上会在源上的挂载边界停止）：

```sh,label=sh
# cpdup /boot /mnt/boot
# cpdup / /mnt

# mv /mnt/etc /mnt/etc.live
# mv /mnt/etc.hdd /mnt/etc
# pwd_mkdb -p -d /mnt/etc /mnt/etc/master.passwd
# pw -V /mnt/etc userdel installer
```

最后，编辑“/mnt/boot/loader.conf”、“/mnt/etc/fstab”与“/mnt/etc/rc.conf”，使其指向你的磁盘。至少需要在“/mnt/boot/loader.conf”中包含以下行（我们建议按序列号配置，序列号可从 dmesg 输出中获得；如果你不想这样，则使用驱动器名称，可能类似 `da0s1d`）：

```ini,label=ini
vfs.root.mountfrom="hammer:serno/SERIALNUMOFDISK.s1d" # HAMMER2 请使用 vfs.root.mountfrom="hammer2:serno/SERIALNUMOFDISK.s1d"
```

你的“/etc/fstab”文件应包含类似以下内容：

```ini,label=ini
serno/SERIALNUMOFDISK.s1a    /boot           ufs     rw              1 1
serno/SERIALNUMOFDISK.s1b    none            swap    sw              0 0
serno/SERIALNUMOFDISK.s1d    /               hammer  rw              1 1
# 下一行为 HAMMER2
#serno/SERIALNUMOFDISK.s1d    /               hammer2  rw              1 1
```

最后，卸载分区并重启机器。机器重置后、进入 BIOS 之前，拔下安装介质：

```sh,label=sh
# umount /mnt/boot
# umount /mnt
# reboot
```

## 手动加密安装 {#手动加密安装}

要设置加密系统，请按上面的通用非加密步骤操作。确保启动驱动器上有“/boot/kernel/initrd.img.gz”文件，因为系统需要通过 MD0 引导才能挂载加密的根。在本例中，我也加密了交换分区。

如果你的驱动器分区此前包含未加密数据并希望擦除，可以把 /dev/urandom 用 dd 写到目标分区。这可能需要很多小时，因此你可能会决定跳过这个可选步骤：

```sh,label=sh
# dd if=/dev/urandom of=/dev/da0s1b bs=32k
# dd if=/dev/urandom of=/dev/da0s1d bs=32k
```

如下所示设置加密的交换分区与根分区（注意输入的密码，解密时键盘将处于 qwerty 布局，之后可通过修改 initrd 更改）：

```sh,label=sh
# kldload dm
# cryptsetup --key-size 256 --hash sha512 -y luksFormat /dev/da0s1b
# cryptsetup --key-size 256 --hash sha512 -y luksFormat /dev/da0s1d
# cryptsetup luksOpen /dev/da0s1b swap
# cryptsetup luksOpen /dev/da0s1d root # HAMMER2 请使用 rootd 代替 root
```

格式化文件系统并挂载它们。注意启动分区未加密。

```sh,label=sh
# newfs /dev/da0s1a
# newfs_hammer -L ROOT /dev/mapper/root # HAMMER2 请使用 newfs_hammer2 /dev/mapper/rootd
# mount /dev/mapper/root /mnt           # HAMMER2 请使用 mount_hammer2 /dev/mapper/rootd /mnt
# mkdir /mnt/boot
# mount /dev/da0s1a /mnt/boot
```

挂载后，从可用的 DragonFly 安装复制。来源可以是安装介质，也可以是在你已设置网络并且某处有服务器时通过 NFS。由于我们有两个分区，需要两条 cpdup 命令。如果镜像来源被分成额外的分区，你可能需要分别 cpdup 每个分区（cpdup 名义上会在源上的挂载边界停止）：

```sh,label=sh
# cpdup /boot /mnt/boot
# cpdup / /mnt

# mv /mnt/etc /mnt/etc.live
# mv /mnt/etc.hdd /mnt/etc
# pwd_mkdb -p -d /mnt/etc /mnt/etc/master.passwd
# pw -V /mnt/etc userdel installer
```

最后，编辑“/mnt/boot/loader.conf”、“/mnt/etc/fstab”与“/mnt/etc/rc.conf”，使其指向你的磁盘。至少需要在“/mnt/boot/loader.conf”中包含以下行（我们建议按序列号配置，序列号可从 dmesg 输出中获得；如果你不想这样，则使用驱动器名称，可能类似 `da0s1d`）：

```ini,label=ini
initrd.img_load="YES"
initrd.img_type="md_image"
vfs.root.mountfrom="ufs:md0s0"
vfs.root.realroot="crypt:hammer:serno/SERIALNUMOFDISK.s1d:root" # HAMMER2 请使用 vfs.root.realroot="crypt:hammer2:serno/SERIALNUMOFDISK.s1d:rootd"
dm_load="YES"
dm_target_crypt_load="YES"
```

你可能会注意到，在 HAMMER2 的情况下我们使用 rootd，这是因为无法向 initrd 中的 rcmount_crypt 脚本传递 HAMMER2 标签，因此映射名称必须以 d 结尾，以便 mount_hammer2 自动使用 ROOT 标签挂载。

你的“/etc/fstab”文件应包含类似以下内容：

```ini,label=ini
serno/SERIALNUMOFDISK.s1a    /boot           ufs     rw              1 1
/dev/mapper/root              /               hammer  rw              1 1
# 下一行为 HAMMER2
#/dev/mapper/rootd              /               hammer2  rw              1 1
```

可以在“/etc/rc.local”文件中用以下行设置加密交换分区：

```sh,label=sh
# cryptsetup luksOpen /dev/serno/SERIALNUMOFDISK.s1b swap
#swapon /dev/mapper/swap
```

最后，卸载分区并重启机器。机器重置后、进入 BIOS 之前，拔下安装介质：

```sh,label=sh
# umount /mnt/boot
# umount /mnt
# reboot
```

## 使用 rEFInd 在多启动环境中安装到磁盘切片 {#使用-refind-在多启动环境中安装到磁盘切片}

目前，DragonFly BSD 安装程序只支持整盘安装。显然，这种设置不适合与其他操作系统多启动，因为每个操作系统都驻留在自己的硬盘切片上。因此，多启动时需要把 DragonFly 安装到硬盘切片。为此，必须手动安装。

[rEFInd](http://www.rodsbooks.com/refind) 是用于统一可扩展固件接口（UEFI）机器的强大引导管理器，如今这类机器非常普遍。在开始 DragonFly 安装之前，请下载最新 rEFInd 版本的[二进制 zip 文件](http://www.rodsbooks.com/refind/getting.html)，解压并写入 USB 盘。

用安装介质启动 DragonFly 后，以 root 登录。要查看硬盘如何被识别，请执行：

```sh,label=sh
# camcontrol devlist
```

以列出 IDE/SCSI 设备；或者，如果你有固态硬盘（SSD），执行：

```sh,label=sh
# nvmectl info
```

IDE/SCSI 驱动器会被识别为 ad0/da0（见[磁盘切片、分区与本地 UNIX 文件系统](@/dragonflybsd/handbook/UnixBasics.md)），现代 SSD 会被识别为 nvme0。为简单起见，下文假定是 nvme 设备。如果你有 IDE/SCSI 驱动器，只需在以下说明中用 ad0/da0 代替 nvme0。

### 对硬盘分区 {#对硬盘分区}

为安全起见，先清除磁盘驱动器起始扇区中此前分区留下的残余：

```sh,label=sh
# dd if=/dev/zero of=/dev/nvme0 count=1024 bs=1m
```

这里假定使用 GUID 分区表（GPT）分区（参见 gpt 手册页）。

销毁任何现有 GPT 分区表：

```sh,label=sh
# gpt destroy nvme0
```

创建新的分区表：

```sh,label=sh
# gpt create -f nvme0
```

要查看当前分区表，可以执行：

```sh,label=sh
# gpt -v show -l nvme0
```

在开始添加切片之前，请注意切片大小以磁盘驱动器扇区数指定。通常一个扇区为 512 字节。要检查这一点，可以运行：

```sh,label=sh
# dmesg | grep blksize
```

输出会类似：

```console,label=console
nvme0: Disk nvme0 ns=1 blksize=512 lbacnt=1000215216 cap=476GB serno=S33UNB0J606162-1
```

这确认扇区大小为 512 字节。因此，如果需要一个大小为 S 字节的切片，必须为其指定 S/512 个扇区。

首先，必须创建 512 MiB 的 EFI 系统分区（ESP）。ESP 将是你的第一个切片，因此切片号为 0。对应的扇区数为 (512 \* 1024 \*\* 2) / 512 = 1048576：

```sh,label=sh
# gpt add -i 0 -s 1048576 -t efi nvme0
```

在上面的命令中，-i 指定切片号 0，-s 指定切片大小（扇区数），-t 指定切片类型。

给 EFI 切片一个 UTF-8 标签：

```sh,label=sh
# gpt label -i 0 -l "EFI System" nvme0
```

创建例如 200 GiB 的 DragonFly 切片：

```sh,label=sh
# gpt add -i 1 -s 419430400 -t dfly nvme0
```

给 DragonFly 切片打标签：

```sh,label=sh
# gpt label -i 1 -l "DragonFly BSD" nvme0
```

现在可以在 DragonFly 切片上创建 disklabel 分区。通常希望磁盘布局包含用于 /boot 的“a”分区、用于交换空间的“b”分区以及用于根文件系统的“d”分区。

为 DragonFly 切片创建标准的原始磁盘标签：

```sh,label=sh
# disklabel64 -r -w nvme0s1 auto
```

在 DragonFly 切片上创建 disklabel 分区：

```sh,label=sh
# disklabel64 -e nvme0s1
```

上面的命令会打开文本编辑器，你可以在其中描述要添加的分区及其大小和文件系统类型。对于上述布局，可以添加以下三行：

```ini,label=ini
a: 1G * 4.2BSD
b: 16G * swap
d: * * HAMMER2
```

这样就指定了大小为 1 GiB、承载 UFS 文件系统的“a”分区，大小为 16 GiB 的交换分区“b”，以及占据 DragonFly 切片剩余空间、用于根文件系统的“d”分区。[交换空间大小](https://itsfoss.com/swap-size)取决于可用内存。

现在可以继续为计划安装的其他操作系统添加切片。例如，添加 200 GiB 的 OpenBSD 切片：

```sh,label=sh
# gpt add -i 2 -s  419430400 -t "Unused" nvme0
```

上面的命令不支持指定 `-t "OpenBSD"`。你必须在之后安装 OpenBSD 时修改该分区类型。

给 OpenBSD 切片打标签：

```sh,label=sh
# gpt label -i 2 -l "OpenBSD" nvme0
```

要添加占据磁盘驱动器剩余空间的 Linux 切片：

```sh,label=sh
# gpt add -i 3 -t linux nvme0
```

给 Linux 切片打标签：

```sh,label=sh
# gpt label -i 3 -l "Linux"
```

### 将 rEFInd 安装到 ESP {#将-refind-安装到-esp}

用 FAT 文件系统格式化 ESP 切片：

```sh,label=sh
# newfs_msdos nvme0s0
```

为 ESP 创建挂载点：

```sh,label=sh
# mkdir /efimnt
```

挂载 ESP：

```sh,label=sh
# mount_msdos /dev/nvme0s0 /efimnt
```

创建 ESP 所需的目录结构：

```sh,label=sh
# mkdir -p /efimnt/EFI/BOOT
```

为装有 rEFInd 可执行文件的 USB 盘创建挂载点：

```sh,label=sh
# mkdir /usb
```

进入 ESP 的 EFI/BOOT 目录：

```sh,label=sh
# cd /efimnt/EFI/BOOT
```

插入装有 rEFInd 可执行文件的 USB 盘。插入后，系统会报告新设备。可以通过执行以下命令再次确认它如何被识别：

```sh,label=sh
# camcontrol devlist
```

假设 USB 盘被识别为 /dev/da9，挂载装有 rEFInd 可执行文件的 USB 盘：

```sh,label=sh
# mount_msdos /dev/da9s1 /usb
```

把 rEFInd 可执行文件复制到当前目录（假设 rEFInd 版本为 x.y.z）：

```sh,label=sh
# cp -r /usb/refind-bin-x.y.z/refind/* .
```

卸载装有 rEFInd 可执行文件的 USB 盘并删除其挂载点：

```sh,label=sh
# umount /usb
# rmdir /usb
```

删除不必要的驱动、EFI 可执行文件与工具。例如，对于 amd64 机器，必须删除 *aa64* 与 *ia32* 文件和目录：

```sh,label=sh
# rm -rf *aa64* *ia32*
```

重命名 rEFInd 可执行文件：

```sh,label=sh
# mv refind_x64.efi bootx64.efi
```

以不同名称复制 DragonFly BSD 的 boot1.efi：

```sh,label=sh
# cp /boot/boot1.efi bootx64-dragonflybsd.efi
```

重命名 rEFInd 配置文件：

```sh,label=sh
# mv refind.conf-sample refind.conf
```

编辑 refind.conf：

```sh,label=sh
# vi refind.conf
```

添加以下段落：

```ini,label=ini
menuentry "DragonFly BSD" {
  loader /EFI/BOOT/bootx64-dragonflybsd.efi
  icon /EFI/BOOT/icons/os_freebsd.png
}
```

你可能会问，为什么上面提供的是 FreeBSD 图标？目前 rEFInd 不附带 os_dragonflybsd.png 图标。如果你愿意，可以自己创建一个并复制到 ./icons 目录；它必须是 128 x 128 的 png，或者使用[这个主题](https://github.com/indgy/refind-bsd-black)。

当然，之后安装其他操作系统时，必须在 refind.conf 文件中为它们提供相关条目，并把必要的启动可执行文件复制到 ESP。相关信息通常由操作系统提供，或作为 rEFInd 文档的一部分提供——refind.conf 本身附有详细的说明，并包含许多操作系统的示例条目。

注意：安装其他操作系统时，确保它们的安装程序不会覆盖你刚创建的 ESP。因此，不要让操作系统安装程序安装 rEFInd 或任何其他引导加载器。相反，完成安装后，只需把少数相关文件复制到 ESP，并在 refind.conf 中建立相应条目。例如，对于 OpenBSD，在完成安装后、重启之前，把 /mnt/usr/mdec/BOOTX64.EFI 复制到 USB 盘；然后启动进入 DragonFly，把该文件复制到 ESP 的 EFI/BOOT 下，并重命名为 bootx64-openbsd.efi；在 refind.conf 中添加相应条目，同样使用不同的图标，因为目前也没有 OpenBSD 图标。对于 Linux，必须把内核镜像（vmlinuz-generic-版本号）与相应的 initrd 镜像（initrd.gz）复制到 EFI/BOOT 的子文件夹，并按 refind.conf 中的示例创建相应条目。下次重启时，rEFInd 菜单应把 DragonFly 与其他操作系统列为启动选项。

离开 ESP：

```sh,label=sh
# cd
```

卸载 ESP：

```sh,label=sh
# umount /efimnt
```

删除 ESP 的挂载点：

```sh,label=sh
# rmdir /efimnt
```

现在可以继续用你选择的文件系统格式化 DragonFly disklabel 分区，并按上文“手动非加密安装”一节所述安装 DragonFly。重启后，你应该会看到 rEFInd 菜单提示选择要启动的操作系统。

## 使用扩展 HAMMER2 磁盘布局的手动安装 {#使用扩展-hammer2-磁盘布局的手动安装}

[HAMMER](https://leaf.dragonflybsd.org/cgi/web-man?command=hammer&section=ANY) 是一种允许在其中创建伪文件系统（PFS）的文件系统，这些 PFS 动态共享公共存储空间。简而言之，可以把 HAMMER 看作带有非固定大小逻辑卷（PFS）的逻辑卷管理器（LVM）。每个 PFS 从 HAMMER 文件系统获得所需的空间。这里我们考虑 [HAMMER2](https://leaf.dragonflybsd.org/cgi/web-man?command=hammer2&section=ANY) 文件系统，它是 HAMMER 的后继者。

本节展示如何创建以下磁盘布局：

```console,label=console
# mount -p
nvme0s1d        /       hammer2 rw          1 1
devfs           /dev        devfs   rw,nosymfollow      0 0
/dev/nvme0s1a       /boot       ufs     rw          1 1
@usr            /usr        hammer2 rw          0 0
@usr.dports     /usr/dports hammer2 rw          0 0
@usr.local      /usr/local  hammer2 rw          0 0
@usr.src        /usr/src    hammer2 rw          0 0
@var            /var        hammer2 rw          0 0
@home           /home       hammer2 rw,nosuid       0 0
@build          /build      hammer2 rw          0 0
/build/usr.distfiles    /usr/distfiles  null    rw          0 0
/build/usr.obj      /usr/obj    null    rw          0 0
/build/var.cache    /var/cache  null    rw          0 0
/build/var.crash    /var/crash  null    rw          0 0
/build/var.log      /var/log    null    rw          0 0
/build/var.run      /var/run    null    rw          0 0
/build/var.spool    /var/spool  null    rw          0 0
tmpfs           /tmp        tmpfs   rw,noexec,nosuid,nodev  0 0
tmpfs           /var/tmp    tmpfs   rw,noexec,nosuid,nodev  0 0
tmpfs           /var/run/shm    tmpfs   rw          0 0
procfs          /proc       procfs  rw          0 0
```

前面以“@”开头的条目是 PFS。这个布局相对复杂，因为它为许多 UNIX 安装中单独挂载的目录使用独立 PFS。此外，不需要备份的文件系统挂载在 /build PFS 下，这有点像 DragonFly 中的暂存空间。/tmp 与 /var/tmp 用 tmpfs 实现。

下文假定你已经启动安装介质、以 root 登录、对硬盘分片并创建了用于 /boot 的“a”分区（用 UFS 格式化）、用于交换空间的“b”分区，以及用于 / 的“d”分区（用 HAMMER2 格式化）。还假定磁盘驱动器被识别为 nvme0。如果你的驱动器被识别为其他名称，例如 da0，只需在以下命令中用 da0 代替 nvme0。

注意：创建挂载点并挂载磁盘分区时，务必记住目录层级决定命令顺序。更具体地说，如果分区 B 要挂载到分区 A 的目录下，则必须先挂载分区 A，然后在 A 上创建分区 B 的挂载点，最后挂载分区 B。如果先创建挂载点再挂载分区而不遵守层级，就会遇到麻烦 :-)。请对此保持警惕。

那么，让我们创建布局。

挂载 disklabel 分区（交换分区不挂载）：

```sh,label=sh
# mount_hammer2 nvme0s1d /mnt
# mkdir /mnt/boot
# mount nvme0s1a /mnt/boot
```

注意，先挂载 / 分区，然后在已挂载的 / 上创建 /boot 的挂载点，最后挂载 /boot 分区。这一命令顺序由上文注释中讨论的文件系统层级决定。

创建 HAMMER2 PFS。已挂载 HAMMER2 ROOT 文件系统的路径通过 -s 参数指定：

```sh,label=sh
# hammer2 -s /mnt pfs-create usr
# hammer2 -s /mnt pfs-create usr.dports
# hammer2 -s /mnt pfs-create usr.local
# hammer2 -s /mnt pfs-create usr.src
# hammer2 -s /mnt pfs-create var
# hammer2 -s /mnt pfs-create home
# hammer2 -s /mnt pfs-create build
```

要查看创建的 PFS，可以执行：

```sh,label=sh
# hammer2 pfs-list /mnt
```

创建挂载点并挂载 PFS，注意目录层级（参见上文关于创建挂载点与挂载分区的注释）：

```sh,label=sh
# mkdir /mnt/usr
# mount_hammer2 @usr /mnt/usr

# mkdir /mnt/usr/dports
# mkdir /mnt/usr/local
# mkdir /mnt/usr/src
# mkdir /mnt/var
# mkdir /mnt/build

# mount_hammer2 @usr.dports /mnt/usr/dports
# mount_hammer2 @usr.local /mnt/usr/local
# mount_hammer2 @usr.src /mnt/usr/src
# mount_hammer2 @var /mnt/var
# mount_hammer2 @build /mnt/build
```

注意，这些目录中有一些在安装介质上不存在对应目录（/usr/dports 与 /usr/src），或者对应目录为空（/build 与 /home）。你可能会问，既然 /usr/dports 与 /usr/src 将保持为空，为什么还要挂载它们；答案是，由于 cpdup 不跨越挂载边界，这可以防止稍后从安装介质复制 /usr 时，cpdup 询问是否删除它们（因为它们在安装介质上不存在）。无需挂载 /home，因为它是独立文件系统，将保持为空。在 /build 上，我们为通常不需要备份的文件系统创建目录。稍后，我们会把这些目录 null 挂载到层级中各自的挂载点。

为通常不需要备份的文件系统创建目录：

```sh,label=sh
# mkdir /mnt/build/usr.distfiles
# mkdir /mnt/build/usr.obj
# mkdir /mnt/build/var.cache
# mkdir /mnt/build/var.crash
# mkdir /mnt/build/var.log
# mkdir /mnt/build/var.run
# mkdir /mnt/build/var.spool
```

为安装介质上不存在的 /build null 挂载创建挂载点：

```sh,label=sh
# mkdir /mnt/usr/distfiles
```

为非空的 /build null 挂载创建挂载点：

```sh,label=sh
# mkdir /mnt/var/crash
# mkdir /mnt/var/log
# mkdir /mnt/var/run
# mkdir /mnt/var/spool
```

无需为安装介质上存在的空 /build null 挂载（/usr/obj 与 /var/cache）创建挂载点，因为它们稍后会随 /usr 与 /var 一起由 cpdup 复制。

挂载非空的 /build null 挂载：

```sh,label=sh
# mount_null /mnt/build/var.crash /mnt/var/crash
# mount_null /mnt/build/var.log /mnt/var/log
# mount_null /mnt/build/var.run /mnt/var/run
# mount_null /mnt/build/var.spool /mnt/var/spool
```

挂载 /usr/distfiles，因为它在安装介质的 /usr 下不存在（以防稍后复制 /usr 时 cpdup 询问是否删除它）：

```sh,label=sh
# mount_null /mnt/build/usr.distfiles /mnt/usr/distfiles
```

接下来复制非空文件系统，完成 DragonFly 的安装。幸运的是，cpdup 不会跨越源或目标上的挂载边界，因此需要几条命令：

```sh,label=sh
# cpdup / /mnt
# cpdup /boot /mnt/boot
# cpdup /usr /mnt/usr
# cpdup /usr/local /mnt/usr/local
# cpdup /var /mnt/var
```

复制非空的 /build null 挂载：

```sh,label=sh
# cpdup /var/crash /mnt/var/crash
# cpdup /var/log /mnt/var/log
# cpdup /var/run /mnt/var/run
# cpdup /var/spool /mnt/var/spool
```

DragonFly BSD 使用的 /etc 与安装介质上的不同。安装介质上的 /etc 仅在安装期间使用；永久使用的是 /etc.hdd 目录。你可以删除 /etc，但最好把它保存为 /etc.live：

```sh,label=sh
# mv /mnt/etc /mnt/etc.live
# mv /mnt/etc.hdd /mnt/etc
# pwd_mkdb -p -d /mnt/etc /mnt/etc/master.passwd
# pw -V /mnt/etc userdel installer
```

/etc.hdd 中没有示例 fstab。必须从 /etc.live 复制：

```sh,label=sh
# cp /mnt/etc.live/fstab.example /mnt/etc/fstab
```

在 fstab 中列出所有挂载项：

```sh,label=sh
# vi /mnt/etc/fstab
```

输入以下内容：

```ini,label=ini
/dev/nvme0s1a /boot ufs rw 1 1
/dev/nvme0s1b none swap sw 0 0
/dev/nvme0s1d / hammer2 rw 1 1
@usr /usr hammer2 rw 0 0
@usr.dports /usr/dports hammer2 rw 0 0
@usr.local /usr/local hammer2 rw 0 0
@usr.src /usr/src hammer2 rw 0 0
@var /var hammer2 rw 0 0
@home /home hammer2 rw,nosuid 0 0
@build /build hammer2 rw 0 0
/build/usr.distfiles /usr/distfiles null rw 0 0
/build/usr.obj /usr/obj null rw 0 0
/build/var.cache /var/cache null rw 0 0
/build/var.crash /var/crash null rw 0 0
/build/var.log /var/log null rw 0 0
/build/var.run /var/run null rw 0 0
/build/var.spool /var/spool null rw 0 0
tmpfs /tmp tmpfs rw,nosuid,noexec,nodev 0 0
tmpfs /var/tmp tmpfs rw,nosuid,noexec,nodev 0 0
proc /proc procfs rw 0 0
```

现在指定正确的根文件系统：

```sh,label=sh
# vi /mnt/boot/loader.conf
```

添加以下内容：

```ini,label=ini
vfs.root.mountfrom="hammer2:nvme0s1d"
```

卸载已挂载的文件系统：

```sh,label=sh
# umount /mnt/boot
# umount /mnt/usr/distfiles
# umount /mnt/usr/dports
# umount /mnt/usr/local
# umount /mnt/usr/src
# umount /mnt/var/crash
# umount /mnt/var/log
# umount /mnt/var/run
# umount /mnt/var/spool
# umount /mnt/usr
# umount /mnt/var
# umount /mnt/build
# umount /mnt
```

停机，以便你有时间取出安装介质：

```sh,label=sh
# halt
```

等待系统停机，然后取出安装介质，最后按任意键重启。
