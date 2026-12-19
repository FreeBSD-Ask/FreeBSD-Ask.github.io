+++
title = "在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统"
template = "page.html"
weight = 121
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-jail-booting-and-running-devuan-gnu+linux-with-openrc.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-jail-booting-and-running-devuan-gnu+linux-with-openrc"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-jail-booting-and-running-devuan-gnu+linux-with-openrc.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "用于研究的 FreeBSD：CHERI/Morello", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-for-research-cherimorello.md" }
next = { title = "BSDCan 2023 旅行报告：Andrew Fengler", path = "@/articles/2000-2023/Andrew.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统\n在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统 { 在 freebsd jail 中使用 openrc 启动并运行 devuan gnu linux 系统} 原文地址： 作者：Antranig Vartanian 发布时间：2023 年 8 月 1 日 译者：basebit 两年前，我写了一篇博文“VoidLinux in FreeBSD Jail; with init”，文章里我们在 FreeBSD Jail 中安装并“启动”了 VoidLinux。我觉得该把那篇文章修订一下了。 这次我们改用 Devuan GNU+Linux，用 OpenRC 启动系统，并在 Linux Jail 里放一些 FreeBSD 原生二进制程序。 以下是我目前使用的环境： 要引导 Devuan 系统，需要用到 debootstrap，确切地说，是 Devuan Chimaera 自带的 debootstrap 工具。先从 ports/packages 安装 ，再改动其余部分。 现在获取 Devuan 的 ，解压，把一些文件放进我们的 里，再设置几个符号链接。 现在可以引导系统了。我会用 ZFS 文件系统，不过不用 ZFS 也能做。 请记住，我的 Jail 路径将是 ，请根据需要修改此路径。🙂 现在安装过程应该开始了，但在某个阶段，我们会遇到以下\n在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统 {#在-freebsd-jail-中使用-openrc-启动并运行-devuan-gnu-linux-系统}\n路径可能会随着时间变化，请访问 https://pkginfo.devuan.org/ 获取确切的链接。\n.deb 文件很凌乱，建议创建一个目录。\n我们需要 chimaera（最新版本，即符号链接）和 ceres（原始版本）\n修复基本包\n设置 Cache-Start\n安装 OpenRC\n恢复 Linux passwd 文件\nvim: set syntax=sh:\nID == epair index :)\n设置域名 :)\n也许需要创建路径 :)\njls -N\n设置网卡\n安装并启动 OpenSSH 服务器\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 在 FreeBSD Jail 中使用 OpenRC 启动并运行 Devuan GNU+Linux 系统 {#在-freebsd-jail-中使用-openrc-启动并运行-devuan-gnu-linux-系统}

- 原文地址：<https://weblog.antranigv.am/posts/2023/08/freebsd-jail-devuan-linux-openrc/>
- 作者：Antranig Vartanian
- 发布时间：2023 年 8 月 1 日
- 译者：basebit

两年前，我写了一篇博文[“VoidLinux in FreeBSD Jail; with init”](https://weblog.antranigv.am/posts/2021/08/2021-08-21-00-37/)，文章里我们在 FreeBSD Jail 中安装并“启动”了 VoidLinux。我觉得该把那篇文章修订一下了。

这次我们改用 [Devuan GNU+Linux](https://www.devuan.org/)，用 [OpenRC](https://wiki.gentoo.org/wiki/Project:OpenRC) 启动系统，并在 Linux Jail 里放一些 FreeBSD 原生二进制程序。

以下是我目前使用的环境：

```
root@srv0:~ # uname -v
FreeBSD 13.2-RELEASE releng/13.2-n254617-525ecfdad597 GENERIC
```

要引导 Devuan 系统，需要用到 [debootstrap](https://wiki.debian.org/Debootstrap)，确切地说，是 [Devuan Chimaera 自带的 debootstrap 工具](https://pkginfo.devuan.org/cgi-bin/package-query.html?c=package&q=debootstrap=1.0.123+devuan3)。先从 ports/packages 安装 `debootstrap`，再改动其余部分。

```
pkg install -y debootstrap
```

现在获取 Devuan 的 `debootstrap`，解压，把一些文件放进我们的 `debootstrap` 里，再设置几个符号链接。

```
# 路径可能会随着时间变化，请访问 https://pkginfo.devuan.org/ 获取确切的链接。

fetch http://deb.devuan.org/merged/pool/DEVUAN/main/d/debootstrap/debootstrap_1.0.123+devuan3_all.deb

# .deb 文件很凌乱，建议创建一个目录。

mkdir debootstrap_devuan
mv debootstrap_1.0.123+devuan3_all.deb debootstrap_devuan/
cd debootstrap_devuan/
tar xf debootstrap_1.0.123+devuan3_all.deb
tar xf data.tar.gz

# 我们需要 chimaera（最新版本，即符号链接）和 ceres（原始版本）

cp usr/share/debootstrap/scripts/ceres usr/share/debootstrap/scripts/chimaera /usr/local/share/debootstrap/scripts/
```

现在可以引导系统了。我会用 ZFS 文件系统，不过不用 ZFS 也能做。

请记住，我的 Jail 路径将是 `/usr/local/jails/devuan0` ，请根据需要修改此路径。🙂

```
zfs create zroot/jails/devuan0
debootstrap --no-check-gpg --arch=amd64 chimaera /usr/local/jails/devuan0/ http://pkgmaster.devuan.org/merged/
```

现在安装过程应该开始了，但在某个阶段，我们会遇到以下错误：

```
I: Configuring libpam-runtime...
I: Configuring login...
I: Configuring util-linux...
I: Configuring mount...
I: Configuring sysvinit-core...
W: Failure while configuring required packages.
W: See /usr/local/jails/devuan0/debootstrap/debootstrap.log for details (possibly the package package is at fault)
```

不要慌张！没关系。🙂 我们只要 chroot 进去，手动修好这个问题，再安装 OpenRC 就行。

```
chroot /usr/local/jails/devuan0 /bin/bash

# 修复基本包

dpkg --force-depends -i /var/cache/apt/archives/*.deb

# 设置 Cache-Start

echo "APT::Cache-Start 251658240;" > /etc/apt/apt.conf.d/00chroot

# 安装 OpenRC

apt update
apt install openrc
```

万事俱备，只差一个 password 数据库文件，供 jail(8) 命令内部使用。

```
cd /usr/local/jails/devuan0/etc/
echo "root::0:0::0:0:Charlie &:/root:/bin/bash" > master.passwd
pwd_mkdb -d ./ -p master.passwd

# 恢复 Linux passwd 文件

cp passwd- passwd
```

我们还可以将静态链接的 FreeBSD 二进制程序移入 Linux Jail 中，这样我们在需要时就可以使用它们。

```
cp -a /rescue /usr/local/jails/devuan0/native
```

现在还需要 Jail 配置文件，可以放在 `/etc/jail.conf.d/devuan0.conf`。（假设你的网络配置与 [“VNET Jail HowTo Part 2: Networking”](https://weblog.antranigv.am/posts/2021/04/2021-04-20-07-02/) 类似）

```
# vim: set syntax=sh:

exec.clean;
allow.raw_sockets;
mount.devfs;

devuan0 {

# ID == epair index :)

  $id             = "0";
  $bridge         = "bridge0";

# 设置域名 :)

  $domain         = "bsd.am";
  vnet;
  vnet.interface = "epair${id}b";

  mount.fstab     = "/etc/jail.conf.d/${name}.fstab";

  exec.prestart   = "ifconfig epair${id} create up";
  exec.prestart  += "ifconfig epair${id}a up descr vnet-${name}";
  exec.prestart  += "ifconfig ${bridge} addm epair${id}a up";

  exec.start      = "/sbin/openrc default";

  exec.stop       = "/sbin/openrc shutdown";

  exec.poststop   = "ifconfig ${bridge} deletem epair${id}a";
  exec.poststop  += "ifconfig epair${id}a destroy";

  host.hostname   = "${name}.${domain}";
  path            = "/usr/local/jails/devuan0";

# 也许需要创建路径 :)

  exec.consolelog = "/var/log/jail/${name}.log";

  persist;
  allow.socket_af;
}
```

如你所料，我们还需要一个 fstab 文件，它要放在 `/etc/jail.conf.d/devuan0.fstab`。

```
devfs       /usr/local/jails/devuan0/dev      devfs     rw                   0 0
tmpfs       /usr/local/jails/devuan0/dev/shm  tmpfs     rw,size=1g,mode=1777 0 0
fdescfs     /usr/local/jails/devuan0/dev/fd   fdescfs   rw,linrdlnk          0 0
linprocfs   /usr/local/jails/devuan0/proc     linprocfs rw                   0 0
linsysfs    /usr/local/jails/devuan0/sys      linsysfs  rw                   0 0
tmpfs       /usr/local/jails/devuan0/tmp      tmpfs     rw,mode=1777         0 0
```

最后，我们加载一些内核模块（以防它们尚未加载）。

```
service linux enable
service linux start
kldload netlink
```

让我们启动 Jail 吧！

```
jail -c -f /etc/jail.conf.d/devuan0.conf
```

它跑起来了吗？

```
# jls -N

JID             IP Address      Hostname                      Path
devuan0                         devuan0.bsd.am                /usr/local/jails/devuan0
```

是的，已经跑起来了！

现在可以用 `jexec` 进去跑点命令了！

```
root@srv0:~ # jexec -l devuan0 /bin/bash
root@devuan0:~# uname -a
Linux devuan0.bsd.am 4.4.0 FreeBSD 13.2-RELEASE releng/13.2-n254617-525ecfdad597 GENERIC x86_64 GNU/Linux
```

进程树也很清爽！

```
root@devuan0:~# ps f
  PID TTY      STAT   TIME COMMAND
74682 pts/1    S      0:00 /bin/bash
78212 pts/1    R+     0:00  \_ ps f
48412 ?        Ss     0:00 /usr/sbin/cron
41190 ?        Ss     0:00 /usr/sbin/rsyslogd
```

来弄弄网络吧！配置好网络并安装 OpenSSH。（假设你的网络配置与 [“VNET Jail HowTo Part 2: Networking”](https://weblog.antranigv.am/posts/2021/04/2021-04-20-07-02/) 类似）

```
# 设置网卡

/native/ifconfig lo0 inet 127.0.0.1/8 up
/native/ifconfig epair0b inet 10.0.0.10/24 up
/native/route add default 10.0.0.1

# 安装并启动 OpenSSH 服务器

apt-get --no-install-recommends install openssh-server
rc-service ssh start
```

现在你应该能够 ping 通其他主机了。

```
~# ping -n -c 1 bsd.am
ping: WARNING: setsockopt(ICMP_FILTER): Protocol not available
PING  (37.252.73.34) 56(84) bytes of data.
64 bytes from 37.252.73.34: icmp_seq=1 ttl=55 time=2.60 ms

---  ping statistics ---
1 packets transmitted, 1 received, 0% packet loss, time 0ms
rtt min/avg/max/mdev = 2.603/2.603/2.603/0.000 ms
```

为了让网络配置在重启后仍然有效，可以用 `rc.local`，OpenRC 启动时会执行它。

```
chmod +x /etc/rc.local
echo '/native/ifconfig lo0 inet 127.0.0.1/8 up' >> /etc/rc.local
echo '/native/ifconfig epair0b inet 10.0.0.10/24 up' >> /etc/rc.local
echo '/native/route add default 10.0.0.1' >> /etc/rc.local
```

你知道这意味着什么吗？这意味着你现在可以在 Linux 上用上正宗的 ZFS、DTrace 和 pf 防火墙了。恭喜你，现在你拥有一片净土。

就这些了，朋友们……

PS：感谢我的导师 [norayr](http://norayr.am/) 演示了如何手动启动/停止 OpenRC，也感谢 [#devuan](https://www.devuan.org/os/community) 社区的热心人们提供的帮助。
