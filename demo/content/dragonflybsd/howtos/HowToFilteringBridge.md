+++
title = "使用 DragonFlyBSD 构建过滤网桥"
template = "page.html"
weight = 74
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToFilteringBridge.md"
nav_key = "dragonflybsd/howtos/HowToFilteringBridge"
edit_path = "howtos/HowToFilteringBridge.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "如何使用 DragonFlyBSD 与 natacontrol 设置简易软件 RAID", path = "@/dragonflybsd/howtos/howtosoftwareraid.md" }
next = { title = "如何同时使用 pf 处理 IPv6 与 IPv4", path = "@/dragonflybsd/howtos/HowToPF6and4.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "使用 DragonFlyBSD 构建过滤网桥\n使用 DragonFlyBSD 构建过滤网桥 { 使用 dragonflybsd 构建过滤网桥} 过滤网桥在网络中透明地过滤数据包。这有优点也有缺点。缺点包括：让网桥启动（手册在这一点上已过时）、主动 FTP、方向问题。 我花了几天时间才让网桥启动并运行。想把自己的经验分享出来，帮助别人避免我遇到的麻烦。 材料与方法 { 材料与方法} 我使用一台双 PII/400 系统，配两块 Planet ENW 9607 /sk(4)/ 网卡，机器运行 DragonFlyBSD 1.6.1。 设置网桥 { 设置网桥} 要在 DragonFly 上启用网桥与 PF 支持，有两种选择：加载所需内核模块，或直接编译进内核。我选择后者，因为要使用流量整形，ALTQ 支持无论如何都必须编译进内核（而且我还得为 SMP 重新编译 :P）。以下是我的内核配置（仅列出与 GENERIC 不同的部分）： machine i386 cpu I686 CPU ident SMP 网桥支持 pseudo device bridge ALTQ options ALTQ 交替排队 options ALTQ CBQ 基于类的排队 options ALTQ RED 随机早期检测 options ALTQ RIO 用于 diffserv 的三重 RED（需要 RED） options ALTQ HFSC 分层公平服务曲线 op\n使用 DragonFlyBSD 构建过滤网桥 {#使用-dragonflybsd-构建过滤网桥}\n材料与方法 {#材料与方法}\n设置网桥 {#设置网桥}\n配置防火墙 {#配置防火墙}\n参考与致谢 {#参考与致谢}\n感谢： {#感谢}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 使用 DragonFlyBSD 构建过滤网桥 {#使用-dragonflybsd-构建过滤网桥}

过滤网桥在网络中透明地过滤数据包。这有优点也有缺点。缺点包括：让网桥启动（手册在这一点上已过时）、主动 FTP、方向问题。

我花了几天时间才让网桥启动并运行。想把自己的经验分享出来，帮助别人避免我遇到的麻烦。

## 材料与方法 {#材料与方法}

我使用一台双 PII/400 系统，配两块 Planet-ENW-9607 /sk(4)/ 网卡，机器运行 DragonFlyBSD 1.6.1。

## 设置网桥 {#设置网桥}

要在 DragonFly 上启用网桥与 PF 支持，有两种选择：加载所需内核模块，或直接编译进内核。我选择后者，因为要使用流量整形，ALTQ 支持无论如何都必须编译进内核（而且我还得为 SMP 重新编译 :P）。以下是我的内核配置（仅列出与 GENERIC 不同的部分）：

    machine         i386
    cpu             I686_CPU
    ident           SMP
    # 网桥支持
    pseudo-device  bridge
    # ALTQ
    options         ALTQ            # 交替排队
    options         ALTQ_CBQ        # 基于类的排队
    options         ALTQ_RED        # 随机早期检测
    options         ALTQ_RIO        # 用于 diffserv 的三重 RED（需要 RED）
    options         ALTQ_HFSC       # 分层公平服务曲线
    options         ALTQ_PRIQ       # 优先级队列
    options         ALTQ_NOPCC      # 不使用处理器周期计数器
    options         ALTQ_DEBUG      # 用于调试
    # PF
    device          pf
    device          pfsync
    device          pflog
    # 对称多处理支持
    options        SMP                     # 对称多处理器内核
    options        APIC_IO                 # 对称（APIC）I/O

编译、安装并重启后，我获得了网桥支持。如果不需要/不想编译内核，可以简单打开（或创建）**/boot/loader.conf** 并添加这些行：

    if_bridge_load="YES"
    pf_load="YES"
    pflog_load="YES"

如果不想重启，可以实时加载这些模块：

    # kldload pf.ko
    # kldload pflog.ko
    # kldload if_bridge.ko

好吧，现在有了网桥支持，我们必须创建一个代表网桥的接口，并告诉它哪些网卡属于它。

编辑 /etc/rc.conf 并加入：

    # 把 x.x.x.x 替换为所需 IP。
    ifconfig_sk0="inet x.x.x.x netmask 255.255.255.0"
    ifconfig_sk1="up"
    cloned_interfaces="bridge0"
    ifconfig_bridge0="addm sk0 addm sk1 up"
    pf_enable="YES"
    pflog_enable="YES"

网桥中不需要 IP，但通常最好给一个接口分配 IP；而且如果我们想做过滤，这是必要的（至少对我来说是这样。:P）这也有好处，因为你可以 SSH 进入机器，或把它同时用作 DHCP 服务器、缓存 DNS 服务器等（我在上面运行 dhcpd，但这里不展开，外面有很多很棒的 howto）。就这样，我们有了一个运行 PF 的网桥。现在来配置过滤！

## 配置防火墙 {#配置防火墙}

我不会涵盖 PF 的所有选项，自己研究吧；[PF FAQ](http://openbsd.org/faq/pf/)很棒，尽管缺少一些细节，我会部分涉及。我坚持要求你先了解列表、宏与过滤规则如何工作，再继续阅读。注意 DragonFly 的 PF 版本与 OpenBSD 3.6 相同！首先，需要理解从流量角度看网桥是对称的，因此最好只在一个接口上过滤。在我的实践中，有 IP 的接口通常位于 LAN 侧，无 IP 的位于 WAN 侧：

    int_if=sk0
    ext_if=sk1

在其他接口上我们直接放行一切：

    pass quick on { $int_if, lo0, bridge0} all

好，我们做常规过滤，一切正常，然后遇到老掉牙的主动 FTP 问题。由于基本系统中没有新式 ftp-proxy，ftpsesame 在 DragonFly 上也不能用，只能使用 inetd 自带的 ftp-proxy。我们在 **/etc/inetd.conf** 中启用它（取消默认配置最后一行的注释）：

    ftp-proxy       stream  tcp     nowait  root    /usr/libexec/ftp-proxy  ftp-proxy

然后（重新）启动 inetd：

    # rcrestart inetd

默认它会监听所有接口，因此你可能想在 PF 中限制对端口 8021 的访问。现在设置 PF，把 LAN 的 FTP 流量转发到 ftp-proxy。在路由器上，这可以通过简单的流量重定向完成——我们把来自外部接口的流量重定向到内部接口（即使 ftp-proxy 也需要一个 IP 来监听 :-P）：

    # ftp-proxy S01E01
    # 还记得吗？($int_if) 总是给出该接口的 IP，也可以像 (rl0) 这样用。

rdr on \$ext_if inet proto tcp from to any port ftp -> (\$int_if) port 8021 但鉴于网桥在二层运行，我们只是重写了这个包，没有更多；它会离开网桥并消失（**rdr \* 指令在网桥上永远不工作！**）。不过，我们实际上可以把它路由到另一个接口，而且由于包刚被改为命中该接口的 IP，我们已经成功完成了转发；不过在网桥上需要这两步。我们为此使用 route-to 关键字（如果你在 PF FAQ 中找不到相关内容，那你是对的，不过 [pf.conf(5) 手册页](http://www.openbsd.org/cgi-bin/man.cgi?query#pf.conf&apropos0&sektion=0&manpath=OpenBSD+Current&arch=i386&format=html)中有几句话）：

    # ftp-proxy S01E02
    pass in log quick on $ext_if route-to ( lo0 127.0.0.1 ) proto tcp from <intnet> to ($int_if) port 8021

我们实际上把它路由到回环接口，我不确定为什么必须这样做。（FIXME）好吧，现在只需允许从 FTP 服务器端口 20 到我们机器 IP 的 FTPDATA 连接。这很容易实现，因为 ftp-proxy 有一个专用用户 proxy，而 pf 中有 uid/gid 过滤（另一个文档不足的功能）：

    # ftp-proxy S01E03 又称季终集
    pass in log quick on $ext_if inet proto tcp from port 20 to ($int_if) user proxy keep state

这样网桥后就有了可用的主动 FTP。

## 参考与致谢 {#参考与致谢}

[man pf.conf](http://www.openbsd.org/cgi-bin/man.cgi?query#pf.conf&apropos0&sektion=0&manpath=OpenBSD+Current&arch=i386&format=html) [PF FAQ](http://openbsd.org/faq/pf/) [我在 Google 上找到的一封邮件列表条目 ![:)](../../assets/smileys/smile.png)](http://lists.puremagic.com/pipermail/greylist-users/2005-October/001004.html)

### 感谢： {#感谢}

- Matthew Dillon

- Sepherosa Ziehau（修复网桥与 sk(4) 驱动代码）

- Chris Csanady（[告诉我如何设置网桥](https://leaf.dragonflybsd.org/mailarchive/users/2006-05/msg00148.html)）

- Justin C. Sherrill 及其 [Dragonfly Digest](http://www.shiningsilence.com/dbsdlog/)（许多想法来自那里）

- 当然还有其余 Dragonfly 列表成员对我的包容 ![:-)](../../assets/smileys/smile.png)
