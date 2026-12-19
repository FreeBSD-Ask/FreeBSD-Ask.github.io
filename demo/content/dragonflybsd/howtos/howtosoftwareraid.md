+++
title = "如何使用 DragonFlyBSD 与 natacontrol 设置简易软件 RAID"
template = "page.html"
weight = 73
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/howtosoftwareraid.md"
nav_key = "dragonflybsd/howtos/howtosoftwareraid"
edit_path = "howtos/howtosoftwareraid.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "如何移植到 DragonFly", path = "@/dragonflybsd/howtos/howtoporttodragonfly.md" }
next = { title = "使用 DragonFlyBSD 构建过滤网桥", path = "@/dragonflybsd/howtos/HowToFilteringBridge.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何使用 DragonFlyBSD 与 natacontrol 设置简易软件 RAID\n如何使用 DragonFlyBSD 与 natacontrol 设置简易软件 RAID { 如何使用 dragonflybsd 与 natacontrol 设置简易软件 raid} 场景 { 场景} 我运行的是 2.11 DEVELOPMENT DragonFly 64 位，i5 Core，Intel® Server Mainboard S1200BT，8GB RAM。主系统位于两块 500GB 磁盘组成的 RAID1 镜像上。 我想把 dfBSD 用作公司的重要备份文件服务器。我还找到一块旧的（用得不多）Dawi 控制器（带 Silicon 的 SiL 芯片），有 4 个 SATA 端口，想用它来做备份文件服务器。 目标 { 目标} 在已运行的系统上，我想添加一个廉价的磁盘池，保存关键任务数据。容错比速度更重要。因此这里展示如何用 natacontrol(8) 设置软件 RAID，其实很简单。 前置步骤 { 前置步骤} 不要在 BIOS 中配置 SATA 适配器 { 不要在 bios 中配置 sata 适配器} 请确保适配器在 BIOS 之后、dfBSD 启动之前没有被设为 RAID——只需把磁盘单独暴露给 DragonFly。我们将设置软件 RAID。 识别磁盘 { 识别磁盘} 启动系统后，请检查要使用的适配器是否被系统正确找到。 dmesg 显示： atapci1: port\n如何使用 DragonFlyBSD 与 natacontrol 设置简易软件 RAID {#如何使用-dragonflybsd-与-natacontrol-设置简易软件-raid}\n场景 {#场景}\n目标 {#目标}\n前置步骤 {#前置步骤}\n不要在 BIOS 中配置 SATA 适配器 {#不要在-bios-中配置-sata-适配器}\n识别磁盘 {#识别磁盘}\n让 natacontrol 查找可能的驱动器 {#让-natacontrol-查找可能的驱动器}\n找不到磁盘？ {#找不到磁盘}\n选择合适的 RAID {#选择合适的-raid}\n创建阵列 {#创建阵列}\n配置 RAID {#配置-raid}\n用 fdisk 初始化新的伪磁盘 ar1 {#用-fdisk-初始化新的伪磁盘-ar1}\n编辑 disklabel {#编辑-disklabel}\n用 HAMMER 格式化 {#用-hammer-格式化}\n挂载并设置 fstab {#挂载并设置-fstab}\n重启并开心！![:-)](../../assets/smileys/smile.png) {#重启并开心}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何使用 DragonFlyBSD 与 natacontrol 设置简易软件 RAID {#如何使用-dragonflybsd-与-natacontrol-设置简易软件-raid}

## 场景 {#场景}

我运行的是 2.11-DEVELOPMENT DragonFly 64 位，i5 Core，Intel® Server-Mainboard S1200BT，8GB RAM。主系统位于两块 500GB 磁盘组成的 RAID1 镜像上。

我想把 dfBSD 用作公司的重要备份文件服务器。我还找到一块旧的（用得不多）Dawi 控制器（带 Silicon 的 SiL 芯片），有 4 个 SATA 端口，想用它来做备份文件服务器。

### 目标 {#目标}

在已运行的系统上，我想添加一个廉价的磁盘池，保存关键任务数据。容错比速度更重要。因此这里展示如何用 natacontrol(8) 设置软件 RAID，其实很简单。

## 前置步骤 {#前置步骤}

### 不要在 BIOS 中配置 SATA 适配器 {#不要在-bios-中配置-sata-适配器}

请确保适配器在 BIOS 之后、dfBSD 启动之前没有被设为 RAID——只需把磁盘单独暴露给 DragonFly。我们将设置软件 RAID。

### 识别磁盘 {#识别磁盘}

启动系统后，请检查要使用的适配器是否被系统正确找到。

dmesg 显示：

    atapci1: <SiI 3114 SATA150 controller> port 0xe100-0xe10f,0xe110-0xe113,0xe120-0xe127,0xe130-0xe133,0xe140-0xe147 mem 0xfe4a1000-0xfe4a13ff irq 21 at device 0.0 on pci1

#### 让 natacontrol 查找可能的驱动器 {#让-natacontrol-查找可能的驱动器}

    su-4.2# natacontrol list
    ATA channel 2:
    Master:      no device present
    Slave:       no device present
    ATA channel 3:
    Master:      no device present
    Slave:       no device present
    ATA channel 4:
    Master:  ad8 <WDC WD10EALX-009BA0/15.01H15> Serial ATA II
    Slave:       no device present
    ATA channel 5:
    Master: ad10 <WDC WD10EALX-009BA0/15.01H15> Serial ATA II
    Slave:       no device present
    ATA channel 6:
    Master: ad12 <WDC WD10EALX-009BA0/15.01H15> Serial ATA II
    Slave:       no device present
    ATA channel 7:
    Master: ad14 <WDC WD10EALX-759BA1/17.01H17> Serial ATA II
    Slave:       no device present
    ATA channel 8:
    Master: ad16 <WDC WD5000AADS-00S9B0/01.00A01> Serial ATA II
    Slave:       no device present
    ATA channel 9:
    Master: ad18 <WDC WD5000AADS-00S9B0/01.00A01> Serial ATA II
    Slave:       no device present

完美，它们在这里：ad8 .. ad14 ![:-)](../../assets/smileys/smile.png)

