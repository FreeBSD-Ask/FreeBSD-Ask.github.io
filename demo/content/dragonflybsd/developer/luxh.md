+++
title = "luxh"
template = "page.html"
weight = 55
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/luxh.md"
nav_key = "dragonflybsd/developer/luxh"
edit_path = "developer/luxh.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "josepht", path = "@/dragonflybsd/developer/josepht.md" }
next = { title = "Simon Schubert 待办", path = "@/dragonflybsd/developer/SimonsTODOs.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "luxh\nluxh { luxh} 一些我总也记不住的东西。 { 一些我总也记不住的东西。} 串行控制台 { 串行控制台} panic { panic} 在配置中设置 ，或放入 ，使其 panic 而不是进入调试器。更换磁盘时记得更新 中的 。 X { x} 使用 devd 时的新方法。se sv dvorak 位于 /usr/local/share/X11/xkb/symbols/se sv dvorak。把以下内容加入 /usr/local/etc/X11/xorg.conf.d/input.conf： Section \"InputClass\" Identifier \"Keyboard Defaults\" Driver \"keyboard\" MatchIsKeyboard \"on\" Option \"Protocol\" \"standard\" Option \"XkbRules\" \"base\" Option \"XkbModel\" \"pc105\" Option \"XkbLayout\" \"se sv dvorak\" EndSection Section \"InputClass\" Identifier \"Mouse Defaults\" Driver \"mouse\" MatchIsPointer \"on\" EndSection 旧方法：在 /etc/X11/xorg.conf 中设置键盘布局。 Sec\nluxh {#luxh}\n一些我总也记不住的东西。 {#一些我总也记不住的东西。}\n串行控制台 {#串行控制台}\npanic {#panic}\nX {#x}\nhammer {#hammer}\npkgsrc {#pkgsrc}\nTime Machine {#time-machine}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# luxh {#luxh}

### 一些我总也记不住的东西。 {#一些我总也记不住的东西。}

#### 串行控制台 {#串行控制台}

```sh,label=sh
echo console=comconsole >> /boot/loader.conf
ttyd0 "/usr/libexec/getty std.9600" dialup on secure
```

#### panic {#panic}

在配置中设置 `debug.debugger_on_panic=0`，或放入 `DDB_UNATTENDED`，使其 panic 而不是进入调试器。更换磁盘时记得更新 `rc.conf` 中的 `dumpdev`。

#### X {#x}

使用 devd 时的新方法。se_sv_dvorak 位于 /usr/local/share/X11/xkb/symbols/se_sv_dvorak。把以下内容加入 /usr/local/etc/X11/xorg.conf.d/input.conf：

    Section "InputClass"
        Identifier "Keyboard Defaults"
        Driver "keyboard"
        MatchIsKeyboard  "on"
        Option "Protocol" "standard"
        Option "XkbRules" "base"
        Option "XkbModel" "pc105"
        Option "XkbLayout" "se_sv_dvorak"
    EndSection

    Section "InputClass"
        Identifier "Mouse Defaults"
        Driver "mouse"
        MatchIsPointer "on"
    EndSection

旧方法：在 /etc/X11/xorg.conf 中设置键盘布局。

    Section "InputDevice"
            Identifier  "Keyboard0"
            Driver      "kbd"
            Option "XkbLayout" "se_sv_dvorak"
    EndSection

在 /etc/ttys 中把 `off` 改为 `on` 以启用 xdm。执行 `kill -HUP 1` 使其生效。

    ttyv8   "/usr/local/bin/xdm -nodaemon"  xterm   on secure

在 /usr/local/etc/X11/xdm/Xsetup_0 中注释掉 xconsole 以禁用它。xdm 读取 ~/.xsession。在此设置 LC_CTYPE 并 exec 你的窗口管理器。

#### hammer {#hammer}

根 PFS 不能作为镜像目标。如果文件系统被完全填满，请执行 hammer viconfig 缩短快照保留时间，然后运行 hammer prune，也许还要 hammer reblock。把 /pfs/ 中的 PFS 符号链接保持在同一个文件系统上。

#### pkgsrc {#pkgsrc}

    cd /usr/pkgsrc/bootstrap
    mkdir /tmp/moh && ./bootstrap --prefix /tmp/moh/pkg --varbase /tmp/moh/pkgvar --workdir /tmp/moh/work --unprivileged

mk.conf：

    DISTDIR=                /distfiles
    WORKOBJDIR=             /usr/pkgobj
    PACKAGES=               /packages
    UPDATE_TARGET=          package # 现在 USE_DESTDIR 默认是 yes，我认为不需要了。
    CFLAGS+=                -g # 不要 bmake clean，它会移除源代码。
    INSTALL_UNSTRIPPED=     yes

#### Time Machine {#time-machine}

我放弃了这一切。用 Time Machine 备份通常能工作一段时间（半途备份），然后 cnid_metad 会抽风，认为把导出卷强制设为只读是个好主意。备份失败，你必须重新开始。我听说 Lion 之后更糟。我打算用 rsync 与 NFS 备份重要内容。

- `net/netatalk`
- `net/avahi`

rc.conf：

    dbus=yes
    avahidaemon=yes
    cnid_metad=yes
    afpd=yes

netatalk/afpd.conf：

    - -tcp -noddp -uamlist uams_dhx.so,uams_dhx2.so -ipaddr 192.168.2.2

netatalk/AppleVolumes.default：

    /time_machine/ "Time Machine Volume" options:tm allow:time_machine

其中 /time_machine 是要共享的目录，time_machine 是你的用户。

avahi/services/afpd.service：

    <?xml version="1.0" standalone='no'?><!--*-nxml-*-->
    <!DOCTYPE service-group SYSTEM "avahi-service.dtd">
    <service-group>
    <name replace-wildcards="yes">%h</name>
    <service>
    <type>_afpovertcp._tcp</type>
    <port>548</port>
    </service>
    <service>
    <type>_device-info._tcp</type>
    <port>0</port>
    <txt-record>model=Xserve</txt-record>
    </service>
    </service-group>

然后在 Finder 中点击服务器，输入用户名与密码，再双击卷使其挂载。进入 Time Machine 并选择它。系统会要求输入密码。现在可以卸载该卷。Time Machine 会跟踪它，并在需要时挂载。记住，在 Finder 中，同一时间每个服务器只能用一个用户名登录。不过 Time Machine 可以有自己单独的用户，你只需在首次挂载卷时使用一次即可。

目前 Time Machine 有时会抱怨卷上的 CNID 数据库混乱，并拒绝备份。不知怎么它会自我修复，之后又能工作。
