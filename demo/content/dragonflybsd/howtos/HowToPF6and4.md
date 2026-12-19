+++
title = "如何同时使用 pf 处理 IPv6 与 IPv4"
template = "page.html"
weight = 75
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToPF6and4.md"
nav_key = "dragonflybsd/howtos/HowToPF6and4"
edit_path = "howtos/HowToPF6and4.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "使用 DragonFlyBSD 构建过滤网桥", path = "@/dragonflybsd/howtos/HowToFilteringBridge.md" }
next = { title = "DragonFlyBSD 上的 Firefox 与 Flashplayer", path = "@/dragonflybsd/howtos/HowToFirefoxandFlashplayer.md" }
font_preload = [5, 6, 8, 9, 10, 13, 16, 27, 28, 29, 30, 31, 257]
critical_text = "如何同时使用 pf 处理 IPv6 与 IPv4\n如何同时使用 pf 处理 IPv6 与 IPv4 { 如何同时使用 pf 处理 ipv6 与 ipv4} 我有一个提供少量服务的小型 LAN、一条 IPv6 隧道和一部 VoIP 电话。它的路由器是运行 DD WRT 的 Linksys，但路由器不再显示端口转发列表，最后甚至无法在命令行下更改转发端口。于是我决定用一台名为“zyxomma”（蜻蜓中的终极之作）的 DragonFly 机器配合 pf 来替换它。 我希望做到的是： 有几个端口转发到防火墙后某台机器的同一端口，我希望这些端口也能通过 IPv6 访问。 有些端口重定向到 LAN 上的不同端口，它们应能通过 IPv6 访问内部端口。 IPv6 上的其他所有端口，一律阻止。IPv4 上也一律阻止，以防 zyxomma 上运行的某些恶意软件打开端口，但我没能让这条规则生效。 无论 DHCP 给我什么 IP 地址，隧道都应建立。 电话应获得其分配带宽的更高优先级，以免通话掉线。次高优先级是 DNS。 我有一台机器监视 SSH 连接，并阻止来自密码猜测次数过多的 IP 地址的所有访问。来自这些 IP 地址的访问，对我全部机器也应阻止。这一项尚未设置，但表已经在那里。 rc.conf { rc conf} gif interfaces=\"gif0\" ifconfig em0=\"DHCP\" ifconfig em1=\"inet 192.\n如何同时使用 pf 处理 IPv6 与 IPv4 {#如何同时使用-pf-处理-ipv6-与-ipv4}\nrc.conf {#rc-conf}\npf.conf {#pf-conf}\ndhclient.conf {#dhclient-conf}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何同时使用 pf 处理 IPv6 与 IPv4 {#如何同时使用-pf-处理-ipv6-与-ipv4}

我有一个提供少量服务的小型 LAN、一条 IPv6 隧道和一部 VoIP 电话。它的路由器是运行 DD-WRT 的 Linksys，但路由器不再显示端口转发列表，最后甚至无法在命令行下更改转发端口。于是我决定用一台名为“zyxomma”（蜻蜓中的终极之作）的 DragonFly 机器配合 pf 来替换它。

我希望做到的是：

- 有几个端口转发到防火墙后某台机器的同一端口，我希望这些端口也能通过 IPv6 访问。
- 有些端口重定向到 LAN 上的不同端口，它们应能通过 IPv6 访问内部端口。
- IPv6 上的其他所有端口，一律阻止。IPv4 上也一律阻止，以防 zyxomma 上运行的某些恶意软件打开端口，但我没能让这条规则生效。
- 无论 DHCP 给我什么 IP 地址，隧道都应建立。
- 电话应获得其分配带宽的更高优先级，以免通话掉线。次高优先级是 DNS。
- 我有一台机器监视 SSH 连接，并阻止来自密码猜测次数过多的 IP 地址的所有访问。来自这些 IP 地址的访问，对我全部机器也应阻止。这一项尚未设置，但表已经在那里。

## rc.conf {#rc-conf}

    gif_interfaces="gif0"
    ifconfig_em0="DHCP"
    ifconfig_em1="inet 192.168.7.2 netmask 255.255.255.0"
    ifconfig_em1_alias0="inet6 2001:470:deaf:beef::2 prefixlen 64"
    #gifconfig_gif0="69.132.98.107 216.66.22.2"
    gifconfig_gif0="75.176.126.216 216.66.22.2"
    ifconfig_gif0="inet6 2001:470:dead:beef::2 2001:470:dead:beef::1 prefixlen 128"
    #defaultrouter="192.168.7.1"
    ipv6_enable=YES
    ipv6_network_interfaces="gif0 em1"
    ipv6_gateway_enable=YES
    ipv6_defaultrouter="2001:470:dead:beef::1"
    rtadvd_enable=YES
    rtadvd_interfaces="em1"
    pf=YES  # rcrun enable pf
    isc_dhcpd=YES   # rcrun enable isc_dhcpd

