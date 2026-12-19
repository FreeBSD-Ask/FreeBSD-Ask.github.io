+++
title = "笔记本电脑上的 DragonFly"
template = "page.html"
weight = 7
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/user/DragonFlyOnLaptops.md"
nav_key = "dragonflybsd/user/DragonFlyOnLaptops"
edit_path = "user/DragonFlyOnLaptops.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "支持的硬件", path = "@/dragonflybsd/supportedhardware.md" }
next = { title = "DragonFly 笔记本节能", path = "@/dragonflybsd/user/Powersave.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "笔记本电脑上的 DragonFly\n笔记本电脑上的 DragonFly { 笔记本电脑上的 dragonfly} 如果你在移动设备（笔记本、便携机等）上运行 DragonFly，请写一篇短文，介绍你的硬件、安装期间遇到的问题、特殊安装的硬件、电源管理以及让移动设备运行起来的任何技巧。 Acer { acer} Aspire One D270（Intel Atom N2600）——32 位版本安装成功。但在 64 位版本中，安装挂在最后一条消息： Mounting vfs 4416k 。32 位安装期间，每个屏幕都必须用 F10 键刷新，否则无法阅读。 Aspire e15 576 392h（2019 Intel i3 8100U）amd64 安装成功。Xfce 工作良好。以太网正常。鼠标正常。所有 USB 正常。未测试：WiFi、蓝牙、SD 读卡器。带 USB 接收器的无线鼠标正常。总体在这台新笔记本上工作得相当好。 Apple { apple} MacMini（Late 2013，Intel i5）。Intel HD4000（i915）、以太网（bnx）、声音（hda）。Broadcom 无线不工作。未测试：蓝牙、SD 读卡器、Thunderbolt。 MacBook 4,1（early 2008）。5.7 master。未尝试运行 X。以太网（msk）正常。安装介质需用编译时去掉 bwn 与 siba bwn 支\n笔记本电脑上的 DragonFly {#笔记本电脑上的-dragonfly}\nAcer {#acer}\nApple {#apple}\nASUS {#asus}\nDell {#dell}\nIBM/Lenovo {#ibm-lenovo}\nHP {#hp}\nPackard Bell {#packard-bell}\nSamsung {#samsung}\nSony {#sony}\nToshiba {#toshiba}\nClevo {#clevo}\nItronix General dynamics {#itronix-general-dynamics}\n技巧与提示 {#技巧与提示}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 笔记本电脑上的 DragonFly {#笔记本电脑上的-dragonfly}

如果你在移动设备（笔记本、便携机等）上运行 DragonFly，请写一篇短文，介绍你的硬件、安装期间遇到的问题、特殊安装的硬件、电源管理以及让移动设备运行起来的任何技巧。

## Acer {#acer}

- Aspire One D270（Intel Atom N2600）——32 位版本安装成功。但在 64 位版本中，安装挂在最后一条消息：*Mounting vfs 4416k*。32 位安装期间，每个屏幕都必须用 F10 键刷新，否则无法阅读。

- Aspire e15 576-392h（2019 Intel i3-8100U）amd64 安装成功。Xfce 工作良好。以太网正常。鼠标正常。所有 USB 正常。未测试：WiFi、蓝牙、SD 读卡器。带 USB 接收器的无线鼠标正常。总体在这台新笔记本上工作得相当好。

## Apple {#apple}

- MacMini（Late 2013，Intel i5）。Intel HD4000（i915）、以太网（bnx）、声音（hda）。Broadcom 无线不工作。未测试：蓝牙、SD 读卡器、Thunderbolt。

- MacBook 4,1（early 2008）。5.7-master。未尝试运行 X。以太网（msk）正常。安装介质需用编译时去掉 bwn 与 siba_bwn 支持的内核启动，并从安装介质中删除 /boot/kernel/if_bwn.ko 与 /boot/kernel/siba_bwn.ko。未尝试 WiFi。

- MacBook Pro 8,2（Late 2011，Intel i7）。Intel 显卡正常，以太网、声音、USB 与触控板也正常。无线不工作，需要时可使用 USB WiFi。未测试：蓝牙、SD 读卡器。

- MacBook Pro 9,1（Mid-2012，Pentium i7）。安装快速简便（引导式与手动）。与其他操作系统的双启动甚至三启动没问题。完美工作：背光键盘、显卡、声音、USB、在 X 中调节亮度、Apple 经典鼠标与集成触控板。不工作：无线适配器（变通方法：购买并设置 Edimax USB 接收器）；SD 读卡器；蓝牙。

## ASUS {#asus}

- [AsusEEE900](https://www.dragonflybsd.org/docs/user/asuseee900/)

- [EEE900Unbootable](https://www.dragonflybsd.org/docs/user/eee900unbootable/)

- [Asus X555L](https://www.dragonflybsd.org/docs/user/asusx555l/)

- ASUS ZENBOOK PRO I7-7700HQ

  DragonFlyBSD-6.4.0

  - [安装：使用扩展 HAMMER2 磁盘布局的手动安装](@/dragonflybsd/handbook/Installation.md)

  - 安装后配置：

    - **passwd**

    - **tzsetup**

    - **adduser -s -config_create**。在重装时，如果用户目录存在且未格式化，*adduser* 命令会失败。解决方案是删除 */etc/group*、*/etc/passwd* 与 */etc/master.passwd* 中该用户的所有提及。对于后者，必须使用 *vipw* 命令。然后按上述运行 adduser 命令即可成功添加用户。我把用户加入登录组 *wheel*，邀请加入 *guest*、*staff* 与 *video*，最后选择 *tsch* shell。

    - **vi /etc/rc.conf** \# 添加以下行：

      wlans_iwm0="wlan0"

      ifconfig_wlan0="WPA DHCP"

      dbus_enable="YES"

      hald_enable="YES"

      dntpd_enable="YES"

      powerd_enable="YES" \# [启用电源管理与 CPU 频率调节](Powersave.md)

      i915_load="YES" \# 需要，因为 xorg.conf 中的 modesetting 驱动会阻止 startx 期间自动加载 i915

      hostname="dragonfly"

      dumpdev="/dev/nvme0s1b" \# 这是交换分区

    - **vi /boot/loader.conf** \# 添加以下行：

      snd_hda_load="YES"

      iwm8265fw_load="YES"

      if_iwm_load="YES"

    - **vi /etc/wpa_supplicant.conf** \# 添加以下行：

      network={

            ssid="your-ssid"
            psk="your-password"

      }

      重启后应有可用的互联网连接。

    - **pkg update**

    - **pkg upgrade -y**。该命令目前因 SSL 证书过期而失败。要修复：
      - 在 */usr/local/etc/pkg/repos/* 中，把 df-latest.conf.sample 复制为 df-latest.conf
      - 在 */usr/local/etc/pkg/repos/df-latest.conf* 中，禁用 Avalon 存储库并启用 Wolfhound http 存储库。
      - **pkg install ca_root_nss**
      - 在 */usr/local/etc/pkg/repos/df-latest.conf* 中，重新启用 Avalon 存储库并再次禁用 Wolfhound。
      - **pkg update && pkg upgrade -y**

    - **pkg install xf86-input-libinput xorg xdm cwm xfce vim-gtk3 hexchat chromium texlive-full libreoffice** \# 鼠标工作需要 xf86-input-libinput

    - **Xorg -configure**

    - **cp xorg.conf.new /etc/X11/xorg.conf**

    - **vi /etc/X11/xorg.conf**：
      - 在 *Section “Device”* 中，请选择 *modesetting* 驱动而不是 *intel*。旧 intel 驱动只有在禁用硬件加速后才工作，而且非常慢。注意禁用 *intel* 驱动会阻止启动时加载 i915 模块，因此必须如上所述在 */etc/rc.conf* 中加载它。
      - 在 *“Input Device”* 段中，为键盘选择 *libinput* 驱动而不是 *kbd*。笔记本键盘工作需要此项。

    - **vi /etc/sysctl.conf**

      *kern.evdev.rcpt_mask=3* \# 使笔记本键盘在重启后能在 X 中工作

      *hw.acpi.cpu.cx_lowest=C3* \# [让 CPU 切换到低于默认 C1 的 C 状态](Powersave.md)

      *sysctl machdep.mwait.CX.idle=AUTODEEP* \# [启用深度 C 状态](Powersave.md)

    - 以你的用户登录，在其主目录创建 *.xinitrc* 文件，内容为：

      *exec ck-launch-session startxfce4*

  在 DragonFlyBSD 上享受闪电般快速的 XFCE 桌面吧！

## Dell {#dell}

- N5050（i3，i915）。总体非常好。HMDI 与 LVDS 按预期工作。声音驱动（Intel HDA）需要手动加载 ![(?)](../../assets/smileys/question.png)，我不确定是否支持 HDMI 音频。WiFi 需要 NDIS 驱动，而我还没有。（其他 \*BSD 在这台机器上启动失败，通常失败得很严重。）它很可能与下面的 HP Pavilion DM3 采用相同主板。KDE 运行良好，XFCE4 飞快！它能从 USB3 外置 SSD 启动——这相当奇怪，却运行无误。其他问题则怪我手指笨拙。

- [DellD830](https://www.dragonflybsd.org/docs/user/delld830/) 成功

- [DellCpx](https://www.dragonflybsd.org/docs/user/dellcpx/) 成功

- [DellMini9](https://www.dragonflybsd.org/docs/user/dellmini9/) 2.5.1-DEVELOPMENT。使用 `load ehci` 技巧。无线不支持。未测试 X11。

- [DellD531](https://www.dragonflybsd.org/docs/user/delld531/) 2.4.1 amd64。无线不支持。X11 不工作（ATI X1200：尝试 ati、radeon、radeonhd）

## IBM/Lenovo {#ibm-lenovo}

- [Ideapad S10e](https://www.dragonflybsd.org/docs/user/ideapads10e/)

- [Thinkpad T42](https://www.dragonflybsd.org/docs/user/ThinkpadT42/)

- [Thinkpad X61s](https://www.dragonflybsd.org/docs/user/ThinkpadX61s/)

- [Thinkpad 600E](https://www.dragonflybsd.org/docs/user/Thinkpad600E/)

- [Ideapad Y500](https://www.dragonflybsd.org/docs/user/IdeapadY500/)

- Thinkpad T420——与 DragonFly BSD 4+ 配合：以太网、无线、声音、X11、trackpoint、触控板（基本功能）、CD-ROM • 不工作：ACPI 睡眠 • 未测试：1394、蓝牙、指纹读取器。

- Thinkpad T450——在 DragonFly 5.6 测试：以太网（em）、无线（iwm7265D）、声音（hda）、Intel HD5500（i915）、trackpoint、触控板 • 不工作：ACPI 睡眠 • 未测试：SD 读卡器、蓝牙、指纹读取器。

- [Thinkpad T480s](https://git.sr.ht/~tomh/dragonflybsd-on-a-laptop/tree/master/item/README.md)

  - 在 DragonFly 6.4 测试
  - 工作
    - 以太网
    - 无线（iwm）
    - 基本 trackpoint 功能
    - 基本触控板功能
    - USB 鼠标
    - 声音
    - 多种桌面环境，包括 xfce4
  - 不工作
    - 挂起/恢复
    - ACPI 睡眠
  - 未测试（尚未）
    - SD 读卡器
    - CD rom
    - 蓝牙

## HP {#hp}

- HP Pavilion dm3（i3/i915/broadcom4313）Intel KMS 工作，Broadcom 无线 4313 通过 ndis（x64 驱动）工作。Synaptics 触控板部分工作（轻触、边缘滚动、左键）。尚未测试摄像头或声音。

- HP Compaq 6710b 因 [USB 问题](https://leaf.dragonflybsd.org/mailarchive/kernel/2007-11/msg00034.html)无法用通用内核启动。在内核中停用 USB（uhci）后可以启动。

- HP Pavilion dv7t-3000 内核可从 CD 与 USB 闪存盘启动，但既不附加启动介质也不附加硬盘，因此无法挂载根文件系统。问题源于中断路由。

- HP Probook 6550b——LAN 与 WLAN 不支持

- HP DM1-3251BR——LAN 工作（re0）；Broadcom bcm4313 PCI 无线卡在 ndis 转换后工作。模块加入 /boot/loader.conf，固件（转换后的 .dll 与 .cat 文件）复制到 /compat/ndis——Radeon 驱动（AMD E350/Radeon 6310）尚未测试；Synaptics 触控板额外功能尚未测试；

- HP Compaq nc8430——成功：基本系统（DragonFly BSD 4.6）、以太网、无线网络、X11、trackpoint、触控板（基本功能）、CD-ROM、串行端口、ACPI 软关机 • 不工作：ACPI 睡眠 • 未测试：1394、声音、蓝牙、指纹读取器。

- HP Elitebook 820 G3——5.7（master）、以太网（if_em）、无线（if_iwm）、X11（笔记本屏幕 + 使用 VGA 与 DisplayPort 的双外接显示器）、音频、触控板、显示亮度与音频功能键

## Packard Bell {#packard-bell}

- Dot S（Intel Atom N2600）——与 Acer Aspire One D270 相同。

## Samsung {#samsung}

- NP370R5E-A04FR。6.2 Release。WiFi（if_ath）在 2.4GHz 网络上工作。i915 加载良好，Xorg 运行，触控板正常，HDMI 输出可与外接屏幕配合。以太网卡（if_re）工作。

## Sony {#sony}

- Vaio SVF1521g1ew——使用 dfbsd 5.4.2（2019 年 4 月）。无线不工作，设置音量、显示亮度及其他笔记本设置的功能键不工作。[vaiosvf1521 dmesg](https://www.dragonflybsd.org/docs/User/sony_vaio_svf1521g1ew/) Lumina 桌面一段时间后挂起，Mate 工作正常。

## Toshiba {#toshiba}

- [Satellite M50-101](https://www.dragonflybsd.org/docs/user/satellite_m50-101)

- Satellite L500D-11Q（欧洲）——网卡（re0）工作，无线不工作，iPhone 网络共享与 ipheth 工作良好。Lumina 桌面运行良好且可定制。Xcfe 运行良好，屏幕亮度可通过 Xterm 中的 xbrightness 调节。有趣的是，acpi_toshiba 不工作。其他一切完美。

## Clevo {#clevo}

- [Clevo tn120r](https://www.dragonflybsd.org/docs/user/clevo_tn120r/) 在阿根廷以 Bangho tn120r 品牌销售

- Clevo W253EU 以 TurboX 品牌销售（欧洲）——Wifi Broadcom 415 工作，使用标准 acpi_video 亮度键工作，声音 i915 运行良好，原生 X 触控板工作（滚动除外）。要让触控板滚动工作，请使用 moused 而不是 X 驱动。

## Itronix General dynamics {#itronix-general-dynamics}

除 ACPI 与声音外一切正常；有几个已报告的缺陷可通过以下设置变通。

加入 /boot/loader.conf：

```ini,label=ini
if_iwn_load="YES"
iwn4965fw_load="YES"
if_iwi_load="YES"
legal.intel_iwi.license_ack=1
hw.ioapic_enable=0
hw.psm.synaptics_support=1
debug.acpi.disabled="hpet timer"
```

把以下行加入 /etc/rc.conf：

```ini,label=ini
ifconfig_wlan0="WPA DHCP -ht mode 11b"
```

## 技巧与提示 {#技巧与提示}

- [各种技巧与提示](https://www.dragonflybsd.org/docs/user/laptoptipsandtricks/)

- [如何更省电](@/dragonflybsd/user/Powersave.md)
