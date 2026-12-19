+++
title = "FreeBSD Bhyve 上的 PCI 直通"
template = "page.html"
weight = 117
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-bhyvedepci-passthrough.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-bhyvedepci-passthrough"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-bhyvedepci-passthrough.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "FreeBSD Ports 中的 OPTIONS 功能介绍——使用 OPTIONS_SET/OPTIONS_UNSET/NO_DIALOG 进行操作和实践", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-ports-zhong-de-options-gong-neng-jie-shao-shi-yong-optionssetoptionsunsetnodialog-jin-hang-c.md" }
next = { title = "2023 年 FreebBSD 谷歌编程之夏学生介绍：Raghav Sharma", path = "@/articles/2023-nian-9-yue-yi-qian/meet-the-2023-freebsd-google-summer-of-code-students-raghav-sharma.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD Bhyve 上的 PCI 直通\nFreeBSD Bhyve 上的 PCI 直通 { freebsd bhyve 上的 pci 直通} 原地址： 作者：yshdsnd 最后发布日期：2023 年 1 月 27 日 译者：ykla & ChatGPT 1、开始 { 1、开始} 我想在 Bhyve 的 Windows 虚拟机中使用主机设备，于是试着配置了 PCI 直通。管理软件用的是 vm bhyve，所以下面的说明都以它为前提。vm bhyve 搜一下就有不少说明，请参考那些资料。 硬件是去年买的，就是这篇文章里写到的那台。 不过内存已经加到 128GB。FreeBSD 用的是 13.1 STABLE。 2. 物理机（硬件）设置 { 2 物理机 硬件 设置} PCI 直通需要 VT d 功能。这项功能默认通常是关闭的，请进入 UEFI 菜单把它打开。 这次用不到，但我们也顺手启用了 SR IOV。 3. 物理机（软件）设置 { 3 物理机 软件 设置} 首先，查一下要用设备的 ID。用 也行，不过 vm bhyve 的 命令更简单。 我想在 Windows 中使用列表最后的 NIC（Killer E3000 2.5GbE 控制器）和 xhci1 设备。 接着，在 /boot/loader.conf 中登记要预留作直通的设备。 ： 把刚才 显示的 ID 写进 pptdevs。另外，这里一定要显式加载 vmm 模块。因为\nFreeBSD Bhyve 上的 PCI 直通 {#freebsd-bhyve-上的-pci-直通}\n1、开始 {#_1、开始}\n2. 物理机（硬件）设置 {#_2-物理机-硬件-设置}\n3. 物理机（软件）设置 {#_3-物理机-软件-设置}\nvm passthru\nvm passthru\n4. 虚拟机启动设置 {#_4-虚拟机启动设置}\nwindows expects the host to expose localtime by default, not UTC\nJP keyboard\n5. 尝试启动虚拟机 {#_5-尝试启动虚拟机}\nvm start windows\n6. 但是遇到了问题 {#_6-但是遇到了问题}\n※2023 年 1 月 27 日 更新 {#※2023-年-1-月-27-日-更新}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD Bhyve 上的 PCI 直通 {#freebsd-bhyve-上的-pci-直通}

- 原地址：<https://qiita.com/yshdsnd/items/0b8c38425a6a3bae289b>
- 作者：yshdsnd
- 最后发布日期：2023 年 1 月 27 日
- 译者：ykla & ChatGPT

## 1、开始 {#_1、开始}

我想在 Bhyve 的 Windows 虚拟机中使用主机设备，于是试着配置了 PCI 直通。管理软件用的是 vm-bhyve，所以下面的说明都以它为前提。vm-bhyve 搜一下就有不少说明，请参考那些资料。

硬件是去年买的，就是这篇文章里写到的那台。[https://qiita.com/yshdsnd/items/e8ba8d417851ae56f2fc](https://qiita.com/yshdsnd/items/e8ba8d417851ae56f2fc) 不过内存已经加到 128GB。FreeBSD 用的是 13.1-STABLE。

## 2. 物理机（硬件）设置 {#_2-物理机-硬件-设置}

PCI 直通需要 VT-d 功能。这项功能默认通常是关闭的，请进入 UEFI 菜单把它打开。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/c905e5b1-2890-41e3-80af-0917bce19556)

这次用不到，但我们也顺手启用了 SR-IOV。

## 3. 物理机（软件）设置 {#_3-物理机-软件-设置}

首先，查一下要用设备的 ID。用 `pciconf` 也行，不过 vm-bhyve 的 `vm passthru` 命令更简单。

```
# vm passthru
DEVICE     BHYVE ID     READY        DESCRIPTION
hostb0     0/0/0        No           12th Gen Core Processor Host Bridge/DRAM Registers
pcib1      0/1/0        No           12th Gen Core Processor PCI Express x16 Controller
vgapci0    0/2/0        No           AlderLake-S GT1
pcib2      0/6/0        No           12th Gen Core Processor PCI Express x4 Controller
none0      0/8/0        No           12th Gen Core Processor Gaussian & Neural Accelerator
xhci0      0/20/0       No           Alder Lake-S PCH USB 3.2 Gen 2x2 XHCI Controller
none1      0/20/2       No           Alder Lake-S PCH Shared SRAM
ig4iic0    0/21/0       No           Alder Lake-S PCH Serial IO I2C Controller
none2      0/22/0       No           Alder Lake-S PCH HECI Controller
ahci0      0/23/0       No           Alder Lake-S PCH SATA Controller [AHCI Mode]
pcib3      0/28/0       No           -
pcib4      0/29/0       No           -
isab0      0/31/0       No           Z690 Chipset LPC/eSPI Controller
hdac0      0/31/3       No           Alder Lake-S HD Audio Controller
ichsmb0    0/31/4       No           Alder Lake-S PCH SMBus Controller
none3      0/31/5       No           Alder Lake-S PCH SPI Controller
ix0        1/0/0        No           Ethernet Controller 10-Gigabit X540-AT2
ix1        1/0/1        No           Ethernet Controller 10-Gigabit X540-AT2
nvme0      2/0/0        No           E18 PCIe4 NVMe Controller
none0       3/0/0       No           Killer E3000 2.5GbE Controller
xhci1       4/0/0       No           -
```

我想在 Windows 中使用列表最后的 NIC（Killer E3000 2.5GbE 控制器）和 xhci1 设备。

接着，在 /boot/loader.conf 中登记要预留作直通的设备。

`/boot/loader.conf`：

```
kern.geom.label.disk_ident.enable="0"
kern.geom.label.gptid.enable="0"

zfs_load="YES"
vmm_load="YES"
pptdevs="3/0/0 4/0/0"
```

把刚才 `vm passthru` 显示的 ID 写进 pptdevs。另外，这里一定要显式加载 vmm 模块。因为不这样做的话，xhci 驱动会先认出设备，就没法再把它预留成直通设备了。如果你只想用 FreeBSD 没有驱动的 Killer E3000 2.5GbE 控制器，就不必显式写 vmm 模块，启动 bhyve 时它会自动加载。

编辑 `loader.conf` 后，重新启动操作系统，然后再次运行 `vm passthru`。

```
# vm passthru
DEVICE     BHYVE ID     READY        DESCRIPTION
hostb0     0/0/0        No           12th Gen Core Processor Host Bridge/DRAM Registers
pcib1      0/1/0        No           12th Gen Core Processor PCI Express x16 Controller
vgapci0    0/2/0        No           AlderLake-S GT1
pcib2      0/6/0        No           12th Gen Core Processor PCI Express x4 Controller
none0      0/8/0        No           12th Gen Core Processor Gaussian & Neural Accelerator
xhci0      0/20/0       No           Alder Lake-S PCH USB 3.2 Gen 2x2 XHCI Controller
none1      0/20/2       No           Alder Lake-S PCH Shared SRAM
ig4iic0    0/21/0       No           Alder Lake-S PCH Serial IO I2C Controller
none2      0/22/0       No           Alder Lake-S PCH HECI Controller
ahci0      0/23/0       No           Alder Lake-S PCH SATA Controller [AHCI Mode]
pcib3      0/28/0       No           -
pcib4      0/29/0       No           -
isab0      0/31/0       No           Z690 Chipset LPC/eSPI Controller
hdac0      0/31/3       No           Alder Lake-S HD Audio Controller
ichsmb0    0/31/4       No           Alder Lake-S PCH SMBus Controller
none3      0/31/5       No           Alder Lake-S PCH SPI Controller
ix0        1/0/0        No           Ethernet Controller 10-Gigabit X540-AT2
ix1        1/0/1        No           Ethernet Controller 10-Gigabit X540-AT2
nvme0      2/0/0        No           E18 PCIe4 NVMe Controller
ppt0       3/0/0        Yes          Killer E3000 2.5GbE Controller
ppt1       4/0/0        Yes          -
```

指定的设备已经注册为 ppt0、ppt1 等直通设备。

## 4. 虚拟机启动设置 {#_4-虚拟机启动设置}

把直通设备登记到 vm-bhyve 的配置文件中。
由于已经建好了名为“windows”的虚拟机，执行 `vm config windows` 即可编辑配置文件。

```
loader="uefi"
graphics="yes"
xhci_mouse="yes"
cpu=4
cpu_sockets=1
cpu_cores=4
cpu_threads=1
memory=16G
ahci_device_limit="8"
network0_type="virtio-net"
network0_switch="lan0"

disk0_type="ahci-hd"
disk0_name="disk0"
disk0_dev="sparse-zvol"

graphics_port=5902
graphics_res="1920x1080"

# windows expects the host to expose localtime by default, not UTC
utctime="no"

# JP keyboard
bhyve_options="-K jp"
uuid="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxx"
network0_mac="58:9c:fc:xx:xx:xx"

passthru0="3/0/0"
passthru1="4/0/0"
```

按 `passthruX="BUS/SLOT/FUNC"` 的格式填写。把 vm passthru 显示的内容原样抄过来就行。另外，和 passthru 无关：最近的 -STABLE 版本新增了一个选项（-K），用于指定通过 VNC 连接时的键盘映射。这样即使用日语键盘，也不会再出现符号输不进去的情况。我们在 `bhyve_options` 里指定了这个选项。

## 5. 尝试启动虚拟机 {#_5-尝试启动虚拟机}

上述步骤完成后，只需启动即可。

```
# vm start windows
```

在 Windows 的设备管理器中确认设备已经出现。需要的话，安装驱动程序。

顺利识别的话就是这样：ASMedia USB 3.1 eXtensible Host Controller 是直通过来的设备，其下的 Intel xhci 控制器是 Bhyve 的虚拟设备。再下面的 Killer E3100G 同样是直通设备。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/d199ff5a-427d-43cf-9540-c4a3c7e88115)

