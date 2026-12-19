+++
title = "9.5 USB 网络共享"
template = "page.html"
weight = 55
date = 2026-06-27T19:49:49+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-9-zhang-wang-luo-guan-li/di-9.5-jie-usb-wang-luo-gong-xiang.md"
nav_key = "book/di-9-zhang-wang-luo-guan-li/di-9.5-jie-usb-wang-luo-gong-xiang"
edit_path = "di-9-zhang-wang-luo-guan-li/di-9.5-jie-usb-wang-luo-gong-xiang.md"
updated = "2026-06-27T19:49:49+08:00"
prev = { title = "9.4 蓝牙", path = "@/book/di-9-zhang-wang-luo-guan-li/di-9.4-jie-lan-ya.md" }
next = { title = "9.6 系统代理", path = "@/book/di-9-zhang-wang-luo-guan-li/di-9.6-jie-xi-tong-dai-li.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "9.5 USB 网络共享\n9.5 USB 网络共享 { 9 5 usb 网络共享} 9.5.1 概述 { 概述} USB 网络共享（USB tethering）是通过通用串行总线（USB）物理层将移动设备（如智能手机、平板电脑）的广域网（WAN）连接共享给计算机系统的技术。 以下配置方法已在红米 Note 12 5G 上完成测试验证，可支持 Android 设备和 iPhone 13 及更早型号的 iOS 设备（iPhone 14 及更新型号因 NCM 协议兼容性问题暂不可用，详见下文 Apple 设备驱动部分说明）。 9.5.1.1 Wi Fi 共享的流量特性 { wi fi 共享的流量特性} 部分 Android 手机（如 Google Pixel 3 及更新机型）开启 Wi Fi 并关闭移动数据后，可将网络共享给 FreeBSD。该功能通过将手机已建立的 Wi Fi 连接经由 USB 接口转发给 FreeBSD 实现，不产生移动数据流量。 已获取 root 权限的 Android 设备，还可通过数据线将手机的 VPN 连接共享给 FreeBSD 设备。相关软件可参考 VPN 热点，使用方法可参考 通过创建 Wifi 热点来共享 V2ray 代理。 9.5.2 加载内核模块 { 加载内核模块} 首先需加载相应内核模块，使系统能识别 USB 网络共享设备（若默认未加载）。 9.5.2.1 通用 Andro\n9.5 USB 网络共享 {#_9-5-usb-网络共享}\n9.5.1 概述 {#概述}\n9.5.1.1 Wi-Fi 共享的流量特性 {#wi-fi-共享的流量特性}\n9.5.2 加载内核模块 {#加载内核模块}\n9.5.2.1 通用 Android 设备驱动 {#通用-android-设备驱动}\nkldload if_urndis\n9.5.2.2 Apple 设备驱动 {#apple-设备驱动}\nkldload if_ipheth\n9.5.2.3 较新 Android 设备驱动（CDC NCM） {#较新-android-设备驱动-cdc-ncm}\nkldload if_cdce\n9.5.3 持久化驱动加载机制 {#持久化驱动加载机制}\n9.5.4 物理连接与网络共享启用 {#物理连接与网络共享启用}\n9.5.5 获取 IP 地址 {#获取-ip-地址}\ndhclient ue0\n9.5.6 参考文献 {#参考文献}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 9.5 USB 网络共享 {#_9-5-usb-网络共享}

## 9.5.1 概述 {#概述}

USB 网络共享（USB tethering）是通过通用串行总线（USB）物理层将移动设备（如智能手机、平板电脑）的广域网（WAN）连接共享给计算机系统的技术。

以下配置方法已在红米 Note 12 5G 上完成测试验证，可支持 Android 设备和 iPhone 13 及更早型号的 iOS 设备（iPhone 14 及更新型号因 NCM 协议兼容性问题暂不可用，详见下文 Apple 设备驱动部分说明）。

### 9.5.1.1 Wi-Fi 共享的流量特性 {#wi-fi-共享的流量特性}

部分 Android 手机（如 Google Pixel 3 及更新机型）开启 Wi-Fi 并关闭移动数据后，可将网络共享给 FreeBSD。该功能通过将手机已建立的 Wi-Fi 连接经由 USB 接口转发给 FreeBSD 实现，不产生移动数据流量。

![USB 网络共享](../../assets/tethering.png)

已获取 root 权限的 Android 设备，还可通过数据线将手机的 VPN 连接共享给 FreeBSD 设备。相关软件可参考 [VPN 热点](https://github.com/mygod/vpnhotspot)，使用方法可参考 [通过创建 Wifi 热点来共享 V2ray 代理](https://www.sainnhe.dev/post/v2ray-hotspot/)。

## 9.5.2 加载内核模块 {#加载内核模块}

首先需加载相应内核模块，使系统能识别 USB 网络共享设备（若默认未加载）。

### 9.5.2.1 通用 Android 设备驱动 {#通用-android-设备驱动}

一般 Android 设备使用远程网络驱动接口规范（Remote Network Driver Interface Specification，RNDIS）协议，需加载以下内核模块：

```sh,label=sh
# kldload if_urndis
```

该命令加载 USB RNDIS 网络驱动，使系统能够识别使用 RNDIS 协议的 Android 设备。

### 9.5.2.2 Apple 设备驱动 {#apple-设备驱动}

Apple iPhone/iPad 设备需加载以下内核模块：

```sh,label=sh
# kldload if_ipheth
```

该命令加载 iPhone/iPad 以太网网络驱动，使系统能够识别 iOS 设备的 USB 网络共享功能。加载成功后，系统通常会创建类似 `ue0` 的网络接口。

> **注意**
>
> 自 iPhone 14 系列起，Apple 已将 USB 网络共享协议从传统 IP-over-USB 切换为 NCM 协议。FreeBSD 的 if_ipheth 驱动目前不支持 NCM 模式，if_cdce 驱动对 Apple 的 NCM 实现也存在兼容性问题（Apple 的 NCM 实现不完全符合标准），可能导致连接不可用。截至 2025 年末，此问题尚无完善的解决方案。

### 9.5.2.3 较新 Android 设备驱动（CDC NCM） {#较新-android-设备驱动-cdc-ncm}

自 Google Pixel 6 系列（2021 年）起，Google 已将 Android 原生 USB 网络共享协议从 RNDIS 切换为网络控制模型（Network Control Model，NCM），其他部分厂商的新款设备也逐步跟进。此类设备需加载以下内核模块：

```sh,label=sh
# kldload if_cdce
```

该命令加载 USB CDC ECM/NCM 网络驱动，使系统能够识别使用 NCM 协议的 Android 设备。加载成功后，系统通常会创建类似 `ue0` 的网络接口。

## 9.5.3 持久化驱动加载机制 {#持久化驱动加载机制}

如需系统启动时自动加载上述模块，可根据设备类型选择相应条目写入 **/boot/loader.conf** 文件：

```ini,label=ini
if_urndis_load="YES"  # 设置系统启动时自动加载 USB RNDIS 网络驱动
if_cdce_load="YES"    # 设置系统启动时自动加载 USB CDC ECM/NCM 网络驱动
if_ipheth_load="YES"  # 设置系统启动时自动加载 iPhone/iPad 以太网驱动
```

编辑完成后，保存文件并重启系统使更改生效。

## 9.5.4 物理连接与网络共享启用 {#物理连接与网络共享启用}

加载所需内核模块后，将 USB 数据线连接到 FreeBSD 系统与移动设备之间，随后在移动设备上开启 USB 网络共享功能。具体开启方式因设备品牌和系统版本而异，通常可在移动设备的“设置”、“网络”或“个人热点”菜单中找到相关选项。需注意，部分 Android 设备可能需先启用 USB 调试才能识别 USB 网络共享设备（大多数现代 Android 设备无需此步骤）；iOS 设备可能需在弹出的对话框中确认信任该计算机方可正常工作。

## 9.5.5 获取 IP 地址 {#获取-ip-地址}

移动设备开启 USB 网络共享后，FreeBSD 系统会自动创建相应的网络接口，通常接口名称为 `ue0`，可通过 `ifconfig` 命令确认实际接口名称。确认接口名称后，通过 DHCP 为该接口获取 IP 地址：

```sh,label=sh
# dhclient ue0
```

该命令为 `ue0` 接口发送 DHCP 请求，从移动设备获取 IP 地址、子网掩码、默认网关和 DNS 服务器等网络配置参数。获取成功后，可使用 `ifconfig ue0` 命令查看分配的 IP 地址。

## 9.5.6 参考文献 {#参考文献}

- FreeBSD Project. if_urndis -- USB Remote NDIS Ethernet device[EB/OL]. [2026-04-14]. <https://man.freebsd.org/cgi/man.cgi?query=if_urndis&sektion=4>. USB RNDIS 网络设备驱动手册页，用于 Android USB 网络共享。
- FreeBSD Project. if_cdce -- Communication Device Class Ethernet device[EB/OL]. [2026-04-14]. <https://man.freebsd.org/cgi/man.cgi?query=if_cdce&sektion=4>. USB CDC Ethernet 设备驱动手册页。
- FreeBSD Project. if_ipheth -- Apple iPhone USB Ethernet device[EB/OL]. [2026-04-14]. <https://man.freebsd.org/cgi/man.cgi?query=if_ipheth&sektion=4>. iPhone USB 网络共享驱动手册页。
- FreeBSD Project. dhclient -- Dynamic Host Configuration Protocol client[EB/OL]. [2026-04-14]. <https://man.freebsd.org/cgi/man.cgi?query=dhclient&sektion=8>. DHCP 客户端手册页，描述自动获取 IP 地址配置。
- FreeBSD Project. ifconfig -- configure network interface parameters[EB/OL]. [2026-04-14]. <https://man.freebsd.org/cgi/man.cgi?query=ifconfig&sektion=8>. 网络接口配置工具手册页。
- FreeBSD Project. loader.conf -- kernel and module configuration[EB/OL]. [2026-04-14]. <https://man.freebsd.org/cgi/man.cgi?query=loader.conf&sektion=5>. 内核模块加载配置文件格式手册页。
