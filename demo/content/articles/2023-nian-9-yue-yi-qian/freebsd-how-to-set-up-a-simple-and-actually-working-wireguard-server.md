+++
title = "如何在 FreeBSD 上设置一个简单且实际工作的 WireGuard 服务器"
template = "page.html"
weight = 110
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-how-to-set-up-a-simple-and-actually-working-wireguard-server.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-how-to-set-up-a-simple-and-actually-working-wireguard-server"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-how-to-set-up-a-simple-and-actually-working-wireguard-server.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "systemd 在任何地方都不安全", path = "@/articles/2023-nian-9-yue-yi-qian/systemd-isnt-safe-to-run-anywhere.md" }
next = { title = "FreeBSD 与研究社区", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-and-the-research-community.md" }
font_preload = [5, 6, 7, 9, 13, 15, 27, 28, 29, 30, 257]
critical_text = "如何在 FreeBSD 上设置一个简单且实际工作的 WireGuard 服务器\n如何在 FreeBSD 上设置一个简单且实际工作的 WireGuard 服务器 { 如何在 freebsd 上设置一个简单且实际工作的 wireguard 服务器} 原链接： 发布日期：2023 年 4 月 17 日 译者：ykla & ChatGPT 为了把 WireGuard 跑起来，我翻过许多指南和教程。但它们要么缺少关键信息，要么依赖过时的信息，往往只是说明里有细微的错误。再叠加其他潜在故障点，很快就会变成一场令人沮丧的打地鼠游戏，走出一堆死胡同。 话虽如此，下面是一套最小化配置。截至今天，它在运行 FreeBSD 13.2、只有单个以太网接口的树莓派 3 上有效。 首先，安装所需的软件： 开启 WireGuard 服务： 启用 IP 转发并立即生效： 设置防火墙和日志记录： 接下来生成服务器密钥： 你还需要客户端密钥。这个示例以 为名，但对任何客户端，流程都一样： 创建服务器配置： 创建客户端配置： 对于额外的客户端，用不同的文件名重复生成密钥。然后在服务器配置中再加一个 部分，填入唯一的 IP 和客户端密钥。别忘了创建对应的客户端配置。改完服务器配置后，重启 WireGuard。 为了方便传到 iPhone，可以用下面的命令生成二维码，再用 WireGuard 应用的摄像头扫描导入： 启动 WireGuard 服务： 现在，你应该能用 iPhone 成功连接，既能访问内\n如何在 FreeBSD 上设置一个简单且实际工作的 WireGuard 服务器 {#如何在-freebsd-上设置一个简单且实际工作的-wireguard-服务器}\n/etc/pf.conf\n/usr/local/etc/wireguard/wg0.conf\n/usr/local/etc/wireguard/wg_iphone.conf\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 如何在 FreeBSD 上设置一个简单且实际工作的 WireGuard 服务器 {#如何在-freebsd-上设置一个简单且实际工作的-wireguard-服务器}

- 原链接：<https://herrbischoff.com/2023/04/freebsd-how-to-set-up-a-simple-and-actually-working-wireguard-server/>
- 发布日期：2023 年 4 月 17 日
- 译者：ykla & ChatGPT

为了把 WireGuard 跑起来，我翻过许多指南和教程。但它们要么缺少关键信息，要么依赖过时的信息，往往只是说明里有细微的错误。再叠加其他潜在故障点，很快就会变成一场令人沮丧的打地鼠游戏，走出一堆死胡同。

话虽如此，下面是一套最小化配置。截至今天，它在运行 FreeBSD 13.2、只有单个以太网接口的树莓派 3 上有效。

首先，安装所需的软件：

```
pkg install wireguard wireguard-tools libqrencode
```

开启 WireGuard 服务：

```
service wireguard enable
sysrc wireguard_interfaces="wg0"
```

启用 IP 转发并立即生效：

```
sysrc gateway_enable=YES
sysctl -w net.inet.ip.forwarding=1
```

设置防火墙和日志记录：

```
service pf enable
service pflog enable
```

```
# /etc/pf.conf

ext_if="ue0"
wg_net="10.10.10.0/24"
scrub in all
nat on $ext_if from $wg_net to any -> ($ext_if)
pass log all
```

```
service pf start
service pflog start
```

接下来生成服务器密钥：

```
cd /usr/local/etc/wireguard/
umask 077
wg genkey | tee /usr/local/etc/wireguard/server_private.key | wg pubkey | tee /usr/local/etc/wireguard/server_public.key
```

你还需要客户端密钥。这个示例以 `iPhone` 为名，但对任何客户端，流程都一样：

```
cd /usr/local/etc/wireguard/
umask 077
wg genkey | tee /usr/local/etc/wireguard/iphone_private.key | wg pubkey | tee /usr/local/etc/wireguard/iphone_public.key
wg genpsk > iphone_preshared.key
```

创建服务器配置：

```
# /usr/local/etc/wireguard/wg0.conf

[Interface]
Address = 10.10.10.1/32 # address the server will bind to
ListenPort = 51820
PrivateKey = your-private-server-key-here

[Peer]
AllowedIPs = 10.10.10.2/32
PreSharedKey = your-preshared-client-key
PublicKey = your-public-client-key
```

创建客户端配置：

```
# /usr/local/etc/wireguard/wg_iphone.conf

[Interface]
PrivateKey = your-private-client-key
Address = 10.10.10.2/32
DNS = 9.9.9.9 # optional, useful to avoid DNS leaks

[Peer]
PublicKey = your-public-server-key
PreSharedKey = your-preshared-client-key
AllowedIPs = 0.0.0.0/0 # entire Internet
Endpoint = your-external-ip-or-host:51820
PersistentKeepalive = 30
```

对于额外的客户端，用不同的文件名重复生成密钥。然后在服务器配置中再加一个 `[Peer]` 部分，填入唯一的 IP 和客户端密钥。别忘了创建对应的客户端配置。改完服务器配置后，重启 WireGuard。

为了方便传到 iPhone，可以用下面的命令生成二维码，再用 WireGuard 应用的摄像头扫描导入：

```
qrencode -t ansi < wg_iphone.conf
```

启动 WireGuard 服务：

```
service wireguard start
```

---

现在，你应该能用 iPhone 成功连接，既能访问内部网络，也能上网了。

几点注意事项：

- 在家里做这件事时，别忘了在路由器上设置端口转发。WireGuard 只用 UDP。
- 可以用本地 DNS 服务器，比如 Adguard Home，我就是这么做的。这样在任何地方都能全面拦截广告。
- 遇到问题，先重启机器。如果还不行，用 `tcpdump -n -e -i pflog0` 查看连接日志。
- 几乎所有连不上的情况，原因无非三种：忘了设置 IP 转发，有其他防火墙规则干扰，或者 NAT 规则写错了。
- 我发现握手有时不太可靠，可能要反复停止、启动客户端连接几次才能成功。
