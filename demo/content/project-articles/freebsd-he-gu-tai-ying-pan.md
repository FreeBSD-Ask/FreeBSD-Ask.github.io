+++
title = "FreeBSD 和固态硬盘"
template = "page.html"
weight = 15
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-he-gu-tai-ying-pan.md"
nav_key = "project-articles/freebsd-he-gu-tai-ying-pan"
edit_path = "freebsd-he-gu-tai-ying-pan.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "面向 FreeBSD 和 UNIX® 的新用户的简介", path = "@/project-articles/zhen-dui-freebsd-he-unix-de-xin-yong-hu.md" }
next = { title = "FreeBSD 许可政策", path = "@/project-articles/freebsd-xu-ke-zheng-ce.md" }
font_preload = [5, 6, 7, 8, 9, 11, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "FreeBSD 和固态硬盘\nFreeBSD 和固态硬盘 { freebsd 和固态硬盘} 原文：FreeBSD and Solid State Devices 摘要 { 摘要} 本文介绍如何在 FreeBSD 中使用固态磁盘设备构建嵌入式系统。嵌入式系统没有硬盘这类内置运动部件，稳定性更高，但系统中可用的磁盘空间通常很小，存储介质的耐用性也需要考虑。文中依次讨论适合在 FreeBSD 中作磁盘使用的固态介质的类型与特性、此类环境值得关注的内核选项、自动完成系统初始化的 机制与只读文件系统的必要性、从零构建文件系统的方法，最后给出面向小型只读环境的通用策略。 1. 固态磁盘设备 { 1 固态磁盘设备} 本文的范围仅限于用闪存制成的固态磁盘设备。闪存是一种固态存储器（没有运动部件），并且是非易失性的（即使断开所有电源，存储器仍能保留数据）。闪存能承受巨大的物理冲击，速度也相当快（本文讨论的闪存方案在写入操作上略慢于 EIDE 硬盘，在读取操作上则快得多）。闪存有一个非常重要的特点：每个扇区的重写次数有限，其后果将在后文讨论。对闪存的某个扇区，只能有限次地写入、擦除、再写入，超过后该扇区便永久无法使用。尽管许多闪存产品会自动映射坏块，有些甚至把写操作均匀分散到整个设备，但设备能承受的写入总量终究存在上限。同类产品的规格为每个扇区 1,000,000 到 10,000,000 次写入。这一数字随环境温度而变化。 具体\nFreeBSD 和固态硬盘 {#freebsd-和固态硬盘}\n摘要 {#摘要}\n1. 固态磁盘设备 {#_1-固态磁盘设备}\n2. 内核选项 {#_2-内核选项}\n3. `rc` 子系统与只读文件系统 {#_3-rc-子系统与只读文件系统}\nDevice                Mountpoint      FStype  Options         Dump    Pass#\n/sbin/mount -uw partition\n/sbin/mount -ur partition\n4. 从零构建文件系统 {#_4-从零构建文件系统}\n5. 小型与只读环境的系统策略 {#_5-小型与只读环境的系统策略}\n5.1. Cron {#_5-1-cron}\n5.2. Syslog {#_5-2-syslog}\ntouch /var/log/security /var/log/maillog /var/log/cron /var/log/messages\nchmod 0644 /var/log/*\n5.3. Ports 安装 {#_5-3-ports-安装}\nmkdir /etc/pkg\nln -s /etc/pkg /var/db/pkg\n5.4. Apache Web 服务器 {#_5-4-apache-web-服务器}\nchmod 0774 /var/log/apache\nchown nobody:nobody /var/log/apache\nrm -rf apache_log_dir\nln -s /var/log/apache apache_log_dir\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 和固态硬盘 {#freebsd-和固态硬盘}

- 原文：[FreeBSD and Solid State Devices](https://docs.freebsd.org/en/articles/solid-state/)

## 摘要 {#摘要}

本文介绍如何在 FreeBSD 中使用固态磁盘设备构建嵌入式系统。嵌入式系统没有硬盘这类内置运动部件，稳定性更高，但系统中可用的磁盘空间通常很小，存储介质的耐用性也需要考虑。文中依次讨论适合在 FreeBSD 中作磁盘使用的固态介质的类型与特性、此类环境值得关注的内核选项、自动完成系统初始化的 `rc.initdiskless` 机制与只读文件系统的必要性、从零构建文件系统的方法，最后给出面向小型只读环境的通用策略。

## 1. 固态磁盘设备 {#_1-固态磁盘设备}

本文的范围仅限于用闪存制成的固态磁盘设备。闪存是一种固态存储器（没有运动部件），并且是非易失性的（即使断开所有电源，存储器仍能保留数据）。闪存能承受巨大的物理冲击，速度也相当快（本文讨论的闪存方案在写入操作上略慢于 EIDE 硬盘，在读取操作上则快得多）。闪存有一个非常重要的特点：每个扇区的重写次数有限，其后果将在后文讨论。对闪存的某个扇区，只能有限次地写入、擦除、再写入，超过后该扇区便永久无法使用。尽管许多闪存产品会自动映射坏块，有些甚至把写操作均匀分散到整个设备，但设备能承受的写入总量终究存在上限。同类产品的规格为每个扇区 1,000,000 到 10,000,000 次写入。这一数字随环境温度而变化。

具体而言，本文讨论 ATA 兼容的 CompactFlash 卡，这类设备作为数码相机的存储介质相当流行。特别值得关注的是，它们的引脚直接接在 IDE 总线上，并且兼容 ATA 命令集。因此，只需一个非常简单、成本很低的转接器，就能把这些设备直接接到计算机的 IDE 总线上。以这种方式接入后，FreeBSD 等操作系统会把它当作普通硬盘（尽管容量很小）。

其他固态磁盘方案确实存在，但其价格高昂、较为冷门、使用也相对不便，超出了本文的讨论范围。

## 2. 内核选项 {#_2-内核选项}

构建嵌入式 FreeBSD 系统时，有几个内核选项特别值得关注。

所有以闪存作系统盘的嵌入式 FreeBSD 系统，都需要关注内存磁盘与内存文件系统。由于闪存的写入次数有限，磁盘及其上的文件系统多半会以只读方式挂载。在这种环境里，**/tmp** 与 **/var** 等文件系统会挂载为内存文件系统，好让系统创建日志、更新计数器并处理临时文件。内存文件系统是固态 FreeBSD 方案成功实施的关键一环。

请确认内核配置文件中存在以下行：

```sh,label=sh
options         MD_ROOT         # md 设备可用作潜在的根设备
```

## 3. `rc` 子系统与只读文件系统 {#_3-rc-子系统与只读文件系统}

嵌入式 FreeBSD 系统的引导后初始化由 **/etc/rc.initdiskless** 控制。

**/etc/rc.d/var** 把 **/var** 挂载为内存文件系统，用 [mkdir(1)](https://man.freebsd.org/cgi/man.cgi?query=mkdir&sektion=1&format=html) 命令在 **/var** 中创建一份可配置的目录清单，并修改其中部分目录的模式。执行 **/etc/rc.d/var** 时，还会用到另一个 **rc.conf** 变量 `varsize`。**/etc/rc.d/var** 依据 **rc.conf** 里这个变量的值创建 **/var** 分区：

```sh,label=sh
varsize=8192
```

注意，该值默认以扇区为单位。

**/var** 是可读写文件系统，这一区别很重要，因为 **/** 分区（以及你在闪存介质上可能有的其他分区）应当以只读方式挂载。前文“固态磁盘设备”一节详述了闪存的局限，尤其是有限的写入能力。不要把闪存介质上的文件系统挂载为读写，也不要使用交换文件，这一点怎么强调都不为过。繁忙系统上的交换文件不到一年就能写坏一块闪存介质。大量记录日志，或者频繁创建与删除临时文件，后果同样如此。因此，除了从 **/etc/fstab** 中删掉 `swap` 条目，还应把每个文件系统的 Options 字段改为 `ro`，如下所示：

```sh,label=sh
# Device                Mountpoint      FStype  Options         Dump    Pass#
/dev/ad0s1a             /               ufs     ro              1       1
```

这一改动会让普通系统中的部分应用程序立刻开始出错。例如，由于 **/etc/rc.d/var** 创建的 **/var** 中缺少 cron 表，cron 无法正常运行；syslog 与 dhcp 也会因为文件系统只读、**/var** 中缺少 **/etc/rc.d/var** 创建的条目而遇到问题。不过这些只是暂时的问题，其解决办法，以及其他常见软件包的运行方案，都在后文“小型与只读环境的系统策略”一节中给出。

还有一点需要记住：通过 **/etc/fstab** 以只读方式挂载的文件系统，随时可以用下面的命令改为读写：

```sh,label=sh
# /sbin/mount -uw partition
```

要改回只读，用下面的命令：

```sh,label=sh
# /sbin/mount -ur partition
```

## 4. 从零构建文件系统 {#_4-从零构建文件系统}

由于 FreeBSD 把 ATA 兼容的 CompactFlash 卡视为普通 IDE 硬盘，理论上你可以用 kern 与 mfsroot 软盘从网络安装 FreeBSD，也可以用光盘安装。

然而，即使用常规安装流程做一次小规模安装，生成的系统也可能超过 200 MB。多数人手上的闪存设备更小（128 MB 已算相当大，32 MB 甚至 16 MB 都很常见），所以用常规方式安装行不通——即便是最精简的传统安装，磁盘空间也远远不够。

绕过这一空间限制最简单的办法，是用常规方式把 FreeBSD 安装到普通硬盘上。安装完成后，把操作系统精简到能装进闪存介质的体积，再把整个文件系统打成 tar 包。以下步骤会带你为打好包的 tar 文件系统准备一块闪存。请注意，由于这里不走常规安装流程，分区、写标签、创建文件系统等操作都需要手工完成。除了 kern 与 mfsroot 软盘，你还需要 fixit 软盘。

1. 为闪存设备分区

   用 kern 与 mfsroot 软盘引导后，在安装菜单中选 `custom`。在自定义安装菜单中选 `partition`。在分区菜单中，按 `d` 键删除所有现有分区。删除完毕后，按 `c` 键创建分区，并接受默认的分区大小。询问分区类型时，确保取值为 `165`。然后按 `w` 键把分区表写入磁盘（这是该界面上的隐藏选项）。如果用的是 ATA 兼容的 CompactFlash 卡，应当选择 FreeBSD 引导管理器。接着按 `q` 键退出分区菜单。引导管理器菜单会再出现一次，重复你先前的选择。

2. 在闪存设备上创建文件系统

   退出自定义安装菜单，在主安装菜单中选择 `fixit` 选项。进入 fixit 环境后，执行下面的命令：

```sh,label=sh
   # disklabel -e /dev/ad0c
```

   此时你进入的 vi 编辑器由 `disklabel` 命令调起。接下来需要在文件末尾添加一行 `a:`，形如：

```sh,label=sh
   a:      123456  0       4.2BSD  0       0
```

   其中 *123456* 是与现有 `c:` 项中 size 完全相同的数字。实际上就是把现有的 `c:` 行复制成 `a:` 行，并确保 fstype 为 `4.2BSD`。保存文件并退出。

```sh,label=sh
   # disklabel -B -r /dev/ad0c
   # newfs /dev/ad0a
```

3. 把文件系统放入闪存

   挂载刚准备好的闪存介质：

```sh,label=sh
   # mount /dev/ad0a /flash
```

   让这台机器接入网络，以便传输 tar 文件并解包到闪存文件系统上。一种做法是：

```sh,label=sh
   # ifconfig xl0 192.168.0.10 netmask 255.255.255.0
   # route add default 192.168.0.1
```

   机器接入网络后，传输 tar 文件。此时你可能会陷入两难：比如闪存容量为 128 MB，而 tar 文件超过 64 MB，就无法在解包的同时把 tar 文件留在闪存上，空间会不够用。若用 FTP 传输，一个办法是在传输过程中直接解包。这样传输时，tar 文件与解包后的内容绝不会同时占用磁盘：

```sh,label=sh
   ftp> get tarfile.tar "| tar xvf -"
```

   如果你的 tar 文件经过 gzip 压缩，也可以这样做：

```sh,label=sh
   ftp> get tarfile.tar "| zcat | tar xvf -"
```

   tar 文件系统的内容进入闪存文件系统后，就可以卸载闪存并重启：

```sh,label=sh
   # cd /
   # umount /flash
   # exit
```

   只要在普通硬盘上构建文件系统时配置正确（文件系统以只读方式挂载，必要选项编译进内核），现在就能顺利引导这套 FreeBSD 嵌入式系统。

## 5. 小型与只读环境的系统策略 {#_5-小型与只读环境的系统策略}

前文“`rc` 子系统与只读文件系统”一节指出，**/etc/rc.d/var** 构建的 **/var** 文件系统，再加上根文件系统为只读，会让 FreeBSD 上许多常用软件包出问题。本文给出让 cron、syslog、Ports 安装与 Apache Web 服务器正常运行的若干建议。

### 5.1. Cron {#_5-1-cron}

引导时，**/etc/rc.d/var** 会按 **/etc/mtree/BSD.var.dist** 中的清单填充 **/var**，于是会创建 **cron**、**cron/tabs**、**at** 等几个标准目录。

但这并没有解决重启后保留 cron 表的问题。系统重启时，内存中的 **/var** 文件系统会消失，你放在其中的 cron 表也随之消失。因此一种办法是：为需要它们的用户创建 cron 表，把 **/** 文件系统挂载为读写，把这些 cron 表复制到安全的地方，例如 **/etc/tabs**，然后在 **/etc/rc.initdiskless** 末尾添加一行，让它在系统初始化期间 **/var/cron/tabs** 创建完成后把这些 cron 表复制进去。你可能还需要添加一行，用 **/etc/rc.initdiskless** 修改所创建目录与所复制文件的模式和权限。

### 5.2. Syslog {#_5-2-syslog}

**syslog.conf** 指定了 **/var/log** 中某些日志文件的位置。系统初始化时 **/etc/rc.d/var** 不会创建这些文件。因此，需要在 **/etc/rc.d/var** 中负责创建 **/var** 目录的那一段之后，加入类似下面的内容：

```sh,label=sh
# touch /var/log/security /var/log/maillog /var/log/cron /var/log/messages
# chmod 0644 /var/log/*
```

### 5.3. Ports 安装 {#_5-3-ports-安装}

在讨论顺利使用 Ports 树所需的改动之前，有必要再提醒一下闪存介质上文件系统的只读特性。它们既然是只读的，就需要用前文“`rc` 子系统与只读文件系统”一节给出的 `mount` 语法临时挂载为读写。维护结束后，务必把这些文件系统重新挂载为只读，因为对闪存介质不必要的写入会明显缩短其寿命。

为了能进入 Ports 目录并顺利运行 `make install`，必须在非内存文件系统上创建一个软件包目录，以便跨重启记录已安装的软件包。既然安装软件包本来就要把文件系统挂载为读写，那么用闪存介质上的一块区域来写入软件包信息也是合理的。

先创建软件包数据库目录。它通常在 **/var/db/pkg**，但每次系统引导它都会消失，所以不能放在那里。

```sh,label=sh
# mkdir /etc/pkg
```

然后，在 **/etc/rc.d/var** 中添加一行，把 **/etc/pkg** 目录链接到 **/var/db/pkg**。例如：

```sh,label=sh
# ln -s /etc/pkg /var/db/pkg
```

这样一来，每次把文件系统挂载为读写并安装软件包时，`make install` 都能正常工作，软件包信息会顺利写入 **/etc/pkg**（此时文件系统处于读写状态），而操作系统始终可以通过 **/var/db/pkg** 访问到这些信息。

### 5.4. Apache Web 服务器 {#_5-4-apache-web-服务器}

> **注意**
>
>只有当 Apache 配置为把 pid 或日志信息写到 **/var** 之外时，本节步骤才必要。默认情况下，Apache 把 pid 文件放在 **/var/run/httpd.pid**，日志文件放在 **/var/log**。

现在假定 Apache 把日志文件放在 **/var** 之外的 **apache_log_dir** 目录中。该目录位于只读文件系统上时，Apache 无法保存日志文件，运行也可能出问题。若是这样，就需要在 **/etc/rc.d/var** 中负责在 **/var** 中创建目录的那份清单里新增一个目录，并把 **apache_log_dir** 链接到 **/var/log/apache**。还需要为这个新目录设置权限与属主。

首先，把目录 **log/apache** 加入 **/etc/rc.d/var** 中待创建的目录清单。

其次，在 **/etc/rc.d/var** 中目录创建部分之后加入以下命令：

```sh,label=sh
# chmod 0774 /var/log/apache
# chown nobody:nobody /var/log/apache
```

最后，删除现有的 **apache_log_dir** 目录，用链接代替：

```sh,label=sh
# rm -rf apache_log_dir
# ln -s /var/log/apache apache_log_dir
```
