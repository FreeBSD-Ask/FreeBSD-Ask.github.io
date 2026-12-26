+++
title = "A.3.使用 Samba 设置远程打印"
template = "page.html"
weight = 33
slug = "a-3--shi-yong-samba-she-zhi-yuan-cheng-da-yin"
date = 2026-12-15T21:51:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/edit/main/fu-lu-a.-yuan-cheng-smb-da-yin/a.3.-shi-yong-samba-she-zhi-yuan-cheng-da-yin.md"
nav_key = "netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.3.-shi-yong-samba-she-zhi-yuan-cheng-da-yin.md"
edit_path = "fu-lu-a.-yuan-cheng-smb-da-yin/a.3.-shi-yong-samba-she-zhi-yuan-cheng-da-yin.md"
updated = "2026-12-15T21:51:44+08:00"
prev = { title = "A.2.前提条件", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.2.-qian-ti-tiao-jian.md" }
next = { title = "A.4.示例文件", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.4.-shi-li-wen-jian.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "A.3.使用 Samba 设置远程打印\nA.3.使用 Samba 设置远程打印 以下步骤应能让你从 NetBSD 使用 Samba 共享的远程打印机进行打印。 1. 把 “smbprint” 文件放入 /usr/local/bin ，并使其可执行。 2. 参照随附的 “printcap” 示例文件，为每台远程打印机创建 printcap 条目。 3. 为每台远程打印机创建目录 /etc/lpd/ PRINTERNAME ，并在其中放入配置文件，类似随附的 “config” 示例文件。 4. 创建 printcap 条目中指定的假脱机目录。 5. 确认能手动连接到远程机器上的打印机： 如果出现 提示符，大概就没问题。否则，可能需要在 /usr/local/bin/smbprint 的 smbclient 命令中加入 “ I ip addr” 参数。建议弄清如何用 nmblookup 从远程机器的 SMB 名称推导 IP 地址，以免硬编码地址（否则脚本只能用于单台打印机）。 6. 试着打印。记住，如果配置文件指定了 gs 设备，就 必须 用 PostScript 文件调用 lpr。可以把 a2ps 之类程序的输出通过管道传给 lpr，或打印 Ghostscript 发行版自带的 PostScript 示例。 7. 注意，printcap 中可以指定两个不同条目：一个通过 Ghostscript 转换，另一个不转换直接发送（让\nA.3.使用 Samba 设置远程打印\nNetBSD 文档：其他常见问题与操作指南\n编辑日志\n目录\n1.1.受支持设备列表\n1.2.图形加速\n1.3.配置 WiFi\n1.4.虚拟机\n2.1.添加用户\n2.2.选择 shell\n2.3.向 PATH 添加内容\n2.4.为所有用户设置\n3.1.NetBSD 上的软件包管理\n3.2.使用 pkgin 安装二进制软件包\n3.3.进阶：获取 pkgsrc 并从源码构建软件包\n4.1.管理服务\n4.2.开机启动服务\n4.3.运行周期性任务\n5.1.可用的文本编辑器\n5.2.修改 /etc/motd\n6.1.查看磁盘设备名"
+++
# A.3.使用 Samba 设置远程打印 {#a-3-使用-samba-设置远程打印}

以下步骤应能让你从 NetBSD 使用 Samba 共享的远程打印机进行打印。

1. 把 “smbprint” 文件放入 **/usr/local/bin**，并使其可执行。
2. 参照随附的 “printcap” 示例文件，为每台远程打印机创建 printcap 条目。
3. 为每台远程打印机创建目录 **/etc/lpd/*PRINTERNAME***，并在其中放入配置文件，类似随附的 “config” 示例文件。
4. 创建 printcap 条目中指定的假脱机目录。
5. 确认能手动连接到远程机器上的打印机：

```sh,label=sh
   smbclient //machinename/printername
```

   如果出现 `smb: \>` 提示符，大概就没问题。否则，可能需要在 **/usr/local/bin/smbprint** 的 smbclient 命令中加入 “-I ip-addr” 参数。建议弄清如何用 nmblookup 从远程机器的 SMB 名称推导 IP 地址，以免硬编码地址（否则脚本只能用于单台打印机）。
6. 试着打印。记住，如果配置文件指定了 gs 设备，就**必须**用 PostScript 文件调用 lpr。可以把 a2ps 之类程序的输出通过管道传给 lpr，或打印 Ghostscript 发行版自带的 PostScript 示例。
7. 注意，printcap 中可以指定两个不同条目：一个通过 Ghostscript 转换，另一个不转换直接发送（让它们指向不同的配置目录，使用相同的 “server=” 选项，但不同的 “device=” 选项）。这样在需要时可以按打印机的原生语言（如 PCL）或纯 ASCII 发送内容，同时仍有打印设备供产生 PostScript 输出的程序使用。
