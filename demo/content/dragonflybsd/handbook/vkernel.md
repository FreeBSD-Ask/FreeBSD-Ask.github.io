+++
title = "DragonFly 虚拟内核"
template = "page.html"
weight = 99
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/vkernel.md"
nav_key = "dragonflybsd/handbook/vkernel"
edit_path = "handbook/vkernel.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "X Window 系统", path = "@/dragonflybsd/handbook/X.md" }
next = { title = "DragonFly 启动过程", path = "@/dragonflybsd/handbook/Booting.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly 虚拟内核\nDragonFly 虚拟内核 { dragonfly 虚拟内核} 摘自 Sascha Wildner 编写、Matthias Schmidt 补充的 vkernel(7) 开发 vkernel 架构的初衷，是寻找一种调试内核及其组件的优雅方案。这便于调试：虚拟内核可以加载到用户态，因此可以在不影响真实内核的情况下调试它，也可以在运行中的系统上直接加载，从而不必在内核编译之间重启。 vkernel 架构允许在用户态运行 DragonFly 内核。 支持的设备 { 支持的设备} 存在若干虚拟设备驱动，用于补充虚拟内核。 磁盘设备 { 磁盘设备} 驱动最多支持 16 个基于 vn(4) 的磁盘设备。根设备将是 。 CD ROM 设备 { cd rom 设备} 驱动最多支持 16 个虚拟 CD ROM 设备。它基本上是一个块大小为 2048 的只读 设备。 网络接口 { 网络接口} 驱动最多支持 16 个虚拟网络接口，它们与宿主机上的 tap(4) 设备关联。对于每个 设备，按接口的只读 sysctl(3) 变量 保存关联的 tap(4) 设备的单元号。 设置虚拟内核环境 { 设置虚拟内核环境} 准备系统以构建和运行虚拟内核需要若干步骤。 设置文件系统 { 设置文件系统} vkernel 架构需要一些位于 的文件。这些文件往往会变得相当大，而 分区通常容量有限，因此我们建议把目录创建在 分\nDragonFly 虚拟内核 {#dragonfly-虚拟内核}\n支持的设备 {#支持的设备}\n磁盘设备 {#磁盘设备}\nCD-ROM 设备 {#cd-rom-设备}\n网络接口 {#网络接口}\n设置虚拟内核环境 {#设置虚拟内核环境}\n设置文件系统 {#设置文件系统}\ndd if=/dev/zero of=/var/vkernel/rootimg.01 bs=1m count=2048\nvnconfig -c vn0 /var/vkernel/rootimg.01\ndisklabel -r -w vn0s0 auto\ndisklabel -e vn0s0      # 添加 “a” 分区，fstype 为 4.2BSD，大小可用 “*”\nnewfs /dev/vn0s0a\nmount /dev/vn0s0a /mnt\ncd /usr/src\nmake installworld DESTDIR=/mnt\ncd etc\nmake distribution DESTDIR=/mnt\necho '/dev/vkd0s0a      /       ufs     rw      1  1' >/mnt/etc/fstab\necho 'proc              /proc   procfs  rw      0  0' >>/mnt/etc/fstab\numount /mnt\nvnconfig -u vn0\n编译虚拟内核 {#编译虚拟内核}\ncd /usr/src\nmake -DNO_MODULES buildkernel KERNCONF=VKERNEL64\nmake -DNO_MODULES installkernel KERNCONF=VKERNEL64 DESTDIR=/var/vkernel\n启用虚拟内核运行 {#启用虚拟内核运行}\nsysctl vm.vkernel_enable=1\n设置网络 {#设置网络}\n在宿主机系统上配置网络 {#在宿主机系统上配置网络}\nkldload if_bridge.ko\nkldload if_tap.ko\nifconfig bridge0 create\nifconfig bridge0 addm re0       # 假设 re0 是宿主机的接口\nifconfig bridge0 up\n运行虚拟内核 {#运行虚拟内核}\ncd /var/vkernel\n./boot/kernel/kernel -m 64m -r /var/vkernel/rootimg.01 -I auto:bridge0\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly 虚拟内核 {#dragonfly-虚拟内核}

***摘自 Sascha Wildner 编写、Matthias Schmidt 补充的 [vkernel(7)](https://leaf.dragonflybsd.org/cgi/web-man?command=vkernel&section=7)***

开发 vkernel 架构的初衷，是寻找一种调试内核及其组件的优雅方案。这便于调试：虚拟内核可以加载到用户态，因此可以在不影响真实内核的情况下调试它，也可以在运行中的系统上直接加载，从而不必在内核编译之间重启。

vkernel 架构允许在用户态运行 DragonFly 内核。

## 支持的设备 {#支持的设备}

存在若干虚拟设备驱动，用于补充虚拟内核。

### 磁盘设备 {#磁盘设备}

`vkd` 驱动最多支持 16 个基于 [vn(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=vn&section=4) 的磁盘设备。根设备将是 `vkd0`。

### CD-ROM 设备 {#cd-rom-设备}

`vcd` 驱动最多支持 16 个虚拟 CD-ROM 设备。它基本上是一个块大小为 2048 的只读 `vkd` 设备。

### 网络接口 {#网络接口}

`vke` 驱动最多支持 16 个虚拟网络接口，它们与宿主机上的 [tap(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=tap&section=4) 设备关联。对于每个 `vke` 设备，按接口的只读 [sysctl(3)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=3) 变量 `hw.vkeX.tap_unit` 保存关联的 [tap(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=tap&section=4) 设备的单元号。

## 设置虚拟内核环境 {#设置虚拟内核环境}

准备系统以构建和运行虚拟内核需要若干步骤。

### 设置文件系统 {#设置文件系统}

vkernel 架构需要一些位于 `/var/vkernel` 的文件。这些文件往往会变得相当大，而 `/var` 分区通常容量有限，因此我们建议把目录创建在 `/home` 分区，并在 `/var` 中建立指向它的链接：

```sh,label=sh
$ mkdir /home/var.vkernel
$ ln -s /home/var.vkernel /var/vkernel
```

接下来，必须创建并填充虚拟内核使用的文件系统镜像（假设此前已构建 world）：

```sh,label=sh
# dd if=/dev/zero of=/var/vkernel/rootimg.01 bs=1m count=2048
# vnconfig -c vn0 /var/vkernel/rootimg.01
# disklabel -r -w vn0s0 auto
# disklabel -e vn0s0      # 添加 “a” 分区，fstype 为 4.2BSD，大小可用 “*”
# newfs /dev/vn0s0a
# mount /dev/vn0s0a /mnt
```

如果在 `vnconfig` 中指定 `vn` 而不是 `vn0`，将创建一个新的 `vn` 设备，并显示一条消息说明创建了哪个 `vnX`。这实际上解除了 4 个 vn 设备的限制。

假设你之前已经构建 world，现在可以填充镜像。如果没有构建 world，请参见[构建 world 的说明](https://www.dragonflybsd.org/docs/handbook/updating-makeworld.html)。

```sh,label=sh
# cd /usr/src
# make installworld DESTDIR=/mnt
# cd etc
# make distribution DESTDIR=/mnt
```

创建 fstab 文件，让 vkernel 找到你的镜像文件。

```sh,label=sh
# echo '/dev/vkd0s0a      /       ufs     rw      1  1' >/mnt/etc/fstab
# echo 'proc              /proc   procfs  rw      0  0' >>/mnt/etc/fstab
```

编辑 `/mnt/etc/ttys`，用以下行替换 console 条目，并关闭所有其他 getty。

```ini,label=ini
console "/usr/libexec/getty Pc"         cons25  on  secure
```

然后卸载磁盘。

```sh,label=sh
# umount /mnt
# vnconfig -u vn0
```

### 编译虚拟内核 {#编译虚拟内核}

要编译虚拟内核，请使用位于 `/usr/src/sys/config` 的 VKERNEL（x86_64 为 VKERNEL64）内核配置文件（或由其派生的配置文件）：

```sh,label=sh
# cd /usr/src
# make -DNO_MODULES buildkernel KERNCONF=VKERNEL64
# make -DNO_MODULES installkernel KERNCONF=VKERNEL64 DESTDIR=/var/vkernel
```

### 启用虚拟内核运行 {#启用虚拟内核运行}

必须设置一个特殊的 sysctl(8) `vm.vkernel_enable` 才能启用 vkernel 运行：

```sh,label=sh
# sysctl vm.vkernel_enable=1
```

要使该更改永久生效，请编辑 `/etc/sysctl.conf`。

## 设置网络 {#设置网络}

### 在宿主机系统上配置网络 {#在宿主机系统上配置网络}

要从 vkernel 访问宿主机的网络接口，必须把该接口加入 [bridge(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=bridge&section=4) 设备，然后将其传给 `-I` 选项：

```sh,label=sh
# kldload if_bridge.ko
# kldload if_tap.ko
# ifconfig bridge0 create
# ifconfig bridge0 addm re0       # 假设 re0 是宿主机的接口
# ifconfig bridge0 up
```

**注意**：必须把 `re0` 改为你宿主机的接口。

## 运行虚拟内核 {#运行虚拟内核}

最后，可以运行虚拟内核：

```sh,label=sh
# cd /var/vkernel
# ./boot/kernel/kernel -m 64m -r /var/vkernel/rootimg.01 -I auto:bridge0
```

你可以在虚拟内核内部执行 reboot(8)、halt(8) 或 shutdown(8) 命令。干净关机后，reboot(8) 命令会重新执行虚拟内核二进制，而另外两个命令会让虚拟内核退出。