## 6. 但是遇到了问题 {#_6-但是遇到了问题}

在 Windows 一侧装好驱动并重启后，bhyve 进程异常终止了。试多少次都不行。看日志，是以 status 4 退出的。

日志内容如下：

```
12月 16 19:13:17: bhyve exited with status 0
12月 16 19:13:17: restarting
12月 16 19:13:17:  [bhyve options: -c 4,sockets=1,cores=4,threads=1 -m 16G -Hwl bootrom,/usr/local/share/uefi-firmware/BHYVE_UEFI.fd -K jp -U 0e7bf333-96b9-11ea-bb29-e8611f133073 -S]
12月 16 19:13:17:  [bhyve devices: -s 0,hostbridge -s 31,lpc -s 4:0,ahci,hd:/dev/zvol/zroot/data/vm/windows/disk0 -s 5:0,virtio-net,tap4,mac=58:9c:fc:06:57:ac -s 6:0,passthru,3/0/0 -s 7:0,passthru,4/0/0 -s 8:0,fbuf,tcp=0.0.0.0:5902,w=1920,h=1080 -s 9:0,xhci,tablet]
12月 16 19:13:17:  [bhyve console: -l com1,/dev/nmdm-windows.1A]
12月 16 19:13:17: starting bhyve (run 2)
12月 16 19:13:18: bhyve exited with status 4
12月 16 19:13:18: destroying network device tap4
12月 16 19:13:18: stopped
```

从配置文件中删除 passthru 后，就能顺利启动。另外，重启主机后再启动，也能正常工作。然而，重启虚拟机后，它又启动不了了。

我想，也许是直通设备需要重新初始化，但出了什么问题没做成，不过我没能解决。每次重启虚拟机都得重启主机，那虚拟机就没意义了，真让人头疼……有谁知道解决办法，请告诉我。

## ※2023 年 1 月 27 日 更新 {#※2023-年-1-月-27-日-更新}

13-STABLE 源码树中 bhyve 命令和内核 vmm 相关部分有大幅改动，我抱着试试看的心态更新到了最新的 13-STABLE。结果虚拟机终于能正常重启了。这下可以放心大胆地用了。
