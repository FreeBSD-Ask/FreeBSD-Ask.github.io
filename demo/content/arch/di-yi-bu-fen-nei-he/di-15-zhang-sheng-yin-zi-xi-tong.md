+++
title = "第 15 章 声音子系统"
template = "page.html"
weight = 21
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-15-zhang-sheng-yin-zi-xi-tong.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-15-zhang-sheng-yin-zi-xi-tong"
edit_path = "di-yi-bu-fen-nei-he/di-15-zhang-sheng-yin-zi-xi-tong.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 14 章 Newbus", path = "@/arch/di-yi-bu-fen-nei-he/di-14-zhang-newbus.md" }
next = { title = "第 16 章 PC 卡", path = "@/arch/di-yi-bu-fen-nei-he/di-16-zhang-pc-ka.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 15 章 声音子系统\n第 15 章 声音子系统 { 第 15 章 声音子系统} 15.1. 介绍 { 15 1 介绍} FreeBSD 的声音子系统把通用的声音处理问题与设备特定问题清晰地区分开来。这使为新硬件添加支持更容易。 pcm(4) 框架是声音子系统的核心部分。它主要实现以下要素： 面向数字声音和混音器功能的系统调用接口（read、write、ioctl）。ioctl 命令集兼容传统的 OSS 或 Voxware 接口，使常见多媒体应用程序无需修改即可移植。 处理声音数据的通用代码（格式转换、虚拟通道）。 面向硬件特定音频接口模块的统一软件接口。 对某些常见硬件接口（ac97）的额外支持，或共享的硬件特定代码（例如 ISA DMA 例程）。 对特定声卡的支持由硬件特定驱动程序实现，它们提供通道和混音器接口，接入通用的 pcm 代码。 在本章中， pcm 一词指声音驱动程序中核心的、通用的部分，与硬件特定的模块相对。 打算编写驱动程序的人当然会想从现有模块入手，把代码作为最终参考。但是，虽然声音代码漂亮而整洁，它大多缺少注释。本文档试图概述框架接口，并回答在改编现有代码时可能出现的一些问题。 作为从可用示例入手的替代或补充，你可以在 找到一个带注释的驱动程序模板。 15.2. 文件 { 15 2 文件} 所有相关代码位于 /usr/src/sys/dev/sound/ ，公共 ioctl 接口定义\n第 15 章 声音子系统 {#第-15-章-声音子系统}\n15.1. 介绍 {#_15-1-介绍}\n15.2. 文件 {#_15-2-文件}\n15.3. 探测、连接等 {#_15-3-探测、连接等}\n15.4. 接口 {#_15-4-接口}\n15.4.1. CHANNEL 接口 {#_15-4-1-channel-接口}\n15.4.1.1. 函数参数的通用说明 {#_15-4-1-1-函数参数的通用说明}\n15.4.1.2. 数据传输操作概述 {#_15-4-1-2-数据传输操作概述}\n15.4.1.3. channel_init {#_15-4-1-3-channel-init}\n15.4.1.4. channel_setformat {#_15-4-1-4-channel-setformat}\n15.4.1.5. channel_setspeed {#_15-4-1-5-channel-setspeed}\n15.4.1.6. channel_setblocksize {#_15-4-1-6-channel-setblocksize}\n15.4.1.7. channel_trigger {#_15-4-1-7-channel-trigger}\n15.4.1.8. channel_getptr {#_15-4-1-8-channel-getptr}\n15.4.1.9. channel_free {#_15-4-1-9-channel-free}\n15.4.1.10. channel_getcaps {#_15-4-1-10-channel-getcaps}\n15.4.1.11. 更多函数 {#_15-4-1-11-更多函数}\n15.4.2. MIXER 接口 {#_15-4-2-mixer-接口}\n15.4.2.1. mixer_init {#_15-4-2-1-mixer-init}\n15.4.2.2. mixer_set {#_15-4-2-2-mixer-set}\n15.4.2.3. mixer_setrecsrc {#_15-4-2-3-mixer-setrecsrc}\n15.4.2.4. mixer_uninit、mixer_reinit {#_15-4-2-4-mixer-uninit、mixer-reinit}\n15.4.3. AC97 接口 {#_15-4-3-ac97-接口}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 15 章 声音子系统 {#第-15-章-声音子系统}

## 15.1. 介绍 {#_15-1-介绍}

FreeBSD 的声音子系统把通用的声音处理问题与设备特定问题清晰地区分开来。这使为新硬件添加支持更容易。

[pcm(4)](https://man.freebsd.org/cgi/man.cgi?query=pcm&sektion=4&format=html) 框架是声音子系统的核心部分。它主要实现以下要素：

* 面向数字声音和混音器功能的系统调用接口（read、write、ioctl）。ioctl 命令集兼容传统的 *OSS* 或 *Voxware* 接口，使常见多媒体应用程序无需修改即可移植。
* 处理声音数据的通用代码（格式转换、虚拟通道）。
* 面向硬件特定音频接口模块的统一软件接口。
* 对某些常见硬件接口（ac97）的额外支持，或共享的硬件特定代码（例如 ISA DMA 例程）。

对特定声卡的支持由硬件特定驱动程序实现，它们提供通道和混音器接口，接入通用的 **pcm** 代码。

在本章中，**pcm** 一词指声音驱动程序中核心的、通用的部分，与硬件特定的模块相对。

打算编写驱动程序的人当然会想从现有模块入手，把代码作为最终参考。但是，虽然声音代码漂亮而整洁，它大多缺少注释。本文档试图概述框架接口，并回答在改编现有代码时可能出现的一些问题。

作为从可用示例入手的替代或补充，你可以在 <https://people.FreeBSD.org/~cg/template.c> 找到一个带注释的驱动程序模板。

## 15.2. 文件 {#_15-2-文件}

所有相关代码位于 **/usr/src/sys/dev/sound/**，公共 ioctl 接口定义除外，它们位于 **/usr/src/sys/sys/soundcard.h**。

在 **/usr/src/sys/dev/sound/** 下，**pcm/** 目录存放核心代码，而 **pci/**、**isa/** 和 **usb/** 目录分别存放 PCI 和 ISA 板卡以及 USB 音频设备的驱动程序。

## 15.3. 探测、连接等 {#_15-3-探测、连接等}

声音驱动程序的探测和连接方式与任何硬件驱动模块几乎相同。你可能想查看手册中关于 ISA 或 PCI 的专门章节以获取更多信息。

不过，声音驱动程序在有些方面不同：

* 它们把自身声明为 **pcm** 类设备，并使用 `struct snddev_info` 作为设备私有结构：

```c,label=c
            static driver_t xxx_driver = {
                "pcm",
                xxx_methods,
                sizeof(struct snddev_info)
            };

            DRIVER_MODULE(snd_xxxpci, pci, xxx_driver, pcm_devclass, 0, 0);
            MODULE_DEPEND(snd_xxxpci, snd_pcm, PCM_MINVER, PCM_PREFVER,PCM_MAXVER);
```

  大多数声音驱动程序需要存储关于其设备的额外私有信息。私有数据结构通常在 attach 例程中分配。其地址通过调用 `pcm_register()` 和 `mixer_init()` 传给 **pcm**。**pcm** 之后会在调用声音驱动程序接口时把这个地址作为参数传回。
* 声音驱动程序的 attach 例程应通过调用 `mixer_init()` 向 **pcm** 声明其 MIXER 或 AC97 接口。对于 MIXER 接口，这又会引起对 `xxxmixer_init()` 的调用。
* 声音驱动程序的 attach 例程通过调用 `pcm_register(dev, sc, nplay, nrec)` 向 **pcm** 声明其总体 CHANNEL 配置，其中 `sc` 是设备数据结构的地址，用于 **pcm** 以后的调用，`nplay` 和 `nrec` 分别是播放和录音通道数。
* 声音驱动程序的 attach 例程通过调用 `pcm_addchan()` 声明其每个通道对象。这在 **pcm** 中建立通道粘合，并引起对 `xxxchannel_init()` 的调用。
* 声音驱动程序的 detach 例程应在释放资源之前调用 `pcm_unregister()`。

处理非 PnP 设备有两种可能的方法：

* 使用 `device_identify()` 方法（示例：**sound/isa/es1888.c**）。`device_identify()` 方法在已知地址探测硬件，如果找到受支持的设备，就创建一个新的 pcm 设备，然后传递给 probe/attach。
* 使用带适当 pcm 设备提示的自定义内核配置（示例：**sound/isa/mss.c**）。

**pcm** 驱动程序应实现 `device_suspend`、`device_resume` 和 `device_shutdown` 例程，以便电源管理和模块卸载正常工作。

## 15.4. 接口 {#_15-4-接口}

**pcm** 核心与声音驱动程序之间的接口以内核对象（Kobj）的形式定义。

声音驱动程序通常提供两个主要接口：*CHANNEL*，以及 *MIXER* 或 *AC97* 之一。

*AC97* 接口是非常小的硬件访问（寄存器读写）接口，由带有 AC97 编解码器的硬件的驱动程序实现。在这种情况下，实际的 MIXER 接口由 **pcm** 中的共享 AC97 代码提供。

### 15.4.1. CHANNEL 接口 {#_15-4-1-channel-接口}

#### 15.4.1.1. 函数参数的通用说明 {#_15-4-1-1-函数参数的通用说明}

声音驱动程序通常有一个私有数据结构来描述其设备，并为其支持的每个播放和录音数据通道各有一个结构。

对于所有 CHANNEL 接口函数，第一个参数是不透明指针。

第二个参数是指向私有通道数据结构的指针，但 `channel_init()` 例外，它有一个指向私有设备结构的指针（并返回通道指针供 **pcm** 以后使用）。

#### 15.4.1.2. 数据传输操作概述 {#_15-4-1-2-数据传输操作概述}

对于声音数据传输，**pcm** 核心与声音驱动程序通过一个共享内存区域通信，该区域由 `struct snd_dbuf` 描述。

`struct snd_dbuf` 是 **pcm** 私有的，声音驱动程序通过调用访问器函数（`sndbuf_getxxx()`）获取感兴趣的值。

共享内存区域的大小为 `sndbuf_getsize()`，划分为 `sndbuf_getblksz()` 字节的固定大小块。

播放时，一般传输机制如下（录音时反过来理解）：

* **pcm** 先填满缓冲区，然后以 PCMTRIG_START 参数调用声音驱动程序的 `xxxchannel_trigger()` 函数。
* 声音驱动程序随后安排以 `sndbuf_getblksz()` 字节为块，反复把整个内存区域（`sndbuf_getbuf()`、`sndbuf_getsize()`）传输到设备。每传输完一块，它回调 **pcm** 的 `chn_intr()` 函数（这通常发生在中断时）。
* `chn_intr()` 安排把新数据复制到已传输给设备（现已空闲）的区域，并对 `snd_dbuf` 结构做适当更新。

#### 15.4.1.3. channel_init {#_15-4-1-3-channel-init}

调用 `xxxchannel_init()` 来初始化每个播放或录音通道。这些调用从声音驱动程序的 attach 例程发起。（参见探测与连接一节。）

```c,label=c
          static void *
          xxxchannel_init(kobj_t obj, void *data,
             struct snd_dbuf *b, struct pcm_channel *c, int dir) ①
          {
              struct xxx_info *sc = data;
              struct xxx_chinfo *ch;
               ...
              return ch; ②
           }
```

* ① `b` 是通道 `struct snd_dbuf` 的地址。应在函数中调用 `sndbuf_alloc()` 初始化它。使用的缓冲区大小通常是设备“典型”单位传输大小的较小倍数。`c` 是 **pcm** 通道控制结构指针。这是一个不透明对象。函数应把它存储在本地通道结构中，以便以后调用 **pcm** 时使用（即 `chn_intr(c)`）。`dir` 表示通道方向（`PCMDIR_PLAY` 或 `PCMDIR_REC`）。
* ② 函数应返回指向用于控制该通道的私有区域的指针。其他通道接口调用会把它作为参数传入。

#### 15.4.1.4. channel_setformat {#_15-4-1-4-channel-setformat}

`xxxchannel_setformat()` 应为指定通道按指定的声音格式设置硬件。

```c,label=c
          static int
          xxxchannel_setformat(kobj_t obj, void *data, u_int32_t format) ①
          {
              struct xxx_chinfo *ch = data;
               ...
              return 0;
           }
```

* ① `format` 以 `AFMT_XXX` 值指定（**soundcard.h**）。

#### 15.4.1.5. channel_setspeed {#_15-4-1-5-channel-setspeed}

`xxxchannel_setspeed()` 为指定的采样速度设置通道硬件，并返回可能调整后的速度。

```c,label=c
          static int
          xxxchannel_setspeed(kobj_t obj, void *data, u_int32_t speed)
          {
              struct xxx_chinfo *ch = data;
               ...
              return speed;
           }
```

#### 15.4.1.6. channel_setblocksize {#_15-4-1-6-channel-setblocksize}

`xxxchannel_setblocksize()` 设置块大小，即 **pcm** 与声音驱动程序之间、以及声音驱动程序与设备之间单位事务的大小。通常这是发生一次中断前传输的字节数。传输期间，声音驱动程序每传输完这么多字节就应调用 **pcm** 的 `chn_intr()`。

大多数声音驱动程序在此处只是记下块大小，供实际开始传输时使用。

```c,label=c
          static int
          xxxchannel_setblocksize(kobj_t obj, void *data, u_int32_t blocksize)
          {
              struct xxx_chinfo *ch = data;
                ...
              return blocksize; ①
           }
```

* ① 函数返回可能调整后的块大小。如果块大小确实更改，则应调用 `sndbuf_resize()` 来调整缓冲区。

#### 15.4.1.7. channel_trigger {#_15-4-1-7-channel-trigger}

**pcm** 调用 `xxxchannel_trigger()` 以控制驱动程序中的数据传输操作。

```c,label=c
          static int
          xxxchannel_trigger(kobj_t obj, void *data, int go) ①
          {
              struct xxx_chinfo *ch = data;
               ...
              return 0;
           }
```

* ① `go` 定义当前调用的操作。可能的值为：

> **注意**
>
> 如果驱动程序使用 ISA DMA，应该在对设备执行操作之前调用 `sndbuf_isadma()`，它会处理 DMA 芯片的相关操作。

#### 15.4.1.8. channel_getptr {#_15-4-1-8-channel-getptr}

`xxxchannel_getptr()` 返回传输缓冲区中的当前偏移量。通常这由 `chn_intr()` 调用，**pcm** 借此知道可以在哪里传输新数据。

#### 15.4.1.9. channel_free {#_15-4-1-9-channel-free}

`xxxchannel_free()` 用于释放通道资源，例如在卸载驱动程序时；如果通道数据结构是动态分配的，或缓冲区分配没有使用 `sndbuf_alloc()`，则应实现它。

#### 15.4.1.10. channel_getcaps {#_15-4-1-10-channel-getcaps}

```c,label=c
          struct pcmchan_caps *
          xxxchannel_getcaps(kobj_t obj, void *data)
          {
              return &xxx_caps; ①
           }
```

* ① 该例程返回指向（通常是静态定义的）`pcmchan_caps` 结构的指针（定义在 **sound/pcm/channel.h**）。该结构保存最小和最大采样频率以及可接受的声音格式。可以参考任何声音驱动程序中的示例。

#### 15.4.1.11. 更多函数 {#_15-4-1-11-更多函数}

`channel_reset()`、`channel_resetdone()` 和 `channel_notify()` 用于特殊目的，未经 FreeBSD 多媒体邮件列表讨论，不应在驱动程序中实现。

`channel_setdir()` 已弃用。

### 15.4.2. MIXER 接口 {#_15-4-2-mixer-接口}

#### 15.4.2.1. mixer_init {#_15-4-2-1-mixer-init}

`xxxmixer_init()` 初始化硬件，并告诉 **pcm** 有哪些混音器设备可用于播放和录音。

```c,label=c
          static int
          xxxmixer_init(struct snd_mixer *m)
          {
              struct xxx_info   *sc = mix_getdevinfo(m);
              u_int32_t v;

              [初始化硬件]

              [为播放混音器设置 v 中相应的位] ①
              mix_setdevs(m, v);
              [为录音混音器设置 v 中相应的位]
              mix_setrecdevs(m, v)

              return 0;
          }
```

* ① 在整数值中设置位，并调用 `mix_setdevs()` 和 `mix_setrecdevs()` 告诉 **pcm** 存在哪些设备。

混音器位定义可以在 **soundcard.h** 中找到（`SOUND_MASK_XXX` 值和 `SOUND_MIXER_XXX` 位移）。

#### 15.4.2.2. mixer_set {#_15-4-2-2-mixer-set}

`xxxmixer_set()` 设置一个混音器设备的音量级别。

```c,label=c
          static int
          xxxmixer_set(struct snd_mixer *m, unsigned dev,
                           unsigned left, unsigned right) ①
          {
              struct sc_info *sc = mix_getdevinfo(m);
              [设置音量级别]
              return left | (right << 8); ②
          }
```

* ① 设备以 `SOUND_MIXER_XXX` 值指定。音量值在 [0-100] 范围内指定。值为零应使设备静音。
* ② 由于硬件级别很可能与输入标度不匹配，且会发生一些舍入，该例程返回实际级别值（0-100 范围内），如上所示。

#### 15.4.2.3. mixer_setrecsrc {#_15-4-2-3-mixer-setrecsrc}

`xxxmixer_setrecsrc()` 设置录音源设备。

```c,label=c
          static int
          xxxmixer_setrecsrc(struct snd_mixer *m, u_int32_t src) ①
          {
              struct xxx_info *sc = mix_getdevinfo(m);

              [在 src 中查找非零位，设置硬件]

              [更新 src 以反映实际操作]
              return src; ②
           }
```

* ① 期望的录音设备以位字段指定。
* ② 返回实际设置为录音的设备。有些驱动程序只能设置一个录音设备。如果发生错误，函数应返回 -1。

#### 15.4.2.4. mixer_uninit、mixer_reinit {#_15-4-2-4-mixer-uninit、mixer-reinit}

`xxxmixer_uninit()` 应确保所有声音被静音，并在可能的情况下关闭混音器硬件电源。

`xxxmixer_reinit()` 应确保混音器硬件已上电，并恢复不受 `mixer_set()` 或 `mixer_setrecsrc()` 控制的任何设置。

### 15.4.3. AC97 接口 {#_15-4-3-ac97-接口}

*AC97* 接口由带有 AC97 编解码器的驱动程序实现。它只有三个方法：

* `xxxac97_init()` 返回找到的 ac97 编解码器数量。
* `ac97_read()` 和 `ac97_write()` 读取或写入指定的寄存器。

**pcm** 中的 AC97 代码使用 *AC97* 接口执行更高层的操作。示例可参见 **sound/pci/maestro3.c** 或 **sound/pci/** 下的许多其他文件。
