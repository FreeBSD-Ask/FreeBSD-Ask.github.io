+++
title = "A.2.前提条件"
template = "page.html"
weight = 32
slug = "a-2--qian-ti-tiao-jian"
date = 2026-12-15T21:51:44+08:00
updated = 2026-12-15T21:51:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/edit/main/fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md"
nav_key = "netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md"
edit_path = "fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md"
updated = "2026-12-15T21:51:44+08:00"
prev = { title = "A.1.简介", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.1.-jian-jie.md" }
next = { title = "A.3.使用 Samba 设置远程打印", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.3.-shi-yong-samba-she-zhi-yuan-cheng-da-yin.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# A.2.前提条件 {#a-2-前提条件}

如果尚未完成，以下步骤是从 NetBSD 设置远程 SMB 打印所必需的：

1. 安装 **net/samba** 软件包。
2. 如果你的打印机不是 PostScript，而你又需要打印 PostScript 文件（即应用程序产生 PostScript 输出），请安装 **print/ghostscript** 软件包。
