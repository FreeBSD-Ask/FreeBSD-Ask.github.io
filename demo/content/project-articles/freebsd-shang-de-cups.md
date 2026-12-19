+++
title = "FreeBSD 上的打印服务器（CUPS）"
template = "page.html"
weight = 9
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-shang-de-cups.md"
nav_key = "project-articles/freebsd-shang-de-cups"
edit_path = "freebsd-shang-de-cups.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "使用 FreeBSD 开发产品", path = "@/project-articles/shi-yong-freebsd-kai-fa-chan-pin.md" }
next = { title = "FreeBSD 虚拟内存系统设计要素", path = "@/project-articles/freebsd-xu-ni-ji-xi-tong-she-ji-yao-su.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "FreeBSD 上的打印服务器（CUPS）\nFreeBSD 上的打印服务器（CUPS） { freebsd 上的打印服务器 cups} 原文：CUPS on FreeBSD 摘要 { 摘要} 本文介绍如何在 FreeBSD 上配置 CUPS。 1. 通用 UNIX 打印系统（CUPS）简介 { 1 通用 unix 打印系统 cups 简介} CUPS（Common UNIX Printing System）为基于 UNIX® 的操作系统提供可移植的打印层，由 Easy Software Products 开发，目的是为所有 UNIX® 厂商与用户推广标准的打印方案。 CUPS 以互联网打印协议（IPP）作为管理打印任务与队列的基础，同时以削减功能的方式支持行式打印机守护进程（LPD）、服务器消息块（SMB）与 AppSocket（又称 JetDirect）协议。CUPS 增加了网络打印机浏览与基于 PostScript 打印机描述（PPD）的打印选项，用以支撑 UNIX® 下的实际打印。因此，在 FreeBSD、Linux®、Mac OS® X 或 Windows® 混合环境中共享与访问打印机，CUPS 是理想之选。 CUPS 的主站是 。 2. 安装 CUPS 打印服务器 { 2 安装 cups 打印服务器} 要在 root 终端中用预编译的二进制包安装 CUPS，执行以下命令： 另有两个可选但推荐的包：print/gut\nFreeBSD 上的打印服务器（CUPS） {#freebsd-上的打印服务器-cups}\n摘要 {#摘要}\n1. 通用 UNIX 打印系统（CUPS）简介 {#_1-通用-unix-打印系统-cups-简介}\n2. 安装 CUPS 打印服务器 {#_2-安装-cups-打印服务器}\npkg install cups\n3. 配置 CUPS 打印服务器 {#_3-配置-cups-打印服务器}\nservice devfs restart\nservice cupsd restart\n4. 在 CUPS 打印服务器上配置打印机 {#_4-在-cups-打印服务器上配置打印机}\n5. 配置 CUPS 客户端 {#_5-配置-cups-客户端}\n5.1. UNIX® 客户端 {#_5-1-unix®-客户端}\n5.2. Windows® 客户端 {#_5-2-windows®-客户端}\n6. CUPS 故障排查 {#_6-cups-故障排查}\n将一般信息记录到 error_log —— 故障排查时把 “info” 改为 “debug”……\n管理员用户组……\n在 631 端口上监听连接。\n显示本地网络上共享的打印机。\n需要身份验证时的默认身份验证类型……\n允许 LAN 上任何机器访问服务器\n允许 LAN 上任何机器访问管理页面\n允许 LAN 上任何机器访问配置文件\n设置默认的打印机/任务策略……\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 上的打印服务器（CUPS） {#freebsd-上的打印服务器-cups}

- 原文：[CUPS on FreeBSD](https://docs.freebsd.org/en/articles/cups/)

## 摘要 {#摘要}

本文介绍如何在 FreeBSD 上配置 CUPS。

## 1. 通用 UNIX 打印系统（CUPS）简介 {#_1-通用-unix-打印系统-cups-简介}

CUPS（Common UNIX Printing System）为基于 UNIX® 的操作系统提供可移植的打印层，由 Easy Software Products 开发，目的是为所有 UNIX® 厂商与用户推广标准的打印方案。

CUPS 以互联网打印协议（IPP）作为管理打印任务与队列的基础，同时以削减功能的方式支持行式打印机守护进程（LPD）、服务器消息块（SMB）与 AppSocket（又称 JetDirect）协议。CUPS 增加了网络打印机浏览与基于 PostScript 打印机描述（PPD）的打印选项，用以支撑 UNIX® 下的实际打印。因此，在 FreeBSD、Linux®、Mac OS® X 或 Windows® 混合环境中共享与访问打印机，CUPS 是理想之选。

CUPS 的主站是 <https://www.cups.org/>。

## 2. 安装 CUPS 打印服务器 {#_2-安装-cups-打印服务器}

要在 root 终端中用预编译的二进制包安装 CUPS，执行以下命令：

```sh,label=sh
# pkg install cups
```

另有两个可选但推荐的包：[print/gutenprint](https://cgit.freebsd.org/ports/tree/print/gutenprint/) 与 [print/hplip](https://cgit.freebsd.org/ports/tree/print/hplip/)，二者为多种打印机提供驱动与工具。安装完成后，CUPS 的配置文件位于 **/usr/local/etc/cups** 目录。

## 3. 配置 CUPS 打印服务器 {#_3-配置-cups-打印服务器}

安装之后，需编辑若干文件来配置 CUPS 服务器。首先创建或修改 **/etc/devfs.rules**（视情况而定），加入以下内容，为所有可能的打印机设备设置正确权限，并把打印机关联到 `cups` 用户组：

```ini,label=ini
[system=10]
add path 'unlpt*' mode 0660 group cups
add path 'ulpt*' mode 0660 group cups
add path 'lpt*' mode 0660 group cups
add path 'usb/X.Y.Z' mode 0660 group cups
```

> **注意**
>
>*X*、*Y*、*Z* 应替换为 **/dev/usb** 目录中与该打印机对应的目标 USB 设备。要确定正确的设备，可查看 [dmesg(8)](https://man.freebsd.org/cgi/man.cgi?query=dmesg&sektion=8&format=html) 的输出：其中 **ugenX.Y** 列出打印机设备，它是指向 **/dev/usb** 中某个 USB 设备的符号链接。

接着在 **/etc/rc.conf** 中加入以下两行：

```ini,label=ini
cupsd_enable="YES"
devfs_system_ruleset="system"
```

这两项分别用于在开机时启动 CUPS 打印服务器，以及启用上面创建的本地 devfs 规则。

要让某些 Microsoft® Windows® 客户端也能使用 CUPS 打印，需在 **/usr/local/etc/cups/mime.types** 与 **/usr/local/etc/cups/mime.convs** 中取消对下面这一行的注释：

```ini,label=ini
application/octet-stream
```

完成上述改动后，[devfs(8)](https://man.freebsd.org/cgi/man.cgi?query=devfs&sektion=8&format=html) 与 CUPS 两个系统都必须重启，可以重启计算机，也可以在 root 终端中执行以下两条命令：

```sh,label=sh
# service devfs restart
# service cupsd restart
```

## 4. 在 CUPS 打印服务器上配置打印机 {#_4-在-cups-打印服务器上配置打印机}

CUPS 系统安装并配置完毕，管理员即可开始配置连接到该打印服务器的本地打印机。这一过程与在其他基于 UNIX® 的操作系统（例如某个 Linux® 发行版）上配置 CUPS 打印机极为相似，甚至完全相同。

管理和维护 CUPS 服务器的主要途径是基于 Web 的界面：启动浏览器，在地址栏输入 <http://localhost:631> 即可打开。若 CUPS 服务器位于网络上的另一台机器，把 `localhost` 换成该服务器的本地 IP 地址即可。CUPS 的 Web 界面相当直观，其中设有管理打印机、管理打印任务、用户授权等分区。此外，管理界面的右侧有几个复选框，便于快速调整常用设置，例如是否共享连接到本系统的已发布打印机、是否允许远程管理 CUPS 服务器，以及是否授予用户对打印机和打印任务更多的访问权限。

添加打印机通常很简单：在 CUPS Web 界面的管理屏幕点击 `Add Printer`，或点击同一屏幕上的 `New Printers Found` 按钮。出现 `Device` 下拉框时，选中所需的本地连接打印机，然后按提示继续。若此前已按上文添加 Ports 或包 [print/gutenprint-cups](https://cgit.freebsd.org/ports/tree/print/gutenprint-cups/) 或 [print/hplip](https://cgit.freebsd.org/ports/tree/print/hplip/)，后续界面中会提供额外的打印驱动，可能带来更高的稳定性或更多功能。

## 5. 配置 CUPS 客户端 {#_5-配置-cups-客户端}

CUPS 服务器配置完成、打印机已添加并发布到网络之后，下一步是配置客户端，即将要访问该服务器的机器。若只有一台台式机同时充当服务器与客户端，本节多数内容可能用不上。

### 5.1. UNIX® 客户端 {#_5-1-unix®-客户端}

UNIX® 客户端上同样需要安装 CUPS。安装之后，GNOME、KDE 等桌面环境的打印管理器通常能自动发现网络上共享的 CUPS 打印机。也可以在客户端机器上通过 <http://localhost:631> 打开本地 CUPS 界面，在管理分区点击 `Add Printer`。出现 `Device` 下拉框时，若网络上的 CUPS 打印机已被自动发现，直接选中即可；否则选择 `ipp` 或 `http`，再输入该网络打印机的 IPP 或 HTTP URI，通常为下列两种语法之一：

```sh,label=sh
ipp://server-name-or-ip/printers/printername
```

```sh,label=sh
http://server-name-or-ip:631/printers/printername
```

若 CUPS 客户端难以发现网络上共享的其他 CUPS 打印机，可以创建或添加 **/usr/local/etc/cups/client.conf** 文件，写入如下一行，往往有效：

```ini,label=ini
ServerName server-ip
```

此时 *server-ip* 应替换为该 CUPS 服务器在网络上使用的本地 IP 地址。

### 5.2. Windows® 客户端 {#_5-2-windows®-客户端}

XP 之前的 Windows® 版本无法以原生方式连接基于 IPP 的打印机，而 Windows® XP 及更高版本具备这一能力。因此在这些 Windows® 版本中添加 CUPS 打印机相当简单。通常，Windows® 管理员运行 Windows® 的 `Add Printer` 向导，选择 `Network Printer`，再按下列语法输入 URI：

```sh,label=sh
http://server-name-or-ip:631/printers/printername
```

若所用 Windows® 版本较旧、不支持原生 IPP 打印，连接 CUPS 打印机的常见办法是把 [net/samba416](https://cgit.freebsd.org/ports/tree/net/samba416/) 与 CUPS 配合使用，这超出本章范围。

## 6. CUPS 故障排查 {#_6-cups-故障排查}

CUPS 的故障往往出在权限上。首先按上文所述复查 [devfs(8)](https://man.freebsd.org/cgi/man.cgi?query=devfs&sektion=8&format=html) 的权限设置，然后检查文件系统中实际创建的设备权限。确认你的用户属于 `cups` 组也有帮助。若 CUPS Web 界面管理分区中的权限复选框似乎不起作用，另一条思路是手动备份主配置文件 **/usr/local/etc/cups/cupsd.conf**，再修改其中的各项配置选项，尝试不同的组合。下面给出一份可供测试的 **/usr/local/etc/cups/cupsd.conf** 示例。请注意，这份示例**cupsd.conf** 以牺牲安全性换取配置上的便利；管理员成功连接到 CUPS 服务器并配置好客户端之后，建议回头收紧该配置文件的访问限制。

```ini,label=ini
# 将一般信息记录到 error_log —— 故障排查时把 “info” 改为 “debug”……
LogLevel info

# 管理员用户组……
SystemGroup wheel

# 在 631 端口上监听连接。
Port 631
#Listen localhost:631
Listen /var/run/cups.sock

# 显示本地网络上共享的打印机。
Browsing On
BrowseOrder allow,deny
#BrowseAllow @LOCAL
BrowseAllow 192.168.1.* # 改为本地 LAN 设置
BrowseAddress 192.168.1.* # 改为本地 LAN 设置

# 需要身份验证时的默认身份验证类型……
DefaultAuthType Basic
DefaultEncryption Never # 注释掉本行以允许加密

# 允许 LAN 上任何机器访问服务器
<Location />
  Order allow,deny
  #Allow localhost
  Allow 192.168.1.* # 改为本地 LAN 设置
</Location>

# 允许 LAN 上任何机器访问管理页面
<Location /admin>
  #Encryption Required
  Order allow,deny
  #Allow localhost
  Allow 192.168.1.* # 改为本地 LAN 设置
</Location>

# 允许 LAN 上任何机器访问配置文件
<Location /admin/conf>
  AuthType Basic
  Require user @SYSTEM
  Order allow,deny
  #Allow localhost
  Allow 192.168.1.* # 改为本地 LAN 设置
</Location>

# 设置默认的打印机/任务策略……
<Policy default>
  # 与任务相关的操作必须由所有者或管理员执行……
  <Limit Send-Document Send-URI Hold-Job Release-Job Restart-Job Purge-Jobs \
Set-Job-Attributes Create-Job-Subscription Renew-Subscription Cancel-Subscription \
Get-Notifications Reprocess-Job Cancel-Current-Job Suspend-Current-Job Resume-Job \
CUPS-Move-Job>
    Require user @OWNER @SYSTEM
    Order deny,allow
  </Limit>

  # 所有管理操作都需要管理员通过身份验证……
  <Limit Pause-Printer Resume-Printer Set-Printer-Attributes Enable-Printer \
Disable-Printer Pause-Printer-After-Current-Job Hold-New-Jobs Release-Held-New-Jobs \
Deactivate-Printer Activate-Printer Restart-Printer Shutdown-Printer Startup-Printer \
Promote-Job Schedule-Job-After CUPS-Add-Printer CUPS-Delete-Printer CUPS-Add-Class \
CUPS-Delete-Class CUPS-Accept-Jobs CUPS-Reject-Jobs CUPS-Set-Default>
    AuthType Basic
    Require user @SYSTEM
    Order deny,allow
  </Limit>

  # 只有所有者或管理员可以取消任务或对任务进行身份验证……
  <Limit Cancel-Job CUPS-Authenticate-Job>
    Require user @OWNER @SYSTEM
    Order deny,allow
  </Limit>

  <Limit All>
    Order deny,allow
  </Limit>
</Policy>
```
