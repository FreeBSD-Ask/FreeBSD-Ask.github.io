+++
title = "桥接过滤器"
template = "page.html"
weight = 12
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/filtering-bridges.md"
nav_key = "project-articles/filtering-bridges"
edit_path = "filtering-bridges.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "BSD 简介", path = "@/project-articles/jie-shi-bsd.md" }
next = { title = "字体与 FreeBSD", path = "@/project-articles/zi-ti-yu-freebsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 37, 257]
critical_text = "桥接过滤器\n桥接过滤器 { 桥接过滤器} 原文：Filtering Bridges 摘要 { 摘要} 本文说明如何在充当桥接器、而非路由器的 FreeBSD 主机上配置防火墙与包过滤。全文涵盖桥接式防火墙的适用场景、内核与模块两种安装方式，以及桥接环境下编写 ipfw 规则的要点与限制。 1. 为什么使用过滤桥接器？ { 1 为什么使用过滤桥接器} 宽带互联网接入（xDSL）的费用不断下降，可分配的 IPv4 地址却越来越少，越来越多的公司因此 24 小时接入互联网，手上只有很少几个（有时连 2 的幂都不是）IP 地址。这类情形下，通常希望有一道防火墙来过滤进出互联网的流量，但基于路由器的包过滤方案可能行不通：或者卡在子网划分上，或者路由器归接入服务商（ISP）所有，或者路由器根本不支持这类功能。遇到这些情况，强烈建议采用过滤桥接器。 基于桥接器的防火墙配置好后，可以直接插在 xDSL 路由器与以太网集线器/交换机之间，完全不必为 IP 编址费心。 2. 如何安装 { 2 如何安装} 为 FreeBSD 系统添加桥接功能并不困难。自 4.5 版本起，这些功能可以作为模块加载，无需重建内核，整个流程因此大为简化。下面两小节分别介绍这两种安装方式。 重要 不要 同时执行两套步骤：两种做法彼此 互斥 。请根据自身需求与能力择一而行。 动手之前，请确认你至少有两条以太网卡，收发两个方向都支持混杂模式—\n桥接过滤器 {#桥接过滤器}\n摘要 {#摘要}\n1. 为什么使用过滤桥接器？ {#_1-为什么使用过滤桥接器}\n2. 如何安装 {#_2-如何安装}\n2.1. 内核配置 {#_2-1-内核配置}\n2.2. 模块加载 {#_2-2-模块加载}\n3. 最终准备 {#_3-最终准备}\n4. 启用桥接器 {#_4-启用桥接器}\nsysctl net.link.ether.bridge.config=fxp0:0,xl0:0\nsysctl net.link.ether.bridge.ipfw=1\nsysctl net.link.ether.bridge.enable=1\n5. 配置防火墙 {#_5-配置防火墙}\n之前保持过状态的连接，直接快速放行\n丢弃 RFC 1918 私有网络\n允许桥接机器自由发送\n（若机器没有 IP 地址，不要包含这些行）\n允许内部主机自由发送\nTCP 部分\n允许 SSH\n仅允许发往邮件服务器的 SMTP\n仅允许由次级域名服务器 [dns2.nic.it] 发起区域传送\n放行 ident 探测。这比等它们超时更好\n放行“隔离”端口范围\nUDP 部分\n仅允许发往域名服务器的 DNS\n放行“隔离”端口范围\nICMP 部分\n放行 ‘ping’\n放行 ‘traceroute’ 产生的错误消息\n其余一律视为可疑\n6. 贡献者 {#_6-贡献者}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 桥接过滤器 {#桥接过滤器}

- 原文：[Filtering Bridges](https://docs.freebsd.org/en/articles/filtering-bridges/)

## 摘要 {#摘要}

本文说明如何在充当桥接器、而非路由器的 FreeBSD 主机上配置防火墙与包过滤。全文涵盖桥接式防火墙的适用场景、内核与模块两种安装方式，以及桥接环境下编写 ipfw 规则的要点与限制。

---

## 1. 为什么使用过滤桥接器？ {#_1-为什么使用过滤桥接器}

宽带互联网接入（xDSL）的费用不断下降，可分配的 IPv4 地址却越来越少，越来越多的公司因此 24 小时接入互联网，手上只有很少几个（有时连 2 的幂都不是）IP 地址。这类情形下，通常希望有一道防火墙来过滤进出互联网的流量，但基于路由器的包过滤方案可能行不通：或者卡在子网划分上，或者路由器归接入服务商（ISP）所有，或者路由器根本不支持这类功能。遇到这些情况，强烈建议采用过滤桥接器。

基于桥接器的防火墙配置好后，可以直接插在 xDSL 路由器与以太网集线器/交换机之间，完全不必为 IP 编址费心。

## 2. 如何安装 {#_2-如何安装}

为 FreeBSD 系统添加桥接功能并不困难。自 4.5 版本起，这些功能可以作为模块加载，无需重建内核，整个流程因此大为简化。下面两小节分别介绍这两种安装方式。

> **重要**
>
>*不要*同时执行两套步骤：两种做法彼此*互斥*。请根据自身需求与能力择一而行。

动手之前，请确认你至少有两条以太网卡，收发两个方向都支持混杂模式——它们必须能发出携带任意地址、而不只是自身地址的以太网包。此外，为获得良好的吞吐量，网卡应当是 PCI 总线主控卡。最佳选择仍是 Intel EtherExpress™ Pro，其次是 3Com® 3c9xx 系列。为简化防火墙配置，使用两块不同厂商（因而驱动不同）的网卡会有所帮助，这样哪个接口连着路由器、哪个连着内网，一眼就能分清。

### 2.1. 内核配置 {#_2-1-内核配置}

看来你决定采用较旧但久经验证的安装方式。先往内核配置文件中加入下面几行：

```ini,label=ini
options BRIDGE
options IPFIREWALL
options IPFIREWALL_VERBOSE
```

第一行编译桥接支持，第二行编译防火墙，第三行编译防火墙的日志功能。

接着需要构建并安装新内核。详细步骤见 FreeBSD Handbook 的[构建并安装定制内核](https://docs.freebsd.org/en/books/handbook/#kernelconfig-building)一节。

### 2.2. 模块加载 {#_2-2-模块加载}

若你选择较新、较简单的安装方式，现在只需在 **/boot/loader.conf** 中加入下面一行：

```sh,label=sh
bridge_load="YES"
```

这样，系统启动时 **bridge.ko** 模块会随内核一同加载。**ipfw.ko** 模块无需添加类似的行，执行下一节的步骤后，它会自动加载。

## 3. 最终准备 {#_3-最终准备}

在重启以加载新内核或所需模块之前（用哪一种取决于你先前选定的安装方式），还得对 **/etc/rc.conf** 配置文件作几处改动。防火墙的默认规则是拒绝所有 IP 包。起初我们先把防火墙设为 `open` 模式，以便在不受包过滤干扰的情况下验证它能否正常工作（如果你打算远程完成这一过程，这样的配置能让你不至于与网络失联）。在 **/etc/rc.conf** 中写入下面几行：

```sh,label=sh
firewall_enable="YES"
firewall_type="open"
firewall_quiet="YES"
firewall_logging="YES"
```

第一行启用防火墙（若内核中未编译该模块，还会加载 **ipfw.ko**），第二行把它设为 `open` 模式（该模式的含义见 **/etc/rc.firewall**），第三行不显示规则加载过程，第四行启用日志支持。

至于网络接口的配置，最常见的做法是只给一块网卡配 IP，但即便两块接口都配了 IP，或者都不配，桥接器照样能工作。都不配 IP 时，桥接机器更加隐蔽，因为从网络上无法访问它：要配置它，只能从控制台登录，或者经由与桥接器分离的第三个网络接口登录。有时系统启动过程中某些程序需要访问网络，比如做域名解析：此时必须给外部接口（连着 Internet、上面有 DNS 服务器的那块）配上 IP，因为桥接器要到启动流程末尾才会启用。也就是说，本例中的 **fxp0** 接口必须出现在 **/etc/rc.conf** 文件的 ifconfig 部分，而 **xl0** 不必出现。给两块网卡都配 IP 没有太大意义，除非启动过程中有应用程序需要访问两个以太网段上的服务。

还有一点值得了解。在以太网上承载 IP 时，实际上同时用到两个以太网协议：一个是 IP，另一个是 ARP。ARP 负责把主机的 IP 地址转换成它的以太网地址（MAC 层）。要让被桥接器隔开的两台主机通信，桥接器必须转发 ARP 包。该协议并不属于 IP 层，因为只有“以太网承载 IP”的情形下才有它。FreeBSD 防火墙只在 IP 层上过滤，因此所有非 IP 包（包括 ARP）都会被直接转发而不经过滤，哪怕防火墙配置成什么都不允许。

现在可以重启系统，然后照常使用：启动时会多出一些关于桥接器与防火墙的消息，但桥接器尚未启用，防火墙处于 `open` 模式，也不会阻碍任何操作。

若有问题，应当先在这一步解决掉，再往下走。

## 4. 启用桥接器 {#_4-启用桥接器}

此时执行以下命令即可启用桥接器（记得把两个网络接口名 **fxp0** 和 **xl0** 换成你自己的）：

```sh,label=sh
# sysctl net.link.ether.bridge.config=fxp0:0,xl0:0
# sysctl net.link.ether.bridge.ipfw=1
# sysctl net.link.ether.bridge.enable=1
```

第一行指定桥接器要启用哪些接口，第二行在桥接器上启用防火墙，第三行启用桥接器本身。

这时你应当能把这台机器插入两组主机之间，而不会妨碍它们之间的任何通信。若一切正常，下一步就是把这几行中 `net.link.ether.bridge.blah=blah` 的部分写进 **/etc/sysctl.conf**，让它们在启动时自动执行。

## 5. 配置防火墙 {#_5-配置防火墙}

现在该动手写你自己的规则文件，为内网提供保护了。这件事有些麻烦，因为并非所有防火墙功能都能作用于被桥接的包。此外，正在转发的包与由本机接收的包，处理方式并不相同。一般而言，进入的包只经过防火墙一次，而不是通常的两次；实际上它们只在收包时被过滤，所以用到 `out` 或 `xmit` 的规则永远不会匹配。我个人使用 `in via`，这是较旧的语法，但读起来更合乎直觉。另一个限制是，对经桥接器过滤的包，只能用 `pass` 或 `drop` 命令。`divert`、`forward`、`reject` 这类精细功能不可用。这些选项仍然可以使用，但只对出入桥接机器本身（前提是它有 IP 地址）的流量有效。

FreeBSD 4.0 引入了状态化过滤的概念，这对 UDP 流量是极大的改进：UDP 通常是一个请求发出后，很快返回一个响应，IP 地址与端口号相同（当然源和目的对调）。对于不维护状态的防火墙，几乎无法把这类流量当作一个会话处理。而能“记住”已发出的 UDP 包、并在随后几分钟内放行其响应的防火墙，处理 UDP 服务就轻而易举。下面的例子演示了做法。TCP 包也可以照此办理。这样能避开某些拒绝服务攻击和其他恶意手法，但通常也会让你的状态表迅速膨胀。

来看一个示例配置。首先要留意，**/etc/rc.firewall** 开头已经有针对环回接口 **lo0** 的标准规则，不必再操心。自定义规则应放在单独的文件里（比如 **/etc/rc.firewall.local**），并在系统启动时加载，做法是改掉 **/etc/rc.conf** 中把防火墙定义为 `open` 的那一行：

```sh,label=sh
firewall_type="/etc/rc.firewall.local"
```

> **重要**
>
>必须写*完整*路径，否则该文件不会加载，你有可能与网络失联。

回到示例：假设 **fxp0** 接口朝外（Internet），**xl0** 朝内（LAN）。桥接机器持有 IP 地址 **1.2.3.4**（ISP 大概不会给你这样一个地址，但在本示例中够用了）。

```sh,label=sh
# 之前保持过状态的连接，直接快速放行
add check-state

# 丢弃 RFC 1918 私有网络
add drop all from 10.0.0.0/8 to any in via fxp0
add drop all from 172.16.0.0/12 to any in via fxp0
add drop all from 192.168.0.0/16 to any in via fxp0

# 允许桥接机器自由发送
# （若机器没有 IP 地址，不要包含这些行）
add pass tcp from 1.2.3.4 to any setup keep-state
add pass udp from 1.2.3.4 to any keep-state
add pass ip from 1.2.3.4 to any

# 允许内部主机自由发送
add pass tcp from any to any in via xl0 setup keep-state
add pass udp from any to any in via xl0 keep-state
add pass ip from any to any in via xl0

# TCP 部分
# 允许 SSH
add pass tcp from any to any 22 in via fxp0 setup keep-state
# 仅允许发往邮件服务器的 SMTP
add pass tcp from any to relay 25 in via fxp0 setup keep-state
# 仅允许由次级域名服务器 [dns2.nic.it] 发起区域传送
add pass tcp from 193.205.245.8 to ns 53 in via fxp0 setup keep-state
# 放行 ident 探测。这比等它们超时更好
add pass tcp from any to any 113 in via fxp0 setup keep-state
# 放行“隔离”端口范围
add pass tcp from any to any 49152-65535 in via fxp0 setup keep-state

# UDP 部分
# 仅允许发往域名服务器的 DNS
add pass udp from any to ns 53 in via fxp0 keep-state
# 放行“隔离”端口范围
add pass udp from any to any 49152-65535 in via fxp0 keep-state

# ICMP 部分
# 放行 ‘ping’
add pass icmp from any to any icmptypes 8 keep-state
# 放行 ‘traceroute’ 产生的错误消息
add pass icmp from any to any icmptypes 3
add pass icmp from any to any icmptypes 11

# 其余一律视为可疑
add drop log all from any to any
```

先前配置过防火墙的人可能发现少了些东西。特别是没有反欺骗规则，事实上我们*没有*加入：

```sh,label=sh
add deny all from 1.2.3.4/8 to any in via fxp0
```

也就是说，丢弃从外部进来、却声称来自本网络的包。人们通常会这样做，以确保没人伪造来源为内部的恶意包去绕过包过滤器。问题在于，外部接口上*至少*有一台主机是你不想忽略的：路由器。不过 ISP 一般会在自己的路由器上做反欺骗，所以我们不必过于在意。

最后一条规则看上去与默认规则完全重复，即凡未明确允许的一律不许通过。但两者有差别：所有可疑流量都会被记录。

另有两条规则，把 SMTP 与 DNS 流量分别放行到邮件服务器和域名服务器（前提是你有这些服务器）。显然整套规则应当按个人偏好调整，这里只是一个具体示例（规则格式在 [ipfw(8)](https://man.freebsd.org/cgi/man.cgi?query=ipfw&sektion=8&format=html) 手册页中有准确描述）。注意，要让“relay”和“ns”生效，域名查询必须在桥接器启用*之前*就能正常工作。这正是要确保你在正确的网卡上设置 IP 的例子。另一种做法是不写主机名而直接写 IP 地址（机器没有 IP 地址时必须这样做）。

习惯配置防火墙的人大概也习惯为 ident 包（TCP 端口 113）准备 `reset` 或 `forward` 规则。可惜这两个选项在桥接器上都不适用，最好的办法就是把它们直接放行到目的地。只要目的机器上没有运行 ident 守护进程，这样做基本无害。另一种选择是丢弃发往 113 端口的连接，但那会给 IRC 之类的服务带来麻烦（ident 探测只能等到超时）。

你可能还注意到另一处略显奇怪的地方：一条规则让桥接机器可以说话，另一条给内部主机。请记住，这是因为两类流量经过内核进入包过滤器时走的路径不同。内网经过桥接器，本机则用常规 IP 栈通信，所以要两条规则分别处理。`in via fxp0` 规则对两条路径都有效。一般而言，若你在整个过滤器中都用 `in via` 规则，就需要为本地生成的包开个例外，因为它们并未从任何接口进入。

## 6. 贡献者 {#_6-贡献者}

本文的许多内容取自 Nick Sayer 编辑的一篇关于桥接的旧文，并作了更新与改写。另有两处灵感来自 Steve Peterson 关于桥接的入门介绍。

特别感谢 Luigi Rizzo：他在 FreeBSD 中实现了桥接代码，并花时间回答我所有相关问题。

还要感谢 Tom Rhodes，他审阅了我把本文从意大利语（原文语言）译为英语的工作。
