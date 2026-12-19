+++
title = "配置自己的 VPN——基于 OpenBSD、Wireguard、IPv6 和广告拦截"
template = "page.html"
weight = 64
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/Make-Your-Own-VPN---Wireguard-Ipv6-and-Ad-Blocking-Included.md"
nav_key = "articles/2024-07/Make-Your-Own-VPN---Wireguard-Ipv6-and-Ad-Blocking-Included"
edit_path = "2024-07/Make-Your-Own-VPN---Wireguard-Ipv6-and-Ad-Blocking-Included.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "讣告——Michael \"Mike\" John Karels", path = "@/articles/2024-07/fugao.md" }
next = { title = "如何在 FreeBSD 中指定 CPU 类型", path = "@/articles/2024-07/cpu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 33, 257]
critical_text = "配置自己的 VPN——基于 OpenBSD、Wireguard、IPv6 和广告拦截\n配置自己的 VPN——基于 OpenBSD、Wireguard、IPv6 和广告拦截 { 配置自己的 vpn——基于 openbsd、wireguard、ipv6 和广告拦截} 原文链接： 注：本文假定配置基于 OpenBSD。如果你更喜欢基于 FreeBSD 的版本，可在此处获取。 VPN 是安全地连接自己的服务器和设备的必备工具。许多人出于各种原因使用商业 VPN。有人不信任 VPN 提供商（尤其在公共热点上网时），有人则希望以不同的 IP 地址（也许是其他国家的）在互联网上“露面”。 不管出于什么原因，可选的方案都不少。我一直搭建用于管理的 VPN，让服务器和/或客户端通过安全通道互相通信。最近，我在所有设备（桌面机、服务器和移动设备）上都启用了 IPv6，还需要快速搭一个节点，把几个网络汇聚起来，让它们能通过 IPv6 访问外部网络。我用到的工具、也是下文要介绍的工具如下： VPS——本例用的是基础款 Hetzner Cloud VPS，但任何提供 IPv6 连接的商家都行——当然，前提是你需要 IPv6。 OpenBSD——一款干净、稳定且安全的操作系统。 Wireguard——轻量、安全，而且不“唠叨”，因此对移动设备的电池也很友好。没有流量时，它什么都不收也不发。所有主流桌面和服务器操作系统以及 Android、iOS 设备都广泛支持它。 Unbound——可以直接向\n配置自己的 VPN——基于 OpenBSD、Wireguard、IPv6 和广告拦截 {#配置自己的-vpn——基于-openbsd、wireguard、ipv6-和广告拦截}\n# this is normally run once per day via /etc/daily.local.\necho updating Spamhaus DROP lists:\nSpamhaus DROP list:\ndefault deny\nBy default, do not permit remote connections to X11\nPort build user does not need network\n# Using blacklist from pi-hole project https://github.com/pi-hole/\nto enable AD blocking in unbound(8)\nPATH=\"/bin:/sbin:/usr/bin:/usr/sbin:/usr/local/bin:/usr/local/sbin\"\nAvailable blocklists - comment line to disable blocklist\nGlobal variables\nRemove comments from blocklist\nParse MalwareDom\nParse ZeusTracker\nParse DisconTrack\nParse DisconAD\nParse StevenBlack\nParse hpHosts\nCreate unbound(8) local zone file\n$OpenBSD: unbound.conf,v 1.21 2020/10/28 11:35:58 sthen Exp $\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 配置自己的 VPN——基于 OpenBSD、Wireguard、IPv6 和广告拦截 {#配置自己的-vpn——基于-openbsd、wireguard、ipv6-和广告拦截}

原文链接：<https://it-notes.dragas.net/2023/04/03/make-your-own-vpn-wireguard-ipv6-and-ad-blocking-included/>

*注：本文假定配置基于 OpenBSD。如果你更喜欢基于 FreeBSD 的版本，[可在此处获取](https://it-notes.dragas.net/2023/09/23/make-your-own-vpn-freebsd-wireguard-ipv6-and-ad-blocking-included/)。*

VPN 是安全地连接自己的服务器和设备的必备工具。许多人出于各种原因使用商业 VPN。有人不信任 VPN 提供商（尤其在公共热点上网时），有人则希望以不同的 IP 地址（也许是其他国家的）在互联网上“露面”。

不管出于什么原因，可选的方案都不少。我一直搭建用于管理的 VPN，让服务器和/或客户端通过安全通道互相通信。最近，我在所有设备（桌面机、服务器和移动设备）上都启用了 IPv6，还需要快速搭一个节点，把几个网络汇聚起来，让它们能通过 IPv6 访问外部网络。我用到的工具、也是下文要介绍的工具如下：

* VPS——本例用的是基础款 Hetzner Cloud VPS，但任何提供 IPv6 连接的商家都行——当然，前提是你需要 IPv6。
* OpenBSD——一款干净、稳定且安全的操作系统。
* Wireguard——轻量、安全，而且不“唠叨”，因此对移动设备的电池也很友好。没有流量时，它什么都不收也不发。所有主流桌面和服务器操作系统以及 Android、iOS 设备都广泛支持它。
* Unbound——可以直接向根域名服务器发起 DNS 查询，不必经过转发器。它还允许导入阻止列表，效果类似 Pi-Hole（也就是广告拦截）。
* SpamHaus 列表——立即阻断与黑名单地址之间的往来连接。

第一步是开通 VPS 并安装 OpenBSD。Hetzner 云控制台上没有现成的 OpenBSD 镜像，只能选 Linux 发行版。别担心，任选一个 Linux 创建 VPS 即可。创建好后，OpenBSD ISO 镜像就会出现在“ISO 映像”里。挂上虚拟光驱，重启 VPS，控制台里就会出现 OpenBSD 安装程序。

我就不细说了，操作简单明了。唯一要注意的是（针对 Hetzner Cloud VPS）：IPv4 用“自动配置”，但暂时不要配 IPv6，稍后再配。

用 `syspatch` 命令装好所有 OpenBSD 更新并重启，内核会重新链接。

在 OpenBSD 上，Wireguard 完全集成到了基本系统中，无需安装外部软件包。这是一大优势：与 Wireguard 相关的支持今后都由 OpenBSD 主力开发团队直接维护。

第一步是在 VPS 上配置 IPv6。在 Hetzner 这边，遗憾的是只提供 /64，因此得把分配到的网络再分段。本例中划分成 /72 子网，可以用 [计算器](https://subnettingpractice.com/ipv6-subnet-calculator.html) 来找有效的子网。

文件 `/etc/hostname.vio0` 应该看起来如下：

```fallback,label=fallback
inet autoconf
inet6 2001:db8:cafe:cafe::1 72 
!route add -net ::/0 fe80::1%vio0
```

简而言之，保留 Hetzner 分配的基地址，只把子网掩码改成 /72，这样就能腾出其他网络来用。

```sh,label=sh
sh /etc/netstart vio0
```

这条命令会重新配置网络接口，让 IPv6 开始工作。测试方法：

```sh,label=sh
ping6 google.com
```

若配置无误，ping 命令应当能执行，google.com 也会给出回复。

现在需要为 IPv4 和 IPv6 启用转发。在文件 `/etc/sysctl.conf` 中输入以下内容：

```fallback,label=fallback
net.inet.ip.forwarding=1
net.inet6.ip6.forwarding=1
```

要让更改生效，可以重启，也可以直接输入：

```fallback,label=fallback
sysctl net.inet.ip.forwarding=1
sysctl net.inet6.ip6.forwarding=1
```

配置 Wireguard 需要几个步骤。首先要生成私钥：

```sh,label=sh
openssl rand -base64 32
```

会出现类似以下内容：

> `YUkS6cNTyPbXmtVf/23ppVW3gX2hZIBzlHtXNFRp80w=`

现在创建一个名为 `/etc/hostname.wg0` 的新文件：

```fallback,label=fallback
172.16.0.1/24 wgport 51820 wgkey YUkS6cNTyPbXmtVf/23ppVW3gX2hZIBzlHtXNFRp80w=
inet6 2001:db8:cafe:cafe:100::1 72
```

这样就创建了一个名为 wg0 的新 Wireguard 接口：IPv4 地址为“172.16.0.1”，Wireguard 监听 51820 端口，并使用刚才生成的私钥。它还会在供应商提供的某个子网上拥有一个 IPv6 地址。

保存并激活该接口：

```sh,label=sh
sh /etc/netstart wg0
```

如果输入无误，接口应该就能启用。现在执行：

```sh,label=sh
ifconfig wg0
```

会返回类似这样的内容：

```fallback,label=fallback
wg0: flags=80c3<UP,BROADCAST,RUNNING,NOARP,MULTICAST> mtu 1420
	index 5 priority 0 llprio 3
	wgport 51820
	wgpubkey xxxxxxxxxxxxxxx=
	groups: wg
	inet 172.16.0.1 netmask 0xffffff00 broadcast 172.16.0.255
	inet6 2001:db8:cafe:cafe:100::1 prefixlen 72
```

记下 wgpubkey，配置客户端时要用到它。

就防火墙而言，OpenBSD 带有基本的 pf 配置。在我的设置中，我倾向于阻断不需要的内容，并允许可能有用的内容。但是，我喜欢把“坏人”挡在门外，所以我使用黑名单。pf 允许在运行时向表中插入和移除元素，因此可以据此配置防火墙。

要下载并应用 Spamhaus 列表，我使用在互联网上找到的一个简单而有效的脚本。

因此，创建脚本 `/usr/local/sbin/spamhaus.sh`：

```sh,label=sh
#!/bin/sh
#
# this is normally run once per day via /etc/daily.local.
#
echo updating Spamhaus DROP lists:
(
  { ftp -o - https://www.spamhaus.org/drop/drop.txt && \
    ftp -o - https://www.spamhaus.org/drop/dropv6.txt ; \
  } 2>/dev/null | sed "s/;/#/" > /var/db/drop.txt
)
pfctl -t spamhaus -T replace -f /var/db/drop.txt
```

赋予可执行权限并运行：

```bash,label=bash
chmod a+rx /usr/local/sbin/spamhaus.sh
/usr/local/sbin/spamhaus.sh
```

配置 pf 的方法很多，一个相当简单的例子如下：

```fallback,label=fallback
ext_if="vio0"
wg0_if = "wg0"
wg0_networks = "172.16.0.0/24"

set skip on lo

# Spamhaus DROP list:
table <spamhaus> persist file "/var/db/drop.txt"

block drop log quick from <spamhaus>

match in all scrub (no-df random-id max-mss 1440)

match out on $ext_if from { $wg0_networks } nat-to ($ext_if)

#Pass ICMP on ipv6
pass quick proto ipv6-icmp
#Block from ipv6 to wg0 network
block in quick on $ext_if inet6 to { 2001:db8:cafe:cafe:100::/72 }
#Pass Wireguard traffic - in and out
pass quick on $wg0_if

# default deny
block in
block out

# By default, do not permit remote connections to X11
block return in on ! lo0 proto tcp to port 6000:6010

# Port build user does not need network
block return out log proto {tcp udp} user _pbuild

pass in on $ext_if proto tcp to port ssh
pass in on $ext_if proto udp to port 51820

pass out on $ext_if
```

这是一个非常简单的配置：阻断 Spamhaus 下载列表中的所有地址；对从 Wireguard 网络到公共接口的流量做 NAT；放行 IPv6 的 ICMP 流量（网络正常运行离不开它）；同时阻断发往 Wireguard IPv6 局域网的入站流量（请记住，这些 IP 是公网地址、可直接访问，我们不希望默认就暴露设备）。Wireguard 接口上的所有流量都放行。之后默认阻断所有流量，再逐条指定例外，也就是允许 ssh 和 Wireguard 连接（当然）。最后放行从公网接口流出的流量。

重新加载 pf 配置：

```sh,label=sh
pfctl -f /etc/pf.conf
```

如果一切正常，防火墙应该已经加载了新规则。

接下来配置 Unbound，做 DNS 查询缓存和相应的广告拦截。前段时间我找到过一个脚本，略作修改后拿来用。我已记不清它的出处，所以只把脚本贴在下面。

创建一个用于更新 Unbound 广告拦截的脚本，路径为 `/usr/local/sbin/unbound-adhosts.sh`：

```bash,label=bash
#!/bin/ksh
#
# Using blacklist from pi-hole project https://github.com/pi-hole/
# to enable AD blocking in unbound(8)
#
PATH="/bin:/sbin:/usr/bin:/usr/sbin:/usr/local/bin:/usr/local/sbin"

# Available blocklists - comment line to disable blocklist
_disconad="https://s3.amazonaws.com/lists.disconnect.me/simple_ad.txt"
_discontrack="https://s3.amazonaws.com/lists.disconnect.me/simple_tracking.txt"
_stevenblack="https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts"

# Global variables
_tmpfile="$(mktemp)" && echo '' > $_tmpfile
_unboundconf="/var/unbound/etc/unbound-adhosts.conf"

# Remove comments from blocklist
function simpleParse {
  ftp -VMo - $1 | \
  sed -e 's/#.*$//' -e '/^[[:space:]]*$/d' >> $2
}

# Parse MalwareDom
#[[ -n ${_malwaredom+x} ]] && simpleParse $_malwaredom $_tmpfile

# Parse ZeusTracker
#[[ -n ${_zeustracker+x} ]] && simpleParse $_zeustracker $_tmpfile

# Parse DisconTrack
[[ -n ${_discontrack+x} ]] && simpleParse $_discontrack $_tmpfile

# Parse DisconAD
[[ -n ${_disconad+x} ]] &&  simpleParse $_disconad $_tmpfile

# Parse StevenBlack
[[ -n ${_stevenblack+x} ]] && \
  ftp -VMo - $_stevenblack | \
  sed -n '/Start/,$p' | \
  sed -e 's/#.*$//' -e '/^[[:space:]]*$/d' | \
  awk '/^0.0.0.0/ { print $2 }' >> $_tmpfile

# Parse hpHosts
[[ -n ${_hostfiles+x} ]] && \
  ftp -VMo - $_hostfiles | \
  sed -n '/START/,$p' | tr -d '^M$' | \
  sed -e 's/#.*$//' -e '/^[[:space:]]*$/d' -e 's/^M$//' | \
  awk '/^127.0.0.1/ { print $2 }' >> $_tmpfile

# Create unbound(8) local zone file
sort -fu $_tmpfile | grep -v "^[[:space:]]*$" | \
awk '{
  print "local-zone: \"" $1 "\" redirect"
  print "local-data: \"" $1 " A 0.0.0.0\""
}' > $_unboundconf && rm -f $_tmpfile

/usr/sbin/rcctl reload unbound 1>/dev/null

exit 0
#EOF
```

同样，赋予脚本可执行权限并运行：

```bash,label=bash
chmod a+rx /usr/local/sbin/unbound-adhosts.sh
/usr/local/sbin/unbound-adhosts.sh
```

现在，可以按如下方式修改 Unbound 配置文件 `/var/unbound/etc/unbound.conf`：

```fallback,label=fallback
# $OpenBSD: unbound.conf,v 1.21 2020/10/28 11:35:58 sthen Exp $

server:
        verbosity: 1
        log-queries: no
        num-threads: 4
        num-queries-per-thread: 1024
        interface: 127.0.0.1
        #interface: 127.0.0.1@5353      # listen on alternative port
        interface: 172.16.0.1
    interface: 2001:db8:cafe:cafe:100::1
        interface: ::1
        outgoing-range: 64
        chroot: ""
        #do-ip6: yes

        # override the default "any" address to send queries; if multiple
        # addresses are available, they are used randomly to counter spoofing
        #outgoing-interface: 192.0.2.1
        #outgoing-interface: 2001:db8::53

        access-control: 0.0.0.0/0 refuse
        access-control: 127.0.0.0/8 allow
        access-control: ::0/0 refuse
        access-control: ::1 allow
        access-control: 172.16.0.0/24 allow
        access-control: 2001:db8:cafe:cafe:100::/72 allow

        hide-identity: yes
        hide-version: yes

        # Perform DNSSEC validation.
        #
        auto-trust-anchor-file: "/var/unbound/db/root.key"
        val-log-level: 2

        # Synthesize NXDOMAINs from DNSSEC NSEC chains.
        # https://tools.ietf.org/html/rfc8198
        #
        aggressive-nsec: yes
        prefetch: yes
        username: "nobody"
        directory: "/var/unbound/etc"
        logfile: "/var/unbound/unbound.log"
        use-syslog: no
        pidfile: "/var/unbound/unbound.pid"
        include: /var/unbound/etc/unbound-adhosts.conf

remote-control:
        control-enable: yes
        control-interface: /var/run/unbound.sock
```

启动 unbound 之前，必须先设置好权限：

```bash,label=bash
chown -R nobody:nobody /var/unbound
```

现在可以启用并启动 unbound。由于要加载（很长的）阻止列表，可能需要几秒钟：

```bash,label=bash
rcctl enable unbound
rcctl start unbound
```

如果一切正确，unbound 就能在 `172.16.0.1` 和 `2001:db8:cafe:cafe:100::1` 上响应各自局域网发来的请求。

现在可以配置 Wireguard 客户端了。每种实现（Android、iOS、MikroTik、Linux 等）的步骤各不相同，但基本上只要在服务器和客户端上分别写对配置即可。例如，在 OpenBSD 服务器上执行“ifconfig wg0”可以查看服务器公钥，它应填入客户端将要创建的 peer 配置；而客户端公钥则在服务器上这样使用：

重新打开文件 `/etc/hostname.wg0`，添加：

```fallback,label=fallback
172.16.0.1/24 wgport 51820 wgkey YUkS6cNTyPbXmtVf/23ppVW3gX2hZIBzlHtXNFRp80w=
inet6 2001:db8:cafe:cafe:100::1 72
wgpeer *client's public key* wgaip 172.16.0.2/32 wgaip 2001:db8:cafe:cafe:100::2/128
```

重新加载配置：

```sh,label=sh
sh /etc/netstart wg0
```

在客户端上新建一个配置：在本地 IP 地址中填入“172.16.0.2/32, 2001:db8:cafe:cafe:100::2/128”（即 `/etc/hostname.wg0` 的 peer 配置中填过的地址）。把 DNS 服务器地址设为“172.16.0.1”和/或其对应的 IPv6 地址（本例中为 2001:db8:cafe:cafe:100::1，你的会不一样）。在 peer 一端填入服务器的信息：公钥、IP 地址和端口（示例中端口为 51820），以及允许的地址（设为“0.0.0.0/0, ::0/0”意味着“所有连接都经 Wireguard 发送”，即无论 IPv4 还是 IPv6，所有流量都走 VPN）。

也可以把 VPN 只当作广告拦截器，仅让 DNS 流量走它。要做到这一点，只需配置客户端，使唯一允许的地址是刚配置好的 Unbound 地址（本例中为 172.16.0.1 或 2001:db8:cafe:cafe:100::1）：DNS 解析会走 VPN，但上网仍走原来的网络提供商。

如果你希望 Spamhaus 和广告拦截列表自动更新，创建 /etc/daily.local 文件并添加以下行：

```bash,label=bash
#!/bin/ksh

/usr/local/sbin/unbound-adhosts.sh
/usr/local/sbin/spamhaus.sh
```

所有这些只需安装一个基本的 OpenBSD 就能实现，无需任何额外软件包。无论从更新管理还是安全角度看，这都有好处。
