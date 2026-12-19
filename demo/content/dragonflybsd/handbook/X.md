+++
title = "X Window 系统"
template = "page.html"
weight = 98
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/X.md"
nav_key = "dragonflybsd/handbook/X"
edit_path = "handbook/X.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "机器设置示例", path = "@/dragonflybsd/handbook/SpecificMachineConfig.md" }
next = { title = "DragonFly 虚拟内核", path = "@/dragonflybsd/handbook/vkernel.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "X Window 系统\nX Window 系统 { x window 系统} 本章介绍为 DragonFly BSD 系统提供 X Window 风格图形用户界面（GUI）的常见方法。 快速开始指南 { 快速开始指南} X 简介 { x 简介} X Window 系统（有时直接称为“X”）是为 DragonFly BSD 及其他基于 Unix 的系统提供图形服务的环境。X 本身提供的功能很少，因为还需要一个窗口管理器来呈现用户界面。X11 规范是一个开放标准，存在不同实现，有些是商业的，有些是免费的。X.org 是 X11 规范的免费实现。 可以在没有任何图形支持的系统上运行 X 客户端。例如，可以让一个应用（X 客户端）运行在 ARM 系统上，而把输出显示在 amd64 的图形显示器（X 服务器）上。X 是定义良好、跨平台的协议，因此甚至可以让运行在（例如）OpenBSD 机器上的 X 应用使用 DragonFly BSD 机器作为显示器。客户端与服务器也可以运行在同一台机器上；本节大部分内容都作此假设。 安装 { 安装} X Window 系统不包含在基本系统中，因为服务器应用并不需要 X。 安装输入与视频的 X 驱动 { 安装输入与视频的 x 驱动} 现代 DragonFlyBSD 的大多数用户需要安装以下两个驱动，键盘与鼠标才能在 X 中工作： 某些系统需要额外的驱动。例如： Wacom 数位板/\nX Window 系统 {#x-window-系统}\n快速开始指南 {#快速开始指南}\n（以 root 身份）安装 xorg 以及最常见的键盘、鼠标驱动\n（以 root 身份）把将运行 X 的用户加入 video 组\n以便该用户使用 3D / 硬件 / GPU 加速。\n重启以确保组成员关系生效\n（以非 root 用户身份）启动 X 会话\nX 简介 {#x-简介}\n安装 {#安装}\n安装输入与视频的 X 驱动 {#安装输入与视频的-x-驱动}\n配置 X {#配置-x}\n3D 硬件 / GPU 加速 {#_3d-硬件-gpu-加速}\n启动 X {#启动-x}\nX 显示管理器简介 {#x-显示管理器简介}\n如果选择使用 xdm，请安装它\n运行 X 显示管理器 {#运行-x-显示管理器}\n运行网络显示服务器 {#运行网络显示服务器}\n自定义 X {#自定义-x}\n选择窗口管理器 {#选择窗口管理器}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# X Window 系统 {#x-window-系统}

本章介绍为 DragonFly BSD 系统提供 X Window 风格图形用户界面（GUI）的常见方法。

## 快速开始指南 {#快速开始指南}

```sh,label=sh
# （以 root 身份）安装 xorg 以及最常见的键盘、鼠标驱动
pkg install xorg  xf86-input-libinput  xf86-input-evdev

# （以 root 身份）把将运行 X 的用户加入 video 组
#           以便该用户使用 3D / 硬件 / GPU 加速。
pw groupmod video -M [YOUR_USERNAME]

# 重启以确保组成员关系生效
reboot

# （以非 root 用户身份）启动 X 会话
startx
```

## X 简介 {#x-简介}

X Window 系统（有时直接称为“X”）是为 DragonFly BSD 及其他基于 Unix 的系统提供图形服务的环境。X 本身提供的功能很少，因为还需要一个窗口管理器来呈现用户界面。X11 规范是一个开放标准，存在不同实现，有些是商业的，有些是免费的。[X.org](https://www.x.org/) 是 X11 规范的免费实现。

可以在没有任何图形支持的系统上运行 X 客户端。例如，可以让一个应用（X 客户端）运行在 ARM 系统上，而把输出显示在 amd64 的图形显示器（X 服务器）上。X 是定义良好、跨平台的协议，因此甚至可以让运行在（例如）OpenBSD 机器上的 X 应用使用 DragonFly BSD 机器作为显示器。客户端与服务器也可以运行在同一台机器上；本节大部分内容都作此假设。

## 安装 {#安装}

X Window 系统不包含在基本系统中，因为服务器应用并不需要 X。

```sh,label=sh
pkg install xorg
```

### 安装输入与视频的 X 驱动 {#安装输入与视频的-x-驱动}

现代 DragonFlyBSD 的大多数用户需要安装以下两个驱动，键盘与鼠标才能在 X 中工作：

```sh,label=sh
pkg install xf86-input-libinput xf86-input-evdev
```

某些系统需要额外的驱动。例如：

- Wacom 数位板/鼠标：`xf86-input-wacom`
- Synaptics 触摸板：`xf86-input-synaptics`
- VMware 无缝光标：`xf86-input-vmmouse`
- Elographics 触摸屏：`xf86-input-elographics`

如果你想测试传统的 BSD 输入驱动，还有：

- `xf86-input-keyboard`
- `xf86-input-mouse`

此外还有用于操纵杆的 xf86-input-joystick 驱动。

AMD 与 Intel GPU 通常完全可以只使用默认视频驱动；其他 GPU 如果你需要 1080p 视频输出，则需要 xf86-video-vesa 驱动（或相关的用户态模式设置驱动）。X 驱动仍会提供一些 2D 加速，因此知道需要时用哪个驱动总归有用，尽管通常你的图形栈已经会提供。

- amdgpu 内核驱动：`xf86-video-amdgpu`
- radeon 内核驱动：`xf86-video-ati`
- intel 内核驱动：`xf86-video-intel`
- VESA 通用高清驱动：`xf86-video-vesa`
- NVIDIA GTX 200 系列及更早：`xf86-video-nv`
- GTX 200 系列之后的 NVIDIA：无（使用 vesa）
- 部分 Matrox GPU：`xf86-video-mga`
- VMware GPU：`xf86-video-vmware`

这里还有一个旧的 BSD 视频驱动 `xf86-video-scfb`。

如果 vesa 或默认 DRM 驱动提供的模式不理想，它对 syscons 可能有用。

## 配置 X {#配置-x}

X 通常完全不需要配置。你可以把配置文件放在 `/usr/local/etc/X11/` 或 `/usr/local/etc/X11/xorg.conf.d/`。

有关配置文件的更多信息，请阅读 [xorg.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=xorg.conf&section=5)。

### 3D 硬件 / GPU 加速 {#_3d-硬件-gpu-加速}

要使用 3D 加速，即允许某些进程（例如 alacritty）使用 GPU 以获得更快性能，请把运行 X 的用户加入 video 组。

```sh,label=sh
pw groupmod video -M [USERNAME_THAT_WILL_BE_RUNNING_X]
reboot
```

## 启动 X {#启动-x}

运行 X 有两种常见方式：手动调用 [startx(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=startx&section=1)，或通过 [xdm(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=xdm&section=1)。

```sh,label=sh
startx
```

**注意：** 默认会启动 [twm(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=twm&section=1) 窗口管理器。

## X 显示管理器简介 {#x-显示管理器简介}

X 显示管理器（XDM）是 X Window 系统的可选部分，提供类似于字符终端上 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8)、[getty(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=getty&section=8) 与 [login(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=login&section=1) 的服务：提示输入登录名与密码、认证用户并运行“会话”。

```sh,label=sh
# 如果选择使用 xdm，请安装它
pkg install xdm
```

### 运行 X 显示管理器 {#运行-x-显示管理器}

以 root 手动运行 `/usr/local/bin/xdm`。或者要在虚拟终端上运行 XDM 守护进程，请把 `/etc/ttys` 文件第 4 个字段从 `off` 改为 `on`：

```ini,label=ini
ttyv8   "/usr/local/bin/xdm -nodaemon"  xterm   off secure
```

然后重启 [init(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=init&section=8)。

### 运行网络显示服务器 {#运行网络显示服务器}

为了让其他客户端连接到显示服务器，请编辑访问控制规则并启用连接监听。要让 XDM 监听连接，请注释掉 `/usr/local/etc/X11/xdm/xdm-config` 文件中的一行：

```ini,label=ini
! 安全：不要监听 XDMCP 或 Chooser 请求
! 如果要使用 xdm 管理 X 终端，请注释掉此行
DisplayManager.requestPort:     0
```

然后重启 [xdm(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=xdm&section=1)。可能需要更严格的访问控制，因此请查看 `/usr/local/etc/X11/xdm/Xaccess` 中的示例条目，并参阅 [xdm(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=xdm&section=1) 手册页了解更多信息。

## 自定义 X {#自定义-x}

X 会话启动时，可以使用用户主目录中的 shell 脚本启动任意多的程序。这些脚本中的大多数程序应在后台运行，但最后一个（通常是窗口管理器）应在前台运行。窗口管理器退出时，脚本会退出，X 将关闭或返回 [xdm(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=xdm&section=1) 登录提示。

[startx(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=startx&section=1) 命令会查找 `$HOME/.xinitrc` 脚本。如果该脚本不存在，则改用系统的 `/usr/local/etc/X11/xinit/xinitrc` 文件。

用户从 [xdm(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=xdm&section=1) 登录后，`/usr/local/etc/X11/xdm/Xsession` 脚本会检查是否存在 `$HOME/.xsession` 脚本。

最简单的情况下，你的 `.xinitrc` 或 `.xsession` 脚本只包含一行，指定你偏好的窗口管理器：

```sh,label=sh
cwm
```

或者可以稍微花哨一些：

```sh,label=sh
export LANG=en_US.UTF-8
setxkbmap -layout us,ru -option grp:sclk_toggle
xconsole -geometry -0+0 -fn 5x7 &
xclock -geometry 75x75-0-0 &
xsetroot -solid grey &
xterm -geometry 100x25-400+250 &
cwm
```

**注意：** 确保你的 `.xsession` 文件可执行。

### 选择窗口管理器 {#选择窗口管理器}

默认窗口管理器是 [twm(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=twm&section=1)。还有若干其他窗口管理器可用，包括 xfce、lumina、lxde、windowmaker、mate、i3 与 kde。

以下示例会覆盖你的 `~/.xinitrc` 文件。如果其中已有内容，请先备份。

lxde：

```sh,label=sh
pkg install lxde-meta
echo 'exec startlxde' > ~/.xinitrc
startx
```

i3（另见 [i3wm 入门](https://www.dragonflybsd.org/docs/handbook/handbook/X/i3/)）

```sh,label=sh
pkg install i3
echo 'i3' > ~/.xinitrc
startx
```

xfce：

```sh,label=sh
pkg install xfce
echo 'exec startxfce4' > ~/.xinitrc
startx
```

lumina：

```sh,label=sh
pkg install lumina
echo 'exec start-lumina-desktop' > ~/.xinitrc
startx
```

mate：

```sh,label=sh
pkg install mate
echo 'exec mate-session' > ~/.xinitrc
startx
```
