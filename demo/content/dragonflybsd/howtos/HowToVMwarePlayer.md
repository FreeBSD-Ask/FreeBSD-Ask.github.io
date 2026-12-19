+++
title = "如何使用 VMware Player"
template = "page.html"
weight = 82
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToVMwarePlayer.md"
nav_key = "dragonflybsd/howtos/HowToVMwarePlayer"
edit_path = "howtos/HowToVMwarePlayer.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "设置 TFTP 服务器", path = "@/dragonflybsd/howtos/HowToSetupATFTPServer.md" }
next = { title = "使用 dma 通过 Gmail 发送邮件", path = "@/dragonflybsd/howtos/HowTo_dma_gmail.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何使用 VMware Player\n如何使用 VMware Player { 如何使用 vmware player} 我在 找到了这些信息与磁盘镜像。 以下介绍在 Windows XP 下把 LiveCD ISO 安装到 VMware Player 控制的磁盘镜像中的方法： 1. 下载 VMware Player 应用： 并安装。 2. 创建一个子目录，例如 。 3. 下载存储在 中的 VMware 兼容稀疏 IDE 磁盘镜像，并解压到该目录。 4. 在该目录创建一个扩展名为 的 VMware 虚拟机配置文件，例如 ：见下文。 5. 把参数 改为 ISO 镜像的名称。 6. 双击 文件。 7. 按 control G 让鼠标与键盘焦点进入 VMware Player 窗口，然后进行正常安装。 8. 安装到整个磁盘，选择 作为网络设备，安装引导块。 vmx 配置： displayName = \"DragonFlyBSD\" config.version = \"7\" virtualHW.version = \"3\" scsi0.present = \"TRUE\" memsize = \"192\" MemAllowAutoScaleDown = \"FALSE\" ide0:0.present = \"TRUE\" ide0:0.deviceType = \"ata hardDisk\" ide0:0.fileName = \"20GB ide\n如何使用 VMware Player {#如何使用-vmware-player}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何使用 VMware Player {#如何使用-vmware-player}

我在 http://www.ffnn.nl/pages/articles/linux/vmware-player-image-creation.php 找到了这些信息与磁盘镜像。

以下介绍在 Windows XP 下把 LiveCD ISO 安装到 VMware Player 控制的磁盘镜像中的方法：

1.  下载 VMware Player 应用：http://www.vmware.com/download/player/ 并安装。
2.  创建一个子目录，例如 `C:\Documents and Settings\smith\Desktop\dfbsd\`。
3.  下载存储在 `20GB-ide.zip` 中的 VMware 兼容稀疏 IDE 磁盘镜像，并解压到该目录。
4.  在该目录创建一个扩展名为 `.vmx` 的 VMware 虚拟机配置文件，例如 `dfbsd.vmx`：见下文。
5.  把参数 `ide1:0.fileName` 改为 ISO 镜像的名称。
6.  双击 `.vmx` 文件。
7.  按 control-G 让鼠标与键盘焦点进入 VMware Player 窗口，然后进行正常安装。
8.  安装到整个磁盘，选择 `lnc0` 作为网络设备，安装引导块。

vmx 配置：

     displayName = "DragonFlyBSD" 
     config.version = "7" 
     virtualHW.version = "3" 
     scsi0.present = "TRUE" 
     memsize = "192"
     MemAllowAutoScaleDown = "FALSE" 
     ide0:0.present = "TRUE" 
     ide0:0.deviceType = "ata-hardDisk" 
     ide0:0.fileName = "20GB-ide.vmdk" 
     ide1:0.present = "TRUE" 
     ide1:0.fileName = "LATEST-Devel.iso" 
     ide1:0.deviceType = "cdrom-image" 
     floppy0.present = "FALSE" 
     ethernet0.present = "TRUE" 
     ethernet0.connectionType = "nat" 
     usb.present = "TRUE" 
     sound.present = "TRUE" 
     sound.virtualDev = "es1371" 
     sound.fileName = "-1"
     sound.autodetect = "TRUE" 
     guestOS = "other" 
     ide1:0.autodetect = "TRUE" 

可以调整 `memsize` 来改变内存。默认情况下，VMware Player 会创建一个 VLAN 并进行 DHCP，因此运行 `dhclient` 即可。我没有尝试安装 X11，也还没试过 VMware Player 的 Linux 版本。我试过 SCSI 磁盘镜像，但它们不能立即工作，于是放弃，改用 IDE 镜像。

如果你想做更花哨的事情，可能需要 VMware Workstation。
