+++
title = "IPsec VPN"
template = "page.html"
weight = 38
date = 2026-12-15T23:02:38+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/ipsec-vpn.md"
nav_key = "project-articles/ipsec-vpn"
edit_path = "ipsec-vpn.md"
updated = "2026-12-15T23:02:38+08:00"
prev = { title = "使用 FreeBSD 源代码树中的语言服务器进行开发", path = "@/project-articles/shi-yong-freebsd-yuan-dai-ma-shu-zhong-de-yu-yan-fu-wu-qi-jin-xing-kai-fa.md" }
next = { title = "为什么要为开源项目选用类 BSD 许可证？", path = "@/project-articles/wei-shen-me-yao-wei-kai-yuan-xiang-mu-xuan-yong-lei-bsd-xu-ke-zheng.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 32, 33, 257]
critical_text = "IPsec VPN\nIPsec VPN { ipsec vpn} 原文：VPN over IPsec 摘要 { 摘要} 本文演示如何在家庭网络与企业网络之间建立一条 IPsec VPN。 Internet 协议安全（IPsec）是一组位于互联网协议（IP）层之上的协议。它对通信会话中的每个 IP 包进行认证与加密，使两台或更多主机能以安全方式通信。FreeBSD 的 IPsec 网络栈基于 的实现，同时支持 IPv4 与 IPv6 会话。 IPsec 由以下子协议构成： 封装安全载荷（ESP） ：用 Blowfish、3DES 等对称加密算法加密内容，保护 IP 包的数据不被第三方干扰。 认证头（AH） ：用安全哈希函数对 IP 包头字段做哈希并计算加密校验和，保护 IP 包头不被第三方干扰与伪造；随后附加一个含哈希值的头部，供对包中信息做认证。 IP 载荷压缩协议（IPComp） ：压缩 IP 载荷以减少传输的数据量，以此提升通信性能。 视环境而定，这些协议可以组合使用，也可以单独使用。 IPsec 支持两种工作模式。第一种是 传输模式 ，保护两台主机之间的通信；第二种是 隧道模式 ，用于构建虚拟隧道，也就是通常所说的虚拟专用网（VPN）。IPsec 子系统在 FreeBSD 上的细节见 ipsec(4)。 本文演示在家庭网络与企业网络之间建立一条 IPsec VPN 的过程。 示例场景如下： 两个\nIPsec VPN {#ipsec-vpn}\n摘要 {#摘要}\n1. 在 FreeBSD 上配置 VPN {#_1-在-freebsd-上配置-vpn}\nnatt_keepalive  15 sec;\nnat_traversal   off;\n通往家庭网络\n/usr/local/sbin/racoon -F -f /usr/local/etc/racoon/racoon.conf -l /var/log/racoon.log\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# IPsec VPN {#ipsec-vpn}

- 原文：[VPN over IPsec](https://docs.freebsd.org/en/articles/vpn-ipsec/)

## 摘要 {#摘要}

本文演示如何在家庭网络与企业网络之间建立一条 IPsec VPN。

Internet 协议安全（IPsec）是一组位于互联网协议（IP）层之上的协议。它对通信会话中的每个 IP 包进行认证与加密，使两台或更多主机能以安全方式通信。FreeBSD 的 IPsec 网络栈基于 <https://www.kame.net/> 的实现，同时支持 IPv4 与 IPv6 会话。

IPsec 由以下子协议构成：

- *封装安全载荷（ESP）*：用 Blowfish、3DES 等对称加密算法加密内容，保护 IP 包的数据不被第三方干扰。
- *认证头（AH）*：用安全哈希函数对 IP 包头字段做哈希并计算加密校验和，保护 IP 包头不被第三方干扰与伪造；随后附加一个含哈希值的头部，供对包中信息做认证。
- *IP 载荷压缩协议（IPComp）*：压缩 IP 载荷以减少传输的数据量，以此提升通信性能。

视环境而定，这些协议可以组合使用，也可以单独使用。

IPsec 支持两种工作模式。第一种是*传输模式*，保护两台主机之间的通信；第二种是*隧道模式*，用于构建虚拟隧道，也就是通常所说的虚拟专用网（VPN）。IPsec 子系统在 FreeBSD 上的细节见 [ipsec(4)](https://man.freebsd.org/cgi/man.cgi?query=ipsec&sektion=4&format=html)。

本文演示在家庭网络与企业网络之间建立一条 IPsec VPN 的过程。

示例场景如下：

- 两个站点都通过运行 FreeBSD 的网关接入互联网。
- 各网络的网关至少有一个外部 IP 地址。本例中企业局域网的外部 IP 地址为 **172.16.5.4**，家庭局域网的外部 IP 地址为 **192.168.1.12**。
- 两个网络的内部地址可以是公网地址，也可以是私有地址，但地址空间不得重叠。本例中企业局域网的内部 IP 地址为 **10.246.38.1**，家庭局域网的内部 IP 地址为 **10.0.0.5**。

```sh,label=sh
           企业                             家庭
10.246.38.1/24 -- 172.16.5.4 <--> 192.168.1.12 -- 10.0.0.5/24
```

## 1. 在 FreeBSD 上配置 VPN {#_1-在-freebsd-上配置-vpn}

首先，必须从 Ports 集合安装 [security/ipsec-tools](https://cgit.freebsd.org/ports/tree/security/ipsec-tools/)。该软件提供若干用于配置的应用程序。

接下来要创建两个 [gif(4)](https://man.freebsd.org/cgi/man.cgi?query=gif&sektion=4&format=html) 伪设备，用于隧道传输数据包，使两个网络能正常通信。以 `root` 身份在每台网关上执行下列命令：

```sh,label=sh
corp-gw# ifconfig gif0 create
corp-gw# ifconfig gif0 10.246.38.1 10.0.0.5
corp-gw# ifconfig gif0 tunnel 172.16.5.4 192.168.1.12
```

```sh,label=sh
home-gw# ifconfig gif0 create
home-gw# ifconfig gif0 10.0.0.5 10.246.38.1
home-gw# ifconfig gif0 tunnel 192.168.1.12 172.16.5.4
```

在每台网关上用 `ifconfig gif0` 核实配置。以下是家庭网关的输出：

```sh,label=sh
gif0: flags=8051 mtu 1280
tunnel inet 172.16.5.4 --> 192.168.1.12
inet6 fe80::2e0:81ff:fe02:5881%gif0 prefixlen 64 scopeid 0x6
inet 10.246.38.1 --> 10.0.0.5 netmask 0xffffff00
```

以下是企业网关的输出：

```sh,label=sh
gif0: flags=8051 mtu 1280
tunnel inet 192.168.1.12 --> 172.16.5.4
inet 10.0.0.5 --> 10.246.38.1 netmask 0xffffff00
inet6 fe80::250:bfff:fe3a:c1f%gif0 prefixlen 64 scopeid 0x4
```

完成后，两个内部 IP 地址应当都能用 [ping(8)](https://man.freebsd.org/cgi/man.cgi?query=ping&sektion=8&format=html) 连通：

```sh,label=sh
home-gw# ping 10.0.0.5
PING 10.0.0.5 (10.0.0.5): 56 data bytes
64 bytes from 10.0.0.5: icmp_seq=0 ttl=64 time=42.786 ms
64 bytes from 10.0.0.5: icmp_seq=1 ttl=64 time=19.255 ms
64 bytes from 10.0.0.5: icmp_seq=2 ttl=64 time=20.440 ms
64 bytes from 10.0.0.5: icmp_seq=3 ttl=64 time=21.036 ms
--- 10.0.0.5 ping statistics ---
4 packets transmitted, 4 packets received, 0% packet loss
round-trip min/avg/max/stddev = 19.255/25.879/42.786/9.782 ms

corp-gw# ping 10.246.38.1
PING 10.246.38.1 (10.246.38.1): 56 data bytes
64 bytes from 10.246.38.1: icmp_seq=0 ttl=64 time=28.106 ms
64 bytes from 10.246.38.1: icmp_seq=1 ttl=64 time=42.917 ms
64 bytes from 10.246.38.1: icmp_seq=2 ttl=64 time=127.525 ms
64 bytes from 10.246.38.1: icmp_seq=3 ttl=64 time=119.896 ms
64 bytes from 10.246.38.1: icmp_seq=4 ttl=64 time=154.524 ms
--- 10.246.38.1 ping statistics ---
5 packets transmitted, 5 packets received, 0% packet loss
round-trip min/avg/max/stddev = 28.106/94.594/154.524/49.814 ms
```

与预期一致，双方都能从私有地址收发 ICMP 包。接下来必须告知两台网关如何路由数据包，才能把流量正确地从各自背后的网络发出。以下命令可以达成这一目标：

```sh,label=sh
corp-gw# route add 10.0.0.0 10.0.0.5 255.255.255.0
corp-gw# route add net 10.0.0.0: gateway 10.0.0.5
home-gw# route add 10.246.38.0 10.246.38.1 255.255.255.0
home-gw# route add host 10.246.38.0: gateway 10.246.38.1
```

此时从各网关以及网关背后的机器都应当能访问内部机器。同样用 [ping(8)](https://man.freebsd.org/cgi/man.cgi?query=ping&sektion=8&format=html) 确认：

```sh,label=sh
corp-gw# ping -c 3 10.0.0.8
PING 10.0.0.8 (10.0.0.8): 56 data bytes
64 bytes from 10.0.0.8: icmp_seq=0 ttl=63 time=92.391 ms
64 bytes from 10.0.0.8: icmp_seq=1 ttl=63 time=21.870 ms
64 bytes from 10.0.0.8: icmp_seq=2 ttl=63 time=198.022 ms
--- 10.0.0.8 ping statistics ---
3 packets transmitted, 3 packets received, 0% packet loss
round-trip min/avg/max/stddev = 21.870/101.846/198.022/74.001 ms

home-gw# ping -c 3 10.246.38.107
PING 10.246.38.1 (10.246.38.107): 56 data bytes
64 bytes from 10.246.38.107: icmp_seq=0 ttl=64 time=53.491 ms
64 bytes from 10.246.38.107: icmp_seq=1 ttl=64 time=23.395 ms
64 bytes from 10.246.38.107: icmp_seq=2 ttl=64 time=23.865 ms
--- 10.246.38.107 ping statistics ---
3 packets transmitted, 3 packets received, 0% packet loss
round-trip min/avg/max/stddev = 21.145/31.721/53.491/12.179 ms
```

至此，流量已在 gif 隧道中封装并在两个网络之间流动，但尚未加密。下一步用预共享密钥（PSK）让 IPsec 加密流量。除 IP 地址之外，两台网关上的 **/usr/local/etc/racoon/racoon.conf** 完全相同，内容大致如下：

```ini,label=ini
path    pre_shared_key  "/usr/local/etc/racoon/psk.txt"; # 预共享密钥文件的位置
log     debug;	# 日志详细程度：测试与调试完成后改为 'notify'

padding	# 下列选项不要改动
{
        maximum_length  20;
        randomize       off;
        strict_check    off;
        exclusive_tail  off;
}

timer	# 计时选项，按需调整
{
        counter         5;
        interval        20 sec;
        persend         1;
#       natt_keepalive  15 sec;
        phase1          30 sec;
        phase2          15 sec;
}

listen	# racoon 监听的地址 [端口]
{
        isakmp          172.16.5.4 [500];
        isakmp_natt     172.16.5.4 [4500];
}

remote  192.168.1.12 [500]
{
        exchange_mode   main,aggressive;
        doi             ipsec_doi;
        situation       identity_only;
        my_identifier   address 172.16.5.4;
        peers_identifier        address 192.168.1.12;
        lifetime        time 8 hour;
        passive         off;
        proposal_check  obey;
#       nat_traversal   off;
        generate_policy off;

                        proposal {
                                encryption_algorithm    blowfish;
                                hash_algorithm          md5;
                                authentication_method   pre_shared_key;
                                lifetime time           30 sec;
                                dh_group                1;
                        }
}

sainfo  (address 10.246.38.0/24 any address 10.0.0.0/24 any)	# address $network/$netmask $type address $network/$netmask $type（$type 为 any 或 esp）
{								# $network 必须是你正在连接的两个内部网络。
        pfs_group       1;
        lifetime        time    36000 sec;
        encryption_algorithm    blowfish,3des;
        authentication_algorithm        hmac_md5,hmac_sha1;
        compression_algorithm   deflate;
}
```

各项可用选项的说明见 **racoon.conf** 的手册页。

还需配置安全策略数据库（SPD），FreeBSD 与 racoon 才能加密、解密主机之间的网络流量。

在企业网关上用一段 shell 脚本即可完成，例如下面这段。该文件在系统初始化时使用，应保存为 **/usr/local/etc/racoon/setkey.conf**。

```ini,label=ini
flush;
spdflush;
# 通往家庭网络
spdadd 10.246.38.0/24 10.0.0.0/24 any -P out ipsec esp/tunnel/172.16.5.4-192.168.1.12/use;
spdadd 10.0.0.0/24 10.246.38.0/24 any -P in ipsec esp/tunnel/192.168.1.12-172.16.5.4/use;
```

就绪之后，可在两台网关上用下列命令启动 racoon：

```sh,label=sh
# /usr/local/sbin/racoon -F -f /usr/local/etc/racoon/racoon.conf -l /var/log/racoon.log
```

输出大致如下：

```sh,label=sh
corp-gw# /usr/local/sbin/racoon -F -f /usr/local/etc/racoon/racoon.conf
Foreground mode.
2006-01-30 01:35:47: INFO: begin Identity Protection mode.
2006-01-30 01:35:48: INFO: received Vendor ID: KAME/racoon
2006-01-30 01:35:55: INFO: received Vendor ID: KAME/racoon
2006-01-30 01:36:04: INFO: ISAKMP-SA established 172.16.5.4[500]-192.168.1.12[500] spi:623b9b3bd2492452:7deab82d54ff704a
2006-01-30 01:36:05: INFO: initiate new phase 2 negotiation: 172.16.5.4[0]192.168.1.12[0]
2006-01-30 01:36:09: INFO: IPsec-SA established: ESP/Tunnel 192.168.1.12[0]->172.16.5.4[0] spi=28496098(0x1b2d0e2)
2006-01-30 01:36:09: INFO: IPsec-SA established: ESP/Tunnel 172.16.5.4[0]->192.168.1.12[0] spi=47784998(0x2d92426)
2006-01-30 01:36:13: INFO: respond new phase 2 negotiation: 172.16.5.4[0]192.168.1.12[0]
2006-01-30 01:36:18: INFO: IPsec-SA established: ESP/Tunnel 192.168.1.12[0]->172.16.5.4[0] spi=124397467(0x76a279b)
2006-01-30 01:36:18: INFO: IPsec-SA established: ESP/Tunnel 172.16.5.4[0]->192.168.1.12[0] spi=175852902(0xa7b4d66)
```

要确认隧道工作正常，切换到另一个控制台，用 [tcpdump(1)](https://man.freebsd.org/cgi/man.cgi?query=tcpdump&sektion=1&format=html) 查看网络流量，命令如下。网卡名按实际情况替换 `em0`：

```sh,label=sh
corp-gw# tcpdump -i em0 host 172.16.5.4 and dst 192.168.1.12
```

控制台上应当出现类似下面的数据。若没有出现，说明存在问题，需要调试返回的数据。

```sh,label=sh
01:47:32.021683 IP corporatenetwork.com > 192.168.1.12.privatenetwork.com: ESP(spi=0x02acbf9f,seq=0xa)
01:47:33.022442 IP corporatenetwork.com > 192.168.1.12.privatenetwork.com: ESP(spi=0x02acbf9f,seq=0xb)
01:47:34.024218 IP corporatenetwork.com > 192.168.1.12.privatenetwork.com: ESP(spi=0x02acbf9f,seq=0xc)
```

至此两个网络应当已经互通，看起来就像同一个网络。多数情况下两个网络都由防火墙保护，要放行它们之间的流量，需添加规则以放行数据包。若使用 [ipfw(8)](https://man.freebsd.org/cgi/man.cgi?query=ipfw&sektion=8&format=html) 防火墙，在防火墙配置文件中加入下列各行：

```ini,label=ini
ipfw add 00201 allow log esp from any to any
ipfw add 00202 allow log ah from any to any
ipfw add 00203 allow log ipencap from any to any
ipfw add 00204 allow log udp from any 500 to any
```

> **注意**
>
> 规则编号可能需要根据当前主机配置调整。

使用 [pf(4)](https://man.freebsd.org/cgi/man.cgi?query=pf&sektion=4&format=html) 或 [ipf(8)](https://man.freebsd.org/cgi/man.cgi?query=ipf&sektion=8&format=html) 的用户，可用下列规则：

```ini,label=ini
pass in quick proto esp from any to any
pass in quick proto ah from any to any
pass in quick proto ipencap from any to any
pass in quick proto udp from any port = 500 to any port = 500
pass in quick on gif0 from any to any
pass out quick proto esp from any to any
pass out quick proto ah from any to any
pass out quick proto ipencap from any to any
pass out quick proto udp from any port = 500 to any port = 500
pass out quick on gif0 from any to any
```

最后，要让机器在系统初始化时启动 VPN 支持，在 **/etc/rc.conf** 中加入下列各行：

```ini,label=ini
ipsec_enable="YES"
ipsec_program="/usr/local/sbin/setkey"
ipsec_file="/usr/local/etc/racoon/setkey.conf" # 允许在启动时设置 spd 策略
racoon_enable="yes"
```
