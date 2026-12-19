+++
title = "如何在 DragonFly 上搭建桌面"
template = "page.html"
weight = 85
date = 2026-12-16T19:01:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/how_to_get_to_the_desktop.md"
nav_key = "dragonflybsd/how_to_get_to_the_desktop"
edit_path = "how_to_get_to_the_desktop.md"
updated = "2026-12-16T19:01:17+08:00"
prev = { title = "如何设置 ipw2200", path = "@/dragonflybsd/howtos/HowToSetUpIpw2200.md" }
next = { title = "如何使用 Git 镜像 DragonFly", path = "@/dragonflybsd/howtos/How_to_mirror_DragonFly_with_Git.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何在 DragonFly 上搭建桌面\n如何在 DragonFly 上搭建桌面 { 如何在 dragonfly 上搭建桌面} \\ 本主题已严重过时，例如 pkg radd 命令已不再使用，改用 pkg install 命令。 \\ 译者注： 原文的 为笔误，已按实际路径改为 ；kdm 配置行改用直引号以便直接使用。 它的大部分内容也属冗余，因为与“安装与配置 X”主题位于此处的新手册重复。 使用推荐的包工具 pkg 或 DPorts { 使用推荐的包工具 pkg 或 dports} 要安装 xorg 与几个基本输入驱动，最快最简单的方法是： pkg install xorg xf86 input libinput xf86 input evdev 或者如果已安装 DPorts 并希望从源码构建： cd /usr/dports/x11/xorg && make install clean 对于大多数硬件，在命令行输入 startx 就应启动 X。 如果失败，请查看 FreeBSD 手册中关于 X 配置的章节或 NetBSD 手册的相关章节。 除非需要或想使用 NetBSD 的 pkgsrc，否则跳过下面直到“安装桌面环境”之前的所有内容（安装 xorg 后）。 处理 pkgsrc { 处理 pkgsrc} 安装 pkgsrc { 安装 pkgsrc} 每个 DragonFly 默认安装都已提供基本 pkgsrc 工具，但仍需\n如何在 DragonFly 上搭建桌面 {#如何在-dragonfly-上搭建桌面}\n使用推荐的包工具 pkg 或 DPorts {#使用推荐的包工具-pkg-或-dports}\n处理 pkgsrc {#处理-pkgsrc}\n安装 pkgsrc {#安装-pkgsrc}\n搜索软件包 {#搜索软件包}\n安装软件包 {#安装软件包}\n移除软件包 {#移除软件包}\n更新软件包 {#更新软件包}\nX Window 系统 {#x-window-系统}\n安装服务器 {#安装服务器}\n安装适当的驱动 {#安装适当的驱动}\n其他重要的 X 相关软件包 {#其他重要的-x-相关软件包}\n配置 X {#配置-x}\n软件包 {#软件包}\n安装桌面环境 {#安装桌面环境}\nLumina {#lumina}\nLXDE {#lxde}\nWindow Maker（窗口管理器） {#window-maker-窗口管理器}\nMate {#mate}\nKDE {#kde}\nXfce4 {#xfce4}\n如何继续？ {#如何继续}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何在 DragonFly 上搭建桌面 {#如何在-dragonfly-上搭建桌面}

*\*本主题已严重过时，例如 pkg_radd 命令已不再使用，改用 pkg install 命令。 \**

> **译者注：** 原文的 `/usr/local.bin/xdm` 为笔误，已按实际路径改为 `/usr/local/bin/xdm`；kdm 配置行改用直引号以便直接使用。

它的大部分内容也属冗余，因为与“安装与配置 X”主题[位于此处的新手册](@/dragonflybsd/handbook/X.md)重复。

## 使用推荐的包工具 pkg 或 DPorts {#使用推荐的包工具-pkg-或-dports}

要安装 xorg 与几个基本输入驱动，最快最简单的方法是：

    #pkg install xorg xf86-input-libinput xf86-input-evdev

或者如果已安装 DPorts 并希望从源码构建：

    #cd /usr/dports/x11/xorg && make install clean

对于大多数硬件，在命令行输入 startx 就应启动 X。

如果失败，请查看 FreeBSD 手册中关于 X 配置的章节或 NetBSD 手册的相关章节。

除非需要或想使用 NetBSD 的 pkgsrc，否则跳过下面直到“安装桌面环境”之前的所有内容（安装 xorg 后）。

## 处理 pkgsrc {#处理-pkgsrc}

### 安装 pkgsrc {#安装-pkgsrc}

每个 DragonFly 默认安装都已提供基本 pkgsrc 工具，但仍需下载 pkgsrc 树才能构建与安装软件包。

首先选择附近提供包含 pkgsrc 树的 git 存储库的镜像，可在 [DragonFly 镜像页面](http://www.dragonflybsd.org/mirrors/)找到。然后把镜像地址复制到 /usr 中的 Makefile。

现在以 root 执行：

    # cd /usr && make pkgsrc-create

以初始创建 pkgsrc 树。

### 搜索软件包 {#搜索软件包}

由于 pkgsrc 树中有许多不同软件包，可以使用一个小工具快速找到所需包。例如寻找 ruby 包，只需：

    # pkg_search ruby

你会得到名称包含 ruby 的软件包列表。如果想安装 ruby-1.9.2pl0 包，只需：

    # pkg_search -v ruby-1.9.2pl0

就会得到通向该软件包的路径。

### 安装软件包 {#安装软件包}

安装软件包有两种可能。第一是从源码安装，第二是安装预编译二进制。取决于 CPU 与软件包大小，安装二进制更快；但如果想更改某些构建选项，必须从源码安装。如果要安装二进制，只需使用 pkg_radd 应用。例如安装 xfce4 包：

    # pkg_radd xfce4

如果想从源码安装，必须进入 pkgsrc 树中的软件包目录并执行 bmake install clean：

    # cd /usr/pkgsrc/security/openssh && bmake install clean

从源码构建软件包时，如果软件包支持，也可以更改某些构建选项。

    # cd /usr/pkgsrc/security/openssh && bmake show-options

你会得到受支持选项列表。要更改它们，请这样安装软件包：

    # bmake PKG_OPTIONS.<package_name>="-option1 option2" install clean

### 移除软件包 {#移除软件包}

如果不再需要某个软件包并想移除它，只需进入软件包目录并执行：

    # bmake deinstall

### 更新软件包 {#更新软件包}

应不时更新软件包，因为会有包含缺陷修复或新功能的更新版本。更新软件包有几种方法，但最好的是使用 pkg_rolling-replace。可以通过 pkgsrc 安装它。之后只需：

    # cd /usr && make pkgsrc-update
    # pkg_rolling-replace -u

## X Window 系统 {#x-window-系统}

### 安装服务器 {#安装服务器}

X Window 系统的安装包含几个步骤。我们从最基础的一步开始：安装 X 服务器。为此以 root 执行：

    # cd /usr/pkgsrc/x11/modular-xorg-server && bmake install clean

或者想以二进制安装：

    # pkg_radd modular-xorg-server

### 安装适当的驱动 {#安装适当的驱动}

现在需要一些输入驱动与显卡的视频驱动。如果想安装所有输入与视频驱动以便测试，请安装 modular-xorg-drivers 包：

    # cd /usr/pkgsrc/meta-pkgs/modular-xorg-drivers && bmake install clean

或者想以二进制安装：

    # pkg_radd modular-xorg-drivers

如果知道需要哪些驱动，请按需安装。它们位于 /usr/pkgsrc/x11/，名称以 xf86- 开头。

你真正需要的驱动是 xf86-input-libinput 与 xf86-input-evdev，它们控制输入。如果设备支持 DRM，则不需要视频驱动；否则可能需要 xf86-video-vesa，它在大多数 GPU 上可支持到 1080p。如果 libinput 与 evdev 输入驱动不工作，传统的 xf86-input-{keyboard, mouse} 驱动可能可用。

### 其他重要的 X 相关软件包 {#其他重要的-x-相关软件包}

现在安装 X 的其他重要软件包。我们需要一些额外库：

    # cd /usr/pkgsrc/meta-pkgs/modular-xorg-libs && bmake install clean

或者以二进制安装：

    # pkg_radd modular-xorg-libs

接下来需要一些字体：

    # cd /usr/pkgsrc/meta-pkgs/modular-xorg-fonts && bmake install clean

或者以二进制安装：

    # pkg_radd modular-xorg-fonts

最后一个包包含 xterm 与 startx 等有用应用：

    # cd /usr/pkgsrc/meta-pkgs/modular-xorg-apps && bmake install clean

或者以二进制安装：

    # pkg_radd modular-xorg-apps

### 配置 X {#配置-x}

已安装所有必要软件包，现在必须配置 X 使其按我们想要的方式工作。首先以 root 执行：

    # Xorg -configure
    # cp /root/xorg.conf.new /etc/X11/xorg.conf

现在有了基本 X 配置文件。以普通用户创建名为 ~/.xinitrc 的文件，写入 exec xterm。然后使其可执行：

    # chmod +x ~/.xinitrc

现在可以尝试以普通用户执行以下命令启动 X 服务器：

    # startx

如果一切正常，应看到白色终端，并能移动鼠标。点击进入终端并测试键盘布局。然后在终端输入 exit，会返回 TTY。如果一切正常，可以继续安装桌面环境；否则必须手动编辑 /etc/X11/xorg.conf。也请查看 X.org 文档与 DragonFly 手册，可能找到问题解决方案。

## 软件包 {#软件包}

### 安装桌面环境 {#安装桌面环境}

本部分解释如何安装 Lumina、Mate、KDE 与 Xfce 桌面环境；如果偏好 GNOME 或独立窗口管理器，需要阅读其他指南或文档。

#### Lumina {#lumina}

安装 Lumina 桌面：

    # pkg install lumina 

（如果尚未安装，也会安装 xorg）

从命令行或用户主目录启动：

    $ start-lumina-desktop

    $ echo "/usr/local/bin/start-lumina-desktop" > .xinitrc

在 .xinitrc 中使用 exec start-lumina-desktop 也可以。

或者启动 xdm：

    # pkg install xdm
    $ echo "/usr/local/bin/start-lumina-desktop" > .xsession

并在 /etc/ttys 的以下行中把 off 改为 on：

```ini,label=ini
ttyv8 " /usr/local/bin/xdm -nodaemon" xterm on secure
```

（注意：在 /etc/rc.conf 中放入 `xdm_enable="YES"` 不会启动 xdm，上述方法才会）

#### LXDE {#lxde}

    #pkg install lxde-meta

加入 /etc/rc.conf：

```ini,label=ini
dbus_enable="YES"
hald_enable="YES"
```

要从命令行用 startx 启动，请加入 ~/.xinitrc：

```sh,label=sh
exec startlxde
```

#### Window Maker（窗口管理器） {#window-maker-窗口管理器}

     #pkg install windowmaker

要从命令行用 startx 启动，请加入 ~/.xinitrc：

```sh,label=sh
exec wmaker
```

#### Mate {#mate}

安装 Mate 只需以 root 安装 mate 元包：

    # pkg install mate

编辑 /etc/rc.conf：

    dbus_enable="YES"
    hald_enable="YES"

在用户主目录 .xinitrc 中编辑：

     exec mate-session

或者启动 xdm：

    # pkg install xdm
    $ echo "exec mate-session" > .xsession

#### KDE {#kde}

KDE 代表 K Desktop Environment，是一个现代桌面环境，基于 Nokia 的 QT 框架，有许多不错的应用。如果计算机内存少于 1Gb，最好安装本指南后面介绍的 Xfce4。由于 KDE 与 QT 软件包相当大，使用二进制包可节省大量时间。有两个不同的 KDE 元包：KDE3 与 KDE4。KDE3 是较旧但更稳定的发行版，KDE4 有许多新功能但也有新缺陷。由你决定安装哪一个。

对于 KDE3，以 root 执行：

    # pkg install kde3

对于 KDE4：

    # pkg install kde4

现在已安装 KDE，还需要启动它。以用户编辑 ~/.xinitrc，注释掉 exec xterm 部分并添加 exec startkde。然后以用户执行 startx 启动。如果一切正常，应看到标准 KDE 桌面，可以探索它或阅读文档了解能做什么。

一些用户可能偏好图形登录，KDE 为此提供自己的显示管理器：kdm。它比 X 显示管理器 xdm 更好看，并提供更多选项。要在启动时启动它，只需把 `/etc/ttys` 中的 `ttyv8` 行改为：

```ini,label=ini
ttyv8 "/usr/pkg/bin/kdm -nodaemon" xterm on secure
```

#### Xfce4 {#xfce4}

    # pkg install xfce

然后加入 /etc/rc.conf：

     dbus_enable="YES"
     hald_enable="YES"

要从命令行用 $startx 启动，请加入 ~/.xinitrc：

```sh,label=sh
exec startxfce4
```

或直接输入：

    $startxfce4

## 如何继续？ {#如何继续}

安装基本桌面后，你可能想添加浏览器（例如 Firefox）等附加应用：

    # pkg install firefox
