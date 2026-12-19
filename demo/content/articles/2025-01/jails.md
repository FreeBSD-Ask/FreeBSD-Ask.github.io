+++
title = "简单而轻松的 FreeBSD Jail"
template = "page.html"
weight = 36
date = 2026-12-18T03:28:10+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/jails.md"
nav_key = "articles/2025-01/jails"
edit_path = "2025-01/jails.md"
updated = "2026-12-18T03:28:10+08:00"
prev = { title = "利用 FreeBSD Capsicum 框架实现程序沙箱化", path = "@/articles/2025-01/Capsicum.md" }
next = { title = "Chuck Tuffli 的 BSDCan 2025 旅行报告", path = "@/articles/2025-01/Chuck-Tuffli.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "简单而轻松的 FreeBSD Jail\n简单而轻松的 FreeBSD Jail { 简单而轻松的 freebsd jail} 原文：FreeBSD Jails are Simple and Easy 2025 年 8 月 25 日 作者：FreeBSD 基金会 在 FreeBSD 上运行常见服务很简单。但有时你想在同一个操作系统实例上运行多个服务，并且让每个服务都彼此安全地“隔离”。Web 服务不接入互联网就没什么用，可一旦接入，也就有了被攻破的风险。我们当然不希望这样。万一出现安全漏洞、服务被攻破，尽量减少系统的暴露面不是更好吗？ 这就是 jail 的用武之地。Jail 是容器化的轻量方案，很久以前就已存在，远早于 Docker 流行。 设置 Jail { 设置 jail} 和科技行业中的其他事情一样，达到同样的结果至少六种方法。FreeBSD 上有许多工具可以创建和管理 jail，但我更倾向于 保持简单 ，所以选择默认安装自带的工具。 手册中有 关于 jail 的优秀文档，我基本遵循它，仅做了一些细微的调整。 我从最近一期 YouTube 视频里创建的基础虚拟机开始，因为下面的设置要用到 ZFS。 下面就是我设置 jail 的步骤。你有五分钟的话，我们一起来过一遍。 配置宿主机 { 配置宿主机} 启用 jail： 然后创建一些基本的 zfs 文件系统： 手册里还列了其他挂载方式，你也可以选用。我觉得用稍微简单一点的“\n简单而轻松的 FreeBSD Jail {#简单而轻松的-freebsd-jail}\n设置 Jail {#设置-jail}\n配置宿主机 {#配置宿主机}\n创建模板 jail {#创建模板-jail}\nhttps://man.freebsd.org/jail.conf\nhttps://man.freebsd.org/jail\nip4 = inherit;\n默认应用于所有 jail\n文件系统\n禁用所有花哨的东西\n但这些总是有用的\n杂项\n创建新的 jail {#创建新的-jail}\nset -eo pipefail\n扩展 Jail {#扩展-jail}\n联系我们 {#联系我们}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 简单而轻松的 FreeBSD Jail {#简单而轻松的-freebsd-jail}

- 原文：[FreeBSD Jails are Simple and Easy](https://freebsdfoundation.org/blog/freebsd-jails-are-simple-and-easy/)
- 2025 年 8 月 25 日
- 作者：FreeBSD 基金会

在 FreeBSD 上运行常见服务很简单。但有时你想在同一个操作系统实例上运行多个服务，并且让每个服务都彼此安全地“隔离”。Web 服务不接入互联网就没什么用，可一旦接入，也就有了被攻破的风险。我们当然不希望这样。万一出现安全漏洞、服务被攻破，尽量减少系统的暴露面不是更好吗？

这就是 jail 的用武之地。Jail 是容器化的轻量方案，[很久以前](https://en.wikipedia.org/wiki/FreeBSD_jail#History)就已存在，远早于 Docker 流行。

## 设置 Jail {#设置-jail}

和科技行业中的其他事情一样，达到同样的结果至少六种方法。FreeBSD 上有许多工具可以创建和管理 jail，但我更倾向于**保持简单**，所以选择默认安装自带的工具。

手册中有 [关于 jail 的优秀文档](https://docs.freebsd.org/en/books/handbook/jails/)，我基本遵循它，仅做了一些细微的调整。

我从[最近一期 YouTube 视频](https://youtu.be/CWuZLJkUBfw)里创建的基础虚拟机开始，因为下面的设置要用到 ZFS。

下面就是我设置 jail 的步骤。你有五分钟的话，我们一起来过一遍。

## 配置宿主机 {#配置宿主机}

启用 jail：

```sh,label=sh
sysrc jail_enable="YES" && sysrc jail_parallel_start="YES"
```

然后创建一些基本的 zfs 文件系统：

```sh,label=sh
zfs create -o mountpoint=/jails zroot/jails
zfs create zroot/jails/media
zfs create zroot/jails/_base
```

手册里还列了其他挂载方式，你也可以选用。我觉得用稍微简单一点的“base”（模板）文件系统就挺好，新 jail 从它的快照生成。这一点稍后再讲。

## 创建模板 jail {#创建模板-jail}

下载用于模板的 FreeBSD 用户态：

```sh,label=sh
fetch https://download.freebsd.org/ftp/releases/$(uname -m)/$(freebsd-version)/base.txz -o /jails/media/$(freebsd-version)-base.txz
```

解压文件，修补模板，然后创建快照：

```sh,label=sh
tar -xf /jails/media/$(freebsd-version)-base.txz -C /jails/_base/ --unlink
cp /etc/resolv.conf /jails/_base/etc/resolv.conf
cp /etc/localtime /jails/_base/etc/localtime
freebsd-update -b /jails/_base/ fetch install
pkg -c /jails/_base install -y pkg python zsh
zfs snapshot zroot/jails/_base@$(freebsd-version)-$(date +%d-%b-%y)
```

现在我们有了“模板”jail，可以据此创建新的 jail。我不会运行这个 jail，而且往往会把常用包装进模板，这样之后每次克隆都自带这些包。把你喜欢的工具都放进去 🙂 有一点值得注意：如果你打算用 Ansible 管理 jail 里的包，也得在 jail 里引导安装 pkg。过去为了简单起见，我没这么做，而是直接在宿主机上用 `pkg -j JAILNAME install BLAH` 安装。我想这算是个哲学问题——你把 jail 当成扩展的 chroot，还是微型虚拟机？

差不多了。我们需要 `/etc/jail.conf`——我选择用一个统一的“全局”文件，其中的选项适用于所有 jail，再在 `/etc/jail.conf.d/` 里为每个 jail 单独建配置文件：

`/etc/jail.conf` 模板：

```sh,label=sh
# https://man.freebsd.org/jail.conf
# https://man.freebsd.org/jail
#
ip4 = inherit;
ip6 = inherit;

# 默认应用于所有 jail
exec.start = "/bin/sh /etc/rc";
exec.stop = "/bin/sh /etc/rc.shutdown jail";
exec.clean;

# 文件系统
mount.devfs;
devfs_ruleset=4;
enforce_statfs=1;
securelevel=2;
#allow.mount.zfs;
#allow.mount;

# 禁用所有花哨的东西
allow.mount.nodevfs;
allow.mount.nofdescfs;
allow.mount.nolinprocfs;
allow.mount.nonullfs;
allow.mount.noprocfs;
allow.mount.notmpfs;
allow.nochflags;

# 但这些总是有用的
allow.raw_sockets;
allow.reserved_ports;
allow.sysvipc=1;

# 杂项
allow.nomlock;
allow.noquotas;
allow.noread_msgbuf;
allow.noset_hostname;
allow.nosocket_af;
allow.nosysvipc;
sysvmsg=disable;
sysvsem=disable;
children.max=0;
.include "/etc/jail.conf.d/*.conf";
```

## 创建新的 jail {#创建新的-jail}

每当我需要新的 jail 时，只需用 zfs 克隆模板，在 `/etc/jail.conf.d/` 中创建一个配置文件，并在 `/etc/rc.conf` 的 `jail_list` 中添加新 jail 名称。我写了个简单的 shell 脚本来实现这一点：

```sh,label=sh
#!/bin/sh
#
set -eo pipefail

SNAP=${2:-$(zfs list -t snapshot -H -o name | grep "jails/_base" | cut -f3 -d/)}

if [ -z $1 ]; then
    echo "pass new jail name"
    exit 1
else
    new=$1
fi

zfs clone zroot/jails/${SNAP} zroot/jails/${new}

test -d /etc/jail.conf.d || mkdir -p /etc/jail.conf.d
cat > /etc/jail.conf.d/${new}.conf <<EOF
${new} {
    host.hostname = "${new}.jail";
    path = "/jails/${new}";
}
EOF

sysrc jail_list+=${new}
```

## 扩展 Jail {#扩展-jail}

以上就是快速跑起 jail 的简单入门。手册里有更多细节，包括如何[管理资源限制](https://docs.freebsd.org/en/books/handbook/jails/#jail-resource-limits)（比如限制内存和 CPU）。如果你想进一步扩容、运行更多 jail，不妨看看手册中列出的一些工具，或参考[社区的 Ansible 剧本](https://git.sr.ht/~dch/ansible-jails)。

和往常发博客一样，我们把本文用到的一些资源放进了[我们的 GitHub 仓库](https://github.com/FreeBSDFoundation/blog/tree/main/easy-jail-setup)，并制作了视频版：

<https://www.youtube.com/embed/vVpd34bWCJA>

## 联系我们 {#联系我们}

我们会定期发布技术主题的新文章和新视频，所以请订阅 YouTube 频道，并在你常用的 RSS 阅读器中关注本订阅源。如果你希望通过电子邮件接收更新，也可以订阅我们的邮件通讯。

我们也希望这个内容系列能更具互动性——那么你希望我们涵盖哪些内容？我们能帮你解决哪些 FreeBSD 问题？欢迎联系我们，分享你的想法。
