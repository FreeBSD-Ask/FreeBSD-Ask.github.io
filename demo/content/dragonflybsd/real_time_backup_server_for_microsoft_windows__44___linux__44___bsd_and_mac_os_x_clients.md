+++
title = "面向 Microsoft Windows、Linux、BSD 与 Mac OS X 客户端的实时备份服务器"
template = "page.html"
weight = 87
date = 2026-12-17T18:42:53+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/real_time_backup_server_for_microsoft_windows__44___linux__44___bsd_and_mac_os_x_clients.md"
nav_key = "dragonflybsd/real_time_backup_server_for_microsoft_windows__44___linux__44___bsd_and_mac_os_x_clients"
edit_path = "real_time_backup_server_for_microsoft_windows__44___linux__44___bsd_and_mac_os_x_clients.md"
updated = "2026-12-17T18:42:53+08:00"
prev = { title = "如何使用 Git 镜像 DragonFly", path = "@/dragonflybsd/howtos/How_to_mirror_DragonFly_with_Git.md" }
next = { title = "DragonFly BSD 手册", path = "@/dragonflybsd/handbook/_index.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "面向 Microsoft Windows、Linux、BSD 与 Mac OS X 客户端的实时备份服务器\n面向 Microsoft Windows、Linux、BSD 与 Mac OS X 客户端的实时备份服务器 { 面向 microsoft windows、linux、bsd 与 mac os x 客户端的实时备份服务器} 公司 { 公司} 1) HIFX IT and Media Services PVT.LTD.（ ） { 1 hifx it and media services pvt ltd http www hifx net} 2) Virtual Training Company（ ） { 2 virtual training company http www vtc com} 3) IPLOTZ（ ） { 3 iplotz http iplotz com} 详情联系人：Siju Oommen George \\[ sgeorge {dot) ml (at) gmail (dot} com \\] 场景 { 场景} 这些公司有开发者（主要在 Linux（Debian）开发服务器上处理项目，并通过 Samba 共享），他们需要项目文件及相应数据库的实时备份。开发者应能通过 Microsoft Windows、Linux、BSD 或 Mac OS X 桌面/客户端访问备份。 直到不久前，备份使用 backuppc（ backuppc 的缺点是： 1. 如果开发服务器上的文件发生更\n面向 Microsoft Windows、Linux、BSD 与 Mac OS X 客户端的实时备份服务器 {#面向-microsoft-windows、linux、bsd-与-mac-os-x-客户端的实时备份服务器}\n公司 {#公司}\n1) HIFX IT and Media Services PVT.LTD.（ http://www.hifx.net/ ） {#_1-hifx-it-and-media-services-pvt-ltd-http-www-hifx-net}\n2) Virtual Training Company（ http://www.vtc.com/ ） {#_2-virtual-training-company-http-www-vtc-com}\n3) IPLOTZ（ http://iplotz.com/ ） {#_3-iplotz-http-iplotz-com}\n场景 {#场景}\n实现细节 {#实现细节}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 面向 Microsoft Windows、Linux、BSD 与 Mac OS X 客户端的实时备份服务器 {#面向-microsoft-windows、linux、bsd-与-mac-os-x-客户端的实时备份服务器}

## 公司 {#公司}

#### 1) HIFX IT and Media Services PVT.LTD.（ http://www.hifx.net/ ） {#_1-hifx-it-and-media-services-pvt-ltd-http-www-hifx-net}

#### 2) Virtual Training Company（ http://www.vtc.com/ ） {#_2-virtual-training-company-http-www-vtc-com}

#### 3) IPLOTZ（ http://iplotz.com/ ） {#_3-iplotz-http-iplotz-com}

详情联系人：Siju Oommen George \[ sgeorge {dot) ml (at) gmail (dot} com \]

## 场景 {#场景}

这些公司有开发者（主要在 Linux（Debian）开发服务器上处理项目，并通过 Samba 共享），他们需要项目文件及相应数据库的实时备份。开发者应能通过 Microsoft Windows、Linux、BSD 或 Mac OS X 桌面/客户端访问备份。

直到不久前，备份使用 backuppc（http://backuppc.sourceforge.net/index.html）实现。使用 backuppc 的缺点是：

1.  如果开发服务器上的文件发生更改，backuppc 会备份整个文件。因此，短时间内对文件的许多小更改会迫使 backuppc 存储同一文件的多个副本。随着这类文件数量增加（尤其是文件很大时），就必须在可存储的备份数量或备份间隔上做出妥协。backuppc 的备份间隔是 2 小时。

2.  backuppc 的用户界面不安全，不能提供给所有开发者，因为一次事故就可能用之前的备份重写整个项目文件。此外，通过超链接查找备份文件、通过浏览器下载到本地机器，再复制到开发服务器，对习惯拖放文件来复制/移动的开发者来说是繁琐的任务。

## 实现细节 {#实现细节}

1.  在 HAMMER 文件系统的某个目录（www-5mbak）中创建主 PFS（www-hot）\[ /Backup1 上的 Backup1（hammer，本地）\]。

2.  该目录（www-5mbak）通过 Samba 共享为 \[WWW-5minsBak\]。

3.  每 5 分钟通过 cron 把项目文件从 Linux 开发服务器 rsync 到 PFS“www-hot”；如果 rsync 成功完成，则对其父目录“www-5mbak”做快照。

4.  在 PFS 配置中禁用快照，并设置 prune 值，以保留所需天数的备份。

Microsoft Windows 用户可以按下图所示访问这些快照。

http://leaf.dragonflybsd.org/~sgeorge/PICs/Samba-hammer-snapshot-bkp-1.png

拖放所需文件的任何备份即可。
