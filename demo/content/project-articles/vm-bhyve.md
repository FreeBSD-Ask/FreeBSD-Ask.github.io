+++
title = "vm-bhyve Wiki"
template = "page.html"
weight = 4
date = 2026-12-15T22:49:30+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/vm-bhyve.md"
nav_key = "project-articles/vm-bhyve"
edit_path = "vm-bhyve.md"
updated = "2026-12-15T22:49:30+08:00"
prev = { title = "目录", path = "@/project-articles/mu-lu.md" }
next = { title = "参与 FreeBSD", path = "@/project-articles/wei-freebsd-zuo-gong-xian.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "vm-bhyve Wiki\nvm bhyve Wiki { vm bhyve wiki} 原文：vm bhyve Wiki 摘要 { 摘要} vm bhyve 是 FreeBSD 上的虚拟机管理工具。本文译自其官方 Wiki，介绍安装、Guest 管理、虚拟磁盘与网卡、数据存储、虚拟交换机、NAT 配置，以及各类客户机的安装要点。 功能 { 功能} 以下清单（相当）完整地列出了 vm bhyve 当前支持的功能。除非另有说明，所有功能对各类 guest 均可用。 配置文件简单，可轻松手工编辑 FreeBSD guest（含 pfSense 这类基于 FreeBSD 的软件） Linux / OpenBSD / NetBSD guest Windows guest SmartOS guest guest 模板，可用于为新建 guest 指定配置、磁盘、网络等 支持运行在 ZFS 或其他任意文件系统之上 多数据存储：可创建多个位置存放虚拟机数据 支持稀疏文件、zvol、sparse zvol 或自定义磁盘设备 在 控制台或标准输入输出上运行 guest 与安装程序 为控制台动态分配 nmdm 设备 为网络动态分配 tap 设备 任意数量的虚拟交换机，接口动态创建并桥接 虚拟交换机支持 VLAN 虚拟交换机支持 NAT 可将 guest 接入手工配置的桥接（ ） guest 与虚拟交换机的详细信息输出（ 与 ） g\nvm-bhyve Wiki {#vm-bhyve-wiki}\n摘要 {#摘要}\n功能 {#功能}\n路线图 {#路线图}\n1.3 版本（开发版本） {#_1-3-版本-开发版本}\n1.2 版本（当前 FreeBSD Ports 版本） {#_1-2-版本-当前-freebsd-ports-版本}\n1.1 版本 {#_1-1-版本}\n1.0 版本 {#_1-0-版本}\n0.12.5 版本（已完成） {#_0-12-5-版本-已完成}\n0.12 版本（已完成） {#_0-12-版本-已完成}\n0.11 版本（已完成） {#_0-11-版本-已完成}\n0.10 版本（已完成） {#_0-10-版本-已完成}\n简单开始 {#简单开始}\n完整示例模板 {#完整示例模板}\n模板示例（FreeBSD guest） {#模板示例-freebsd-guest}\n使用 tmux {#使用-tmux}\nvm list |grep fbsd\ntmux ls\n受支持的 Guest 示例 {#受支持的-guest-示例}\nFreeBSD / pfSense / MidnightBSD {#freebsd-pfsense-midnightbsd}\nWindows {#windows}\n若版本低于 Windows 10，需要设置 sectorsize\nNetBSD {#netbsd}\nOpenBSD {#openbsd}\nresflash {#resflash}\nOpenBSD（UEFI） {#openbsd-uefi}\nAlpine Linux {#alpine-linux}\nCentOS 6 (LVM) {#centos-6-lvm}\nCentOS 7 {#centos-7}\nRedHat 6.5 (LVM) {#redhat-6-5-lvm}\nDebian & Ubuntu (Grub) {#debian-ubuntu-grub}\nDebian UEFI {#debian-uefi}\nUbuntu UEFI {#ubuntu-uefi}\nVyOS {#vyos}\nRouterOS (CHR) {#routeros-chr}\nGentoo {#gentoo}\nOpenWRT {#openwrt}\nOpenWRT UEFI {#openwrt-uefi}\n虚拟磁盘 {#虚拟磁盘}\n普通稀疏文件 {#普通稀疏文件}\n稀疏 ZVOL {#稀疏-zvol}\n自定义磁盘 {#自定义磁盘}\n带选项的普通稀疏文件 {#带选项的普通稀疏文件}\n自定义 ZVOL 磁盘 {#自定义-zvol-磁盘}\nzfs create -sV 50G -o volmode=dev path/to/dataset/zvol\nvm configure myguest\nVirtIO 9p 共享 {#virtio-9p-共享}\nvm configure myguest\nmount -t 9p -o trans=virtio sharename /local/mount/point/of/share\n虚拟网卡 {#虚拟网卡}\n基本示例：连接到“public”虚拟交换机 {#基本示例-连接到-public-虚拟交换机}\n自定义 MAC 地址 {#自定义-mac-地址}\n自定义网络设备 {#自定义网络设备}\n数据存储 {#数据存储}\nvm datastore list\nvm datastore add ssd zfs:sys/data/vm2\nvm datastore list\nvm create -d ssd -t centos7 -s 50G centos-ssd\nvm list\n# vm info fb2\n虚拟交换机 {#虚拟交换机}\n查看虚拟交换机信息 {#查看虚拟交换机信息}\nvm switch list\nvm switch info public\n创建名为“public”的简单交换机 {#创建名为-public-的简单交换机}\nvm switch create public\nvm switch add public em0\n分配 VLAN 编号 {#分配-vlan-编号}\nvm switch vlan public 10\nvm switch vlan public 0\n使用自定义 bridge {#使用自定义-bridge}\nvm switch create -t manual -b bridge0 customswitch\nNAT {#nat}\n故障排除 {#故障排除}\nNAT 配置 {#nat-配置}\n主机配置 {#主机配置}\nsysctl net.inet.ip.forwarding=1\nservice pf start\nvm-bhyve {#vm-bhyve}\nvm switch create -a 192.168.8.1/24 public     <-- 如果新建交换机\nvm switch address public 192.168.8.1/24       <-- 如果已有想用的交换机\nvm switch list\nDHCP / dnsmasq {#dhcp-dnsmasq}\n为 Guest 配置 Grub {#为-guest-配置-grub}\n不指定任何配置 {#不指定任何配置}\nGuest 中的 grub.cfg GRUB2 配置文件位于非标准位置 {#guest-中的-grub-cfg-grub2-配置文件位于非标准位置}\ngrub.cfg 配置位于其他分区 {#grub-cfg-配置位于其他分区}\nGuest 中没有 GRUB2 时使用自定义引导命令 {#guest-中没有-grub2-时使用自定义引导命令}\n安装器命令 {#安装器命令}\n运行 Windows {#运行-windows}\npkg install bhyve-firmware\nGuest 配置 {#guest-配置}\nvm create -t windows winguest\n安装 {#安装}\nvm install winguest Windows-Installer.iso\n添加 VirtIO 网络驱动 {#添加-virtio-网络驱动}\n关于 CPU {#关于-cpu}\n关于 NVMe 支持 {#关于-nvme-支持}\n运行 OmniOS {#运行-omnios}\n下载最新发布版 {#下载最新发布版}\n开始安装 {#开始安装}\nrpool 创建失败的修复 {#rpool-创建失败的修复}\n修复“internal error: Argument out of domain” {#修复-internal-error-argument-out-of-domain}\n在 OmniOSce 中配置串行控制台 {#在-omniosce-中配置串行控制台}\nUEFI 图形界面（VNC） {#uefi-图形界面-vnc}\n更新 vm-bhyve {#更新-vm-bhyve}\n使用受支持的 FreeBSD 版本 {#使用受支持的-freebsd-版本}\n获取最新的 UEFI 固件 {#获取最新的-uefi-固件}\n更新 guest 配置 {#更新-guest-配置}\n其他配置选项 {#其他配置选项}\n输出信息说明 {#输出信息说明}\nvm info guest {#vm-info-guest}\n主要信息 {#主要信息}\n状态 {#状态}\n数据存储 {#数据存储-1}\n加载器 {#加载器}\nUUID {#uuid}\nUEFI {#uefi}\nCPU {#cpu}\n内存 {#内存}\n常驻内存 {#常驻内存}\n控制台端口 {#控制台端口}\n网络接口 {#网络接口}\n编号 {#编号}\n模拟 {#模拟}\n虚拟交换机 {#虚拟交换机-1}\n固定 MAC 地址 {#固定-mac-地址}\n固定设备 {#固定设备}\n活动设备 {#活动设备}\n描述 {#描述}\nMTU {#mtu}\nbridge {#bridge}\n接收字节数 {#接收字节数}\n发送字节数 {#发送字节数}\n虚拟磁盘 {#虚拟磁盘-1}\n编号 {#编号-1}\n设备类型 {#设备类型}\n模拟 {#模拟-1}\n选项 {#选项}\n系统路径 {#系统路径}\n字节大小 {#字节大小}\n已用字节数 {#已用字节数}\nvm switch info {#vm-switch-info}\n主要信息 {#主要信息-1}\n类型 {#类型}\n标识 {#标识}\nVLAN {#vlan}\nNAT {#nat-1}\n物理端口 {#物理端口}\n接收字节数 {#接收字节数-1}\n发送字节数 {#发送字节数-1}\n虚拟端口 {#虚拟端口}\n设备 {#设备}\nVM {#vm}\nUEFI 引导下的串行控制台输出 {#uefi-引导下的串行控制台输出}\nUbuntu 20.20 LTS {#ubuntu-20-20-lts}\nUbuntu 22.04 LTS {#ubuntu-22-04-lts}\nCentOS 7 {#centos-7-1}\n保留此前的取值（...），并追加控制台配置\nAlmaLinux 8 {#almalinux-8}\n迁移虚拟机 {#迁移虚拟机}\n将虚拟机从主机迁移到远程主机 {#将虚拟机从主机迁移到远程主机}\n云镜像 {#云镜像}\n使用云镜像 {#使用云镜像}\n使用 cloud-init {#使用-cloud-init}\nUbuntu 云镜像示例配置文件 {#ubuntu-云镜像示例配置文件}\n➜  .templates cat ubuntu-cloud.conf\nvm-bhyve 命令行接口 {#vm-bhyve-命令行接口}\n🔧 全局与系统命令 {#🔧-全局与系统命令}\n🖧 交换机管理 {#🖧-交换机管理}\n💾 数据存储管理 {#💾-数据存储管理}\n🖥️ 虚拟机管理 {#🖥️-虚拟机管理}\n🚀 批处理与电源控制 {#🚀-批处理与电源控制}\n🧩 高级与其他 {#🧩-高级与其他}\n💿 镜像与 ISO {#💿-镜像与-iso}\n代码布局 {#代码布局}\n./vm {#vm-1}\n./lib/vm-cmd {#lib-vm-cmd}\n./lib/vm-config {#lib-vm-config}\n./lib/vm-core {#lib-vm-core}\n./lib/vm-guest {#lib-vm-guest}\n./lib/vm-info {#lib-vm-info}\n./lib/vm-rctl {#lib-vm-rctl}\n./lib/vm-run {#lib-vm-run}\n./lib/vm-switch {#lib-vm-switch}\n./lib/vm-sysrc {#lib-vm-sysrc}\n./lib/vm-util {#lib-vm-util}\n./lib/vm-zfs {#lib-vm-zfs}\n代码风格 {#代码风格}\n变量 {#变量}\n函数 {#函数}\n代码风格 {#代码风格-1}\n注释 {#注释}\n缩进与行长 {#缩进与行长}\nif 语句 {#if-语句}\n检查某项条件\n检查另一项条件\n返回值 {#返回值}\ncase 语句 {#case-语句}\nGuest 示例 {#guest-示例}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# vm-bhyve Wiki {#vm-bhyve-wiki}

- 原文：[vm-bhyve Wiki](https://github.com/churchers/vm-bhyve/wiki)

## 摘要 {#摘要}

vm-bhyve 是 FreeBSD 上的虚拟机管理工具。本文译自其官方 Wiki，介绍安装、Guest 管理、虚拟磁盘与网卡、数据存储、虚拟交换机、NAT 配置，以及各类客户机的安装要点。

## 功能 {#功能}

以下清单（相当）完整地列出了 vm-bhyve 当前支持的功能。除非另有说明，所有功能对各类 guest 均可用。

- 配置文件简单，可轻松手工编辑
- FreeBSD guest（含 pfSense 这类基于 FreeBSD 的软件）
- Linux / OpenBSD / NetBSD guest
- Windows guest
- SmartOS guest
- guest 模板，可用于为新建 guest 指定配置、磁盘、网络等
- 支持运行在 ZFS 或其他任意文件系统之上
- 多数据存储：可创建多个位置存放虚拟机数据
- 支持稀疏文件、zvol、sparse-zvol 或自定义磁盘设备
- 在 `nmdm` 控制台或标准输入输出上运行 guest 与安装程序
- 为控制台动态分配 nmdm 设备
- 为网络动态分配 tap 设备
- 任意数量的虚拟交换机，接口动态创建并桥接
- 虚拟交换机支持 VLAN
- 虚拟交换机支持 NAT
- 可将 guest 接入手工配置的桥接（`vm switch import myswitch bridgeX`）
- guest 与虚拟交换机的详细信息输出（`vm info` 与 `vm switch info`）
- guest 可挂载多块磁盘设备（UEFI guest 最多 3 块）
- 多块网络适配器
- PCI 直通
- 可为 guest 指定 UTC 时间
- 可通过配置文件为 guest 启用 `virtio-rnd` 设备
- 所有需要 grub 命令的 `grub-bhyve` guest 都使用自定义 grub 配置文件。这些 guest 会显示启动菜单，可从 guest 控制台进入。
- 可对基于 ZFS 的 guest 做快照、回滚与克隆
- 提供命令为基于 ZFS 的 guest 创建镜像，并据该镜像部署新 guest
- 可设置 rctl 限制

## 路线图 {#路线图}

### 1.3 版本（开发版本） {#_1-3-版本-开发版本}

- [ ] 用户可控制直通设备所用的 slot/function，也可配置自动分配设备时 vm-bhyve 从哪个 slot 开始。
- [ ] 可通过 `wired_memory="yes"` 控制 wired memory。注意，不能再借助 `bhyve_options="-S"` 达到这一目的。`bhyve_options` 仍然存在，但我们不再扫描其中的 `-S` 以把同一选项传给 bhyveload。
- [ ] 使用新的 bhyve CPU 语法控制 CPU 拓扑。据我所知，这要求主机为 FreeBSD 12。
- [ ] 新增选项 `graphics_vga=on|off|io`，用于控制 `vga` fbuf 参数。在 UEFI 下运行 OpenBSD 的步骤中指定了该设置。
- [ ] 若安装介质文件名不以 `.iso` 结尾，vm-bhyve 现在会自动改用 `ahci-hd`。我们还会把该设备设为只读。

### 1.2 版本（当前 FreeBSD Ports 版本） {#_1-2-版本-当前-freebsd-ports-版本}

这是当前开发版本，新增以下特性：

- [ ] 单个控制器最多支持 32 个 AHCI 设备。此前 bhyve 会为每个设备新增一个 AHCI 控制器，这尤其严重限制了可附加到 UEFI guest 的设备数量。（仅限 FreeBSD 12）
- [ ] 新增命令 `vm set` 与 `vm get`，用于管理全局配置变量。目前可用的变量只有 `console`，但这为更多基本功能实现可配置化铺平了道路。
- [ ] “交互模式”：在 `tmux` 会话内启动 guest。与常规模式不同，`tmux` 会话不会分离，体验接近前台模式。交互模式的好处在于该 tmux 会话可以分离，guest 会继续在后台运行。
- [ ] 支持命令部分匹配，例如可用 `vm sw l` 这类命令列出虚拟交换机。
- [ ] 1.2 默认对所有 guest 使用 UTC 时钟，除非明确禁用。这样更一致，也更可预期。
- [ ] “media”数据存储。如果某个目录里放满了 ISO 镜像，把它们全部复制到 **$vm_dir/.iso** 意义不大。现在只需把该目录添加为媒体数据存储，我们便会在其中查找 ISO 文件。运行安装命令时也接受 ISO 的完整路径，并会在当前目录中查找。
- [ ] 命令 `vm start` 现在可同时启动多个 guest。
- [ ] 重构虚拟交换机。桥接现在按交换机命名，代码也做了模块化
- [ ] 改进对 virtio-console 设备的支持

### 1.1 版本 {#_1-1-版本}

- [ ] 引入“datastore”（数据存储）概念与 `vm datastore` 命令集。这样可创建多个存放虚拟机的位置。guest 可创建在指定数据存储上，查找用户指定的 guest 时会搜索所有位置。
- [ ] 把“全局”配置移入 **$vm_dir/.config/system.conf**。有一小段时间，`switch` 与 `datastore` 各有一份配置文件。现在两者合并，并新增 `__config` 系列函数来加载与访问该文件，不必再频繁调用 `sysrc`。
- [ ] 移除配置项 `guest`。对需要加载器的 guest，用户须自行确保指定了 `loader="grub"` 或 `loader="bhyveload"`。
- [ ] 支持通过 VNC 输出 UEFI 图形界面。
- [ ] 支持用 `tmux` 替代 `cu` 作为 guest 的串行控制台。

### 1.0 版本 {#_1-0-版本}

当前计划是让现有代码库（截至 0.12.5）在经过几周确认无明显缺陷后成为 v1.0。我对现有功能集满意。FreeBSD、Linux、NetBSD、OpenBSD、Windows 的多个版本都已测试，表现正常。我曾把 5 个不同的 guest 设为随主机启动，都能正常启动。

截至 4 月 15 日，现有代码已提升为 1.0-beta。我计划让它在 beta 状态停留一到两周，期间的改动只递增修订号/构建号（现在是独立的整数）。之后转入 1.0 并提交 Port 更新。此后的功能改动都归入 1.1，暂时大概只在 GitHub 发布。我不想向 FreeBSD 频繁提交 Port 更新；想要最新功能的用户可从 GitHub 下载，其余用户可从 Ports 取得稳定的 1.0。

该版本现在分出了 1-0.stable 分支。待我确认可以脱离 beta，Ports 就会更新到此版本。版本号简化为 1.0，另附构建号。若需修复，修复在该分支完成，必要时以 1.0-pX 的版本号更新 Ports。

### 0.12.5 版本（已完成） {#_0-12-5-版本-已完成}

- [ ] grub guest 默认使用分区 1，因此若分区 1 正确（多数情况如此），配置中无需再指定分区选项。
- [ ] 新增 `-f` 前台选项，可让 guest（及安装程序）在前台运行。这在安装时非常实用，运行 `vm install` 后无需再连接控制台。

### 0.12 版本（已完成） {#_0-12-版本-已完成}

- [ ] 新增对 rctl 限制的支持

### 0.11 版本（已完成） {#_0-11-版本-已完成}

更新 `grub-bhyve` 支持，现在改用主机上自动生成的 `grub.cfg` 文件，不再把启动命令直接传给加载器。这带来以下好处：

- [ ] 加载器始终运行在 guest 控制台上，因此 guest 无法启动时，用户可用 `vm console` 命令访问加载器。
- [ ] 用户从控制台重启 guest 时，加载器会出现，用户可选择启动默认项（将自动启动），也可进入 grub 命令行。
- [ ] 在旧版本中，若启动命令有误，`grub-bhyve` 可能挂起并占满 100% CPU。此问题不应再出现。
- [ ] 安装与启动都不再需要 `boot` 命令，配置文件因此得到简化。

### 0.10 版本（已完成） {#_0-10-版本-已完成}

完全重写 `grub-bhyve` 支持。用户可用 `grub_installX` 与 `grub_runX` 选项完全控制传给加载器的启动与安装命令。

## 简单开始 {#简单开始}

安装 vm-bhyve 并启动 FreeBSD guest 所需命令的简明概览。

```sh,label=sh
1. pkg install vm-bhyve [grub2-bhyve sysutils/bhyve-firmware]
2. zfs create pool/vm
3. sysrc vm_enable="YES"
4. sysrc vm_dir="zfs:pool/vm"
5. vm init
6. cp /usr/local/share/examples/vm-bhyve/* /mountpoint/for/pool/vm/.templates/
7. vm switch create public
8. vm switch add public em0
9. vm iso ftp://ftp.freebsd.org/pub/FreeBSD/releases/ISO-IMAGES/10.3/FreeBSD-10.3-RELEASE-amd64-bootonly.iso
10. vm create myguest
11. vm install [-f] myguest FreeBSD-10.3-RELEASE-amd64-bootonly.iso
12. vm console myguest
```

**第 1 行**

安装 `vm-bhvye`。

如需 Linux grub 支持，则安装软件包 `grub2-bhyve`；如需运行包括 Windows 在内的 UEFI 可启动系统，则安装 UEFI 相关 Port。

**第 2 行**

为虚拟机创建数据集。若不使用 ZFS，创建一个普通目录即可。

**第 3-4 行**

在 **/etc/rc.conf** 中启用 `vm-bhyve`，并设置要使用的数据集。若不使用 ZFS，只需设置 `$vm_dir="/my/vm/folder"`。

**第 5 行**

运行 `vm init` 命令，在 **$vm_dir** 下创建所需目录并加载内核模块。

**第 6 行**

安装 `vm-bhyve` 附带的示例模板。

**第 7-8 行**

创建名为“public”的虚拟交换机，并把你的网络接口附加到其上。把 `em0` 换成连接本机网络所用的接口。

**第 9 行**

从 FTP 站点下载一份 FreeBSD。

**第 10-12 行**

使用 FreeBSD 的 `default.conf` 模板创建新 guest，运行安装程序，然后连接到其控制台。此后按常规流程完成安装即可。在安装命令前加上 `-f` 选项，guest 会直接在你的终端上运行，因此无需再执行 `vm console` 命令。（请注意，`-f` 选项仅在 `vm-bhyve-0.12.5+` 中受支持。）

## 完整示例模板 {#完整示例模板}

以下是运行 FreeBSD guest 的完整模板示例。

其他操作系统的配置示例见 [Supported Guest Examples](https://github.com/churchers/vm-bhyve/wiki/Supported-Guest-Examples) 页面。

所有模板都存放在 **$vm_dir/.templates** 内，文件名应为 `[my-template-name].conf`。模板数量不限，创建 guest 时按如下方式指定：

```sh,label=sh
vm create -t my-template-name myguest
```

创建 guest 时若未指定模板名称，则使用 `default.conf`。

### 模板示例（FreeBSD guest） {#模板示例-freebsd-guest}

```ini,label=ini
loader="bhyveload"
cpu=2
memory=512M
disk0_type="virtio-blk"
disk0_name="disk0.img"
disk0_dev="file"
network0_type="virtio-net"
network0_switch="public"
```

**第 1 行**

FreeBSD guest 需要用 `bhyveload` 加载器引导。

**第 2-3 行**

该 guest 的 CPU 核心数与内存大小。memory 选项的末尾可以是 `M` 或 `G`。

**第 4-6 行**

第一块磁盘的选项，也就是 guest 启动所用的磁盘。`disk0_dev` 选项不是必需的，默认值为 `file`。也可以使用 ZVOL 或自定义磁盘，详见磁盘示例页面。

**第 7-8 行**

第一块网络适配器的选项。若无需网络，可去掉这些选项。目前唯一支持的接口类型是 `virtio-net`。该接口若能找到 `public` 虚拟交换机，就会自动连接到它。

## 使用 tmux {#使用-tmux}

默认情况下，`vm-bhyve` 使用 `cu`/`nmdm` 作为控制台会话管理工具。如果你更愿意让虚拟机运行在 `tmux` 会话中，v1.1+ 起支持这种做法。只需在 **$vm_dir/.config/system.conf** 中设置 `console` 选项：

```sh,label=sh
vm set console=tmux
```

设置后，此后启动的每个新 guest 都会关联一个 tmux 会话。会话名称与 guest 名称相同，不过你也可以用标准的 `vm console guest` 命令附着到该 tmux 会话。

```sh,label=sh
# vm list |grep fbsd
fbsd            default         bhyveload   2      256M      -                    No           Running (88761)
# tmux ls
fbsd: 1 windows (created Tue Jun 28 10:42:22 2016) [168x46]
```

## 受支持的 Guest 示例 {#受支持的-guest-示例}

本页列出经过测试的 guest，并说明让安装器与 guest 得以启动所需的配置选项。目标是汇集成一份配置清单，供你在自己的模板中选用。多数情况下，guest 都是按其默认安装选项测试的。

如果你成功运行了本页尚未列出的 guest 操作系统，请告知我，以便更新清单。

请注意，这些示例省略了网络与磁盘设置，因为所有 guest 的格式完全相同。可用的各种配置请参见虚拟网卡与虚拟磁盘示例页面。

所有 guest 都需要 cpu 与内存选项，写法很简单：

```ini,label=ini
cpu=1
memory=512M
```

若运行 `vm-bhyve-0.11` 或更新版本，grub guest 不再需要 `boot` 命令，因此安装与运行时都可从 guest 配置文件中删去该选项。

在 `vm-bhyve-0.12.5` 中，只要分区 1（msdos1/openbsd1）正确，任何 `grub-bhyve` guest 都不再需要 `grub_run_partition` 选项。

完整可用配置选项及其说明，请参见手册页或 sample-templates 目录下的 `config.sample`。

### FreeBSD / pfSense / MidnightBSD {#freebsd-pfsense-midnightbsd}

该配置文件应支持 FreeBSD 与 MidnightBSD 的所有版本。对 pfSense，我使用了嵌入式内核选项，效果良好。

```ini,label=ini
guest="freebsd"
loader="bhyveload"
```

### Windows {#windows}

建议为 Windows 至少分配 1G 内存，磁盘仿真需要使用 `ahci-hd`。

```ini,label=ini
guest="windows"
uefi="yes"
disk0_type="ahci-hd"
# 若版本低于 Windows 10，需要设置 sectorsize
disk0_opts="sectorsize=512"
```

### NetBSD {#netbsd}

```ini,label=ini
guest="generic"
loader="grub"
grub_install0="knetbsd -h -r cd0a /netbsd"
grub_install1="boot"
grub_run0="knetbsd -h -r ld0a (hd0,msdos1)/netbsd"
grub_run1="boot"
```

### OpenBSD {#openbsd}

以下示例针对 OpenBSD 6.2 amd64，因为安装命令中包含版本号与架构。我成功运行过 5.2，其他版本只要更新安装命令中的版本号也应正常。据报告 i386 guest 同样可用，同样需要按需更新安装命令。

```ini,label=ini
loader="grub"
cpu=1
memory=256M
network0_type="virtio-net"
network0_switch="public"
disk0_type="virtio-blk"
disk0_name="disk0.img"
grub_install0="kopenbsd -h com0 /6.2/amd64/bsd.rd"
grub_run0="kopenbsd -h com0 -r sd0a /bsd"
bhyve_options="-w"
```

### resflash {#resflash}

resflash 是用于 USB 闪存的 OpenBSD 弹性镜像，也很适合充当虚拟网络设备。以下示例针对 resflash 20171202_1952 amd64。

```ini,label=ini
loader="grub"
cpu=1
memory=256M
network0_type="virtio-net"
network0_switch="public"
disk0_type="virtio-blk"
disk0_name="disk0.img"
grub_run_partition="openbsd4"
grub_run0="kopenbsd -h com0 -r sd0d /bsd"
bhyve_options="-w"
```

启动步骤如下：

```sh,label=sh
vm create -t resflash resflash-vm
vm configure resflash-vm
cd /my/vm/resflash-vm
fetch https://stable.rcesoftware.com/pub/resflash/6.2/amd64/install/resflash-amd64-com0-115200-20171202_1952.img.gz
gunzip resflash-amd64-com0-115200-20171202_1952.img.gz
mv resflash-amd64-com0-115200-20171202_1952.img disk0.img
vm -f start resflash-vm
```

### OpenBSD（UEFI） {#openbsd-uefi}

以 UEFI 模式安装 OpenBSD 并通过 VNC 访问的模板：

```ini,label=ini
loader="uefi"
uefi_vars="yes"
cpu=4
memory=8G
network0_type="virtio-net"
network0_switch="public"
disk0_type="virtio-blk"
disk0_name="disk0.img"
bhyve_options="-w"
graphics="yes"
xhci_mouse="yes"
graphics_res="1920x1080"
```

ZVOL 示例：

```ini,label=ini
loader="uefi"
cpu=4
memory=4G
network0_type="virtio-net"
network0_switch="public"
disk0_name="disk0"
disk0_type="virtio-blk"
disk0_dev="sparse-zvol"
disk0_size="1T"
#bhyve_options="-w"
graphics="yes"
xhci_mouse="yes"
graphics_res="1920x1080"
```

OpenBSD UEFI 注意事项：

- 安装器默认会选错根磁盘，请确保选择正确的磁盘（sd1）。
- 安装完成后执行 `vm poweroff openbsd-vm`，否则 VM 会重启进入安装盘。
- 使用 UEFI 时，安装盘必须是 `.img`，不能用 `.iso` 光盘。
- `# vm iso https://cdn.openbsd.org/pub/OpenBSD/7.6/amd64/install76.img`

### Alpine Linux {#alpine-linux}

Alpine 的麻烦之处在于，安装 CD 上的文件对每种 Alpine 变体使用不同后缀。基本文件名为 `vmlinuz-[suffix]` 与 `initramfs-[suffix]`。请据此调整 VM 的 `.conf` 文件：

| Alpine 变体 | 后缀 |
| :---: | :---: |
| standard | vanilla |
| virtual | virt |

Alpine Virtual 的模板：

```ini,label=ini
loader="grub"
cpu=1
memory=512M
network0_type="virtio-net"
network0_switch="public"
disk0_type="virtio-blk"
disk0_name="disk0.img"
grub_install0="linux /boot/vmlinuz-virt initrd=/boot/initramfs-virt alpine_dev=cdrom:iso9660 modules=loop,squashfs,sd-mod,usb-storage,sr-mod"
grub_install1="initrd /boot/initramfs-virt"
grub_run0="linux /boot/vmlinuz-virt root=/dev/vda3 modules=ext4"
grub_run1="initrd /boot/initramfs-virt"
```

旧版模板：

```ini,label=ini
guest="linux"
loader="grub"
grub_install0="linux /boot/grsec initrd=/boot/initramfs-grsec alpine_dev=cdrom:iso9660 modules=loop,squashfs,sd-mod,usb-storage,sr-mod"
grub_install1="initrd /boot/initramfs-grsec"
grub_install2="boot"
grub_run_partition="msdos1"
grub_run0="linux /boot/vmlinuz-grsec root=/dev/vda3 modules=ext4"
grub_run1="initrd /boot/initramfs-grsec"
grub_run2="boot"
```

### CentOS 6 (LVM) {#centos-6-lvm}

请注意，CentOS 的 kernel 与 initramfs 文件都含内核版本号，因此如果你的系统没有内核 `2.6.32-573.el6`，需要相应修改。

如果你熟悉 Linux，可以在 guest 中安装 grub2，并让 `vm-bhyve` 改用 grub 配置文件。默认情况下，`vm-bhyve` 在 **/boot/grub/grub.cfg** 中查找 grub 配置文件，也可通过配置项 `grub_run_dir` 与 `grub_run_file` 控制。（参见下文 CentOS 7 示例，该示例使用 guest 中的 **/grub2/grub.cfg** 启动）

```ini,label=ini
guest="linux"
loader="grub"
grub_install0="linux /isolinux/vmlinuz"
grub_install1="initrd /isolinux/initrd.img"
grub_install2="boot"
grub_run_partition="msdos1"
grub_run0="linux /vmlinuz-2.6.32-573.el6.x86_64 root=/dev/mapper/VolGroup-lv_root"
grub_run1="initrd /initramfs-2.6.32-573.el6.x86_64.img"
grub_run2="boot"
```

### CentOS 7 {#centos-7}

```ini,label=ini
guest="linux"
loader="grub"
grub_install0="linux /isolinux/vmlinuz"
grub_install1="initrd /isolinux/initrd.img"
grub_install2="boot"
grub_run_partition="msdos1"
grub_run_dir="/grub2"
```

### RedHat 6.5 (LVM) {#redhat-6-5-lvm}

以下配置基于内核 `2.6.32-431.el6.x86_64`。如果你的内核版本不同，请按需修改下方配置。若不确定内核版本，可不指定 grub 命令启动 guest，再用 `vm console` 命令进入 bootloader，在 bootloader 中浏览 guest 找到正确的内核（`ls (hd0,1)/`）。

退出 bootloader 时，可手动输入正确的启动命令让 guest 完整启动，或输入 `exit` 让 bootloader 退出。照常规做法，使用 `~ + Ctrl+D` 退出控制台。

```ini,label=ini
guest="linux"
loader="grub"
grub_install0="linux /isolinux/vmlinuz"
grub_install1="initrd /isolinux/initrd.img"
grub_install2="boot"
grub_run_partition="msdos1"
grub_run0="linux /vmlinuz-2.6.32-431.el6.x86_64 root=/dev/mapper/VolGroup-lv_root"
grub_run1="initrd /initramfs-2.6.32-431.el6.x86_64.img"
grub_run2="boot"
```

### Debian & Ubuntu (Grub) {#debian-ubuntu-grub}

```ini,label=ini
guest="linux"
loader="grub"
grub_run_partition="msdos1"
```

此外，若需要 Ubuntu 14.04，还需添加以下内容，否则会停在 grub 提示符处：

```ini,label=ini
grub_run_dir="/grub"
grub_run_file="grub.cfg"
```

### Debian UEFI {#debian-uefi}

```ini,label=ini
loader="uefi"
cpu=2
memory=2G
network0_type="virtio-net"
network0_switch="public"
disk0_type="ahci-hd"
disk0_name="disk0.img"
disk0_size="10G"
graphics="yes"
xhci_mouse="yes"
graphics_res="1024x768"
graphics_wait="yes"
uefi_vars="yes"
```

### Ubuntu UEFI {#ubuntu-uefi}

与 Debian 类似，不使用 efivars，使用 zvol。

```ini,label=ini
loader="uefi"
cpu=4
memory=8G
network0_type="virtio-net"
network0_switch="public"
graphics="yes"
xhci_mouse="yes"
graphics_res="1920x1080"
zfs_zvol_opts="volblocksize=128k"
disk0_name="disk0"
disk0_dev="sparse-zvol"
disk0_type="virtio-blk"
disk0_size="1T"
```

### VyOS {#vyos}

必须设置磁盘扇区大小选项，否则安装器会输出错误信息。

```ini,label=ini
loader="grub"
disk0_opts="sectorsize=512"
grub_install0="linux /live/vmlinuz console=ttyS0 console=tty0 quiet initrd=/live/initrd.img boot=live nopersistent noautologin nonetworking nouser hostname=vyos"
grub_install1="initrd /live/initrd.img"
grub_install2="boot"
```

### RouterOS (CHR) {#routeros-chr}

根据[该讨论](https://forum.mikrotik.com/viewtopic.php?t=135648)，可以在 bhyve 中运行 RouterOS 6.x 的 CHR 版本。下面是一个配置示例。

```ini,label=ini
loader="grub"
cpu=2
memory="4G"
network0_type="virtio-net"
network0_switch="wan"
disk0_type="virtio-blk"
disk0_name="chr-6.44.5.img"
grub_run0="linux /boot/vmlinuz-64 crashkernel=16M"
grub_run1="initrd /boot/initrd.rgz"
```

对从 MikroTik 官网下载的镜像稍作修改后，即可按照[该教程给出的步骤](https://it-notes.dragas.net/2023/03/21/creating-a-mikrotik-chr-routeros-7-bhyve-vm-in-freebsd-2/)正常运行基于 RouterOS 7.x 的 CHR。

### Gentoo {#gentoo}

参见 [issue 186](https://github.com/churchers/vm-bhyve/issues/186)，此处使用 **/boot** 而非 **/isolinux**。

```ini,label=ini
loader="grub"
cpu=1
memory=256M
grub_install0="linux /boot/gentoo root=/dev/ram0 init=/linuxrc  dokeymap looptype=squashfs loop=/image.squashfs  cdroot"
grub_install1="initrd /boot/gentoo.igz"
network0_type="virtio-net"
network0_switch="public"
disk0_type="virtio-blk"
disk0_name="disk0.img"
```

安装完成后的可用配置如下：

```ini,label=ini
loader="grub"
cpu=1
memory=1024M
network0_type="virtio-net"
network0_switch="public"
disk0_type="virtio-blk"
disk0_name="disk0.img"
network0_mac="58:9c:fc:0e:4b:da"
grub_run_partition="2"
grub_run_dir="/grub"
```

### OpenWRT {#openwrt}

OpenWRT x86/64 可使用 uefi-csm 固件运行。下面是配置示例，只需下载最新的磁盘镜像并放入 VM 目录。VM 启动后，可通过 `vm console VM` 访问控制台。

```ini,label=ini
loader="uefi-csm"
cpu=2
memory=512M
network0_type="e1000"
network0_switch="public"
disk0_type="ahci-hd"
disk0_name="openwrt-19.07.1-x86-64-combined-ext4.img"
```

### OpenWRT UEFI {#openwrt-uefi}

以下配置使用 `uefi` 与 `virtio` 驱动运行，并为 LAN 增加了一个额外的 `switch`。

- 通过 `# vm switch create openwrt` 创建额外的 switch。

配置文件把 `network1` 的 switch 设为 `public`，因为 OpenWRT 会自动把 `eth1` 用作 WAN 并通过 DHCP 获取地址。

OpenWRT 还会自动把 `eth0` 的 LAN 子网设为 `192.168.1.0/24`，若 WAN 与 LAN 子网相同，会导致路由表出现问题。因此需要修改 LAN 子网。

- 下载 x86/64 ext4 EFI 镜像，用 gzip 解压，然后复制到 VM 目录并重命名为 `disk0.img`，覆盖已创建的 `disk0.img`。

`# vm iso https://downloads.openwrt.org/releases/24.10.0/targets/x86/64/openwrt-24.10.0-x86-64-generic-ext4-combined-efi.img.gz`

```ini,label=ini
loader="uefi"
graphics="yes"
xhci_mouse="yes"
graphics_res="1920x1080"
cpu=2
memory=512M
disk0_type="virtio-blk"
disk0_name="disk0.img"
debug="yes"
network0_type="virtio-net"
network0_switch="openwrt"
network1_type="virtio-net"
network1_switch="public"
```

## 虚拟磁盘 {#虚拟磁盘}

依据模板创建 guest 时，模板中指定的每块磁盘都会创建对应的磁盘镜像。如果希望在 guest 创建后添加磁盘，可以使用 `vm add` 命令，也可以先创建磁盘镜像，再手动更新配置文件。

以下是几种受支持的磁盘配置示例。

### 普通稀疏文件 {#普通稀疏文件}

```ini,label=ini
disk0_type="virtio-blk"
disk0_name="disk0.img"
```

### 稀疏 ZVOL {#稀疏-zvol}

非稀疏 zvol 也受支持，只需指定 `disk0_dev="zvol"`。

```ini,label=ini
disk0_type="virtio-blk"
disk0_name="disk0"
disk0_dev="sparse-zvol"
```

### 自定义磁盘 {#自定义磁盘}

这样可以自定义磁盘镜像的路径。磁盘可以是稀疏文件、ZVOL，甚至是 **/dev/** 下的真实磁盘。

```ini,label=ini
disk0_type="virtio-blk"
disk0_name="/dev/ada10"
disk0_dev="custom"
```

### 带选项的普通稀疏文件 {#带选项的普通稀疏文件}

```ini,label=ini
disk0_type="virtio-blk"
disk0_name="disk0.img"
disk0_opts="nocache,direct"
```

### 自定义 ZVOL 磁盘 {#自定义-zvol-磁盘}

如果想用 ZVOL 为现有 guest 附加一块额外磁盘，可按以下步骤操作。

首先为磁盘镜像创建新的 ZVOL。若不希望 ZVOL 为稀疏卷，去掉 `-s` 选项。

```sh,label=sh
# zfs create -sV 50G -o volmode=dev path/to/dataset/zvol
```

然后将其作为额外磁盘添加到 guest 配置文件中。

```sh,label=sh
# vm configure myguest

disk1_name="/dev/zvol/path/to/dataset/zvol"
disk1_type="virtio-blk"
disk1_dev="custom"
```

### VirtIO 9p 共享 {#virtio-9p-共享}

以下示例展示如何使用 VirtIO 9p 与 VM 共享文件或目录。

首先，在 guest 配置文件中添加以下内容：

```sh,label=sh
# vm configure myguest

disk1_type="virtio-9p"
disk1_name="sharename=/path/to/share"
disk1_dev="custom"
```

可选：在 `disk1_name` 后追加 `,ro`，把该共享设为只读。

在 FreeBSD guest 上，可用以下命令挂载 9p 共享：

```sh,label=sh
# mount -t 9p -o trans=virtio sharename /local/mount/point/of/share
```

持久化配置可通过 fstab(5) 完成：

```sh,label=sh
sharename          /local/mount/point/of/share    9p      trans=virtio,rw 0 0
```

## 虚拟网卡 {#虚拟网卡}

以下是一些可行的网络配置示例。

所有 guest 都支持多个网络接口。

### 基本示例：连接到“public”虚拟交换机 {#基本示例-连接到-public-虚拟交换机}

```ini,label=ini
network0_type="virtio-net"
network0_switch="public"
```

### 自定义 MAC 地址 {#自定义-mac-地址}

请注意，首次运行时，若网络接口没有 MAC 地址，`vm-bhyve` 会自动为其分配静态 MAC 地址，并写入配置文件。

```ini,label=ini
network0_type="virtio-net"
network0_switch="public"
network0_mac="00:11:22:33:44:55"
```

`bhyve` hypervisor 只接受以 `58:9c:fc` 开头的自定义 MAC 地址，否则会拒绝启动（与 guest 操作系统无关），且不会给出有用的错误信息。

### 自定义网络设备 {#自定义网络设备}

默认情况下，`vm-bhyve` 会为每个接口创建动态 tap 设备。如果你要做复杂配置、需要手动设置网络，这会成为问题，因为设备在启动 guest 之前并不存在。

指定自定义设备后，你可以通过 `rc.conf` 自行配置该设备。注意这里省略了配置项 `switch`。若指定了它，tap 设备会自动接入虚拟交换机。如果你已按需配置好自定义设备，可能并不需要这种行为，因此可以省略 switch 设置。

```ini,label=ini
network0_type="virtio-net"
network0_device="tap0"
```

## 数据存储 {#数据存储}

vm-bhyve 1.1 开始支持多个数据存储（datastore），并新增了一组用于管理它们的命令。

基本配置与以往相同。为 `vm-bhyve` 的配置与 guest 创建目录或 ZFS 数据集，并按常规在 **/etc/rc.conf** 中设置：

```ini,label=ini
vm_dir="zfs:sys/data/vm"
```

运行 `vm-bhyve` 时，该目录用于存放 ISO 文件与核心配置数据，同时也是虚拟机的默认数据存储。列出数据存储时会看到如下内容：

```sh,label=sh
# vm datastore list
NAME            TYPE        PATH                      ZFS DATASET
default         zfs         /data/vm                  sys/data/vm
```

输出显示数据存储的名称、类型与文件系统路径。对于 ZFS 存储，还会显示数据集名称。

可以用 `# vm datastore add <name> <spec>` 命令添加新的数据存储。名称只能由字母、数字与 `-.` 字符组成，最长 16 个字符。与 **/etc/rc.conf** 中的 `vm_dir` 一样，数据存储规范要么是目录路径，要么是 `zfs:pool/dataset`。请注意，我们不会替你创建目录或数据集，它们应已存在。

```sh,label=sh
# vm datastore add ssd zfs:sys/data/vm2
# vm datastore list
NAME            TYPE        PATH                      ZFS DATASET
default         zfs         /data/vm                  sys/data/vm
ssd             zfs         /data/vm2                 sys/data/vm2
```

可用 `# vm datastore remove <name>` 命令移除数据存储。该操作只从配置中移除数据存储，数据仍保留在原处。

创建虚拟机时，默认创建在默认数据存储上。你也可以用 `-d` 选项指定其他数据存储：

```sh,label=sh
# vm create -d ssd -t centos7 -s 50G centos-ssd
```

`list` 与 `info` 命令也已更新，可显示数据存储信息。

```sh,label=sh
# vm list
NAME            DATASTORE       LOADER      CPU    MEMORY    AUTOSTART    STATE
alpine          default         grub        1      512M      No           Stopped
centos          default         grub        1      512M      Yes [1]      Stopped
wintest         default         none        2      2G        No           Running (15087)
fb2             ssd             bhyveload   1      256M      No           Stopped
#
# vm info fb2
------------------------
Virtual Machine: fb2
------------------------
  state: stopped
  datastore: ssd
....
```

请注意，guest 名称在所有数据存储中仍需唯一。如果存在多个同名 guest（例如你添加了一个已包含 guest 的数据存储），`vm-bhyve` 的各项命令会按添加顺序搜索数据存储，并且只作用于找到的第一个。

## 虚拟交换机 {#虚拟交换机}

`vm-bhyve` 的设计围绕“虚拟交换机”这一概念展开。你可以创建任意数量的虚拟交换机，每个交换机都有一个简单名称。

配置 guest 时，可以为每个接口指定要连接的交换机名称。guest 启动时会创建虚拟以太网设备（`tap`），并自动把该设备加入指定的虚拟交换机。

在底层，每个虚拟交换机对应系统上一个简单的 `bridge` 接口。`vm-bhyve` 借助 `ifconfig` 的 groups 功能记录每个交换机对应的 bridge，并据此把各 tap 接口接入正确的 bridge。若交换机名称少于 12 个字符，接口名为 `vm-{name}`，这在配置 pf、dnsmasq 等工具时非常有用。

### 查看虚拟交换机信息 {#查看虚拟交换机信息}

使用 `list` 命令可以查看交换机列表与基本信息。

```sh,label=sh
# vm switch list
NAME    TYPE      IFACE      ADDRESS         PRIVATE  MTU  VLAN  PORTS
public  standard  vm-public  192.168.8.1/24  no       -    -     -
```

使用 `info` 命令还可以查看更详细的信息以及已连接的 guest。

```sh,label=sh
# vm switch info public
------------------------
Virtual Switch: public
------------------------
  type: auto
  ident: bridge0
  vlan: -
  nat: -
  physical-ports: re0
  bytes-in: 385868007 (367.992M)
  bytes-out: 401540470 (382.938M)

  virtual-port
    device: tap1
    vm: wintest
```

### 创建名为“public”的简单交换机 {#创建名为-public-的简单交换机}

在示例模板中，每个 guest 都有一个接口连接到 `public` 虚拟交换机。使用这个名称并无特别理由，你可以给虚拟交换机取任意名称。

```sh,label=sh
# vm switch create public
# vm switch add public em0
```

以上命令先创建虚拟交换机，再把 `em0` 接入其中。如果 `em0` 是能访问互联网的接口，那么连接到此虚拟交换机的 guest 也应能访问互联网。

### 分配 VLAN 编号 {#分配-vlan-编号}

为虚拟交换机分配 VLAN 编号，会为接入的每个物理网卡创建 `vlan` 接口，并以该 `vlan` 接口代替真实接口接入交换机。这样交换机上的 guest 仍能正常通信，但从物理接口发出的数据包会经过 `vlan` 接口，并被赋予指定的 VLAN 标签。

```sh,label=sh
# vm switch vlan public 10
```

要从虚拟交换机移除 VLAN 编号，只需将其设为 0。

```sh,label=sh
# vm switch vlan public 0
```

### 使用自定义 bridge {#使用自定义-bridge}

有时你可能想手动配置 `bridge` 接口，以使用 `vm-bhyve` 不直接支持的功能。这种情况下，可以在 **/etc/rc.conf** 中手动创建 `bridge` 接口，再将其导入 vm-bhyve。

```sh,label=sh
# vm switch create -t manual -b bridge0 customswitch
```

该命令假定你已手动创建 `bridge0`。运行后，`vm-bhyve` 会为该 bridge 接口分配描述。这样，如果 guest 配置中指定了 `networkX_switch="customswitch"`，相应接口就会接入你的自定义 bridge。

### NAT {#nat}

NAT 的配置方法请参见以下 Wiki 页面。

https://github.com/churchers/vm-bhyve/wiki/NAT-Configuration

### 故障排除 {#故障排除}

如果无法删除虚拟交换机，请检查该交换机是否有对应的 bridge。其格式应为 `vm-<switch_name>`；若名称中含 `-` 字符，则为 bridge 标识 `bridge<#>`。若不符合，需要先删除该虚拟交换机的相关配置，再重新创建交换机。

变通方案参见 [issue 373](https://github.com/churchers/vm-bhyve/issues/373)。

## NAT 配置 {#nat-配置}

遗憾的是，从 v1.2 起内部 NAT 配置已被移除。作为 shell 脚本，我们此前依赖配置 pf、dnsmasq 等外部系统来提供 NAT 功能。有些用户希望使用其他工具或防火墙，也有许多用户因本地已有的 pf 或 dnsmasq 配置导致 NAT 无法正常工作。事到如今，手动配置 NAT 可以说比通过 vm-bhyve 启用 NAT、再手动安装或调整生成的配置更简单，也更不易出错。

以下是用 pf 搭建 NAT 主机以供 `vm-bhyve` guest 使用的基本步骤。

### 主机配置 {#主机配置}

本示例中，我为 guest 选用 `192.168.8.x` 网段，网关为 `192.168.8.1`。

需要启用网关功能，使主机能在公网与 NAT 网络之间转发数据包；同时需要启用 pf 服务。这些都在 **/etc/rc.conf** 中设置：

```ini,label=ini
gateway_enable="yes"
pf_enable="yes"
```

接下来在 **/etc/pf.conf** 中创建 NAT 规则，匹配私有网络的数据包并执行 NAT。注意本示例中 `em0` 是主机对外的公网接口。

```sh,label=sh
nat on em0 from {192.168.8.0/24} to any -> (em0)
```

此时你可以重启主机，或者按喜好手动使用 `sysctl` 启用转发并启动 pf：

```sh,label=sh
# sysctl net.inet.ip.forwarding=1
# service pf start
```

### vm-bhyve {#vm-bhyve}

现在需要创建交换机，以便接入 guest。应为该交换机分配 NAT 网段中的 IP 地址，用作 guest 的网关。我把它命名为 `public`，这是所有 `vm-bhyve` 示例中使用的默认交换机名称，你也可以改用符合自身环境的名字。

```sh,label=sh
# vm switch create -a 192.168.8.1/24 public     <-- 如果新建交换机
# vm switch address public 192.168.8.1/24       <-- 如果已有想用的交换机
# vm switch list
NAME    TYPE      IDENT  ADDRESS         PRIVATE  MTU  VLAN  PORTS
public  standard  -      192.168.8.1/24  no       -    -     -
```

现在可以配置 guest 使用该虚拟交换机并启动它们。

guest 配置：

```ini,label=ini
network0_type="virtio-net"
network0_switch="public"
```

在 guest 中测试本地与外部网络连通性：

```sh,label=sh
root@test:~ # cat /etc/rc.conf
...
ifconfig_vtnet0="192.168.8.2/24"
defaultrouter="192.168.8.1"
root@test:~ # ping 192.168.8.1
PING 192.168.8.1 (192.168.8.1): 56 data bytes
64 bytes from 192.168.8.1: icmp_seq=0 ttl=64 time=0.135 ms
^C
--- 192.168.8.1 ping statistics ---
1 packets transmitted, 1 packets received, 0.0% packet loss
round-trip min/avg/max/stddev = 0.135/0.135/0.135/0.000 ms
root@test:~ # ping 8.8.8.8
PING 8.8.8.8 (8.8.8.8): 56 data bytes
64 bytes from 8.8.8.8: icmp_seq=0 ttl=54 time=12.199 ms
^C
--- 8.8.8.8 ping statistics ---
1 packets transmitted, 1 packets received, 0.0% packet loss
round-trip min/avg/max/stddev = 12.199/12.199/12.199/0.000 ms
root@test:~ #
```

#### DHCP / dnsmasq {#dhcp-dnsmasq}

可以使用 `dnsmasq` 为 guest 提供 DHCP，它需要从 Ports 安装。基于上述场景（虚拟交换机名为 `public`，网段为 `192.168.8.x`），如下简单配置即可满足需求：

```ini,label=ini
port=0
domain-needed
no-resolv
except-interface=lo0
bind-interfaces
local-service
dhcp-authoritative

interface=vm-public
dhcp-range=192.168.8.10,192.168.8.254
```

## 为 Guest 配置 Grub {#为-guest-配置-grub}

vm-bhyve 内置对 `grub2-bhyve` 软件的支持，GRUB2 能够引导的大多数 guest 都可以由它引导。本页介绍可写入 guest 配置文件、用于控制 `grub2-bhyve` 的各项配置选项及其作用。

要让 guest 使用 `grub2-bhyve` 加载器，需在 guest 配置文件中设置 `loader="grub"`。

grub 加载器运行在 guest 控制台上，因此当 guest 处于 `Bootloader` 状态时，你可以用标准的 `vm console guest` 命令接入。若以前台或交互模式（仅限 tmux）启动 guest，guest 一启动你便会直接进入 grub 加载器。

### 不指定任何配置 {#不指定任何配置}

完全不指定 grub 配置时，`grub2-bhyve` 会在 guest 的 hd0 第 1 个分区上查找 **/boot/grub/grub.cfg** 这个 GRUB2 文件。若该文件存在，则会处理它，多数情况下你会看到一个带若干可选项的引导菜单。

若找不到 GRUB2 配置文件，`grub2-bhyve` 会直接落入 `grub>` 命令行。

### Guest 中的 grub.cfg GRUB2 配置文件位于非标准位置 {#guest-中的-grub-cfg-grub2-配置文件位于非标准位置}

若 guest 有 GRUB2 配置文件，但它不在 `grub2-bhyve` 查找的标准位置，可以在 guest 中用配置选项指定其位置，即 `grub_run_dir` 与 `grub_run_file`。

例如 CentOS 7 似乎使用 **/grub2/grub.cfg**。由于文件名并未改变，无需改动它，只需告诉 `grub2-bhyve` 该去哪个新目录查找：

```ini,label=ini
grub_run_dir="/grub2"
```

又如你的 guest 操作系统把该文件叫作 **/grub2/grub2.conf**，可以这样指定：

```ini,label=ini
grub_run_dir="/grub2"
grub_run_file="grub2.conf"
```

### grub.cfg 配置位于其他分区 {#grub-cfg-配置位于其他分区}

默认情况下 vm-bhyve 以 `hd0,1` 作为 guest 磁盘分区的根。若引导分区不是第 1 个，可在配置文件中指定其他分区。

```ini,label=ini
grub_run_partition="2"
```

这样配置后，`grub2-bhyve` 会在 **(hd0,2)/boot/grub/grub.cfg** 中查找 grub 配置文件。该分区同样影响自定义命令，例如指定如下配置：

```ini,label=ini
grub_run_partition="2"
grub_run0="linux /vmlinuz"
```

其效果等同于在 `grub>` 命令行中执行 `linux (hd0,2)/vmlinuz`。

### Guest 中没有 GRUB2 时使用自定义引导命令 {#guest-中没有-grub2-时使用自定义引导命令}

如上所述，若 guest 没有 GRUB2 配置文件，guest 启动时 `grub2-bhyve` 只会退回 `grub>` 命令行。此时你可以连接到 guest 并输入相应命令来引导。例如引导 NetBSD，可进入 grub 命令行输入：

```sh,label=sh
grub> knetbsd -h -r ld0a /netbsd
grub> boot
```

当然，每次启动或重启 guest 都这样做并不理想。不过可以在 guest 配置文件中指定所需命令（无需 `boot`）：

```ini,label=ini
grub_run0="knetbsd -h -r ld0a /netbsd"
```

若需要多条命令，继续添加行，并把 `run0` 依次改为 `run1`、`run2` 等。只要以这种方式指定了引导命令，vm-bhyve 就会生成自定义的 `grub.cfg` 文件。guest 引导时会显示一个自定义 grub 菜单，其中只有 `guestname (bhyve run)` 一个选项，3 秒后默认选中它。（该 3 秒超时可用 guest 配置选项 `loader_timeout="X"` 修改。）

对大多数 Linux guest 而言，尽可能在 guest 内安装 GRUB2 更为可取，这样配置文件可由 guest 自行管理。内核升级有时需要改动引导命令，若命令是手工写进 guest 配置文件的，那么在手工更新之前 guest 将无法引导。

### 安装器命令 {#安装器命令}

照常，`grub2-bhyve` 会在光盘上的 **/boot/grub/grub.cfg** 中查找 grub 配置文件。找不到就会落入 `grub>` 命令行。我们没有提供让 `grub2-bhyve` 查找其他位置的配置选项，但提供了指定自定义引导命令的机制。以下示例取自 CentOS 6 示例模板，可成功引导 ISO 安装程序：

```ini,label=ini
grub_install0="linux /isolinux/vmlinuz"
grub_install1="initrd /isolinux/initrd.img"
```

## 运行 Windows {#运行-windows}

若打算运行 Windows，强烈建议使用 FreeBSD 11 及更高版本，并启用 UEFI 图形支持。

首先要确认 UEFI 固件已安装，若尚未安装：

```sh,label=sh
# pkg install bhyve-firmware
```

### Guest 配置 {#guest-配置}

用 Windows 模板创建 guest。该 guest 默认 2 个 CPU、2 GB 内存，并使用 Windows 开箱即支持的 `e1000` Intel 网卡。若要一并修改其他配置选项，可使用 `vm configure guest` 命令。

> **注意**
>
> 若所运行的 Windows 版本低于 Windows 10，需用 `disk0_opts="sectorsize=512"` 选项把磁盘扇区大小设为 512。在 Windows 系统上安装 Microsoft SQL Server 时，同样必须把磁盘扇区大小设为 512。

```sh,label=sh
# vm create -t windows winguest
```

### 安装 {#安装}

照常指定 Windows ISO 文件即可开始安装。以安装模式运行时，`vm-bhyve` 会等到有 VNC 客户端连接后才启动 guest，这样你就能及时捕捉 Windows 可能显示的“Boot from CD/DVD”选项。此时在 `vm list` 中可以看到该 guest 显示为锁定状态。

```sh,label=sh
# vm install winguest Windows-Installer.iso
```

用 VNC 客户端连接后，照常完成 Windows 安装。

### 添加 VirtIO 网络驱动 {#添加-virtio-网络驱动}

`e1000` 网卡开箱即用，能让 guest 获得网络访问，但条件允许时建议改用 `virtio-net` 设备。安装这些驱动有几种方式。

- 若机器可通过 e1000 设备访问 Internet，可直接在 guest 内下载并安装 virtio 驱动。安装完成后关闭 guest，在 guest 配置中更换设备并重启。
- 也可指定 VirtIO ISO 文件，以安装模式引导 guest。

```sh,label=sh
    # vm install winguest virtio-installer.iso
```

- 也可为 guest 添加一个 CD 设备，指向该 ISO 文件。

```ini,label=ini
    disk1_type="ahci-cd"
    disk1_dev="custom"
    disk1_name="/full/path/to/virtio-installer.iso"
```

### 关于 CPU {#关于-cpu}

部分 Windows 版本（大多数桌面版）不支持多个物理 CPU。默认情况下，bhyve 把每个虚拟 CPU 配置为独立的封装（package）。

可以修改 `hw.vmm.topology.cores_per_package` 这个 sysctl，让 bhyve 为每个 CPU 创建多个核心，而非彼此独立的封装。例如将其设为 4，具有 8 个 vCPU 的 guest 就会得到 2 个各含 4 核的封装。

`hw.vmm.topology.cores_per_package` 必须在 **/boot/loader.conf** 中设置（并重启方可生效）。

在 FreeBSD 12 上使用 vm-bhyve 1.3 时，可通过配置选项为每个 guest 控制 CPU 拓扑：

```ini,label=ini
cpu=8
cpu_sockets=2
cpu_cores=4
cpu_threads=1
```

### 关于 NVMe 支持 {#关于-nvme-支持}

自 FreeBSD 12.1R 起，bhyve 支持 NVMe 模拟。vm-bhyve 的配置使用以下选项：

```ini,label=ini
disk0_type="nvme"
disk0_name="disk0.img"
disk0_opts="maxq=16,qsz=8,ioslots=1,sectsz=512,ser=ABCDEFGH"
```

甚至可以不用虚拟磁盘，直接把 guest 安装到物理 NVMe 磁盘上。示例如下：

```ini,label=ini
loader="uefi"
graphics="yes"
xhci_mouse="yes"
cpu=2
memory=8G
network0_type="e1000"
network0_switch="public"
utctime="no"
passthru0="4/0/0"
```

其中 `4/0/0` 是直通的 NVMe SSD。

目前 NVMe 引导支持 Windows 8.1 及之后的 Windows 系统。若想从 NVMe 磁盘引导 Windows 7，请按以下步骤操作：

- 用 `ahci-hd` 控制器按常规流程安装 Windows 7 guest。
- 安装完成后，以 nvme 控制器接入额外的 disk1.img。
- 安装 Microsoft 的 nvme 补丁，即 `Windows6.1-KB2990941-v3-x64.msu` 与 `Windows6.1-KB3087873-v2-x64.msu`，并确认 nvme 控制器和 disk1 出现在 Windows 7 guest 的设备管理器中。
- 关闭 guest，在 guest 配置中互换 disk0.img 与 disk1.img，再次启动。
- 关闭 guest，移除 ahci 控制器与 disk1.img，只保留 nvme 控制器和 disk0.img，再次启动。

此后 Windows 7 guest 的设备管理器中将只有 nvme 控制器，没有 ahci 控制器。

## 运行 OmniOS {#运行-omnios}

OmniOS 的开发以 OmniOSce 的形式延续，由 OmniOS Community 与 Foundation 提供支持。现在不再需要修改安装介质，而早先的 OmniOS 版本曾有此要求（可查看本页的历史修订）。

### 下载最新发布版 {#下载最新发布版}

稳定版大约每六个月发布一次，发布后支持一年。建议查看官方 [OmniOSce 下载页面](https://omniosce.org/download.html)。

```sh,label=sh
vm iso https://downloads.omniosce.org/media/stable/omniosce-r151028b.iso
```

### 开始安装 {#开始安装}

```sh,label=sh
vm create omniosce
```

OmniOSce 支持 `virtio-net` 驱动，其性能远优于 `e1000`：

```ini,label=ini
loader="uefi"
graphics="yes"

network0_type="virtio-net"
```

开始安装，按安装程序的提示操作，或参照 [OmniOSce 安装演练](https://omniosce.org/setup/freshinstall.html)。

```sh,label=sh
vm install omniosce omnios-r151040g.iso
```

用 VNC 查看器连接以下地址，跟随安装演练操作：

```sh,label=sh
0.0.0.0:5900
```

### rpool 创建失败的修复 {#rpool-创建失败的修复}

选好磁盘并进入 ZFS Pool 选项后，需要把扇区大小设为 4K。

### 修复“internal error: Argument out of domain” {#修复-internal-error-argument-out-of-domain}

以文件为后端的磁盘映像安装 OmniOS 时，会遇到如下错误（2020 年 2 月）：

```sh,label=sh
Creating root pool with: zpool create -f rpool   c1t0d0
internal error: Argument out of domain
```

要解决这个问题，需用不同的 `ashift` 参数创建池：

- 选择 `3  Shell (for manual rpool creation)`
- 创建池：`zpool create -o ashift=12 rpool  c1t0d0`
- 返回安装菜单：`exit`
- 继续安装 `2  Install OmniOS straight on to a preconfigured rpool`

[illumos 缺陷跟踪](https://www.illumos.org/issues/12237)

[待合并的修复](https://code.illumos.org/c/illumos-gate/+/347/1/usr/src/lib/libzfs/common/libzfs_pool.c)

### 在 OmniOSce 中配置串行控制台 {#在-omniosce-中配置串行控制台}

自上一个发布版起，不必再使用串行控制台，可以通过 uefi 加载器使用 VNC 查看器。不过若你更偏好串行控制台，可按如下方式启用：

安装程序的最后一步会给出 shell 提示符，以便定制安装，使用其中的菜单项：**Shell (for post-install ops on /mnt)**。

![OmniOSce 安装程序的 postmenu 菜单](../images/vm-bhyve/postmenu.png)

> **注意**
>

第一行使加载器只使用串行控制台，其余命令把操作系统的默认控制台改为 ttya。

```sh,label=sh
echo -h > /mnt/boot/config
```

```sh,label=sh
cat << EOM > /mnt/boot/conf.d/serial
console="ttya,text"
os_console="ttya"
ttya-mode="115200,8,n,1,-"
EOM
```

## UEFI 图形界面（VNC） {#uefi-图形界面-vnc}

自 5 月 27 日起，bhyve 的 UEFI 支持帧缓冲设备，可通过 VNC 访问。

### 更新 vm-bhyve {#更新-vm-bhyve}

确保所运行的版本至少为 vm-bhyve 1.1。

### 使用受支持的 FreeBSD 版本 {#使用受支持的-freebsd-版本}

若从源码构建，图形支持目前见于 12-CURRENT 与 11-STABLE。若倾向于使用二进制发行版，可用 11.0 的候选发布版。

不支持在低于 11 的任何版本上运行图形。

### 获取最新的 UEFI 固件 {#获取最新的-uefi-固件}

可以用 `sysutils/uefi-edk2-bhyve` 这个 port 安装 UEFI 固件。它有几个体积较大的依赖，因此不建议从 Ports 构建，而用包应当能轻松取得固件（`pkg install uefi-edk2-bhyve`）。

（更新！`pkg install sysutils/bhyve-firmware` 现在会作为依赖安装 `edk2-bhyve` 与 `uefi-edk2-bhyve-csm`。上述 `sysutils/uefi-edk2-bhyve` port 已被删除。）

若运行的是 vm-bhyve 1.1-p3 或更高版本，安装 port 或包即可，因为会自动到正确位置查找固件。若使用更早的 vm-bhyve 版本，则仍需把固件从 **/usr/local/share/uefi-firmware** 复制到 **/my/vm/dir/.config/**。

### 更新 guest 配置 {#更新-guest-配置}

已在原先使用旧 UEFI 固件的 Windows 虚拟机上测试过。需在配置文件中加入以下选项。

```ini,label=ini
graphics="yes"
```

guest 启动时，会为其添加一个 800x600 的帧缓冲设备。我们会尝试动态分配一个可用端口供 vnc 服务器监听。分配的端口可在 `vm list` 输出中看到（也可在 `vm info guest` 的 console-ports 下看到）。

### 其他配置选项 {#其他配置选项}

默认会在 guest 中创建 PS2 鼠标，这是旧版 Windows 与 FreeBSD 唯一支持的鼠标。较新版本支持效果更好的 XHCI 鼠标，加入以下配置即可启用：

```ini,label=ini
xhci_mouse="yes"
```

在 13.0 之后的 FreeBSD guest 中要正常使用 xhci 鼠标，应使用 hms(4) 驱动，启用方式是在 **/boot/loader.conf** 中加入：

```sh,label=sh
hw.usb.usbhid.enable=1
usbhid_load="YES"
```

在早于 13.0 的 FreeBSD 上，请使用 <https://github.com/wulf7/utouch>（port `misc/utouch-kmod`）。

若希望 VNC 监听特定的主机 IP 地址，指定以下选项：

```ini,label=ini
graphics_listen="1.2.3.4"
```

也可以选用 5900 以外的端口。显然若有多个 guest，每个都要使用不同的端口号。未指定时，我们会从 5900 起自动挑选一个可用端口。

```ini,label=ini
graphics_port="5901"
```

屏幕分辨率默认为 `800x600`。要指定其他分辨率，使用以下选项：

```ini,label=ini
graphics_res="1600x900"
```

注意，目前仅支持以下分辨率：

```sh,label=sh
1920x1200
1920x1080
1600x1200
1600x900
1280x1024
1280x720
1024x768
800x600
640x480
```

以下选项会让 bhyve 暂停引导，直到有客户端连上 VNC 会话。这在安装 guest、需要在引导早期按键时很有用。默认值为 `auto`，即在安装模式下运行时，vm-bhyve 会在首次引导时等待。设为 `no` 则 guest 永不等待，即使在安装模式下也是如此。

```ini,label=ini
graphics_wait="yes"
```

## 输出信息说明 {#输出信息说明}

本页概述 `vm info` 与 `vm switch info` 命令所显示的信息。这两个命令可以接受 guest 名或交换机名，若不指定，则会输出所有 guest 或交换机的详情。

### vm info guest {#vm-info-guest}

```sh,label=sh
------------------------
Virtual Machine: fbsd
------------------------
  state: running (33508)
  datastore: default
  loader: bhyveload
  uuid: e5881af2-53ed-11e6-b442-50e549369bc6
  uefi: no
  cpu: 2
  memory: 256M
  memory-resident: 21311488 (20.324M)

  console-ports
    com1: tmux/fbsd

  network-interface
    number: 0
    emulation: virtio-net
    virtual-switch: public
    fixed-mac-address: 58:9c:fc:01:a1:ce
    fixed-device: -
    active-device: tap2
    desc: vmnet-fbsd-0-public
    mtu: 1500
    bridge: bridge0
    bytes-in: 206873 (202.024K)
    bytes-out: 850 (850.000B)

  virtual-disk
    number: 0
    device-type: file
    emulation: virtio-blk
    options: -
    system-path: /data/vm/fbsd/disk0.img
    bytes-size: 21474836480 (20.000G)
    bytes-used: 379974656 (362.372M)
```

#### 主要信息 {#主要信息}

##### 状态 {#状态}

guest 是否在运行；若在本机运行，还会给出 bhyve 进程的 PID。

##### 数据存储 {#数据存储-1}

存放该 guest 的 vm-bhyve 数据存储名称。数据存储让你可以用多个 ZFS 数据集或其他文件系统来存放虚拟机。

##### 加载器 {#加载器}

对非 uefi 的 guest，这里显示所配置的内核加载器类型，取值为 `grub` 或 `bhyveload`。

##### UUID {#uuid}

自动分配给该 guest 的 UUID。创建 guest 时会生成固定的 UUID，如有需要可在 guest 配置文件中修改。

##### UEFI {#uefi}

该 guest 是否配置为使用 UEFI。若需使用 BIOS 兼容固件，应设为 `csm`。

##### CPU {#cpu}

分配给该 guest 的 CPU 数量。

##### 内存 {#内存}

分配给该 guest 的系统内存大小。

##### 常驻内存 {#常驻内存}

该 guest 当前占用的宿主内存量。

#### 控制台端口 {#控制台端口}

本节列出为该 guest 配置的各类控制台或图形端口。对 com 端口，会显示所连接的 **/dev/nmdm** 设备；若启用了 tmux（仅 1.2），则列出 tmux 会话。对图形（vnc）控制台，会显示 VNC 服务器监听的 IP 与端口。

#### 网络接口 {#网络接口}

##### 编号 {#编号}

该接口的序号，对应 `networkX` 配置选项。

##### 模拟 {#模拟}

所用的网卡硬件模拟类型，通常是 `virtio-net`；FreeBSD 12 还支持 `e1000`，它模拟基本的 Intel 千兆网卡。

##### 虚拟交换机 {#虚拟交换机-1}

该接口所连接的虚拟交换机。

##### 固定 MAC 地址 {#固定-mac-地址}

该接口的 MAC 地址。运行时我们会为所有虚拟接口分配固定的 MAC 地址，如有需要可在 guest 配置文件中更改。

##### 固定设备 {#固定设备}

若该接口被配置为使用特定的 `tap` 设备，这里会显示该设备。有时你需要手工控制某个网络接口，而不希望它被动态生成。做法是手工创建接口，再用 `networkX_device` 这个 guest 配置选项让 guest 使用它。

##### 活动设备 {#活动设备}

该 guest 当前正在使用的 `tap` 设备。若配置了固定设备，此处应与上面的固定设备相同。默认情况下我们在运行时动态创建 `tap` 设备，为该接口创建的设备会显示在这里。

##### 描述 {#描述}

接口的描述。我们会给接口指定一个描述用作内部标识，由 `vmnet` 加上 guest 名称、接口编号和交换机名称构成。

##### MTU {#mtu}

该接口的 MTU。创建接口时，vm-bhyve 会尽量使其 MTU 与所连接的虚拟交换机一致。

##### bridge {#bridge}

每个虚拟交换机都对应系统上一个简单的 `bridge` 接口，这里显示该接口的名称。

##### 接收字节数 {#接收字节数}

该接口接收的字节数。

##### 发送字节数 {#发送字节数}

该接口发送的字节数。

#### 虚拟磁盘 {#虚拟磁盘-1}

##### 编号 {#编号-1}

该接口的内部序号，对应 guest 配置文件中的 `diskX` 选项。

##### 设备类型 {#设备类型}

该磁盘在宿主机上使用的存储类型，可能是稀疏文件（`file`）、ZVOL 或自定义。

##### 模拟 {#模拟-1}

所模拟的磁盘设备类型，通常为 `virtio-blk` 或 `ahci-hd`。

##### 选项 {#选项}

已配置的其他磁盘选项。Bhyve 允许用户配置多种选项，例如设置虚拟磁盘的扇区大小以及是否为只读。

##### 系统路径 {#系统路径}

该磁盘映像在宿主机上的路径。

##### 字节大小 {#字节大小}

磁盘映像的完整字节大小。

##### 已用字节数 {#已用字节数}

该 guest 实际分配的字节数。

### vm switch info {#vm-switch-info}

```sh,label=sh
------------------------
Virtual Switch: public
------------------------
  type: auto
  ident: bridge0
  vlan: -
  nat: -
  physical-ports: re0
  bytes-in: 628193006 (599.091M)
  bytes-out: 1421559466 (1.323G)

  virtual-port
    device: tap1
    vm: win2
```

#### 主要信息 {#主要信息-1}

##### 类型 {#类型}

虚拟交换机的类型。`auto` 表示交换机由 vm-bhyve 管理，bridge 设备自动创建。`manual` 交换机允许你使用自行通过 `rc.conf` 配置的 bridge 接口。

##### 标识 {#标识}

该交换机对应的实际 bridge 接口。底层实现中，虚拟交换机就是简单的 bridge。

##### VLAN {#vlan}

若为该虚拟交换机设置了 VLAN 号，会在此显示。

##### NAT {#nat-1}

该虚拟交换机是否启用了 NAT。

##### 物理端口 {#物理端口}

分配给该交换机的宿主机物理网络接口列表。这些接口由 vm-bhyve 加入 bridge。

##### 接收字节数 {#接收字节数-1}

该交换机接收的字节数。

##### 发送字节数 {#发送字节数-1}

该交换机发送的字节数。

#### 虚拟端口 {#虚拟端口}

每个当前连接到该交换机的虚拟机都会显示一条虚拟端口条目。

##### 设备 {#设备}

连接到该交换机的 tap 设备。

##### VM {#vm}

正在使用该接口的虚拟机名称。

## UEFI 引导下的串行控制台输出 {#uefi-引导下的串行控制台输出}

若使用 `loader="grub"`，所需命令会自动注入，以便获得正确的串行输出。遗憾的是，像 Ubuntu 20.20 LTS 这样的现代 Linux 发行版必须使用 UEFI 才能在不修改上游镜像的情况下正常引导。为获得正常输出，必须修改 guest 中的 grub 配置。

### Ubuntu 20.20 LTS {#ubuntu-20-20-lts}

创建文件 **/etc/default/grub.d/99-bhyve.cfg**，内容如下：

```ini,label=ini
GRUB_CMDLINE_LINUX_DEFAULT=""
GRUB_CMDLINE_LINUX="console=tty0 console=ttyS0,115200n8"

GRUB_TERMINAL="serial console"
GRUB_SERIAL_COMMAND="serial --speed=115200 --unit=0 --word=8 --parity=no --stop=1"
```

然后运行 `update-grub` 使新设置生效。下次重启后，`vm console <guest>` 应能输出控制台内容。

### Ubuntu 22.04 LTS {#ubuntu-22-04-lts}

创建文件 **/etc/default/grub.d/99-bhyve.cfg**，内容如下：

```ini,label=ini
GRUB_CMDLINE_LINUX="console=tty1 console=ttyS0,115200"
GRUB_TERMINAL="console serial"
GRUB_SERIAL_COMMAND="serial --speed=115200"
```

然后运行 `sudo update-grub` 使新设置生效。下次重启后，`vm console <guest>` 应能输出控制台内容。

### CentOS 7 {#centos-7-1}

参照[示例模板](https://github.com/churchers/vm-bhyve/blob/master/sample-templates/centos7.conf)与 [Red Hat 官方文档](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/system_administrators_guide/ch-working_with_the_grub_2_boot_loader)，打开 **/etc/default/grub**，更新为以下内容：

```ini,label=ini
GRUB_CMDLINE_LINUX_DEFAULT=""
# 保留此前的取值（...），并追加控制台配置
GRUB_CMDLINE_LINUX="... console=tty0 console=ttyS0,115200n8"

GRUB_TERMINAL_OUTPUT="serial console"
GRUB_SERIAL_COMMAND="serial --speed=115200 --unit=0 --word=8 --parity=no --stop=1"
```

然后运行 `grub2-mkconfig -o /boot/efi/EFI/centos/grub.cfg` 使新设置生效。下次重启后，`vm console <guest>` 应能输出控制台内容。

### AlmaLinux 8 {#almalinux-8}

参照[示例模板](https://github.com/churchers/vm-bhyve/pull/387)与 [Red Hat 官方文档](https://access.redhat.com/articles/7212#config8)，以 root 身份执行以下命令：

```sh,label=sh
kernelopts=$(grub2-editenv - list | grep kernelopts)
grub2-editenv - set "$kernelopts console=tty0 console=ttyS0,115200"
```

> **注意**
>
> 若实在无法通过 VNC 输入竖线符号（`|`），可输入 `Alt+124`。参考[此处](https://www.david-scherfgen.de/loesung-pipe-symbol-in-vnc-tippen/)。

下次重启后，`vm console <guest>` 应能输出控制台内容。

## 迁移虚拟机 {#迁移虚拟机}

### 将虚拟机从主机迁移到远程主机 {#将虚拟机从主机迁移到远程主机}

只需一条命令即可把 guest 从源主机完整转移。

```sh,label=sh
vm migrate -s guest-name new-host
```

理想情况下应使用免密码的密钥认证，不过这并非严格必需。

更多细节见手册页：

```sh,label=sh
vm migrate [-s12t] [-r name] [-i snapshot] [-d datastore] guest host
```

## 云镜像 {#云镜像}

### 使用云镜像 {#使用云镜像}

你可以用云镜像创建虚拟机。`vm img` 命令会把镜像下载到数据存储（datastore），必要时解压（支持 .xz、.tar.gz 与 .gz 文件）。镜像应采用 RAW 或 QCOW2 格式。使用该功能需安装 `qemu` 或 `qemu-devel` 软件包：

```sh,label=sh
pkg install qemu
```

用官方云镜像启动 FreeBSD：

```sh,label=sh
vm img https://download.freebsd.org/ftp/releases/VM-IMAGES/14.0-RELEASE/amd64/Latest/FreeBSD-14.0-RELEASE-amd64.raw.xz
vm create -t freebsd-zvol -i FreeBSD-14.0-RELEASE-amd64.raw freebsd-cloud
vm start freebsd-cloud
```

### 使用 cloud-init {#使用-cloud-init}

vm-bhyve 对向 guest 提供 cloud-init 配置有基本支持。在 `vm create` 命令中加 `-C` 选项即可启用。也可以用 `-k <file>` 选项传入要注入 guest 的 SSH 公钥。使用 cloud-init 需安装 `cdrkit-genisoimage` 软件包：

```sh,label=sh
pkg install cdrkit-genisoimage
```

示例：

```sh,label=sh
vm img https://cloud-images.ubuntu.com/noble/current/noble-server-cloudimg-amd64.img
vm create -t ubuntu-cloud -i noble-server-cloudimg-amd64.img -C -k ~/.ssh/id_rsa.pub ubuntu-server
vm start ubuntu-server
Starting ubuntu-server
* found guest in /zroot/vm/ubuntu-server
* booting...
ssh ubuntu@192.168.0.91
The authenticity of host '192.168.0.91 (192.168.0.91)' can't be established.
ECDSA key fingerprint is SHA256:6s9uReyhsIXRv0dVRcBCKMHtY0kDYRV7zbM7ot6u604.
No matching host key fingerprint found in DNS.
Are you sure you want to continue connecting (yes/no)? yes
Warning: Permanently added '192.168.0.91' (ECDSA) to the list of known hosts.
Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-45-generic x86_64)
```

### Ubuntu 云镜像示例配置文件 {#ubuntu-云镜像示例配置文件}

```sh,label=sh
# ➜  .templates cat ubuntu-cloud.conf
loader="uefi"
uefi_vars="yes"
cpu=4
memory=4096M
network0_type="virtio-net"
network0_switch="public"
graphics="yes"
xhci_mouse="yes"
graphics_res="1600x900"
zfs_zvol_opts="volblocksize=128k"
disk0_name="disk0"
disk0_dev="sparse-zvol"
disk0_type="virtio-blk"
```

## vm-bhyve 命令行接口 {#vm-bhyve-命令行接口}

### 🔧 全局与系统命令 {#🔧-全局与系统命令}

- **`vm version`** —— 显示 vm-bhyve 的版本与修订号。
- **`vm init`** —— 初始化 vm-bhyve 的目录、默认数据存储与交换机。
- **`vm set [setting=value]`** —— 设置 vm-bhyve 的全局配置选项。
- **`vm get [all|setting]`** —— 显示全局设置或其中某一项。

### 🖧 交换机管理 {#🖧-交换机管理}

- **`vm switch list`** —— 列出所有已定义的虚拟交换机。
- **`vm switch info <name>`** —— 显示指定交换机的信息。
- **`vm switch create <name>`** —— 创建新交换机（选项：`-t type`、`-i interface` 等）。
- **`vm switch vlan <name> <vlan|0>`** —— 为交换机指定 VLAN ID。
- **`vm switch nat <name> <on|off>`** —— 启用或停用交换机上的 NAT。
- **`vm switch private <name> <on|off>`** —— 切换私有模式（不接外部接口）。
- **`vm switch add <name> <interface>`** —— 向交换机添加物理接口。
- **`vm switch remove <name> <interface>`** —— 从交换机移除接口。
- **`vm switch destroy <name>`** —— 删除交换机。

### 💾 数据存储管理 {#💾-数据存储管理}

- **`vm datastore list`** —— 列出所有数据存储。
- **`vm datastore add <name> <path>`** —— 在指定路径添加数据存储。
- **`vm datastore remove <name>`** —— 移除数据存储。

### 🖥️ 虚拟机管理 {#🖥️-虚拟机管理}

- **`vm list`** —— 列出所有虚拟机。
- **`vm info <name>`** —— 显示虚拟机的详细信息。
- **`vm create <name>`** —— 创建新虚拟机（可指定模板与数据存储）。
- **`vm install <name> <iso>`** —— 从 ISO 启动虚拟机进行安装。
- **`vm start <name>`** —— 启动虚拟机。
- **`vm stop <name>`** —— 正常停止虚拟机。
- **`vm restart <name>`** —— 重启虚拟机。
- **`vm console <name>`** —— 连接虚拟机的控制台（串口或图形界面）。
- **`vm configure <name>`** —— 在编辑器中打开虚拟机的配置文件。
- **`vm rename <old> <new>`** —— 重命名虚拟机。
- **`vm add <name>`** —— 向虚拟机添加磁盘或网卡。

### 🚀 批处理与电源控制 {#🚀-批处理与电源控制}

- **`vm startall`** —— 启动 **/etc/rc.conf** 中 `vm_list=" "` 列出的所有虚拟机。
- **`vm stopall`** —— 停止所有正在运行的虚拟机。
- **`vm reset <name>`** —— 强制重置虚拟机（相当于按下 reset 键）。
- **`vm poweroff <name>`** —— 强制关闭虚拟机电源。
- **`vm destroy <name>`** —— 删除虚拟机及其资源。

### 🧩 高级与其他 {#🧩-高级与其他}

- **`vm passthru`** —— 列出可用于直通的 PCI 设备。
- **`vm clone <name> <new>`** —— 克隆虚拟机（可从快照克隆）。
- **`vm snapshot <name>`** —— 为虚拟机创建快照。
- **`vm rollback <name@snapshot>`** —— 将虚拟机回滚到某个快照。

### 💿 镜像与 ISO {#💿-镜像与-iso}

- **`vm iso [url]`** —— 列出或下载 ISO 镜像。
- **`vm img [url]`** —— 列出或下载 raw 镜像文件。
- **`vm image list`** —— 列出已注册的虚拟机镜像。
- **`vm image create <name>`** —— 从虚拟机创建可复用镜像。
- **`vm image destroy <uuid>`** —— 删除镜像。
- **`vm image provision <uuid> <newname>`** —— 从镜像创建新虚拟机。

## 代码布局 {#代码布局}

概述组成 `vm-bhyve` 的各文件及其用途。

### ./vm {#vm-1}

这是用户执行的主命令。其中逻辑极少，只做几项检查，确认 `vm-bhyve` 已启用、库文件与 `$vm_dir` 存在，以及操作系统与当前用户状态正常。若运行在 ZFS 上，则用指定数据集的挂载点替换 `$vm_dir`。随后调用 `__parse_cmd`，确定用户想要执行的功能。

所有功能都存放在库文件中，库文件通常位于 **/usr/local/lib/vm-bhyve/**。我们也会查看 **./lib/** 下的库文件，这样你可以直接在当前目录运行 `vm`，便于开发。

### ./lib/vm-cmd {#lib-vm-cmd}

其中包含若干 case 语句，用于判断用户请求的命令并运行相应函数。该文件还包含解析 `vm` 全局选项的函数。

### ./lib/vm-config {#lib-vm-config}

解析配置文件并返回配置变量的函数。我们有一个简单的配置加载器，它读取配置文件并存入全局变量。`__config_get` 函数在这个全局变量中查找所请求的设置，找到即返回。由于该文件代码不多，日后可能迁到 `vm-common`。

### ./lib/vm-core {#lib-vm-core}

处理 `start|stop|install|iso|console|etc` 等基本命令的全部函数。大部分命令（交换机与 ZFS 专用命令除外）由该文件中的函数处理。此文件过去也包含运行 bhyve 的代码，后来因体积过大而移入 `vm-run`。

### ./lib/vm-guest {#lib-vm-guest}

该文件包含为需要引导加载器的 guest 运行引导加载器（bhyveload 或 grub-bhyve）所需的代码。过去我们为每种操作系统各写一个函数，现在所有 guest 都由通用的 `__guest_load` 函数处理。由于该文件现在只剩 2 个函数，日后可能折回 `vm-run`。

### ./lib/vm-info {#lib-vm-info}

vm-bhyve 有两个“info”命令（`vm info [guest]` 与 `vm switch info [switch]`），会输出大量关于 guest 与交换机的信息。这需要相当多的代码，因此决定把这些函数放在单独的源文件中实现。

### ./lib/vm-rctl {#lib-vm-rctl}

为 bhyve 进程分配 rctl 限制的代码。该函数实际上在 bhyve 开始运行之前就被调用，然后等待 bhyve 启动。因为 bhyve 一旦启动，我们的代码就会阻塞，直到它退出。

### ./lib/vm-run {#lib-vm-run}

这是启动 bhyve 的主要逻辑。生成 bhyve 设备字符串、创建控制台端口、分配网络接口的代码都在此文件中。我们用若干变量（`_devices`、`_comstring`、`_opts`、`_iso_dev`）逐步拼出 bhyve 命令，所有 guest 都通过一次 bhyve 调用处理。

### ./lib/vm-switch {#lib-vm-switch}

处理 `vm switch ...` 命令的代码都在此文件中。其中还包含交换机库函数，例如 `__vm_switch_id`，它接受交换机名并返回关联的桥接口名。

### ./lib/vm-sysrc {#lib-vm-sysrc}

使用 sysrc 更新配置文件的函数。有时我们需要把某个值追加到现有配置项中，或从中移除，这些由本文件中的函数处理。与 `vm-config` 一样，这段代码足够短，日后可能会并入 `vm-common`。

### ./lib/vm-util {#lib-vm-util}

其中包含各类通用工具函数。常用的 `util::err` 与 `util::log` 等函数存放在此。

### ./lib/vm-zfs {#lib-vm-zfs}

处理所有 ZFS 功能的函数。处理快照、克隆、回滚以及所有 `vm image` 命令的代码都在此文件中。

我们还提供 `__zfs_init` 函数，用于在 ZFS 上正确设置 vm-bhyve。在所有情况下，`$vm_dir` 都应是 vm-bhyve 数据的文件系统路径。但对 ZFS 而言，我们要求用户提供“zfs:pool/vm”而不是文件系统路径。`__zfs_init` 函数先确认 ZFS 正在运行，然后获取指定数据集的挂载点。若成功，挂载点存入 `$vm_dir`，数据集放入全局变量 `$VM_ZFS_DATASET`。这样 vm-bhyve 的大部分代码可以照常使用 `$vm_dir`，需要直接访问 ZFS 数据集的函数则使用 `$VM_ZFS_DATASET`。

## 代码风格 {#代码风格}

### 变量 {#变量}

变量的格式一般如下：

```sh,label=sh
Global - ${ALL_CAPS}
Local  - ${_variable}
```

除非变量本就设计为全局变量，否则应始终在当前函数顶部用 `local` 声明。函数经常被设计为修改父函数中声明的变量。此时应在函数描述的 `@modifies` 列表中列出该变量，以明确该函数修改了作用域之外的变量。

所有变量都通过花括号访问：`${_variable}`

### 函数 {#函数}

多数函数以所属库的名称作前缀，这样有助于一眼看出函数定义在哪里。

```sh,label=sh
lib::function_name
```

除代码本身一目了然外，我们会在多数函数前加简短说明，解释函数的作用，并列出参数与返回值。

私有函数以 `__` 作前缀。

### 代码风格 {#代码风格-1}

#### 注释 {#注释}

任何代码都应充分注释，尤其是当代码究竟在做什么并不一目了然时。

#### 缩进与行长 {#缩进与行长}

所有代码都应正确缩进，使用 4 个空格。

行长应保持在合理范围内，必要时用 `\` 把代码拆到多行。

#### if 语句 {#if-语句}

if 语句按下述方式书写。若有多个语句，语句之间应留空行。

```sh,label=sh
# 检查某项条件
if [ test ]; then
    code
fi

# 检查另一项条件
if [ test2 ]; then
    code2
fi
```

在合适的情况下，为简洁与清晰，测试会缩成一行：

```sh,label=sh
[ "check err" ] && util::err "Some error"
[ "check ok" ] || util::err "Another error"
```

为简化代码并缩短行长，代码应先执行检查，然后在适当时返回或退出，而不是把大段代码放在 if 语句内部，例如：

```sh,label=sh
lib::good_function(){

   [ "check err condition" ] && return 1

   main_code_block
}

lib::bad_function(){

    if [ "check ok condition" ]; then

        main_code_block
    else
        return 1
    fi
}
```

#### 返回值 {#返回值}

在合理的情况下，函数成功时返回 0，出错时返回其他整数。返回值我们倾向于用 `setvar`，而不是 `$(func)` 加 `echo`，后者需要子 shell。实践表明，不使用子 shell 能提升性能。

```sh,label=sh
lib::good_function(){
    local _var="$1"

    setvar "${_var}" "return value"
}

lib::bad_function(){

    echo "return value"
}

_variable=$(lib::bad_function)
lib::good_function "_variable"
```

#### case 语句 {#case-语句}

一般应把 `;;` 放在新行，以提高可读性。例外情况是每个 case 只有一行，此时把 `;;` 放到新行只会无谓地增加代码长度。但函数调用应对齐。

```sh,label=sh
case "${_variable}" in
    one)   func_one ;;
    two)   func_two ;;
    three) func_three ;;
esac
```

## Guest 示例 {#guest-示例}

本页列出已在 `vm-bhyve` 下安装并确认可用的 guest，并附相关说明或特定要求。

如果你成功运行了此处未收录的 guest，请告知我，以便加入列表，尤其是需要特定步骤的情况。

- [FreeBSD](https://github.com/churchers/vm-bhyve/wiki/Guest-Example:-FreeBSD)
- [pfSense](https://github.com/churchers/vm-bhyve/wiki/Guest-Example:-FreeBSD)
- [Windows](https://github.com/churchers/vm-bhyve/wiki/Guest-Example:-Windows)
