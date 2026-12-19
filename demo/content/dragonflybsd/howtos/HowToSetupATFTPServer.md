+++
title = "设置 TFTP 服务器"
template = "page.html"
weight = 81
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToSetupATFTPServer.md"
nav_key = "dragonflybsd/howtos/HowToSetupATFTPServer"
edit_path = "howtos/HowToSetupATFTPServer.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "如何挂载 Windows 共享", path = "@/dragonflybsd/howtos/HowToMountWindowsShares.md" }
next = { title = "如何使用 VMware Player", path = "@/dragonflybsd/howtos/HowToVMwarePlayer.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "设置 TFTP 服务器\n设置 TFTP 服务器 { 设置 tftp 服务器} 本文介绍如何在 DragonFlyBSD 1.3.x 服务器上设置 tftp 服务器。事实证明，设置 tftp 并不像名字暗示的那样简单。要用 tftp 轻松收发文件，先得完成相当多的任务。通常人们用 tftp 从 Cisco 路由器等网络设备收发配置文件，它也常用作远程启动计算机的手段。 1. 什么是 TFTP？ { 1 什么是 tftp} TFTP，即简单文件传输协议（“RFC 1350”），是一种简单的协议，用于在网络上收发文件，不需要远程系统上的账户或密码。TFTP 运行在 UDP 的 69 端口上。如果想深入了解 TFTP 及其工作原理，请访问： “Trivial File Transfer Protocol”（ 注意： 由于缺乏认证，DragonFlyBSD 上的 TFTP 服务器只允许读写公开可读的文件。 2. 设置 TFTP 服务器 { 2 设置 tftp 服务器} DragonFlyBSD 默认已安装 TFTP 服务器。默认 tftp 服务器非常适合大多数文件传输任务，例如向 Cisco 路由器发送配置，或从它接收配置。要用默认 TFTP 服务器，需要完成几个步骤。 2.1 编辑 inetd.conf(8) 文件 { 2 1 编辑 inetd conf 8 文件} 启动 TFTP 服务器，第一步是编辑 /etc\n设置 TFTP 服务器 {#设置-tftp-服务器}\n1. 什么是 TFTP？ {#_1-什么是-tftp}\n2. 设置 TFTP 服务器 {#_2-设置-tftp-服务器}\n2.1 编辑 inetd.conf(8) 文件 {#_2-1-编辑-inetd-conf-8-文件}\n2.2 创建 /tftpboot 目录 {#_2-2-创建-tftpboot-目录}\n2.3 编辑 syslog.conf(5) 文件 {#_2-3-编辑-syslog-conf-5-文件}\n2.3.1 创建 ftp 日志文件 {#_2-3-1-创建-ftp-日志文件}\n2.3.2 重启 syslogd(8) 服务器 {#_2-3-2-重启-syslogd-8-服务器}\n2.4 启用 inetd(8) 服务 {#_2-4-启用-inetd-8-服务}\n3. 测试连接 {#_3-测试连接}\n4. 完成 {#_4-完成}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 设置 TFTP 服务器 {#设置-tftp-服务器}

本文介绍如何在 DragonFlyBSD 1.3.x 服务器上设置 tftp 服务器。事实证明，设置 tftp 并不像名字暗示的那样简单。要用 tftp 轻松收发文件，先得完成相当多的任务。通常人们用 tftp 从 Cisco 路由器等网络设备收发配置文件，它也常用作远程启动计算机的手段。

## 1. 什么是 TFTP？ {#_1-什么是-tftp}

TFTP，即简单文件传输协议（[“RFC 1350”](http://www.faqs.org/rfcs/rfc1350.html)），是一种简单的协议，用于在网络上收发文件，不需要远程系统上的账户或密码。TFTP 运行在 UDP 的 69 端口上。如果想深入了解 TFTP 及其工作原理，请访问：

[“Trivial File Transfer Protocol”](http://en.wikipedia.org/wiki/TFTP)（http://en.wikipedia.org/wiki/TFTP）

**注意：** 由于缺乏认证，DragonFlyBSD 上的 TFTP 服务器只允许读写公开可读的文件。

## 2. 设置 TFTP 服务器 {#_2-设置-tftp-服务器}

DragonFlyBSD 默认已安装 TFTP 服务器。默认 tftp 服务器非常适合大多数文件传输任务，例如向 Cisco 路由器发送配置，或从它接收配置。要用默认 TFTP 服务器，需要完成几个步骤。

### 2.1 编辑 inetd.conf(8) 文件 {#_2-1-编辑-inetd-conf-8-文件}

启动 TFTP 服务器，第一步是编辑 /etc/inetd.conf(8) 文件。Inetd 被称为“超级服务器”。它最早出现在 4.3BSD 中，负责管理网络服务：监听特定的 UDP 或 TCP 端口，把连接交给相应的网络服务。

用你喜欢的编辑器打开 /etc/inetd.conf(8) 文件，取消以下行的注释，并在 -s 前添加 -l（字母 `el`）：

    #tftp   dgram   udp     wait    root    /usr/libexec/tftpd      tftpd -s /tftpboot

使其看起来像：

    tftp   dgram   udp     wait    root    /usr/libexec/tftpd      tftpd -l -s /tftpboot

**注意**：添加 l 会启用日志记录，用 tftp 时最好有日志。不过这一步其实是可选的。如果不关心连接与传输日志，就不要加 -l 标志。后文会详细说明。

你应该已经注意到，tftp 那一行提到了 /tftpboot 目录。该目录默认不存在，需要先创建，详见下一步。

### 2.2 创建 /tftpboot 目录 {#_2-2-创建-tftpboot-目录}

inetd.conf(8) 文件中的 ***tftp*** 行用 -s 标志指定要切换到的目录，该目录就是放置文件的地方。TFTPD 服务器不会查看其他任何目录，因此需要用以下命令创建该目录：

    # mkdir /tftpboot

**注意：**

**你想 GET/PUT 的任何文件都必须放在 /tftpboot 目录中，并且必须全局可读/可写。TFTPD 手册页中说明了这一点，但这里值得再强调一次。**

如果要 GET/PUT 文件 ***router-config***，请确保 ***/tftpboot/router-config*** 存在，并且权限设为 666。例如：

    # touch /tftpboot/router-config

现在文件已经创建。

    # chmod 666 /tftpboot/router-config

现在文件全局可读。怎么知道的？看看……

    # ls -l /tftpboot/

    total 0

    -rw-rw-rw-  1 root  wheel  0 Oct 14 16:53 router-config

### 2.3 编辑 syslog.conf(5) 文件 {#_2-3-编辑-syslog-conf-5-文件}

我前面提到，给 tftpd(8) 服务加上 -l 标志来记录连接与传输是个好主意。TFTPD 用 LOG_FTP 设施记录日志。需要让 syslog 监听该设施，并把日志信息写入文件。如果你和我一样，认为记录 tftp(1) 的连接与传输是件好事，请按以下步骤操作。

用你喜欢的编辑器打开 /etc/syslog.conf(5) 文件，并添加以下行：

    ftp.*                                           /var/log/ftplog

**注意**：我把该行放在以“cron”开头的行之后。

现在 syslogd(8) 服务器已配置为监听 LOG_FTP 设施，接下来需要做两件事：a) 在 /var/log 中创建名为 ftplog 的日志文件；b) 重启 syslogd(8) 服务器。

#### 2.3.1 创建 ftp 日志文件 {#_2-3-1-创建-ftp-日志文件}

要创建前面提到的 ftp 日志文件，请执行：

    # touch /var/log/ftplog

**注意**：这会在 ***/var/log*** 目录中创建一个名为 **ftplog** 的零长度文件，采用默认的 root 权限（你正在用 root 吧？）。syslogd(8) 会把 LOG_FTP 日志写到这里。

#### 2.3.2 重启 syslogd(8) 服务器 {#_2-3-2-重启-syslogd-8-服务器}

日志文件已创建，现在需要重启 syslogd(8) 服务器，让它开始监听 LOG_FTP 数据并写入日志文件。为此执行：

    # kill -HUP `ps ax | grep syslogd | grep -v grep | awk '{print $1}'`

注意：-HUP 是挂断信号，它实质上会让进程重启，从而重新读取自己的配置文件。

此时 syslogd(8) 已重启，应该正在监听 LOG_FTP 日志信息，并输出到 /var/log/ftplog。

### 2.4 启用 inetd(8) 服务 {#_2-4-启用-inetd-8-服务}

现在 /etc/inetd.conf(8) 已经配置好，inetd 可以监听 tftp 连接了。接下来还要让 inetd 跑起来，真正开始监听。

你的系统可能已配置为在启动时自动启动 inetd(8)。如果没有（查看 inetd 进程是否在运行即可确认），请用你喜欢的编辑器打开 /etc/rc.conf(8) 文件，加上以下行：

    inetd_enable="YES"

注意：这会让 inetd 在系统启动时自动运行。

如果检查过 inetd(8) 进程，发现它确实在运行，就需要让它重新读取自己的配置文件，执行：

    # pkill -HUP inetd

注意：-HUP 是挂断信号，它实质上会让进程重启，从而重新读取自己的配置文件。

## 3. 测试连接 {#_3-测试连接}

至此，我们已经编辑了 inetd.conf(8) 文件，让它能监听传入的 tftp(1) 连接，并用 LOG_FTP 设施记录连接。我们创建了合适的 TFTP 目录，也希望你已在其中创建所需文件，并设为全局可读/可写。我们还编辑了 syslog.conf(5) 文件，让它监听 LOG_FTP 信息，并把数据写入 ***/var/log*** 目录中的 **ftplog** 文件。此外，我们启用了 inetd(8) 服务器，或者重启了它，让它重新读取配置文件。

现在该测试连接了。不过我想先再次确认 inetd(8) 正在监听 tftp 连接。办法是查看当前打开的端口。执行以下命令：

    # netstat -an

应看到类似以下的行：

    udp4       0      0 *.69                  *.*

如果没看到这样的行，说明出了问题，请回头找出错的地方。

接下来尝试连接，实际 put 或 get 一个文件。为此执行：

    # tftp <ip address>

    tftp> put router-config

    Sent 6 bytes in 0.0 seconds

    tftp>

如果此时没有挂起，并且显示“Sent”，就说明配置成功了。

## 4. 完成 {#_4-完成}

恭喜！现在你有一个能正常工作的 TFTP 服务器，可以把路由器配置文件（或别的什么）复制到 DragonFlyBSD 服务器上妥善保存了。
