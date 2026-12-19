+++
title = "无线网络快速入门"
template = "page.html"
weight = 104
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/newhandbook/WirelessNetwork.md"
nav_key = "dragonflybsd/newhandbook/WirelessNetwork"
edit_path = "newhandbook/WirelessNetwork.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "如何运行更安全的浏览器", path = "@/dragonflybsd/handbook/RunSecureBrowser.md" }
next = { title = "串行通信", path = "@/dragonflybsd/newhandbook/serial_communications.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "无线网络快速入门\n无线网络快速入门 { 无线网络快速入门} 译者注： 原文该段第一句误将 EAP TLS 写作 EAP TTLS：EAP TLS 需要服务器与客户端证书，而 EAP TTLS 的客户端证书可选。 本节说明把 DragonFly 系统连接到现有无线网络的基本步骤。如果需要，下一节会详细介绍。 使用 DPorts 中的 WPA Supplicant { 使用 dports 中的 wpa supplicant} DragonFly 基本系统自带 WPA Supplicant，但它是较旧的版本（2.1），不会再更新。撰写本文时，DPorts 中的 WPA Supplicant 版本是 2.4。不过基本系统版本可以作为后备。 选项 1：从二进制软件包安装 WPA Supplicant { 选项 1 从二进制软件包安装 wpa supplicant} pkg install wpa supplicant 选项 2：从源码构建 WPA Supplicant { 选项 2 从源码构建 wpa supplicant} 假设 DPorts 已安装且为最新： cd /usr/dports/security/wpa supplicant make clean ; make install 更新 /etc/rc.conf { 更新 etc rc conf} 要在基本系统版本之上使用新的 WPA Supplic\n无线网络快速入门 {#无线网络快速入门}\n使用 DPorts 中的 WPA Supplicant {#使用-dports-中的-wpa-supplicant}\n选项 1：从二进制软件包安装 WPA Supplicant {#选项-1-从二进制软件包安装-wpa-supplicant}\n选项 2：从源码构建 WPA Supplicant {#选项-2-从源码构建-wpa-supplicant}\n更新 /etc/rc.conf {#更新-etc-rc-conf}\n凭据 {#凭据}\n无线网卡 {#无线网卡}\nPOLA 违背 {#pola-违背}\n配置 WPA Supplicant {#配置-wpa-supplicant}\n配置 RC 初始化 {#配置-rc-初始化}\n启动无线服务 {#启动无线服务}\n完整版 {#完整版}\n无线网络基础 {#无线网络基础}\n基本设置 {#基本设置}\n内核配置 {#内核配置}\n基础设施模式 {#基础设施模式}\n如何查找接入点 {#如何查找接入点}\n基本设置 {#基本设置-1}\n选择接入点 {#选择接入点}\n认证 {#认证}\n通过 DHCP 获取 IP 地址 {#通过-dhcp-获取-ip-地址}\n静态 IP 地址 {#静态-ip-地址}\nWPA {#wpa}\nWPA-PSK {#wpa-psk}\n使用 EAP-TLS 的 WPA {#使用-eap-tls-的-wpa}\n使用 EAP-TTLS 的 WPA {#使用-eap-ttls-的-wpa}\n使用 EAP-PEAP 的 WPA {#使用-eap-peap-的-wpa}\nWEP {#wep}\nAd-hoc 模式 {#ad-hoc-模式}\nDragonFly 主机接入点 {#dragonfly-主机接入点}\n基本设置 {#基本设置-2}\n无认证或加密的基于主机的接入点 {#无认证或加密的基于主机的接入点}\nWPA 主机接入点 {#wpa-主机接入点}\nWPA-PSK {#wpa-psk-1}\nWEP 主机接入点 {#wep-主机接入点}\n同时使用有线与无线连接 {#同时使用有线与无线连接}\n故障排查 {#故障排查}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 无线网络快速入门 {#无线网络快速入门}

> **译者注：** 原文该段第一句误将 EAP-TLS 写作 EAP-TTLS：EAP-TLS 需要服务器与客户端证书，而 EAP-TTLS 的客户端证书可选。

本节说明把 DragonFly 系统连接到现有无线网络的基本步骤。如果需要，下一节会详细介绍。

## 使用 DPorts 中的 WPA Supplicant {#使用-dports-中的-wpa-supplicant}

DragonFly 基本系统自带 WPA Supplicant，但它是较旧的版本（2.1），不会再更新。撰写本文时，DPorts 中的 WPA Supplicant 版本是 2.4。不过基本系统版本可以作为后备。

### 选项 1：从二进制软件包安装 WPA Supplicant {#选项-1-从二进制软件包安装-wpa-supplicant}

    > pkg install wpa_supplicant

### 选项 2：从源码构建 WPA Supplicant {#选项-2-从源码构建-wpa-supplicant}

假设 DPorts 已安装且为最新：

    > cd /usr/dports/security/wpa_supplicant
    > make clean ; make install

### 更新 /etc/rc.conf {#更新-etc-rc-conf}

要在基本系统版本之上使用新的 WPA Supplicant，必须在 rc.conf 中配置它。在默认位置的系统上，以下操作可以完成：

    > echo wpa_supplicant_program="/usr/local/sbin/wpa_supplicant" >> /etc/rc.conf

## 凭据 {#凭据}

从网络管理员处获取无线网络的 SSID（服务集标识符）与 PSK（预共享密钥）。

## 无线网卡 {#无线网卡}

识别无线网卡。DragonFly GENERIC 内核包含许多常见无线网卡的驱动。如果无线网卡属于这些型号之一，它会显示在 ifconfig(8) 的输出中：

    > ifconfig | grep -B3 -i wireless

如果未列出无线网卡，可能需要额外的内核模块，或者该型号不受 DragonFly 支持。本例显示 Ralink ral0 无线网卡。

#### POLA 违背 {#pola-违背}

最近，纯 wlan 设备不再由 ifconfig 列出，而是需要 sysctl 才能列出。如果 ifconfig 不成功，请尝试：

    > sysctl net.wlan.devices

希望接口会在这里列出。如果你在这里也找不到无线设备，有两种变通方法可以连接网络：要么改用以太网（通常更快、更易配置，但当然有有线的缺点），要么购买由受支持 WLAN 设备驱动的 USB 无线网卡，例如 URTWN(4)——它们非常便宜、节能且小巧。手册中（目前）还没有受支持 WLAN 设备的完整列表，但输入 *apropos wireless \| more* 应该能帮你找到方向。另一种选择是向 IRC 频道的工作人员寻求建议。

## 配置 WPA Supplicant {#配置-wpa-supplicant}

把该网络的条目添加到 */etc/wpa_supplicant.conf*。如果文件不存在，请创建它。把 *myssid* 与 *mypsk* 替换为网络管理员提供的 SSID 与 PSK。

    network={
        ssid="myssid"
        psk="mypsk"
    }

## 配置 RC 初始化 {#配置-rc-初始化}

向 */etc/rc.conf* 添加条目，以便在启动时配置网络：

    wlans_ral0="wlan0"
    ifconfig_wlan0="WPA DHCP"

## 启动无线服务 {#启动无线服务}

重启计算机，或重启网络服务以连接到网络：

    > service netif restart

## 完整版 {#完整版}

### 无线网络基础 {#无线网络基础}

\[ 厚颜无耻地抄袭自 Loader、Marc Fonvieille、Murray Stokely 与 FreeBSD Handbook \]

大多数无线网络基于 IEEE® 802.11 标准。基本无线网络由多个站点组成，站点使用在 2.4GHz 或 5GHz 频段广播的无线电通信，不过这因地区而异，并且也在变化，以支持 2.3GHz 与 4.9GHz 范围。

802.11 网络以两种方式组织。在基础设施模式中，一个站点充当主站，所有其他站点关联到它；该网络称为 BSS，主站称为接入点（AP）。在 BSS 中，所有通信都经过 AP；即使一个站点想与另一个无线站点通信，消息也必须经过 AP。第二种网络形式没有主站，站点直接通信。这种网络称为 IBSS，通常称为 ad-hoc 网络。

802.11 网络最初使用 IEEE® 802.11 与 802.11b 标准定义的协议部署在 2.4GHz 频段。这些规范包括工作频率与 MAC 层特性，包括帧格式与传输速率，因为通信可以以各种速率进行。后来，802.11a 标准定义了 5GHz 频段的操作，包括不同的信号机制与更高的传输速率。再后来，802.11g 标准定义了在 2.4GHz 频段使用 802.11a 信号与传输机制的方式，以向后兼容 802.11b 网络。

与底层传输技术分开，802.11 网络有各种安全机制。最初的 802.11 规范定义了一种称为 WEP 的简单安全协议。该协议使用固定预共享密钥与 RC4 密码算法来编码网络上传输的数据。站点必须就固定密钥达成一致才能通信。该方案已被证明很容易破解，现在很少使用，除非是为了阻止临时用户加入网络。当前的安全实践由 IEEE® 802.11i 规范给出，它定义了新的密码算法以及一种额外协议，用于向接入点认证站点并交换数据通信密钥。密码密钥会定期刷新，并有检测与反制入侵尝试的机制。无线网络中常用的另一种安全协议规范称为 WPA，它是 802.11i 的前身。WPA 规定了 802.11i 中要求的一个子集，设计用于传统硬件。具体来说，WPA 只要求源自原始 WEP 密码的 TKIP 密码。802.11i 允许使用 TKIP，但也要求支持更强的密码 AES-CCM 来加密数据。WPA 中不要求 AES 密码，因为它在传统硬件上实现被认为计算成本太高。

另一个需要了解的标准是 802.11e。它定义了在 802.11 网络中部署多媒体应用（例如流式视频与 IP 语音（VoIP））的协议。与 802.11i 一样，802.11e 也有一个前身规范，称为 WME（后来更名为 WMM），由行业团体定义为 802.11e 的子集，可在等待 802.11e 最终批准期间立即部署，以启用多媒体应用。就 802.11e 与 WME/WMM 而言，最重要的是它们通过服务质量（QoS）协议与增强的媒体访问协议，在无线网络上启用优先流量。正确实现这些协议，就能实现高速数据突发与优先流量流。

DragonFly 支持使用 802.11a、802.11b 与 802.11g 运行的网络。同样支持 WPA 与 802.11i 安全协议（与 11a、11b、11g 中的任何一种配合），并且对有限的一组无线设备支持 WME/WMM 协议要求的 QoS 与流量优先级。

### 基本设置 {#基本设置}

#### 内核配置 {#内核配置}

在 GENERIC 内核中，所有受支持的无线设备默认编译进内核。正常情况下无需做任何事。不过，自定义内核可能在配置中把所有设备都注释掉了，此时需要加载模块才能获得无线支持。

最常用的无线设备是使用 Atheros 部件的设备，这里以它们为例。这些设备由 ath(4) 支持，需要把以下行加入 /boot/loader.conf：

    if_ath_load="YES"

Atheros 驱动分为三个独立部分：驱动（ath(4)）、处理芯片特定功能的硬件支持层（ath_hal(4)），以及选择帧传输速率的算法。当这些支持以内核模块加载时，任何依赖都会自动处理。要加载其他类型无线设备的支持，请指定该设备的模块。以下示例用于基于 Intersil Prism 部件的设备（wi(4) 驱动）：

    if_wi_load="YES"

此外，必须加载实现所用安全协议密码支持的模块。这些模块打算由 wlan(4) 模块按需动态加载，但目前必须手动配置。可用模块有：wlan_wep(4)、wlan_ccmp(4) 与 wlan_tkip(4)。wlan_ccmp(4) 与 wlan_tkip(4) 驱动仅在使用 WPA 或 802.11i 安全协议时需要。如果网络不使用加密，则不需要 wlan_wep(4) 支持。要在启动时加载这些模块，请把以下行加入 /boot/loader.conf：

    wlan_wep_load="YES"
    wlan_ccmp_load="YES"
    wlan_tkip_load="YES"

把这些信息加入 /boot/loader.conf 后，重启 DragonFly 机器。或者用 kldload(8) 手动加载模块。无线设备的信息应出现在启动消息中，类似：

    ath0: <Atheros 5212> mem 0x88000000-0x8800ffff irq 11 at device 0.0 on cardbus1
    ath0: [ITHREAD]
    ath0: AR2413 mac 7.9 RF2413 phy 4.5

### 基础设施模式 {#基础设施模式}

基础设施（BSS）模式是通常使用的模式。在该模式下，若干无线接入点连接到有线网络。每个无线网络都有自己的名称，称为 SSID。无线客户端连接到无线接入点。

#### 如何查找接入点 {#如何查找接入点}

要扫描可用网络，请使用 ifconfig(8)。该请求可能需要片刻才能完成，因为系统需要切换到每个可用无线频率并探测可用接入点。只有超级用户才能发起扫描：

    > ifconfig wlan0 create wlandev ath0
    > ifconfig wlan0 up scan
    SSID/MESH ID    BSSID              CHAN RATE   S:N     INT CAPS
    dlinkap         00:13:46:49:41:76   11   54M -90:96   100 EPS  WPA WME
    dragonap        00:11:95:c3:0d:ac    1   54M -83:96   100 EPS  WPA

注意：接口必须先启动才能扫描。后续扫描请求不需要再次把接口标记为启动。

扫描请求的输出列出找到的每个 BSS/IBSS 网络。除列出网络名称（SSID）外，输出还显示 BSSID，即接入点的 MAC 地址。CAPS 字段标识每个网络的类型以及在该处运行的站点能力：

| 代码 | 站点能力代码含义 |
| --- | --- |
| E | 扩展服务集（ESS）。表示该站点属于基础设施网络而非 IBSS/ad-hoc 网络。 |
| I | IBSS/ad-hoc 网络。表示该站点属于 ad-hoc 网络而非 ESS 网络。 |
| P | 隐私。BSS 内交换的所有数据帧都需要使用 WEP、TKIP 或 AES-CCMP 等密码手段加密。 |
| S | 短前导码。表示网络使用 802.11b High Rate/DSSS PHY 中定义的短前导码，并使用 56 位同步字段，而不是长前导码模式下的 128 位字段。 |
| s | 短时隙。表示 802.11g 网络使用短时隙，因为不存在传统（802.11b）站点。 |

也可以用以下命令显示当前已知网络列表：

    > ifconfig wlan0 list scan

该信息可能由网卡自动更新，或通过扫描请求手动更新。旧数据会自动从缓存中移除，因此除非进行更多扫描，列表可能随时间缩小。

#### 基本设置 {#基本设置-1}

本节提供一个简单示例，说明如何让无线网卡在 DragonFly 中无需加密工作。熟悉这些概念后，强烈建议使用 WPA 设置无线网络。

配置无线网络有三个基本步骤：选择接入点、认证站点、配置 IP 地址。以下各节讨论每一步。

##### 选择接入点 {#选择接入点}

大多数时候，让系统使用内置启发式方法选择接入点就足够了。当接口被标记为启动或列在 */etc/rc.conf* 中时，这是默认行为：

    wlans_ath0="wlan0"
    ifconfig_wlan0="DHCP"

如果有多个接入点，可以通过 SSID 选择特定一个：

    wlans_ath0="wlan0"
    ifconfig_wlan0="ssid your_ssid_here DHCP"

在有多个具有相同 SSID 的接入点的环境中（这通常是为了简化漫游），可能需要关联到某个特定设备。此时可以指定接入点的 BSSID，带或不带 SSID：

    wlans_ath0="wlan0"
    ifconfig_wlan0="ssid your_ssid_here bssid xx:xx:xx:xx:xx:xx DHCP"

还有其他方式限制接入点选择，例如限制系统扫描的频率集合。对于多频无线网卡，这可能有用，因为扫描所有可能信道可能很耗时。要把操作限制在特定频段，请使用 mode 参数：

    wlans_ath0="wlan0"
    ifconfig_wlan0="mode 11g ssid your_ssid_here DHCP"

该示例会强制网卡在 802.11g 下工作，而 802.11g 只为 2.4GHz 频率定义，因此不会考虑任何 5GHz 信道。也可以通过 channel 参数把操作锁定到某个特定频率，或使用 chanlist 参数指定扫描信道列表。关于这些参数的更多信息见 ifconfig(8)。

##### 认证 {#认证}

选择接入点后，站点需要先认证才能传递数据。认证可以通过多种方式进行。最常见的方案是开放认证，允许任何站点加入网络并通信。首次设置无线网络时，这是用于测试的认证方式。其他方案要求在数据流量流动之前完成密码握手，可能使用预共享密钥或秘密，或涉及 RADIUS 等后端服务的更复杂方案。开放认证是默认设置。次常见的设置是 WPA-PSK，也称为 WPA Personal。

*注意*：如果使用 Apple® AirPort® Extreme 基站作为接入点，需要配置共享密钥认证以及 WEP 密钥。可以在 */etc/rc.conf* 中配置，或使用 wpa_supplicant(8)。对于单个 AirPort® 基站，可以这样配置访问：

    wlans_ath0="wlan0"
    ifconfig_wlan0="authmode shared wepmode on weptxkey 1 wepkey 01234567 DHCP"

一般来说，应避免共享密钥认证，因为它以高度受限的方式使用 WEP 密钥材料，使密钥更容易被破解。如果必须为兼容传统设备而使用 WEP，最好使用开放认证配合 WEP。

##### 通过 DHCP 获取 IP 地址 {#通过-dhcp-获取-ip-地址}

选择接入点并设置认证参数后，必须获得 IP 地址才能通信。大多数时候，IP 地址通过 DHCP 获得。为此，编辑 */etc/rc.conf*，把 DHCP 加入该设备的配置：

    wlans_ath0="wlan0"
    ifconfig_wlan0="DHCP"

现在无线接口已准备好启动：

    > service netif start

接口运行后，使用 ifconfig(8) 查看接口 ath0 的状态：

    > ifconfig wlan0
    wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
            ether 00:11:95:d5:43:62
            inet 192.168.1.100 netmask 0xffffff00 broadcast 192.168.1.255
            media: IEEE 802.11 Wireless Ethernet OFDM/54Mbps mode 11g
            status: associated
            ssid dlinkap channel 11 (2462 Mhz 11g) bssid 00:13:46:49:41:76
            country US ecm authmode OPEN privacy OFF txpower 21.5 bmiss 7
            scanvalid 60 bgscan bgscanintvl 300 bgscanidle 250 roam:rssi 7
            roam:rate 5 protmode CTS wme burst

*status: associated* 行表示已连接到无线网络。bssid *00:13:46:49:41:76* 是接入点的 MAC 地址，authmode OPEN 表示通信未加密。

##### 静态 IP 地址 {#静态-ip-地址}

如果无法从 DHCP 服务器获得 IP 地址，请设置固定 IP 地址。用地址信息替换上面显示的 DHCP 关键字。务必保留选择接入点的任何其他参数：

    wlans_ath0="wlan0"
    ifconfig_wlan0="inet 192.168.1.100 netmask 255.255.255.0 ssid your_ssid_here"

#### WPA {#wpa}

Wi-Fi 保护访问（WPA）是与 802.11 网络一起使用的安全协议，用于解决缺乏适当认证与 WEP 弱点的问题。WPA 利用 802.1X 认证协议，并使用几种密码之一代替 WEP 来保证数据完整性。WPA 唯一要求的密码是临时密钥完整性协议（TKIP）。TKIP 通过添加完整性检查、篡改检测以及响应检测到的入侵的措施，扩展了 WEP 使用的基本 RC4 密码。TKIP 设计为只需软件修改即可在传统硬件上工作。它代表一种改进安全性但仍不能完全免疫攻击的折中。WPA 还指定 AES-CCMP 密码作为 TKIP 的替代，并在可能时优先使用。对于该规范，通常使用 WPA2 或 RSN 这一术语。

WPA 定义认证与加密协议。认证最常通过两种技术之一完成：通过 802.1X 与 RADIUS 等后端认证服务，或通过站点与接入点之间使用预共享秘密的最少握手。前者通常称为 WPA Enterprise，后者称为 WPA Personal。由于大多数人不会为无线网络设置 RADIUS 后端服务器，WPA-PSK 是迄今为止最常见的 WPA 配置。

无线连接的控制以及与服务器的密钥协商或认证通过 wpa_supplicant(8) 完成。该程序需要配置文件 */etc/wpa_supplicant.conf* 才能运行。关于该文件的更多信息见 wpa_supplicant.conf(5)。

##### WPA-PSK {#wpa-psk}

WPA-PSK（也称为 WPA Personal）基于预共享密钥（PSK），该密钥由给定密码生成，并用作无线网络中的主密钥。这意味着每个无线用户都共享同一密钥。WPA-PSK 适用于无法或不需要使用认证服务器的小型网络。

第一步是用网络的 SSID 与预共享密钥配置 */etc/wpa_supplicant.conf*：

    network={
      ssid="dragonap"
      psk="dragonmall"
    }

然后，在 */etc/rc.conf* 中指明无线设备配置将使用 WPA，IP 地址将通过 DHCP 获得：

    wlans_ath0="wlan0"
    ifconfig_wlan0="WPA DHCP"

然后启动接口：

    > service netif start
    Starting wpa_supplicant.
    DHCPDISCOVER on wlan0 to 255.255.255.255 port 67 interval 5
    DHCPDISCOVER on wlan0 to 255.255.255.255 port 67 interval 6
    DHCPOFFER from 192.168.0.1
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67
    DHCPACK from 192.168.0.1
    bound to 192.168.0.254 -- renewal in 300 seconds.
    wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.254 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet OFDM/36Mbps mode 11g
          status: associated
          ssid dragonap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode WPA2/802.11i privacy ON deftxkey UNDEF
          AES-CCM 3:128-bit txpower 21.5 bmiss 7 scanvalid 450 bgscan
          bgscanintvl 300 bgscanidle 250 roam:rssi 7 roam:rate 5 protmode CTS
          wme burst roaming MANUAL

或者，尝试使用 */etc/wpa_supplicant.conf* 中的信息手动配置接口：

    > wpa_supplicant -i wlan0 -c /etc/wpa_supplicant.conf
    Trying to associate with 00:11:95:c3:0d:ac (SSID='dragonap' freq=2412 MHz)
    Associated with 00:11:95:c3:0d:ac
    WPA: Key negotiation completed with 00:11:95:c3:0d:ac [PTK=CCMP GTK=CCMP]
    CTRL-EVENT-CONNECTED - Connection to 00:11:95:c3:0d:ac completed (auth) [id=0 id_str=]

下一步是启动 dhclient(8)，从 DHCP 服务器获取 IP 地址：

    > dhclient wlan0
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67
    DHCPACK from 192.168.0.1
    bound to 192.168.0.254 -- renewal in 300 seconds.
    > ifconfig wlan0
    wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.254 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet OFDM/36Mbps mode 11g
          status: associated
          ssid dragonap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode WPA2/802.11i privacy ON deftxkey UNDEF
          AES-CCM 3:128-bit txpower 21.5 bmiss 7 scanvalid 450 bgscan
          bgscanintvl 300 bgscanidle 250 roam:rssi 7 roam:rate 5 protmode CTS
          wme burst roaming MANUAL

*注意*：如果 */etc/rc.conf* 中有 `ifconfig_wlan0="DHCP"` 条目，wpa_supplicant(8) 关联到接入点后会自动启动 dhclient(8)。

如果无法或不需要使用 DHCP，请在 wpa_supplicant(8) 认证站点后设置静态 IP 地址：

    > ifconfig wlan0 inet 192.168.0.100 netmask 255.255.255.0
    > ifconfig wlan0
    wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.100 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet OFDM/36Mbps mode 11g
          status: associated
          ssid dragonap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode WPA2/802.11i privacy ON deftxkey UNDEF
          AES-CCM 3:128-bit txpower 21.5 bmiss 7 scanvalid 450 bgscan
          bgscanintvl 300 bgscanidle 250 roam:rssi 7 roam:rate 5 protmode CTS
          wme burst roaming MANUAL

不使用 DHCP 时，还必须手动设置默认网关与名称服务器：

    > route add default your_default_router
    > echo "nameserver your_DNS_server" >> /etc/resolv.conf

##### 使用 EAP-TLS 的 WPA {#使用-eap-tls-的-wpa}

使用 WPA 的第二种方式是配合 802.1X 后端认证服务器。此时 WPA 称为 WPA Enterprise，以区别于安全性较低的 WPA Personal。WPA Enterprise 中的认证基于可扩展认证协议（EAP）。

EAP 本身不带加密方法。相反，EAP 嵌入在加密隧道内。EAP 认证方法很多，但最常见的是 EAP-TLS、EAP-TTLS 与 EAP-PEAP。

使用传输层安全性的 EAP（EAP-TLS）是一种受良好支持的无线认证协议，因为它是第一个获得 Wi-Fi 联盟认证的 EAP 方法。EAP-TLS 需要三个证书才能运行：安装在所有机器上的证书颁发机构（CA）证书、认证服务器的服务器证书，以及每个无线客户端的一个客户端证书。在该 EAP 方法中，认证服务器与无线客户端都通过出示各自证书相互认证，然后验证这些证书是否由组织 CA 签名。

和之前一样，配置通过 */etc/wpa_supplicant.conf* 完成：

    network={
      ssid="dragonap"                         [1]
      proto=RSN                                [2]
      key_mgmt=WPA-EAP                         [3]
      eap=TLS                                  [4]
      identity="loader"                        [5]
      ca_cert="/etc/certs/cacert.pem"          [6]
      client_cert="/etc/certs/clientcert.pem"  [7]
      private_key="/etc/certs/clientkey.pem"   [8]
      private_key_passwd="dragonmallclient"    [9]
    }

1.  该字段表示网络名称（SSID）。
2.  本示例使用 RSN IEEE® 802.11i 协议，也称为 WPA2。
3.  key_mgmt 行指明使用的密钥管理协议。本示例中是使用 EAP 认证的 WPA。
4.  该字段表示连接使用的 EAP 方法。
5.  identity 字段包含 EAP 的身份字符串。
6.  ca_cert 字段表示 CA 证书文件的路径名。该文件用于验证服务器证书。
7.  client_cert 行给出客户端证书文件的路径名。该证书对网络中每个无线客户端都是唯一的。
8.  private_key 字段是客户端证书私钥文件的路径名。
9.  private_key_passwd 字段包含私钥的口令。

然后，把以下行加入 */etc/rc.conf*：

    wlans_ath0="wlan0"
    ifconfig_wlan0="WPA DHCP"

下一步是启动接口：

    > service netif start
    Starting wpa_supplicant.
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 7
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 15
    DHCPACK from 192.168.0.20
    bound to 192.168.0.254 -- renewal in 300 seconds.
    wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.254 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet DS/11Mbps mode 11g
          status: associated
          ssid dragonap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode WPA2/802.11i privacy ON deftxkey UNDEF
          AES-CCM 3:128-bit txpower 21.5 bmiss 7 scanvalid 450 bgscan
          bgscanintvl 300 bgscanidle 250 roam:rssi 7 roam:rate 5 protmode CTS
          wme burst roaming MANUAL

也可以使用 wpa_supplicant(8) 与 ifconfig(8) 手动启动接口。

##### 使用 EAP-TTLS 的 WPA {#使用-eap-ttls-的-wpa}

使用 EAP-TTLS 时，认证服务器与客户端都需要证书。使用 EAP-TTLS 时，客户端证书是可选的。该方法类似于 Web 服务器，即使访问者没有客户端证书也能创建安全 SSL 隧道。EAP-TTLS 使用加密 TLS 隧道安全传输认证数据。

可以把所需配置加入 /etc/wpa_supplicant.conf：

    network={
      ssid="dragonap"
      proto=RSN
      key_mgmt=WPA-EAP
      eap=TTLS                         [1]
      identity="test"                  [2]
      password="test"                  [3]
      ca_cert="/etc/certs/cacert.pem"  [4]
      phase2="auth=MD5"                [5]
    }

1.  该字段指定连接使用的 EAP 方法。
2.  identity 字段包含加密 TLS 隧道内 EAP 认证的身份字符串。
3.  password 字段包含 EAP 认证的口令。
4.  ca_cert 字段表示 CA 证书文件的路径名。该文件用于验证服务器证书。
5.  该字段指定加密 TLS 隧道中使用的认证方法。本示例使用带 MD5-Challenge 的 EAP。“内部认证”阶段通常称为“phase2”。

接下来，把以下行加入 */etc/rc.conf*：

    wlans_ath0="wlan0"
    ifconfig_wlan0="WPA DHCP"

下一步是启动接口：

    > service netif start
    Starting wpa_supplicant.
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 7
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 15
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 21
    DHCPACK from 192.168.0.20
    bound to 192.168.0.254 -- renewal in 300 seconds.
    wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.254 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet DS/11Mbps mode 11g
          status: associated
          ssid dragonap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode WPA2/802.11i privacy ON deftxkey UNDEF
          AES-CCM 3:128-bit txpower 21.5 bmiss 7 scanvalid 450 bgscan
          bgscanintvl 300 bgscanidle 250 roam:rssi 7 roam:rate 5 protmode CTS
          wme burst roaming MANUAL

##### 使用 EAP-PEAP 的 WPA {#使用-eap-peap-的-wpa}

*注意*：PEAPv0/EAP-MSCHAPv2 是最常见的 PEAP 方法。本章中，PEAP 一词用于指代该方法。

受保护 EAP（PEAP）设计为 EAP-TTLS 的替代方案，是 EAP-TLS 之后最常用的 EAP 标准。在混合操作系统的网络中，PEAP 应是 EAP-TLS 之后支持最广的标准。

PEAP 与 EAP-TTLS 类似，它使用服务器端证书，在客户端与认证服务器之间创建加密 TLS 隧道来认证客户端，保护随后的认证信息交换。PEAP 认证与 EAP-TTLS 的不同之处在于，它以明文广播用户名，只有密码在加密 TLS 隧道中发送。EAP-TTLS 会把用户名与密码都放入 TLS 隧道。

把以下行加入 */etc/wpa_supplicant.conf* 以配置 EAP-PEAP 相关设置：

    network={
      ssid="dragonap"
      proto=RSN
      key_mgmt=WPA-EAP
      eap=PEAP                          [1]
      identity="test"                   [2]
      password="test"                   [3]
      ca_cert="/etc/certs/cacert.pem"   [4]
      phase1="peaplabel=0"              [5]
      phase2="auth=MSCHAPV2"            [6]
    }

1.  该字段指定连接使用的 EAP 方法。
2.  identity 字段包含加密 TLS 隧道内 EAP 认证的身份字符串。
3.  password 字段包含 EAP 认证的口令。
4.  ca_cert 字段表示 CA 证书文件的路径名。该文件用于验证服务器证书。
5.  该字段包含认证第一阶段（TLS 隧道）的参数。根据所用认证服务器，指定认证的特定标签。大多数时候标签是“client EAP encryption”，通过 peaplabel=0 设置。更多信息见 wpa_supplicant.conf(5)。
6.  该字段指定加密 TLS 隧道中使用的认证协议。对于 PEAP，为 auth=MSCHAPV2。

把以下内容加入 */etc/rc.conf*：

    wlans_ath0="wlan0"
    ifconfig_wlan0="WPA DHCP"

然后启动接口：

    > service netif start
    Starting wpa_supplicant.
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 7
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 15
    DHCPREQUEST on wlan0 to 255.255.255.255 port 67 interval 21
    DHCPACK from 192.168.0.20
    bound to 192.168.0.254 -- renewal in 300 seconds.
    wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.254 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet DS/11Mbps mode 11g
          status: associated
          ssid dragonap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode WPA2/802.11i privacy ON deftxkey UNDEF
          AES-CCM 3:128-bit txpower 21.5 bmiss 7 scanvalid 450 bgscan
          bgscanintvl 300 bgscanidle 250 roam:rssi 7 roam:rate 5 protmode CTS
          wme burst roaming MANUAL

#### WEP {#wep}

有线等效保密（WEP）是原始 802.11 标准的一部分。它没有认证机制，只有一种容易被破解的弱访问控制。

可以使用 ifconfig(8) 设置 WEP：

    > ifconfig wlan0 create wlandev ath0
    > ifconfig wlan0 inet 192.168.1.100 netmask 255.255.255.0 \
      ssid my_net wepmode on weptxkey 3 wepkey 3:0x3456789012

- *weptxkey* 指定传输中使用哪个 WEP 密钥。本示例使用第三个密钥。这必须与接入点上的设置匹配。如果不确定接入点使用哪个密钥，可为此值尝试 1（第一个密钥）。
- *wepkey* 选择其中一个 WEP 密钥。格式应为 *index:key*。默认使用密钥 1；只有使用第一个密钥以外的密钥时才需要设置索引。

*注意*：把 0x3456789012 替换为接入点上配置使用的密钥。

更多信息请参阅 ifconfig(8)。

wpa_supplicant(8) 设施可用于配置使用 WEP 的无线接口。上面的示例可以通过把以下行加入 */etc/wpa_supplicant.conf* 来设置：

    network={
      ssid="my_net"
      key_mgmt=NONE
      wep_key3=3456789012
      wep_tx_keyidx=3
    }

然后：

    > wpa_supplicant -i wlan0 -c /etc/wpa_supplicant.conf
    Trying to associate with 00:13:46:49:41:76 (SSID='dlinkap' freq=2437 MHz)
    Associated with 00:13:46:49:41:76

### Ad-hoc 模式 {#ad-hoc-模式}

IBSS 模式（也称为 ad-hoc 模式）设计用于点对点连接。例如，要在机器 *A* 与 *B* 之间建立 ad-hoc 网络，请选择两个 IP 地址与一个 SSID。

在 *A* 上：

    > ifconfig wlan0 create wlandev ath0 wlanmode adhoc
    > ifconfig wlan0 inet 192.168.0.1 netmask 255.255.255.0 ssid dragonap
    > ifconfig wlan0
      wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> metric 0 mtu 1500
          ether 00:11:95:c3:0d:ac
          inet 192.168.0.1 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet autoselect mode 11g <adhoc>
          status: running
          ssid dragonap channel 2 (2417 Mhz 11g) bssid 02:11:95:c3:0d:ac
          country US ecm authmode OPEN privacy OFF txpower 21.5 scanvalid 60
          protmode CTS wme burst

*adhoc* 参数表示接口在 IBSS 模式下运行。

*B* 现在应该能够检测到 *A*：

    > ifconfig wlan0 create wlandev ath0 wlanmode adhoc
    > ifconfig wlan0 up scan
      SSID/MESH ID    BSSID              CHAN RATE   S:N     INT CAPS
      dragonap       02:11:95:c3:0d:ac    2   54M -64:-96  100 IS   WME

输出中的 *I* 确认 *A* 处于 ad-hoc 模式。现在用不同的 IP 地址配置 *B*：

    > ifconfig wlan0 inet 192.168.0.2 netmask 255.255.255.0 ssid dragonap
    > ifconfig wlan0
      wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> metric 0 mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.2 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet autoselect mode 11g <adhoc>
          status: running
          ssid dragonap channel 2 (2417 Mhz 11g) bssid 02:11:95:c3:0d:ac
          country US ecm authmode OPEN privacy OFF txpower 21.5 scanvalid 60
          protmode CTS wme burst

*A* 与 *B* 现在都准备好交换信息。

### DragonFly 主机接入点 {#dragonfly-主机接入点}

DragonFly BSD 可以充当接入点（AP），从而无需购买硬件 AP 或运行 ad-hoc 网络。当 DragonFly 机器充当通往其他网络（例如互联网）的网关时，这尤其有用。

#### 基本设置 {#基本设置-2}

在把 DragonFly 机器配置为 AP 之前，内核必须配置无线网卡所需的网络支持以及所用安全协议。更多细节见“基本设置”。

*注意*：用于 Windows® 驱动的 NDIS 驱动包装器目前不支持 AP 操作。只有原生 DragonFly 无线驱动支持 AP 模式。

加载无线网络支持后，检查无线设备是否支持基于主机的接入点模式，也称为 hostap 模式：

    > ifconfig wlan0 create wlandev ath0
    > ifconfig wlan0 list caps
    drivercaps=6f85edc1<STA,FF,TURBOP,IBSS,HOSTAP,AHDEMO,TXPMGT,SHSLOT,SHPREAMBLE,MONITOR,MBSS,WPA1,WPA2,BURST,WME,WDS,BGSCAN,TXFRAG>
    cryptocaps=1f<WEP,TKIP,AES,AES_CCM,TKIPMIC>

该输出显示网卡能力。HOSTAP 一词确认该无线网卡可以充当 AP。还列出了各种受支持的密码：WEP、TKIP 与 AES。该信息表明 AP 上可以使用哪些安全协议。

无线设备只能在创建网络伪设备时进入 hostap 模式，因此必须先销毁先前创建的设备：

    > ifconfig wlan0 destroy

然后在设置其他参数之前，用正确选项重新生成：

    > ifconfig wlan0 create wlandev ath0 wlanmode hostap
    > ifconfig wlan0 inet 192.168.0.1 netmask 255.255.255.0 ssid dragonap mode 11g channel 1

再次使用 ifconfig(8) 查看 wlan0 接口状态：

    > ifconfig wlan0
      wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> metric 0 mtu 1500
          ether 00:11:95:c3:0d:ac
          inet 192.168.0.1 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet autoselect mode 11g <hostap>
          status: running
          ssid dragonap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode OPEN privacy OFF txpower 21.5 scanvalid 60
          protmode CTS wme burst dtimperiod 1 -dfs

hostap 参数表示接口在基于主机的接入点模式下运行。

可以通过把以下行加入 */etc/rc.conf* 在启动时自动完成接口配置：

    wlans_ath0="wlan0"
    create_args_wlan0="wlanmode hostap"
    ifconfig_wlan0="inet 192.168.0.1 netmask 255.255.255.0 ssid dragonap mode 11g channel 1"

#### 无认证或加密的基于主机的接入点 {#无认证或加密的基于主机的接入点}

虽然不建议运行没有任何认证或加密的 AP，但这是检查 AP 是否工作的简单方法。该配置对调试客户端问题也很重要。

配置 AP 后，从另一台无线机器发起扫描以查找 AP：

    > ifconfig wlan0 create wlandev ath0
    > ifconfig wlan0 up scan
    SSID/MESH ID    BSSID              CHAN RATE   S:N     INT CAPS
    dragonap        00:11:95:c3:0d:ac    1   54M -66:-96  100 ES   WME

客户端机器找到 AP，并可以关联到它：

    > ifconfig wlan0 inet 192.168.0.2 netmask 255.255.255.0 ssid dragonap
    > ifconfig wlan0
      wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> metric 0 mtu 1500
          ether 00:11:95:d5:43:62
          inet 192.168.0.2 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet OFDM/54Mbps mode 11g
          status: associated
          ssid dragonfap channel 1 (2412 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode OPEN privacy OFF txpower 21.5 bmiss 7
          scanvalid 60 bgscan bgscanintvl 300 bgscanidle 250 roam:rssi 7
          roam:rate 5 protmode CTS wme burst

#### WPA 主机接入点 {#wpa-主机接入点}

本节重点介绍使用 WPA 安全协议设置 DragonFly AP。关于 WPA 以及配置基于 WPA 的无线客户端的更多细节，见“WPA”一节。

hostapd(8) 守护进程用于处理启用 WPA 的 AP 上的客户端认证与密钥管理。

以下配置操作在充当 AP 的 DragonFly 机器上执行。AP 正常工作后，应通过在 */etc/rc.conf* 中的以下行在启动时自动启用 hostapd(8)：

    hostapd_enable="YES"

在尝试配置 hostapd(8) 之前，先配置基本设置。

##### WPA-PSK {#wpa-psk-1}

WPA-PSK 适用于无法或不需要使用后端认证服务器的小型网络。

配置在 */etc/hostapd.conf* 中完成：

    interface=wlan0                   [1]
    debug=1                           [2]
    ctrl_interface=/var/run/hostapd   [3]
    ctrl_interface_group=wheel        [4]
    ssid=dragonap                     [5]
    wpa=1                             [6]
    wpa_passphrase=dragonmall         [7]
    wpa_key_mgmt=WPA-PSK              [8]
    wpa_pairwise=CCMP TKIP            [9]

1.  该字段表示 AP 使用的无线接口。
2.  该字段设置 hostapd(8) 执行期间的详细程度。值 1 表示最低级别。
3.  ctrl_interface 字段给出 hostapd(8) 用于存储域套接字文件的目录路径名，这些文件用于与 hostapd_cli(8) 等外部程序通信。本示例使用默认值。
4.  ctrl_interface_group 行设置允许访问控制接口文件的组。
5.  该字段设置网络名称。
6.  wpa 字段启用 WPA 并指定需要哪种 WPA 认证协议。值 1 为 WPA-PSK 配置 AP。
7.  wpa_passphrase 字段包含 WPA 认证的 ASCII 口令。
8.  wpa_key_mgmt 行指明要使用的密钥管理协议。本示例设置 WPA-PSK。
9.  wpa_pairwise 字段表示 AP 接受的加密算法集合。本示例同时接受 TKIP（WPA）与 CCMP（WPA2）密码。CCMP 密码是 TKIP 的替代，在可能时强烈优先。TKIP 应仅用于无法使用 CCMP 的站点。

下一步是启动 hostapd(8)：

    > service hostapd forcestart

    > ifconfig wlan0
      wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 2290
          inet 192.168.0.1 netmask 0xffffff00 broadcast 192.168.0.255
          inet6 fe80::211:95ff:fec3:dac%ath0 prefixlen 64 scopeid 0x4
          ether 00:11:95:c3:0d:ac
          media: IEEE 802.11 Wireless Ethernet autoselect mode 11g <hostap>
          status: associated
          ssid dragonap channel 1 bssid 00:11:95:c3:0d:ac
          authmode WPA2/802.11i privacy MIXED deftxkey 2 TKIP 2:128-bit txpowmax 36 protmode CTS dtimperiod 1 bintval 100

AP 运行后，客户端可以关联到它。更多细节见“WPA”一节。可以使用 *ifconfig wlan0 list sta* 查看与 AP 关联的站点。

#### WEP 主机接入点 {#wep-主机接入点}

不建议使用 WEP 设置 AP，因为没有认证机制，而且加密容易被破解。一些传统无线网卡只支持 WEP，这些网卡只支持无认证或加密的 AP。

现在可以把无线设备置于 hostap 模式，并配置正确的 SSID 与 IP 地址：

    > ifconfig wlan0 create wlandev ath0 wlanmode hostap
    > ifconfig wlan0 inet 192.168.0.1 netmask 255.255.255.0 \
        ssid dragonap wepmode on weptxkey 3 wepkey 3:0x3456789012 mode 11g

- *weptxkey* 表示传输中使用哪个 WEP 密钥。本示例使用第三个密钥，因为密钥编号从 1 开始。必须指定该参数才能加密数据。
- *wepkey* 设置所选 WEP 密钥。格式应为 *index:key*。如果未给出索引，则设置密钥 1。使用第一个密钥以外的密钥时，需要设置索引。

使用 ifconfig(8) 查看 wlan0 接口状态：

    # ifconfig wlan0
      wlan0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> metric 0 mtu 1500
          ether 00:11:95:c3:0d:ac
          inet 192.168.0.1 netmask 0xffffff00 broadcast 192.168.0.255
          media: IEEE 802.11 Wireless Ethernet autoselect mode 11g <hostap>
          status: running
          ssid dragonap channel 4 (2427 Mhz 11g) bssid 00:11:95:c3:0d:ac
          country US ecm authmode OPEN privacy ON deftxkey 3 wepkey 3:40-bit
          txpower 21.5 scanvalid 60 protmode CTS wme burst dtimperiod 1 -dfs

现在可以从另一台无线机器发起扫描以查找 AP：

    > ifconfig wlan0 create wlandev ath0
    > ifconfig wlan0 up scan
    SSID            BSSID              CHAN RATE  S:N   INT CAPS
    dragonfap        00:11:95:c3:0d:ac    1   54M 22:1   100 EPS

在本例中，客户端机器找到 AP，并可以用正确参数关联到它。更多细节见“WEP”。

### 同时使用有线与无线连接 {#同时使用有线与无线连接}

有线连接提供更好的性能与可靠性，而无线连接提供灵活性与移动性。笔记本电脑用户通常希望在两种连接之间无缝漫游。

在 DragonFly 上，可以以“故障转移”方式组合两个甚至更多网络接口（见 lagg(4)）。这种配置使用一组网络接口中最优先且可用的连接，链路状态变化时操作系统会自动切换。

### 故障排查 {#故障排查}

本节介绍若干步骤，帮助排查常见无线网络问题。

- 如果扫描时未列出接入点，请检查配置是否把无线设备限制在有限信道集合。

- 如果设备无法关联到接入点，请验证配置与接入点设置匹配。这包括认证方案与任何安全协议。尽可能简化配置。如果使用 WPA 或 WEP 等安全协议，请把接入点配置为开放认证且无安全，以查看流量是否能通过。wpa_supplicant(8) 提供调试支持。尝试用 -dd 手动运行该工具并查看系统日志。

- 系统能够关联到接入点后，使用 ping(8) 等工具诊断网络配置。

- 有许多底层调试工具。可以使用 wlandebug(8) 在 802.11 协议支持层启用调试消息。

  > wlandebug -i ath0 +scan+auth+debug+assoc
  >
  > ## net.wlan.0.debug: 0 =\> 0xc80000

使用 Tenda 311u+（依赖 run 驱动）实例化接入点时（确保内核同时启用驱动与固件，或者可以把它们加入 loader.conf）：

在 rc.conf 中：

    > wlans_run0="wlan0" # wlan0 是安全可用的名称
    > create_args_wlan0="wlanmode hostap" # 该驱动确实有其他能力

可以创建不使用 hostapd 的 WEP 安全接入点。

如果需要 wpa，hostapd 似乎是最佳选择。

rc.conf：

    > ...
    > hostapd_enable="YES" # 并非严格必需。hostapd 可以在 rc.conf 之外启动，但这样确实有效
    > ...

最重要的结论是：在 rc.conf 中对 wlan0 接口进行任何 ifconfig 操作都会破坏事情。请在 hostapd 完成其工作*之后*使用 ifconfig 配置接口。

在 rc.conf 中任何形式的“ifconfig_wlan0=...”搭配 `hostapd_enable="YES"`，如果你使用 Tenda 311u+ 并想要 wpa/wpa2，都会破坏事情。
