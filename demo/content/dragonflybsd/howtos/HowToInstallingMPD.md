+++
title = "如何安装 MPD"
template = "page.html"
weight = 78
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToInstallingMPD.md"
nav_key = "dragonflybsd/howtos/HowToInstallingMPD"
edit_path = "howtos/HowToInstallingMPD.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "如何使用 fromcvs", path = "@/dragonflybsd/howtos/HowToFromcvs.md" }
next = { title = "DragonFlyBSD 上的 KDE", path = "@/dragonflybsd/howtos/HowToKde.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何安装 MPD\n如何安装 MPD { 如何安装 mpd} 我们有了很酷的新声音系统，为什么不充分利用它的潜力？MPD 是一个强大的音频播放器，甚至可以从另一个工作站控制；它有 GNOME、KDE、控制台与 Web 客户端可用。该程序支持多种格式，还支持 ReplayGain。 我已在 DragonFlyBSD 1.8 上成功构建 mpd。 cd /usr/pkgsrc/audio/musicpd 如果你没有 X 且不想要 X，必须在不支持 AAC 的情况下构建它，否则会把 X11 与 Qt 作为依赖安装： env PKG OPTIONS.musicpd= aac bmake install clean clean depends 如果你可以接受 X 相关组件，那么惯用的 bmake install clean clean depends 就能完成。把 /usr/pkg/share/examples/mpd/mpd.conf 复制到 /usr/pkg/etc/，并用你喜欢的编辑器编辑。现在必须按你的喜好更改 host/port 与目录，还要更改 ao driver options： ao driver options \"dsp=/dev/dsp\" 然后把以下行加入 /etc/rc.conf： mpd=\"YES\" 启动 mpd： rcenable mpd 就这样，现在获取你喜欢的客户端（phpmpc \n如何安装 MPD {#如何安装-mpd}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何安装 MPD {#如何安装-mpd}

我们有了很酷的新声音系统，为什么不充分利用它的潜力？MPD 是一个强大的音频播放器，甚至可以从另一个工作站控制；它有 GNOME、KDE、控制台与 Web 客户端可用。该程序支持多种格式，还支持 ReplayGain。

我已在 DragonFlyBSD 1.8 上成功构建 mpd。

    cd /usr/pkgsrc/audio/musicpd

如果你没有 X 且不想要 X，必须在不支持 AAC 的情况下构建它，否则会把 X11 与 Qt 作为依赖安装：

    # env PKG_OPTIONS.musicpd=-aac bmake install clean clean-depends

如果你可以接受 X 相关组件，那么惯用的 bmake install clean clean-depends 就能完成。把 /usr/pkg/share/examples/mpd/mpd.conf 复制到 /usr/pkg/etc/，并用你喜欢的编辑器编辑。现在必须按你的喜好更改 host/port 与目录，还要更改 ao_driver_options：

    ao_driver_options       "dsp=/dev/dsp"

然后把以下行加入 /etc/rc.conf：

    mpd="YES"

启动 mpd：

    # rcenable mpd

就这样，现在获取你喜欢的客户端（phpmpc 与 ncmpc 对我有效，我最终使用后者）。
