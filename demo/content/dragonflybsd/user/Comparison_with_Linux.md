+++
title = "与 Linux 的比较"
template = "page.html"
weight = 13
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/user/Comparison_with_Linux.md"
nav_key = "dragonflybsd/user/Comparison_with_Linux"
edit_path = "user/Comparison_with_Linux.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "swapcache", path = "@/dragonflybsd/howtos/swapcache.md" }
next = { title = "贡献的软件", path = "@/dragonflybsd/user/ContribSoftware.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "与 Linux 的比较\n与 Linux 的比较 { 与 linux 的比较} 特性 DragonFly Linux 分发格式 ISO 镜像、pkgng、tarball ISO 镜像、rpm、dpkg、tarball 分发仓库 带镜像的中央存储库，用于基本系统与若干二进制软件包存储库 Debian：许多镜像；Redhat：中央；Ubuntu：中央；SUSE：？ 发行版数量 一个（3 个兄弟：FreeBSD、NetBSD、OpenBSD；最流行：FreeBSD） 数百个（最流行：RedHat（子发行版：Fedora）、Debian（子发行版：Ubuntu）） 更新方法 git、cvsup、rsync、pkg up2date、yum、apt get、pacman、emerge 等 Xen 尚未支持 支持 编译器 gcc 8.3 gcc 4.7.2（Debian 7）、gcc 4.4.7（Redhat 6）、gcc 4.1.2（Redhat 5）、gcc 12.2.0（Void） 防火墙 默认：pf；其他：ipfw2、ipf 默认：iptables；其他：pf Livecd 有（DVD） 有，多种大小与版本 内核 SCM git git 默认 GUI 无 无、kde、gnome、xfce 等（取决于发行版） 文件系统 UFS1、MFS、EXT2、FAT（16/32）、NTFS（写入实验性）、HAMMER BTRF\n与 Linux 的比较 {#与-linux-的比较}\n相对于 Linux 的优势 {#相对于-linux-的优势}\n相对于 Linux 的劣势 {#相对于-linux-的劣势}\n设备 {#设备}\n命令 {#命令}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 与 Linux 的比较 {#与-linux-的比较}

| **特性** | **DragonFly** | **Linux** |
| --- | --- | --- |
| 分发格式 | ISO 镜像、pkgng、tarball | ISO 镜像、rpm、dpkg、tarball |
| 分发仓库 | 带镜像的中央存储库，用于基本系统与若干二进制软件包存储库 | Debian：许多镜像；Redhat：中央；Ubuntu：中央；SUSE：？ |
| 发行版数量 | 一个（3 个兄弟：FreeBSD、NetBSD、OpenBSD；最流行：FreeBSD） | 数百个（最流行：RedHat（子发行版：Fedora）、Debian（子发行版：Ubuntu）） |
| 更新方法 | git、cvsup、rsync、pkg | up2date、yum、apt-get、pacman、emerge 等 |
| Xen | 尚未支持 | 支持 |
| 编译器 | gcc 8.3 | gcc 4.7.2（Debian 7）、gcc 4.4.7（Redhat 6）、gcc 4.1.2（Redhat 5）、gcc 12.2.0（Void） |
| 防火墙 | 默认：pf；其他：ipfw2、ipf | 默认：iptables；其他：pf |
| Livecd | 有（DVD） | 有，多种大小与版本 |
| 内核 SCM | git | git |
| 默认 GUI | 无 | 无、kde、gnome、xfce 等（取决于发行版） |
| 文件系统 | UFS1、MFS、EXT2、FAT（16/32）、NTFS（写入实验性）、HAMMER | BTRFS、EXT2、EXT3、EXT4、FAT（16/32）、NTFS（读写实验性？）、XFS、REISERFS、REISER4、JFS、ZFS、UFS2 |
| 加密机制 | LUKS、TrueCrypt（tcplay） | LUKS、TrueCrypt（tcplay） |
| 内核能否从提供的源代码编译？ | 能 | 能（取决于发行版） |
| 主要许可证 | 3 条款 DragonFly、3 条款 BSD、4 条款 BSD、MIT、GPL | GPL、Lesser GPL、MIT、3 条款 BSD？ |
| 商业支持 | 尚未 | 许多；领先者：RedHat、Novell？ |
| 处理器架构 | AMD64 | x86、AMD64、Sparc、PowerPC 等 |
| SMP | 支持 | 支持 |
| NUMA | 支持 | 支持（取决于内核？） |
| 引导加载器 | 默认：BSD 引导块；lilo、grub 可用 | 默认：lilo、grub |
| 磁盘分区 | BSD 风格：在 fdisk 分区上的切片 | fdisk 分区 |
| 逻辑卷管理 | vinum、LVM2 | LVM1、LVM2 |
| 发行节奏 | 约每年两次（开发者驱动） | Redhat：18 个月；Debian：功能驱动；Ubuntu：6 个月；Fedora：6 个月 |

DD：取决于发行版

### 相对于 Linux 的优势 {#相对于-linux-的优势}

- BSD 许可

- 你所需要做的只是给出署名。

- 当然，使用 4 条款 BSD 许可证的地方除外：BSD License（http://en.wikipedia.org/wiki/BSD_License）

- 更多控制

- 你可以轻松构建自己的基本系统/发行版/Live CD。

- 基于 rpm/deb 的发行版缺乏这一点。

- 一切都用 GIT 开发。GIT 存储库可用，因此你可以下载源码并提交到你自己的存储库。

- 保证可从源码构建

- [jail(2)](https://leaf.dragonflybsd.org/cgi/web-man?section#2&commandjail) 支持

- jail 是加强版、低开销的 [chroot(2)](https://leaf.dragonflybsd.org/cgi/web-man?section#2&commandchroot)。

- 由于 jail 有自己的 IP，你可以轻松在共享服务器上设置虚拟主机环境。

- VKERNEL

- VKERNEL 可与 UML 相比。

- 众多包过滤软件包：

  - ipf——Darren Reed 编写
  - ipfw2——ipfw 的后继
  - pf——Daniel Hartmeier 与 OpenBSD 项目编写，最灵活，例如可以匹配操作系统

- SIGINFO 信号

- 可以向进程发送 SIGINFO（例如通过 CTRL-T），它会打印有用信息，例如 fsck 报告完成了百分之多少。

- 内核调试器

- 在控制台按 CTRL-ALT-ESC 会进入调试器提示符。

- Linux 有非标准补丁可实现类似功能。

- 也可以通过 FireWire 控制台调试，见 dconschat(8)。

- 没有二进制 blob

- 集成 gcc 5.4.1

- 通过把环境变量 CCVER 设为 gcc6，可以轻松切换默认编译器。

```sh,label=sh
  % env CCVER=gcc6 cc -v
  Using built-in specs.
  COLLECT_GCC=/usr/local/bin/gcc6
  COLLECT_LTO_WRAPPER=/usr/local/libexec/gcc6/gcc/x86_64-portbld-dragonfly5.1/6.4.0/lto-wrapper
  Target: x86_64-portbld-dragonfly5.1
  Configured with: /construction/lang/gcc6/gcc-6.4.0/configure --disable-multilib --with-build-config=bootstrap-debug --disable-nls --enable-gnu-indirect-function --libdir=/usr/local/lib/gcc6 --libexecdir=/usr/local/libexec/gcc6 --program-suffix=6 --with-as=/usr/local/bin/as --with-gmp=/usr/local --with-gxx-include-dir=/usr/local/lib/gcc6/include/c++/ --with-ld=/usr/local/bin/ld --with-pkgversion='FreeBSD Ports Collection' --with-system-zlib --disable-libgcj --enable-languages=c,c++,objc,fortran --prefix=/usr/local --localstatedir=/var --mandir=/usr/local/man --infodir=/usr/local/info/gcc6 --build=x86_64-portbld-dragonfly5.1
  Thread model: posix
  gcc version 6.4.0 (FreeBSD Ports Collection)
```

### 相对于 Linux 的劣势 {#相对于-linux-的劣势}

这些劣势大多可以解决，并非固有。

- 不那么流行 ![:-)](../../assets/smileys/smile.png)，意味着开发者与测试者更少
- 某些显卡厂商不提供驱动支持

### 设备 {#设备}

| **特性** | **DragonFly** | **Linux** |
| --- | --- | --- |
| IDE 磁盘 | ad0、ad1 等 | hda、hdb 等 |
| IDE 磁盘分区 | ad0s1a、ad0s1b 等 | hda1、hda2 等 |
| 以太网 | xl0 | eth0 |

### 命令 {#命令}

| **特性** | **DragonFly** | **Linux** |
| --- | --- | --- |
| 管理启动脚本 | rcrun | chkconfig（Red Hat）/update-rc.d（Debian） |

\*某些软件包把启动脚本放在 /usr/pkg/share/examples/rc.d/。你可以在 /etc/rc.d 中放一个符号链接，或把脚本复制到那里。
