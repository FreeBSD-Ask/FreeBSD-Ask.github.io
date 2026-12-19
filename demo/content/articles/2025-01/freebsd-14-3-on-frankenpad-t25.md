+++
title = "FrankenPad T25 上的 FreeBSD 14.3"
template = "page.html"
weight = 8
date = 2026-12-18T03:28:10+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/freebsd-14-3-on-frankenpad-t25.md"
nav_key = "articles/2025-01/freebsd-14-3-on-frankenpad-t25"
edit_path = "2025-01/freebsd-14-3-on-frankenpad-t25.md"
updated = "2026-12-18T03:28:10+08:00"
prev = { title = "FreeBSD Jail 是容器吗？", path = "@/articles/2025-01/are-freebsd-jails-containers.md" }
next = { title = "FreeBSD Jail 容器中的 Minecraft 服务器", path = "@/articles/2025-01/minecraft-server-freebsd-jails-container.md" }
font_preload = [5, 6, 7, 8, 9, 13, 14, 27, 28, 29, 30, 31, 32, 166, 257]
critical_text = "FrankenPad T25 上的 FreeBSD 14.3\nFrankenPad T25 上的 FreeBSD 14.3 { frankenpad t25 上的 freebsd 14 3} FreeBSD 14.3 on FrankenPad T25 发布时间：2025/06/26 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 我看过许多电影，其中也很喜欢 No Country for Old Men（老无所依） （2007）——它与我选电脑、选笔记本的口味很契合，无论当时市面上的设备，还是如今能买到的设备，都是如此。我甚至写过一篇颇为消极的 笔记本悼文 。不久前，我还在用 2011 年的 ThinkPad W520 ——一台 14 年机龄的老笔记本——运行 FreeBSD 却毫无问题……不过，当我因工作离家时，新的机会出现了。 联想当时只生产了约 5000 台 ThinkPad (T25) 25 周年纪念版 ，配置全都一样，CPU 是一颗“性能偏弱”的 Intel 双核。当时我所在的城市（波兰中部）本地商店里就有一台全新的，售价约 $1100 ，我至今仍后悔没买，但过去无法改变。 总体而言， ThinkPad T25 本质上就是 ThinkPad T470 ，只是换了若干零件，比如掌托和键盘。 我随手在 EBAY 上查看 ThinkPad T25 的购买选项时，发现了 FrankenPad T25 ——价格约 $1200 ，另加税费和寄往波兰的\nFrankenPad T25 上的 FreeBSD 14.3 {#frankenpad-t25-上的-freebsd-14-3}\n独一无二 {#独一无二}\nThinkPad W520 的遗产 {#thinkpad-w520-的遗产}\n硬件 {#硬件}\nWiFi {#wifi}\n指点杆 {#指点杆}\nFreeBSD 系统配置 {#freebsd-系统配置}\n静默 # ------------------------------------------------------------------\n网络 # ------------------------------------------------------------------\nifconfig_wlan0=\"WPA SYNCDHCP powersave\"       # // network.sh\n模块/通用/基本 # ------------------------------------------------------\n模块/BHYVE/VIRTUALBOX # -------------------------------------------------\n电源 # --------------------------------------------------------------------\n守护进程 | yes # ------------------------------------------------------------\n守护进程/temp | yes # -------------------------------------------------------\n守护进程 | no # -------------------------------------------------------------\n文件系统 # -----------------------------------------------------------------------\n其他 # --------------------------------------------------------------------\nNFSD # ---------------------------------------------------------------------\nJAIL # ---------------------------------------------------------------------\nHARVEST MASK FOR random(4)\n安全\n安全性/禁用 Intel CPU MDS 缓解措施\n安全/随机 PID\n令人烦恼的事项\nZFS 磁盘块大小对齐为 4k\nZFS 删除错误导致的 TRIM 问题 (def:64)\nZFS ARC 调优\n禁用 ZFS 严格的 ZVOL 配额执行 (def:1)\nJail/允许在 Jail 中升级\nJAILS/允许 RAW SOCKETS\nJAILS/允许 fdescfs(5)\n桌面/交互性\n桌面量子用于时间共享线程，以 stathz 时钟滴答为单位 (def:12) NomadBSD\n桌面/Iridium/Chromium\n采样率转换器质量 (0=low .. 4=high) (def:1) NomadBSD\n性能/所有共享内存段将映射到不可分页内存\nVIRTUALBOX aio(4) 设置\n允许普通用户使用 idprio(8)\n网络/不向已关闭端口的报文发送 RST\n网络/对拒绝的连接不发送“端口不可达”响应\n网络/限制 SYN/ACK 重传次数（默认:3）\n网络/如果 syncache 溢出则使用 TCP SYN Cookies（默认:1）\n网络/分配随机的 ip_id 值（默认:0）\n网络/启用发送 IP 重定向（默认:1）\n网络/忽略 ICMP 重定向（默认:0）\n网络/丢弃 SYN+FIN 设置的 TCP 数据包（默认:0）\n网络/更快回收 FIN_WAIT_2 状态的关闭连接（默认:0）\n网络/某些 ICMP 不可达消息可能会在 SYN_SENT 状态中中断连接（默认:1）\n网络/初始发送/接收套接字缓冲区大小\nBHYVE\n参考: [https://lists.freebsd.org/archives/freebsd-stable/2023-November/001726.html](https://lists.freebsd.org/archives/freebsd-stable/2023-November/001726.html)\n声卡音量\n默认音频输出设备\n提高软件时钟精度（默认:5） 2025/02/05\n禁用 ZFS Deadman —— 有助于 ZFS 在会进入睡眠的 USB 驱动器上运行\n最大监听套接字待处理连接队列大小（默认: 128）\n最大监听套接字待处理连接队列大小（兼容模式）（默认: 128）\n在慢启动期间 TCP 最大 CWND 增量限制为该段数（默认: 2）\n启用 TCP Fast Open 服务器功能（默认: 0）\nFIN-WAIT2 超时（默认: 60000）\n防止共享内存被换出到磁盘\n在挂起时不切换虚拟控制台\n有时切换到不同 VT 会破坏硬件加速\n参考: [https://github.com/freebsd/drm-kmod/issues/175](https://github.com/freebsd/drm-kmod/issues/175)\nCONSOLE 通用\nCONSOLE 分辨率\nWINE 修复\n启动模块\n启用帧缓冲压缩以节能\n启动时跳过不必要的模式设置\n启用节能显示 C 状态\n尽可能禁用显示电源井\ncompat.linuxkpi.i915_disable_power_well=1\n启用 Synaptics 支持\n禁用 /dev/diskid/* 和 /dev/gptid/* 磁盘条目\n增加 ZFS 事务超时时间以节省电池\nRACCT/RCTL 资源限制\nZFS 调优\n电源管理：关闭没有驱动程序的设备\n电源管理 / 为每个核心单独优化 ISS 时钟\nmachdep.hwpstate_pkg_ctrl=0\n电源管理：每个使用的 AHCI 通道（ahcich 0-7）\nGELI 线程数\n最大发送队列大小\n禁用 USB 数据包过滤\n启动和关闭时不等待 USB 设备枚举\n禁用 hwpstate_intel(4) 驱动\nSWAP\n/tmp @ RAM\nFreeBSD PSEUDO\nUbuntu Linux PSEUDO\n通用\n开放网络\n隐藏 SSID 的 WIFI\n命名开放网络\n普通 WPA/WPA2 加密网络\n核心\nnetwork.sh 脚本\n性能差异 {#性能差异}\n电池续航 {#电池续航}\n桌面环境 {#桌面环境}\nOpenbox {#openbox}\nXFCE {#xfce}\n配件 {#配件}\n更小的电源适配器 {#更小的电源适配器}\n鼠标搭档 {#鼠标搭档}\n总结 {#总结}\n更新 1 – 稳如磐石 {#更新-1-–-稳如磐石}\n更新 2 – 禁用 NopeVidia（nVidia）显卡，延长电池续航 {#更新-2-–-禁用-nopevidia-nvidia-显卡-延长电池续航}\nDISABLE NopeVidia CARD\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FrankenPad T25 上的 FreeBSD 14.3 {#frankenpad-t25-上的-freebsd-14-3}

