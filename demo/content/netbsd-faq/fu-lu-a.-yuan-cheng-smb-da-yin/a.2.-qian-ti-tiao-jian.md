+++
title = "A.2.前提条件"
template = "page.html"
weight = 32
slug = "a-2--qian-ti-tiao-jian"
date = 2026-12-15T21:51:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/edit/main/fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md"
nav_key = "netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md"
edit_path = "fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md"
updated = "2026-12-15T21:51:44+08:00"
prev = { title = "A.1.简介", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.1.-jian-jie.md" }
next = { title = "A.3.使用 Samba 设置远程打印", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.3.-shi-yong-samba-she-zhi-yuan-cheng-da-yin.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "A.2.前提条件\nA.2.前提条件 如果尚未完成，以下步骤是从 NetBSD 设置远程 SMB 打印所必需的： 1. 安装 net/samba 软件包。 2. 如果你的打印机不是 PostScript，而你又需要打印 PostScript 文件（即应用程序产生 PostScript 输出），请安装 print/ghostscript 软件包。\nA.2.前提条件\nNetBSD 文档：其他常见问题与操作指南\n编辑日志\n目录\n1.1.受支持设备列表\n1.2.图形加速\n1.3.配置 WiFi\n1.4.虚拟机\n2.1.添加用户\n2.2.选择 shell\n2.3.向 PATH 添加内容\n2.4.为所有用户设置\n3.1.NetBSD 上的软件包管理\n3.2.使用 pkgin 安装二进制软件包\n3.3.进阶：获取 pkgsrc 并从源码构建软件包\n4.1.管理服务\n4.2.开机启动服务\n4.3.运行周期性任务\n5.1.可用的文本编辑器\n5.2.修改 /etc/motd\n6.1.查看磁盘设备名"
+++
# A.2.前提条件 {#a-2-前提条件}

如果尚未完成，以下步骤是从 NetBSD 设置远程 SMB 打印所必需的：

1. 安装 **net/samba** 软件包。
2. 如果你的打印机不是 PostScript，而你又需要打印 PostScript 文件（即应用程序产生 PostScript 输出），请安装 **print/ghostscript** 软件包。
