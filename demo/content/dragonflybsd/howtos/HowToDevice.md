+++
title = "DragonFly BSD 的设备特定信息"
template = "page.html"
weight = 58
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToDevice.md"
nav_key = "dragonflybsd/howtos/HowToDevice"
edit_path = "howtos/HowToDevice.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "DPorts 待办列表", path = "@/dragonflybsd/dports/TODO.md" }
next = { title = "如何使用 LiveCD 构建内核", path = "@/dragonflybsd/howtos/HowToBuildKernelFromLiveCD.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly BSD 的设备特定信息\nDragonFly BSD 的设备特定信息 { dragonfly bsd 的设备特定信息} 有时，设备只有通过一些“技巧”才能工作。这里可以找到相应的迷你 how to。 ACPI { acpi} 一些计算机与笔记本的 ACPI 实现“不准确”，需要变通方法。这里可以找到必要 ACPI 设置的信息。 ASUS V6800 笔记本 { asus v6800 笔记本} 启用 ACPI 启动时键盘不工作。要使其工作，请把以下行加入 /boot/loader.conf 文件： debug.acpi.disabled=\"sysresource\" PATA（IDE）与 SATA 磁盘控制器调优 { pata ide 与 sata 磁盘控制器调优} 要加速磁盘访问，可以在 /boot/loader.conf 中设置这些参数： hw.ata.atapi dma=\"1\" hw.ata.ata dma=\"1\" hw.ata.wc=\"1\" 注意： 启用写缓存，断电可能导致数据丢失！ 更多细节见： 输入设备 { 输入设备} 输入设备（例如鼠标、键盘、触摸板）的信息。 Synaptics 触摸板 { synaptics 触摸板} 你可以在 Xorg 中使用 Synaptics 触摸板。你的“Input Device”段应包含这些行： Option \"Protocol\" \"Auto\" Option \"Pro\nDragonFly BSD 的设备特定信息 {#dragonfly-bsd-的设备特定信息}\nACPI {#acpi}\nASUS V6800 笔记本 {#asus-v6800-笔记本}\nPATA（IDE）与 SATA 磁盘控制器调优 {#pata-ide-与-sata-磁盘控制器调优}\n输入设备 {#输入设备}\nSynaptics 触摸板 {#synaptics-触摸板}\nIntel Pentium-M 处理器 {#intel-pentium-m-处理器}\n控制 CPU 频率 {#控制-cpu-频率}\nWLAN {#wlan}\nIntel ipw2200 WLAN 适配器与 WPA {#intel-ipw2200-wlan-适配器与-wpa}\n用户挂载与使用块设备 {#用户挂载与使用块设备}\n挂载 FS 镜像 {#挂载-fs-镜像}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly BSD 的设备特定信息 {#dragonfly-bsd-的设备特定信息}

有时，设备只有通过一些“技巧”才能工作。这里可以找到相应的迷你 how-to。

## ACPI {#acpi}

一些计算机与笔记本的 ACPI 实现“不准确”，需要变通方法。这里可以找到必要 ACPI 设置的信息。

### ASUS V6800 笔记本 {#asus-v6800-笔记本}

启用 ACPI 启动时键盘不工作。要使其工作，请把以下行加入 /boot/loader.conf 文件：

    debug.acpi.disabled="sysresource"

## PATA（IDE）与 SATA 磁盘控制器调优 {#pata-ide-与-sata-磁盘控制器调优}

要加速磁盘访问，可以在 /boot/loader.conf 中设置这些参数：

    hw.ata.atapi_dma="1"
    hw.ata.ata_dma="1"
    hw.ata.wc="1"

**注意：** `hw.ata.wc="1"` 启用写缓存，断电可能导致数据丢失！

更多细节见：http://leaf.dragonflybsd.org/cgi/web-man?command#ata&section4

## 输入设备 {#输入设备}

输入设备（例如鼠标、键盘、触摸板）的信息。

### Synaptics 触摸板 {#synaptics-触摸板}

你可以在 Xorg 中使用 Synaptics 触摸板。你的“Input Device”段应包含这些行：

        Option "Protocol"    "Auto"
        Option "Protocol"    "/dev/psm0"

目前触摸板的滚动功能尚不受支持。

## Intel Pentium-M 处理器 {#intel-pentium-m-处理器}

### 控制 CPU 频率 {#控制-cpu-频率}

DragonFlyBSD 有用于 Enhanced Speedstep 的内核模块，名为 est。

如果要在启动时加载 est 模块，请把以下行放入 /boot/loader.conf：

        est_load="YES"

模块加载后，可以用 sysctl machdep.est 设置与读取 CPU 频率设置。

Johannes Hofmann 还为 pkgsrc 软件包 sysutils/pkgsrc 提供了补丁。可以在这里下载：http://www.ecademix.com/JohannesHofmann/estd_pkgsrc-1.patch.gz。

要应用补丁，请执行：

        cd /usr/pkgsrc
        patch -p0 < /path/to/estd_pkgsrc-1.patch

然后编译并安装 pkgsrc 软件包 sysutils/estd。

estd 会根据当前 CPU 使用率自动设置处理器速度。要使用 estd，例如以以下命令启动：

        estd -d -s

进一步解释见 est 手册页。

## WLAN {#wlan}

### Intel ipw2200 WLAN 适配器与 WPA {#intel-ipw2200-wlan-适配器与-wpa}

- 使用 ipw2200 必须已编译 if_iwi 模块。

- 必须已编译 wpa_supplicant。它自 2006 年 6 月 25 日起包含在 DragonFlyBSD 中。如果使用更早的 DragonFlyBSD 版本，必须从 http://leaf.dragonflybsd.org/~sephe/wpa/ 下载必要文件（包括所有子目录），放到机器上的子目录中，进入 wpa_supp，执行“make”，把 wpa_supplicant 文件复制到 /usr/bin/，并对其执行“chown root:wheel”（make install 已损坏）。

- 用 pkgsrc 软件包 sysutils/iwi-firmware 安装固件。

把以下行加入 /boot/loader.conf：

    if_iwi_load="YES"

这会在启动时加载驱动。在 /etc 目录创建类似 start_if.iwi0 的文件并使其可执行。以下是设置 IP 地址、默认网关并启用 WPA 的示例：

    ifconfig iwi0 up
    wpa_supplicant -B -i iwi0 -c /etc/wpa_supplicant.conf > /var/log/wpa.log
    route add default 192.168.2.1

创建 /etc/wpa_supplicant.conf 文件用于 WPA 配置。示例如下：

    network={
            ssid="myESSID"
            scan_ssid=1
            key_mgmt=WPA-PSK
            psk="myPreSharedKey"
    }

如果一切正常，重启后应自动获得 WLAN 连接。

if_iwi 的已知问题：

- 某些在 Linux 下工作的信道在 DragonFlyBSD 下可能不工作（我这里是信道 13）。如果无法连接，尝试切换信道。

- 如果接入点/路由器的 ESSID 隐藏，可能无法连接。尝试使其可见。

## 用户挂载与使用块设备 {#用户挂载与使用块设备}

可以允许普通用户挂载设备。方法如下：

以 root 把 sysctl 变量 vfs.usermount 设为 1。

    # sysctl -w vfs.usermount=1

以 root 为可移动介质关联的块设备分配适当权限。

例如，允许用户挂载第一个软盘驱动器：

    # chmod 666 /dev/fd0

允许 operator 组用户挂载 CDROM 驱动器：

    # chgrp operator /dev/acd0c
    # chmod 640 /dev/acd0c

需要修改 /etc/devices.conf 使这些更改在重启后永久保留。

以 root 把必要行加入 /etc/devices.conf。例如，允许用户挂载第一个软盘驱动器：

    # 允许所有用户挂载软盘。
    fd0    root:operator    666

允许 operator 组用户挂载 CD-ROM 驱动器：

    # 允许 operator 组成员挂载 CD-ROM。
    *cd0* root:operator 660

最后，把行 vfs.usermount=1 加入 /etc/sysctl.conf，以便系统启动时重新设置。

现在所有用户都可以把软盘 /dev/fd0 挂载到自己的目录：

    $ mkdir ~/my-mount-point
    $ mount -t msdos /dev/fd0 ~/my-mount-point

operator 组用户现在可以把 CDROM /dev/acd0c 挂载到自己的目录：

    $ mkdir ~/my-mount-point
    $ mount -t cd9660 /dev/acd0c ~/my-mount-point

卸载设备很简单：

    $ umount ~/my-mount-point

不过，启用 vfs.usermount 有负面安全影响。访问 MS-DOS® 格式介质的更好方法是在 Ports 集合中使用 emulators/mtools 软件包。

注意：前面的示例中使用的设备名必须根据你的配置更改。

## 挂载 FS 镜像 {#挂载-fs-镜像}

以下是在 DragonFly 下挂载 FS 镜像的方法；最常用的是用于 CD 与 DVD 介质的 .ISO。

如果有用 mkisofs 或任何其他应用创建的 .ISO 镜像，有一种方法可以挂载它而无需把镜像刻录到物理介质。

在下一个示例中，假设文件系统镜像是名为 image.iso 的 iso9660，位于当前目录。

    vnconfig /dev/vn0c ./image.iso
    mount -t cd9660 /dev/vn0c /cdrom

处理完镜像后，这样反向操作：

    umount /cdrom
    vnconfig -u /dev/vn0c

也可以用此方法挂载其他文件系统的镜像。例如挂载 msdos 镜像：

    vnconfig /dev/vn0c ./image.fat
    mount -t msdos /dev/vn0c /cdrom

按前一个示例中的相同步骤卸载。关于可挂载的各种镜像类型，请查看 man mount。

注意：挂载后不能写入 ISO 镜像。ISO 镜像按设计是只读的。如果希望更改 ISO 镜像内容，请使用 mkisofs。如果不是你创建的 ISO，可以挂载镜像、把其中所有内容复制到磁盘，然后用 mkisofs 创建新 ISO。