- [FreeBSD 14.3 on FrankenPad T25](https://vermaden.wordpress.com/2025/06/26/freebsd-14-3-on-frankenpad-t25/)
- 发布时间：2025/06/26
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗

我看过许多电影，其中也很喜欢 *No Country for Old Men（老无所依）*（2007）——它与我选电脑、选笔记本的口味很契合，无论当时市面上的设备，还是如今能买到的设备，都是如此。我甚至写过一篇颇为消极的 [**笔记本悼文**](https://vermaden.wordpress.com/2022/02/07/epitaph-to-laptops/)。不久前，我还在用 2011 年的 [**ThinkPad W520**](https://vermaden.wordpress.com/2022/04/14/freebsd-13-1-on-thinkpad-w520/)——一台 14 年机龄的老笔记本——运行 FreeBSD 却毫无问题……不过，当我因工作离家时，新的机会出现了。

联想当时只生产了约 5000 台 [**ThinkPad (T25) 25 周年纪念版**](https://news.lenovo.com/pressroom/press-releases/happy-25th-birthday-thinkpad/)，配置全都一样，CPU 是一颗“性能偏弱”的 Intel 双核。当时我所在的城市（波兰中部）本地商店里就有一台全新的，售价约 **$1100**，我至今仍后悔没买，但过去无法改变。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/thinkpad-t25-ansi-keyboard.jpg)

总体而言，**ThinkPad T25** 本质上就是 **ThinkPad T470**，只是换了若干零件，比如掌托和键盘。

我随手在 EBAY 上查看 **ThinkPad T25** 的购买选项时，发现了 **FrankenPad T25**——价格约 **$1200**，另加税费和寄往波兰的运费。我买了下来，顺利收货，没有任何意外。测试一番后它运行良好，一切正常，只是我花了大约半年才真正离开 **ThinkPad W520**、迁移到它上面。

不了解 **FrankenPad** 的人，我来解释一下：它由各种 ThinkPad 型号的零件混搭而成，有时要用 3D 打印件，有时要改 BIOS，有时还得焊接，等等。当年你可以自己做，也可以订购，例如这里：[https://xyte.ch/mods/t25-frankenpad/](https://xyte.ch/mods/t25-frankenpad/)。

**FrankenPad** 最重要的部分当然是经典的 7 排键盘，其余的都不过是附加件。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/thinkpad-25-keyboard-comparison-flat.jpg)

白色虚线显示了尺寸差异。

## 独一无二 {#独一无二}

每次听到或看到 *The One and Only（唯一）* 这个词，我脑海里都会浮现 **反恐精英** 1.x 的 [**HeatoN**](https://youtube.com/watch?v=KwAGylrHbyE) 玩家——看来 **HeatoN**（本名 Emil Christensen）最近入选了 **反恐精英** 的 [*Hall of Fame*](https://youtube.com/watch?v=AUztvlHCJAQ)，值得祝贺！……我真的很怀念二十年前我们一起打的 **反恐精英** 1.x 局域网派对……可惜那一切已经结束，大家都太忙，再也无法那样聚会……后来一个朋友建了个叫 *CS:GO* 的 WhatsApp 群，约大家在线聚会、一起打游戏，多少让我恢复了一点信心……我们只聚过一次，半年就过去了。

回到 FrankenPad：世界上这样的机器可能至少有好几台，我手上这台有以下特点：

– 它本质上是一台 **ThinkPad T480**，搭载四核 Intel CPU 和 32 GB 内存。
– 掌托/触控板和经典键盘来自 **ThinkPad (T25) 25 周年纪念版**。
– 屏幕是来自 **ThinkPad T490** 的低功耗 FullHD（1920×1080）面板。

因此可以说，我的 **FrankenPad T25** 是 **ThinkPad T480/T25/T490** 的混合体。

缺点方面：它仍带有 **Nvidia MX150**，不过我在 BIOS 里把它关掉了。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-freebsd-small.jpg)

可以看到，屏幕边框上仍是 **T480** 的标识，掌托和键盘则来自 **T25**。

……再说点最无关紧要的：上面的截图展示了我写大部分文章的方式 🙂。

我很喜欢 *Epiphany* 浏览器的一点：每次保存文件它都会刷新页面，这样我就相当于有了“实时”预览。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-top-cover-palm-rest.jpg)

另外，上盖仍来自 **ThinkPad T480**（黑白色），掌托则来自 **ThinkPad T25**（彩色）。

## ThinkPad W520 的遗产 {#thinkpad-w520-的遗产}

迁移之后会想念它吗？有些地方确实会。比如 **ThinkPad W520** 左侧有三个 USB-A 接口，而 **FrankenPad T25** 只有右侧的两个 USB-A（我得用 90 度 USB 转接头和延长线，免得妨碍鼠标垫）。

**FrankenPad T25** 左侧还有两个 USB-C 接口……但一个被电源适配器占着，另一个在 FreeBSD 下没法直接用，除非接上一个便宜的 USB 集线器 🙂。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/usb-c-hub.jpg)

小型 USB 集线器我是在 *AliExpress* 上买的：[https://aliexpress.com/item/1005007244139650.html](https://aliexpress.com/item/1005007244139650.html)。

键盘方面，**ThinkPad T25** 的键盘更软、更细腻一些，打字手感更柔和，很舒服。倒不是我不喜欢 **ThinkPad W520** 的键盘，只是我更偏爱 **ThinkPad T25**。

另一个好处是：终于可以用任意 65W Type-C 线给它充电，包括我的 **ZMI QB826G 210W 25000mAh** 移动电源，相关介绍见 [Tiny UPS for Tiny NAS Reloaded](https://vermaden.wordpress.com/2024/02/11/tiny-ups-for-tiny-nas-reloaded/)。

![](https://vermaden.wordpress.com/wp-content/uploads/2024/02/zmi-top.jpg)

## 硬件 {#硬件}

拿到机器后，我最早做的事之一就是拆开看看里面的硬件。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-inside-bottom.jpg)

内部大致就是普通 **ThinkPad T480** 的结构。

……但拆底盖时，我把背部的一些塑料件弄坏了。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-inside-broken.jpg)

这是拆剩的零件。我以前拆装 **ThinkPad W520** / **X220** / **T520** / **T420s** 时，从未出过这种事。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-inside-broken-parts.jpg)

我还订了一条 SATA 数据线，大约 **$3**，好接上我的 **Samsung 870 QVO 8TB SATA 2.5 SSD**……

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/thinkpad-t480-sata-cable.jpg)