隧道应由 rc.d 脚本设置，因为在 dhcpcd 获得 IP 地址之前，地址还是未知数。脚本我已经写好，启动后手动运行有效，但还没试过在启动时运行。它不删除隧道设备，因为这样做会导致机器崩溃（http://bugs.dragonflybsd.org/issues/2425）。

## pf.conf {#pf-conf}

    ext_if="em0"
    ext_if6="gif0"
    int_if="em1"
    int_if6="em1"
    fwd_darner="{ 14159, 9030 }"
    fwd_chausie="{ ftp, http, smtp, ssh }"
    fwd_leopard="{ rsync, ntp, 8333 }"
    forwarded_ports="{ 110, 2222 }"
    allow_all6="{ http ssh }"
    darner="192.168.7.5"
    darner6="2001:470:deaf:beef:d5aa:96ff:fede:aaeb"
    chausie="192.168.7.4"
    chausie6="2001:470:deaf:beef:bead:edff:feca:5c05"
    leopard="192.168.7.10"
    leopard6="2001:470:deaf:beef:2a3:a0ff:fefd:5c5f"
    sipura="192.168.7.99"

    table <bruteforce> persist

    scrub in

    #电话通话每个方向占用 10 kB/s
    #出站带宽为 123 kB/s
    altq on $int_if cbq bandwidth 984Kb queue { voip,dnsq,rest }
    queue voip bandwidth 84Kb priority 3
    queue dnsq bandwidth 32Kb priority 2
    queue rest bandwidth 868Kb cbq(default,borrow)

    nat on $ext_if inet from !($ext_if) -> ($ext_if:0)

    rdr inet proto {tcp udp} from !($ext_if) to ($ext_if) port $fwd_darner -> $darner
    rdr inet proto {tcp udp} from !($ext_if) to ($ext_if) port $fwd_chausie -> $chausie
    rdr inet proto {tcp udp} from !($ext_if) to ($ext_if) port $fwd_leopard -> $leopard
    rdr on $ext_if inet proto {tcp udp} from !($ext_if) to ($ext_if) port 110 -> $darner port 6561
    rdr on $ext_if inet proto {tcp udp} from !($ext_if) to ($ext_if) port 2222 -> $darner port ssh
    nat on $int_if inet proto {tcp udp} from $int_if:network to $darner port $fwd_darner -> $int_if
    nat on $int_if inet proto {tcp udp} from $int_if:network to $chausie port $fwd_chausie -> $int_if
    nat on $int_if inet proto {tcp udp} from $int_if:network to $leopard port $fwd_leopard -> $int_if
    block quick from <bruteforce>

    block in on $ext_if6
    pass out on $ext_if6 keep state
    #block in on $ext_if
    #pass out on $ext_if keep state

    pass quick on { lo $int_if  $int_if6 } keep state
    antispoof for { lo $int_if $int_if6 $ext_if $ext_if6 }

    pass in on $ext_if6 inet6 proto {tcp udp} to $darner6 port $fwd_darner keep state
    pass in on $ext_if6 inet6 proto {tcp udp} to $chausie6 port $fwd_chausie keep state
    pass in on $ext_if6 inet6 proto {tcp udp} to $leopard6 port $fwd_leopard keep state
    pass in on $ext_if6 inet6 proto {tcp udp} to any port $allow_all6 keep state
    pass in on $ext_if inet proto {tcp udp} to any port $fwd_darner keep state
    pass in on $ext_if inet proto {tcp udp} to any port $fwd_chausie keep state
    pass in on $ext_if inet proto {tcp udp} to any port $fwd_leopard keep state
    pass in on $ext_if inet proto {tcp udp} to any port $forwarded_ports keep state
    pass in on $int_if from $sipura to any queue voip keep state
    pass in on $int_if proto {tcp udp} from any to any port 53 queue dnsq keep state

## dhclient.conf {#dhclient-conf}

    # 所有受支持网络通用的选项定义……
    option domain-name "ixazon.lan";
    option domain-name-servers leopard.ixazon.lan, chausie.ixazon.lan;

    default-lease-time 600;
    max-lease-time 7200;

    subnet 192.168.7.0 netmask 255.255.255.0 {
      range 192.168.7.100 192.168.7.255;
      option routers 192.168.7.2;
    }

    host sipura {
      hardware ethernet fa:de:db:ed:fa:ce;
      fixed-address 192.168.7.99;
    }
