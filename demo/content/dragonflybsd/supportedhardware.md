+++
title = "支持的硬件"
template = "page.html"
weight = 6
date = 2026-12-16T19:01:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/supportedhardware.md"
nav_key = "dragonflybsd/supportedhardware"
edit_path = "supportedhardware.md"
updated = "2026-12-16T19:01:17+08:00"
prev = { title = "通用文档", path = "@/dragonflybsd/documentation/_index.md" }
next = { title = "笔记本电脑上的 DragonFly", path = "@/dragonflybsd/user/DragonFlyOnLaptops.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "支持的硬件\n支持的硬件 { 支持的硬件} 此列表已严重过时，最多只给出少量已测试示例。请参阅我们的手册页，其中有更全面的受支持硬件列表。 DragonFly BSD 运行在支持 amd64（x86 64）64 位架构的近期 PC 上（目前仅此）。直到 3.8 版，还支持 i386（x86）32 位架构。也支持 UEFI（配合 GPT），但安装程序 尚未 更新为支持 UEFI，因此必须手动安装与配置。 本页只提及可能运行 DragonFly BSD 的硬件的一小部分；如果某硬件不在列表中，只表示没人测试过或报告其工作状态。 笔记本电脑 { 笔记本电脑} Lenovo ThinkPad：X200、X220、X250、X260、T420、T480s Lenovo Ideapad：Y500 Dell Latitude E7240 Apple MacBook Pro 8,2 台式机 { 台式机} Aleutia T2 1.8 GHz Intel Atom 64 位 2 核 2 超线程 CPU，4 GB RAM。 显示器（包括 X）、声音（snd hda）、USB（通过从 U 盘安装测试）、硬盘、网络以及 PS/2 鼠标与键盘都工作。 Apple MacMini 2012 Intel i5，8 GB RAM 显示器（Intel HD4000）、声音（snd hda）、以太网（if bnx）都正常 Wi F\n支持的硬件 {#支持的硬件}\n笔记本电脑 {#笔记本电脑}\n台式机 {#台式机}\n显卡 {#显卡}\n主板与芯片组 {#主板与芯片组}\n台式机主板 {#台式机主板}\n服务器主板 {#服务器主板}\n存储 {#存储}\nSATA 控制器 {#sata-控制器}\nSATA RAID 控制器 {#sata-raid-控制器}\nSAS RAID 控制器 {#sas-raid-控制器}\n网络 {#网络}\n千兆以太网适配器 {#千兆以太网适配器}\n万兆以太网适配器 {#万兆以太网适配器}\n有问题的硬件 {#有问题的硬件}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 支持的硬件 {#支持的硬件}

**此列表已严重过时，最多只给出少量已测试示例。请参阅我们的[手册页](https://leaf.dragonflybsd.org/cgi/web-man)，其中有更全面的受支持硬件列表。**

DragonFly BSD 运行在支持 amd64（x86_64）64 位架构的近期 PC 上（目前仅此）。直到 3.8 版，还支持 i386（x86）32 位架构。也支持 UEFI（配合 GPT），但安装程序*尚未*更新为支持 UEFI，因此必须手动安装与配置。

本页只提及可能运行 DragonFly BSD 的硬件的一小部分；如果某硬件不在列表中，只表示没人测试过或报告其工作状态。

## 笔记本电脑 {#笔记本电脑}

- Lenovo ThinkPad：X200、X220、X250、X260、T420、T480s
- Lenovo Ideapad：Y500
- Dell Latitude E7240
- Apple MacBook Pro 8,2

## 台式机 {#台式机}

Aleutia T2

- 1.8 GHz Intel Atom 64 位 2 核 2 超线程 CPU，4 GB RAM。
- 显示器（包括 X）、声音（snd_hda）、USB（通过从 U 盘安装测试）、硬盘、网络以及 PS/2 鼠标与键盘都工作。

Apple MacMini

- 2012 Intel i5，8 GB RAM
- 显示器（Intel HD4000）、声音（snd_hda）、以太网（if_bnx）都正常
- Wi-Fi 不工作，蓝牙未测试

CompuLab MintBox Mini FITLET

- CPU AMD A4 Micro-6400T，4GB RAM，64GB mSATA
- 在 Settings-Appearance 中调整样式与字体后 XFCE 桌面正常
- 声音正常；在 /boot/loader.conf 中放入 `snd_driver_load="YES"` 加载所有驱动
- 从 HDMI 到电视显示器声音正常
- 从前置耳机插孔声音正常（/etc/sysctl.conf 中 hw.snd.default_unit=2）
- 附带的无线 run0 USB 适配器正常；/boot/loader.conf 中 `if_run_load="YES"`
- 从 USB 闪存盘安装
- 注意：图形/字体显示较差

Dell Optiplex 740

- AMD Athlon CPU，Nvidia Geforce 6150 LE GPU（304 legacy）

PowerSpec N108

- Celeron G1820 2.7Ghz CPU

## 显卡 {#显卡}

- Intel GPU 支持到 Coffeelake 一代（2017–2018 年机器）

## 主板与芯片组 {#主板与芯片组}

大多数使用 Intel 或 AMD 芯片组的台式机与服务器级主板都受支持；本节列出的设备已知与 DragonFly BSD 配合得非常好。

### 台式机主板 {#台式机主板}

- Gigabyte UD2H / UD3H 系列（例如）
- Gigabyte 880GM-UD2H 工作极好，除了其软件 RAID AHCI 控制器——那不是真正的 RAID 控制器。
- Asrock H77 主板；一切都受支持。
- Asrock 与 Gigabyte socket 1150（Haswell）主板

### 服务器主板 {#服务器主板}

- Supermicro X7SPA-H（Atom）
- Supermicro X8 系列
- Dell r210
- Dell r410
- Supermicro X9 系列
- Supermicro X10 系列（Haswell/Broadwell Xeon）

## 存储 {#存储}

### SATA 控制器 {#sata-控制器}

- Intel ICH7 及更新芯片组
- AMD 700 系列芯片组
- Silicon Image 3124/3132 芯片组

### SATA RAID 控制器 {#sata-raid-控制器}

由 arcmsr(4) 驱动支持的设备：

- Areca ARC-1200
- Areca ARC-1210

由 twa(4) 驱动支持的设备：

- 3Ware 9650SE 系列

### SAS RAID 控制器 {#sas-raid-控制器}

这些控制器可以使用 SAS 与 SATA 硬盘。

由 arcmsr(4) 驱动支持的设备：

- Areca ARC-1212 与 ARC-1222
- Areca ARC-1213 与 ARC-1223
- Areca ARC-1680-ix
- Areca ARC-1880 与 ARC-1882 系列

由 mfi(4) 驱动支持的设备：

- LSI MegaRAID SAS 8408E

由 mps(4) 驱动支持的设备：

- 基于 LSI Logic SAS2008 的控制器，例如 Asus PIKE 2008

由 twa(4) 驱动支持的设备：

- 3Ware 9690SA-4i

由 tws(4) 驱动支持的设备：

- 3Ware 9750-4i

## 网络 {#网络}

### 千兆以太网适配器 {#千兆以太网适配器}

由 em(4) 驱动支持的设备：

- Intel 82540、82541ER、82541PI、82542、82543、82544、82545、82546、82546EB、82546GB、82547
- Intel 82571、81572、82573 与 82574

igb(4) 驱动为基于 Intel 82575 与 82576 以太网控制器芯片的 PCI Express 千兆以太网适配器提供支持。

re(4) 驱动支持 Realtek RTL8169、RTL8169S、RTL8110S、RTL8168S、RTL8111S 与 RTL8101E 以太网芯片组。

### 万兆以太网适配器 {#万兆以太网适配器}

mxge(4) 驱动支持基于 Myricom LANai Z8E 芯片的万兆以太网适配器。

ixgbe(4) 驱动支持基于 82598 与 82599 芯片家族的 Intel PRO/10GbE 适配器。

## 有问题的硬件 {#有问题的硬件}

本节列出的产品已知与 DragonFly BSD 存在严重问题或完全无法工作。

- Asus M2N4-SLI：该型号的 USB 不工作

- HP Pavilion dv7 笔记本电脑：截至 2012-07，由于其固件中损坏的 ACPI 中断路由，无法在这些机器上运行 DragonFly BSD。