但后来我低价买到了 **Corsair MP600 PRO LPX 8TB M.2 NVMe SSD**，于是改用 NVMe 固态硬盘。

## WiFi {#wifi}

我最初在 **FrankenPad T25** 上装的是 **FreeBSD 14.2-RELEASE**，但 WiFi 完全不能用。

它原装的是 **Intel AX210** 网卡。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-inside-wifi-card.jpg)

多亏 **Michal Sapka** 的文章 [FreeBSD: Fixing ThinkPad X1 WiFi](https://michal.sapka.pl/2023/fixing-thinkpad-x1-wifi-on-freebsd/) 给出的方案，我买了 **Intel AC 9260** 网卡，装进了我的 **FrankenPad**。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-inside-wifi-install.jpg)

上图是装好的 **Intel AC 9260** WiFi 网卡。

现在，**FreeBSD 14.2-RELEASE** 和 **FreeBSD 14.3-RELEASE** 都能顺利连接 WiFi 网络。

## 指点杆 {#指点杆}

有些人喜欢 **ThinkPad** 笔记本，就是因为有 **指点杆**，但我不是其中之一——至少可以说，它很慢，也不够精准。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/thinkpad-nub.png)

不过我倒不反对它：它对我不好用，但我相信很多人离不开它，那就留给他们用吧。

## FreeBSD 系统配置 {#freebsd-系统配置}

