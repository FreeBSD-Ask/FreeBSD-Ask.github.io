+++
title = "DragonFlyBSD 上的 Firefox 与 Flashplayer"
template = "page.html"
weight = 76
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToFirefoxandFlashplayer.md"
nav_key = "dragonflybsd/howtos/HowToFirefoxandFlashplayer"
edit_path = "howtos/HowToFirefoxandFlashplayer.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "如何同时使用 pf 处理 IPv6 与 IPv4", path = "@/dragonflybsd/howtos/HowToPF6and4.md" }
next = { title = "如何使用 fromcvs", path = "@/dragonflybsd/howtos/HowToFromcvs.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFlyBSD 上的 Firefox 与 Flashplayer\nDragonFlyBSD 上的 Firefox 与 Flashplayer { dragonflybsd 上的 firefox 与 flashplayer} 不幸的是，DragonFlyBSD 没有原生可用的 Flash 插件。如果想观看 Flash 网站，必须安装 Linux 版 Firefox 与 Flash 播放器，在模拟环境下运行。 在 DragonFlyBSD 上安装 Linux 模拟层 { 在 dragonflybsd 上安装 linux 模拟层} 首先必须安装 Linux 模拟。这在 DragonFly 手册中描述。当然，也可以安装更新版本的 Suse 软件包，例如 meta pkgs/suse100。进行后续步骤前，Linux 模拟必须已运行。以“root”执行以下步骤。 注意： 你也可以直接从 pkgsrc 安装 firefox linux 软件包与 flashplayer，这实际上是首选方式。 安装 Firefox { 安装 firefox} 应创建一个子目录，用于放置所有 Linux 应用。本 Howto 中使用 /usr/local/linuxapps。 为 Linux 应用创建目录：mkdir /usr/local/linuxapps 从 下载 Linux 版 Firefox，并把文件放到 /usr/local/linuxapps。 执行：cd /usr/\nDragonFlyBSD 上的 Firefox 与 Flashplayer {#dragonflybsd-上的-firefox-与-flashplayer}\n在 DragonFlyBSD 上安装 Linux 模拟层 {#在-dragonflybsd-上安装-linux-模拟层}\n安装 Firefox {#安装-firefox}\n安装 Flashplayer {#安装-flashplayer}\n替代方案：使用 nspluginwrapper 与原生 Flash 插件 {#替代方案-使用-nspluginwrapper-与原生-flash-插件}\n第 1 步：设置 Linux 模拟环境 {#第-1-步-设置-linux-模拟环境}\n安装 Linux 兼容软件包与 multimedia/libflashsupport {#安装-linux-兼容软件包与-multimedia-libflashsupport}\n配置 DragonFlyBSD 运行 Linux 二进制 {#配置-dragonflybsd-运行-linux-二进制}\n安装 nspluginwrapper 与 ns-flash {#安装-nspluginwrapper-与-ns-flash}\n此方法的音频/视频同步问题 {#此方法的音频-视频同步问题}\n进一步测试 nspluginwrapper、尝试其他版本等 {#进一步测试-nspluginwrapper、尝试其他版本等}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFlyBSD 上的 Firefox 与 Flashplayer {#dragonflybsd-上的-firefox-与-flashplayer}

不幸的是，DragonFlyBSD 没有原生可用的 Flash 插件。如果想观看 Flash 网站，必须安装 Linux 版 Firefox 与 Flash 播放器，在模拟环境下运行。

## 在 DragonFlyBSD 上安装 Linux 模拟层 {#在-dragonflybsd-上安装-linux-模拟层}

首先必须安装 Linux 模拟。这在 [DragonFly 手册](https://www.dragonflybsd.org/docs/howtos/HowToFirefoxandFlashplayer/linuxemu.html)中描述。当然，也可以安装更新版本的 Suse 软件包，例如 meta-pkgs/suse100。进行后续步骤前，Linux 模拟必须已运行。以“root”执行以下步骤。

> **注意：** 你也可以直接从 pkgsrc 安装 firefox-linux 软件包与 flashplayer，这实际上是首选方式。

## 安装 Firefox {#安装-firefox}

应创建一个子目录，用于放置所有 Linux 应用。本 Howto 中使用 /usr/local/linuxapps。

- 为 Linux 应用创建目录：mkdir /usr/local/linuxapps

- 从 http://www.mozilla.org 下载 Linux 版 Firefox，并把文件放到 /usr/local/linuxapps。

- 执行：cd /usr/local/linuxapps

- 解压 Firefox：tar xvfz firefox-\*gz

- 随后会创建子目录 /usr/local/linuxapps/firefox，其中包含 Firefox“安装”。

- 删除 Firefox 安装压缩包：rm firefox-\*gz

- Firefox 现在可以使用。用以下命令启动：/usr/local/linuxapps/firefox/firefox

- 你可能想创建桌面链接/快捷方式。

## 安装 Flashplayer {#安装-flashplayer}

- 从 http://www.adobe.com/shockwave/download/download.cgi?P1_Prod_Version#ShockwaveFlash&promoidBIOW 下载 Linux 版 Flash 播放器，并把文件放到 /usr/local/linuxapps。用新安装的 Firefox 访问下载站点，它会提供 Linux 版 Flashplayer。

- 在此解压 install_flash_player 文件：tar xvfz install_flash_player\*gz

- 会创建一个包含 Flash 播放器“安装”的子目录。进入该 flashplayer 目录（例如 install_flash_player_7_linux）：cd install_flash_player_7_linux

- 把 libflashplayer.so 复制到 firefox/plugins 目录：cp libflashplayer.so ../firefox/plugins

- 把 flashplayer.xpt 复制到 firefox 目录：cp flashplayer.xpt ../firefox

- 删除 Flashplayer 安装压缩包：cd .. rm install_flash_player\*gz

- 现在启动 Firefox 并访问一个 Flash 网站。如果不知道，可以试 http://autobahn.nrw.de/olsim3_1/koeln.html

- Firefox 现在会抱怨缺少插件。让 Firefox 查找插件，并完成 Flashplayer 扩展的安装。

- 现在重启 Firefox 浏览器。

## 替代方案：使用 nspluginwrapper 与原生 Flash 插件 {#替代方案-使用-nspluginwrapper-与原生-flash-插件}

这里描述的方法使用来自 ***pkgsrc*** 的 ***nspluginwrapper*** 与原生浏览器；理论上，与通用模拟浏览器相比，性能会好得多。

过程已在 DragonFlyBSD 2.6/i386、Firefox 3.6 与 pkgsrc-2010Q1 分支的 flash9 上测试。

**注意**：撰写本文时，64 位 DragonFly 上的 Linux 模拟支持尚不可用——因此目前想让此方法工作，需要运行 32 位 DragonFly。

### 第 1 步：设置 Linux 模拟环境 {#第-1-步-设置-linux-模拟环境}

Nspluginwrapper 需要 Linux 模拟基础设施到位，才能正确处理 Linux 格式的 Flash 插件。

#### 安装 Linux 兼容软件包与 multimedia/libflashsupport {#安装-linux-兼容软件包与-multimedia-libflashsupport}

这会安装 Flash 支持所需的 Linux 软件包，并安装核心 Linux 模拟环境；可以这样执行：

    # cd /usr/pkgsrc/multimedia/libflashsupport
    # bmake package clean

#### 配置 DragonFlyBSD 运行 Linux 二进制 {#配置-dragonflybsd-运行-linux-二进制}

要使用 Linux 模拟二进制，需要做一些 Linux 兼容层设置。

首先加载 Linux 模拟器内核模块：

    # kldload linux
    # kldload aac_linux # 注意 —— 不确定这里是否需要……

接下来挂载 linprocfs：

    # mount -t linprocfs none /usr/pkg/emul/linux/proc

然后运行 Linux ldconfig 设置 Linux 侧库链接路径：

    # /compat/linux/sbin/ldconfig

上述步骤应使 Linux 模拟系统工作——可以通过运行 Linux 命令测试，例如：

    # uname -sr                                   
    DragonFly 2.6-RELEASE
    # file /usr/bin/uname /compat/linux/bin/uname 
    /usr/bin/uname:          ELF 32-bit LSB executable, Intel 80386, version 1 (SYSV), dynamically linked (uses shared libs), for DragonFly 2.0.600, stripped
    /compat/linux/bin/uname: ELF 32-bit LSB executable, Intel 80386, version 1 (SYSV), dynamically linked (uses shared libs), for GNU/Linux 2.2.5, stripped
    # uname -sr                                   
    DragonFly 2.6-RELEASE
    # /compat/linux/bin/uname -sr                 
    Linux 2.6.16
    # file /bin/ls /compat/linux/bin/ls              
    /bin/ls:              ELF 32-bit LSB executable, Intel 80386, version 1 (SYSV), statically linked, for DragonFly 2.0.600, stripped
    /compat/linux/bin/ls: ELF 32-bit LSB executable, Intel 80386, version 1 (SYSV), dynamically linked (uses shared libs), for GNU/Linux 2.2.5, stripped
    # /bin/ls -l /compat/linux/bin/ls                
    -rwxr-xr-x  1 root  wheel  82640 May  6 00:38 /compat/linux/bin/ls
    # /compat/linux/bin/ls -l /bin/ls                
    -rwxr-xr-x  1 root wheel 82640 May  6 00:38 /bin/ls

该示例展示了不同的二进制格式，以及模拟层提供的 uname 与路径覆盖，还有两个系统之间一些微妙的 ls 格式差异。

要在启动时启用 Linux 模拟，请在 rc.conf 中设置 `linux_enable="YES"`，并为 proc 文件系统创建 fstab 条目。

#### 安装 nspluginwrapper 与 ns-flash {#安装-nspluginwrapper-与-ns-flash}

Linux 模拟系统已配置并测试，现在该设置实际的 Flash 部分：

    # cd /usr/pkgsrc/www/ns-pluginwrapper
    # bmake package clean

这应该就是所需的全部——不过在我的测试中，确实遇到了一些与未正确设置模拟层有关的错误——这些错误包含类似 `Elf type '0' binary unknown` 的内容，表示 nspluginwrapper 在与 Linux 模拟子系统对接时遇到问题。

可以用以下命令检查安装：

    # nspluginwrapper --list
    /usr/pkg/lib/netscape/plugins/npwrapper.libflashplayer.so
      Original plugin: /usr/pkg/lib/netscape/plugins/libflashplayer.so
      Wrapper version string: 1.2.2
    /usr/pkg/lib/netscape/plugins/npwrapper.libflashplayer.so
      Original plugin: /usr/pkg/lib/netscape/plugins/libflashplayer.so
      Wrapper version string: 1.2.2  

不知道为什么它把插件列出两次。接下来——使用它！

- 在 FireFox 地址栏检查 about:plugins——应看到：

  File: npwrapper.libflashplayer.so Version: Shockwave Flash 9.0 r283

- 试一试！

即使工作，启动 Firefox 时仍可能收到以下消息：

    LoadPlugin: failed to initialize shared library /usr/pkg/lib/netscape/plugin
    s/libflashplayer.so [Shared object "libdl.so.2" not found, required by "libflash player.so"]

显然可以忽略——因为它仍然工作。

### 此方法的音频/视频同步问题 {#此方法的音频-视频同步问题}

未测试——以下内容由 ahornung@ 在 2010 年 9 月 30 日于 docs@ 列表提到：

    关于这一点：使用 pkgsrc 中的 libflashsupport 会有
    音频<->视频同步问题。Johannes Hofmann（jh33）发现并修复了
    该问题，但由于 libflashsupport 以二进制形式分发，
    它没有进入 pkgsrc，可能永远不会。
    
    他在以下位置提供了修复版本（是的，这是可信来源）：
    
    http://flpsed.org/libflashsupport.so.gz
    以及这里，我认为：
    http://leaf.dragonflybsd.org/~hofmann/libflashsupport.so

### 进一步测试 nspluginwrapper、尝试其他版本等 {#进一步测试-nspluginwrapper、尝试其他版本等}

如果想尝试其他 Flash 版本等——或可能用于其他仅限 Linux 的插件——以下步骤适用，之前曾用 flash7 与 seamonkey 浏览器测试。

- 从以下地址下载 Flash 7 插件：http://fpdownload.macromedia.com/get/flashplayer/installers/archive/fp7_archive.zip 并解压。据报告 r73/install_flash_player_7_linux_r73.tar.gz 可用。

- 解压到你选择的位置，并**以普通用户**运行：

  nspluginwrapper -i /path/to/your/flash7/libflashplayer.so seamonkey

记住需要先创建 ~/.mozilla/plugins，因为 nspluginwrapper 不会为你创建。它只会静默失败。

现在享受吧！![:)](../../assets/smileys/smile.png)
