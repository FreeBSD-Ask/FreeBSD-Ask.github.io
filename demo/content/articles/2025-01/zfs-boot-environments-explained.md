+++
title = "ZFS 启动环境详解"
template = "page.html"
weight = 12
date = 2026-12-18T00:41:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/zfs-boot-environments-explained.md"
nav_key = "articles/2025-01/zfs-boot-environments-explained"
edit_path = "2025-01/zfs-boot-environments-explained.md"
updated = "2026-12-18T00:41:12+08:00"
prev = { title = "ZFS 启动环境中的其他 FreeBSD 版本", path = "@/articles/2025-01/other-freebsd-version-in-zfs-boot-environment.md" }
next = { title = "使用 ZFS 启动环境更新 FreeBSD", path = "@/articles/2025-01/upgrade-freebsd-with-zfs-boot-environments.md" }
font_preload = [5, 6, 7, 8, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "ZFS 启动环境详解\nZFS 启动环境详解 { zfs 启动环境详解} ZFS Boot Environments Explained 发布时间：2025/11/25 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 本文并不打算全面解释 ZFS，只聚焦 ZFS 启动环境 。人们对它的误解不少：有人分不清 ZFS 启动环境里包含什么、不包含什么。更糟的是，有人干脆完全不懂。 我假设读者已经了解 ZFS 文件系统的概念和特性，比如知道 ZFS 池、ZFS 数据集是什么……也能解释 ZFS 与 LVM 的区别。 ZFS 启动环境包含什么 { zfs 启动环境包含什么} 这是第一个常被误解的话题……多半是因为大家没有理解 canmount=off 这个 ZFS 属性。更多内容可查阅 zfsprops(7) 手册页。 这是我早些年做 ZFS 启动环境演讲时用的一张幻灯片，可从 获取。那次演讲是在 2018 年 NLUUG 大会上做的。颜色也并非随意挑选，而是特意如此，以向 NLUUG 大会的举办国荷兰致敬。 对 /var 和 /usr 使用 canmount=off 背后的想法是这样的： /var 和 /usr 这两个 ZFS 数据集的内容实际存放在 ZFS 启动环境里，也就是安装程序创建的 zroot/ROOT/default ；而下面这些内容： 都排除在这个 ZFS 启动环境之外。 所以默认情况下，所有内容都包含在 \nZFS 启动环境详解 {#zfs-启动环境详解}\nZFS 启动环境包含什么 {#zfs-启动环境包含什么}\n新建 ZFS 启动环境时会发生什么 {#新建-zfs-启动环境时会发生什么}\n在系统之间传输 ZFS 启动环境 {#在系统之间传输-zfs-启动环境}\n总结 {#总结}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# ZFS 启动环境详解 {#zfs-启动环境详解}

- [ZFS Boot Environments Explained](https://vermaden.wordpress.com/2025/11/25/zfs-boot-environments-explained/)
- 发布时间：2025/11/25
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗


本文并不打算全面解释 ZFS，只聚焦 **ZFS 启动环境**。人们对它的误解不少：有人分不清 ZFS 启动环境里包含什么、不包含什么。更糟的是，有人干脆完全不懂。

我假设读者已经了解 ZFS 文件系统的概念和特性，比如知道 ZFS 池、ZFS 数据集是什么……也能解释 ZFS 与 LVM 的区别。

## ZFS 启动环境包含什么 {#zfs-启动环境包含什么}

这是第一个常被误解的话题……多半是因为大家没有理解 **canmount=off** 这个 ZFS 属性。更多内容可查阅 [**zfsprops(7)**](https://man.freebsd.org/zfsprops/7) 手册页。

这是我早些年做 ZFS 启动环境演讲时用的一张幻灯片，可从 [https://is.gd/BECTL](https://is.gd/BECTL) 获取。那次演讲是在 **2018 年 NLUUG** 大会上做的。颜色也并非随意挑选，而是特意如此，以向 NLUUG 大会的举办国荷兰致敬。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/11/nluug-zfs-canmount.png)

对 **/var** 和 **/usr** 使用 **canmount=off** 背后的想法是这样的：

**/var** 和 **/usr** 这两个 ZFS 数据集的内容实际存放在 ZFS 启动环境里，也就是安装程序创建的 **zroot/ROOT/default**；而下面这些内容：

```sh,label=sh
zroot/tmp
zroot/usr/home
zroot/usr/ports
zroot/usr/src
zroot/var/audit
zroot/var/crash
zroot/var/log
zroot/var/mail
zroot/var/tmp
```

都排除在这个 ZFS 启动环境之外。

所以默认情况下，所有内容都包含在 ZFS 启动环境中。如果想从 **/usr** 或 **/var** 中排除某些部分，只要为这些要排除的路径添加相应的 ZFS 数据集即可。

在 [**bsdinstall(8)**](https://man.freebsd.org/bsdinstall/8) 安装程序中选择 **Auto（ZFS）** 选项后，FreeBSD 的默认 ZFS 布局如下。

```sh,label=sh
root@freebsd:~ # zfs set mountpoint=none zroot

root@freebsd:~ # zfs list
NAME                 USED  AVAIL  REFER  MOUNTPOINT
zroot                385M  18.5G    96K  none
zroot/ROOT           383M  18.5G    96K  none
zroot/ROOT/default   383M  18.5G   383M  /
zroot/home            96K  18.5G    96K  /home
zroot/tmp             96K  18.5G    96K  /tmp
zroot/usr            288K  18.5G    96K  /usr
zroot/usr/ports       96K  18.5G    96K  /usr/ports
zroot/usr/src         96K  18.5G    96K  /usr/src
zroot/var            600K  18.5G    96K  /var
zroot/var/audit       96K  18.5G    96K  /var/audit
zroot/var/crash       96K  18.5G    96K  /var/crash
zroot/var/log        120K  18.5G   120K  /var/log
zroot/var/mail        96K  18.5G    96K  /var/mail
zroot/var/tmp         96K  18.5G    96K  /var/tmp

root@freebsd:~ # zfs get canmount
NAME                PROPERTY  VALUE     SOURCE
zroot               canmount  on        default
zroot/ROOT          canmount  on        default
zroot/ROOT/default  canmount  noauto    local
zroot/home          canmount  on        default
zroot/tmp           canmount  on        default
zroot/usr           canmount  off       local
zroot/usr/ports     canmount  on        default
zroot/usr/src       canmount  on        default
zroot/var           canmount  off       local
zroot/var/audit     canmount  on        default
zroot/var/crash     canmount  on        default
zroot/var/log       canmount  on        default
zroot/var/mail      canmount  on        default
zroot/var/tmp       canmount  on        default
```

关键在于，**zroot/usr** 和 **zroot/var** 这两个 ZFS 数据集都带有 **canmount=off** 属性。这意味着 **/usr** 文件系统 **并不存放在** **zroot/usr** 中……而是存放在 **zroot/ROOT/default** 这个 ZFS 启动环境里。

用传统的 [**df(1)**](https://man.freebsd.org/df/1) 命令即可验证：

```sh,label=sh
root@freebsd:~ # df -g /usr
Filesystem         1G-blocks Used Avail Capacity  Mounted on
zroot/ROOT/default        18    0    18     2%    /

root@freebsd:~ # df -g /var
Filesystem         1G-blocks Used Avail Capacity  Mounted on
zroot/ROOT/default        18    0    18     2%    /
```

如你所见，**/usr** 和 **/var** 都只是 **zroot/ROOT/default** 这个 ZFS 数据集里的目录。数据**并不**保存在 **zroot/usr** 或 **zroot/var** 中……原因还是它们带有 **canmount=off** 属性。

这个 FreeBSD 默认设置的主要思路是：所有内容都保存在 **zroot/ROOT/default** 里，其他 ZFS 数据集则都 **排除（exclude）** 在它之外。**zroot/var/audit** 的属性是 **canmount=on**，其余数据集也都一样。

说实话，为了把事情简化到最直白的程度，我会把 **zroot/usr** 和 **zroot/var** 这两个 ZFS 数据集换成一个名字就能说明用途的数据集：**zroot/exclude**。因为放在它下面的所有 ZFS 数据集，都排除在 **ZFS 启动环境** 之外。

```sh,label=sh
root@freebsd:~ # zfs list
NAME                 USED  AVAIL  REFER  MOUNTPOINT
zroot                385M  18.5G    96K  none
zroot/ROOT           383M  18.5G    96K  none
zroot/ROOT/default   383M  18.5G   383M  /
zroot/home            96K  18.5G    96K  /home
zroot/tmp             96K  18.5G    96K  /tmp
zroot/usr            288K  18.5G    96K  /usr
zroot/usr/ports       96K  18.5G    96K  /usr/ports
zroot/usr/src         96K  18.5G    96K  /usr/src
zroot/var            600K  18.5G    96K  /var
zroot/var/audit       96K  18.5G    96K  /var/audit
zroot/var/crash       96K  18.5G    96K  /var/crash
zroot/var/log        120K  18.5G   120K  /var/log	
zroot/var/mail        96K  18.5G    96K  /var/mail
zroot/var/tmp         96K  18.5G    96K  /var/tmp

root@freebsd:~ # zfs create -o canmount=off -o mountpoint=none zroot/exclude

root@freebsd:~ # zfs rename -u zroot/usr  zroot/exclude/usr
root@freebsd:~ # zfs rename -u zroot/var  zroot/exclude/var
root@freebsd:~ # zfs rename -u zroot/home zroot/exclude/home
root@freebsd:~ # zfs rename -u zroot/tmp  zroot/exclude/tmp

root@freebsd:~ # zfs list
NAME                      USED  AVAIL  REFER  MOUNTPOINT
zroot                     385M  18.5G    96K  none
zroot/ROOT                383M  18.5G    96K  none
zroot/ROOT/default        383M  18.5G   383M  /
zroot/exclude            1.16M  18.5G    96K  none
zroot/exclude/home         96K  18.5G    96K  /home
zroot/exclude/tmp          96K  18.5G    96K  /tmp
zroot/exclude/usr         288K  18.5G    96K  /usr
zroot/exclude/usr/ports    96K  18.5G    96K  /usr/ports
zroot/exclude/usr/src      96K  18.5G    96K  /usr/src
zroot/exclude/var         612K  18.5G    96K  /var
zroot/exclude/var/audit    96K  18.5G    96K  /var/audit
zroot/exclude/var/crash    96K  18.5G    96K  /var/crash
zroot/exclude/var/log     132K  18.5G   132K  /var/log
zroot/exclude/var/mail     96K  18.5G    96K  /var/mail
zroot/exclude/var/tmp      96K  18.5G    96K  /var/tmp
```

现在是不是更容易理解了？希望如此……即使做了上面这一堆重命名，ZFS 挂载点也 **没有任何变化**，因为 **mountpoint** 是独立的 ZFS 属性。也就是说，哪怕我们重新整理了 ZFS 数据集的命名逻辑，重组之后 **mountpoint** 属性依然保持不变——除非某个数据集没有设置该属性，只能从上层继承。

再用 **df(1)** 测试，结果和前面一样。

```sh,label=sh
root@freebsd:~ # df -g /usr
Filesystem         1G-blocks Used Avail Capacity  Mounted on
zroot/ROOT/default        18    0    18     2%    /

root@freebsd:~ # df -g /var
Filesystem         1G-blocks Used Avail Capacity  Mounted on
zroot/ROOT/default        18    0    18     2%    /
```

**/usr** 和 **/var** 的数据都保存在 **default** 这个 ZFS 启动环境内。

我们甚至可以把 **/usr** 和 **/var** 的挂载点去掉，这样会更清楚。

```sh,label=sh
root@freebsd:~ # zfs set -u mountpoint=/var/tmp   zroot/exclude/var/tmp
root@freebsd:~ # zfs set -u mountpoint=/var/mail  zroot/exclude/var/mail
root@freebsd:~ # zfs set -u mountpoint=/var/log   zroot/exclude/var/log
root@freebsd:~ # zfs set -u mountpoint=/var/crash zroot/exclude/var/crash
root@freebsd:~ # zfs set -u mountpoint=/var/audit zroot/exclude/var/audit
root@freebsd:~ # zfs set -u mountpoint=none       zroot/exclude/var

root@freebsd:~ # zfs set -u mountpoint=/usr/src   zroot/exclude/usr/src
root@freebsd:~ # zfs set -u mountpoint=/usr/ports zroot/exclude/usr/ports
root@freebsd:~ # zfs set -u mountpoint=none       zroot/exclude/usr

root@freebsd:~ # zfs list
NAME                      USED  AVAIL  REFER  MOUNTPOINT
zroot                     385M  18.5G    96K  none
zroot/ROOT                383M  18.5G    96K  none
zroot/ROOT/default        383M  18.5G   383M  /
zroot/exclude            1.16M  18.5G    96K  none
zroot/exclude/home         96K  18.5G    96K  /home
zroot/exclude/tmp          96K  18.5G    96K  /tmp
zroot/exclude/usr         288K  18.5G    96K  none
zroot/exclude/usr/ports    96K  18.5G    96K  /usr/ports
zroot/exclude/usr/src      96K  18.5G    96K  /usr/src
zroot/exclude/var         612K  18.5G    96K  none
zroot/exclude/var/audit    96K  18.5G    96K  /var/audit
zroot/exclude/var/crash    96K  18.5G    96K  /var/crash
zroot/exclude/var/log     132K  18.5G   132K  /var/log
zroot/exclude/var/mail     96K  18.5G    96K  /var/mail
zroot/exclude/var/tmp      96K  18.5G    96K  /var/tmp

root@freebsd:~ # df -g
Filesystem              1G-blocks Used Avail Capacity  Mounted on
/dev/gpt/efiboot0               0    0     0     0%    /boot/efi
devfs                           0    0     0     0%    /dev
zroot/ROOT/default             18    0    18     2%    /
zroot/exclude/tmp              18    0    18     0%    /tmp
zroot/exclude/home             18    0    18     0%    /home
zroot/exclude/var/log          18    0    18     0%    /var/log
zroot/exclude/var/tmp          18    0    18     0%    /var/tmp
zroot/exclude/var/mail         18    0    18     0%    /var/mail
zroot/exclude/var/crash        18    0    18     0%    /var/crash
zroot/exclude/var/audit        18    0    18     0%    /var/audit
zroot/exclude/usr/src          18    0    18     0%    /usr/src
zroot/exclude/usr/ports        18    0    18     0%    /usr/ports
```

够清楚了吗？

## 新建 ZFS 启动环境时会发生什么 {#新建-zfs-启动环境时会发生什么}

这又是一个常被误解的谜题……或者说，是大家没真正弄明白的部分。

通常，**ZFS 启动环境** 就是一个可写的 ZFS **克隆（clone）**，来自某一时刻创建的 ZFS **快照**。

让我用最爱的 *Enterprise Architect ASCII Edition* 软件把它画出来。

```sh,label=sh
                                 |
                    ZFS DATASET  |   ZFS MOUNTPOINT => WHY
                                 |
          +-------------------+  |
          | ZFS 'zroot' pool  |  |  /sys            => # zfs set mountpoint=/sys sys
          |     (dataset)     |  |  canmount:on     => # zfs set canmount=on     sys
          +---------+---------+  |
                    |            |
            +-------+-------+    |
            |     ROOT      |    |  (none)          => # zfs set mountpoint=none sys/ROOT
            |   (dataset)   |    |  canmount:on     => # zfs set canmount=on     sys/ROOT
            +-------+-------+    |
                    |            |
              +-----+-----+      |
              |  default  |      |  /               => # zfs set mountpoint=/    sys/ROOT/${DATASET}
              | (dataset) |      |  canmount:noauto => # zfs set canmount=noauto sys/ROOT/${DATASET}
           +--+-----------+      |
           |                     |
           +- @2025-11-11@10:10  |  point-in-time   => # zfs snapshot            sys/ROOT/${DATASET}@2025-11-11@10:10
              | (snapshot)       |  (read only)        # beadm create            sys/ROOT/${DATASET}@2025-11-11@10:10
              |                  |
              +- safe            |  clone           => # zfs clone               sys/ROOT/${DATASET}@2025-11-11@10:10 sys/ROOT/safe
              | (clone)          |  (writable)         # beadm create -e default@2025-11-11@10:10 safe
              |                  |
              +- test            |  clone           => # zfs clone               sys/ROOT/${DATASET}@2025-11-11@10:10 sys/ROOT/test
                (clone)          |  (writable)         # beadm create -e default@2025-11-11@10:10 test
                                 |
```

对应上面的 ASCII 图，**beadm(8)** 命令的输出大致如下。

```sh,label=sh
root@freebsd:~ # beadm list
BE                  Active Mountpoint  Space Created
default             NR     /           24.0G 2025-10-08 01:42
safe                -      -            1.3G 2025-06-10 09:47
test                -      -            6.4G 2025-08-22 23:02

root@freebsd:~ # zfs list -r -t all zroot/ROOT
NAME                                                 USED  AVAIL  REFER  MOUNTPOINT
zroot/ROOT                                          29.8G   154G    96K  none
zroot/ROOT/default                                   748K   154G  19.5G  /
zroot/ROOT/default@2025-11-11@10:10                 16.1G      -  24.2G  -
zroot/ROOT/safe                                        8K   154G  20.5G  /
zroot/ROOT/test                                      810M   154G  20.9G  /

root@freebsd:~ # beadm list -a
BE/Dataset/Snapshot                Active Mountpoint  Space Created

default
  zroot/ROOT/default               NR     /           24.0G 2025-10-08 01:42

safe
  zroot/ROOT/safe                  -      -          748.0K 2025-06-10 09:47
    default@2025-11-11@10:10       -      -            1.3G 2025-10-08 01:42

test
  zroot/ROOT/test                  -      -          810.0M 2025-08-22 23:02
    default@2025-11-11@10:10        -      -            5.6G 2025-08-22 23:02


root@freebsd:~ # zfs get origin zroot/ROOT/default
NAME                PROPERTY  VALUE   SOURCE
zroot/ROOT/default  origin    -       -

root@freebsd:~ # zfs get origin zroot/ROOT/safe
NAME             PROPERTY  VALUE                                SOURCE
zroot/ROOT/safe  origin    zroot/ROOT/default@2025-11-11@10:10  -

root@freebsd:~ # zfs get origin zroot/ROOT/test
NAME             PROPERTY  VALUE                                SOURCE
zroot/ROOT/test  origin    zroot/ROOT/default@2025-11-11@10:10  -

root@freebsd:~ # zpool get bootfs
NAME   PROPERTY  VALUE                SOURCE
zdata  bootfs    -                    default
zroot  bootfs    zroot/ROOT/default   local
```

现在……有意思的来了：你可以随意创建更多 **ZFS 启动环境**，也可以用 ZFS 的 **send|recv** 复制。

下面是这种设置的示例。

```sh,label=sh
                                        |
                       ZFS DATASET      |       MOUNTPOINT => WHY
                                        |
         +-----------------------+      |
         |    ZFS 'zroot' pool   |      |  /sys            => # zfs set mountpoint=/sys sys
         |     (ZFS dataset)     |      |  canmount:on     => # zfs set canmount=on     sys
         +-----------+-----------+      |
                     |                  |
           +---------+---------+        |
           |       ROOT        |        |  (none)          => # zfs set mountpoint=none sys/ROOT
           |   (ZFS dataset)   |        |  canmount:on     => # zfs set canmount=on     sys/ROOT
           +---------+---------+        |
                     |                  |
      +--------------+----------+       |
      |              |          |       |
 +----+----+ +-------+---+ +----+----+  |
 | default | |  15.0-RC1 | |  12.2   |  |  /               => # zfs set mountpoint=/    sys/ROOT/${DATASET}
 |(dataset)| | (dataset) | |(dataset)|  |  canmount:noauto => # zfs set canmount=noauto sys/ROOT/${DATASET}
 +---------+ +-----------+ +---------+  |
                                        |
```

……而且，你还可以从每一个这样的 ZFS 数据集再创建额外的 ZFS 启动环境。

## 在系统之间传输 ZFS 启动环境 {#在系统之间传输-zfs-启动环境}

……而且目标系统可以是 **任意** 系统。你可以在笔记本之间传输 ZFS 启动环境，也可以从笔记本传到服务器……甚至从 Bhyve VM 传到服务器……随你喜欢。

下面给出几个示例，说明怎样通过网络，把现有的 ZFS 启动环境从一台 FreeBSD UNIX 系统复制到另一台。

这里的 **mbuffer(1)** 并非关键，它只是保证随时都有数据可发，从而加快传输速度。

```sh,label=sh
root@freebsd:~ # beadm export 14.3 | mbuffer | ssh 10.26 doas beadm import 14.3.w520
summary: 30.3 GiByte in 34min 04.8sec - average of 15.2 MiB/s
```

上面的命令把我 **ThinkPad W520** 上的 **14.3** ZFS 启动环境发送到 **ThinkPad T14** 上。正因如此，我在另一端把它命名为 **14.3.w520**，好让自己记得它来自哪里。

你也可以像我在 [Other FreeBSD Version in ZFS Boot Environment](https://vermaden.wordpress.com/2021/10/19/other-freebsd-version-in-zfs-boot-environment/) 一文里说的那样，从零开始创建 ZFS 启动环境。

## 总结 {#总结}

希望到现在，**ZFS 启动环境** 的基本原理已经清楚多了。

……如果还有不明白的地方，欢迎提出你的疑问。