我很喜欢 FreeBSD UNIX 的一点是（更多见 [Quare FreeBSD?](https://vermaden.wordpress.com/2020/09/07/quare-freebsd/)）：整个系统只用三个文件就能配置完整。这套配置已经包含我在 [The Power to Serve – FreeBSD Power Management](https://vermaden.wordpress.com/2018/11/28/the-power-to-serve-freebsd-power-management/) 一文里描述的全部电源管理设置。

和往常一样，我按比较标准的方式安装 FreeBSD，启用了 GELI 加密，文件系统用 ZFS。如有疑问，安装过程可参考 [FreeBSD Desktop – Part 2.1 – Install FreeBSD 12](https://vermaden.wordpress.com/2018/11/20/freebsd-desktop-part-2-1-install-freebsd-12/)。

主要的 FreeBSD 配置文件如下：

- **/etc/rc.conf** – 系统服务配置
- **/etc/sysctl.conf** – 运行时参数
- **/boot/loader.conf** – 启动可配置参数

另外，以下文件对配置同样关键，我也一并列出：

- **/etc/devfs.rules** – 设备配置
- **/etc/fstab** – 文件系统配置
- **/etc/ttys** – 终端初始化配置
- **/etc/wpa_supplicant.conf** – WiFi 配置
- **/usr/local/etc/automount.conf** – **automount(8)** 配置
- **/usr/local/etc/doas.conf** – **doas(1)** 配置
- 所属用户组。

首先是主要的配置文件 **/etc/rc.conf**。

```ini,label=ini
F25 % cat /etc/rc.conf
# 静默 # ------------------------------------------------------------------
  rc_startmsgs=NO
  rc_info=NO

# 网络 # ------------------------------------------------------------------
  hostname=f25.local
  background_dhclient=YES
  extra_netfs_types=NFS
  defaultroute_delay=3
  defaultroute_carrier_delay=3
  wlans_iwm0=wlan0                              # // network.sh
  create_args_wlan0="country PL regdomain FCC4" # // network.sh
# ifconfig_wlan0="WPA SYNCDHCP powersave"       # // network.sh
  gateway_enable="YES"
  harvest_mask=351
  rtsol_flags="-i"
  rtsold_flags="-a -i"

# 模块/通用/基本 # ------------------------------------------------------
  kld_list="${kld_list} /boot/modules/i915kms.ko"
  kld_list="${kld_list} fusefs coretemp sem cpuctl ichsmb cuse linux linux64"
  kld_list="${kld_list} urndis"

# 模块/BHYVE/VIRTUALBOX # -------------------------------------------------
  vboxnet_enable=NO
  vm_enable=YES
  vm_dir="zfs:zroot/vm"
  vm_list="poudriere"
  vm_delay="3"
  pf_enable=YES
  dnsmasq_enable=NO

# 电源 # --------------------------------------------------------------------
  performance_cx_lowest=C1
  economy_cx_lowest=Cmax
  powerd_enable=YES
  powerd_flags="-n adaptive -a hiadaptive -b adaptive -m 800 -M 1400"
  powerdxx_enable=NO
  powerdxx_flags="-n adaptive -a hiadaptive -b adaptive -m 800 -M 1400"

# 守护进程 | yes # ------------------------------------------------------------
  zfs_enable=YES
  xdm_enable=YES
  xdm_tty=ttyv4
  nfs_client_enable=YES
  devd_flags="-n"
  moused_enable=YES
  syslogd_flags='-s -s'
  sshd_enable=YES
  local_unbound_enable=NO
  webcamd_DEV=$( usbconfig | grep -i camera | awk -F ':' '{print $1}' )
  webcamd_enable=YES
  webcamd_0_flags="-d ${webcamd_DEV}"
  ubuntu_enable=YES
  rctl_enable=YES
  dbus_enable=YES
  cupsd_enable=YES

# 守护进程/temp | yes # -------------------------------------------------------
  samba_server_enable=NO
  nmbd_enable=NO
  smbd_enable=NO

# 守护进程 | no # -------------------------------------------------------------
  linux_enable=NO
  openssh_enable=NO
  openssh_flags='-4 -p 23'
  sendmail_enable=NO
  sendmail_submit_enable=YES
  sendmail_outbound_enable=NO
  sendmail_msp_queue_enable=NO

# 文件系统 # -----------------------------------------------------------------------
  fsck_y_enable=YES
  clear_tmp_enable=NO
  clear_tmp_X=YES
  growfs_enable=YES

# 其他 # --------------------------------------------------------------------
  keyrate=fast
  keymap=pl.kbd
  virecover_enable=NO
  update_motd=NO
  devfs_system_ruleset=desktop
  hostid_enable=YES
  entropy_file=NO
  savecore_enable=NO
  dumpdev=AUTO

# NFSD # ---------------------------------------------------------------------
  sshd_enable=YES
  nfs_server_enable=YES
  nfsv4_server_only=YES
  nfs_server_flags="-t"

# JAIL # ---------------------------------------------------------------------
  jail_enable=YES
  jail_devfs_enable=YES
  jail_list="minecraft"
```

接下来是运行时参数文件 **/etc/sysctl.conf** 。

```ini,label=ini
F25 % cat /etc/sysctl.conf
# HARVEST MASK FOR random(4)
kern.random.harvest.mask=33119

# 安全
security.bsd.see_jail_proc=0
security.bsd.unprivileged_proc_debug=0

# 安全性/禁用 Intel CPU MDS 缓解措施
hw.mds_disable=0
machdep.mitigations.mds.disable=0

# 安全/随机 PID
kern.randompid=1

# 令人烦恼的事项
vfs.usermount=1
kern.coredump=0
hw.syscons.bell=0
kern.vt.enable_bell=0

# ZFS 磁盘块大小对齐为 4k
vfs.zfs.min_auto_ashift=12

# ZFS 删除错误导致的 TRIM 问题 (def:64)
vfs.zfs.vdev.trim_max_active=1

# ZFS ARC 调优
vfs.zfs.arc.min=134217728
vfs.zfs.arc.max=536870912

# 禁用 ZFS 严格的 ZVOL 配额执行 (def:1)
vfs.zfs.zvol_enforce_quotas=0

# Jail/允许在 Jail 中升级
security.jail.chflags_allowed=1

# JAILS/允许 RAW SOCKETS
security.jail.allow_raw_sockets=1

# JAILS/允许 fdescfs(5)
security.jail.mount_fdescfs_allowed=1
security.jail.param.allow.mount.fdescfs=1

# 桌面/交互性
kern.sched.preempt_thresh=224

# 桌面量子用于时间共享线程，以 stathz 时钟滴答为单位 (def:12) NomadBSD
kern.sched.slice=3

# 桌面/Iridium/Chromium
kern.ipc.shm_allow_removed=1

# 采样率转换器质量 (0=low .. 4=high) (def:1) NomadBSD
hw.snd.feeder_rate_quality=3

# 性能/所有共享内存段将映射到不可分页内存
kern.ipc.shm_use_phys=1

# VIRTUALBOX aio(4) 设置
vfs.aio.max_buf_aio=8192
vfs.aio.max_aio_queue_per_proc=65536
vfs.aio.max_aio_per_proc=8192
vfs.aio.max_aio_queue=65536

# 允许普通用户使用 idprio(8)
security.bsd.unprivileged_idprio=1

# 网络/不向已关闭端口的报文发送 RST
net.inet.tcp.blackhole=2

# 网络/对拒绝的连接不发送“端口不可达”响应
net.inet.udp.blackhole=1

# 网络/限制 SYN/ACK 重传次数（默认:3）

net.inet.tcp.syncache.rexmtlimit=0

# 网络/如果 syncache 溢出则使用 TCP SYN Cookies（默认:1）

net.inet.tcp.syncookies=0

# 网络/分配随机的 ip_id 值（默认:0）

net.inet.ip.random_id=1

# 网络/启用发送 IP 重定向（默认:1）

net.inet.ip.redirect=0

# 网络/忽略 ICMP 重定向（默认:0）

net.inet.icmp.drop_redirect=1

# 网络/丢弃 SYN+FIN 设置的 TCP 数据包（默认:0）

net.inet.tcp.drop_synfin=1

# 网络/更快回收 FIN_WAIT_2 状态的关闭连接（默认:0）

net.inet.tcp.fast_finwait2_recycle=1

# 网络/某些 ICMP 不可达消息可能会在 SYN_SENT 状态中中断连接（默认:1）

net.inet.tcp.icmp_may_rst=0

# 网络/初始发送/接收套接字缓冲区大小

net.inet.tcp.sendspace=65536
net.inet.tcp.recvspace=65536

# BHYVE

net.link.tap.up_on_open=1
net.link.tap.user_open=1

# 参考: [https://lists.freebsd.org/archives/freebsd-stable/2023-November/001726.html](https://lists.freebsd.org/archives/freebsd-stable/2023-November/001726.html)

vfs.zfs.dmu_offset_next_sync=0

# 声卡音量

hw.snd.vpc_0db=35

# 默认音频输出设备

hw.snd.default_unit=0

# 提高软件时钟精度（默认:5） 2025/02/05

kern.timecounter.alloweddeviation=0

# 禁用 ZFS Deadman —— 有助于 ZFS 在会进入睡眠的 USB 驱动器上运行

vfs.zfs.deadman.enabled=0


# 最大监听套接字待处理连接队列大小（默认: 128）

kern.ipc.soacceptqueue=1024

# 最大监听套接字待处理连接队列大小（兼容模式）（默认: 128）

kern.ipc.somaxconn=1024

# 在慢启动期间 TCP 最大 CWND 增量限制为该段数（默认: 2）

net.inet.tcp.abc_l_var=16

# 启用 TCP Fast Open 服务器功能（默认: 0）

net.inet.tcp.fastopen.server_enable=1

# FIN-WAIT2 超时（默认: 60000）

net.inet.tcp.finwait2_timeout=8000

# 防止共享内存被换出到磁盘

kern.ipc.shm_use_phys=1

# 在挂起时不切换虚拟控制台
# 有时切换到不同 VT 会破坏硬件加速
# 参考: [https://github.com/freebsd/drm-kmod/issues/175](https://github.com/freebsd/drm-kmod/issues/175)

kern.vt.suspendswitch=0
```

接下来是启动参数 **/boot/loader.conf** 文件。

```sh,label=sh
F25 % cat /boot/loader.conf
# CONSOLE 通用
autoboot_delay=2       # 使用 '-1' 表示不等待 | 使用 'NO' 表示无限等待
boot_mute=YES          # 类似 LOADER 中的 '-m' 参数 —— 静音控制台并显示 FreeBSD 标志
loader_logo=none       # 可选标志选项: fbsdbw beastiebw beastie none
loader_menu_frame="none"
screen.font="6x12"

# CONSOLE 分辨率
kern.vt.fb.default.mode="1920x1080"
efi_max_resolution="1920x1080"
vbe_max_resolution="1920x1080"

# WINE 修复
machdep.max_ldt_segment=2048

# 启动模块
aesni_load=YES
geom_eli_load=YES
cryptodev_load=YES
zfs_load=YES

# 启用帧缓冲压缩以节能

compat.linuxkpi.i915_enable_fbc=1

# 启动时跳过不必要的模式设置

compat.linuxkpi.i915_fastboot=1

# 启用节能显示 C 状态

compat.linuxkpi.i915_enable_dc=2

# 尽可能禁用显示电源井

# compat.linuxkpi.i915_disable_power_well=1

# 启用 Synaptics 支持

hw.psm.synaptics_support=1

# 禁用 /dev/diskid/* 和 /dev/gptid/* 磁盘条目

kern.geom.label.disk_ident.enable=0
kern.geom.label.gptid.enable=0

# 增加 ZFS 事务超时时间以节省电池

vfs.zfs.txg.timeout=10

# RACCT/RCTL 资源限制

kern.racct.enable=1
# ZFS 调优

vfs.zfs.prefetch_disable=1

# 电源管理：关闭没有驱动程序的设备

hw.pci.do_power_nodriver=3

# 电源管理 / 为每个核心单独优化 ISS 时钟

# machdep.hwpstate_pkg_ctrl=0

# 电源管理：每个使用的 AHCI 通道（ahcich 0-7）

hint.ahcich.0.pm_level=5
hint.ahcich.1.pm_level=5
hint.ahcich.2.pm_level=5
hint.ahcich.3.pm_level=5
hint.ahcich.4.pm_level=5
hint.ahcich.5.pm_level=5
hint.ahcich.6.pm_level=5
hint.ahcich.7.pm_level=5

# GELI 线程数

kern.geom.eli.threads=4

# 最大发送队列大小

net.link.ifqmaxlen=2048

# 禁用 USB 数据包过滤

hw.usb.no_pf=1

# 启动和关闭时不等待 USB 设备枚举

hw.usb.no_boot_wait=1
hw.usb.no_shutdown_wait=1

# 禁用 hwpstate_intel(4) 驱动

hint.hwpstate_intel.0.disabled=1
```

如上所示，我禁用了 **hwpstate_intel(4)** 驱动，因为要在系统保持流畅响应的同时兼顾性能、功耗和续航，我始终找不到合适的平衡点。

现在来看前面提到的 **/etc/devfs.rules** 文件。

```sh,label=sh
F25 % cat /etc/devfs.rules
[desktop=10]
add path 'acd*'      mode 0660 group operator
add path 'cd*'       mode 0660 group operator
add path 'da*'       mode 0660 group operator
add path 'pass*'     mode 0660 group operator
add path 'xpt*'      mode 0660 group operator
add path 'fd*'       mode 0660 group operator
add path 'md*'       mode 0660 group operator
add path 'uscanner*' mode 0660 group operator
add path 'lpt*'      mode 0660 group cups
add path 'ulpt*'     mode 0660 group cups
add path 'unlpt*'    mode 0660 group cups
add path 'ugen*'     mode 0660 group operator
add path 'usb/*'     mode 0660 group operator
add path 'video*'    mode 0660 group operator
add path 'cuse*'     mode 0660 group operator
```

文件系统及 SWAP 配置。

```sh,label=sh
F25 % cat /etc/fstab
# SWAP
  /dev/gpt/swap0  none  swap  sw  0 0

# /tmp @ RAM
  tmpfs  /tmp  tmpfs  rw,size=1g,mode=1777  0 0

# FreeBSD PSEUDO
  procfs  /proc  procfs  rw  0 0

# Ubuntu Linux PSEUDO
  linprocfs  /compat/ubuntu/proc     linprocfs  rw,failok,late                    0 0
  linsysfs   /compat/ubuntu/sys      linsysfs   rw,failok,late                    0 0
  devfs      /compat/ubuntu/dev      devfs      rw,failok,late                    0 0
  fdescfs    /compat/ubuntu/dev/fd   fdescfs    rw,failok,late,linrdlnk           0 0
  tmpfs      /compat/ubuntu/dev/shm  tmpfs      rw,failok,late,size=1g,mode=1777  0 0
  /home      /compat/ubuntu/home     nullfs     rw,failok,late                    0 0
  /tmp       /compat/ubuntu/tmp      nullfs     rw,failok,late                    0 0
```

终端配置在 **/etc/ttys** 中。关键是与 **/etc/rc.conf** 里 **xdm_tty=ttyv4** 相对应的 **ttyv4** 条目。

```sh,label=sh
F25 % grep '^[^#]' /etc/ttys
console	none				unknown	off insecure
ttyv0	"/usr/libexec/getty Pc"		xterm	onifexists secure
ttyv1	"/usr/libexec/getty Pc"		xterm	onifexists secure
ttyv2	"/usr/libexec/getty Pc"		xterm	onifexists secure
ttyv3	"/usr/libexec/getty Pc"		xterm	onifexists secure
ttyu0	"/usr/libexec/getty 3wire"	vt100	onifconsole secure
ttyu1	"/usr/libexec/getty 3wire"	vt100	onifconsole secure
ttyu2	"/usr/libexec/getty 3wire"	vt100	onifconsole secure
ttyu3	"/usr/libexec/getty 3wire"	vt100	onifconsole secure
dcons	"/usr/libexec/getty std.115200"	vt100	off secure
xc0	"/usr/libexec/getty Pc"		xterm	onifconsole secure
rcons	"/usr/libexec/getty std.115200"	vt100	onifconsole secure
```

无线网络配置——这里作为不同类型网络的示例。如你所见，我没有在 **/etc/rc.conf** 里写任何网络信息，因为我用自己的 **network.sh** 方案连接各种有线和无线网络，详见 [FreeBSD Network Management with network.sh Script](https://vermaden.wordpress.com/2018/03/24/freebsd-network-management-with-network-sh-script/)。

```ini,label=ini
F25 # cat /etc/wpa_supplicant.conf
# 通用
eapol_version=2
ap_scan=1
fast_reauth=1

# 开放网络
network={
  key_mgmt=NONE
  priority=0
}

# 隐藏 SSID 的 WIFI
network={
  scan_ssid=1
  ssid="hidden-network"
  psk="12341234"
  priority=0
}

# 命名开放网络
network={
  ssid="Free_Internet"
  key_mgmt=NONE
  priority=0
}

# 普通 WPA/WPA2 加密网络
network={
  ssid="SECURED"
  psk="12345678"
}
```

**automount(8)** 配置。

```sh,label=sh
F25 % cat /usr/local/etc/automount.conf
  USERUMOUNT=YES
  USER=vermaden
  FM='caja --no-desktop'
  NICENAMES=YES
```

**doas(1)** 配置文件。

```ini,label=ini
F25 # cat /usr/local/etc/doas.conf
# 核心
  permit nopass keepenv root     as root
  permit nopass keepenv vermaden as root

# network.sh 脚本
  # pw groupmod network -m YOURUSERNAME
  # cat /usr/local/etc/doas.conf
  permit nopass :network as root cmd /etc/rc.d/netif args onerestart
  permit nopass :network as root cmd /usr/sbin/service args squid onerestart
  permit nopass :network as root cmd dhclient
  permit nopass :network as root cmd ifconfig
  permit nopass :network as root cmd killall args -9 dhclient
  permit nopass :network as root cmd killall args -9 ppp
  permit nopass :network as root cmd killall args -9 wpa_supplicant
  permit nopass :network as root cmd ppp
  permit nopass :network as root cmd route
  permit nopass :network as root cmd tee args -a /etc/resolv.conf
  permit nopass :network as root cmd tee args /etc/resolv.conf
  permit nopass :network as root cmd umount
  permit nopass :network as root cmd wpa_supplicant
```

我所属的用户组。

```sh,label=sh
F25 % id vermaden | tr ' ' '\n' | tr ',' '\n'
uid=1000(vermaden)
gid=1000(vermaden)
groups=1000(vermaden)
0(wheel)
5(operator)
44(video)
47(realtime)
48(idletime)
69(network)
145(webcamd)
920(vboxusers)
```

我也不依赖“出厂”风扇转速，而是用 **[acpi-thinkpad-fan.sh](https://github.com/vermaden/scripts/blob/master/acpi-thinkpad-fan.sh)** 脚本根据 CPU 温度自行设定转速。

## 性能差异 {#性能差异}

为了看看 FrankenPad T25 快了多少，我用 **unixbench(1)** 测试 CPU 相关任务，用 **blogbench(1)** 测试磁盘读写。

图例说明如下：

- **ub1** – **unixbench(1)** 单线程（1 CPU 线程）得分
- **ub8** – **unixbench(1)** 多线程（8 CPU 线程）得分
- **bbR** – **blogbench(1)** 读取性能
- **bbW** – **blogbench(1)** 写入性能
- **diff** – **F25** 相对于 **W520** 提升的速度

测试结果：


|       | ub1  | ub8  | bbR  | bbW  |
|-------|------|------|------|------|
| **W520** | 510  | 1435 | 346k | 1443 |
| **F25**  | 1014 | 2447 | 548k | 2986 |
| **diff** | 2.0x | 1.7x | 2.0x | 1.6x |

如你所见，基于 **T480** 的 **FrankenPad T25** 无论是计算还是 I/O 任务，大约都比 **ThinkPad W520** 快 **2.0 倍**……说实话，日常使用中能明显感觉到。

## 电池续航 {#电池续航}

**FrankenPad T25**（说得清楚些，就是改装过的 **T480**）虽有两块电池，加起来可撑 3 到 4 小时，如下所示，用我自己写的 FreeBSD 电池脚本测得。

使用的脚本：

- **[battery-time.sh](https://raw.githubusercontent.com/vermaden/scripts/refs/heads/master/battery-time.sh)**
- **[battery-capacity.sh](https://raw.githubusercontent.com/vermaden/scripts/refs/heads/master/battery-capacity.sh)**
- [**battery-info.sh**](https://raw.githubusercontent.com/vermaden/scripts/refs/heads/master/battery-info.sh)

测试结果如下。

```sh,label=sh
F25 % battery-time.sh
time: 3:30
bat0: 92%
bat1: 98%

F25 % battery-capacity.sh 0
Battery '0' model '01AV420' has efficiency: 96%

F25 % battery-capacity.sh 1
Battery '1' model '01AV425' has efficiency: 92%

F25 % battery-info.sh 0
         Design capacity: 23940 mWh
      Last full capacity: 23070 mWh
              Technology: secondary (rechargeable)
Battery Swappable Capability: Non-swappable
          Design voltage: 11400 mV
         Capacity (warn): 1153 mWh
          Capacity (low): 200 mWh
             Cycle Count: 37
    Measurement Accuracy: 95%
    Max Average Interval: 1000 ms
    Min Average Interval: 500 ms
    Low/warn granularity: -1 mWh
   Warn/full granularity: -1 mWh
            Model number: 01AV420
           Serial number: 1020
                    Type: LiP
                OEM info: LGC
                   State: high
      Remaining capacity: 100%
          Remaining time: unknown
            Present rate: 0 mW
         Present voltage: 12713 mV

F25 % battery-info.sh 1
         Design capacity: 23990 mWh
      Last full capacity: 22220 mWh
              Technology: secondary (rechargeable)
          Design voltage: 10800 mV
         Capacity (warn): 1111 mWh
          Capacity (low): 200 mWh
             Cycle Count: 10
    Measurement Accuracy: 95%
    Max Average Interval: 1000 ms
    Min Average Interval: 500 ms
    Low/warn granularity: -1 mWh
   Warn/full granularity: -1 mWh
            Model number: 01AV425
           Serial number: 9001
                    Type: LION
                OEM info: SANYO
                   State: high
      Remaining capacity: 98%
          Remaining time: unknown
            Present rate: 0 mW
         Present voltage: 12676 mV
```

就像 *Chernobyl* 核反应堆最初测到的每小时 3.6 伦琴读数一样——不算好，也不算糟。

## 桌面环境 {#桌面环境}

### Openbox {#openbox}

至于我用的“桌面环境”，是自行定制的 **Openbox** 配置，搭配 **Tint2**、**Dzen2** 等工具，构成最基础的桌面。截图来自 FreeBSD 11.1，但如今看起来完全一样。

![](https://vermaden.wordpress.com/wp-content/uploads/2019/04/freebsd-desktop-2019-04.jpg?w=960)

这套配置我在整个 [FreeBSD Desktop](https://vermaden.wordpress.com/freebsd-desktop/) 系列文章里详细写过。

### XFCE {#xfce}

我也试过 XFCE，尤其喜欢搭配 Global Menu appmenu 插件的用法。想要这样配置，可参考 [XFCE Cupertino Way](https://vermaden.wordpress.com/2022/02/09/xfce-cupertino-way/) 这份实用指南。

![](https://vermaden.wordpress.com/wp-content/uploads/2022/02/xfce-ghostbsd.jpg?w=960)

## 配件 {#配件}

有几个配件配 **ThinkPad W520** 笔记本非常好用，下面逐一说明。

### 更小的电源适配器 {#更小的电源适配器}

**ThinkPad W520** 得配一块大电源砖：官方的 **ThinkPad 170W 电源**，或最初随 **ThinkPad W510** 销售的 **ThinkPad 135W 电源**。而在 **ThinkPad T480** 或我的 **FrankenPad T25** 上，用 [More Undervalued Hardware Companions](https://vermaden.wordpress.com/2025/06/21/more-undervalued-hardware-companions/) 一文中 **Small Powerful USB-C Chargers** 小节介绍的 140W 电源就舒服多了。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/more-hardware-smaller-power-adapters-a.jpg)

### 鼠标搭档 {#鼠标搭档}

试过多款鼠标之后（详见 [UNIX Mouse Shootout](https://vermaden.wordpress.com/2021/11/09/unix-mouse-shootout/)），我最终选了 **罗技 Triathlon M720**。**联想 USB 接收器** 插在侧边的 USB 口上。我平时用接收器连接这只鼠标，也可以用蓝牙连到别的电脑。它有个专用按键，可在三台电脑之间切换。可惜在它们之间复制粘贴行不通 🙂。

![](https://vermaden.wordpress.com/wp-content/uploads/2021/11/mouse-m720.jpg)

## 总结 {#总结}

用了 **ThinkPad W520** 这么多年，没有什么是完美的，而 **FrankenPad T25** 是我能迁移过去的最不坏的选择。说实话，用了几个月之后，我终于又有了家的感觉。唯一让我放不下心的，是万一 **F25** 坏了怎么办？

用 **ThinkPad W520** 的大部分时间里，我都有备用机……而这台我没有任何“备份”。

为了对可能出的问题多少有个准备，我还留着 **ThinkPad T14 GEN1**，又把 **ThinkPad T520** 收进了我的“设备库”……而且不是普通型号，是 4C/8T CPU 的那款。我琢磨过 **ThinkPad W520** 最要紧的部分是什么：4C/8T CPU、1920×1080 FullHD 屏幕……当然还有传奇的 7 排 ThinkPad 键盘。于是我又买了一台 4C/8T 的 **ThinkPad T520** 作备用，价格约 **$70**——至少当时在波兰买得到。

接下来一个月左右，我打算把这两台 **ThinkPad W520** 卖掉……虽说回忆满满……

译注：以下更新节来自原文后续版本。

## 更新 1 – 稳如磐石 {#更新-1-–-稳如磐石}

当初决定从久经考验的 **ThinkPad W520** 迁移时，有一件事让我担心：挂起/恢复能否正常工作……以及系统整体是否稳定——因为我用 ThinkPad 更像用服务器：它们要么 24/7/365 全天候开机，要么处于挂起状态。

所幸我的担心是多余的：在这台改装过的 **ThinkPad T480** 上，我在数十天里经历了多次挂起/恢复循环。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-uptime.png)

……下面是更近期的例子。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/frankenpad-t25-uptime-later.png)

最近一次“连续运行”纪录是已开机 **39 天**，而且还在增加……如果我记得的话，我会回来更新这个数字，说明我为了更新而重启之前总共坚持了多久 🙂

把 FreeBSD 用在桌面上——是一种平静的生活。

## 更新 2 – 禁用 NopeVidia（nVidia）显卡，延长电池续航 {#更新-2-–-禁用-nopevidia-nvidia-显卡-延长电池续航}

我那台更老的（如今已 15 岁）主力机 **ThinkPad W520**，BIOS 里有完全禁用 nVidia 显卡的选项。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/thinkpad-w520-bios-nvidia.jpg)

但遗憾的是，**ThinkPad T480** 的 BIOS 没有类似的选项。

所以只能用别的方式禁用它——为它加载 **`ppt(4)`** 驱动。

我把所需的脚本移到了 **`/etc/rc.local`** 文件中，让它在每次启动时执行。

Shell 中的示例。

```sh,label=sh
F25 # pciconf -lv | grep -B 1 -A 3 -i nvidia
vgapci1@pci0:1:0:0:     class=0x030200 rev=0xa1 hdr=0x00 vendor=0x10de device=0x1d10 subvendor=0x17aa subdevice=0x225e
    vendor     = 'NVIDIA Corporation'
    device     = 'GP108M [GeForce MX150]'
    class      = display
    subclass   = 3D

F25 # pciconf -lv | grep -B 1 NVIDIA | awk '{print $1}' | head -1 | awk -F '@' '{print $2}' | sed '$s/.$//'
pci0:1:0:0

F25 # devctl detach pci0:1:0:0

F25 # devctl set driver pci0:1:0:0 ppt
```

……以及在 **`/etc/rc.local`** 文件中。

```sh,label=sh
F25 % grep -A 3 NopeVidia /etc/rc.local
# DISABLE NopeVidia CARD
PCI=$( pciconf -lv | grep -B 1 NVIDIA | awk '{print $1}' | awk -F '@' '{print $2}' ) 
devctl detach     ${PCI}
devctl set driver ${PCI} ppt
```

多亏这简单的一步，我多获得了大约 **30 分钟** 的电池续航时间。

你也可以查看禁用 nVidia 显卡“之前”和“之后”的 Intel **`powermon(8)`** 输出。结果不言自明。

启用 NopeVidia 时。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/intel-powermon-nvidia-enabled.png)

禁用 NopeVidia 后。

![](https://vermaden.wordpress.com/wp-content/uploads/2025/06/intel-powermon-nvidia-disabled.png)

希望这对你有帮助。