##### 找不到磁盘？ {#找不到磁盘}

但你在 dmesg 消息中看到控制器了吗？首先，natacontrol 可能因为 ATA 通道未附加而找不到它们。那么先附加它！可以用以下命令操作通道：

    natacontrol info channel
    natacontrol attach channel
    natacontrol detach channel
    natacontrol reinit channel

一直操作，直到 natacontrol 能列出你要使用的所有单块磁盘。

为进一步调查，可以尝试其他命令查找磁盘；也请留意磁盘：

    sysctl kern.disks

    kern.disks: ad14 ad12 ad10 ad8 da0 da1 md0

也可以使用 devattr 命令：

    devattr -m driver:disk

或例如 devattr -d ad\*

### 选择合适的 RAID {#选择合适的-raid}

你可以在互联网上查找各种 RAID 计算器。一个非常有帮助的通用信息页面是：

https://www.servethehome.com/raid-calculator/

https://www.icc-usa.com/raid-calculator/

因为我想把它用作备份文件服务器，所以选择容错性**非常高**的 RAID10 类方案。当然还有其他可能更好的方案，例如 RAID60 甚至 RAID50，但我们必须考虑 nata(4) 驱动能提供什么，还要考虑我只有 4 块磁盘。

查看 natacontrol(8) 手册页，我们看到软件 RAID 选项：

    create   Create a type ATA RAID.  The type can be RAID0 (stripe), RAID1
          (mirror), RAID0+1, SPAN or JBOD.  In case the RAID has a RAID0
          component, the interleave must be specified in number of sec-
          tors.  The RAID will be created of the individual disks named
          disk0 ... diskN.

由于我只有 4 块 1TB 磁盘，我认为 RAID0+1（如上所述）是最佳方案。

## 创建阵列 {#创建阵列}

让我们进入实际练习，用一条简单命令设置 RAID：

    # natacontrol create RAID10 128 ad14 ad12 ad10 ad8
    > ar1 created

有趣的是 natacontrol 居然接受了 RAID10，我认为它只是 RAID0+1 的同义词。128 是我使用的交错值，对这种设置来说应该合理。如果空间不大，natacontrol 会自动把条带调整为较小的数值（例如 64KB）。

看看发生了什么，检查日志。

    # dmesg | tail
    WARNING!! - not able to determine metadata format
    WARNING!! - Using FreeBSD PseudoRAID metadata
    If that is not what you want, use the BIOS to create the array
    disk scheduler: set policy of ar1 to noop
    ar1: 1907739MB <FreeBSD PseudoRAID RAID0+1 (stripe 128 KB)> status: READY
    ar1: disk0 READY (master) using ad8 at ata4-master
    ar1: disk1 READY (master) using ad10 at ata5-master
    ar1: disk2 READY (mirror) using ad12 at ata6-master
    ar1: disk3 READY (mirror) using ad14 at ata7-master

呀，看起来不错 ![;-)](../../assets/smileys/smile4.png)

### 配置 RAID {#配置-raid}

该设置允许你的磁盘与计算机上可能安装的其他操作系统正确配合，也不会干扰其他操作系统的 fdisk 工具。建议在新磁盘安装时使用此方法。

接下来是常规操作：

#### 用 fdisk 初始化新的伪磁盘 ar1 {#用-fdisk-初始化新的伪磁盘-ar1}

    fdisk -BI /dev/ar1

#### 编辑 disklabel {#编辑-disklabel}

    # 打标签
    disklabel64 -B -w -r /dev/ar1s1 auto
    # 编辑刚创建的 disklabel 并添加分区。本例中，取消 a 切片注释并把 4.2BSD 替换为 HAMMER 非常合适 ;-)
    disklabel64 -e ar1s1

#### 用 HAMMER 格式化 {#用-hammer-格式化}

    newfs_hammer -L DATA /dev/ar1s1a

#### 挂载并设置 fstab {#挂载并设置-fstab}

    mkdir /mnt/data
    vi /etc/fstab               # 把适当条目加入 `/etc/fstab`
    mount /mnt/data

## 重启并开心！![:-)](../../assets/smileys/smile.png) {#重启并开心}

    shutdown -r now
