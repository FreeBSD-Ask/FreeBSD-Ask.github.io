+++
title = "虚拟化：NVMM 虚拟机监控器"
template = "page.html"
weight = 10
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/nvmm.md"
nav_key = "dragonflybsd/howtos/nvmm"
edit_path = "howtos/nvmm.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "作为 KVM 客户机的 DragonFly", path = "@/dragonflybsd/howtos/kvmguest.md" }
next = { title = "Web 浏览器", path = "@/dragonflybsd/howtos/WebBrowsers.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "虚拟化：NVMM 虚拟机监控器\n虚拟化：NVMM 虚拟机监控器 { 虚拟化 nvmm 虚拟机监控器} 译者注： 原文末尾的 demo 示例链接把路径写作 ，正确路径为 ；译文保留原文链接。 目录： 简介 { 简介} NVMM 是一个 Type 2 虚拟机监控器及其平台，提供硬件加速虚拟化支持。libnvmm(3) 附带虚拟化 API，现有模拟器（例如 QEMU）可以借此通过 NVMM 轻松创建与管理虚拟机。 NVMM 最多支持 128 台虚拟机，每台最多 128 个 vCPU 与 127TB RAM。它同时适用于 x86 AMD CPU（SVM/AMD V）与 x86 Intel CPU（VMX/VT x）。 NVMM 由 Maxime Villard（m00nbsd.net）设计并编写，最早出现在 NetBSD 9，由 Aaron LI（aly@）在 Matt Dillon（dillon@）与 Maxime 的大力帮助下移植到 DragonFly 6.1。 设计 { 设计} 要实现硬件加速虚拟化，需要两个组件协同工作： 内核驱动，把机器 CPU 切换到能够安全执行来宾指令的模式。 用户态模拟器，与内核驱动通信以运行虚拟机。 NVMM 为内核驱动与用户态模拟器提供所需基础设施。 内核 NVMM 驱动以内核模块形式提供。它由通用、与机器无关的前端，以及若干与机器相关的后端（目前只有 x86 AMD SVM 与 x8\n虚拟化：NVMM 虚拟机监控器 {#虚拟化-nvmm-虚拟机监控器}\n简介 {#简介}\n设计 {#设计}\n使用指南 {#使用指南}\n要求 {#要求}\n设置 {#设置}\n示例 {#示例}\nQEMU {#qemu}\n基本设置 {#基本设置}\nTAP 网络 {#tap-网络}\n桥接网络 {#桥接网络}\nNAT {#nat}\nDHCP 与 DNS {#dhcp-与-dns}\nIPv6 {#ipv6}\n图形 {#图形}\n音频 {#音频}\nUSB {#usb}\nPCI 直通 {#pci-直通}\n问题 {#问题}\n资源 {#资源}\n参考 {#参考}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 虚拟化：NVMM 虚拟机监控器 {#虚拟化-nvmm-虚拟机监控器}

> **译者注：** 原文末尾的 demo 示例链接把路径写作 `test/nvmm/deomo`，正确路径为 `test/nvmm/demo`；译文保留原文链接。

**目录：**

## 简介 {#简介}

NVMM 是一个 Type-2 虚拟机监控器及其平台，提供硬件加速虚拟化支持。libnvmm(3) 附带虚拟化 API，现有模拟器（例如 QEMU）可以借此通过 NVMM 轻松创建与管理虚拟机。

NVMM 最多支持 128 台虚拟机，每台最多 128 个 vCPU 与 127TB RAM。它同时适用于 x86 AMD CPU（SVM/AMD-V）与 x86 Intel CPU（VMX/VT-x）。

NVMM 由 Maxime Villard（m00nbsd.net）设计并编写，最早出现在 NetBSD 9，由 Aaron LI（aly@）在 Matt Dillon（dillon@）与 Maxime 的大力帮助下移植到 DragonFly 6.1。

## 设计 {#设计}

要实现硬件加速虚拟化，需要两个组件协同工作：

- 内核驱动，把机器 CPU 切换到能够安全执行来宾指令的模式。
- 用户态模拟器，与内核驱动通信以运行虚拟机。

NVMM 为内核驱动与用户态模拟器提供所需基础设施。

内核 NVMM 驱动以内核模块形式提供。它由通用、与机器无关的前端，以及若干与机器相关的后端（目前只有 x86 AMD SVM 与 x86 Intel VMX 后端）组成。初始化期间，NVMM 为系统选择合适的后端。前端处理所有非 CPU 特定内容：虚拟机、虚拟 CPU、来宾物理地址空间等。前端还为用户态模拟器提供 IOCTL 接口。

在用户态模拟器方面，NVMM 不提供一个。换句话说，它不重新实现 QEMU、VirtualBox、Bhyve（FreeBSD）或 VMD（OpenBSD）。相反，它通过 libnvmm(3) 库提供虚拟化 API，可以毫不费力地为现有模拟器添加 NVMM 支持。该 API 设计得简单直接，并有完整文档。它与 Windows 上的 WHPX 和 macOS 上的 HVF 有些相似。其想法是让应用能以简单方式借助 NVMM 实现服务，适用范围从小型沙箱系统到高级系统模拟器。

NVMM 独特设计概览：\
[![NVMM 设计](../../assets/howtos/nvmm/400x-NvmmDesign.png)](https://www.dragonflybsd.org/docs/docs/howtos/nvmm/NvmmDesign.png)\
（来源：<https://m00nbsd.net/NvmmDesign.png>）

阅读博客 [From Zero to NVMM（Maxime Villard 著）](https://blog.netbsd.org/tnf/entry/from_zero_to_nvmm)，了解设计的详细分析。

## 使用指南 {#使用指南}

### 要求 {#要求}

- 支持 SVM 与 RVI/NPT 的 AMD CPU，或支持 VT-x/VMX 与 EPT 的 Intel CPU
- DragonFly master（6.1）在[提交 11755db6](https://gitweb.dragonflybsd.org/dragonfly.git/commit/11755db6b4ad8e01f32f277b591496121e03fc5d)及之后

### 设置 {#设置}

1.  把自己加入 `nvmm` 组（这样以后运行示例与 QEMU 时不必使用 `root`）：

        # pw groupmod nvmm -m $USER

2.  重新登录使其生效。

3.  加载 `nvmm` 内核模块：

        # kldload nvmm

4.  检查 NVMM 状态：

        $ nvmmctl identify

    在我的 AMD Ryzen 3700X 上，显示：

        nvmm: Kernel API version 3
        nvmm: State size 1008
        nvmm: Comm size 4096
        nvmm: Max machines 128
        nvmm: Max VCPUs per machine 128
        nvmm: Max RAM per machine 127T
        nvmm: Arch Mach conf 0
        nvmm: Arch VCPU conf 0x1<CPUID>
        nvmm: Guest FPU states 0x3<x87,SSE>

### 示例 {#示例}

- calc-vm：

      $ cd /usr/src/test/nvmm
      $ make
      $ /tmp/calc-vm <integer1> <integer2>
      $ ./looprun.sh

- demo：

      $ cd /usr/src/test/nvmm/demo
      $ make
      $ /tmp/toyvirt /tmp/smallkern

- libnvmm 测试：

      $ cd /usr/src/test/testcases/libnvmm
      $ make test

### QEMU {#qemu}

#### 基本设置 {#基本设置}

1.  安装 QEMU：

        # pkg install qemu

2.  创建磁盘：

        $ qemu-img create -f qcow2 dfly.qcow2 50G

3.  用 NVMM 加速启动 ISO：

        $ qemu-system-x86_64 \
          -machine type=q35,accel=nvmm \
          -smp cpus=2 -m 4G \
          -cdrom dfly.iso -boot d \
          -drive file=dfly.qcow2,if=none,id=disk0 \
          -device virtio-blk-pci,drive=disk0 \
          -netdev user,id=net0,hostfwd=tcp:127.0.0.1:6022-:22 \
          -device virtio-net-pci,netdev=net0 \
          -object rng-random,id=rng0,filename=/dev/urandom \
          -device virtio-rng-pci,rng=rng0 \
          -display curses \
          -vga qxl \
          -spice addr=127.0.0.1,port=5900,ipv4=on,disable-ticketing=on,seamless-migration=on

该设置创建的 VM 配置为：

- 现代机器（Q35）并带 NVMM 硬件加速
- 模拟宿主处理器，2 个 vCPU
- 4GB RAM
- VirtIO-BLK 硬盘
- VirtIO-NET 网卡
- VirtIO-RNG 随机数生成器
- 通过 curses 显示视频输出
- 用户模式网络（TCP/UDP 直通；无 ICMP），带端口转发（宿主 `127.0.0.1:6022` 到客户机 `22` 端口）
- [SPICE](https://www.spice-space.org/) 远程桌面支持（使用 `qxl` 获得更强的图形支持），可通过 `127.0.0.1:5900` 访问

通过 SSH 连接客户机：

        $ ssh -p 6022 user@127.0.0.1

通过 SPICE 连接客户机（安装 `spice-gtk` 包以获取 `spicy` 工具）：

        $ spicy -p 5900

顺便说一句，已创建的 VM 可以用以下命令显示：

        # nvmmctl list
        Machine ID VCPUs RAM  Owner PID Creation Time           
        ---------- ----- ---- --------- ------------------------
        0          2     4.1G 91101     Sat Jul 24 17:55:22 2021

#### TAP 网络 {#tap-网络}

上述设置使用用户模式网络，在性能与功能上都有局限。使用 TAP 设备可以实现更高级的网络。

1.  创建网桥（`bridge0`）并配置它：

        # ifconfig bridge0 create
        # ifconfig bridge0 inet 10.66.6.1/24
        # ifconfig bridge0 up

2.  创建 TAP 设备（`tap666`）并加入网桥：

        # ifconfig tap666 create
        # ifconfig tap666 up
        # ifconfig bridge0 addm tap666

3.  调整 TAP sysctl：

        # sysctl net.link.tap.up_on_open=1
        # sysctl net.link.tap.user_open=1

4.  让你可以打开 TAP 设备：

        # chown $USER /dev/tap666

    **注意**：应有更好的方法来做这件事；可以使用 devd(8)。

5.  用选项 `-netdev tap,ifname=tap666,id=net0,script=no,downscript=no` 启动 QEMU，即：

        $ qemu-system-x86_64 \
          ... \
          -netdev tap,ifname=tap666,id=net0,script=no,downscript=no \
          -device virtio-net-pci,netdev=net0,mac=52:54:00:34:56:66

    **注意**：QEMU 默认给客户机分配链路层地址 `52:54:00:12:34:56`。如果未指定，所有客户机都会有**相同**的 MAC 地址。用 `-device xxx,netdev=xxx,mac=52:54:xx:xx:xx:xx` 指定 MAC 地址。

6.  配置客户机 IP 地址：

        guest# ifconfig vtnet0 inet 10.66.6.2/24 up
        guest# route add default 10.66.6.1

    然后客户机与宿主可以互相通信。

        guest# ping 10.66.6.1
        host$ ping 10.66.6.2

#### 桥接网络 {#桥接网络}

使用上述设置，客户机只能与彼此及宿主通信，无法访问外部网络。让 VM 访问外部网络的一种方法是配置**桥接网络**：宿主机充当交换机，VM 在 LAN 中看起来像另一台机器（类似宿主机）。

1.  以相同方式创建网桥接口，但无需配置其地址：

        # ifconfig bridge0 create
        # ifconfig bridge0 up

2.  以相同方式创建并配置 TAP 接口：

        # ifconfig tap666 create
        # ifconfig tap666 up
        # sysctl net.link.tap.up_on_open=1
        # sysctl net.link.tap.user_open=1
        # chown $USER /dev/tap666

3.  把 TAP 接口与**宿主网络接口**（例如我的 `re0`）都加入网桥：

        # ifconfig bridge0 addm re0
        # ifconfig bridge0 addm tap666

    **注意**：把接口加入网桥会自动为其启用*混杂模式*。

4.  像之前一样启动 VM，并在 VM 内运行 DHCP，例如：

        vm# dhclient vtnet0

    现在 VM 可以从 LAN 路由器获得 IP 配置并访问互联网，例如：

        vm# ifconfig
        vtnet0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> metric 0 mtu 1500
                options=28<VLAN_MTU,JUMBO_MTU>
                ether 52:54:00:12:34:56
                inet6 fe80::5054:ff:fe12:3456%vtnet0 prefixlen 64 scopeid 0x1
                inet 10.6.20.34 netmask 0xffffff00 broadcast 10.6.20.255
                media: Ethernet 1000baseT <full-duplex>
                status: active

**警告**：该方法把 VM 暴露到 LAN，这样除宿主机外，所有其他 LAN 机器都能访问它。这会使 VM 面临风险，也可能泄露 VM 中的敏感信息！！

#### NAT {#nat}

另一种允许 VM 访问互联网的方法是在宿主侧配置 NAT。该方法不会把 VM 暴露到宿主机之外，因此更安全。

1.  启用 IP 转发：

        # sysctl net.inet.ip.forwarding=1

2.  通过把以下片段加入 `/etc/pf.conf`，用 PF(4) 配置 NAT：

        ext_if = "re0"
        br_if = "bridge0"
        nat on $ext_if inet from $br_if:network to !$br_if:network -> ($ext_if:0)

3.  启用并启动 PF：

        # echo 'pf_enable=YES' >> /etc/rc.conf
        # service pf start

现在客户机可以访问外部网络。

#### DHCP 与 DNS {#dhcp-与-dns}

可以在网桥接口上运行 DHCP 服务器，为客户机提供自动 IP 地址配置。同样，可以为客户机提供 DNS 服务。

待办：`dnsmasq`

#### IPv6 {#ipv6}

待办……

#### 图形 {#图形}

待办……

#### 音频 {#音频}

待办……

#### USB {#usb}

待办……

#### PCI 直通 {#pci-直通}

待办……

### 问题 {#问题}

- QEMU `-cpu host` 不工作。需要调查根本原因。

## 资源 {#资源}

- NVMM 内核代码：[与机器无关的前端](https://gitweb.dragonflybsd.org/dragonfly.git/tree/HEAD:/sys/dev/virtual/nvmm)、[与机器相关的 x86 后端](https://gitweb.dragonflybsd.org/dragonfly.git/tree/HEAD:/sys/dev/virtual/nvmm/x86)
- [libnvmm API 代码](https://gitweb.dragonflybsd.org/dragonfly.git/tree/HEAD:/lib/libnvmm)
- [libnvmm 测试用例](https://gitweb.dragonflybsd.org/dragonfly.git/tree/HEAD:/test/testcases/libnvmm)
- [nvmmctl 工具代码](https://gitweb.dragonflybsd.org/dragonfly.git/tree/HEAD:/usr.sbin/nvmmctl)
- 示例：[calc-vm](https://gitweb.dragonflybsd.org/dragonfly.git/blob/HEAD:/test/nvmm/calc-vm.c)、[demo](https://gitweb.dragonflybsd.org/dragonfly.git/blob/HEAD:/test/nvmm/deomo)
- [nvmm(4) 手册页](https://man.dragonflybsd.org/?command=nvmm&section=4)
- [libnvmm(3) 手册页](https://man.dragonflybsd.org/?command=libnvmm&section=3)
- [nvmmctl(8) 手册页](https://man.dragonflybsd.org/?command=nvmmctl&section=8)

## 参考 {#参考}

- [m00nbsd: NVMM](https://m00nbsd.net/4e0798b7f2620c965d0dd9d6a7a2f296.html)
- [NetBSD: From Zero to NVMM](https://blog.netbsd.org/tnf/entry/from_zero_to_nvmm)
- [NetBSD: Chapter 30. Using virtualization: QEMU and NVMM](https://netbsd.org/docs/guide/en/chap-virt.html)
- [QEMU: Networking](https://wiki.qemu.org/Documentation/Networking)
- [Gentoo: QEMU/Options](https://wiki.gentoo.org/wiki/QEMU/Options)
- [ArchWiki: QEMU](https://wiki.archlinux.org/title/QEMU)
- [SPICE: Simple Protocol for Independent Computing Environments](https://www.spice-space.org/)
