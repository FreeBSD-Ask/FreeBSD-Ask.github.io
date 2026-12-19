+++
title = "在 FreeBSD 上以 lsblk(8) 风格列出块设备"
template = "page.html"
weight = 17
date = 2026-12-18T00:41:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/list-block-devices-on-freebsd-lsblk8-style.md"
nav_key = "articles/2025-01/list-block-devices-on-freebsd-lsblk8-style"
edit_path = "2025-01/list-block-devices-on-freebsd-lsblk8-style.md"
updated = "2026-12-18T00:41:12+08:00"
prev = { title = "使用 Pacemaker 与 Corosync 构建 FreeBSD 集群", path = "@/articles/2025-01/freebsd-cluster-with-pacemaker-and-corosync.md" }
next = { title = "新型 ZFS 启动环境工具", path = "@/articles/2025-01/new-zfs-boot-environments-tool.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "在 FreeBSD 上以 lsblk(8) 风格列出块设备\n在 FreeBSD 上以 lsblk(8) 风格列出块设备 { 在 freebsd 上以 lsblk 8 风格列出块设备} List Block Devices on FreeBSD lsblk(8) Style 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 2019/09/27 当我不得不在 Linux 上干活时，常常想念 FreeBSD 上许多好用的工具，仅举几例： sockstat gstat top b o res top m io o total usbconfig rcorder beadm / bectl idprio / rtprio ……但有时候——虽然很少——Linux 上也有非常有用的工具，FreeBSD 上偏偏没有。 lsblk(8) 就是一例。它只做一件事，而且做得相当好——列出块设备及其内容。它也有点问题，比如一块磁盘完全被 ZFS 池占用时，它显示的是两个分区，而不是直接给出 ZFS 的信息——不过我们都知道，在某些圈子里，采用 CDDL 许可证的 ZFS 在那个 GPL 世界里是多么不招人待见。 来自 Linux 系统的 lsblk(8) 示例输出： 那 FreeBSD 在这方面提供了什么？可以用 camcontrol(8) 和 geom(8) 命令，也可以用 gpart(8) 列出分区。下面是我在一台单磁盘笔记本上运行这些命令的输出。 这些信息还算够用，\n在 FreeBSD 上以 lsblk(8) 风格列出块设备 {#在-freebsd-上以-lsblk-8-风格列出块设备}\ncamcontrol devlist\ngpart show\nlsblk.sh\nfetch -o /usr/local/bin/lsblk https://raw.githubusercontent.com/vermaden/scripts/master/lsblk.sh\nchmod +x /usr/local/bin/lsblk\nhash -r || rehash\nlsblk\n更新 1 – 添加 USAGE/HELP 信息 {#更新-1-–-添加-usage-help-信息}\nlsblk.sh --help\n更新 2 – 代码重组与重写 75% {#更新-2-–-代码重组与重写-75}\n更新 3 – 添加 **geli(8)** 支持 {#更新-3-–-添加-geli-8-支持}\ngit commit (...)\n更新 4 – 添加 **fuse(8)** 支持 {#更新-4-–-添加-fuse-8-支持}\nmount -t procfs proc /proc\nps ax | grep ntfs-3g\npgrep ntfs-3g\n更新 5 – 再次重写 69% {#更新-5-–-再次重写-69}\ngpart show md0\ngpart show -p md0\ngit commit (...)\nwc lsblk.sh\nwc lsblk.sh.OLD\n更新 6 – 新的更新与修复版本 {#更新-6-–-新的更新与修复版本}\npw groupmod operator -m yourself\n更新 7 – 更多修复 {#更新-7-–-更多修复}\n更新 8 – 多项改进与更合理的标签 {#更新-8-–-多项改进与更合理的标签}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 在 FreeBSD 上以 lsblk(8) 风格列出块设备 {#在-freebsd-上以-lsblk-8-风格列出块设备}

- [List Block Devices on FreeBSD lsblk(8) Style](https://vermaden.wordpress.com/2019/09/27/list-block-devices-on-freebsd-lsblk8-style/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 2019/09/27

当我不得不在 Linux 上干活时，常常想念 FreeBSD 上许多好用的工具，仅举几例：

- **sockstat**
- **gstat**
- **top -b -o res**
- **top -m io -o total**
- **usbconfig**
- **rcorder**
- **beadm**/**bectl**
- **idprio**/**rtprio**

……但有时候——虽然很少——Linux 上也有非常有用的工具，FreeBSD 上偏偏没有。**lsblk(8)** 就是一例。它只做一件事，而且做得相当好——列出块设备及其内容。它也有点问题，比如一块磁盘完全被 ZFS 池占用时，它显示的是两个分区，而不是直接给出 ZFS 的信息——不过我们都知道，在某些圈子里，采用 CDDL 许可证的 ZFS 在那个 GPL 世界里是多么不招人待见。

来自 Linux 系统的 **lsblk(8)** 示例输出：

```sh,label=sh
$ lsblk
NAME                         MAJ:MIN RM   SIZE RO TYPE   MOUNTPOINT
sr0                           11:0    1  1024M  0 rom
sda                            8:0    0 931.5G  0 disk
|-sda1                         8:1    0   500M  0 part   /boot
`-sda2                         8:2    0   931G  0 part
  |-vg_local-lv_root (dm-0)  253:0    0    50G  0 lvm    /
  |-vg_local-lv_swap (dm-1)  253:1    0  17.7G  0 lvm    [SWAP]
  `-vg_local-lv_home (dm-2)  253:2    0   1.8T  0 lvm    /home
sdc                            8:32   0 232.9G  0 disk
`-sdc1                         8:33   0 232.9G  0 part
  `-md1                        9:1    0 232.9G  0 raid10 /data
sdd                            8:48   0 232.9G  0 disk
`-sdd1                         8:49   0 232.9G  0 part
  `-md1                        9:1    0 232.9G  0 raid10 /data
```

那 FreeBSD 在这方面提供了什么？可以用 **camcontrol(8)** 和 **geom(8)** 命令，也可以用 **gpart(8)** 列出分区。下面是我在一台单磁盘笔记本上运行这些命令的输出。

```sh,label=sh
# camcontrol devlist
<Samsung SSD 860 EVO mSATA 1TB RVT41B6Q>  at scbus1 target 0 lun 0 (ada0,pass0)

% geom disk list
Geom name: ada0
Providers:
1. Name: ada0
   Mediasize: 1000204886016 (932G)
   Sectorsize: 512
   Mode: r1w1e2
   descr: Samsung SSD 860 EVO mSATA 1TB
   lunid: 5002538e402b4ddd
   ident: S41PNB0K303632D
   rotationrate: 0
   fwsectors: 63
   fwheads: 1

# gpart show
=>        40  1953525088  ada0  GPT  (932G)
          40      409600     1  efi  (200M)
      409640        1024     2  freebsd-boot  (512K)
      410664         984        - free -  (492K)
      411648  1953112064     3  freebsd-zfs  (931G)
  1953523712        1416        - free -  (708K)
```

这些信息还算够用，但只适合磁盘不多的系统。要是想汇总显示系统中所有磁盘的内容呢？这时 **lsblk.sh** 就派上用场了。**lsblk(8)** 虽然有不少有趣的功能，比如 **--perms**/**--scsi**/**--inverse** 模式，我只专注于提供最基本的一项——列出系统的块设备及其内容。我写 shell 脚本多年，乐在其中，比如 [**sysutils/beadm**](https://vermaden.wordpress.com/2018/11/15/zfs-boot-environments-reloaded-at-nluug-autumn-conference-2018/) 或 [**sysutils/automount**](https://vermaden.wordpress.com/2018/10/11/freebsd-desktop-part-17-automount-removable-media/)，所以觉得写 **lsblk.sh** 是个不错的主意。其实早在 2016 年，我就在 *FreeBSD Forums* 的这个帖子里把小项目/想法“开源”了，或者说是分享了出来：[**lsblk(8)** Command for FreeBSD](https://forums.freebsd.org/threads/lsblk-8-command-for-freebsd.56008/)。可惜时间有限，这个“副项目”推进得很慢。后来我终于回头把它做完了。

**lsblk.sh** 总体上是个小巧简单的 shell 脚本，源码不到四百行。

<img width="662" height="701" alt="image" src="https://github.com/user-attachments/assets/150fb2c9-10da-4c2f-be77-a96e5a3e2281" />

下面是我在单磁盘笔记本上运行 **lsblk.sh** 的示例输出。

```sh,label=sh
% lsblk.sh
DEVICE         MAJ:MIN  SIZE TYPE                      LABEL MOUNT
ada0             0:5b  932G GPT                           - -
  ada0p1         0:64  200M efi                    efiboot0 <UNMOUNTED>
  ada0p2         0:65  512K freebsd-boot           gptboot0 -
  <FREE>         -:-   492K -                             - -
  ada0p3         0:66  931G freebsd-zfs                zfs0 <ZFS>
  <FREE>         -:-   708K -                             - -
```

同样的输出，放在图形窗口里是这样。

![](https://vermaden.wordpress.com/wp-content/uploads/2019/09/lolcat.png?w=960)

下面是一台服务器的 **lsblk.sh** 输出示例，这台服务器有两块系统固态盘（**da0**/**da1**）和两块机械数据盘（**da2**/**da3**）。

```sh,label=sh
# lsblk.sh
DEVICE         MAJ:MIN SIZE TYPE                      LABEL MOUNT
da0              0:be  224G GPT                           - -
  da0p1          0:15a 200M efi                    efiboot0 <UNMOUNTED>
  da0p2          0:15b 512K freebsd-boot           gptboot0 -
  <FREE>         -:-   492K -                             - -
  da0p3          0:15c 2.0G freebsd-swap              swap0 <UNMOUNTED>
  da0p4          0:15d 221G freebsd-zfs                zfs0 <ZFS>
  <FREE>         -:-   580K -                             - -
da1              0:bf  224G GPT                           - -
  da1p1          0:16a 200M efi                    efiboot1 <UNMOUNTED>
  da1p2          0:16b 512K freebsd-boot           gptboot1 -
  <FREE>         -:-   492K -                             - -
  da1p3          0:16c 2.0G freebsd-swap              swap1 <UNMOUNTED>
  da1p4          0:16d 221G freebsd-zfs                zfs1 <ZFS>
  <FREE>         -:-   580K -                             - -
da2              0:c0   11T GPT                           - -
  da2p1          0:16e  11T freebsd-zfs                   - <ZFS>
  <FREE>         -:-   1.0G -                             - -
da3              0:c1   11T GPT                           - -
  da3p1          0:16f  11T freebsd-zfs                   - <ZFS>
  <FREE>         -:-   1.0G -                             - -
```

下面是我在其他系统上测试 **lsblk.sh** 得到的更多示例。

<img width="376" height="538" alt="image" src="https://github.com/user-attachments/assets/4535bb72-87e2-445f-92a0-201199e25f0f" />

**lsblk.sh** 算不上世上最快的脚本（因为要解析的东西太多），但活儿干得相当不错。想把它装进自己的系统，只需运行下面的命令：

```sh,label=sh
# fetch -o /usr/local/bin/lsblk https://raw.githubusercontent.com/vermaden/scripts/master/lsblk.sh
# chmod +x /usr/local/bin/lsblk
# hash -r || rehash
# lsblk
```

要是得空，我还能把 Linux 原版 **lsblk(8)** 的哪些子命令/选项/参数加进 **lsblk.sh** 呢？:🙂:

此致敬礼。

## 更新 1 – 添加 USAGE/HELP 信息 {#更新-1-–-添加-usage-help-信息}

刚加了一些用法说明，用下面任一参数即可显示：

- **h**
- **-h**
- **--h**
- **help**
- **-help**
- **--help**

依我看，这么简单的工具，没必要写 man 手册页。等 **lsblk.sh** 的规模和选项发展到能跟 Linux **lsblk(8)** 比肩，我打算再写专门的 man 手册页。下面是它的显示效果。

```sh,label=sh
# lsblk.sh --help
usage:

  BASIC USAGE INFORMATION
  =======================
  # lsblk.sh [DISK]

example(s):

  LIST ALL BLOCK DEVICES IN SYSTEM
  --------------------------------
  # lsblk.sh
  DEVICE         MAJ:MIN SIZE TYPE                      LABEL MOUNT
  ada0             0:5b  932G GPT                           - -
    ada0p1         0:64  200M efi                    efiboot0 <UNMOUNTED>
    ada0p2         0:65  512K freebsd-boot           gptboot0 -
    <FREE>         -:-   492K -                             - -
    ada0p3         0:66  931G freebsd-zfs                zfs0 <ZFS>

  LIST ONLY da1 BLOCK DEVICE
  --------------------------
  # lsblk.sh da1
  DEVICE         MAJ:MIN SIZE TYPE                      LABEL MOUNT
  da1              0:80  2.0G MBR                           - -
    da1s1          0:80  2.0G freebsd                       - -
      da1s1a       0:81  1.0G freebsd-ufs                root /
      da1s1b       0:82  1.0G freebsd-swap               swap SWAP

hint(s):

  DISPLAY ALL DISKS IN SYSTEM
  ---------------------------
  # sysctl kern.disks
  kern.disks: ada0 da0 da1
```

此致敬礼。

## 更新 2 – 代码重组与重写 75% {#更新-2-–-代码重组与重写-75}

……至少这是 **git(1)** 在 **commit** 信息里想告诉我的。

```sh,label=sh
% git commit (...)
[master 12fd4aa] Rework entire flow. Split code into functions. Add many useful comments. In other words its 2.0 version.
 1 file changed, 494 insertions(+), 505 deletions(-)
 rewrite lsblk.sh (75%)
```

埋头苦干几个小时后，新版 **lsblk.sh** 出炉了。

源码行数差不多，但体积小了四分之一……同时功能更多、更准确。这正是“少即是多”的绝佳例子。

```sh,label=sh
% wc scripts/lsblk.sh.OLD
     491    2201   19721 scripts/lsblk.sh.OLD

% wc scripts/lsblk.sh
     494    1871   15472 scripts/lsblk.sh
```

下面说说几个不好解决的问题。

其中之一是 FAT 文件系统的“双重”标签。我们既有 **/dev/gpt/efiboot0** 标签，FAT 那边又有 **EFISYS** 标签。总得选一个。由于并非所有 FAT 文件系统都有标签，我选了 GPT 标签。

```sh,label=sh
% glabel status | grep ada0p1
  gpt/efiboot0     N/A  ada0p1
msdosfs/EFISYS     N/A  ada0p1
```

我也没能处理 FUSE 挂载。比如把 /dev/da0 挂成 NTFS（用 **ntfs-3g**）或 exFAT（用 **mount.exfat**）时，**mount(8)** 的输出看不出区别。

```sh,label=sh
% mount -t fusefs
/dev/fuse on /mnt/ntfs (fusefs)
/dev/fuse on /mnt/exfat (fusefs)
```

我用守护进程（比如 **sysutils/automount**）挂载这类文件系统时，会把哪个设备挂到了哪个目录记在 **/var/run/automount.state** 文件里。这样收到 **/dev/da0** 的 **detach** 事件时，我就知道该卸载哪个挂载点……可要是只剩 **/dev/fuse** 一个设备，那就没办法了。

……又或者，你知道有什么办法能从 **/dev/fuse**（或者一般意义上的 FUSE）查出哪个设备挂在哪里吗？

下面是更新后的一点展示。

这里挂载了各种非 ZFS 文件系统：

```sh,label=sh
% mount -t nozfs
devfs on /dev (devfs, local, multilabel)
linprocfs on /compat/linux/proc (linprocfs, local)
tmpfs on /compat/linux/dev/shm (tmpfs, local)
/dev/label/ASD on /mnt/tmp (msdosfs, local)
/dev/fuse on /mnt/ntfs (fusefs)
/dev/md0s1f on /mnt/ufs.other (ufs, local)
/dev/gpt/OTHER on /mnt/fat.other (msdosfs, local)
/dev/md0s1a on /mnt/ufs (ufs, local)
```

……现在 **lsblk.sh** 是这样显示它们的。

```sh,label=sh
% lsblk.sh
DEVICE         MAJ:MIN SIZE TYPE                      LABEL MOUNT
ada0             0:56  932G GPT                           - -
  ada0p1         0:64  200M efi                gpt/efiboot0 -
  ada0p2         0:65  512K freebsd-boot       gpt/gptboot0 -
  <FREE>         -:-   492K -                             - -
  ada0p3         0:66  931G freebsd-zfs                   - <ZFS>
  <FREE>         -:-   708K -                             - -
md0              0:28f 1.0G MBR                           - -
  md0s1          0:294 512M freebsd                       - -
    md0s1a       0:29a 100M freebsd-ufs                root /mnt/ufs
    md0s1b       0:29b  32M freebsd-swap         label/swap SWAP
    md0s1e       0:29c  64M freebsd-ufs                   - -
    md0s1f       0:29d 316M freebsd-ufs                   - /mnt/ufs.other
  md0s2          0:296 256M ntfs                          - -
  md0s3          0:297 256M fat32               msdosfs/ONE -
md1              0:2a4 1.0G msdosfs                   LARGE 
md2              0:298 2.0G GPT                           - -
  md2p1          0:29f 2.0G ms-basic-data         gpt/OTHER /mnt/fat.other
```

我为此用了一些基于文件的内存盘。现在 **lsblk.sh** 默认也会显示内存盘的内容。

```sh,label=sh
% mdconfig.sh -l
md0     vnode    1024M  /home/vermaden/FILE     
md2     vnode    2048M  /home/vermaden/FILE.GPT 
md1     vnode    1024M  /home/vermaden/FILER
```

下面是在 **xterm(1)** 终端中的显示效果。

![](https://vermaden.wordpress.com/wp-content/uploads/2019/09/lsblk.2.0.png?w=960)

此致敬礼。

## 更新 3 – 添加 **geli(8)** 支持 {#更新-3-–-添加-geli-8-支持}

我觉得加上 **geli(8)** 支持会很有用。最新版 **lsblk.sh** 不再重复 **MOUNT** 和 **LABEL** 检测的代码（已合并为一个统一函数）。另外加了注释，让代码更好读，还修了几个小问题……脚本又变小了 :🙂:

```sh,label=sh
% wc lsblk.sh.1.0
     491    2201   19721 lsblk.sh.1.0

% wc lsblk.sh.2.0
     493    1861   15415 lsblk.sh.2.0

% wc lsblk.sh
     488    1820   15332 lsblk.sh
```

这次改动约 40%（**git commit** 显示：新增 191 行，删除 196 行）。

```sh,label=sh
# git commit (...)
[master ec9985a] Add geli(8) support. Avoid code duplication and move MOUNT/LABEL detection into function. More comments. Minor fixes.
 1 file changed, 191 insertions(+), 196 deletions(-)
```

差点忘了说，多亏了一些聪明的优化（比如不重复做同样的事，并把 **grep(1) | awk(1)** 管道合并成一次 **awk(1)** 查询），**lsblk.sh** 现在比最初版本快了三倍 :🙂:

下面是添加 **geli(8)** 支持后的新输出。

![](https://vermaden.wordpress.com/wp-content/uploads/2019/09/lsblk.2.1.geli_.png?w=960)

此致敬礼。

## 更新 4 – 添加 **fuse(8)** 支持 {#更新-4-–-添加-fuse-8-支持}

如我在 **更新 2** 中所说，要弄清 **fuse(8)** 下挂了哪些设备、分别挂在哪里，非常困难，因为挂载完成后，所有设备都会神奇地变成 **/dev/fuse**。

稍微研究之后，我发现：把 **procfs** 挂到 **/proc**，就能拿到这些信息（在 FreeBSD 下通过 **fuse(8)** 接口实际挂载的设备位置）。你只需 cat 出所有 **ntfs-3g** 进程的 **cmdline** 条目。虽然不完美，但至少信息是拿到了。

```sh,label=sh
# mount -t procfs proc /proc

# ps ax | grep ntfs-3g
45995  -  Is      0:00.00 ntfs-3g /dev/md1s2 /mnt/ntfs
59607  -  Is      0:00.00 ntfs-3g /dev/md3 /mnt/ntfs.another
83323  -  Is      0:00.00 ntfs-3g /dev/md3 /mnt/ntfs.another

# pgrep ntfs-3g
59607
83323
45995

% pgrep ntfs-3g | while read I; do cat /proc/$I/cmdline; echo; done
ntfs-3g/dev/md3/mnt/ntfs.another
ntfs-3g/dev/md3/mnt/ntfs.another
ntfs-3g/dev/md1s2/mnt/ntfs
```

这是当时能用的 **fuse(8)** 挂载点检测代码原型。

```sh,label=sh
    if [ -e /proc/0/status ]
    then
      FUSE_MOUNTS=$(
        while read PID
        do
          cat /proc/${PID}/cmdline
          echo
        done << ________EOF
          $( pgrep ntfs-3g )
________EOF
)
      FUSE_MOUNTS=$( echo "${FUSE_MOUNTS}" | sort -u )
      FUSE_MOUNTS=$( echo "${FUSE_MOUNTS}" | sed 's|ntfs-3g||g' )
      FUSE_CHECKS=$( echo "${FUSE_MOUNTS}" | grep /dev/${TARGET}/ )
      if [ "${FUSE_CHECKS}" != "" ]
      then
        MOUNT=$( echo "${FUSE_CHECKS}" | sed "s|/dev/${TARGET}||g" )
      fi
    fi
  fi
```

……而我刚意识到，自己找到了获取这些信息的更好办法，不用挂载 **/proc** 文件系统——只需显示 **ntfs-3g** 进程及其命令行参数，比如这样：

```sh,label=sh
% ps -p $( pgrep ntfs-3g | tr '\n' ',' | sed '$s/.$//' ) -o command | sed 1d
ntfs-3g /dev/md1s2 /mnt/ntfs
ntfs-3g /dev/md3 /mnt/ntfs.another
ntfs-3g /dev/md3 /mnt/ntfs.another
```

我想到它原本只管 NTFS（**ntfs-3g(8)** 进程），于是又加入了 exFAT 支持，办法是也去搜索 **mount.exfat** 的 PID。现在 **fuse(8)** 挂载点检测对 NTFS 和 exFAT 都适用……而且实现起来的代码更短了。

```sh,label=sh
  # 尝试从进程中获取 fuse(8) 挂载点
  if [ "${MOUNT_FOUND}" != "1" ]
  then
    FUSE_PIDS=$( pgrep mount.exfat ntfs-3g | tr '\n' ',' | sed '$s/.$//' )
    FUSE_MOUNTS=$( ps -p "${FUSE_PIDS}" -o command | sed 1d | sort -u )
    MOUNT=$( echo "${FUSE_MOUNTS}" |  grep "/dev/${TARGET} " | awk '{print $3}' )
  fi
```

我还改了 MAJOR 和 MINOR 号的显示方式——从 HEX 改成 DEC，跟 Linux 一样。FreeBSD *Base System* 自带的 **ls(1)** 用 HEX 显示，比如显示出来的值是 **0x2af**：

```
% ls -l /dev/md4
crw-rw----  1 root  operator  0x2af 2019.09.29 05:18 /dev/md4
```

但换成 GNU 的等价工具 **gls(1)**（来自 FreeBSD Ports 的 **sysutils/coreutils** 包）做同样的事，它就会以 DEC 值显示 MAJOR 和 MINOR。**gls(1)** 就是 Linux 世界的 **ls(1)**。只是 **ls(1)** 这个名字已被 FreeBSD 的 Base System 占用，于是 FreeBSD 的开发者/维护者在前面加了个“g”（代表 GNU）以示区分。

```
% gls -l /dev/md4
crw-rw---- 1 root 2, 175 2019-09-29 05:18 /dev/md4
```

用 **stat(1)** 获取则更方便、更快：

```
MAJ=$( stat -f "%Hr" /dev/${DEV} )
MIN=$( stat -f "%Lr" /dev/${DEV} )
```

最新的 **lsblk.sh** 如下所示：

![](https://vermaden.wordpress.com/wp-content/uploads/2019/09/lsblk.2.3.fuse_.ntfs_.exfat_.png?w=960)

这也是我还没把 **lsblk.sh** 加进 FreeBSD Ports 的原因——短短两天里就接连出了好几个版本，个个都带重要新功能 :🙂:

此致敬礼。

## 更新 5 – 再次重写 69% {#更新-5-–-再次重写-69}

又琢磨了一阵 **gpart(8)** 后，我发现它的 **-p** 参数彻底改变了局面。加上 **-p**，输出里就直接带着分区名，再也不用自己去找 **PREFIX**、再“拼”出分区名了。

默认 **gpart(8)** 输出：

```sh,label=sh
# gpart show md0
=>     63  2097089  md0  MBR  (1.0G)
       63  1048576    1  freebsd  (512M)
  1048639   524288    2  ntfs  (256M)
  1572927   524225    3  fat32  (256M)
```

使用参数 **-p** 的输出：

```sh,label=sh
# gpart show -p md0
=>     63  2097089    md0  MBR  (1.0G)
       63  1048576  md0s1  freebsd  (512M)
  1048639   524288  md0s2  ntfs  (256M)
  1572927   524225  md0s3  fat32  (256M)
```

这一发现促使我把 **lsblk.sh** 大幅重写了一遍。**git commit** 估计这次重写约占 69%：

```sh,label=sh
# git commit (...)
(...)
 1 file changed, 487 insertions(+), 501 deletions(-)
 rewrite lsblk.sh (69%)
```

最新版 **lsblk.sh** 现在有以下特性：

- 修好了以前的 bug。
- 可以检测 exFAT 标签。
- 运行速度提升 20%。
- SLOC 减少 10%。
- 代码量减少 15%。
- 正确处理整个设备上的 **bsdlabel(8)**。
- 正确处理整个设备上的 exFAT。

代码差异如下：

```sh,label=sh
# wc lsblk.sh
     487    1791   13705 lsblk.sh

# wc lsblk.sh.OLD
     544    1931   16170 lsblk.sh.OLD
```

最新版 **lsblk.sh** 外观跟以前差不多，只是我用“**-**”代替了原来的“**<UNMOUNTED>**”标记：

![](https://vermaden.wordpress.com/wp-content/uploads/2019/09/lsblk.2.5.gpart_.exfat_.png?w=960)

## 更新 6 – 新的更新与修复版本 {#更新-6-–-新的更新与修复版本}

**lsblk.sh** 已更新到 3.4 版，FreeBSD Ports 树里的 **sysutils/lsblk** Port 也同步更新了。

该版本的变更日志如下：

- 在磁盘列表中添加 **sysctl -n kern.disks**。
- 在 **__gpart_present** 函数中重置 **LABEL**。
- 修复 **gpart(8)** 的 **[bootme]** 和 **[bootonce]** 标志行为。
- 禁用 **GPTID** 显示标签。
- 添加 **-d|–disks** 选项，仅列出整个磁盘。

注意，**lsblk.sh** 用到了 **diskinfo(8)**，要让它正常工作，你得在 **operator** 组里。把自己加进该组的方法如下：

```
# pw groupmod operator -m yourself
```

……或者通过编辑 **/etc/group** 文件。

示例输出如下：

![](https://vermaden.wordpress.com/wp-content/uploads/2019/09/lsblk.update6.png?w=960)

## 更新 7 – 更多修复 {#更新-7-–-更多修复}

**lsblk.sh** 已更新到 3.5 版，FreeBSD Ports 树里的 **sysutils/lsblk** Port 也同步更新了。

该版本的变更日志如下：

- 列出磁盘时移除输出中的控制序列和颜色。
- **diskinfo(8)** 仅用于 **md(4)** 磁盘，因为 **geom(4)** 不支持它们。
- 添加新注释并重新整理部分旧注释。
- 为 SIZE 收集和显示增加额外检查。
- 当 exFAT 位于没有分区的整个设备上时，正确显示文件系统标签。
- 修复 NTFS-3G 挂载点显示。
- 检查 **automount(8)** 的 **/var/run/automount.state** 以处理 **fusefs(5)** 文件系统。

只有在获取 **md(4)** 磁盘大小时，才需要在 **operator** 组里。其他磁盘的大小现在都用 **geom(8)** 命令收集。

## 更新 8 – 多项改进与更合理的标签 {#更新-8-–-多项改进与更合理的标签}

如今的 3.9 版 **lsblk(8)** 比以往任何时候都更好。

![](https://vermaden.wordpress.com/wp-content/uploads/2019/09/lsblk.update8.png)

该版本的变更日志如下：

- 改进 **glabel(8)** 标签搜索。
- 改进 **gpart(8)** 输出标签处理。
- 将冗长的 Microsoft 分区名称替换为合理名称。
- 改进 exFAT 处理。
- 改进 **md(4)** 磁盘大小处理。
- 移除标签中的冗余空格。
- 为 **-d** 选项添加 **TOTAL SYSTEM STORAGE**。
- 移除主设备检查循环中的子 shell。

PR [283268](https://bugs.freebsd.org/bugzilla/show_bug.cgi?id=283268) 刚刚提交，所以要等 Ports 树里更新，还得稍等一阵。


