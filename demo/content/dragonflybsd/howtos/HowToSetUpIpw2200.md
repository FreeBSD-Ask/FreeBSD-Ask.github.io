+++
title = "如何设置 ipw2200"
template = "page.html"
weight = 84
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToSetUpIpw2200.md"
nav_key = "dragonflybsd/howtos/HowToSetUpIpw2200"
edit_path = "howtos/HowToSetUpIpw2200.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "使用 dma 通过 Gmail 发送邮件", path = "@/dragonflybsd/howtos/HowTo_dma_gmail.md" }
next = { title = "如何在 DragonFly 上搭建桌面", path = "@/dragonflybsd/how_to_get_to_the_desktop.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何设置 ipw2200\n如何设置 ipw2200 { 如何设置 ipw2200} 前言 { 前言} 本文由一名 DragonFlyBSD 新手为其他新手编写，因此设置 ipw2200 wlan 适配器可能还有更好的方法。本文的步骤在 Asus V6800 笔记本上测试过，希望也适用于所有带 ipw2200 适配器的笔记本。目前（2006 年 4 月）WPA 加密不可用，我也没能让 wlan 适配器建立 WEP 连接，所以只能连未加密的 WiFi，但这可能是我的笔记本或路由器的问题。 前提 { 前提} 设置 ipw2200 适配器需要两样东西： 用于 DragonFlyBSD 的 if iwi 内核模块 ipw2200 wlan 适配器的固件 加载 if iwi 内核模块 { 加载 if iwi 内核模块} 如果全新安装了 DragonFlyBSD，内核模块应该已经“可用”。加载方法： kldload if iwi 如果没有错误消息，说明必要模块已加载。如果看到： kldload: can't load if iwi: File exists 也没问题，这说明模块已经为你加载好了。顺便说一句，可以用以下命令检查它是否已加载： kldstat grep if iwi 如果模块已加载，应返回类似： 6 1 0xc0759000 c2c8 if iwi.ko 如果没有该内核模块，必须构建新内核。所需信息见构建自定\n如何设置 ipw2200 {#如何设置-ipw2200}\n前言 {#前言}\n前提 {#前提}\n加载 if_iwi 内核模块 {#加载-if-iwi-内核模块}\n获取固件 {#获取固件}\n加载固件 {#加载固件}\n配置 WLAN 接口 {#配置-wlan-接口}\nDragonFlyBSD 主机接入点 {#dragonflybsd-主机接入点}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何设置 ipw2200 {#如何设置-ipw2200}

## 前言 {#前言}

本文由一名 DragonFlyBSD 新手为其他新手编写，因此设置 ipw2200 wlan 适配器可能还有更好的方法。本文的步骤在 Asus V6800 笔记本上测试过，希望也适用于所有带 ipw2200 适配器的笔记本。目前（2006 年 4 月）WPA 加密不可用，我也没能让 wlan 适配器建立 WEP 连接，所以只能连未加密的 WiFi，但这可能是我的笔记本或路由器的问题。

## 前提 {#前提}

设置 ipw2200 适配器需要两样东西：

- 用于 DragonFlyBSD 的 if_iwi 内核模块

- ipw2200 wlan 适配器的固件

## 加载 if_iwi 内核模块 {#加载-if-iwi-内核模块}

如果全新安装了 DragonFlyBSD，内核模块应该已经“可用”。加载方法：

      # kldload if_iwi 

如果没有错误消息，说明必要模块已加载。如果看到：

      kldload: can't load if_iwi: File exists

也没问题，这说明模块已经为你加载好了。顺便说一句，可以用以下命令检查它是否已加载：

      # kldstat | grep if_iwi

如果模块已加载，应返回类似：

      6    1 0xc0759000 c2c8     if_iwi.ko

如果没有该内核模块，必须构建新内核。所需信息见[构建自定义内核的说明](http://leaf.dragonflybsd.org/~justin/handbook/kernelconfig.htm)。

之后可以在 /boot/loader.conf 中设置内核驱动的自动加载。

## 获取固件 {#获取固件}

如果这台机器上已经装好 pkgsrc 系统，可以这样安装：

      # cd /usr/pkgsrc/sysutils/iwi-firmware
      # make install clean

然后继续读下一节（“加载固件”）。

否则，可以[从这里下载](http://damien.bergamini.free.fr/iwifw/ipw2200-fw-2.3.tgz)（http://damien.bergamini.free.fr/iwifw/ipw2200-fw-2.3.tgz），解压到新目录，例如 /usr/libdata/iwi_firmware：

      # mkdir /tmp/firmware
      # cd /tmp/firmware
      # fetch http://damien.bergamini.free.fr/iwifw/ipw2200-fw-2.3.tgz
      # tar xvfz ipw2200-fw-2.3.tgz
      # mkdir /usr/libdata/if_iwi
      # mv *fw  /usr/libdata/if_iwi
      # cd ..
      # rm -fd firmware

遗憾的是，必须重命名这些文件：

      # cd /usr/libdata/if_iwi
      # mv ipw-2.3-ibss_ucode.fw iwi-ucode-ibss.fw
      # mv ipw-2.3-sniffer.fw iwi-sniffer.fw
      # mv ipw-2.3-boot.fw iwi-boot.fw
      # mv ipw-2.3-bss.fw iwi-bss.fw
      # mv ipw-2.3-sniffer_ucode.fw iwi-ucode-sniffer.fw
      # mv ipw-2.3-bss_ucode.fw iwi-ucode-bss.fw
      # mv ipw-2.3-ibss.fw iwi-ibss.fw

## 加载固件 {#加载固件}

现在可以加载固件：

      # iwicontrol iwi0 -d /usr/libdata/if_iwi

## 配置 WLAN 接口 {#配置-wlan-接口}

现在可以配置 ipw2200 适配器。

第一个示例：不使用 WPA 与 WEP

      # ifconfig iwi0 inet <ip-address> netmask <netmask> ssid <myssid> wepmode off

第二个示例：使用 WEP

      # ifconfig iwi0 inet <ip-address> netmask <netmask> ssid <myssid> wepmode on wepkey <mywepkey>

（104/128 位 WEP 密钥十六进制值示例：0xf6fa1c61abc3ca5a3787fdaeae）

检查是否成功（示例）：

      # ifconfig iwi0
      iwi0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
           inet 192.168.2.101 netmask 0xffffff00 broadcast 192.168.2.255
           inet6 fe80::212:f0ff:fe07:f5c8%iwi0 prefixlen 64 scopeid 0x3
           ether 00:12:f0:07:f5:c8
           media: IEEE 802.11 Wireless Ethernet autoselect (OFDM/54Mbps)
           status: associated
           ssid catalan 1:catalan
           channel 6 authmode OPEN powersavemode OFF powersavesleep 100
           rtsthreshold 2312 protmode CTS txpower 100
           wepmode OFF weptxkey 1

我们拿到了 IP 地址 192.168.2.101，掩码 255.255.255.0（0xffffff00），并已“关联”到名为“catalan”的接入点。这里没有使用 WEP（wepmode OFF）。

如开头所说，我未能连接到启用了 WEP 的路由器/AP，但按理说应该可行（tm）。我只能在启用 SSID 广播时建立连接，也许你会更幸运 ![;-)](../../assets/smileys/smile4.png)

## DragonFlyBSD 主机接入点 {#dragonflybsd-主机接入点}

DragonFlyBSD 可以充当接入点（AP），这样就不必购买硬件 AP，也不必运行 ad-hoc 网络。当 DragonFlyBSD 机器充当通往其他网络（例如互联网）的网关时，这一点尤其有用。

把 DragonFlyBSD 机器配置为 AP 之前，内核必须针对你的无线网卡配置好相应的无线网络支持，还要加上你打算使用的安全协议支持。

       # kldload /boot/kernel/wlan_xauth.ko   

这条命令会加载 WPA 安全协议。

加载无线网络支持后，可以检查无线设备是否支持基于主机的接入点模式（也称为 hostap 模式）：

       # ifconfig wlan0 create wlandev ath0
       # ifconfig wlan0 list caps

        drivercaps=6f85edc1<STA,FF,TURBOP,IBSS,HOSTAP,AHDEMO,TXPMGT,SHSLOT,
        SHPREAMBLE,MONITOR,MBSS,WPA1,WPA2,BURST,WME,WDS,BGSCAN,TXFRAG>
        cryptocaps=1f<WEP,TKIP,AES,AES_CCM,TKIPMIC>

该输出显示网卡具备哪些能力；HOSTAP 一词说明这张无线卡可以充当接入点。输出里还列出了各种受支持的密码：WEP、TKIP、AES 等；要想知道接入点可以设置哪些安全协议，这些信息很重要。

无线设备只有在创建网络伪设备时才能进入 hostap 模式，因此必须先销毁先前创建的设备：

       # ifconfig wlan0 destroy

然后在设置其他参数之前，用正确的选项重新创建它：

       # ifconfig wlan0 create wlandev ath0 wlanmode hostap
       # ifconfig wlan0 inet 192.168.0.1 netmask 255.255.255.0 ssid dfbsdap mode 11g channel 1

再次用 ifconfig 查看 wlan0 接口状态：

       # ifconfig wlan0
         wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> metric 0 mtu 1500
         ether 00:11:95:c3:0d:ac
         inet 192.168.0.1 netmask 0xffffff00 broadcast 192.168.0.255
         media: IEEE 802.11 Wireless Ethernet autoselect mode 11g <hostap>
         status: running
         ssid dfbsdap channel 1 (2412 MHz 11g) bssid 00:11:f5:64:16:62
         regdomain 100 indoor ecm authmode OPEN privacy OFF txpower 19
         scanvalid 60 protmode CTS wme burst dtimperiod 1 -dfs

hostap 参数表示该接口正以基于主机的接入点模式运行。

接下来需要配置 hostapd，并让这台机器成为网关：

        # sysctl net.inet.ip.forwarding=1

如果使用 pf，还要设置 NAT；[Book of PF](http://nostarch.com/pf2.htm) 的[示例](http://www.nostarch.com/download/PF04.pdf)说明了做法。

再配上一个 dhclient 守护进程，就大功告成。
