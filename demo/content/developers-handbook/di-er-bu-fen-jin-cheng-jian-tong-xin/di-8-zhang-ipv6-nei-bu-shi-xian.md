+++
title = "第 8 章 IPv6 内部实现"
template = "page.html"
weight = 12
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-er-bu-fen-jin-cheng-jian-tong-xin/di-8-zhang-ipv6-nei-bu-shi-xian.md"
nav_key = "developers-handbook/di-er-bu-fen-jin-cheng-jian-tong-xin/di-8-zhang-ipv6-nei-bu-shi-xian"
edit_path = "di-er-bu-fen-jin-cheng-jian-tong-xin/di-8-zhang-ipv6-nei-bu-shi-xian.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 7 章 套接字", path = "@/developers-handbook/di-er-bu-fen-jin-cheng-jian-tong-xin/di-7-zhang-socket.md" }
next = { title = "第 9 章 构建和安装 FreeBSD 内核", path = "@/developers-handbook/di-san-bu-fen-nei-he/di-9-zhang-gou-jian-he-an-zhuang-freebsd-nei-he.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 8 章 IPv6 内部实现\n第 8 章 IPv6 内部实现 { 第 8 章 ipv6 内部实现} 8.1. IPv6/IPsec 实现 { 8 1 ipv6 ipsec 实现} 本节应说明与 IPv6 和 IPsec 相关的实现内部细节。这些功能源自 KAME 项目。 8.1.1. IPv6 { 8 1 1 ipv6} 8.1.1.1. 标准遵循情况 { 8 1 1 1 标准遵循情况} 与 IPv6 相关的功能符合，或力求符合最新的 IPv6 规范集合。为方便日后参考，下面列出一些相关文档（ 注意 ：这不是一份完整的清单——维护起来太难了……）。 详情请参阅这些文档中的特定章节、RFC、手册页或源代码中的注释。 TAHI 项目已在 KAME STABLE 套件上进行了符合性测试。结果可在 TAHI IPv6 Conformance Test Report : KAME 查看。过去我们也用当时版本的快照参加过新罕布什尔大学的 IOL 测试（ RFC1639：FTP 在大地址记录上的操作（FOOBAR） 首选 RFC2428，而非 RFC1639。FTP 客户端会先尝试 RFC2428，失败后再尝试 RFC1639。 RFC1886：支持 IPv6 的 DNS 扩展 RFC1933：IPv6 主机与路由器的过渡机制 不支持 IPv4 兼容地址。 不支持自动隧道（该 RFC 第 4.3 节所述）。 gif(4) 接\n第 8 章 IPv6 内部实现 {#第-8-章-ipv6-内部实现}\n8.1. IPv6/IPsec 实现 {#_8-1-ipv6-ipsec-实现}\n8.1.1. IPv6 {#_8-1-1-ipv6}\n8.1.1.1. 标准遵循情况 {#_8-1-1-1-标准遵循情况}\n8.1.1.2. 邻居发现 {#_8-1-1-2-邻居发现}\n8.1.1.3. 作用域索引 {#_8-1-1-3-作用域索引}\n8.1.1.4. 即插即用 {#_8-1-1-4-即插即用}\n8.1.1.4.1. 链路本地地址与特殊地址的分配 {#_8-1-1-4-1-链路本地地址与特殊地址的分配}\n8.1.1.4.2. 主机上的无状态地址自动配置 {#_8-1-1-4-2-主机上的无状态地址自动配置}\n8.1.1.5. 通用隧道接口 {#_8-1-1-5-通用隧道接口}\n8.1.1.6. 源地址选择 {#_8-1-1-6-源地址选择}\n8.1.1.7. 巨大负载 {#_8-1-1-7-巨大负载}\n8.1.1.8. 头部处理中的循环防止 {#_8-1-1-8-头部处理中的循环防止}\n8.1.1.9. ICMPv6 {#_8-1-1-9-icmpv6}\n8.1.1.10. 应用程序 {#_8-1-1-10-应用程序}\n8.1.1.11. 内核内部 {#_8-1-1-11-内核内部}\n8.1.1.12. IPv4 映射地址与 IPv6 通配符套接字 {#_8-1-1-12-ipv4-映射地址与-ipv6-通配符套接字}\n8.1.1.12.1. 统一的 TCP 与 inpcb 代码 {#_8-1-1-12-1-统一的-tcp-与-inpcb-代码}\n8.1.1.13. sockaddr_storage {#_8-1-1-13-sockaddr-storage}\n8.1.2. 网络驱动 {#_8-1-2-网络驱动}\n8.1.3. 转换器 {#_8-1-3-转换器}\n8.1.4. IPsec {#_8-1-4-ipsec}\n8.1.4.1. 策略管理 {#_8-1-4-1-策略管理}\n8.1.4.2. 密钥管理 {#_8-1-4-2-密钥管理}\n8.1.4.3. AH 与 ESP 处理 {#_8-1-4-3-ah-与-esp-处理}\n8.1.4.4. 对 RFC 和互联网草案的遵循 {#_8-1-4-4-对-rfc-和互联网草案的遵循}\n8.1.4.5. IPsec 隧道中的 ECN 考虑 {#_8-1-4-5-ipsec-隧道中的-ecn-考虑}\n8.1.4.6. 互操作性 {#_8-1-4-6-互操作性}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 8 章 IPv6 内部实现 {#第-8-章-ipv6-内部实现}

## 8.1. IPv6/IPsec 实现 {#_8-1-ipv6-ipsec-实现}

本节应说明与 IPv6 和 IPsec 相关的实现内部细节。这些功能源自 [KAME 项目](https://www.kame.net/)。

### 8.1.1. IPv6 {#_8-1-1-ipv6}

#### 8.1.1.1. 标准遵循情况 {#_8-1-1-1-标准遵循情况}

与 IPv6 相关的功能符合，或力求符合最新的 IPv6 规范集合。为方便日后参考，下面列出一些相关文档（*注意*：这不是一份完整的清单——维护起来太难了……）。

详情请参阅这些文档中的特定章节、RFC、手册页或源代码中的注释。

TAHI 项目已在 KAME STABLE 套件上进行了符合性测试。结果可在 [TAHI IPv6 Conformance Test Report : KAME](https://web.archive.org/web/20000816204145/http://www.tahi.org/report/KAME/) 查看。过去我们也用当时版本的快照参加过新罕布什尔大学的 IOL 测试（[https://www.iol.unh.edu/](https://www.iol.unh.edu/)）。

* RFC1639：FTP 在大地址记录上的操作（FOOBAR）

  * 首选 RFC2428，而非 RFC1639。FTP 客户端会先尝试 RFC2428，失败后再尝试 RFC1639。

* RFC1886：支持 IPv6 的 DNS 扩展
* RFC1933：IPv6 主机与路由器的过渡机制

  * 不支持 IPv4 兼容地址。
  * 不支持自动隧道（该 RFC 第 4.3 节所述）。
  * [gif(4)](https://man.freebsd.org/cgi/man.cgi?query=gif&sektion=4&format=html) 接口以通用方式实现 IPv[46]-over-IPv[46] 隧道，涵盖了规范中所述的“配置隧道”。详情见本文档中的[通用隧道接口](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#gif)。

* RFC1981：IPv6 的路径 MTU 发现
* RFC2080：IPv6 的 RIPng

  * usr.sbin/route6d 支持此项。

* RFC2292：IPv6 的高级套接字 API

  * 受支持的库函数与内核 API 请见 **sys/netinet6/ADVAPI**。

* RFC2362：协议无关多播 - 稀疏模式（PIM-SM）

  * RFC2362 定义了 PIM-SM 的数据包格式。**draft-ietf-pim-ipv6-01.txt** 就是在此基础上撰写的。

* RFC2373：IPv6 地址体系结构

  * 支持节点所需地址，并符合作用域要求。

* RFC2374：IPv6 可聚合全局单播地址格式

  * 支持 64 位长度的接口 ID。

* RFC2375：IPv6 多播地址分配

  * 用户空间应用程序使用该 RFC 中分配的知名地址。

* RFC2428：IPv6 与 NAT 的 FTP 扩展

  * 首选 RFC2428，而非 RFC1639。FTP 客户端会先尝试 RFC2428，失败后再尝试 RFC1639。

* RFC2460：IPv6 规范
* RFC2461：IPv6 邻居发现

  * 详情见本文档中的[邻居发现](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#neighbor-discovery)。

* RFC2462：IPv6 无状态地址自动配置

  * 详情见本文档中的[即插即用](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#ipv6-pnp)。

* RFC2463：IPv6 的 ICMPv6 规范

  * 详情见本文档中的 [ICMPv6](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#icmpv6)。

* RFC2464：以太网上的 IPv6 分组传输
* RFC2465：IPv6 的 MIB：文本约定与常规组

  * 所需的统计数据由内核收集。实际的 IPv6 MIB 支持以 ucd-snmp 补丁包的形式提供。

* RFC2466：IPv6 的 MIB：ICMPv6 组

  * 所需的统计数据由内核收集。实际的 IPv6 MIB 支持以 ucd-snmp 补丁包的形式提供。

* RFC2467：FDDI 网络上的 IPv6 分组传输
* RFC2497：ARCnet 网络上的 IPv6 分组传输
* RFC2553：IPv6 的基本套接字接口扩展

  * 支持 IPv4 映射地址（第 3.7 节）和 IPv6 通配符绑定套接字的特殊行为（第 3.8 节）。详情见本文档中的 [IPv4 映射地址与 IPv6 通配符套接字](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#ipv6-wildcard-socket)。

* RFC2675：IPv6 巨型报文

  * 详情见本文档中的[巨大负载](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#ipv6-jumbo)。

* RFC2710：IPv6 的多播监听器发现
* RFC2711：IPv6 路由器提醒选项
* **draft-ietf-ipngwg-router-renum-08**：IPv6 路由器重新编号
* **draft-ietf-ipngwg-icmp-namelookups-02**：通过 ICMP 进行 IPv6 名称查询
* **draft-ietf-ipngwg-icmp-name-lookups-03**：通过 ICMP 进行 IPv6 名称查询
* **draft-ietf-pim-ipv6-01.txt**：IPv6 的 PIM

  * [pim6dd(8)](https://man.freebsd.org/cgi/man.cgi?query=pim6dd&sektion=8&format=html) 实现密集模式。[pim6sd(8)](https://man.freebsd.org/cgi/man.cgi?query=pim6sd&sektion=8&format=html) 实现稀疏模式。

* **draft-itojun-ipv6-tcp-to-anycast-00**：断开指向 IPv6 任播地址的 TCP 连接
* **draft-yamamoto-wideipv6-comm-model-00**

  * 详情见本文档中的[源地址选择](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#ipv6-sas)。

* **draft-ietf-ipngwg-scopedaddr-format-00.txt**：IPv6 作用域地址的格式扩展

#### 8.1.1.2. 邻居发现 {#_8-1-1-2-邻居发现}

邻居发现相当稳定。目前已支持地址解析、重复地址检测和邻居不可达检测。近期我们将在内核中添加代理邻居通告支持，并提供无主动请求的邻居通告发送命令，作为管理工具。

如果 DAD 失败，地址会被标记为“重复”，并生成一条消息发送到 syslog（通常也会输出到控制台）。可以用 [ifconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=ifconfig&sektion=8&format=html) 查看“重复”标记。检查并处理 DAD 失败是管理员的责任。这一行为应在近期得到改进。

一些网络驱动会把多播数据包回送给自身，即使被指示不要这样做（尤其是在混杂模式下）。在这种情况下 DAD 可能会失败，因为 DAD 引擎会看到入站的 NS 数据包（其实来自节点自身），并将其视为地址重复的迹象。你可以查看 sys/netinet6/nd6_nbr.c:nd6_dad_timer() 中用 `#if` 标记为 “heuristics” 的代码，作为变通方案（注意，“heuristics” 部分的代码片段并不符合规范）。

邻居发现规范（RFC2461）没有讨论以下情形下邻居缓存的处理方式：

1. 当不存在邻居缓存条目时，节点收到未带链路层地址的主动 RS/NS/NA/重定向数据包。
2. 在没有链路层地址的介质上如何处理邻居缓存（我们需要一个邻居缓存条目来保存 IsRouter 位）。

对于第一种情况，我们依据 IETF ipngwg 邮件列表上的讨论实现了一个变通方案。更多细节请见源代码中的注释以及始于（IPng 7155）、日期为 1999 年 2 月 6 日的邮件讨论串。

IPv6 的链路内判定规则（RFC2461）与 BSD 网络代码中的假设大相径庭。目前尚不支持默认路由器列表为空时的链路内判定规则（RFC2461，第 5.2 节，第 2 段最后一句——注意该规范在该节多处误用了 “host” 和 “node” 这两个词）。

为避免可能的 DoS 攻击和无限循环，目前只接受 ND 数据包上的 10 个选项。因此，如果 RA 附带了 20 个前缀选项，就只有前 10 个前缀会被识别。如果这让你困扰，请在 FREEBSD-CURRENT 邮件列表上提出，和/或修改 **sys/netinet6/nd6.c** 中的 nd6_maxndopt。如果需求足够大，我们可能会为这个变量提供 sysctl 开关。

#### 8.1.1.3. 作用域索引 {#_8-1-1-3-作用域索引}

IPv6 使用带作用域的地址。因此，在给出 IPv6 地址时指定作用域索引（链路本地地址用接口索引，站点本地地址用站点索引）非常重要。没有作用域索引，带作用域的 IPv6 地址对内核来说是含糊的，内核将无法确定数据包的外发接口。

普通的用户空间应用程序应使用高级 API（RFC2292）来指定作用域索引或接口索引。出于类似目的，RFC2553 在 sockaddr_in6 结构中定义了 sin6_scope_id 成员。然而，sin6_scope_id 的语义相当含糊。如果你关心应用程序的可移植性，我们建议你使用高级 API，而不要使用 sin6_scope_id。

在内核中，链路本地作用域地址的接口索引被嵌入到 IPv6 地址的第 2 个 16 位字（第 3、4 字节）中。例如，你可能会在路由表和接口地址结构（struct in6_ifaddr）中看到类似这样的地址：

```sh,label=sh
	fe80:1::200:f8ff:fe01:6317
```

上面的地址是一个链路本地单播地址，它属于一个接口标识符为 1 的网络接口。嵌入索引使我们只需少量代码改动，就能在多个接口上有效地识别 IPv6 链路本地地址。

路由守护进程和配置程序，如 [route6d(8)](https://man.freebsd.org/cgi/man.cgi?query=route6d&sektion=8&format=html) 和 [ifconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=ifconfig&sektion=8&format=html)，需要操作这个“嵌入的”作用域索引。这些程序使用路由套接字和 ioctl（如 SIOCGIFADDR_IN6），内核 API 会返回填好了第 2 个 16 位字的 IPv6 地址。这些 API 是用于操作内核内部结构的。使用这些 API 的程序无论如何都得对内核之间的差异有所准备。

当你在命令行上指定带作用域的地址时，**绝不要**写嵌入形式（如 ff02:1::1 或 fe80:2::fedc）。这种形式本来就不该工作。始终使用标准形式，如 ff02::1 或 fe80::fedc，并配合用于指定接口的命令行选项（例如 `ping -6 -I ne0 ff02::1`）。一般而言，如果一条命令没有用于指定外发接口的命令行选项，那它就不具备接受带作用域地址的能力。这似乎与 IPv6 支持“牙医诊所”情形的前提相矛盾。我们认为相关规范需要作一些改进。

一些用户空间工具支持扩展的数值 IPv6 语法，如 **draft-ietf-ipngwg-scopedaddr-format-00.txt** 中所述。你可以使用外发接口的名称来指定外发链路，例如 “fe80::1%ne0”。这样你就能不费太多周折地指定链路本地作用域地址。

要在程序中使用这个扩展，你需要配合 NI_WITHSCOPEID 使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html) 和 [getnameinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getnameinfo&sektion=3&format=html)。当前的实现假定链路与接口之间是一对一的关系，这比规范所说的更强。

#### 8.1.1.4. 即插即用 {#_8-1-1-4-即插即用}

IPv6 的无状态地址自动配置大部分是在内核中实现的。邻居发现功能整体上都在内核中实现。面向主机的路由通告（RA）输入在内核中实现。面向终端主机的路由请求（RS）输出、面向路由器的 RS 输入，以及面向路由器的 RA 输出，则在用户空间中实现。

##### 8.1.1.4.1. 链路本地地址与特殊地址的分配 {#_8-1-1-4-1-链路本地地址与特殊地址的分配}

IPv6 链路本地地址由 IEEE802 地址（以太网 MAC 地址）生成。当接口变为 up（IFF_UP）时，每个接口都会被自动分配一个 IPv6 链路本地地址。同时，链路本地地址的直接路由也会被加入路由表。

下面是 netstat 命令的一个输出：

```sh,label=sh
Internet6:
Destination                   Gateway                   Flags      Netif Expire
fe80:1::%ed0/64               link#1                    UC          ed0
fe80:2::%ep0/64               link#2                    UC          ep0
```

没有 IEEE802 地址的接口（如隧道接口、ppp 接口之类的伪接口）在可能的情况下会借用其他接口（例如以太网接口）的 IEEE802 地址。如果根本没有 IEEE802 硬件接入，就会使用最后手段——伪随机值 MD5(hostname)——作为链路本地地址的来源。如果这不适用于你的用途，你需要手动配置链路本地地址。

如果某个接口无力处理 IPv6（例如不支持多播），就不会为该接口分配链路本地地址。详情见第 2 节。

每个接口都会加入 solicited-node 多播地址和链路本地全节点多播地址（例如，在接口所连接的链路上分别是 fe80::1:ff01:6317 和 ff02::1）。除链路本地地址外，环回接口还会被分配环回地址（::1）。此外，::1/128 和 ff01::/32 会被自动加入路由表，环回接口也会加入节点本地多播组 ff01::1。

##### 8.1.1.4.2. 主机上的无状态地址自动配置 {#_8-1-1-4-2-主机上的无状态地址自动配置}

在 IPv6 规范中，节点被分为两类：*路由器*和*主机*。路由器转发发往他人的数据包，主机则不转发。net.inet6.ip6.forwarding 定义该节点是路由器还是主机（为 1 则是路由器，为 0 则是主机）。

当主机听到路由器的路由通告时，主机可以通过无状态地址自动配置为自己配置地址。这一行为可以由 net.inet6.ip6.accept_rtadv 控制（设为 1 时主机自我配置）。通过自动配置，接收接口会添加网络地址前缀（通常是全局地址前缀）。默认路由也会被配置好。路由器会周期性地生成路由通告数据包。主机可以发送路由请求，以要求相邻路由器生成 RA 数据包。要随时生成 RS 数据包，请使用 *rtsol* 命令。也可以使用 [rtsold(8)](https://man.freebsd.org/cgi/man.cgi?query=rtsold&sektion=8&format=html) 守护进程。[rtsold(8)](https://man.freebsd.org/cgi/man.cgi?query=rtsold&sektion=8&format=html) 会在必要时生成路由请求，这对于移动使用场景（笔记本/便携电脑）非常适用。如果希望忽略路由通告，可用 sysctl 把 net.inet6.ip6.accept_rtadv 设为 0。

要从路由器生成路由通告，请使用 [rtadvd(8)](https://man.freebsd.org/cgi/man.cgi?query=rtadvd&sektion=8&format=html) 守护进程。

请注意，IPv6 规范假定了以下各项，对于不符合的情形则未作规定：

* 只有主机会监听路由通告
* 主机只有一个网络接口（环回除外）

因此，在路由器或多接口主机上启用 net.inet6.ip6.accept_rtadv 并不明智。配置不当的节点可能表现异常（对那些想做些实验的人，允许这种不符合规范的配置）。

总结一下这些 sysctl 开关：

```sh,label=sh
	accept_rtadv	forwarding	节点角色
	---		---		---
	0		0		主机（需手动配置）
	0		1		路由器
	1		0		自动配置主机
					（规范假定主机只有单个
					接口，多接口的自动配置
					主机属于规范之外的情形）
	1		1		无效，或实验性
					（属于规范之外的情形）
```

RFC2462 第 5.5.3 (e) 节对收到的 RA 前缀信息选项规定了校验规则。这是为了保护主机不受恶意（或配置不当）路由器通告极短前缀生命期的影响。Jim Bound 曾向 ipngwg 邮件列表提出一项更新（在归档中查找 “(ipng 6712)”），我们实现的就是 Jim 的更新。

关于 DAD 与自动配置之间的关系，请见本文档中的[邻居发现](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#neighbor-discovery)。

#### 8.1.1.5. 通用隧道接口 {#_8-1-1-5-通用隧道接口}

GIF（Generic InterFace，通用接口）是一种用于配置隧道的伪接口。详情见 [gif(4)](https://man.freebsd.org/cgi/man.cgi?query=gif&sektion=4&format=html)。目前可用的是：

* v6 in v6
* v6 in v4
* v4 in v6
* v4 in v4

使用 [gifconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=gifconfig&sektion=8&format=html) 为 gif 接口分配物理（外层）源地址和目的地址。使用相同地址族作为内层和外层 IP 头（v4 in v4，或 v6 in v6）的配置是危险的。要配置出执行无限层隧道的接口和路由表非常容易。*请务必小心*。

gif 可以配置为对 ECN 友好。关于隧道的 ECN 友好性，请见 [IPsec 隧道中的 ECN 考虑](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#ipsec-ecn)；关于如何配置，请见 [gif(4)](https://man.freebsd.org/cgi/man.cgi?query=gif&sektion=4&format=html)。

如果你希望用 gif 接口配置一个 IPv4-in-IPv6 隧道，请仔细阅读 [gif(4)](https://man.freebsd.org/cgi/man.cgi?query=gif&sektion=4&format=html)。你需要移除自动分配给 gif 接口的 IPv6 链路本地地址。

#### 8.1.1.6. 源地址选择 {#_8-1-1-6-源地址选择}

当前的源地址选择规则是以作用域为导向的（有一些例外——见下文）。对于给定的目的地址，源 IPv6 地址按以下规则选取：

1. 如果用户显式指定了源地址（例如通过高级 API），则使用该指定地址。
2. 如果外发接口（通常通过查路由表确定）上有一个与目的地址作用域相同的地址，则使用该地址。

   这是最典型的情况。
3. 如果没有满足上述条件的地址，则选择一个分配给发送节点某个接口的全局地址。
4. 如果没有满足上述条件的地址，且目的地址为站点本地作用域，则选择一个分配给发送节点某个接口的站点本地地址。
5. 如果没有满足上述条件的地址，则选择与目的地址的路由表条目相关联的地址。这是最后手段，可能会导致作用域违规。

例如，对于 ff01::1 会选取 ::1；对于 fe80:1::2a0:24ff:feab:839b 会选取 fe80:1::200:f8ff:fe01:6317（注意，[作用域索引](https://docs.freebsd.org/en/books/developers-handbook/ipv6/#ipv6-scope-index)中所述的嵌入接口索引能帮助我们选对源地址。这些嵌入索引不会出现在线路上）。如果外发接口在同一作用域内有多个地址，则按最长匹配选择源地址（规则 3）。假设外发接口被分配了 2001:0DB8:808:1:200:f8ff:fe01:6317 和 2001:0DB8:9:124:200:f8ff:fe01:6317。对于目的地址 2001:0DB8:800::1，会选取 2001:0DB8:808:1:200:f8ff:fe01:6317 作为源地址。

注意，上述规则并未记录在 IPv6 规范中。它被视为“由实现决定”的事项。在有些情况下我们并不使用上述规则。一个例子是已建立的 TCP 会话，我们使用保存在 tcb 中的地址作为源地址。另一个例子是邻居通告的源地址。按规范（RFC2461 7.2.2），NA 的源地址应是相应 NS 目标地址中的目标地址。在这种情况下，我们遵循规范，而非上述最长匹配规则。

对于新连接（当规则 1 不适用时），如果还有其他可选地址，已弃用的地址（preferred lifetime = 0 的地址）不会被选作源地址。如果没有其他可选地址，则会作为最后手段使用已弃用地址。如果有多个已弃用地址可选，则用上面的作用域规则从这些已弃用地址中挑选。如果你出于某种原因希望禁止使用已弃用地址，请把 net.inet6.ip6.use_deprecated 配置为 0。与已弃用地址相关的问题在 RFC2462 5.5.4 中有所描述（注意：IETF ipngwg 内部对如何使用“已弃用”地址仍有争论）。

#### 8.1.1.7. 巨大负载 {#_8-1-1-7-巨大负载}

巨大负载逐跳选项已经实现，可用于发送负载超过 65,535 字节的 IPv6 数据包。但目前不支持 MTU 超过 65,535 的物理接口，因此这类负载只能在环回接口（即 lo0）上看到。

如果你想尝试巨大负载，首先必须重新配置内核，使环回接口的 MTU 超过 65,535 字节；在内核配置文件中加入下面这行：

`options "LARGE_LOMTU" # 测试巨大负载`

然后重新编译新内核。

之后，你就可以用 [ping(8)](https://man.freebsd.org/cgi/man.cgi?query=ping&sektion=8&format=html) 命令配合 -6、-b 和 -s 选项来测试巨大负载。必须指定 -b 选项以增大套接字缓冲区，-s 选项则指定数据包长度，该值应大于 65,535。例如，输入：

```sh,label=sh
% ping -6 -b 70000 -s 68000 ::1
```

IPv6 规范要求，携带分片头的数据包中不得使用巨大负载选项。如果违反这一条件，必须向发送方发送 ICMPv6 参数问题消息。我们遵循了规范，但通常看不到由这一要求引发的 ICMPv6 错误。

收到 IPv6 数据包时，会检查数据帧长度，并将其与 IPv6 头的负载长度字段（若存在巨大负载选项，则用该选项的值）所指定的长度做比较。如果前者小于后者，数据包就会被丢弃并递增统计计数。你可以用带 `-s -p ip6` 选项的 [netstat(8)](https://man.freebsd.org/cgi/man.cgi?query=netstat&sektion=8&format=html) 命令查看这些统计：

```sh,label=sh
% netstat -s -p ip6
	  ip6:
		(snip)
		1 with data size < data length
```

因此，除非出错的数据包确实是巨大负载（即其数据包大小超过 65,535 字节），内核不会发送 ICMPv6 错误。如上所述，目前不支持如此巨大 MTU 的物理接口，所以它很少会返回 ICMPv6 错误。

目前不支持在巨型报文上运行 TCP/UDP。这是因为除了环回之外，我们没有可用来测试此功能的介质。如果你需要此功能，请联系我们。

IPsec 不适用于巨型报文。这是因为在支持带巨型报文的 AH 时存在一些规范上的纠葛（AH 头大小会影响负载长度，这使得在带巨大负载选项以及 AH 的情况下对入站数据包进行认证变得非常困难）。

*BSD 对巨型报文的支持存在若干根本性问题。我们希望解决它们，但需要更多时间才能定案。仅举几例：

* mbuf 的 pkthdr.len 字段在 4.4BSD 中被声明为 “int”，因此在 32 位架构的 CPU 上无法容纳长度大于 2G 的巨型报文。如果我们想正确支持巨型报文，就必须扩展该字段以容纳 4G + IPv6 头 + 链路层头。因此，它必须至少扩展为 int64_t（u_int32_t 是不够的）。

* 我们在许多地方错误地使用 “int” 来保存数据包长度。需要把它们转换为更大的整数类型。这需要格外小心，因为在计算数据包长度的过程中可能会发生溢出。
* 我们在多处错误地检查 IPv6 头的 ip6_plen 字段来获取数据包负载长度。应当改为检查 mbuf 的 pkthdr.len。ip6_input() 会在输入时对巨大负载选项做合理性检查，此后我们就能安全地使用 mbuf 的 pkthdr.len。
* 当然，TCP 代码也需要在许多地方仔细更新。

#### 8.1.1.8. 头部处理中的循环防止 {#_8-1-1-8-头部处理中的循环防止}

IPv6 规范允许在数据包上放置任意数量的扩展头。如果我们按照 BSD 的 IPv4 代码方式来编写 IPv6 数据包处理代码，内核栈可能会因过长的函数调用链而溢出。sys/netinet6 代码经过精心设计以避免内核栈溢出，因此 sys/netinet6 代码定义了自己的协议切换结构，即 “struct ip6protosw”（见 **netinet6/ip6protosw.h**）。出于兼容性，IPv4 部分（sys/netinet）没有作这样的更新，但它的 pr_input() 原型有小改动。因此也定义了 “struct ipprotosw”。结果是，如果你收到带有海量 IPsec 头的 IPsec-over-IPv4 数据包，内核栈可能会崩掉。IPsec-over-IPv6 则没问题。（当然，要处理所有这些 IPsec 头，每个这样的 IPsec 头都必须通过各自的 IPsec 检查。所以匿名攻击者无法发起这样的攻击。）

#### 8.1.1.9. ICMPv6 {#_8-1-1-9-icmpv6}

RFC2463 发布之后，IETF ipngwg 决定禁止针对 ICMPv6 重定向发送 ICMPv6 错误数据包，以防网络介质上出现 ICMPv6 风暴。这一点已在内核中实现。

#### 8.1.1.10. 应用程序 {#_8-1-1-10-应用程序}

在用户空间编程方面，我们支持 RFC2553、RFC2292 以及即将出台的互联网草案所规定的 IPv6 套接字 API。

IPv6 上的 TCP/UDP 可用且相当稳定。你可以享用 [telnet(1)](https://man.freebsd.org/cgi/man.cgi?query=telnet&sektion=1&format=html)、[ftp(1)](https://man.freebsd.org/cgi/man.cgi?query=ftp&sektion=1&format=html)、[rlogin(1)](https://man.freebsd.org/cgi/man.cgi?query=rlogin&sektion=1&format=html)、[rsh(1)](https://man.freebsd.org/cgi/man.cgi?query=rsh&sektion=1&format=html)、[ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 等等。这些应用程序与协议无关，也就是说，它们会根据 DNS 自动选择 IPv4 或 IPv6。

#### 8.1.1.11. 内核内部 {#_8-1-1-11-内核内部}

ip_forward() 调用 ip_output()，而 ip6_forward() 直接调用 if_output()，因为路由器不得将 IPv6 数据包拆分为分片。

ICMPv6 应尽可能包含原始数据包，最多到 1280 字节。例如，UDP6/IP6 端口不可达消息应包含所有扩展头，以及*未经改动*的 UDP6 和 IP6 头。因此，除 TCP 之外，所有 IP6 函数都不会把网络字节序转换为本地字节序，以保留原始数据包。

由于存在扩展头，tcp_input()、udp6_input() 和 icmp6_input() 不能假定 IP6 头紧邻传输层头。因此，in6_cksum() 被实现为能处理 IP6 头与传输层头不连续的数据包。用于校验和计算的 TCP/IP6 或 UDP6/IP6 头结构并不存在。

为了便于处理 IP6 头、扩展头和传输层头，网络驱动现在必须把数据包存放在一个内部 mbuf 或一个（或多个）外部 mbuf 中。典型的旧式驱动会为 96 - 204 字节的数据准备两个内部 mbuf，然而现在这类数据包数据被存放在一个外部 mbuf 中。

`netstat -s -p ip6` 会告诉你你的驱动是否符合这一要求。在下面的例子中，“cce0” 违反了该要求。（更多信息请参阅第 2 节。）

```sh,label=sh
Mbuf statistics:
                317 one mbuf
                two or more mbuf::
                        lo0 = 8
			cce0 = 10
                3282 one ext mbuf
                0 two or more ext mbuf
```

每个输入函数开头都会调用 IP6_EXTHDR_CHECK，检查 IP6 与其头之间的区域是否连续。只有当 mbuf 带有 M_LOOP 标志（即数据包来自环回接口）时，IP6_EXTHDR_CHECK 才会调用 m_pullup()。对于来自物理网络接口的数据包，绝不会调用 m_pullup()。

IP 和 IP6 的重组函数都不会调用 m_pullup()。

#### 8.1.1.12. IPv4 映射地址与 IPv6 通配符套接字 {#_8-1-1-12-ipv4-映射地址与-ipv6-通配符套接字}

RFC2553 描述了 IPv4 映射地址（3.7）以及 IPv6 通配符绑定套接字的特殊行为（3.8）。该规范允许你：

* 通过 AF_INET6 通配符绑定套接字接受 IPv4 连接。
* 使用 ::ffff:10.1.1.1 这种特殊形式的地址，通过 AF_INET6 套接字传输 IPv4 数据包。

但规范本身非常复杂，并未规定套接字层应当如何表现。这里我们出于参考目的，把前者称为“监听侧”，把后者称为“发起侧”。

你可以对两个地址族在同一个端口上做通配符绑定。

下表展示了 FreeBSD 4.x 的行为。

```sh,label=sh
listening side          initiating side
                (AF_INET6 wildcard      (connection to ::ffff:10.1.1.1)
                socket gets IPv4 conn.)
                ---                     ---
FreeBSD 4.x     configurable            supported
                default: enabled
```

下面几节将给出更多细节，以及如何配置这一行为。

关于*监听侧*的说明：

看来 RFC2553 对通配符绑定的问题谈得太少，尤其是端口空间问题、失败模式，以及 AF_INET/INET6 通配符绑定之间的关系。对这份 RFC 可以有多种解读，它们都符合规范，但行为各不相同。因此，要编写可移植的应用程序，你就不应对内核中的行为作任何假设。使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html) 是最稳妥的做法。端口号空间和通配符绑定问题曾在 1999 年 3 月中旬的 ipv6imp 邮件列表上详细讨论过，看来并未达成明确共识（也就是说，由实现者自行决定）。你或许想查阅该邮件列表的归档。

如果某个服务器应用想同时接受 IPv4 和 IPv6 连接，有两种备选方案。

一种是使用 AF_INET 和 AF_INET6 套接字（你需要两个套接字）。把 AI_PASSIVE 放进 ai_flags 中使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html)，然后用 [socket(2)](https://man.freebsd.org/cgi/man.cgi?query=socket&sektion=2&format=html) 和 [bind(2)](https://man.freebsd.org/cgi/man.cgi?query=bind&sektion=2&format=html) 绑定返回的所有地址。通过打开多个套接字，你可以在具有相应地址族的套接字上接受连接。IPv4 连接由 AF_INET 套接字接受，IPv6 连接由 AF_INET6 套接字接受。

另一种办法是使用一个 AF_INET6 通配符绑定套接字。把 AI_PASSIVE 放进 ai_flags、AF_INET6 放进 ai_family，并把第 1 个参数 hostname 设为 NULL，使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html)，然后用 [socket(2)](https://man.freebsd.org/cgi/man.cgi?query=socket&sektion=2&format=html) 和 [bind(2)](https://man.freebsd.org/cgi/man.cgi?query=bind&sektion=2&format=html) 绑定返回的地址（应是 IPv6 未指定地址）。你可以通过这一个套接字接受 IPv4 或 IPv6 数据包。

要以可移植的方式在 AF_INET6 通配符绑定套接字上只支持 IPv6 流量，请在建立到 AF_INET6 监听套接字的连接时始终检查对端地址。如果该地址是 IPv4 映射地址，你可能想拒绝这个连接。你可以用 IN6_IS_ADDR_V4MAPPED() 宏检查这一条件。

为了更轻松地解决这个问题，有一个依赖系统的 [setsockopt(2)](https://man.freebsd.org/cgi/man.cgi?query=setsockopt&sektion=2&format=html) 选项 IPV6_BINDV6ONLY，用法如下。

```c,label=c
	int on;

	setsockopt(s, IPPROTO_IPV6, IPV6_BINDV6ONLY,
		   (char *)&on, sizeof (on)) < 0));
```

当此调用成功时，该套接字只接收 IPv6 数据包。

关于*发起侧*的说明：

给应用实现者的忠告：要实现一个可移植的 IPv6 应用程序（能在多种 IPv6 内核上工作），我们认为以下几点是成功的关键：

* **绝不**硬编码 AF_INET，也**绝不**硬编码 AF_INET6。
* 在整个系统中使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html) 和 [getnameinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getnameinfo&sektion=3&format=html)。绝不要使用 gethostby*()、getaddrby*()、inet_*() 或 getipnodeby*()。（为了便于把现有应用程序更新为能识别 IPv6，有时 getipnodeby*() 会很有用。但如果可能，请尽量把代码改写为使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html) 和 [getnameinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getnameinfo&sektion=3&format=html)。）
* 如果你想连接到目的地，请使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html) 并尝试它返回的所有目的地，就像 [telnet(1)](https://man.freebsd.org/cgi/man.cgi?query=telnet&sektion=1&format=html) 那样。
* 有些 IPv6 协议栈附带的 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html) 是有缺陷的。可以随你的应用程序附带一个最小可工作的版本，作为最后手段使用。

如果你希望用 AF_INET6 套接字同时处理 IPv4 和 IPv6 的出站连接，则需要使用 [getipnodebyname(3)](https://man.freebsd.org/cgi/man.cgi?query=getipnodebyname&sektion=3&format=html)。当你希望以最小代价把现有应用更新为能识别 IPv6 时，可能会选择这种做法。但请注意这只是一个临时方案，因为 [getipnodebyname(3)](https://man.freebsd.org/cgi/man.cgi?query=getipnodebyname&sektion=3&format=html) 本身就不被推荐，它完全不处理带作用域的 IPv6 地址。对于 IPv6 名称解析，首选 API 是 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html)。所以等你有时间时，应当把应用改写为使用 [getaddrinfo(3)](https://man.freebsd.org/cgi/man.cgi?query=getaddrinfo&sektion=3&format=html)。

编写进行出站连接的应用程序时，如果你把 AF_INET 和 AF_INET6 当作完全独立的地址族来处理，事情会简单得多。{set,get}sockopt 的问题会变简单，DNS 的问题也会变简单。我们不建议你依赖 IPv4 映射地址。

##### 8.1.1.12.1. 统一的 TCP 与 inpcb 代码 {#_8-1-1-12-1-统一的-tcp-与-inpcb-代码}

FreeBSD 4.x 在 IPv4 和 IPv6 之间共用 TCP 代码（来自 sys/netinet/tcp*），并分开使用 udp4/6 代码。它使用统一的 inpcb 结构。

该平台可以配置为支持 IPv4 映射地址。内核配置概括如下：

* 默认情况下，AF_INET6 套接字会在特定条件下接管 IPv4 连接，并且可以向嵌入在 IPv4 映射 IPv6 地址中的 IPv4 目的地发起连接。
* 你可以通过下面的 sysctl 在整个系统上禁用它。

`sysctl net.inet6.ip6.mapped_addr=0`

关于*监听侧*的说明：

每个套接字都可以配置为支持特殊的 AF_INET6 通配符绑定（默认启用）。你可以按套接字用下面的 [setsockopt(2)](https://man.freebsd.org/cgi/man.cgi?query=setsockopt&sektion=2&format=html) 禁用它。

```c,label=c
	int on;

	setsockopt(s, IPPROTO_IPV6, IPV6_BINDV6ONLY,
		   (char *)&on, sizeof (on)) < 0));
```

通配符 AF_INET6 套接字当且仅当满足以下条件时才会接管 IPv4 连接：

* 不存在与该 IPv4 连接匹配的 AF_INET 套接字
* AF_INET6 套接字被配置为接受 IPv4 流量，即 getsockopt(IPV6_BINDV6ONLY) 返回 0。

打开/关闭的顺序没有问题。

关于*发起侧*的说明：

如果节点被配置为支持 IPv4 映射地址，FreeBSD 4.x 支持向外发起连接到 IPv4 映射地址（::ffff:10.1.1.1）。

#### 8.1.1.13. sockaddr_storage {#_8-1-1-13-sockaddr-storage}

当 RFC2553 即将定稿时，出现了一场关于如何命名 struct sockaddr_storage 成员的讨论。一种提案是在成员名前加上 “__”（例如 “__ss_len”），因为它们不应被直接触碰。另一种提案则不加前缀（例如 “ss_len”），因为我们需要直接触碰这些成员。此事没有明确共识。

结果，RFC2553 对 struct sockaddr_storage 的定义如下：

```c,label=c
	struct sockaddr_storage {
		u_char	__ss_len;	/* address length */
		u_char	__ss_family;	/* address family */
		/* and bunch of padding */
	};
```

相反，XNET 草案的定义如下：

```c,label=c
	struct sockaddr_storage {
		u_char	ss_len;		/* address length */
		u_char	ss_family;	/* address family */
		/* and bunch of padding */
	};
```

1999 年 12 月达成一致：RFC2553bis 应采用后者（XNET）的定义。

当前的实现遵循 XNET 的定义，这是基于 RFC2553bis 讨论的结论。

如果你观察多种 IPv6 实现，两种定义你都会看到。作为用户空间程序员，处理此事最可移植的方式是：

1. 使用 GNU autoconf，确保平台上存在 ss_family 和/或 ss_len，
2. 用 -Dss_family=__ss_family 把所有出现处（包括头文件）统一为__ss_family，或者
3. 完全不触碰 __ss_family，而是转换为 sockaddr * 并使用 sa_family，例如：

```c,label=c
   struct sockaddr_storage ss;
   family = ((struct sockaddr *)&ss)->sa_family
```

### 8.1.2. 网络驱动 {#_8-1-2-网络驱动}

标准驱动现在需要支持以下两项：

1. mbuf 聚簇要求。在这个稳定版本中，我们为所有操作系统把 MINCLSIZE 改为 MHLEN+1，目的是让所有驱动都按我们期望的方式工作。
2. 多播。如果 [ifmcstat(8)](https://man.freebsd.org/cgi/man.cgi?query=ifmcstat&sektion=8&format=html) 显示某个接口没有多播组，那该接口就必须打补丁。

如果任何驱动不支持这些要求，那么该驱动就不能用于 IPv6 和/或 IPsec 通信。如果你在使用 IPv6/IPsec 时发现你的网卡有任何问题，请报告到 FreeBSD 问题报告邮件列表。

（注意：过去我们要求所有 PCMCIA 驱动都调用 in6_ifattach()。如今已无此要求。）

### 8.1.3. 转换器 {#_8-1-3-转换器}

我们把 IPv4/IPv6 转换器分为 4 种：

* *转换器 A*——用于过渡的早期阶段，使 IPv6 孤岛中的 IPv6 主机能够连接到 IPv4 海洋中的 IPv4 主机。
* *转换器 B*——用于过渡的早期阶段，使 IPv4 海洋中的 IPv4 主机能够连接到 IPv6 孤岛中的 IPv6 主机。
* *转换器 C*——用于过渡的后期阶段，使 IPv4 孤岛中的 IPv4 主机能够连接到 IPv6 海洋中的 IPv6 主机。
* *转换器 D*——用于过渡的后期阶段，使 IPv6 海洋中的 IPv6 主机能够连接到 IPv4 孤岛中的 IPv4 主机。

### 8.1.4. IPsec {#_8-1-4-ipsec}

IPsec 主要由三个组件组成。

1. 策略管理
2. 密钥管理
3. AH 与 ESP 处理

#### 8.1.4.1. 策略管理 {#_8-1-4-1-策略管理}

内核实现了实验性的策略管理代码。有两种管理安全策略的方式。一种是使用 [setsockopt(2)](https://man.freebsd.org/cgi/man.cgi?query=setsockopt&sektion=2&format=html) 配置按套接字的策略。在这种情况下，策略配置在 [ipsec_set_policy(3)](https://man.freebsd.org/cgi/man.cgi?query=ipsec_set_policy&sektion=3&format=html) 中描述。另一种是通过 PF_KEY 接口、借助 [setkey(8)](https://man.freebsd.org/cgi/man.cgi?query=setkey&sektion=8&format=html) 配置基于内核包过滤器的策略。

策略条目不会按其索引重新排序，因此添加条目时的顺序非常重要。

#### 8.1.4.2. 密钥管理 {#_8-1-4-2-密钥管理}

本套件（sys/netkey）中实现的密钥管理代码是一个自制的 PFKEY v2 实现。它符合 RFC2367。

自制的 IKE 守护进程 “racoon” 包含在本套件中（kame/kame/racoon）。基本上，你需要把 racoon 作为守护进程运行，然后设置一条要求使用密钥的策略（例如 `ping -P 'out ipsec esp/transport//use'`）。内核会在必要时联系 racoon 守护进程以交换密钥。

#### 8.1.4.3. AH 与 ESP 处理 {#_8-1-4-3-ah-与-esp-处理}

IPsec 模块以“钩子”的形式实现到标准的 IPv4/IPv6 处理中。发送数据包时，ip{,6}_output() 通过检查是否找到匹配的 SPD（安全策略数据库）来判断是否需要 ESP/AH 处理。如果需要 ESP/AH，就会调用 {esp,ah}{4,6}_output()，mbuf 也相应地更新。收到数据包时，会依据协议号（即 (*inetsw[proto])()）调用 {esp,ah}4_input()。{esp,ah}4_input() 会对数据包进行解密/校验真实性，并剥去 ESP/AH 的链式头和填充。在接收时剥掉 ESP/AH 头是安全的，因为我们绝不会以“原样”使用收到的数据包。

使用 ESP/AH 时，TCP4/6 的有效数据段大小会受到 ESP/AH 插入的额外链式头影响。我们的代码已处理了这种情况。

基本的加密函数可以在目录 “sys/crypto” 中找到。ESP/AH 变换连同包装函数一起列在 {esp,ah}_core.c 中。如果你想添加某种算法，请在 {esp,ah}_core.c 中添加包装函数，并把你的加密算法代码放进 sys/crypto。

本版本部分支持隧道模式，有以下限制：

* IPsec 隧道不与 GIF 通用隧道接口结合使用。这需要格外小心，因为我们可能会在 ip_output() 和 tunnelifp->if_output() 之间制造无限循环。至于统一两者是否更好，意见不一。
* MTU 和（IPv4 的）不分片位还需要更多核查，但基本工作正常。
* AH 隧道的认证模型必须重新审视。最终我们将需要改进策略管理引擎。

#### 8.1.4.4. 对 RFC 和互联网草案的遵循 {#_8-1-4-4-对-rfc-和互联网草案的遵循}

内核中的 IPsec 代码符合（或力求符合）以下标准：

“旧 IPsec”规范记录在 **rfc182[5-9].txt** 中。

“新 IPsec”规范记录在 **rfc240[1-6].txt**、**rfc241[01].txt**、**rfc2451.txt** 和 **draft-mcdonald-simple-ipsec-api-01.txt** 中（草案已过期，但你可以从 [ftp://ftp.kame.net/pub/internet-drafts/](ftp://ftp.kame.net/pub/internet-drafts/) 获取）。（注意：IKE 规范 **rfc241[7-9].txt** 在用户空间中实现，即 “racoon” IKE 守护进程）

目前支持的算法有：

* 旧 IPsec AH

  * 空加密校验和（无文档，仅用于调试）
  * 带 128 位加密校验和的键控 MD5（**rfc1828.txt**）
  * 带 128 位加密校验和的键控 SHA1（无文档）
  * 带 128 位加密校验和的 HMAC MD5（**rfc2085.txt**）
  * 带 128 位加密校验和的 HMAC SHA1（无文档）

* 旧 IPsec ESP

  * 空加密（无文档，类似于 **rfc2410.txt**）
  * DES-CBC 模式（**rfc1829.txt**）

* 新 IPsec AH

  * 空加密校验和（无文档，仅用于调试）
  * 带 96 位加密校验和的键控 MD5（无文档）
  * 带 96 位加密校验和的键控 SHA1（无文档）
  * 带 96 位加密校验和的 HMAC MD5（**rfc2403.txt**）
  * 带 96 位加密校验和的 HMAC SHA1（**rfc2404.txt**）

* 新 IPsec ESP

  * 空加密（**rfc2410.txt**）
  * 使用派生 IV 的 DES-CBC（**draft-ietf-ipsec-ciph-des-derived-01.txt**，草案已过期）
  * 使用显式 IV 的 DES-CBC（**rfc2405.txt**）
  * 使用显式 IV 的 3DES-CBC（**rfc2451.txt**）
  * BLOWFISH CBC（**rfc2451.txt**）
  * CAST128 CBC（**rfc2451.txt**）
  * RC5 CBC（**rfc2451.txt**）
  * 以上每一种都可以与下列组合：

    * 使用 HMAC-MD5（96bit）的 ESP 认证
    * 使用 HMAC-SHA1（96bit）的 ESP 认证

以下算法**不**受支持：

* 旧 IPsec AH

  * 带 128 位加密校验和 + 64 位重放防止的 HMAC MD5（**rfc2085.txt**）
  * 带 160 位加密校验和 + 32 位填充的键控 SHA1（**rfc1852.txt**）

IPsec（内核中）与 IKE（用户空间中的 “racoon”）已在多次互操作性测试活动中经过测试，已知能与许多其他实现良好互操作。此外，当前的 IPsec 实现对 RFC 中记录的 IPsec 加密算法有相当广的覆盖（我们只覆盖没有知识产权问题的算法）。

#### 8.1.4.5. IPsec 隧道中的 ECN 考虑 {#_8-1-4-5-ipsec-隧道中的-ecn-考虑}

如 **draft-ipsec-ecn-00.txt** 所述，支持对 ECN 友好的 IPsec 隧道。

正常的 IPsec 隧道在 RFC2401 中有描述。封装时，IPv4 TOS 字段（或 IPv6 流量类别字段）会从内层 IP 头复制到外层 IP 头。解封装时，外层 IP 头会被简单地丢弃。这条解封装规则与 ECN 不兼容，因为外层 IP TOS/流量类别字段上的 ECN 位会丢失。

要让 IPsec 隧道对 ECN 友好，我们应修改封装与解封装过程。这在 [draft-ipsec-ecn-00.txt](https://web.archive.org/web/20160310170938/http://www.aciri.org/floyd/papers/draft-ipsec-ecn-00.txt) 第 3 章中有所描述。

把 net.inet.ipsec.ecn（或 net.inet6.ipsec6.ecn）设为某个值，IPsec 隧道的实现就能给你三种行为：

* RFC2401：不考虑 ECN（sysctl 值 -1）
* 禁止 ECN（sysctl 值 0）
* 允许 ECN（sysctl 值 1）

注意，这一行为是按节点配置的，而不是按 SA 配置的（draft-ipsec-ecn-00 希望按 SA 配置，但我觉得那太过繁琐）。

该行为概括如下（更多细节请见源代码）：

```sh,label=sh
encapsulate                     decapsulate
                ---                             ---
RFC2401         copy all TOS bits               drop TOS bits on outer
                from inner to outer.            (use inner TOS bits as is)

ECN forbidden   copy TOS bits except for ECN    drop TOS bits on outer
                (masked with 0xfc) from inner   (use inner TOS bits as is)
                to outer.  set ECN bits to 0.

ECN allowed     copy TOS bits except for ECN    use inner TOS bits with some
                CE (masked with 0xfe) from      change.  if outer ECN CE bit
                inner to outer.                 is 1, enable ECN CE bit on
                set ECN CE bit to 0.            the inner.
```

配置的总体策略如下：

* 如果隧道两端的 IPsec 端点都具备 ECN 友好行为，最好把两端都配置为“允许 ECN”（sysctl 值 1）。
* 如果另一端对 TOS 位非常严格，请使用“RFC2401”（sysctl 值 -1）。
* 其他情况下，使用“禁止 ECN”（sysctl 值 0）。

默认行为是“禁止 ECN”（sysctl 值 0）。

更多信息请参阅：

[draft-ipsec-ecn-00.txt](https://web.archive.org/web/20160310170938/http://www.aciri.org/floyd/papers/draft-ipsec-ecn-00.txt)、RFC2481（显式拥塞通知）、src/sys/netinet6/{ah,esp}_input.c

（感谢 Kenjiro Cho [kjc@csl.sony.co.jp](mailto:kjc@csl.sony.co.jp) 的详尽分析）

#### 8.1.4.6. 互操作性 {#_8-1-4-6-互操作性}

以下是 KAME 代码过去测试过 IPsec/IKE 互操作性的（部分）平台。注意双方可能都已修改了各自的实现，因此下面的列表仅供参考。

Altiga、Ashley-laurent（vpcom.com）、Data Fellows（F-Secure）、Ericsson ACC、FreeS/WAN、HITACHI、IBM AIX®、IIJ、Intel、Microsoft® Windows NT®、NIST（linux IPsec + plutoplus）、Netscreen、OpenBSD、RedCreek、Routerware、SSH、Secure Computing、Soliton、Toshiba、VPNet、Yamaha RT100i
