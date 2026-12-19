+++
title = "为什么是 FreeBSD？"
template = "page.html"
weight = 15
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/quare-freebsd.md"
nav_key = "articles/2025-01/quare-freebsd"
edit_path = "2025-01/quare-freebsd.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "Realtek RTL8188CUS – USB 802.11n 无线网卡评测", path = "@/articles/2025-01/realtek-usb-wifi-review.md" }
next = { title = "使用 Pacemaker 与 Corosync 构建 FreeBSD 集群", path = "@/articles/2025-01/freebsd-cluster-with-pacemaker-and-corosync.md" }
font_preload = [5, 6, 7, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "为什么是 FreeBSD？\n为什么是 FreeBSD？ { 为什么是 freebsd} 原文：Quare FreeBSD? 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 2020/09/07 我本来真的很想把这篇写短……结果彻底失败了。不过至少我尽量把它整理得有条有理，读者读了一部分之后还能回头查阅，毕竟它不是一篇短讲。我本想取名为 Why FreeBSD? ，但你在最喜欢的 duck.com 搜索引擎里输入这个名字，会跳出许多类似的文章。我希望它有个醒目又独特的名字，于是用了拉丁语里的“为什么”—— quare 。 FreeBSD 能给你什么别的操作系统给不了的东西？我用过的操作系统里，FreeBSD 的毛病最少。这篇文章不是要说服你去用、去试 FreeBSD——那得你自己去体验。本文会说明 FreeBSD 的价值，说明它为何是其他操作系统的更好替代方案，以及它绝对没有走向衰亡。 基本系统 { 基本系统} 你装 Linux 系统时，装的不过是一堆 RPM 或 DEB 软件包。比如装 CentOS 7.8 的 Minimal 版本，最后会装上几百个 RPM 包。过了一周或一个月，其中许多包会收到更新，有时会让这个 CentOS 系统没法用，甚至开不了机（比如最近的 GRUB Boothole 问题）。FreeBSD 则不同，它带来 基本系统 的理念：安装 FreeBSD 就是安装一整套最小系统，没有需要单独更新的软\n为什么是 FreeBSD？ {#为什么是-freebsd}\n基本系统 {#基本系统}\nZFS 启动环境 {#zfs-启动环境}\n救援 {#救援}\n音频 {#音频}\nJail {#jail}\nBhyve {#bhyve}\nFreeBSD Ports 基础设施 {#freebsd-ports-基础设施}\n从源码更新/构建 {#从源码更新-构建}\n存储 {#存储}\nInit 系统 {#init-系统}\nLinux 二进制兼容层 {#linux-二进制兼容层}\n简洁性 {#简洁性}\n演化而非重写 {#演化而非重写}\n文档 {#文档}\n社区 {#社区}\n结语 {#结语}\n外部讨论 {#外部讨论}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 为什么是 FreeBSD？ {#为什么是-freebsd}

- 原文：[Quare FreeBSD?](https://vermaden.wordpress.com/2020/09/07/quare-freebsd/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 2020/09/07

我本来真的很想把这篇写短……结果彻底失败了。不过至少我尽量把它整理得有条有理，读者读了一部分之后还能回头查阅，毕竟它不是一篇短讲。我本想取名为 *Why FreeBSD?*，但你在最喜欢的 **duck.com** 搜索引擎里输入这个名字，会跳出许多类似的文章。我希望它有个醒目又独特的名字，于是用了拉丁语里的“为什么”——*quare*。

<img width="650" height="650" alt="image" src="https://github.com/user-attachments/assets/d40aa447-366c-4646-978a-90cd8d8facdb" />

FreeBSD 能给你什么别的操作系统给不了的东西？我用过的操作系统里，FreeBSD 的毛病最少。这篇文章不是要说服你去用、去试 FreeBSD——那得你自己去体验。本文会说明 FreeBSD 的价值，说明它为何是其他操作系统的更好替代方案，以及它绝对没有走向衰亡。

## 基本系统 {#基本系统}

你装 Linux 系统时，装的不过是一堆 RPM 或 DEB 软件包。比如装 CentOS 7.8 的 *Minimal* 版本，最后会装上几百个 RPM 包。过了一周或一个月，其中许多包会收到更新，有时会让这个 CentOS 系统没法用，甚至开不了机（比如最近的 GRUB *Boothole* 问题）。FreeBSD 则不同，它带来 **基本系统** 的理念：安装 FreeBSD 就是安装一整套最小系统，没有需要单独更新的软件包或子系统，只有完整的 **基本系统**。也就是说，**/boot /bin /sbin /usr /etc /lib /libexec /rescue** 这些目录，任何软件包都碰不了。当你决定安装软件包（或用 *FreeBSD Ports* 构建）时，它们全都会装进 **/usr/local** 前缀：配置放在 **/usr/local/etc**，可执行文件放在 **/usr/local/bin** 和 **/usr/local/sbin**，库文件放在 **/usr/local/lib** 和 **/usr/local/libexec**，依此类推。FreeBSD **基本系统** 的内核模块与内核一起放在 **/boot/kernel** 目录。为了保持整洁，软件包提供的所有内核模块都放到 **/boot/modules** 目录。各得其所，互不干扰。

这就是 **基本系统** 二进制文件（位于 **/bin /sbin /usr/bin /usr/sbin** 目录）与 **pkg(8)** 维护的第三方软件包（位于 **/usr/local/bin** 和 **/usr/local/sbin** 目录）之间的分野。我们都知道 **bin**（普通用户）和 **sbin**（root）二进制文件的区别，但 FreeBSD 还有另一种更偏 UFS 的区分：在只有 UFS 文件系统的年代，**/bin** 和 **/sbin** 的二进制文件在根文件系统（**/**）挂载之后、**/usr** 文件系统挂载之前就能用。这是历史遗留的区分（在 UFS 配置中仍然有用），可以追溯到早期的 UNIX 时代。到了 ZFS 配置中，这就不再重要，因为所有文件都在 ZFS 池里。

下面是 **基本系统** 的 **/** 目录示意图，以及可选的第三方应用程序目录 **/usr/local**。

<img width="850" height="750" alt="image" src="https://github.com/user-attachments/assets/4c8b3846-9613-43d8-97aa-2e205a64336c" />

FreeBSD **基本系统** 的分离还有另一个好处。万一某个软件包冒出个“绝妙”主意，要装一个叫 **cc** 的新编译器去覆盖默认的系统编译器，或者以某种方式添加库和头文件，弄得系统几乎没法恢复原状，你也不用担心。如果某个随机的 FreeBSD 软件包把 **libc.so** 塞进 **/usr/local/lib** 目录，你照样能正常运行程序，因为 FreeBSD 系统二进制文件链接的是 **/usr/lib** 里的东西。UNIX 系统（包括 FreeBSD）之所以有 **PATH** 变量，就是为了决定先到哪些目录里找可执行文件。在 FreeBSD 上，默认先搜索 **基本系统** 的二进制文件目录，再搜索第三方软件包目录。

在 RELEASE 系统上，你可以用 **freebsd-update(8)** 单独更新（或者不更新）**基本系统**；在 STABLE/CURRENT 系统上，则用 **make buildworld** 和 **make installworld** 重新编译。软件包可以用 **pkg(8)** 工具更新，也可以在 **/usr/ports** 下用 **portmaster** 从 *FreeBSD Ports* 树构建。这意味着软件包的更新完全不会动到 FreeBSD **基本系统**。比如你把编译好的 ports 和软件包搞得一团糟（我刚开始用 FreeBSD 时就干过），想从头再来，只需要删掉 **/usr/local**、**/boot/modules** 和 **/var/db/pkg** 这几个目录。就这样，你又回到了 **基本系统**，可以重新开始。这在 Linux 系统上根本做不到。就连很多理念源自 FreeBSD 的 Gentoo，也没有基本系统这一特性。

**基本系统** 还有个额外的好处。由于它与软件包分开，谁也拦不住你在 2012 年的老版 FreeBSD 9.0 上装最新的 Firefox 80 或 LibreOffice 7.0。而在 2012 年的 Ubuntu 上，你根本装不了最新的 Firefox……

有人也许“担心”，这样独立于已安装软件包的 **基本系统** 会占用更多空间，但事实恰恰相反。全新安装的 FreeBSD 12.1 系统占用不到 1 GB 磁盘空间，运行 **sshd(8)** 时内存占用不到 75 MB。相比之下，全新安装的 CentOS 7.8（选择 Minimal 集）占用 1.1 GB 磁盘空间，运行 **sshd(8)** 时内存占用超过 100 MB。这样的 CentOS 系统实在很“裸”，真要用还得装更多软件包；而 FreeBSD 有了 **基本系统**，本身就强大得多、功能丰富得多，比如自带最新版的 LLVM/CLANG 编译器套件。

从 FreeBSD 15.0 开始，可以用 PKGBASE 概念安装 FreeBSD，而不必用传统的发行版集合——这让 **pkg(8)** 命令能够管理 FreeBSD **基本系统** 的软件包集。这与 Linux 系统仍然不同，因为在 Linux 上所有东西都放在一个平面仓库里。用上 PKGBASE 的 FreeBSD 仍然有软件包集、核心软件包，**基本系统** 也有单独的仓库。假如 FreeBSD 跟 Linux 一样，那么所有软件包——无论 **基本系统** 还是第三方——都会挤在一个仓库里，既没有 PKGBASE 软件包集，也没有 **基本系统** 的核心软件包。即便如此，你仍然可以把 **基本系统** 软件包与第三方软件包分开升级，只要给 **pkg(8)** 命令指定 **-r REPOSITORY** 参数。

关于 **基本系统** 主题的更多资料：

- [https://www.over-yonder.net/~fullermd/rants/bsd4linux/03](https://www.over-yonder.net/~fullermd/rants/bsd4linux/03)
- [https://freebsd.org/handbook/dirstructure.html](https://freebsd.org/handbook/dirstructure.html)
- [https://man.freebsd.org/hier](https://man.freebsd.org/hier)
- [https://man.freebsd.org/freebsd-version](https://man.freebsd.org/freebsd-version)
- [https://man.freebsd.org/portmaster](https://man.freebsd.org/portmaster)

## ZFS 启动环境 {#zfs-启动环境}

这一点我谈过很多次，也许还少说了一次，因为 Linux 世界仍然无视这份“恩赐”。**ZFS 启动环境** 实在太颠覆：一旦你体会到它有多强大，就再也不想用不支持它的系统。它的核心思路是，你可以在系统运行的任意时刻创建快照，出了岔子就重启回到那个时刻（或那张快照）。升级或改动系统时，这是完美的解决方案。FreeBSD 系统本身已经很好地“防护”了更新软件包后可能出现的问题，而 **ZFS 启动环境** 把这种保护提升到了全新的层次。

![groundhog](https://vermaden.wordpress.com/wp-content/uploads/2020/09/groundhog.gif?w=960)

就像电影 [*土拨鼠之日 (1993)*](https://www.imdb.com/title/tt0107048/) 的情节一样，有了 **ZFS 启动环境**，你就有无数次机会把烂摊子收拾好。连 **基本系统** 的更新和改动都受它保护。你甚至可以用 **zfs send** 和 **zfs recv** 命令把这个 **启动环境** 传到其他系统，或者在多个系统间分发。你还可以基于它创建 Jails 容器……或者在新的 **启动环境** 里安装新版 FreeBSD 并重启进去，同时让旧的“生产”系统毫发无损。

关于 **ZFS 启动环境** 的更多资料：

- [https://is.gd/BECTL](https://is.gd/BECTL)
- [UFS 启动环境](https://vermaden.wordpress.com/2021/04/02/ufs-boot-environments/)
- [ARM 平台的 UFS 启动环境](https://vermaden.wordpress.com/2021/04/05/ufs-boot-environments-for-arm/)
- [使用 ZFS 启动环境升级 FreeBSD](https://vermaden.wordpress.com/2021/02/23/upgrade-freebsd-with-zfs-boot-environments/)
- [https://man.freebsd.org/beadm](https://man.freebsd.org/beadm)
- [https://man.freebsd.org/bectl](https://man.freebsd.org/bectl)

## 救援 {#救援}

当你把系统搞得一团糟，连 **基本系统** 概念或 **ZFS 启动环境** 都没能拦住你、FreeBSD 安装还是被你弄坏了，那还有更高一层的救援手段——**rescue 救援** 子系统。

![rescue](https://vermaden.wordpress.com/wp-content/uploads/2020/09/rescue.jpg?w=960)

你可以用大约 150 个静态链接的二进制文件来救援这套 FreeBSD 安装。你可能会想，这么多二进制文件一定很占空间……事实恰恰相反。它其实只是一个静态二进制文件，靠硬链接变成这么多，磁盘占用只有 11 MB。

```sh,label=sh
FreeBSD # ls -lh /rescue | head -5
total 1118446
-r-xr-xr-x  146 root  wheel    11M 2020.02.19 21:10 [
-r-xr-xr-x  146 root  wheel    11M 2020.02.19 21:10 bectl
-r-xr-xr-x  146 root  wheel    11M 2020.02.19 21:10 bsdlabel
-r-xr-xr-x  146 root  wheel    11M 2020.02.19 21:10 bunzip2
```

**救援** 子系统甚至包含一些二进制文件，例如用于 **ZFS 启动环境** 管理的 **bectl(8)**，以及用于 ZFS 文件系统的 **zfs(8)** 和 **zpool(8)** 命令。以下是这些二进制文件的完整列表。

```sh,label=sh
FreeBSD # ls /rescue
[           dd               fsck_ffs      init       mdmfs          ping      rtsol        unlink
bectl       devfs            fsck_msdosfs  ipf        mkdir          ping6     savecore     unlzma
bsdlabel    df               fsck_ufs      iscsictl   mknod          pkill     sed          unxz
bunzip2     dhclient         fsdb          iscsid     more           poweroff  setfacl      unzstd
bzcat       dhclient-script  fsirand       kenv       mount          ps        sh           vi
bzip2       disklabel        gbde          kill       mount_cd9660   pwd       shutdown     whoami
camcontrol  dmesg            geom          kldconfig  mount_msdosfs  rcorder   sleep        xz
cat         dump             getfacl       kldload    mount_nfs      rdump     spppcontrol  xzcat
ccdconfig   dumpfs           glabel        kldstat    mount_nullfs   realpath  stty         zcat
chflags     dumpon           gpart         kldunload  mount_udf      reboot    swapon       zdb
chgrp       echo             groups        ldconfig   mount_unionfs  red       sync         zfs
chio        ed               gunzip        less       mt             rescue    sysctl       zpool
chmod       ex               gzcat         link       mv             restore   tail         zstd
chown       expr             gzip          ln         nc             rm        tar          zstdcat
chroot      fastboot         halt          ls         newfs          rmdir     tcsh         zstdmt
clri        fasthalt         head          lzcat      newfs_msdos    route     tee          
cp          fdisk            hostname      lzma       nextboot       routed    test         
csh         fsck             id            md5        nos-tun        rrestore  tunefs       
date        fsck_4.2bsd      ifconfig      mdconfig   pgrep          rtquery   umount
```

关于 **rescue 救援** 主题的更多资料：

- [https://man.freebsd.org/rescue](https://man.freebsd.org/rescue)
- [https://docs.hetzner.com/robot/dedicated-server/operating-systems/freebsd-rescue-system/](https://docs.hetzner.com/robot/dedicated-server/operating-systems/freebsd-rescue-system/)
- [http://wiki.euserv.com/index.php/Manual_FreeBSD_Rescue_System/en](http://wiki.euserv.com/index.php/Manual_FreeBSD_Rescue_System/en)

## 音频 {#音频}

大概没多少人指望 FreeBSD 在音频方面出彩，但它偏偏很出彩，而且不是昨天才如此，几十年来一直如此。还记得 Linux 扔掉只有一个通道的旧 OSS 子系统，提出“伟大”的 ALSA 主意吗？我记得，当时我就在用 Linux。用“灾难”来形容那时的 Linux 音频栈都算客气……后来 PulseAudio 出现，整个 Linux 音频系统更糟了。当时 OSS 只有一个通道，ALSA 却有许多通道，这意味着同一时间只能有一个使用 OSS 后端的程序（比如 WINE）发声。如果另一个应用也想用 OSS 出声，而 WINE 已经占着那唯一的 OSS 通道，它就没声音了。而且当时 ALSA 糟糕到 KDE 和 GNOME 各自搞了在用户空间混音的声音守护进程，彼此还不兼容。也就是说，如果你同时用 KDE 和 GNOME 应用，可能 GNOME 应用有声音、KDE 应用没声音，反之亦然。那真是 Linux 上的音频地狱。

![audio](https://vermaden.wordpress.com/wp-content/uploads/2020/09/audio.jpg?w=960)

那么说回 FreeBSD 音频。FreeBSD 提供了什么？足足 256 个 OSS 通道，在内核里实时混音，延迟很低。所有音频功能开箱即用——至今依然如此。你可以让 WINE 或 KDE/GNOME 的声音后端挂到各自的 OSS 通道上，ALSA 应用也能正常拿到声音设备。哪怕插上 5.1 环绕音响，FreeBSD 也开箱即用，应用马上就能出声。这种音频上的优势至今仍在：Linux 上 PulseAudio 在用户空间混音，虽然一般也能用，但比起 FreeBSD 在内核中的低延迟混音，延迟大得多。

同好 [**meka**](https://twitter.com/meka_floss) 提到，FreeBSD 也是唯一拥有 **virtual_oss** 的操作系统。它能在用户空间混音、重采样、压缩，还能让蓝牙耳机和 USB 麦克风显示为一个声卡。

关于 **音频** 的更多资料：

- [https://freebsd.org/doc/en/books/arch-handbook/oss.html](https://freebsd.org/doc/en/books/arch-handbook/oss.html)
- [https://freebsd.org/handbook/sound-setup.html](https://freebsd.org/handbook/sound-setup.html)
- [https://man.freebsd.org/sound](https://man.freebsd.org/sound)
- [https://papers.freebsd.org/2019/fosdem/mekic-audio_studio/](https://papers.freebsd.org/2019/fosdem/mekic-audio_studio/)
- [https://wiki.freebsd.org/Sound](https://wiki.freebsd.org/Sound)

## Jail {#jail}

**FreeBSD Jail** 是最早的 [操作系统级虚拟化](https://en.wikipedia.org/wiki/OS-level_virtualization) 实现之一，可追溯到 1999 年。即便是 Solaris 的 Zones/Containers，也要到 2004 年才问世，比 Jail 晚了五年。

![containers](https://vermaden.wordpress.com/wp-content/uploads/2020/09/containers.jpg?w=960)

Linux 引入 Docker 之后，*操作系统级虚拟化* 这个说法就渐渐让位给了 *容器*（Containers），如今人们把 **FreeBSD Jail** 和 Solaris Zones/Containers 称为第一代容器。但改名并不影响 **FreeBSD Jail** 的强大。它用起来也非常简单：准备一个目录，比如 **/jail/nextcloud**，把所需版本的 FreeBSD **基本系统** 解压进去（比如 12.1-RELEASE 的 **[base.txz](http://ftp.freebsd.org/pub/FreeBSD/releases/amd64/12.1-RELEASE/base.txz)**），再在 **/etc/jail.conf** 里写好 Jail 配置，如下所示。

```sh,label=sh
FreeBSD # mkdir -p /jail/nextcloud
FreeBSD # fetch -o - http://ftp.freebsd.org/pub/FreeBSD/releases/amd64/12.1-RELEASE/base.txz | tar --unlink -xpJf - -C /jail/nextcloud
FreeBSD # cat /etc/jail.conf
nextcloud {
  host.hostname = nextcloud.local;
  ip4.addr = 10.0.0.100;
  path = /jail/nextcloud;
}
```

现在你可以立即启动你的 Jail。

```sh,label=sh
FreeBSD # service jail onestart nextcloud
Starting jails: nextcloud.
```

瞧！你的 FreeBSD Jail 已经跑起来了。

```sh,label=sh
FreeBSD # jls
   JID  IP Address      Hostname                      Path
     1  10.0.0.100      nextcloud.local               /jail/nextcloud
```

当然，如果需要，Jail 里也可以放精简版的 FreeBSD **基本系统**。ZFS 在这里同样很有用：用 **zfs clone** 时，只有“基础” Jail 占空间，从它克隆出的 Jail 只记录你做的改动。借助 FreeBSD 的另一个子系统——**Linux 二进制兼容层**，你还能创建 Linux Jail，比如运行 Devuan 或 Ubuntu 的 Jail。

**FreeBSD Jail** 也非常轻量。在单台 4 GB 内存的 FreeBSD 系统上，你可以启动并使用约 1000 个 FreeBSD Jail。

与纯 Docker 相比，它们也更容易调试和排错——更别提 Kubernetes，需要整支高技能团队来维护。

**FreeBSD Jail** 只用 **基本系统** 工具（如 **jls(8)**/**jexec(8)**）就能管理，当然你也可以从许多第三方 Jail 管理框架中选择。在现有选项里，我会推荐 [**BastilleBSD**](https://bastillebsd.org/)，因为它的方法很现代，又有大量现成模板，覆盖各种使用场景。

如果你想了解 Jail 的全部功能，可以看 [FreeBSD Jail 容器](https://vermaden.wordpress.com/2023/06/28/freebsd-jails-containers/) 这篇文章。

更多关于 **Jail** 的资料：

- [https://vermaden.wordpress.com/2023/06/28/freebsd-jails-containers/](https://vermaden.wordpress.com/2023/06/28/freebsd-jails-containers/)
- [https://freebsd.org/handbook/jails.html](https://freebsd.org/handbook/jails.html)
- [https://man.freebsd.org/jail](https://man.freebsd.org/jail)
- [https://man.freebsd.org/jail.conf](https://man.freebsd.org/jail.conf)
- [https://man.freebsd.org/jls](https://man.freebsd.org/jls)
- [https://man.freebsd.org/jexec](https://man.freebsd.org/jexec)
- [https://bastillebsd.org](https://bastillebsd.org/)
- [https://web.archive.org/web/20170126214625/http://ivoras.sharanet.org/blog/tree/2009-10-20.the-night-of-1000-jails.html](https://web.archive.org/web/20170126214625/http://ivoras.sharanet.org/blog/tree/2009-10-20.the-night-of-1000-jails.html)
- [https://forums.freebsd.org/threads/setting-up-a-debian-linux-jail-on-freebsd.68434/](https://forums.freebsd.org/threads/setting-up-a-debian-linux-jail-on-freebsd.68434/)

## Bhyve {#bhyve}

FreeBSD——和 Linux 或其他受人尊敬的操作系统一样——自带其自研的虚拟化 hypervisor。在 FreeBSD 世界中，这个原生解决方案被称为 *Bhyve*（拼写为 **bee hive**）。

![bhyve-logo](https://vermaden.wordpress.com/wp-content/uploads/2023/08/bhyve-logo.png?w=960)

在功能方面，它类似于 KVM/XEN/VMware/VirtualBox。

它唯一缺少的是 *Live Migration 热迁移* 功能。这项工作正在进行：*Save*/*Resume* 功能正在测试，很快会合并。

除此之外——它的性能与前述竞争产品不相上下或相似。归根结底——它们都使用相同的 AMD/Intel CPU 功能，这些功能支持 x86 平台的虚拟化。

如果想全面了解 Bhyve hypervisor 的本事，可以看 **[FreeBSD Bhyve Virtualization](https://vermaden.wordpress.com/2023/08/18/freebsd-bhyve-virtualization/)** 这篇文章。

另外，如果 *Bhyve* 不适合你的需求，FreeBSD 也支持 *XEN*（作为 **dom0**）和 *VirtualBox* hypervisor。

更多关于 *Bhyve* 的信息：

- [https://vermaden.wordpress.com/2023/08/18/freebsd-bhyve-virtualization/](https://vermaden.wordpress.com/2023/08/18/freebsd-bhyve-virtualization/)
- [https://freebsd.org/handbook/virtualization-host-bhyve.html](https://freebsd.org/handbook/virtualization-host-bhyve.html)
- [https://wiki.freebsd.org/bhyve](https://wiki.freebsd.org/bhyve)
- [https://man.freebsd.org/bhyve/8](https://man.freebsd.org/bhyve/8)

## FreeBSD Ports 基础设施 {#freebsd-ports-基础设施}

这又是一个例子，说明 FreeBSD 为何如此出色。你装某个版本的 Ubuntu 或 CentOS 时，有可能拿到的不是最新版本的包，而是该发行版发布时还算新的版本。这一点在 CentOS 这边（还有它的上游企业级发行版 Red Hat）尤其明显：**.0**（点零）版本刚发布时，包几乎都是最新的；等到该版本的 **.8** 或 **.9** 出来，包已经严重过时。更别提 Firefox 这种每个月都发新版本的了……

![packages](https://vermaden.wordpress.com/wp-content/uploads/2020/09/packages.jpg?w=960)

正如我前面介绍 FreeBSD *基本系统* 时所说，*FreeBSD Ports*（以及经 **pkg(8)** 命令获取、由它构建的软件包）是独立的。这意味着来自 *FreeBSD Ports* 的第三方软件几乎总是最新的（或非常接近最新）。你甚至可以在 **[repology.org](https://repology.org/repositories/statistics/newest)** 网站上查看详情。下面是本文撰写时 **[repology.org](https://repology.org/repositories/statistics/newest)** 统计的“快照”。在线表格非常长，这里只粘贴了与本文相关的几个系统。

![repology](https://vermaden.wordpress.com/wp-content/uploads/2020/09/repology-1.png?w=960)

*FreeBSD Ports* 的另一个优势是软件数量极其庞大——本文撰写时已有 40354 个 port，而且还在增加。可直接安装的软件包略少一些，有 32000 多个。

2009 年，我曾在 Dell Latitude D630 笔记本上短暂改用 OpenSolaris，因为我实在喜欢 Solaris 的那些功能（包括当时 FreeBSD 上还没有的 ZFS 和 *ZFS Boot Environments*），而且 OpenSolaris 基于 GNOME 的桌面当时相当不错，甚至有 Nautilus 文件管理器里针对 ZFS 快照的 Time Slider 功能。我连上了 WiFi，声音正常，笔记本上的一切基本都受支持、能正常工作……但没多少软件可用。当然，GIMP 或 OpenOffice 这样的“大”项目在默认 **pkg(8)** 仓库里就有，可其他的不多。那时 OpenSolaris 的可用包不到 4000 个，而 FreeBSD 大约有 25000 个，如果我没记错的话。

你也可以直接在网页上浏览可用的 *FreeBSD Ports*（及其选项），地址是 [**https://freshports.org/**](https://freshports.org/)。

![ports-later](https://vermaden.wordpress.com/wp-content/uploads/2020/09/ports-later.png?w=960)

*FreeBSD Ports* 的数量是一方面，功能则是另一方面。无论你使用哪种 Linux 发行版，总会遇到某些软件在编译和发布时没有加上你急需的标志。如果在 FreeBSD 上遇到类似情况，“痛苦”只会持续片刻，因为你可以非常轻松地使用所需选项重新编译该软件，并用自己的版本替换掉“默认”包。例如，FreeBSD 项目因为现有的 MP3 专利而不敢提供 Lame 包（**译注：该限制已于 2020 年[取消](https://svnweb.freebsd.org/changeset/ports/554970)**），所以 **multimedia/ffmpeg** 包默认是没有 MP3 支持的（使用 **--disable-libmp3lame** 标志）。这就是为什么我有自己的 **audio/lame** 和 **multimedia/ffmpeg** 包，都是按照我的 **configure** 选项构建的，而且实现非常简单。你只需进入 **/usr/ports/multimedia/ffmpeg** 目录，输入 **make config**，在 ncurses 对话框中选择 **[x] LAME**。你选择的选项会保存到纯文本文件 **/var/db/ports/multimedia_ffmpeg/options**。如果删除该文件（或输入 **make rmconfig**），这些自定义选项就会恢复为默认值。然后输入 **make build deinstall install clean**，你的 port 就会以新选项构建并安装为包，无需其他操作。你甚至可以使用 **pkg(8)** 的 **pkg lock -y ffmpeg** 命令锁定该包，免得以后被改动，但更好的做法是每次执行 **pkg upgrade** 时重新构建此类包，以应对库版本升级和变化。虽然使用这些命令创建脚本实现自动化非常容易快捷，你也可以使用 *FreeBSD Ports* 基础设施的其他部分——比如 Poudriere（或 Synth）——在下一部分会详细介绍。

你也不必每个 port 都这样配置（port 多了会很麻烦），可以只在 **/etc/make.conf** 里全局指定需要的 (**OPTIONS_SET**) 或不需要的 (**OPTIONS_UNSET**) 参数。你还可以指定软件的默认版本，例如使用 Apache 2.2 而不是 2.4，使用 PHP 7.0 而不是 7.2。所有默认版本信息可以在 **/usr/ports/Mk/bsd.default-versions.mk** 文件中找到。只要设置好这些选项，你可以使用 **portmaster(8)** 工具从 FreeBSD Ports 构建/重建或更新包。类似 Gentoo Linux 的 **USE** 标志，但这才是原版。Gentoo 的大部分思想都是从 FreeBSD 系统及其 Ports 基础设施中借鉴的。

Poudriere 是一个构建框架，它使用 *FreeBSD Ports* 和 *FreeBSD Jails* 以干净、可复现的方式构建所需包。你可以为 **pkg(8)** 命令创建全新的二进制包仓库。我提到 Synth，是因为 Poudriere 通常用于生成整个包仓库，而 Synth 通常仅用于重建几个不符合你需求的包。

关于 *FreeBSD Ports*，有一点常被新手误解。Ports 和通过 **pkg(8)** 工具获取并安装的包有什么区别？很简单：软件包只是预构建并安装的 port，仅此而已。当你使用 **pkg(8)** 命令安装二进制包时，你使用的是某个人（在 FreeBSD 的情况下就是 FreeBSD 项目）在某个时间点从 *FreeBSD Ports* 构建的包。虽然 FreeBSD 尽量让构建好的包保持最新，但 *FreeBSD Ports* 的本质就是总比构建好的包更新。这就是为什么你可以自己用 *FreeBSD Ports* 构建并安装所需包的新版本。遇到安全漏洞时，这种用法尤其有意义。像 **file(1)** 这样本地执行的命令存在安全漏洞时，你未必需要急着更新，因为那个漏洞对你可能无害；但当 Firefox 的新版本修复了重要安全漏洞时，最好尽快从 *FreeBSD Ports* 更新，因为等包（连同其他包）构建出来要两天，可能太久了。

更多关于 *FreeBSD Ports* 的信息：

- [https://freebsd.org/handbook/ports-using.html](https://freebsd.org/handbook/ports-using.html)
- [https://freebsd.org/handbook/ports-poudriere.html](https://freebsd.org/handbook/ports-poudriere.html)
- [https://man.freebsd.org/ports](https://man.freebsd.org/ports)
- [https://man.freebsd.org/build](https://man.freebsd.org/build)
- [https://freshports.org/](https://freshports.org/)
- [https://repology.org/repositories/statistics/newest](https://repology.org/repositories/statistics/newest)

## 从源码更新/构建 {#从源码更新-构建}

*FreeBSD Ports* 基础设施虽然是给第三方软件用的，但 FreeBSD *基本系统*（或其部分）也很容易、很方便地从源码构建。FreeBSD 的内核配置也非常小巧简单。Linux 内核配置则有数千个选项——比如默认的 CentOS 8.2 安装有 **4432** 个，而 FreeBSD 的 GENERIC 配置选项约只有它的二十分之一，仅 **260** 个。但这还没说到点子上。你还可以从最小化的 FreeBSD 内核配置起步，它只指定了 **75** 个选项。

```sh,label=sh
Linux # grep -c '^CONFIG' /boot/config-$( uname -r )
4432

FreeBSD # grep -c -E '^(device|options)' /usr/src/sys/amd64/conf/GENERIC
260

FreeBSD # grep -c -E '^(device|options)' /usr/src/sys/amd64/conf/MINIMAL
75
```

……而且这不只是选项更少的问题。比如要重建一个去掉蓝牙支持的 CentOS 或 Ubuntu，你知道需要多少步骤、哪些步骤是必须的吗？

![code](https://vermaden.wordpress.com/wp-content/uploads/2020/09/code.jpg?w=960)

而在 FreeBSD 这边，事情非常简单（也很快）。**/etc/make.conf** 用来启用或禁用 Ports 选项，**/etc/src.conf** 则用来在从源码构建 FreeBSD *基本系统* 时启用或禁用选项。要构建不含蓝牙支持的 FreeBSD，只需在 **/etc/src.conf** 里加上 **WITHOUT_BLUETOOTH=yes**，然后输入以下命令：

```sh,label=sh
FreeBSD # beadm create safe
FreeBSD # cd /usr/src
FreeBSD # make buildworld kernel
FreeBSD # reboot
FreeBSD # cd /usr/src
FreeBSD # etcupdate -p      # // 以前是: mergemaster -p
FreeBSD # make installworld
FreeBSD # etcupdate -B      # // 以前是: mergemaster -iU
FreeBSD # reboot
```

瞧！现在你就有了不含蓝牙支持的 FreeBSD……如果哪一步失败了，或者由于你经验/专业知识不足，FreeBSD 系统启动不了或坏掉了，你可以用 **/rescue** 里的工具试着修复（或至少查清问题出在哪）。如果你不想折腾这些，只需在 FreeBSD **loader(8)** 里选择 **safe** *ZFS Boot Environment*，就能启动到你开始构建修改版 FreeBSD 之前的系统。没错，在这里你就是刀枪不入的。手头有 294 个 **WITHOUT_X** 选项和 125 个 **WITH_X** 选项，你真的可以把 FreeBSD *基本系统* 调到完全符合自己的需求。

```sh,label=sh
FreeBSD # zgrep -c WITHOUT_ /usr/share/man/man5/src.conf.5.gz
294

FreeBSD # zgrep -c WITH_ /usr/share/man/man5/src.conf.5.gz
125
```

通过源码更新 FreeBSD 的一大缺点是，你没法用 **freebsd-update** 工具……但这并不妨碍你自建一个 FreeBSD 更新服务器：用 CURRENT 或 STABLE 系统（而不是 RELEASE）来生成更新，这样照样能用 **freebsd-update**。具体做法在 FreeBSD 官方文档的 [**Build Your Own FreeBSD Update Server**](https://www.freebsd.org/doc/en/articles/freebsd-update-server/article.html) 一文中有详细描述。

更多关于 *FreeBSD 源码更新/构建* 的信息：

- [https://freebsd.org//handbook/kernelconfig.html](https://freebsd.org//handbook/kernelconfig.html)
- [https://freebsd.org/handbook/makeworld.html](https://freebsd.org/handbook/makeworld.html)
- [https://freebsd.org/doc/en/articles/freebsd-update-server/](https://freebsd.org/doc/en/articles/freebsd-update-server/)
- [https://man.freebsd.org/build](https://man.freebsd.org/build)
- [https://man.freebsd.org/src.conf](https://man.freebsd.org/src.conf)

## 存储 {#存储}

存储是 FreeBSD 真正出彩的部分之一。很多人因为 FreeBSD 集成了 ZFS 而喜爱它，这确实不假。在 FreeBSD 里，ZFS 一直是一等公民。最近 OpenZFS 2.0 也已从 FreeBSD 与 Linux 共同的上游仓库合入。越来越多的 FreeBSD 功能和方案正在利用 ZFS 的特性。

![openzfs](https://vermaden.wordpress.com/wp-content/uploads/2020/09/openzfs.jpg?w=960)

喜欢 FreeBSD 所集成的 ZFS 的人虽多，但大多不知道 FreeBSD 还有 GEOM 这个模块化磁盘转换框架。它提供各种存储相关的功能和工具，比如软件 RAID0/RAID1/RAID10/RAID3/RAID5 配置，或用 GELI/GDBE 对底层设备做透明加密（类似 Linux 上的 LUKS）。它还能借助 GJOURNAL 为任何文件系统提供透明的日志功能（是的，FAT32 或 exFAT 也行），或通过 GEOM GATE 设备把块设备导出到网络上（类似块设备的 NFS）。

![storage](https://vermaden.wordpress.com/wp-content/uploads/2020/09/storage.jpg?w=960)

FreeBSD 还拥有自己的 FUSE 实现，让所有基于 FUSE 的文件系统都能在 FreeBSD 上原生工作。很多 Linux 用户知道 DRBD，但很少有人知道 FreeBSD 自带一个类似的方案 HAST——做的事情完全一样。尽管 ZFS 功能丰富，FreeBSD 仍然维护并开发速度快、内存占用小的 UFS 文件系统；如今它按使用场景分别搭配 *Soft Updates* (SU) 或 *Journaled Soft Updates* (SUJ)。例如，UFS 文件系统上的 10 TB 数据在使用 SUJ 时，**fsck(8)** 检查大约只需 1 分钟。这些存储方案光靠 FreeBSD *基本系统* 就能用。*FreeBSD Ports* 还提供更多东西，包括分布式文件系统方案，如 CEPH、LeoFS、LizardFS，或兼容 Amazon S3 的 Minio 存储。

更多关于 *存储* 的信息：

- [https://is.gd/bsdstg](https://is.gd/bsdstg)
- [https://freebsd.org/handbook/disks.html](https://freebsd.org/handbook/disks.html)
- [https://freebsd.org/handbook/geom.html](https://freebsd.org/handbook/geom.html)
- [https://freebsd.org/handbook/zfs.html](https://freebsd.org/handbook/zfs.html)
- [https://freebsd.org/handbook/filesystems.html](https://freebsd.org/handbook/filesystems.html)
- [https://man.freebsd.org/geom](https://man.freebsd.org/geom)
- [https://man.freebsd.org/geli](https://man.freebsd.org/geli)
- [https://man.freebsd.org/fusefs](https://man.freebsd.org/fusefs)
- [https://man.freebsd.org/newfs](https://man.freebsd.org/newfs)
- [https://man.freebsd.org/hast.conf](https://man.freebsd.org/hast.conf)

## Init 系统 {#init-系统}

FreeBSD 提供了非常简单却功能强大的 init 系统。系统级配置放在 **/etc/rc.conf** 里，用 **service_enable=YES** 和 **service_enable=NO** 这样的条目就能启用或禁用需要的服务。甚至不用打开 **vi(1)** 手动添加：只要输入 **sysrc service_enable=YES**，它就会写进 **/etc/rc.conf**。**/etc/defaults/rc.conf** 里还有默认值、默认启用的服务和大量注释。每个 FreeBSD 服务文件都有 **PROVIDE**/**REQUIRE** 条目，用来自动确定服务的启动顺序；可以并行运行的服务会同时启动，以节省时间。比如，没有网络就启动 **sshd(8)** 守护进程毫无意义。要启动或停止服务，输入 **service sshd start** 或 **service sshd stop** 即可。但服务若没在 **/etc/rc.conf** 里启用，就要改用 **onestart** 和 **onestop**。*基本系统* 的分离在这里同样适用：FreeBSD *基本系统* 的服务放在 **/etc/rc.d** 目录，来自 ports/packages 的第三方应用则在 **/usr/local** 前缀下，也就是 **/usr/local/etc/rc.d** 目录。

用 **systemd(1)** 时，你根本猜不到服务会按什么顺序启动，每次都可能不同，毫无确定性。在 FreeBSD 上，你却能确切知道哪些服务会在什么时候启动，因为它们总是按 **PROVIDE**/**REQUIRE** 条目排成同样的顺序。FreeBSD 还提供了 **rcorder(8)** 工具，可以分别查看所有服务、*基本系统* 服务或第三方服务的准确启动顺序。**service -r** 命令则能显示启动时实际采用的顺序。

```sh,label=sh
FreeBSD # rcorder /etc/rc.d/* | head
/etc/rc.d/growfs
/etc/rc.d/sysctl
/etc/rc.d/hostid
/etc/rc.d/zvol
/etc/rc.d/dumpon
/etc/rc.d/ddb
/etc/rc.d/geli
/etc/rc.d/gbde
/etc/rc.d/ccd
/etc/rc.d/swap

FreeBSD # rcorder /usr/local/etc/rc.d/* | tail
/usr/local/etc/rc.d/hald
/usr/local/etc/rc.d/git_daemon
/usr/local/etc/rc.d/fscd
/usr/local/etc/rc.d/cupsd
/usr/local/etc/rc.d/cups_browsed
/usr/local/etc/rc.d/clamav-clamd
/usr/local/etc/rc.d/clamav-milter
/usr/local/etc/rc.d/clamav-freshclam
/usr/local/etc/rc.d/avahi-dnsconfd
/usr/local/etc/rc.d/aria2

FreeBSD # rcorder /etc/rc.d/* /usr/local/etc/rc.d/* 2> | grep -C 3 sshd
/etc/rc.d/ubthidhci
/etc/rc.d/syscons
/etc/rc.d/swaplate
/etc/rc.d/sshd
/etc/rc.d/cron
/etc/rc.d/jail
/etc/rc.d/localpkg
```

在 FreeBSD 中添加新服务也非常简单，因为新服务的模板非常小巧且易于理解。

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name=dummy
rcvar=dummy_enable

start_cmd="${name}_start"
stop_cmd=":"

load_rc_config $name
: ${dummy_enable:=no}
: ${dummy_msg="Nothing started."}

dummy_start()
{
	echo "$dummy_msg"
}

run_rc_command "$1"
```

如果你觉得还不够简单，FreeBSD 官方有一篇关于如何编写服务的文章——[**Practical rc.d Scripting in BSD**](https://www.freebsd.org/doc/en_US.ISO8859-1/articles/rc-scripting/)。

更多关于 *Init 系统* 的信息：

- [https://freebsd.org/handbook/configtuning-rcd.html](https://freebsd.org/handbook/configtuning-rcd.html)
- [https://freebsd.org/doc/en/articles/rc-scripting/](https://www.freebsd.org/doc/en/articles/rc-scripting/)
- [https://man.freebsd.org/rc](https://man.freebsd.org/rc)
- [https://man.freebsd.org/rc.conf](https://man.freebsd.org/rc.conf)
- [https://man.freebsd.org/rc.local](https://man.freebsd.org/rc.local)

## Linux 二进制兼容层 {#linux-二进制兼容层}

Linux 成不了 FreeBSD，FreeBSD 却可以“成为” Linux——而且这不是慢速模拟，而是直接实现了 Linux 系统调用。过去企业常用 FreeBSD 的 *Linux 二进制兼容层* 来运行只在 Linux 上有的应用（当时 FreeBSD 上没有），因为这样比在 Linux 上原生运行还快——[**FreeBSD 曾用于生成惊艳的特效**](https://www.freebsd.org/news/press-rel-1.html)，这是 FreeBSD 的官方新闻稿，讲的是 FreeBSD 曾为影史最佳影片之一 *[黑客帝国 (1999)](https://www.imdb.com/title/tt0133093/)* 生成视觉特效。

![matrix](https://vermaden.wordpress.com/wp-content/uploads/2020/09/matrix.jpg?w=960)

如今，**LINUX_COMPAT** 同样原生般快速，能运行 Linux 应用——甚至能在 X11 下硬件加速跑 Linux 游戏。可以把它理解为给 Linux 应用用的 WINE，它位于 **/compat/linux** 目录下。它甚至实现了 Linux 的 **/proc** 虚拟文件系统，可以挂载到 **/compat/linux/proc**，但不是必须的。任何没有源码、只提供 Linux 版本的软件，都能靠 *Linux 二进制兼容层* 救急，比如 [**f.lux**](https://justgetflux.com/) 项目。在知道 Redshift 之前，我就用 **LINUX_COMPAT** 跑 f.lux 的 Linux 二进制版本，在 FreeBSD 屏幕上抑制蓝光。*Linux 二进制兼容层* 子系统还能用来运行基于 Linux 的 *FreeBSD Jails*，比如 Devuan。

更多关于 *Linux 二进制兼容层* 的信息：

- [https://freebsd.org/handbook/linuxemu.html](https://freebsd.org/handbook/linuxemu.html)
- [https://freebsd.org/handbook/linuxemu-lbc-install.html](https://freebsd.org/handbook/linuxemu-lbc-install.html)
- [https://freebsd.org/doc/en/articles/linux-emulation/](https://freebsd.org/doc/en/articles/linux-emulation/)

## 简洁性 {#简洁性}

FreeBSD 很简单，但并不粗糙，也不难伺候。比如，和 Linux 一样，FreeBSD 也支持 **/proc** 虚拟文件系统，但在 FreeBSD 上它是可选的，默认不启用，而 Linux 离不开它。可 Linux 一边强制使用 **/proc**，一边又弄了个位于 **/sys** 的虚拟文件系统……为什么 Linux 需要两个用途相似的虚拟文件系统？为什么不能把东西都放在早就存在的 **/proc** 下？这对我来说简直是个解不开的谜。

而 **/sys** 并不是这场混乱的终点，它仅仅是开始。

那么这些呢？

- **securityfs**
- **devpts**
- **cgroup**
- **pstore**
- **bpf**
- **configfs**
- **selinuxfs**
- **systemd-1**
- **mqueue**
- **debugfs**
- **hugetlbfs**

看看 FreeBSD 默认 ZFS 安装后的 **mount(8)** 输出，就能体会这种简洁的设计。

```sh,label=sh
FreeBSD # mount
zroot/ROOT/12.1 on / (zfs, local, noatime, nfsv4acls)
devfs on /dev (devfs, local, multilabel)
zroot/tmp on /tmp (zfs, local, noatime, nosuid, nfsv4acls)
zroot/var/mail on /var/mail (zfs, local, nfsv4acls)
zroot/usr/home on /usr/home (zfs, local, noatime, nfsv4acls)
zroot/var/crash on /var/crash (zfs, local, noatime, noexec, nosuid, nfsv4acls)
zroot/var/log on /var/log (zfs, local, noatime, noexec, nosuid, nfsv4acls)
zroot/var/audit on /var/audit (zfs, local, noatime, noexec, nosuid, nfsv4acls)
zroot/var/tmp on /var/tmp (zfs, local, noatime, nosuid, nfsv4acls)
zroot/usr/src on /usr/src (zfs, local, noatime, nfsv4acls)
zroot/usr/ports on /usr/ports (zfs, local, noatime, nosuid, nfsv4acls)
```

几个 ZFS 数据集，外加一个用于 **/dev** 目录的虚拟 **devfs** 文件系统。装在 UFS 上也类似，只是挂载的是几个 UFS 分区，而不是 ZFS 数据集。

再看看 CentOS 8.2 的安装情况——只有一个物理根（/）XFS 文件系统。

```sh,label=sh
[root@centos8 ~]# mount
sysfs on /sys type sysfs (rw,nosuid,nodev,noexec,relatime,seclabel)
proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
devtmpfs on /dev type devtmpfs (rw,nosuid,seclabel,size=919388k,nr_inodes=229847,mode=755)
securityfs on /sys/kernel/security type securityfs (rw,nosuid,nodev,noexec,relatime)
tmpfs on /dev/shm type tmpfs (rw,nosuid,nodev,seclabel)
devpts on /dev/pts type devpts (rw,nosuid,noexec,relatime,seclabel,gid=5,mode=620,ptmxmode=000)
tmpfs on /run type tmpfs (rw,nosuid,nodev,seclabel,mode=755)
tmpfs on /sys/fs/cgroup type tmpfs (ro,nosuid,nodev,noexec,seclabel,mode=755)
cgroup on /sys/fs/cgroup/systemd type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,xattr,release_agent=/usr/lib/systemd/systemd-cgroups-agent,name=systemd)
pstore on /sys/fs/pstore type pstore (rw,nosuid,nodev,noexec,relatime,seclabel)
bpf on /sys/fs/bpf type bpf (rw,nosuid,nodev,noexec,relatime,mode=700)
cgroup on /sys/fs/cgroup/cpuset type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,cpuset)
cgroup on /sys/fs/cgroup/memory type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,memory)
cgroup on /sys/fs/cgroup/blkio type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,blkio)
cgroup on /sys/fs/cgroup/hugetlb type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,hugetlb)
cgroup on /sys/fs/cgroup/net_cls,net_prio type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,net_cls,net_prio)
cgroup on /sys/fs/cgroup/cpu,cpuacct type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,cpu,cpuacct)
cgroup on /sys/fs/cgroup/freezer type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,freezer)
cgroup on /sys/fs/cgroup/perf_event type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,perf_event)
cgroup on /sys/fs/cgroup/rdma type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,rdma)
cgroup on /sys/fs/cgroup/pids type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,pids)
cgroup on /sys/fs/cgroup/devices type cgroup (rw,nosuid,nodev,noexec,relatime,seclabel,devices)
configfs on /sys/kernel/config type configfs (rw,relatime)
/dev/sda1 on / type xfs (rw,relatime,seclabel,attr2,inode64,noquota)
selinuxfs on /sys/fs/selinux type selinuxfs (rw,relatime)
systemd-1 on /proc/sys/fs/binfmt_misc type autofs (rw,relatime,fd=34,pgrp=1,timeout=0,minproto=5,maxproto=5,direct,pipe_ino=17309)
mqueue on /dev/mqueue type mqueue (rw,relatime,seclabel)
debugfs on /sys/kernel/debug type debugfs (rw,relatime,seclabel)
hugetlbfs on /dev/hugepages type hugetlbfs (rw,relatime,seclabel,pagesize=2M)
tmpfs on /run/user/0 type tmpfs (rw,nosuid,nodev,relatime,seclabel,size=187088k,mode=700)

[root@centos8 ~]# mount | awk '{print $5}' | sort -u
autofs
bpf
cgroup
configfs
debugfs
devpts
devtmpfs
hugetlbfs
mqueue
proc
pstore
securityfs
selinuxfs
sysfs
tmpfs
xfs
```

天哪。想在那里找到任何真正的文件系统都难……好在可以让它只显示 XFS 文件系统。

```sh,label=sh
[root@centos7 ~]# mount -t xfs
/dev/sda1 on / type xfs (rw,relatime,seclabel,attr2,inode64,noquota)
```

现在来说网络。假设你想在一台物理服务器上搭标准的企业级网络配置：把两个网卡聚合成一个高可用接口 **bond0**（在 FreeBSD 上是 **lagg0**），再给这个 VLAN 打上标签、配上 IP 地址。CentOS 7.x/8.x 的安装程序（Anaconda）会用这一堆乱麻来“迎接”你。

```sh,label=sh
[root@centos7 ~]# ls -1 /etc/sysconfig/network-scripts/ifcfg-*
ifcfg-Bond_connection_1
ifcfg-eno49
ifcfg-eno49-1
ifcfg-eno50
ifcfg-eno50-1
ifcfg-VLAN_connection_1

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-Bond_connection_1
DEVICE=bond0
BONDING_OPTS="miimon=1 updelay=0 downdelay=0 mode=active-backup"
TYPE=Bond
BONDING_MASTER=yes
PROXY_METHOD=none
BROWSER_ONLY=no
BOOTPROTO=dhcp
DEFROUTE=yes
IPV4_FAILURE_FATAL=no
IPV6INIT=yes
IPV6_AUTOCONF=yes
IPV6_DEFROUTE=yes
IPV6_FAILURE_FATAL=no
IPV6_PRIVACY=no
IPV6_ADDR_GEN_MODE=stable-privacy
NAME="Bond connection 1"
UUID=ca85417f-8852-43bf-96ee-5bd3f0f83648
ONBOOT=yes

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-eno49
TYPE=Ethernet
PROXY_METHOD=none
BROWSER_ONLY=no
BOOTPROTO=dhcp
DEFROUTE=yes
IPV4_FAILURE_FATAL=no
IPV6INIT=yes
IPV6_AUTOCONF=yes
IPV6_DEFROUTE=yes
IPV6_FAILURE_FATAL=no
IPV6_ADDR_GEN_MODE=stable-privacy
NAME=eno49
UUID=2f60f50b-38ad-492a-b90a-ba736acf6792
DEVICE=eno49
ONBOOT=no

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-eno49-1
HWADDR=xx:xx:xx:xx:xx:xx
TYPE=Ethernet
NAME=eno49
UUID=342b8494-126d-4f3a-b749-694c8c922aa1
DEVICE=eno49
ONBOOT=yes
MASTER=bond0
SLAVE=yes

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-eno50
TYPE=Ethernet
PROXY_METHOD=none
BROWSER_ONLY=no
BOOTPROTO=dhcp
DEFROUTE=yes
IPV4_FAILURE_FATAL=no
IPV6INIT=yes
IPV6_AUTOCONF=yes
IPV6_DEFROUTE=yes
IPV6_FAILURE_FATAL=no
IPV6_ADDR_GEN_MODE=stable-privacy
NAME=eno50
UUID=4fd36e24-1c6d-4a65-a316-7a14e9a92965
DEVICE=eno50
ONBOOT=no

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-eno50-1
HWADDR=xx:xx:xx:xx:xx:xx
TYPE=Ethernet
NAME=eno50
UUID=a429b697-73c2-404d-9379-472cb3c35e06
DEVICE=eno50
ONBOOT=yes
MASTER=bond0
SLAVE=yes

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-VLAN_connection_1
VLAN=yes
TYPE=Vlan
PHYSDEV=ca85417f-8852-43bf-96ee-5bd3f0f83648
VLAN_ID=601
REORDER_HDR=yes
GVRP=no
MVRP=no
PROXY_METHOD=none
BROWSER_ONLY=no
BOOTPROTO=none
IPADDR=10.20.30.40
PREFIX=24
GATEWAY=10.20.30.1
DEFROUTE=yes
IPV4_FAILURE_FATAL=no
IPV6INIT=yes
IPV6_AUTOCONF=yes
IPV6_DEFROUTE=yes
IPV6_FAILURE_FATAL=no
IPV6_PRIVACY=no
IPV6_ADDR_GEN_MODE=stable-privacy
NAME="VLAN connection 1"
UUID=90f7a9bb-1443-4adf-a3eb-86a03b23ecfb
ONBOOT=yes
```

说明一下——我选择了“STATIC”（静态）IPv4 地址，但安装程序却让这些接口同时使用 DHCP 和那个 STATIC 地址。这可能是一个 bug，不过我们直接说重点。

用 **vi(1)** 手动改完（一小时后），它应该是这样的。

```sh,label=sh
[root@centos7 ~]# cat /etc/sysconfig/network
GATEWAY=10.20.30.1
NOZEROCONF=yes

[root@centos7 ~]# ls -1 /etc/sysconfig/network-scripts/ifcfg-*
ifcfg-bond0
ifcfg-bond0.601
ifcfg-eno49
ifcfg-eno50

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-bond0
DEVICE=bond0
BONDING_OPTS="miimon=1 updelay=0 downdelay=0 mode=active-backup"
TYPE=Bond
BONDING_MASTER=yes
BOOTPROTO=none
IPV4_FAILURE_FATAL=no
IPV6INIT=no
ONBOOT=yes

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-bond0.601
VLAN=yes
TYPE=Vlan
VLAN_ID=601
DEVICE=bond0.601
REORDER_HDR=yes
GVRP=no
MVRP=no
BOOTPROTO=none
IPADDR=10.20.30.40
PREFIX=24
IPV4_FAILURE_FATAL=no
IPV6INIT=no
ONBOOT=yes

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-eno49
BOOTPROTO=none
IPV4_FAILURE_FATAL=no
IPV6INIT=no
TYPE=Ethernet
NAME=eno49
DEVICE=eno49
ONBOOT=yes
MASTER=bond0
SLAVE=yes

[root@centos7 ~]# cat /etc/sysconfig/network-scripts/ifcfg-eno50
BOOTPROTO=none
IPV4_FAILURE_FATAL=no
IPV6INIT=no
TYPE=Ethernet
NAME=eno50
DEVICE=eno50
ONBOOT=yes
MASTER=bond0
SLAVE=yes
```

好一些了……但仍然要占大量空间、用好几个文件才能完成这个其实很简单的配置，更别说它有多复杂，这种方式还极易出错。而在 FreeBSD 上，同样的配置只需在单个 **/etc/rc.conf** 里写 7 行，如下所示。

```sh,label=sh
FreeBSD # cat /etc/rc.conf
ifconfig_fxp0="up"
ifconfig_fxp1="up"
cloned_interfaces="lagg0"
ifconfig_lagg0="laggproto failover laggport fxp0 laggport fxp1"
vlans_lagg0="601"
ifconfig_lagg0_601="inet 10.20.30.40/24"
defaultrouter="10.20.30.1"
```

但这还不是所有的复杂之处。过去，你可以使用简单的 **service network restart** 命令重启 RHEL/CentOS/Rocky/... 的网络配置……现在不行了。你需要输入两个命令：先 **nmcli networking off**，再 **nmcli networking on**。为了确保第二条命令能够执行，并且在执行前不会丢失网络连接，你必须在 **screen(1)** 或 **tmux(1)** 终端复用器中一个接一个地输入它们。简直方便得不得了 🙂。

启动过程呢？FreeBSD 可以直接从 ZFS 根分区启动，只需要一个 512 KB 的不可挂载小分区，无需单独的 **/boot** 设备。而 Linux 总是需要单独的 **/boot** 分区，里面塞满 GRUB 模块，不管用 ZFS 还是 LVM 都一样。这也是为什么在 Linux 上实现 *ZFS Boot Environments* 相当复杂：即使 Linux 系统的根目录在 ZFS 上，仍然有一个未受保护的 **/boot** 文件系统，没法用 ZFS 快照，只能用老办法保护，这就把 *ZFS Boot Environments* 的理念给毁了。

FreeBSD 真的是一个简单且设计周到的操作系统，但也被人严重低估。

## 演化而非重写 {#演化而非重写}

Linux 有多少工具或子系统已经废弃，或者让位给了新工具？为什么没有给 **ifconfig(8)** 增补新选项，反而引入了全新的 **ip(8)** 命令？**netstat(8)** 让位给 **ss(8)**，**arp(8)**/**iwconfig**/**route(8)** 等等也是如此。整个 init 系统呢？不管你喜不喜欢，**systemd(1)** 已经占领了 Linux 世界。就连 Ubuntu 这样养出了成熟 init 系统（Upstart）的发行版，也彻底转向了 **systemd(1)**。如今不用 systemd 的发行版已经很少，人们视之为小众。

![evolution](https://vermaden.wordpress.com/wp-content/uploads/2020/09/evolution.jpg?w=960)

而在 FreeBSD 这边，只有实在没有别的办法实现新功能时，才会做这种重大变动。这是 FreeBSD 最不情愿做的事。FreeBSD 的演进注重稳定性和向后兼容性：用户空间工具会随着新选项逐步成长、更新，而不是一遍遍重写。更别提把一个工具换成另一个会引入多少新 bug。

更多关于 *演化而非重写* 的信息：

- [https://duck.com/?q=deprecated+linux+commands](https://duck.com/?q=deprecated+linux+commands)
- [https://duck.com/?q=deprecated+linux+subsystems+-windows](https://duck.com/?q=deprecated+linux+subsystems+-windows)

## 文档 {#文档}

一个几乎无所不能的系统，如果你不知道怎么用，那它几乎没用（或者至少用起来非常痛苦）。FreeBSD 的文档无与伦比，而且一直在维护更新。除了传奇的 [**FreeBSD 手册**](https://freebsd.org/handbook/) 和 [**FreeBSD FAQ**](https://freebsd.org/faq/)，FreeBSD 项目还提供官方的 [**FreeBSD 文章**](https://www.freebsd.org/docs/books.html)，涵盖各种 FreeBSD 主题。[**手册页**](https://man.freebsd.org/man) 也非常详细，包含大量示例。此外还有 [**FreeBSD Wiki**](https://wiki.freebsd.org/) 页面，用来记录尚在编写中的文档和与 FreeBSD 开发相关的想法。如果你在使用 FreeBSD 时遇到问题或有疑问，还可以去官方 [**FreeBSD 论坛**](https://forums.freebsd.org/) 和老派的 [**邮件列表**](https://www.freebsd.org/community/mailinglists.html)。

![documentation](https://vermaden.wordpress.com/wp-content/uploads/2020/09/documentation.jpg?w=960)

以上只是官方项目的知识来源，此外还有大量 FreeBSD 书籍。你也可以看我那篇专门的 **[FreeBSD 书籍](https://vermaden.wordpress.com/2022/02/04/books-about-freebsd/)** 文章，更深入地了解现有的 FreeBSD 书籍。以下是最佳、最新的几本：

- **Absolute FreeBSD – Complete Guide to FreeBSD** – 第三版（2019）
- **Beginning Modern Unix**（2018）
- **Book of PF** – 第三版（2015）
- **Design and Implementation of FreeBSD 11 Operating System（FreeBSD 操作系统设计与实现）** – 第二版（2015）
- **FreeBSD Device Drivers**（2012）
- **FreeBSD Mastery – ZFS**（2015）
- **FreeBSD Mastery – Advanced ZFS**（2016）
- **FreeBSD Mastery – Storage Essentials**（2014）
- **FreeBSD Mastery – Specialty Filesystems**（2015）
- **FreeBSD Mastery – Jails**（2019）

还有两本专门面向 BSD 和 FreeBSD 系统的杂志，均免费，涵盖许多有趣的 FreeBSD 话题：

- **[BSD Magazine](https://bsdmag.org/)**
- [**FreeBSD 期刊**](https://freebsdfoundation.org/our-work/journal/)

拥有如此丰富的知识和支持，要在 FreeBSD 系统上实现所需功能几乎没有难度。

## 社区 {#社区}

最后一点同样重要：我认为社区甚至比优秀的文档更重要（FreeBSD 的文档非常棒）。用 FreeBSD 的人多半是有意选择的，而且往往不只在 FreeBSD 圈子里有经验，在其他 UNIX 系统相关的话题上也如此。他们常常先在 Linux 上走了很长的路，最后才落脚 FreeBSD；或者白天的职业就是管理 Linux，下班后才用更合理、更明智的 FreeBSD 方案。我一直觉得 FreeBSD 社区乐于助人又友好，尤其愿意帮助新人。即便你想在不公平或有争议的讨论中“逼” FreeBSD 用户“吵架”，他们也会有尊严地用技术论据回应，而不是冲你大喊大叫。

FreeBSD 项目甚至专门为 Linux 新手（有时被称为 **systemd(1)** 难民）写了几篇文章和手册章节：

- [**For People New to Both FreeBSD and UNIX®**](https://freebsd.org/doc/en/articles/new-users/index.html)
- [**FreeBSD Quickstart Guide for Linux® Users**](https://freebsd.org/doc/en/articles/linux-users/)
- [**Explaining BSD**](https://freebsd.org/doc/en/articles/explaining-bsd/)

## 结语 {#结语}

我尽力不把它写成对 Linux 的抱怨，但有些人可能会有这种感觉——如果是这样，请记住，这并非我的本意。FreeBSD 和 Linux、和任何其他操作系统一样，都有优点也有缺点。希望我向你展示了 FreeBSD 最有趣的部分。将来我可能会在这里不加预告地添加新章节 🙂。

## 外部讨论 {#外部讨论}

来自“外部”来源的讨论和评论可在以下链接查看：

- [**Lobsters**](https://lobste.rs/s/4egn7o/quare_freebsd)
- [**Hacker News**](https://news.ycombinator.com/item?id=31664952)
- [**Reddit**](https://www.reddit.com/r/freebsd/comments/inwclo/quare_freebsd/)
