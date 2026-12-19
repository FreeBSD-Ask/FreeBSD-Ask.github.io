+++
title = "Realtek RTL8188CUS – USB 802.11n 无线网卡评测"
template = "page.html"
weight = 14
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/realtek-usb-wifi-review.md"
nav_key = "articles/2025-01/realtek-usb-wifi-review"
edit_path = "2025-01/realtek-usb-wifi-review.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "使用 ZFS 启动环境更新 FreeBSD", path = "@/articles/2025-01/upgrade-freebsd-with-zfs-boot-environments.md" }
next = { title = "为什么是 FreeBSD？", path = "@/articles/2025-01/quare-freebsd.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "Realtek RTL8188CUS – USB 802.11n 无线网卡评测\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测 { realtek rtl8188cus – usb 802 11n 无线网卡评测} 原文：Realtek RTL8188CUS – USB 802.11n WiFi Review 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 发布时间：2020/10/30 在新笔记本上使用 FreeBSD 时，有时会发现自带的 WiFi 芯片不受支持……或者 RELEASE 版本里还没有支持，只有你不想用的开发版 CURRENT 才支持。 这时，芯片 Realtek RTL8188CUS 就派上用场了。 许多设备和产品都用它，不过我们关心的是它的小型 USB WiFi 版本，非常小巧。 2011 年，该芯片刚推出，Realtek 公司就凭 802.11b/g/n 2.4GHz 1T1R WLAN 单芯片控制器（RTL8188CE/RTL8188CUS） 拿下了 台湾绿能经典奖 2011 。 它只有 1×1 天线，又只支持 802.11n，性能不算强：最高 150Mbps。 体积也非常小，插在笔记本上几乎不突出。 连接时还会亮起微弱的灯光。 FreeBSD { freebsd} 下面看它在 FreeBSD 上的使用情况。本文以 12.2 RELEASE 为例，但三年前在 11.1 RELEASE 上同样适用。 我的 Thin\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测 {#realtek-rtl8188cus-–-usb-802-11n-无线网卡评测}\nFreeBSD {#freebsd}\nsysctl net.wlan.devices\ndmesg\nusbconfig\nusbconfig -d 2.3 show_ifdrv\nsysctl net.wlan.devices\nifconfig wlan1 create wlandev rtwn0\nifconfig wlan1\nwpa_passphrase WIFINETWORK PASSWORD >> /etc/wpa_supplicant.conf\nwpa_supplicant -i wlan1 -c /etc/wpa_supplicant.conf\nbg\n```\nps ax | grep wpa_supplicant\nifconfig wlan1\ndhclient wlan1\necho nameserver 1.1.1.1 > /etc/resolv.conf\nping -c 3 freebsd.org\nFreeBSD 性能测试 {#freebsd-性能测试}\n树莓派 {#树莓派}\n价格 {#价格}\n更新 1 – “中世纪”状态 {#更新-1-–-中世纪-状态}\n更新 2 – 意外好处 {#更新-2-–-意外好处}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# Realtek RTL8188CUS – USB 802.11n 无线网卡评测 {#realtek-rtl8188cus-–-usb-802-11n-无线网卡评测}

- 原文：[Realtek RTL8188CUS – USB 802.11n WiFi Review](https://vermaden.wordpress.com/2020/10/30/realtek-usb-wifi-review/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 发布时间：2020/10/30

在新笔记本上使用 FreeBSD 时，有时会发现自带的 WiFi 芯片不受支持……或者 RELEASE 版本里还没有支持，只有你不想用的开发版 CURRENT 才支持。

这时，芯片 **Realtek RTL8188CUS** 就派上用场了。

![](https://vermaden.wordpress.com/wp-content/uploads/2020/10/realtek.png?w=960)

许多设备和产品都用它，不过我们关心的是它的小型 USB WiFi 版本，非常小巧。

2011 年，该芯片刚推出，Realtek 公司就凭 **802.11b/g/n 2.4GHz 1T1R WLAN 单芯片控制器（RTL8188CE/RTL8188CUS）** 拿下了 [*台湾绿能经典奖 2011*](https://www.realtek.com/en/about-realtek/milestones-and-awards)。

![](https://vermaden.wordpress.com/wp-content/uploads/2020/10/chip.jpg?w=960)

![](https://vermaden.wordpress.com/wp-content/uploads/2020/10/chip-look.jpg?w=960)

它只有 1×1 天线，又只支持 802.11n，性能不算强：最高 150Mbps。

体积也非常小，插在笔记本上几乎不突出。

![](https://vermaden.wordpress.com/wp-content/uploads/2020/10/chip-space.jpg?w=960)

连接时还会亮起微弱的灯光。

![](https://vermaden.wordpress.com/wp-content/uploads/2020/10/chip-light.jpg?w=960)

## FreeBSD {#freebsd}

下面看它在 FreeBSD 上的使用情况。本文以 12.2-RELEASE 为例，但三年前在 11.1-RELEASE 上同样适用。

我的 *ThinkPad W520* 笔记本自带 **Intel 6300** WiFi 卡，3×3 天线，支持 802.11n，由 **iwn(4)** 驱动。

```sh,label=sh
# sysctl net.wlan.devices
net.wlan.devices: iwn0
```

现在接上 **Realtek RTL8188CUS** 芯片，看看 **dmesg(8)** 的输出。

```sh,label=sh
# dmesg
(...)
ugen2.3:  at usbus2
rtwn0 on uhub4
rtwn0:  on usbus2
rtwn0: MAC/BB RTL8188CUS, RF 6052 1T1R
```

……还有 **usbconfig(8)** 命令给出的更多信息。

```sh,label=sh
# usbconfig
(...)
ugen2.3:  at usbus2, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=ON (500mA)

# usbconfig -d 2.3 show_ifdrv
ugen2.3:  at usbus2, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=ON (500mA)
ugen2.3.0: rtwn0:
```

它现在显示为 **rtwn0**，因为在 FreeBSD 上由 **rtwn(4)** 驱动。

```sh,label=sh
# sysctl net.wlan.devices
net.wlan.devices: rtwn0 iwn0
```

现在用这个 Realtek 芯片连接无线网络。我将创建 **wlan1** 设备，因为 **wlan0** 已被另一张 Intel 6300 卡占用。

```sh,label=sh
# ifconfig wlan1 create wlandev rtwn0

# ifconfig wlan1
wlan1: flags=8802<broadcast,simplex,multicast> metric 0 mtu 1500
        ether 00:1d:43:21:2d:1c
        groups: wlan
        ssid "" channel 1 (2412 MHz 11b)
        regdomain FCC country US authmode OPEN privacy OFF txpower 30 bmiss 7
        scanvalid 60 wme bintval 0
        parent interface: rtwn0
        media: IEEE 802.11 Wireless Ethernet autoselect (autoselect)
        status: no carrier
        nd6 options=21<performnud,auto_linklocal>

# wpa_passphrase WIFINETWORK PASSWORD >> /etc/wpa_supplicant.conf

# wpa_supplicant -i wlan1 -c /etc/wpa_supplicant.conf
Successfully initialized wpa_supplicant
wlan1: Trying to associate with d8:07:b8:b8:f4:81 (SSID='wireless' freq=2442 MHz)
wlan1: Associated with d8:07:b6:b8:f4:81
wlan1: WPA: Key negotiation completed with d8:07:b6:b8:f4:81 [PTK=CCMP GTK=CCMP]
wlan1: CTRL-EVENT-CONNECTED - Connection to d8:07:b6:b8:f4:81 completed [id=40 id_str=]
^Z // 在这里按 [CTRL]+[Z] 键
zsh: suspended  wpa_supplicant -i wlan1 -c /etc/wpa_supplicant.conf

# bg
[1]  + continued  wpa_supplicant -i wlan1 -c /etc/wpa_supplicant.conf

#
```

此时网络二层（LAYER 2）应该已经连通，**wpa_supplicant(8)** 应在后台运行，**wlan1** 接口应显示 **associated** 状态。

```sh,label=sh
# ps ax | grep wpa_supplicant
48693  4  S        0:00.43 wpa_supplicant -i wlan1 -c /etc/wpa_supplicant.conf
50687  4  S+       0:00.00 grep --color wpa_supplicant

# ifconfig wlan1
wlan1: flags=8843<up,broadcast,running,simplex,multicast> metric 0 mtu 1500
        ether 00:1d:43:21:2d:1c
        groups: wlan
        ssid wireless channel 7 (2442 MHz 11g ht/20) bssid d8:07:b6:b8:f4:81
        regdomain FCC country US authmode WPA2/802.11i privacy ON
        deftxkey UNDEF AES-CCM 2:128-bit txpower 30 bmiss 7 scanvalid 60
        protmode CTS ht20 ampdulimit 64k ampdudensity 4 shortgi -stbc -ldpc
        -uapsd wme roaming MANUAL
        parent interface: rtwn0
        media: IEEE 802.11 Wireless Ethernet MCS mode 11ng
        status: associated
        nd6 options=29<performnud,ifdisabled,auto_linklocal>
```

现在用 **dhclient(8)** 为网络配置三层（LAYER 3）并获取 IP 地址。

```sh,label=sh
# dhclient wlan1
DHCPDISCOVER on wlan1 to 255.255.255.255 port 67 interval 3
DHCPOFFER from 10.0.0.1
DHCPREQUEST on wlan1 to 255.255.255.255 port 67
DHCPACK from 10.0.0.1
bound to 10.0.0.9 -- renewal in 3600 seconds.
```

我们刚拿到了 IP 地址 **10.0.0.9**。

最后配置 DNS，再用 **ping(8)** 测试连接。

```sh,label=sh
# echo nameserver 1.1.1.1 > /etc/resolv.conf

# ping -c 3 freebsd.org
PING freebsd.org (96.47.72.84): 56 data bytes
64 bytes from 96.47.72.84: icmp_seq=0 ttl=50 time=119.870 ms
64 bytes from 96.47.72.84: icmp_seq=1 ttl=50 time=119.371 ms
64 bytes from 96.47.72.84: icmp_seq=2 ttl=50 time=119.128 ms

--- freebsd.org ping statistics ---
3 packets transmitted, 3 packets received, 0.0% packet loss
round-trip min/avg/max/stddev = 119.128/119.456/119.870/0.309 ms
```

可以用了。

## FreeBSD 性能测试 {#freebsd-性能测试}

接下来，我用 **thunar(1)** 文件管理器通过 NFS 传大文件，测试这块单天线 Realtek 芯片的性能。

![](https://vermaden.wordpress.com/wp-content/uploads/2020/10/not-great-not-terrible.jpg?w=960)

结果不算太差，但也算不上优秀。

从直连 WiFi 路由器的局域网服务器往笔记本复制文件，速度约为 **2.9 MB/s**，当时距路由器 **5 米**。

```sh,label=sh
服务器  ==局域网==>  路由器  ==WiFi==>  笔记本  @  2.9 MB/s
```

从笔记本通过 WiFi 往直连路由器的局域网服务器复制文件，速度约为 **2.6 MB/s**，距路由器仍约 **5 米**。

```sh,label=sh
笔记本  ==WiFi==>  路由器  ==局域网==>  服务器  @  2.6 MB/s
```

分别相当于 **23.2 Mbps** 和 **20.8 Mbps**，远低于单天线 802.11n 的 150 Mbps 理论传输速度……这很可能是 FreeBSD 无线栈的问题。

我觉得上网浏览够用了，但通过 NFS 使用局域网资源可能会很痛苦。

相比之下，我的 Intel 6300 WiFi 卡从笔记本经路由器到服务器的复制速度为 **5.5 MB/s**，从服务器经路由器到笔记本为 **10.5 MB/s**，分别相当于 **44 Mbps** 和 **84 Mbps**，而理论最大值为 450 Mbps。Intel 6300 和路由器都是 3×3 天线。

希望这些数字能更接近 **30 MB/s**……

## 树莓派 {#树莓派}

**Realtek RTL8188CUS** 芯片的另一个优点是它在树莓派这类小型设备上表现良好。我在 **树莓派 2B** 上实测过，效果非常出色。

![](https://vermaden.wordpress.com/wp-content/uploads/2020/10/rpi.jpg?w=960)

## 价格 {#价格}

这款芯片的价格也很诱人。基于它的产品随处可见，*EBAY*、*全球速卖通* 上都有卖，很多时候只要 **$2.50**。

有时运费甚至比产品本身还贵 :🙂:

尽情享用。

## 更新 1 – “中世纪”状态 {#更新-1-–-中世纪-状态}

Reddit 用户 [Yaazkal](https://www.reddit.com/r/freebsd/comments/jl04tu/realtek_rtl8188cus_usb_80211n_wifi_review/gamsaog/) 提醒我，FreeBSD 上的 **rtwn(4)** 驱动仍不支持 802.11n。

它仍停留在 802.11g 的“中世纪”速度水平。

## 更新 2 – 意外好处 {#更新-2-–-意外好处}

虽然我很少使用或安装 Windows，但我发现了 **Realtek RTL8188CUS** USB WiFi 适配器的新用途……比如全新安装 Windows 10 后，原有 WiFi 卡可能“无法使用”，因为没有可用驱动。

这时这个小巧的设备就非常有用：插上去，运行 **Windows 更新** 获取所需驱动和更新，不必去查设备 ID，也不必从 USB 手动安装驱动。

