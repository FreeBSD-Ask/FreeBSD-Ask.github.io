+++
title = "DragonFlyBSD 上的 KDE"
template = "page.html"
weight = 79
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToKde.md"
nav_key = "dragonflybsd/howtos/HowToKde"
edit_path = "howtos/HowToKde.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "如何安装 MPD", path = "@/dragonflybsd/howtos/HowToInstallingMPD.md" }
next = { title = "如何挂载 Windows 共享", path = "@/dragonflybsd/howtos/HowToMountWindowsShares.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFlyBSD 上的 KDE\nDragonFlyBSD 上的 KDE { dragonflybsd 上的 kde} KDE 在 DragonFlyBSD 上以最新形态可用。你可以通过 pkgsrc 以二进制软件包安装，也可以在机器上从源码编译。 必需的 pkgsrc 软件包 { 必需的 pkgsrc 软件包} 以下是 KDE 的 pkgsrc 软件包： ——KDE 桌面翻译（把末尾的 替换为你的语言，例如 fr 表示法语等） misc/kdeaccessibility3——KDE 集成 X11 桌面的辅助功能支持 misc/kdeartwork3——KDE 集成 X11 桌面的艺术素材 x11/kdebase3——KDE 3 集成 X11 桌面的基础模块 games/kdegames3——KDE 集成 X11 桌面的游戏 graphics/kdegraphics3——KDE 集成 X11 桌面的图形程序 x11/kdelibs3——KDE 集成 X11 桌面的支持库 multimedia/kdemultimedia3——KDE 集成 X11 桌面的多媒体工具 net/kdenetwork3——KDE 集成 X11 桌面的网络模块 misc/kdepim3——KDE 桌面的个人信息管理工具 misc/kdeutils——KDE 集成 X11 桌面的实用工具 这些 KDE 软件包有一个元包可用：meta pkgs/\nDragonFlyBSD 上的 KDE {#dragonflybsd-上的-kde}\n必需的 pkgsrc 软件包 {#必需的-pkgsrc-软件包}\n安装二进制包还是从源码构建？ {#安装二进制包还是从源码构建}\n前置库 {#前置库}\n问题 {#问题}\n技巧与提示 {#技巧与提示}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFlyBSD 上的 KDE {#dragonflybsd-上的-kde}

KDE 在 DragonFlyBSD 上以最新形态可用。你可以通过 pkgsrc 以二进制软件包安装，也可以在机器上从源码编译。

## 必需的 pkgsrc 软件包 {#必需的-pkgsrc-软件包}

以下是 KDE 的 pkgsrc 软件包：

- `x11/kde-i18n-*`——KDE 桌面翻译（把末尾的 `*` 替换为你的语言，例如 fr 表示法语等）

- misc/kdeaccessibility3——KDE 集成 X11 桌面的辅助功能支持

- misc/kdeartwork3——KDE 集成 X11 桌面的艺术素材

- x11/kdebase3——KDE 3 集成 X11 桌面的基础模块

- games/kdegames3——KDE 集成 X11 桌面的游戏

- graphics/kdegraphics3——KDE 集成 X11 桌面的图形程序

- x11/kdelibs3——KDE 集成 X11 桌面的支持库

- multimedia/kdemultimedia3——KDE 集成 X11 桌面的多媒体工具

- net/kdenetwork3——KDE 集成 X11 桌面的网络模块

- misc/kdepim3——KDE 桌面的个人信息管理工具

- misc/kdeutils——KDE 集成 X11 桌面的实用工具

这些 KDE 软件包有一个元包可用：meta-pkgs/kde3

## 安装二进制包还是从源码构建？ {#安装二进制包还是从源码构建}

安装二进制软件包快得多，但二进制包中未启用 KDE 的某些功能（例如 CUPS 支持），因此如果需要这些功能，你可能想从源码编译。

### 前置库 {#前置库}

如果决定从源码编译，应先安装一些软件包：

- libogg

- libvorbis

- liba52

- faad2

- jpeg

- ffmpeg

另请查看 http://www.kde.org/info/requirements/3.5.php 了解附加软件包！

**注意：** 从源码构建需要大量时间！

还有一些 KDE 应用可用，例如 Amarok、KMplayer 与 Konversation，但目前并非全部都能构建或作为二进制包提供。

## 问题 {#问题}

以下是我发现的一些问题：

- 首次启动 kdm 时，它无法构建会话。解决方法：在主目录创建“.xinitrc”文件，内容为“startkde”。然后执行“startx”并退出 KDE。之后就可以正常使用 kdm。

- 安装 kdemultimedia 后，KDE 会失去播放 OGG 编码声音通知的能力。不安装 kdemultimedia 时则可以。WAV 编码的声音文件仍可工作。

- 我还没找到能很好放入 KDE 托盘的电池监控器。我现在使用 gkrellm。也许 KDE 主干中的 kbatterymonitor 某天会为 DragonFly 提供。

- DragonFly 没有 GUI 的桌面优先级。例如，为 pkgsrc 树执行“cvs up”会大大降低 KDE 的响应速度。

- Ksysguard 在 CURRENT（1.9）中无法编译，你需要[这个补丁](http://article.gmane.org/gmane.os.netbsd.devel.pkgsrc.user/3836)。

- Ksysguard 在任何 DragonFlyBSD 上都不能开箱即用。需要让 ksysguardd 二进制具有 sgid kmem。

```sh,label=sh
  chown root:kmem /usr/pkg/bin/ksysguardd
  chmod 2755 /usr/pkg/bin/ksysguardd
```

## 技巧与提示 {#技巧与提示}

- 如果希望从 KDE 执行带断电的关机，必须在文件 /usr/pkg/share/kde/config/kdm/kdmrc 的“Shutdown”段中添加以下行：

```ini,label=ini
  [Shutdown]
  HaltCmd=/sbin/shutdown -p now
```

- 如果希望在 KDE 中使用 CUPS 打印系统，请把以下行加入 /usr/pkg/etc/mk.conf 并从源码编译：

```ini,label=ini
  PKG_OPTIONS.kdelibs=cups
```
