+++
title = "如何挂载 Windows 共享"
template = "page.html"
weight = 80
date = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToMountWindowsShares.md"
nav_key = "dragonflybsd/howtos/HowToMountWindowsShares"
edit_path = "howtos/HowToMountWindowsShares.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "DragonFlyBSD 上的 KDE", path = "@/dragonflybsd/howtos/HowToKde.md" }
next = { title = "设置 TFTP 服务器", path = "@/dragonflybsd/howtos/HowToSetupATFTPServer.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何挂载 Windows 共享\n如何挂载 Windows 共享 { 如何挂载 windows 共享} 要在启动时挂载 Windows 共享，需要执行以下操作： 编辑 /boot/loader.conf（如果不存在则创建），添加以下行： smbfs load=\"YES\" 这会在启动时启用模块。如果不想现在重启，请执行： kldload smbfs.ko 从现在起有两种方式。若希望系统级挂载，编辑 /etc/nsmb.conf；若只想为当前用户挂载，编辑 /.nsmbrc。首先，让 smbutil 加密你的密码（下面我输入了 ）： smbutil crypt Password: $$16144562c293a 当然也可以使用明文密码，但这样更安全（你不想泄露 Windows 密码，对吧？: D）。现在打开上述文件之一，添加 Windows 服务器与凭据： 服务器 IP [MYWINSERVER] addr=192.168.10.23 服务器凭据 [MYWINSERVER:USERNAME] password=$$16144562c293a 保存文件，然后打开 /etc/fstab，添加： //Username@MYWINSERVER/sharedfoldername /mnt/mountpointname smbfs rw, N 测试： mount /mnt/mountpointname 希望这有帮助。 参考： { \n如何挂载 Windows 共享 {#如何挂载-windows-共享}\n参考： {#参考}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何挂载 Windows 共享 {#如何挂载-windows-共享}

要在启动时挂载 Windows 共享，需要执行以下操作：

编辑 /boot/loader.conf（如果不存在则创建），添加以下行：

    smbfs_load="YES"

这会在启动时启用模块。如果不想现在重启，请执行：

    # kldload smbfs.ko

从现在起有两种方式。若希望系统级挂载，编辑 /etc/nsmb.conf；若只想为当前用户挂载，编辑 ~/.nsmbrc。首先，让 smbutil 加密你的密码（下面我输入了 `mypass`）：

    # smbutil crypt

    Password:

    $$16144562c293a

当然也可以使用明文密码，但这样更安全（你不想泄露 Windows 密码，对吧？:-D）。现在打开上述文件之一，添加 Windows 服务器与凭据：

    # 服务器 IP
    [MYWINSERVER]
    addr=192.168.10.23

    # 服务器凭据
    [MYWINSERVER:USERNAME]
    password=$$16144562c293a 

保存文件，然后打开 /etc/fstab，添加：

//Username@MYWINSERVER/sharedfoldername /mnt/mountpointname smbfs rw,-N

测试：

    # mount /mnt/mountpointname

希望这有帮助。

## 参考： {#参考}

http://sig9.com/articles/samba-automount-freebsd http://lists.freebsd.org/pipermail/freebsd-questions/2005-April/085515.html http://www.cyberciti.biz/faq/configure-a-system-to-automount-a-samba-share-with-etcfstab/
