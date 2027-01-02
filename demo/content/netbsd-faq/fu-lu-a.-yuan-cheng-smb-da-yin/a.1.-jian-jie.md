+++
title = "A.1.简介"
template = "page.html"
weight = 31
slug = "a-1--jian-jie"
date = 2026-12-15T21:51:44+08:00
updated = 2026-12-15T21:51:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/edit/main/fu-lu-a.-yuan-cheng-smb-da-yin/a.1.-jian-jie.md"
nav_key = "netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.1.-jian-jie.md"
edit_path = "fu-lu-a.-yuan-cheng-smb-da-yin/a.1.-jian-jie.md"
updated = "2026-12-15T21:51:44+08:00"
prev = { title = "8.3.重建 /dev", path = "@/netbsd-faq/di-8-zhang-ying-ji-xi-tong/8.3.-zhong-jian-dev.md" }
next = { title = "A.2.前提条件", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# A.1.简介 {#a-1-简介}

本文介绍如何从 NetBSD 机器打印到连接在 MS Windows 机器（或其他通过 SMB 共享打印机的机器）上的打印机。

下述设置已使用多年，用于从 NetBSD 机器向连接在 MS Windows PC 上的 HP Laserjet 4L 打印 PostScript 文档。它同时演示了两件事：1）调用 GhostScript 把 PS 输出转换为非 PS 打印机（此处为 HP-PCL）能理解的内容；2）配置 **/etc/printcap**，使 lpr 打印的内容送往支持 SMB 的远程打印机。
