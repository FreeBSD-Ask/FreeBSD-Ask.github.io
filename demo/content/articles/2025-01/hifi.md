+++
title = "FreeBSD 与 HiFi 音频设置：比特完美、均衡器、实时处理"
template = "page.html"
weight = 42
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/hifi.md"
nav_key = "articles/2025-01/hifi"
edit_path = "2025-01/hifi.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "FreeBSD 基金会欢迎董事会新成员：John Baldwin", path = "@/articles/2025-01/John.md" }
next = { title = "FreeBSD 开发者正在决定是否为 FreeBSD 15 的 WiFi 采取稳定版策略", path = "@/articles/2025-01/15.md" }
font_preload = [5, 6, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 与 HiFi 音频设置：比特完美、均衡器、实时处理\nFreeBSD 与 HiFi 音频设置：比特完美、均衡器、实时处理 { freebsd 与 hifi 音频设置 比特完美、均衡器、实时处理} 原文：FreeBSD and hi fi audio setup: bit perfect, equalizer, real time 作者：Marcin Szewczyk Wilgan 译者注： HiFi：High Fidelity，高保真音效 bit perfect：比特完美，指进入 DAC 解码器的数字信号为原始数据。 filters：滤镜，指可以对原始音频进行处理以产生特殊效果（如添加回声） 完整指南：把 FreeBSD 配置成发烧友音频服务器——设置系统及音频子系统参数、实时运行、比特完美信号处理，并介绍启用和调节系统图形均衡器（equalizer）、用 FFmpeg 滤镜实现高质量音频均衡的最佳做法。Linux 用户也能从中找到有用的内容，尤其是在配置和个性化 MPD 播放器及滤镜方面。 出于对音乐的热爱，我业余琢磨数字音频处理已有 20 多年。我曾把 Linux 及其底层工具用作外置数模转换器（以下简称 DAC）的解码器、播放器和传输端。这一切持续到我开始认真研究 FreeBSD。 作为 HiFi 发烧友音频系统一部分的 FreeBSD { 作为 hifi 发烧友音频系统一部分的 freebsd} 在我看来，FreeBSD 胜过\nFreeBSD 与 HiFi 音频设置：比特完美、均衡器、实时处理 {#freebsd-与-hifi-音频设置-比特完美、均衡器、实时处理}\n作为 HiFi 发烧友音频系统一部分的 FreeBSD {#作为-hifi-发烧友音频系统一部分的-freebsd}\n什么是实时系统以及它在音频处理中的重要性 {#什么是实时系统以及它在音频处理中的重要性}\nFreeBSD 与 Linux 的音质比较 {#freebsd-与-linux-的音质比较}\nFreeBSD 与 Linux 的音频硬件支持 {#freebsd-与-linux-的音频硬件支持}\nFreeBSD 与音频子系统配置 {#freebsd-与音频子系统配置}\nFreeBSD 配置文件 {#freebsd-配置文件}\n/boot/loader.conf {#boot-loader-conf}\n/etc/sysctl.conf {#etc-sysctl-conf}\n./wakeup_latency\nsysctl kern.timecounter.alloweddeviation=0\n./wakeup_latency\n/etc/rc.conf {#etc-rc-conf}\n用于检查驱动、内核参数（sysctl）和音频子系统状态的 FreeBSD 命令 {#用于检查驱动、内核参数-sysctl-和音频子系统状态的-freebsd-命令}\nkldstat\ncat /dev/sndstat\nsysctl hw.snd.verbose=4\ncat /dev/sndstat\nusbconfig -d ugen0.3 dump_device_desc\nsysctl hw.snd\nsysctl dev.pcm.5\n在 FreeBSD 中以实时模式运行 MPD 音乐播放器 {#在-freebsd-中以实时模式运行-mpd-音乐播放器}\nservice musicpd stop\nrtprio 0 musicpd /usr/local/etc/musicpd.conf\nps -o rtprio -axl | grep [m]usicpd\ntop -p `pgrep -d \",\" musicpd`\nFreeBSD 中用于调试和排查 USB 音频设备的其他命令 {#freebsd-中用于调试和排查-usb-音频设备的其他命令}\nsysctl hw.usb.debug=1\ntail -f /var/log/messages\nsysctl hw.usb.uaudio.debug=1\ntail -f /var/log/messages\nFreeBSD 中的图形均衡器 {#freebsd-中的图形均衡器}\nsysctl dev.pcm.5 | grep bitperfect\nsysctl hw.snd.vpc_0db=80\nsysctl dev.pcm.5.eq_preamp=-5\n高品质均衡器——FFmpeg 滤镜 {#高品质均衡器——ffmpeg-滤镜}\n使用 FFmpeg 滤镜配置 MPD {#使用-ffmpeg-滤镜配置-mpd}\nFFmpeg —— bass 与 treble 滤镜示例 {#ffmpeg-——-bass-与-treble-滤镜示例}\nFFmpeg – 滤镜 anequalizer {#ffmpeg-–-滤镜-anequalizer}\n设计 anequalizer 滤镜的特性 {#设计-anequalizer-滤镜的特性}\n总结 {#总结}\n更新（2026 年 1 月 29 日） {#更新-2026-年-1-月-29-日}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 与 HiFi 音频设置：比特完美、均衡器、实时处理 {#freebsd-与-hifi-音频设置-比特完美、均衡器、实时处理}

- 原文：[FreeBSD and hi-fi audio setup: bit-perfect, equalizer, real-time](https://m4c.pl/blog/freebsd-audio-setup-bitperfect-equalizer-realtime/)
- 作者：Marcin Szewczyk-Wilgan

译者注：

- HiFi：High-Fidelity，高保真音效
- bit-perfect：比特完美，指进入 DAC 解码器的数字信号为原始数据。
- filters：滤镜，指可以对原始音频进行处理以产生特殊效果（如添加回声）

完整指南：把 FreeBSD 配置成发烧友音频服务器——设置系统及音频子系统参数、实时运行、比特完美信号处理，并介绍启用和调节系统图形均衡器（equalizer）、用 FFmpeg 滤镜实现高质量音频均衡的最佳做法。Linux 用户也能从中找到有用的内容，尤其是在配置和个性化 MPD 播放器及滤镜方面。

出于对音乐的热爱，我业余琢磨数字音频处理已有 20 多年。我曾把 Linux 及其底层工具用作外置数模转换器（以下简称 DAC）的解码器、播放器和传输端。这一切持续到我开始认真研究 FreeBSD。


<img width="1200" height="800" alt="image" src="https://github.com/user-attachments/assets/b2043bf8-da18-4d0e-9390-1b6164ef6eb0" />

## 作为 HiFi 发烧友音频系统一部分的 FreeBSD {#作为-hifi-发烧友音频系统一部分的-freebsd}

在我看来，FreeBSD 胜过 Linux 的地方，是它能精确追踪音频设备与系统内核的各项参数，并能直接修改。当然，这里只谈操作系统层面的音频处理（FreeBSD 由 OSS/[`sound(4)`](https://man.freebsd.org/cgi/man.cgi?sound%284%29) 驱动负责，Linux 由 ALSA 负责），以及如何配置系统，让音频数据只在听音设备的硬件层面以 [比特完美](https://wiki.jriver.com/index.php/Bit-perfect_Audio) 模式处理：在送往外部 DAC 或声卡的途中，不重采样、不路由、不混声道。因此，Jack 服务器、PulseAudio，以及 RedHat 旗下令人头疼的 PipeWire 这类额外音频层，我都索性不用、不配置。当然，软件信号解码器的问题依然存在，后文再详细讨论。

用 FreeBSD 还有一个好处：它对[实时操作系统](https://en.wikipedia.org/wiki/Real-time_operating_system)（RTOS）和实时程序的支持更好。当然，“更好”不等于完美，可在这方面，Linux 落后得多。直到 2024 年，实时 Linux（PREEMPT\_RT）才正式并入内核主线。

## 什么是实时系统以及它在音频处理中的重要性 {#什么是实时系统以及它在音频处理中的重要性}

实时操作系统（RTOS）是一类专用操作系统，专为高精度、高可靠地处理时间敏感任务而设计。实时系统与通用操作系统不同，目标是在尽可能短而严格的时间限制内响应事件、处理数据。

>RTOS 的关键特征是运行可预测：关键任务保证在规定时间内完成。**人们常误以为实时系统运行得更快，其实不然——实时系统看重的是可靠性和可预测性。** 正因如此，RTOS 才能用于对时间要求极高的领域，例如工业自动化系统、航天设备、医疗器械，当然还有音频处理。

让音频服务器和播放器以实时模式运行，我们能意识到处理质量更胜一筹，心里也更有底。因此，若想搭建一套不妥协的发烧友系统，FreeBSD 是极佳的选择。本文所说的是以传输端或立体声播放器身份运行的系统，不涉及录音室应用：在那里，混音或连接 MIDI 接口等用途，决定了使用 RTOS 的目的并不相同。

## FreeBSD 与 Linux 的音质比较 {#freebsd-与-linux-的音质比较}

我做过大量听音测试，结果表明：在比特完美模式下配置的 FreeBSD 和 Linux 系统，音频设备的表现不相上下。不过，FreeBSD 的长处在于：操作系统层面硬件处理流程中的所有参数都能精确控制、随时调整，我们几乎能对每个环节了如指掌。

Linux 的音频处理系统 ALSA 大多会自动调整所有参数，所以通过接口（更准确地说，协议）`hw:0,0` 启用的比特完美模式是否真如我们所愿，还很难说。FreeBSD 则不同：`sound(4)` 驱动配置里不仅有直观的 `dev.pcm.%d.bitperfect` 参数，还有其余配置选项，整个过程也完全透明。

<img width="1100" height="745" alt="image" src="https://github.com/user-attachments/assets/5c83a823-c738-4204-99f7-e07488dd0e3b" />


## FreeBSD 与 Linux 的音频硬件支持 {#freebsd-与-linux-的音频硬件支持}

不过必须指出，FreeBSD 和 Linux 有一个很重要的区别。在 Linux 中，哪怕在比特完美模式（`hw:0,0`）下，几乎所有板载声卡或 USB DAC 都能正常工作；FreeBSD 却不然。启用参数 `dev.pcm.%d.bitperfect=1` 有时反而会出问题。例如，系统无法正确识别设备支持的 PCM 格式描述符（XMOS 通信芯片尤其如此），此时无论怎么强制设置参数，包括设置 `dev.pcm.%d.play.vchanformat=s16le:2.0`，都达不到预期效果。我测试过的 [Presonus Audiobox iOne](https://m4c.pl/blog/presonus-ione-linux/) 系列设备就是这样。这时应关闭比特完美模式，系统会自动对所有数据源按 48 kHz 固定重采样。但在 Linux 下，这些设备一切正常。

另外，有个老问题不得不提，使用 USB DAC 的硬件配置尤其容易碰到：播放时偶尔会冒出干扰杂音和咔哒声，大约十几分钟一次。这也没什么规律——有的硬件完全正常，有的却毛病不断。这值得另写一篇文章；不过就我而言，尽管试过不同的延迟参数、调整缓冲区、调试 PCM 设备、分析各组件之间的相互干扰，至今仍未找到解决办法。

**好在大多数情况下，FreeBSD 里的音频设备还是能按预期配置好。说白了，大部分参数系统默认就选得挺合理。**

## FreeBSD 与音频子系统配置 {#freebsd-与音频子系统配置}

接下来讲 FreeBSD 及其音频子系统的参数配置。本文的设置针对最新版本 FreeBSD 14.2。音频栈停滞多年之后，从 2024 年起新增了许多特性；据 FreeBSD 基金会说，[相关工作仍在继续](https://www.freebsd.org/status/report-2024-01-2024-03/#_audio_stack_improvements)。

[MPD](https://www.musicpd.org/)（Music Player Daemon，音乐播放器守护进程；Linux 中名为 `mpd`，FreeBSD 中为 `musicpd(1)`）既充当音频服务器，也充当播放器。MPD 服务器的接口工具是 `ncmpcpp(1)` 和 `mpc`（FreeBSD 中为 `musicpc(1)`）。

**听音系统规格：**

- **电脑**：HP t540 瘦客户机，AMD Ryzen，4GB DDR4 内存，16GB SSD
- **存储**：Seagate Expansion 2TB USB SSD
- **DAC**：Cambridge Audio DacMagic Plus（新电容线路：松下 FM、ELNA 音频专用；Tomanek 电源），Presonus AudioBox iOne，Focusrite Scarlet Solo 4th Gen
- **USB 线缆**：WireWorld ULTRAVIOLET 8
- **耳机放大器**：Forum608 IV 双单声道（A 类）
- **RCA 连接线**：Audioquest Goldengate 0.6 米
- **耳机**：Beyerdynamic DT 900 Pro X，Beyerdynamic DT 990 Pro 250 欧姆，Beyerdynamic DT 990 Edition 600 欧姆

**最常听的专辑：**

- Iron Maiden – Fear Of The Dark
- McIntosh Audiophile Test Reference
- Alan Parson Project – Stereotomy
- The WHO – Quadrophenia
- Depeche Mode – Violator
- HD Audiophile Speaker Set-Up (192-24)
- TOOL – Lateralus

### FreeBSD 配置文件 {#freebsd-配置文件}

FreeBSD 系统配置的主要部分，也是最关键的部分，都落在三个配置文件里：`/boot/loader.conf`、`/etc/sysctl.conf`、`/etc/rc.conf`。下面列出与比特完美音频以及系统以实时操作系统（RTOS）角色运行相关的配置项。

#### /boot/loader.conf {#boot-loader-conf}

```ini,label=ini
sysctlinfo_load="YES" ①
mac_priority_load="YES" ②
#hint.pcm.5.eq=1 ③
```

① 加载模块 `sysctlinfo(4)`，它负责扩展进程与各内核 sysctl 状态及 MIB 树组件之间的通信。此模块并非必需，但部分应用程序（如 `mixertui(8)`）会用到这个接口。

② 模块 `mac_priority(4)` 建立调度权限规则，让特权用户可以用 [`rtprio(1)`](https://man.freebsd.org/cgi/man.cgi?query=rtprio) 工具以实时优先级运行进程。

③ 该参数用于启用 `dev.pcm.5` 设备的图形均衡器（equalizer）（即上述规格中的 USB DAC 设备）。比特完美配置中不启用此项，详见后文 **FreeBSD 中的图形均衡器** 一节。


#### /etc/sysctl.conf {#etc-sysctl-conf}

```ini,label=ini
kern.timecounter.alloweddeviation=0 ①
hw.usb.uaudio.buffer_ms=2 ②
hw.snd.latency=0 ③
dev.pcm.5.play.vchans=0 ④
dev.pcm.5.bitperfect=1 ⑤
hw.snd.default_unit=5 ⑥
#hw.snd.vpc_0db=80 ⑦
#dev.pcm.5.eq_preamp=-5 ⑧
```

① 这是个非常重要的参数：**它提高用于同步进程唤醒的软件时钟精度，从而尽量减少处理器在进入和退出空闲状态时所做的开销相对较高的操作**。

想深入了解进程唤醒延迟以及系统时钟频率对它的影响，推荐阅读 [Paul Herman 的文章](https://github.com/m4c/nanosleep)；文中除测试结果外，还附有基准测试源码。

为直观说明参数 `kern.timecounter.alloweddeviation` 对延迟的影响，下面是我在自己系统上的测试结果：

```sh,label=sh
# ./wakeup_latency
0.007341
0.014410
0.037370
0.037336
0.037375
0.037345
0.037356
...
# sysctl kern.timecounter.alloweddeviation=0
kern.timecounter.alloweddeviation: 5 -> 0

# ./wakeup_latency
0.000061
0.000095
0.000077
0.000093
0.000096
0.000090
0.000062
...
```

② 驱动参数 `snd_uaudio(4)` 适用于 USB 音频设备（系统检测到兼容设备时会自动加载该模块）。它定义处理时报告的数据时间范围，单位为毫秒。时间越短，数据延迟越低，但具体取值值得反复试验。

③ 数据传输延迟；除非软件（例如播放器）出于某种原因把它改成了更合适的值。

④ 虚拟播放/录音通道数。这里只关心单一音源的播放，因此禁用虚拟通道。另外，启用比特完美模式也要求将其禁用。

⑤ 启用比特完美模式并禁用虚拟通道后，系统会绕过数字信号处理（DSP）、频率变换/重采样、均衡器均衡等环节，纯净的 PCM 数据流直接送往音频终端设备。

⑥ 上述硬件规格中，音频设备是 USB DAC，在系统中显示为 `dev.pcm.5`，我们把它设为默认设备。

⑦ 音频驱动的相对音量级别参数，默认值为 45。它在比特完美模式下影响微乎其微，但在配置系统图形均衡器（equalizer）时相当重要；就配置和比特完美模式而言，其影响可以忽略不计。

⑧ 与上一条类似，也是相对音量级别参数，不过针对的是系统图形均衡器的工作（默认 +0.0dB），在比特完美模式下影响可忽略不计。关于 `dev.pcm.%d.eq_preamp` 和 `hw.snd.vpc_0db` 两个参数的详细含义，请参见 **FreeBSD 中的图形均衡器** 一节。

#### /etc/rc.conf {#etc-rc-conf}

```ini,label=ini
musicpd_enable="YES" ①
```

① 本配置用 Music Player Daemon（MPD，音乐播放器守护进程）服务器作为播放器，开机时以普通模式启动。其余配置中，我们再以实时优先级启动 `musicpd(1)`。

## 用于检查驱动、内核参数（sysctl）和音频子系统状态的 FreeBSD 命令 {#用于检查驱动、内核参数-sysctl-和音频子系统状态的-freebsd-命令}

用下面的命令可以列出已加载的内核模块，确认我们添加的组件是否已加载：

```sh,label=sh
# kldstat
```

执行结果大致如下：

```sh,label=sh
Id Refs Address                Size Name
 1   43 0xffffffff80200000  1f3c6c0 kernel
 2    1 0xffffffff8213d000     3368 sysctlbyname_improved.ko
 3    1 0xffffffff82142000     77d8 cryptodev.ko
 4    1 0xffffffff8214a000     5b18 sysctlinfo.ko
 5    1 0xffffffff82150000     3c48 mac_priority.ko
 6    1 0xffffffff82154000   5da658 zfs.ko
 7    1 0xffffffff83020000     3390 acpi_wmi.ko
 8    1 0xffffffff83024000     4250 ichsmb.ko
 9    1 0xffffffff83029000     2178 smbus.ko
10    1 0xffffffff8302c000     e5b0 snd_uaudio.ko
11    1 0xffffffff8303b000     2a68 mac_ntpd.ko
12    1 0xffffffff8303e000     3560 fdescfs.ko
13    1 0xffffffff83042000    1aec0 ext2fs.ko
```

下面的命令显示计算机上已安装的音频设备：

```sh,label=sh
# cat /dev/sndstat
```

系统检测到的音频设备示例如下：

```sh,label=sh
Installed devices:
pcm0: <Realtek ALC233 (Analog 2.0+HP/2.0)> (play/rec)
pcm1: <Realtek ALC233 (Analog)> (play/rec)
pcm2: <Intel Braswell (HDMI/DP 8ch)> (play)
pcm3: <Intel Braswell (HDMI/DP 8ch)> (play)
pcm4: <Intel Braswell (HDMI/DP 8ch)> (play)
pcm5: <Cambridge Audio Cambridge Audio USB Audio 2.0> (play) default
No devices installed from userspace.
```

内核参数 `hw.snd.verbose` 默认值为 `0`。把它调高，就能通过 ioctl 接口获得更多详细信息：

```sh,label=sh
# sysctl hw.snd.verbose=4
# cat /dev/sndstat
```

下面的命令会显示音频设备的更多细节（这里只列出相关设备）：

```sh,label=sh
...
pcm5:  on uaudio0 (1p:0v/0r:0v) default
        snddev flags=0x3e7<SIMPLEX,AUTOVCHAN,SOFTPCMVOL,BUSY,MPSAFE,REGISTERED,BITPERFECT,VPC>
        [dsp5.play.0]: spd 44100, fmt 0x00201000, flags 0x2000012c, 0x00000001, pid 1059 (musicpd)
                interrupts 45405, underruns 0, feed 45404, ready 8192
                [b:5648/2824/2|bs:8192/2048/4]
                channel flags=0x2000012c<RUNNING,TRIGGERED,SLEEPING,BUSY,BITPERFECT>
                {userland} -> feeder_root(0x00201000) -> {hardware}
...
```

用 `usbconfig(8)` 命令可以查看特定 USB 设备通信接口的状态（此处物理地址 `ugen0.3` 对应系统中的 `dev.pcm.5`）：

```sh,label=sh
# usbconfig -d ugen0.3 dump_device_desc
```

该 USB 设备的详细接口数据如下：

```sh,label=sh
ugen0.3:  at usbus0, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=ON (2mA)

  bLength = 0x0012
  bDescriptorType = 0x0001
  bcdUSB = 0x0200
  bDeviceClass = 0x00ef  <Miscellaneous device>
  bDeviceSubClass = 0x0002
  bDeviceProtocol = 0x0001
  bMaxPacketSize0 = 0x0040
  idVendor = 0x22e8
  idProduct = 0xdac2
  bcdDevice = 0x0326
  iManufacturer = 0x0001  <Cambridge Audio >
  iProduct = 0x0002  <Cambridge Audio USB Audio 2.0>
  iSerialNumber = 0x0003  <0000>
  bNumConfigurations = 0x0002
```

`sound(4)` 驱动与音频设备 PCM 驱动之间的 sysctl 接口参数：

```sh,label=sh
# sysctl hw.snd
```

结果大致如下：

```sh,label=sh
hw.snd.maxautovchans: 16
hw.snd.default_unit: 5
hw.snd.default_auto: 0
hw.snd.verbose: 0
hw.snd.vpc_mixer_bypass: 0
0hw.snd.feeder_rate_quality: 1
hw.snd.feeder_rate_round: 25
hw.snd.feeder_rate_max: 2016000
hw.snd.feeder_rate_min: 1
hw.snd.feeder_rate_polyphase_max: 183040
hw.snd.feeder_rate_presets: 100:8:0.85 100:36:0.92 100:164:0.97
hw.snd.feeder_eq_exact_rate: 0
hw.snd.feeder_eq_presets: PEQ:16000,0.2500,62,0.2500:-9,9,1.0:44100,48000,88200,96000,176400,192000
hw.snd.basename_clone: 1
hw.snd.compat_linux_mmap: 0
hw.snd.syncdelay: -1
hw.snd.usefrags: 0
hw.snd.vpc_reset: 0
hw.snd.vpc_0db: 45
hw.snd.vpc_autoreset: 1
hw.snd.timeout: 5
hw.snd.latency_profile: 1
hw.snd.latency: 0
hw.snd.report_soft_matrix: 1
hw.snd.report_soft_formats: 1
```

所选音频设备的状态及驱动数据：

```sh,label=sh
# sysctl dev.pcm.5
```

下面的输出确认了多项信息：比特完美模式确已启用（该模式的正确参数为：`dev.pcm.%d.bitperfect=1`、`dev.pcm.%d.play.vchans=0`），且当前处理的数据频率为 44098 MHz（译注：原文如此，据上下文及日志应为 44098 Hz）：

```sh,label=sh
dev.pcm.5.feedback_rate: 44098
dev.pcm.5.mode: 3
dev.pcm.5.bitperfect: 1
dev.pcm.5.buffersize: 0
dev.pcm.5.play.vchans: 0
dev.pcm.5.hwvol_mixer: vol
dev.pcm.5.hwvol_step: 5
dev.pcm.5.%iommu:
dev.pcm.5.%parent: uaudio0
dev.pcm.5.%pnpinfo:
dev.pcm.5.%location:
dev.pcm.5.%driver: pcm
dev.pcm.5.%desc: Cambridge Audio Cambridge Audio USB Audio 2.0
```

## 在 FreeBSD 中以实时模式运行 MPD 音乐播放器 {#在-freebsd-中以实时模式运行-mpd-音乐播放器}

在 **FreeBSD 与音频子系统配置** 一节中，我们已经把系统准备好，可按实时模式运行：加载了模块 `mac_priority(4)`，又通过调整 `kern.timecounter.alloweddeviation` 把进程处理延迟降到最低。用 `rtprio(1)` 命令，就能让服务器和 MPD 在系统的实时调度器中启动。不过在此之前，要先停掉开机自动启动的 `musicpd(1)` 服务：

```sh,label=sh
# service musicpd stop
# rtprio 0 musicpd /usr/local/etc/musicpd.conf
```

在 FreeBSD 中，最高实时优先级为 0。优先级编号从 0 到 RTP\_PRIO\_MAX（通常为 31），数值越低优先级越高。

要确认 MPD 服务器是否以正确的实时优先级运行，可以用 `ps` 查看进程列表，筛出 `musicpd(1)` 进程：

```sh,label=sh
# ps -o rtprio -axl | grep [m]usicpd
```

`ps` 命令的输出应类似如下：

```sh,label=sh
real:0 137 1146 1 0 -52 0 415080 214420 select I<s - 0:06.55 musicpd /usr/local/etc/musicpd.conf
```

另一种方法是用 `top(1)` 检查 `musicpd(1)` 是否已正确以实时模式启动：

```sh,label=sh
# top -p `pgrep -d "," musicpd`
```

```sh,label=sh
last pid:  1162;  load averages:  0.03,  0.07,  0.04              up 0+12:05:50  21:38:34
50 processes:  2 running, 46 sleeping, 2 waiting
CPU: 50.0% user,  0.0% nice, 50.0% system,  0.0% interrupt,  0.0% idle
Mem: 497M Active, 64M Inact, 998M Wired, 49M Buf, 2267M Free
ARC: 85M Total, 27M MFU, 55M MRU, 514K Header, 1935K Other
     66M Compressed, 153M Uncompressed, 2.32:1 Ratio
Swap: 2048M Total, 2048M Free

  PID USERNAME    THR PRI NICE   SIZE    RES STATE    C   TIME    WCPU COMMAND
 1146 mpd           8 -52   r0   605M   227M select   0   0:12   0.00% musicpd
```

## FreeBSD 中用于调试和排查 USB 音频设备的其他命令 {#freebsd-中用于调试和排查-usb-音频设备的其他命令}

```sh,label=sh
# sysctl hw.usb.debug=1
# tail -f /var/log/messages
```

```sh,label=sh
...
Jan 21 21:55:44 freebsd kernel: usbd_pipe_enter: enter
Jan 21 21:55:44 freebsd kernel: usbd_transfer_done: err=USB_ERR_NORMAL_COMPLETION
Jan 21 21:55:44 freebsd kernel: usbd_callback_wrapper_sub: xfer=0xfffffe007c950278 endpoint=0xfffff800038ad968 sts=0 alen=2816, slen=2816, afrm=64, nfrm=64
Jan 21 21:55:44 freebsd kernel: usbd_pipe_start: start
Jan 21 21:55:44 freebsd kernel: usbd_transfer_submit: xfer=0xfffffe007c950278, endpoint=0xfffff800038ad968, nframes=64, dir=write
Jan 21 21:55:44 freebsd kernel: usb_dump_endpoint: endpoint=0xfffff800038ad968 edesc=0xfffff800056d6491 isoc_next=11268 toggle_next=0 bEndpointAddress=0x01
Jan 21 21:55:44 freebsd kernel: usb_dump_queue: endpoint=0xfffff800038ad968 xfer:
Jan 21 21:55:44 freebsd kernel: usbd_pipe_enter: enter
Jan 21 21:55:44 freebsd kernel: usbd_transfer_done: err=USB_ERR_NORMAL_COMPLETION
Jan 21 21:55:44 freebsd kernel: usbd_callback_wrapper_sub: xfer=0xfffffe007c950148 endpoint=0xfffff800038ad968 sts=0 alen=2824, slen=2824, afrm=64, nfrm=64
Jan 21 21:55:44 freebsd kernel: usbd_pipe_start: start
Jan 21 21:55:44 freebsd kernel: usbd_transfer_submit: xfer=0xfffffe007c950148, endpoint=0xfffff800038ad968, nframes=64, dir=write
Jan 21 21:55:44 freebsd kernel: usb_dump_endpoint: endpoint=0xfffff800038ad968 edesc=0xfffff800056d6491 isoc_next=11332 toggle_next=0 bEndpointAddress=0x01
Jan 21 21:55:44 freebsd kernel: usb_dump_queue: endpoint=0xfffff800038ad968 xfer:
...
```

```sh,label=sh
# sysctl hw.usb.uaudio.debug=1
# tail -f /var/log/messages
```

```sh,label=sh
...
Jan 21 21:53:43 freebsd kernel: uaudio_chan_play_sync_callback: Value = 0x00058330
Jan 21 21:53:43 freebsd kernel: uaudio_chan_play_sync_callback: Comparing 44099 Hz :: 44100 Hz
Jan 21 21:53:44 freebsd kernel: uaudio_chan_play_sync_callback: Value = 0x00058330
Jan 21 21:53:44 freebsd kernel: uaudio_chan_play_sync_callback: Comparing 44099 Hz :: 44100 Hz
Jan 21 21:53:45 freebsd kernel: uaudio_chan_play_sync_callback: Value = 0x00058330
Jan 21 21:53:45 freebsd kernel: uaudio_chan_play_sync_callback: Comparing 44099 Hz :: 44100 Hz
Jan 21 21:53:46 freebsd kernel: uaudio_chan_play_sync_callback: Value = 0x00058330
Jan 21 21:53:46 freebsd kernel: uaudio_chan_play_sync_callback: Comparing 44099 Hz :: 44100 Hz
Jan 21 21:53:47 freebsd kernel: uaudio_chan_play_sync_callback: Value = 0x00058330
Jan 21 21:53:47 freebsd kernel: uaudio_chan_play_sync_callback: Comparing 44099 Hz :: 44100 Hz
Jan 21 21:53:48 freebsd kernel: uaudio_chan_play_sync_callback: Value = 0x00058330
Jan 21 21:53:48 freebsd kernel: uaudio_chan_play_sync_callback: Comparing 44099 Hz :: 44100 Hz
...
```


## FreeBSD 中的图形均衡器 {#freebsd-中的图形均衡器}

FreeBSD 的声音驱动（`sound(4)`）内置了一款简单的软件图形均衡器（equalizer），可实时调节低音和高音。内核默认按 62 Hz 和 16 kHz 两个频率进行调节；编译内核时指定其他参数即可更改。要启用均衡器，在文件 `/boot/loader.conf` 中设置 `hint.pcm.%d.eq` 参数（设置后需重启系统）：

```sh,label=sh
#/boot/loader.conf
...
hint.pcm.5.eq=1
```

启用 `hint.pcm.%d.eq` 后，混音器应用中会多出低音和高音调节控件。可以用图形界面程序 `mixertui(1)` 或系统命令 `mixer(1)` 来设置，例如：

```sh,label=sh
mixer -f /dev/mixer5 vol=0.75 pcm=0.75 bass=0.82 treble=0.76
```

系统会回显所设数值及其状态：

```sh,label=sh
vol.volume: 0.75:0.75 -> 0.75:0.75
pcm.volume: 0.75:0.75 -> 0.75:0.75
bass.volume: 0.82:0.82 -> 0.82:0.82
treble.volume: 0.76:0.76 -> 0.76:0.76
pcm5:mixer:  on uaudio0 (play)
    vol       = 0.75:0.75     pbk
    bass      = 0.82:0.82     pbk
    treble    = 0.76:0.76     pbk
    pcm       = 0.75:0.75     pbk
```

<img width="738" height="410" alt="image" src="https://github.com/user-attachments/assets/136a312d-a4be-486d-a70f-df5f748a8c2d" />


启用并调节图形均衡器参数，显然会干预音频信号。因此，**均衡器一旦开启，音频驱动就会自动关闭比特完美模式**：

```sh,label=sh
# sysctl dev.pcm.5 | grep bitperfect
```

结果：

```sh,label=sh
dev.pcm.5.bitperfect: 0
```

>音频均衡可能引入失真，也有劣化音质的风险，过度使用尤其如此。为防止这种情况，FreeBSD 声音驱动提供了两个参数：`hw.snd.vpc_0db` 和 `dev.pcm.%d.eq_preamp`（官方文档尚未详细说明）。这两个参数分别为声卡驱动和均衡器设定相对的“零”音量电平，一般来说，能让均衡运算有更大的余量，避免失真：
>
>- `hw.snd.vpc_0db` —— 默认启用，值为 `45`。增大该值（即降低音量电平），可为均衡校正后处理的频率留出更大的范围。
>- `dev.pcm.%d.eq_preamp` —— 默认值为 `0`，范围为 -9 dB 至 +9 dB。例如设为 `-5`，就是先把整个音频流衰减 5 dB（相对于最大增益），之后的放大都以这一点（0 dB）为基准。听感音量因此变小，但如上所述，能更好地补偿均衡放大某些频率而产生的失真。
>
>这两个参数最好交替使用，一般写入文件 `/etc/sysctl.conf`，也可以在运行时直接设置。

示例：

```sh,label=sh
# sysctl hw.snd.vpc_0db=80
```

```sh,label=sh
hw.snd.vpc_0db: 45 -> 80
```

```sh,label=sh
# sysctl dev.pcm.5.eq_preamp=-5
```

```sh,label=sh
dev.pcm.5.eq_preamp: +0.0dB -> -5.0dB
```

## 高品质均衡器——FFmpeg 滤镜 {#高品质均衡器——ffmpeg-滤镜}

在发烧友圈里，是否使用音频均衡器一向众说纷纭。纯粹派主张尽可能自然地还原声音，不做任何修饰；实用派则建议使用图形均衡器，按个人喜好、房间声学条件来调音，或补偿音响设备的缺陷。

也可以折中：适度使用均衡器，在自然音质与个性化调音之间寻找平衡。合适的图形均衡器能在不明显失真的前提下提升听感。

[FFmpeg 项目](https://ffmpeg.org/)的 [libavfilter](https://ffmpeg.org/ffmpeg-filters.html) 库就提供了这样出色的高级滤镜。我们可以在 MPD 播放器中轻松用上它们，FFmpeg 同时充当信号解码器。FreeBSD ports 仓库中的 MPD 已内置 libavfilter，Debian 12 则需从 `backports` 仓库更新 MPD 才能支持。

当然，用均衡器就谈不上完全的比特完美模式；不过在本配置中，比特完美信号会在数据链中送入 FFmpeg 解码器，再经 libavfilter 送到 DAC 设备或声卡。**这类图形均衡器的音质，远胜 FreeBSD `sound(4)` 驱动实现的系统均衡器，以及 Linux 的 `alsaequal` 插件。**

在 FreeBSD 和 Linux 上启用 FFmpeg 滤镜之前，也别忘了先关闭系统均衡器。

## 使用 FFmpeg 滤镜配置 MPD {#使用-ffmpeg-滤镜配置-mpd}

用 FFmpeg 及其 libavfilter 库充当 MPD 播放器的图形均衡器时，我们主要关注以下滤镜：[bass](https://ffmpeg.org/ffmpeg-filters.html#bass_002c-lowshelf)、[treble](https://ffmpeg.org/ffmpeg-filters.html#treble_002c-highshelf) 和 [anequalizer](https://ffmpeg.org/ffmpeg-filters.html#anequalizer)。这样，不仅 FreeBSD，Linux 上也能实现高品质的软件均衡器。此外，FFmpeg 滤镜在基于 MPD 的流媒体系统中同样好用。

启用滤镜时，在 MPD 配置文件 `musicpd.conf` 中新增 `filter {}` 区块，在其中定义滤镜（可定义多个），再在 `audio_output {}` 区块中引用该滤镜。同时要确保 `mixer_type` 和 `replay_gain_handler` 两个参数适合比特完美模式。系统配置则仍沿用 **FreeBSD 与音频子系统配置** 一节所述的方案。

### FFmpeg —— bass 与 treble 滤镜示例 {#ffmpeg-——-bass-与-treble-滤镜示例}

下面的示例组合了 `bass` 和 `treble` 滤镜：

```sh,label=sh
filter {
  plugin "ffmpeg"
  name "equalizer"
  graph "bass=f=62:t=h:w=120:g=10:n=1:r=f64, treble=f=16000:t=h:width=8000:g=2:n=1:r=f64"
}

audio_output {
  type "oss"
  name "OSS"
  mixer_type "hardware"
  replay_gain_handler "none"
  filters "equalizer"
}
```

滤镜说明：

- `bass` —— 以 120 Hz 带宽在 62 Hz 处提升 10 个点，采用针对 64 位数据的浮点精度运算；
- `treble` —— 以 8 kHz 带宽在 16 kHz 处提升 3 个点，同样采用针对 64 位数据的浮点精度运算。

>这两个滤镜中，`n` 参数非常重要，它负责对信号做归一化。简单来说，`n` 会实时自动降低信号振幅（音量），为运算留出更大范围，从而避免失真和杂音。

基于上述滤波器的频率响应可视化：

<img width="768" height="222" alt="image" src="https://github.com/user-attachments/assets/b900cbcc-342b-48dd-a894-94477074c4fc" />


### FFmpeg – 滤镜 anequalizer {#ffmpeg-–-滤镜-anequalizer}

FFmpeg 库中还有一个值得注意的滤镜：`anequalizer`。它是多通道参数均衡器，基于切比雪夫（Chebyshev）和巴特沃斯（Butterworth）模拟滤波器（通带内信号失真较小，因此推荐用于音频）。`anequalizer` 滤镜的系数可按中心频率、峰值增益、带宽和带宽增益计算。

上述用 `anequalizer` 为 MPD 构建 `bass` 和 `treble` 滤波器的特性，其定义如下：

```sh,label=sh
filter {
    plugin "ffmpeg"
    name "equalizer"
    graph "anequalizer=c0 f=62 w=120 g=10 t=0|c1 f=62 w=120 g=10 t=0|c0 f=16000 w=8000 g=2 t=0|c1 f=16000 w=8000 g=2 t=0"
}
```

正如所见，用 `anequalizer` 滤镜几乎可以构建任意图形均衡器的特性。但有一点要注意：它没有对处理后信号做归一化的选项，无法消除滤波处理带来的失真。`g` 参数增益刚到 3，这种失真就能听出来。`hw.snd.vpc_0db` 之类的音频驱动参数在这里不管用，因为驱动是在滤波之后才降低信号振幅的。唯一的办法是使用 MPD 的软件音量混合器。设为 40% 时，即使 `g=10` 也听不到失真，不过这并不是获得理想音质的最佳方式。

在 MPD 中设置 `mixer_type` 参数，即可启用软件音量混合器：

```ini,label=ini
mixer_type "software"
```

### 设计 anequalizer 滤镜的特性 {#设计-anequalizer-滤镜的特性}

用 [Intona fima 的 DSP 编辑器](https://intona.eu/lpi/index.html)，可以设计和可视化 `anequalizer` 滤镜的特性曲线及其参数。

下面这个滤镜定义的等效表达：

```sh,label=sh
graph "anequalizer=c0 f=62 w=120 g=10 t=0|c1 f=62 w=120 g=10 t=0|c0 f=16000 w=8000 g=2 t=0|c1 f=16000 w=8000 g=2 t=0"
```

在 DSP 应用中对应为：

```sh,label=sh
peq 62Hz q0.51 10dB
peq 16kHz q2 3dB
```

定义中给出的 `w` 参数，与 `q` 参数（[Q 因子](https://en.wikipedia.org/wiki/Q_factor)）的对应关系如下：

```math,label=math
\left. q = \frac{f}{w}\Longrightarrow w = \frac{f}{q} \right.
```


不妨按自己的喜好设计一款图形均衡器。

## 总结 {#总结}

本文介绍了如何配置 FreeBSD 系统及其音频子系统以获得最佳音质，也讨论了音频处理架构的几个方面：FreeBSD 的实时调度器、比特完美信号模式，以及如何启用并正确配置系统均衡器以提升音频处理质量。最后，我演示了如何在 MPD 播放器中使用 FFmpeg 滤镜实现高品质的图形均衡器（这一部分也推荐 Linux 用户阅读）。音频链路的最后一段和最终音质，更多取决于硬件规格：声卡、DAC、耳机、功放、音箱等。所以可以说，音频的冒险才刚刚重新开始 😉

我还推荐我的下一篇文章：**[FreeBSD audio diagnostics and optimization](https://m4c.pl/blog/freebsd-audio-diagnostics-and-optimization/)**，它是一份全面的指南，尤其适合以比特完美模式和实时方式运行的 USB DAC 设备与音乐接口。文中对音响系统分析与校准的实用解决方案做了扎实的记录。

译注：以下更新节来自原文后续版本。

### 更新（2026 年 1 月 29 日） {#更新-2026-年-1-月-29-日}

我推荐 Christos Margiolis 在季刊“FreeBSD Journal”上发表的 **[Vox FreeBSD: How Sound Works](https://freebsdfoundation.org/our-work/journal/browser-based-edition/freebsd-15-0/vox-freebsd-how-sound-works/)** 一文：它全面讨论了 FreeBSD 的声音子系统架构——从 1993 年 VoxWare 驱动的历史，到 sound(4) 架构与 OSS API，再到虚拟通道实现、音频处理和比特完美支持的细节。文中还介绍了 FreeBSD 15.0 的最新改进，包括 USB 音频设备的热插拔、对 qqueue(2) 的支持，以及 sndctl(8)、mixer(8) 和 virtual_oss(8) 等工具，并展望了将这套系统用于音乐制作的前景。

---

作者简介：我叫 Marcin Szewczyk-Wilgan，是一名全栈设计师，专业从事排版、出版设计和视觉传播。作为认证的 UX 设计师，我还基于 WordPress 和 Woocommerce 制作易用、排名靠前的网站和网店。此外，我管理 Linux 和 FreeBSD 系统，主要负责主机托管、数据存储、备份和安全。联系邮箱：contact@m4c.pl。
