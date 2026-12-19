+++
title = "服务之力：FreeBSD 电源管理"
template = "page.html"
weight = 23
date = 2026-12-18T00:41:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/the-power-to-serve-freebsd-power-management.md"
nav_key = "articles/2025-01/the-power-to-serve-freebsd-power-management"
edit_path = "2025-01/the-power-to-serve-freebsd-power-management.md"
updated = "2026-12-18T00:41:12+08:00"
prev = { title = "不为人知的 pkg(8) 功能", path = "@/articles/2025-01/less-known-pkg8-features.md" }
next = { title = "我的 FreeBSD 故事", path = "@/articles/2025-01/my-freebsd-story.md" }
font_preload = [5, 6, 7, 9, 13, 16, 17, 27, 28, 29, 30, 32, 166, 257]
critical_text = "服务之力：FreeBSD 电源管理\n服务之力：FreeBSD 电源管理 { 服务之力 freebsd 电源管理} 原文：The Power to Serve – FreeBSD Power Management 2018/11 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 “The Power to Serve（服务之力）”是 FreeBSD 操作系统的格言，也正合本文的主题。十年前（是的，光阴荏苒），我甚至做了一张印着这句格言的壁纸，现在还挂在 DeviatArt 页面上。 是时候写一篇谈 FreeBSD 电源管理特性的文章了。内容也适用于 FreeBSD 桌面 系列，但不限于此。常见的说法似乎是 FreeBSD 太偏向服务器，根本没有电源管理机制。事实恰恰相反。在台式机和服务器上，电源管理没那么重要（不过在台式机上仍能省点电费），但在笔记本上，正确配置电源管理非常值得，能延长电池续航，也能让机器运行得更安静。 我写这篇文章，是因为 FreeBSD 手册 的 11.13. Power and Resource Management 章节并未涵盖所有这些信息。 FreeBSD on Laptops 文章的 4. Power Management 部分出自 FreeBSD 10.1 RELEASE 那个远古年代。FreeBSD Wiki 页面上也有一些信息，但部分已经过时。 FreeBSD 在电源管理领域有许多机制： 关闭没\n服务之力：FreeBSD 电源管理 {#服务之力-freebsd-电源管理}\n信息 {#信息}\n电池 {#电池}\n电池损耗 {#电池损耗}\nCPU {#cpu}\nlscpu(1) {#lscpu-1}\npkg install lscpu\nkldload cpuctl\nlscpu\ndmesg(8) {#dmesg-8}\nCPU 调频 {#cpu-调频}\npowerd(8) {#powerd-8}\npowerdxx(8) {#powerdxx-8}\npkg install powerdxx\nC 状态 {#c-状态}\nCPU 睿频 {#cpu-睿频}\nsysctl dev.cpu.0.freq=2501/35000\nsysctl dev.cpu.0.freq=2501\nUSB 设备 {#usb-设备}\nusbconfig -u 1 -a 1 power_save\nPOWER SAVE USB DEVICES\nSATA/AHCI 电源管理 {#sata-ahci-电源管理}\nAHCI POWER MANAGEMENT FOR EVERY USED CHANNEL (ahcich 0-7)\n无驱动的设备 {#无驱动的设备}\nPOWER OFF DEVICES WITHOUT ATTACHED DRIVER\nNvidia Optimus {#nvidia-optimus}\nmkdir /root/bin\ncd /root/bin\nfetch https://people.freebsd.org/~xmj/turn_off_gpu.sh\npkg install acpi_call\nkldload acpi_call\nchmod +x /root/bin/turn_off_gpu.sh\n/root/bin/turn_off_gpu.sh\nDISABLE NVIDIA CARD\n挂起与恢复 {#挂起与恢复}\nzzz\nacpiconf -s 3\nkldload acpi_ibm\nACPI/IBM/FAN\n网卡 {#网卡}\nifconfig wlan0 powersave\n厂商工具 {#厂商工具}\npkg install powermon\nkldload cpuctl\npowermon\nDTrace {#dtrace}\npkg install dtrace-toolkit\n/usr/local/share/dtrace-toolkit/execsnoop \n其他 {#其他}\nZFS {#zfs}\n应用程序 {#应用程序}\n硬件 {#硬件}\n更新 1 – 显卡节能 {#更新-1-–-显卡节能}\n使用 graphics/drm-kmod 包的 INTEL DRM（新）\n启动时跳过不必要的模式设置\n使用信号量进行环间同步\n启用渲染 C 状态 6 节能\n启用显示 C 状态节能\n启用帧缓冲压缩以节能\n使用 graphics/drm-kmod 包的 INTEL DRM（旧）\n更新 2 – AMD CPU 温度 {#更新-2-–-amd-cpu-温度}\n更新 3 – Suspend/Resume 提示 {#更新-3-–-suspend-resume-提示}\n更新 4 – Intel Speed Shift {#更新-4-–-intel-speed-shift}\nINTEL/SPEED/SHIFT\n更新 5 – Intel CPU 功耗包络 {#更新-5-–-intel-cpu-功耗包络}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 服务之力：FreeBSD 电源管理 {#服务之力-freebsd-电源管理}

- 原文：[The Power to Serve – FreeBSD Power Management](https://vermaden.wordpress.com/2018/11/28/the-power-to-serve-freebsd-power-management/)
- 2018/11
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗

“The Power to Serve（服务之力）”是 FreeBSD 操作系统的格言，也正合本文的主题。十年前（是的，光阴荏苒），我甚至做了一张印着这句格言的壁纸，现在还挂在 DeviatArt 页面上。

![](https://vermaden.wordpress.com/wp-content/uploads/2018/11/freebsd_the_power_to_serve_small1.jpg?w=960)

是时候写一篇谈 FreeBSD 电源管理特性的文章了。内容也适用于 *FreeBSD 桌面* 系列，但不限于此。常见的说法似乎是 FreeBSD 太偏向服务器，根本没有电源管理机制。事实恰恰相反。在台式机和服务器上，电源管理没那么重要（不过在台式机上仍能省点电费），但在笔记本上，正确配置电源管理非常值得，能延长电池续航，也能让机器运行得更安静。

我写这篇文章，是因为 *FreeBSD 手册* 的 [11.13. Power and Resource Management](https://www.freebsd.org/doc/en_US.ISO8859-1/books/handbook/acpi-overview.html) 章节并未涵盖所有这些信息。*FreeBSD on Laptops* 文章的 [4. Power Management](https://docs.freebsd.org/doc/10.1-RELEASE/usr/local/share/doc/freebsd/en_US.ISO8859-1/articles/laptop/power-management.html) 部分出自 FreeBSD 10.1-RELEASE 那个远古年代。FreeBSD Wiki 页面上也有一些信息，但部分已经过时。

FreeBSD 在电源管理领域有许多机制：

- 关闭没有附加驱动的设备
- 调整 CPU 频率和功耗
- 支持 CPU 睡眠状态（C1 / C1E / C2 / C3 / …）
- 启用/禁用大多数 CPU 可用的睿频
- 每个 USB 设备的电源管理方案
- SATA / AHCI 通道/控制器电源管理
- 挂起/恢复支持（也能用笔记本盖子触发）
- 支持厂商专有工具帮助测量电源管理
- 工具与 ACPI 支持风扇速度控制
- 工具与 ACPI 支持屏幕亮度设置
- 电池容量状态与运行时间估计
- 网络接口的节能方案
- 支持 AMD PowerNow!
- 支持 Intel (Enhanced) SpeedStep
- 支持 Intel Speed Shift
- 支持 AMD Turbo Core
- 支持 Intel 睿频

关于 FreeBSD 系统里的几个设置文件，简单说一句：

- **/etc/rc.conf** —— 无需重启，只需重新加载守护进程
- **/etc/sysctl.conf** —— 无需重启 —— 可在运行时设置
- **/boot/loader.conf** —— 这些设置 **需要重启**


## 信息 {#信息}

先说说从哪里获取需要的信息：当前 CPU 速度、已用的 C 状态、USB 设备当前的电源管理模式、电池容量和剩余时间等。

### 电池 {#电池}

要获取电池信息，你可以使用工具 **acpiconf(8)**。以下是 **acpiconf(8)** 在我的主电池（ThinkPad T420s 笔记本）接通电源时的输出。

```sh,label=sh
% acpiconf -i 0
Design capacity:        44000 mWh
Last full capacity:     37930 mWh
Technology:             secondary (rechargeable)
Design voltage:         11100 mV
Capacity (warn):        1896 mWh
Capacity (low):         200 mWh
Low/warn granularity:   1 mWh
Warn/full granularity:  1 mWh
Model number:           45N1037
Serial number:          28608
Type:                   LION
OEM info:               SANYO
State:                  high
Remaining capacity:     100%
Remaining time:         unknown
Present rate:           0 mW
Present voltage:        12495 mV
```

……在拔掉电源后：

```sh,label=sh
% acpiconf -i 0
Design capacity:        44000 mWh
Last full capacity:     37930 mWh
Technology:             secondary (rechargeable)
Design voltage:         11100 mV
Capacity (warn):        1896 mWh
Capacity (low):         200 mWh
Low/warn granularity:   1 mWh
Warn/full granularity:  1 mWh
Model number:           45N1037
Serial number:          28608
Type:                   LION
OEM info:               SANYO
State:                  high
Remaining capacity:     100%
Remaining time:         2:31
Present rate:           0 mW
Present voltage:        12492 mV
```

拔掉笔记本的电源，**Remaining time:** 字段就会显示这块电池的剩余时间估计，这里是 **2:31**（两小时三十一分钟）。

下面是我的第二块电池的 **acpiconf(8)** 输出（装在 ThinkPad T420s 的 ultrabay 里，代替 DVD 光驱）。

```sh,label=sh
% acpiconf -i 1
Design capacity:        31320 mWh
Last full capacity:     24510 mWh
Technology:             secondary (rechargeable)
Design voltage:         10800 mV
Capacity (warn):        1225 mWh
Capacity (low):         200 mWh
Low/warn granularity:   1 mWh
Warn/full granularity:  1 mWh
Model number:           45N1041
Serial number:            260
Type:                   LiP
OEM info:               SONY
State:                  high
Remaining capacity:     100%
Remaining time:         unknown
Present rate:           0 mW
Present voltage:        12082 mV
```

……在拔掉电源后：


```sh,label=sh
% acpiconf -i 1
Design capacity:        31320 mWh
Last full capacity:     24510 mWh
Technology:             secondary (rechargeable)
Design voltage:         10800 mV
Capacity (warn):        1225 mWh
Capacity (low):         200 mWh
Low/warn granularity:   1 mWh
Warn/full granularity:  1 mWh
Model number:           45N1041
Serial number:            260
Type:                   LiP
OEM info:               SONY
State:                  discharging
Remaining capacity:     98%
Remaining time:         1:36
Present rate:           14986 mW
Present voltage:        11810 mV
```

拔掉电源后，第二块电池的 **Remaining time:** 显示为 **1:36**。

因此，电池总续航时间估计为 **4:07**。以分钟表示（**247**）也是同一个时间，会显示在 **sysctl(8)** 的值 **hw.acpi.battery.time** 中，如下所示。

```sh,label=sh
% sysctl hw.acpi.battery.time
hw.acpi.battery.time: 247
```

你还可以用 **sysctl(8)** 查看 **hw.acpi.battery** MIB 下的各项值，获取更“完整”的电池信息。

```sh,label=sh
% sysctl hw.acpi.battery
hw.acpi.battery.info_expire: 5
hw.acpi.battery.units: 2
hw.acpi.battery.state: 1
hw.acpi.battery.time: 247
hw.acpi.battery.life: 99
```

如果连接了电源，**hw.acpi.battery.time** 将显示为 **-1**。

```sh,label=sh
% sysctl hw.acpi.battery
hw.acpi.battery.info_expire: 5
hw.acpi.battery.units: 2
hw.acpi.battery.state: 0
hw.acpi.battery.time: -1
hw.acpi.battery.life: 100
```

### 电池损耗 {#电池损耗}

随着时间流逝，电池会逐渐失去“设计”容量。用过一两年，这类电池的实际效率可能只剩原来的 70% 甚至更低。

要查这个，需要的数据全都能从 **acpiconf(8)** 命令的 **Design capacity:** 和 **Last full capacity:** 两项中得到。我写了个 **battery-capacity.sh** 脚本，可以告诉你当前电池的效率。下面是该脚本运行时的效果示例。

```sh,label=sh
% battery-capacity.sh 0
Battery '0' model '45N1037' has efficiency: 86%

% battery-capacity.sh 1
Battery '1' model '45N1041' has efficiency: 78%
```

下面是 **battery-capacity.sh** 脚本。


```sh,label=sh
#! /bin/sh

if [ ${#} -ne 1 ]
then
  echo "usage: ${0##*/} BATTERY"
  exit
fi

if acpiconf -i ${1} 1> /dev/null 2> /dev/null
then
  DATA=$( acpiconf -i ${1} )
  MAX=$( echo "${DATA}" | grep '^Design\ capacity:'     | awk -F ':' '{print $2}' | tr -c -d '0-9' )
  NOW=$( echo "${DATA}" | grep '^Last\ full\ capacity:' | awk -F ':' '{print $2}' | tr -c -d '0-9' )
  MOD=$( echo "${DATA}" | grep '^Model\ number:'        | awk -F ':' '{print $2}' | awk '{print $1}' )
  echo -n "Battery '${1}' model '${MOD}' has efficiency: "
  printf '%1.0f%%\n' $( bc -l -e "scale = 2; ${NOW} / ${MAX} * 100" -e quit )
else
  echo "NOPE: Battery '${1}' does not exists on this system."
  echo "INFO: Most systems has only '0' or '1' batteries."
  exit 1
fi
```

### CPU {#cpu}

要查看当前 CPU 的信息，得用 **dev.cpu**；要看第一个物理核心的信息，则用 **dev.cpu.0**。

```sh,label=sh
% sysctl dev.cpu.0
dev.cpu.0.cx_method: C1/hlt C2/io
dev.cpu.0.cx_usage_counters: 412905 0
dev.cpu.0.cx_usage: 100.00% 0.00% last 290us
dev.cpu.0.cx_lowest: C1
dev.cpu.0.cx_supported: C1/1/1 C2/3/104
dev.cpu.0.freq_levels: 2501/35000 2500/35000 2200/29755 2000/26426 1800/23233 1600/20164 1400/17226 1200/14408 1000/11713 800/9140
dev.cpu.0.freq: 800
dev.cpu.0.%parent: acpi0
dev.cpu.0.%pnpinfo: _HID=none _UID=0
dev.cpu.0.%location: handle=\_PR_.CPU0
dev.cpu.0.%driver: cpu
dev.cpu.0.%desc: ACPI CPU
```

如果你使用 **kldload(8)** 命令加载内核模块 **coretemp(4)**，就能获得额外的温度信息。

下面是加载内核模块 **coretemp(4)** 后，相同的 **sysctl(8) dev.cpu.0** 输出。

```sh,label=sh
% sysctl dev.cpu.0
dev.cpu.0.temperature: 49.0C
dev.cpu.0.coretemp.throttle_log: 0
dev.cpu.0.coretemp.tjmax: 100.0C
dev.cpu.0.coretemp.resolution: 1
dev.cpu.0.coretemp.delta: 51
dev.cpu.0.cx_method: C1/hlt C2/io
dev.cpu.0.cx_usage_counters: 16549 0
dev.cpu.0.cx_usage: 100.00% 0.00% last 1489us
dev.cpu.0.cx_lowest: C1
dev.cpu.0.cx_supported: C1/1/1 C2/3/104
dev.cpu.0.freq_levels: 2501/35000 2500/35000 2200/29755 2000/26426 1800/23233 1600/20164 1400/17226 1200/14408 1000/11713 800/9140
dev.cpu.0.freq: 800
dev.cpu.0.%parent: acpi0
dev.cpu.0.%pnpinfo: _HID=none _UID=0
dev.cpu.0.%location: handle=\_PR_.CPU0
dev.cpu.0.%driver: cpu
dev.cpu.0.%desc: ACPI CPU
```

下面说几个最有用的值。

CPU 核心温度。

**dev.cpu.0.temperature: 49.0C**

CPU 支持的 C 状态（此 CPU 支持 C1 和 C2）。

**dev.cpu.0.cx_supported: C1/1/1 C2/3/104**

CPU C 状态使用统计（只用到 C1 状态）。

**dev.cpu.0.cx_usage_counters: 16549 0**

**dev.cpu.0.cx_usage: 100.00% 0.00% last 1489us**

CPU 已启用的最深 C 状态。

**dev.cpu.0.cx_lowest: C1**

CPU 支持的频率级别及其功耗（‘/’后面的数字表示功耗）。例如 **2500/35000** 可理解为 2.5 GHz 频率，功耗 35 W，而 **2501** 表示 Turbo 模式。最低频率为 800 MHz，功耗约 9 W。

**dev.cpu.0.freq_levels: 2501/35000 2500/35000 2200/29755 2000/26426 1800/23233 1600/20164 1400/17226 1200/14408 1000/11713 800/9140**

CPU 当前频率（使用 **powerd(8)** 或 **powerdxx(8)** 守护进程时，该值会变化）。

**dev.cpu.0.freq: 800**

**hw.acpi.thermal.tz0.temperature** 也会显示当前热区温度。


```sh,label=sh
% sysctl hw.acpi.thermal.tz0.temperature
hw.acpi.thermal.tz0.temperature: 49.1C
```

要查看有多少个 CPU 核心，可以用下面这些命令。

```sh,label=sh
% grep FreeBSD/SMP /var/run/dmesg.boot
FreeBSD/SMP: Multiprocessor System Detected: 2 CPUs
FreeBSD/SMP: 1 package(s) x 2 core(s)

% sysctl kern.smp.cpus
kern.smp.cpus: 2
```

如果我的说明不够有用，还可以试试 **sysctl(8)** 的 **-d** 参数，如下所示。

```sh,label=sh
% sysctl -d dev.cpu.0.freq
dev.cpu.0.freq: Current CPU frequency
```

### lscpu(1) {#lscpu-1}

还有个第三方工具 **lscpu(8)**，可以显示你的 CPU 特性和型号。需要从软件包中安装。


```sh,label=sh
# pkg install lscpu
```

要使 **lscpu(8)** 正常工作，需要加载内核模块 **cpuctl(4)**。

下面是我的双核 CPU 使用 **lscpu(8)** 的显示效果。

```sh,label=sh
# kldload cpuctl
# lscpu
Architecture:            amd64
Byte Order:              Little Endian
Total CPU(s):            2
Thread(s) per core:      2
Core(s) per socket:      2
Socket(s):               0
Vendor:                  GenuineIntel
CPU family:              6
Model:                   42
Model name:              Intel(R) Core(TM) i5-2520M CPU @ 2.50GHz
Stepping:                7
L1d cache:               32K
L1i cache:               32K
L2 cache:                256K
L3 cache:                3M
Flags:                   fpu vme de pse tsc msr pae mce cx8 apic sep mtrr pge mca cmov pat pse36 cflsh ds acpi mmx fxsr sse sse2 ss htt tm pbe sse3 pclmulqdq dtes64 monitor ds_cpl vmx smx est tm2 ssse3 cx16 xtpr pdcm pcid sse4_1 sse4_2 x2apic popcnt tsc_deadline aes xsave osxsave avx syscall nx rdtscp lm lahf_lm
```

### dmesg(8) {#dmesg-8}

此外，**dmesg(8)** 命令（或长时间运行之后看 **/var/run/dmesg.boot**）也能提供 CPU 型号和特性信息。

```sh,label=sh
% grep CPU /var/run/dmesg.boot
CPU: Intel(R) Core(TM) i5-2520M CPU @ 2.50GHz (2491.97-MHz K8-class CPU)
FreeBSD/SMP: Multiprocessor System Detected: 2 CPUs
cpu0:  on acpi0
coretemp0:  on cpu0
```

## CPU 调频 {#cpu-调频}

要调频 CPU，可以用 FreeBSD 基本系统自带的守护进程 **powerd(8)**，也可以用 FreeBSD Ports 或软件包中的 **powerdxx(8)**。**powerdxx(8)** 守护进程旨在更好地为多核系统调频：系统负载适中时，它不会把所有核心都拉到高状态。不过有些人可能更喜欢另一种做法：干起活来全核满血，闲下来再省电。所以，**powerd(8)** 并不比 **powerdxx(8)** 更好，反之亦然。它们只是实现不同，让你的需求有更多选择。

无论选择哪一个，都得在 **/etc/rc.conf** 里配置。

### powerd(8) {#powerd-8}

以下是守护进程 **powerd(8)** 的选项。

```sh,label=sh
powerd_enable=YES
powerd_flags="-n adaptive -a hiadaptive -b adaptive -m 800 -M 1600"
```

**-n** 选项用于未知状态——当 **powerd(8)** 无法确定当前是使用电源还是电池供电时使用。**-a** 用于电源，**-b** 用于电池供电。**adaptive** 设置较“温和”，更有利于延长电池续航时间。**hiadaptive** 设置更激进，适合在电源供电时使用。**-m** 选项设置最低 CPU 频率，**-M** 设置最大 CPU 频率，单位均为 MHz。更多细节请参见 **powerd(8)** 手册页。

### powerdxx(8) {#powerdxx-8}

首先，你需要安装它。

```sh,label=sh
# pkg install powerdxx
```

然后，它的选项与守护进程 **powerd(8)** 的选项完全相同。

```sh,label=sh
powerdxx_enable=YES
powerdxx_flags="-n adaptive -a hiadaptive -b adaptive -m 800 -M 1600"
```

请查看上文 **powerdxx(8)** 部分获取标志/参数说明。

十年前，FreeBSD 上的 CPU 调频不像现在这么“简单”，你可以看看我 2008 年的老文章 [HOWTO: FreeBSD CPU Scaling and Power Saving](https://forums.freebsd.org/threads/howto-freebsd-cpu-scaling-and-power-saving.172/)。

### C 状态 {#c-状态}

可以在 **/etc/rc.conf** 文件中用以下选项配置 C 状态。

- **performance_cx_lowest**
- **economy_cx_lowest**

**economy_cx_lowest** 参数用于电池供电，**performance_cx_lowest** 参数用于电源供电。两者都由 **rc(8)** 子系统使用的 **/etc/rc.d/power_profile** 脚本设置。该脚本设置 **hw.acpi.cpu.cx_lowest** 参数，从而控制所有 **dev.cpu.\*.cx_lowest** 的值。插拔电源时，你还能在 **/var/log/messages** 中跟踪这些变化。

```sh,label=sh
% tail -f /var/log/messages
Nov 28 13:14:42 t420s power_profile[48231]: changed to 'economy'
Nov 28 13:14:46 t420s power_profile[56835]: changed to 'performance'
```

通常我只用这几个值。

```sh,label=sh
performance_cx_lowest=C1
economy_cx_lowest=Cmax
```

上述设置对大多数系统通常已经够用。要查看你的 CPU 支持哪些 C 状态，请看 **dev.cpu.0.cx_supported** MIB 的值。

```sh,label=sh
% sysctl dev.cpu.0.cx_supported
dev.cpu.0.cx_supported: C1/1/1 C2/3/104
```

我的 CPU 仅支持 C1 和 C2，但你的 CPU 可能支持更多。我记得有台老 Core 2 Duo 笔记本，从 C1（运行）状态回到 C2（休眠）状态时延迟相当“明显”，这时就需要下面这样的设置：不用 **performance_cx_lowest** 和 **economy_cx_lowest** 两个参数，而是把第一个核心设为 C1，其余核心都设为 C2。这样即使在用电池，系统也能保持完全响应，其他核心则可以休眠省电。

例如，如果你有 4 个核心，并且最深支持的 C 状态为 C3，那么你可以将如下内容添加到 **/etc/sysctl.conf** 文件中。

```sh,label=sh
% grep cx_lowest /etc/sysctl.conf
dev.cpu.0.cx_lowest=C1
dev.cpu.1.cx_lowest=C3
dev.cpu.2.cx_lowest=C3
dev.cpu.3.cx_lowest=C3
```

### CPU 睿频 {#cpu-睿频}

启用睿频模式有两种方式。一种是把 **powerd(8)** 或 **powerdxx(8)** 守护进程的最大频率设得高于 CPU 标称速度。例如，如果你的 CPU 标称双核 2.3 GHz，就可以用 **-M** 参数把最大速度设为 **4000**（即 4 GHz）。如果你不用 CPU 调频守护进程，那就把参数 **dev.cpu.0.freq** 设为 **dev.cpu.0.freq_levels** 中的最高（第一个）值。

下面是我系统上支持的 CPU 频率级别。

```sh,label=sh
% sysctl dev.cpu.0.freq_levels 
dev.cpu.0.freq_levels: 2501/35000 2500/35000 2200/29755 2000/26426 1800/23233 1600/20164 1400/17226 1200/14408 1000/11713 800/9140
```

最高值（最左边）是 **2501/35000**，所以要把 **dev.cpu.0.freq** 参数设成这个值，才能启用睿频模式。只需用“频率”那一部分的值，因为连功耗数值一起设置会失败。

```sh,label=sh
# sysctl dev.cpu.0.freq=2501/35000
sysctl: invalid integer '2501/35000'
```

如下所示为正确的使用方法。


```sh,label=sh
# sysctl dev.cpu.0.freq=2501
dev.cpu.0.freq: 800 -> 2501
```

## USB 设备 {#usb-设备}

要列出已连接的 USB 设备，请用 **usbconfig(8)** 工具。


```sh,label=sh
% usbconfig
ugen1.1:  at usbus1, cfg=0 md=HOST spd=SUPER (5.0Gbps) pwr=SAVE (0mA)
ugen2.1:  at usbus2, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=SAVE (0mA)
ugen0.1:  at usbus0, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=SAVE (0mA)
ugen2.2:  at usbus2, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=SAVE (0mA)
ugen0.2:  at usbus0, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=SAVE (0mA)
ugen0.3:  at usbus0, cfg=0 md=HOST spd=FULL (12Mbps) pwr=ON (100mA)
ugen2.3:  at usbus2, cfg=0 md=HOST spd=HIGH (480Mbps) pwr=SAVE (0mA)
```

你会看到 **pwr** 参数（即 `power`，电源的缩写）显示当前电源设置，可以为：

- **ON**
- **OFF**
- **SAVE**

要为 **ugen1.1** 设备设置新的 USB 电源选项，同样可以用 **usbconfig(8)** 工具，带上 **power_save** 参数，方法如下。

```sh,label=sh
# usbconfig -u 1 -a 1 power_save
```

FreeBSD 的 USB 电源管理没有专用的配置文件，所以我们把这些设置放进通用的 **/etc/rc.local** 里，它在 **rc(8)** 子系统管理的启动流程末尾运行。下面是我添加的内容；例外的是我的无线鼠标“**Lenovo USB Receiver**”。

```sh,label=sh
% grep -A 10 POWER /etc/rc.local
# POWER SAVE USB DEVICES
usbconfig \
  | grep -v 'Lenovo USB Receiver' \
  | grep -v 'Unifying Receiver Logitech' \
  | awk '{print $1}' \
  | sed 's|ugen||'g \
  | tr -d : \
  | awk -F '.' '{print $1 " " $2 }' \
  | while read U A
    do
      usbconfig -u ${U} -a ${A} power_save 2> /dev/null
    done
```

鼠标和触控设备最好不要启用节能，因为每次使用前都得等上约一秒，实在烦人。我用一个循环，为除无线 USB 鼠标（识别为“**Lenovo USB Receiver**”设备）之外的所有 USB 设备设置节能模式。

## SATA/AHCI 电源管理 {#sata-ahci-电源管理}

FreeBSD 通过 **acpich(4)** 驱动提供 AHCI 通道的电源管理。这些设置可以在启动时用 **/boot/loader.conf** 中的 **hint.ahcich.*.pm_level** 参数配置。我配置了多达 8 个通道，尽管实际上只有三个。

```sh,label=sh
% grep ahcich /var/run/dmesg.boot
ahcich0:  at channel 0 on ahci0
ahcich1:  at channel 1 on ahci0
ahcich4:  at channel 4 on ahci0
ada0 at ahcich0 bus 0 scbus0 target 0 lun 0
```

这是因为为不存在的设备设置也无害，不会显示任何错误信息；而且你不必为不同系统分别使用不同设置，能省下时间。下面是 **ahci(4)** 手册页中对 **hint.ahcich.*.pm_level** 的说明。

```sh,label=sh
  hint.ahcich.X.pm_level

    controls SATA interface Power Management for the specified channel,
    allowing some power to be saved at the cost of additional command latency.

    Some controllers, such as ICH8, do not implement modes 2 and 3 with NCQ
    used. Because of artificial entering latency, performance degradation in
    modes 4 and 5 is much smaller then in modes 2 and 3.

控制指定通道的 SATA 接口电源管理，可以在牺牲额外命令延迟的情况下节省一些电量。
一些控制器（例如 ICH8）在用 NCQ 时不支持模式 2 和 3。
由于人工进入延迟，模式 4 和 5 的性能下降远小于模式 2 和 3。

```

可能的电源管理选项如下：

- **0** – 禁用接口电源管理（默认）
- **1** – 允许设备主动发起 PM 状态改变，主机被动
- **2** – 每次端口空闲时，主机发起 PARTIAL PM 状态转换
- **3** – 每次端口空闲时，主机发起 SLUMBER PM 状态转换
- **4** – 端口空闲 1 毫秒后，驱动发起 PARTIAL PM 状态转换
- **5** – 端口空闲 125 毫秒后，驱动发起 SLUMBER PM 状态转换

下面是我在 **/boot/loader.conf** 文件中的设置。


```sh,label=sh
# AHCI POWER MANAGEMENT FOR EVERY USED CHANNEL (ahcich 0-7)
  hint.ahcich.0.pm_level=5
  hint.ahcich.1.pm_level=5
  hint.ahcich.2.pm_level=5
  hint.ahcich.3.pm_level=5
  hint.ahcich.4.pm_level=5
  hint.ahcich.5.pm_level=5
  hint.ahcich.6.pm_level=5
  hint.ahcich.7.pm_level=5
```

## 无驱动的设备 {#无驱动的设备}

FreeBSD 有个省电选项，可以让没有附加驱动的设备断电。该选项称为 **hw.pci.do_power_nodriver**，可以在 **/boot/loader.conf** 中设置。下面是 **pci(4)** 手册页中的说明。

```sh,label=sh
  hw.pci.do_power_nodriver (Defaults to 0)

    Place devices into a low power state (D3) when
    a suitable device driver is not found.

当未找到合适的设备驱动时，将设备置于低功耗状态（D3）。
```

它可以设置为以下值之一：

- **0** – 所有设备保持完全供电（默认）。
- **1** – 类似于‘2’，但存储控制器仍保持供电。
- **2** – 关闭大多数设备电源（显示器/内存/外设不关闭）。
- **3** – 关闭所有没有驱动程序的 PCI 设备电源。

下面是我在 **/boot/loader.conf** 文件中的设置。

```sh,label=sh
# POWER OFF DEVICES WITHOUT ATTACHED DRIVER
  hw.pci.do_power_nodriver=3
```

**pciconf(8)** 工具可以显示系统里有哪些设备，以及各自加载了什么驱动。如果设备没有附加驱动，你会看到 **none*@**，例如下面的 **none0@**。你也可以查大多数驱动的手册页，比如用 **em(4)** 看 **em0** 设备，或用 **xhci(4)** 看 **xhci0** 设备。

```sh,label=sh
% pciconf -l
hostb0@pci0:0:0:0:      class=0x060000 card=0x21d217aa chip=0x01048086 rev=0x09 hdr=0x00
vgapci0@pci0:0:2:0:     class=0x030000 card=0x21d217aa chip=0x01268086 rev=0x09 hdr=0x00
none0@pci0:0:22:0:      class=0x078000 card=0x21d217aa chip=0x1c3a8086 rev=0x04 hdr=0x00
em0@pci0:0:25:0:        class=0x020000 card=0x21ce17aa chip=0x15028086 rev=0x04 hdr=0x00
ehci0@pci0:0:26:0:      class=0x0c0320 card=0x21d217aa chip=0x1c2d8086 rev=0x04 hdr=0x00
hdac0@pci0:0:27:0:      class=0x040300 card=0x21d217aa chip=0x1c208086 rev=0x04 hdr=0x00
pcib1@pci0:0:28:0:      class=0x060400 card=0x21d217aa chip=0x1c108086 rev=0xb4 hdr=0x01
pcib2@pci0:0:28:1:      class=0x060400 card=0x21d217aa chip=0x1c128086 rev=0xb4 hdr=0x01
pcib3@pci0:0:28:3:      class=0x060400 card=0x21d217aa chip=0x1c168086 rev=0xb4 hdr=0x01
pcib4@pci0:0:28:4:      class=0x060400 card=0x21d217aa chip=0x1c188086 rev=0xb4 hdr=0x01
ehci1@pci0:0:29:0:      class=0x0c0320 card=0x21d217aa chip=0x1c268086 rev=0x04 hdr=0x00
isab0@pci0:0:31:0:      class=0x060100 card=0x21d217aa chip=0x1c4f8086 rev=0x04 hdr=0x00
ahci0@pci0:0:31:2:      class=0x010601 card=0x21d217aa chip=0x1c038086 rev=0x04 hdr=0x00
ichsmb0@pci0:0:31:3:    class=0x0c0500 card=0x21d217aa chip=0x1c228086 rev=0x04 hdr=0x00
iwn0@pci0:3:0:0:        class=0x028000 card=0x11118086 chip=0x42388086 rev=0x3e hdr=0x00
sdhci_pci0@pci0:5:0:0:  class=0x088000 card=0x21d217aa chip=0xe8221180 rev=0x07 hdr=0x00
xhci0@pci0:13:0:0:      class=0x0c0330 card=0x01941033 chip=0x01941033 rev=0x04 hdr=0x00
```

你也可以使用参数 **-v** 获取更详细的信息。

```sh,label=sh
% pciconf -l -v
(...)
xhci0@pci0:13:0:0:      class=0x0c0330 card=0x01941033 chip=0x01941033 rev=0x04 hdr=0x00
    vendor     = 'NEC Corporation'
    device     = 'uPD720200 USB 3.0 Host Controller'
    class      = serial bus
    subclass   = USB
```

### Nvidia Optimus {#nvidia-optimus}

如果你的 BIOS/UEFI 固件出于某种原因不允许禁用 Nvidia 独显，可以用这个脚本把它关掉，免得它白白耗电。这需要内核模块 **acpi_call(4)**，该模块由 **acpi_call** 软件包提供。

```sh,label=sh
# mkdir /root/bin
# cd /root/bin
# fetch https://people.freebsd.org/~xmj/turn_off_gpu.sh
# pkg install acpi_call
# kldload acpi_call
# chmod +x /root/bin/turn_off_gpu.sh
# /root/bin/turn_off_gpu.sh
```

你可以在 **/etc/rc.local** 中、USB 节能设置之后，加上下面这一项。

```sh,label=sh
# DISABLE NVIDIA CARD
  /root/bin/turn_off_gpu.sh
```

它会把可用的 ACPI 调用存进 **/root/.gpu_method** 文件，以后每次启动都执行。

## 挂起与恢复 {#挂起与恢复}

挂起/恢复机制最大的敌人，是硬件 BIOS/UEFI 固件中的缺陷。有时禁用蓝牙会有帮助，比如在 ThinkPad T420s 上就是如此。要查看系统支持哪些挂起模式，请看 **sysctl(8)** 中的 **hw.acpi.supported_sleep_state**。

```sh,label=sh
% sysctl hw.acpi.supported_sleep_state
hw.acpi.supported_sleep_state: S3 S4 S5
```

要进入 ACPI S3 睡眠状态（挂起），你可以使用 **acpiconf(8)** 工具或 **zzz(8)** 工具。

```sh,label=sh
# zzz
```

……或者使用 **acpiconf(8)** 工具。

```sh,label=sh
# acpiconf -s 3
```

这与手册页 **zzz(8)** 中的说明完全相同。

你还可以设置 **sysctl(8)** 值，让系统在每次合上笔记本盖时进入睡眠。为此，把 **hw.acpi.lid_switch_state=S3** 加进 **/etc/sysctl.conf**。不管是执行命令还是合盖让硬件进入睡眠，打开盖子后笔记本都会恢复。当然，如果执行 **zzz(8)** 命令后没有合盖，你就得合上再打开盖子，或者按电源键才能恢复。另外，如果确实有需要，你也可以挂起/恢复台式机甚至备份服务器，并不限于笔记本。

此外，不同厂商的 ACPI 子系统还有专用内核模块，如下：

- **/boot/kernel/acpi_asus_wmi.ko**
- **/boot/kernel/acpi_asus.ko**
- **/boot/kernel/acpi_dock.ko**
- **/boot/kernel/acpi_fujitsu.ko**
- **/boot/kernel/acpi_hp.ko**
- **/boot/kernel/acpi_ibm.ko**
- **/boot/kernel/acpi_panasonic.ko**
- **/boot/kernel/acpi_sony.ko**
- **/boot/kernel/acpi_toshiba.ko**
- **/boot/kernel/acpi_video.ko**
- **/boot/kernel/acpi_wmi.ko**

例如，如果你使用的是 IBM/联想 ThinkPad，则需使用内核模块 **acpi_ibm.ko**。

```sh,label=sh
# kldload acpi_ibm
```

加载所需模块后，就能得到新的 **sysctl(8)** 值可用，例如与风扇转速、键盘背光或屏幕亮度相关的值。下面是加载 **acpi_ibm(4)** 内核模块后，**sysctl(8)** 中新增的 **dev.acpi_ibm** 部分。

```sh,label=sh
% sysctl dev.acpi_ibm
dev.acpi_ibm.0.handlerevents: NONE
dev.acpi_ibm.0.mic_led: 0
dev.acpi_ibm.0.fan: 0
dev.acpi_ibm.0.fan_level: 0
dev.acpi_ibm.0.fan_speed: 0
dev.acpi_ibm.0.wlan: 1
dev.acpi_ibm.0.bluetooth: 0
dev.acpi_ibm.0.thinklight: 0
dev.acpi_ibm.0.mute: 0
dev.acpi_ibm.0.volume: 0
dev.acpi_ibm.0.lcd_brightness: 0
dev.acpi_ibm.0.hotkey: 1425
dev.acpi_ibm.0.eventmask: 134217727
dev.acpi_ibm.0.events: 1
dev.acpi_ibm.0.availmask: 134217727
dev.acpi_ibm.0.initialmask: 2060
dev.acpi_ibm.0.%parent: acpi0
dev.acpi_ibm.0.%pnpinfo: _HID=LEN0068 _UID=0
dev.acpi_ibm.0.%location: handle=\_SB_.PCI0.LPC_.EC__.HKEY
dev.acpi_ibm.0.%driver: acpi_ibm
dev.acpi_ibm.0.%desc: IBM ThinkPad ACPI Extras
dev.acpi_ibm.%parent:
```

下面说说几个比较有意思的项。

控制麦克风静音按钮上的 LED 灯。

**dev.acpi_ibm.0.mic_led**

选择是否管理 CPU 风扇（**0**）或使用厂商默认设置（**1**）。

**dev.acpi_ibm.0.fan**

如果启用 CPU 风扇，设置其转速。

**dev.acpi_ibm.0.fan_level**

显示 CPU 风扇转速（单位 RPM）。

**dev.acpi_ibm.0.fan_speed**

启用/禁用 WiFi（前提是在 BIOS 中启用）。

**dev.acpi_ibm.0.wlan**

启用/禁用蓝牙（前提是在 BIOS 中启用）。

**dev.acpi_ibm.0.bluetooth**

启用/禁用 ThinkLight。

**dev.acpi_ibm.0.thinklight**

静音/取消静音扬声器。

**dev.acpi_ibm.0.mute**

扬声器音量。

**dev.acpi_ibm.0.volume**

屏幕亮度。

**dev.acpi_ibm.0.lcd_brightness**

大多数情况下你无需直接使用这些参数，因为通常用的是厂商定义的键盘快捷键（可能需要 **Fn** 键）或厂商专用的按键。但有时你想自己搭一套设置、需要自定义快捷键，或者想按 CPU 温度而不是厂商预设来控制风扇转速，这时这些专用的 ACPI 内核模块就非常有用。

例如，我最近觉得 CPU 风扇的声音似乎有点大，就写了个基于 **cron(8)** 的 **acpi-thinkpad-fan.sh** 脚本，在 CPU 温度足够低时改用较低、更安静的转速。我把它贴在这里，也许对你有用。简单来说，它的逻辑是：CPU 温度低于 50°C 时关闭风扇，在 50°C 到 60°C 之间时设为级别‘1’，超过 60°C 时设为级别‘3’。


```sh,label=sh
#! /bin/sh

if ! kldstat | grep -q acpi_ibm.ko
then
  doas kldload acpi_ibm
fi

doas sysctl dev.acpi_ibm.0.fan=0 1> /dev/null 

TEMP=$( sysctl -n hw.acpi.thermal.tz0.temperature | awk -F'.' '{print $1}' )

if [ ${TEMP} -lt 50 ]
then
  doas sysctl dev.acpi_ibm.0.fan_level=0 1> /dev/null
  exit 0
fi

if [ ${TEMP} -lt 60 ]
then
  doas sysctl dev.acpi_ibm.0.fan_level=1 1> /dev/null
  exit 0
fi

if [ ${TEMP} -ge 60 ]
then
  doas sysctl dev.acpi_ibm.0.fan_level=3 1> /dev/null
  exit 0
fi
```

……下面是它在 **crontab(5)** 中的条目：

```sh,label=sh
% crontab -l
# ACPI/IBM/FAN
* * * * * ~/scripts/acpi-thinkpad-fan.sh
```

## 网卡 {#网卡}

如果驱动支持节能功能，**ifconfig(8)** 也有相应选项，称为 **powersave**，用法如下：

```
# ifconfig wlan0 powersave
```

我在自己的 **network.sh** 网络管理脚本里用到了它，该脚本在 [FreeBSD Network Management with network.sh](https://vermaden.wordpress.com/2018/03/24/freebsd-network-management-with-network-sh-script/) 一文中有详细介绍。

## 厂商工具 {#厂商工具}

FreeBSD 上也有一些厂商提供的工具，例如 **powermon(8)**。请注意，它需要内核模块 **cpuctl(4)** 才能工作。

```sh,label=sh
# pkg install powermon
# kldload cpuctl
# powermon
                  Intel(R) Core(TM) i5-2520M CPU @ 2.50GHz
                      (Arch: Sandy Bridge, Limit: 44W)



   5.11W [=======>                                                           ]



 Package:           Uncore:             x86 Cores:          GPU:
 Current: 5.11W     Current: 3.17W      Current: 1.73W      Current: 0.21W
 Total: 98.33J      Total: 60.86J       Total: 33.49J       Total: 3.98J
```

## DTrace {#dtrace}

动态追踪框架像 ZFS 一样从 Solaris/Illumos 传到了 FreeBSD，在争取更长电池续航的战斗中也可能是一件利器。

首先安装软件包 **dtrace-toolkit**：

```
# pkg install dtrace-toolkit
```

系统停止节能或唤醒 CPU，通常是因为有任务要跑。平时你大多用 **ps(1)** 或 **top(1)** 查看系统在跑什么，但它们显示不出具体启动了哪些命令、某条命令又跑了多少次。这时 DTrace 就派上用场了。

我们将使用 **dtrace-toolkit** 软件包中的 **/usr/share/dtrace/toolkit/execsnoop** 脚本。它会打印系统中执行的每一个命令及其所有参数。请注意，没有命令运行时，它不会输出任何内容。

下面是我在更新 **dzen2** 工具栏时的示例输出。

```sh,label=sh
# /usr/local/share/dtrace-toolkit/execsnoop 
  UID    PID   PPID ARGS
 1000  97748  97509 /usr/local/bin/zsh -c ~/scripts/dzen2-update.sh > ~/.dzen2-fifo
 1000  97748      1 /bin/sh /home/vermaden/scripts/dzen2-update.sh
 1000  99157  97748 sysctl -n kern.smp.cpus
 1000    311  97748 ps ax -o %cpu,rss,command -c
 1000   3118   1521 awk -v SMP=200 /\ idle$/ {printf("%.1f%%",SMP-$1)}
 1000   4462  97748 date +%Y/%m/%d/%a/%H:%M
 1000   4801  97748 sysctl -n dev.cpu.0.freq
 1000   6009  97748 sysctl -n hw.acpi.thermal.tz0.temperature
 1000   6728  97748 sysctl -n vm.stats.vm.v_inactive_count
 1000   7043  97748 sysctl -n vm.stats.vm.v_free_count
 1000   7482  97748 sysctl -n vm.stats.vm.v_cache_count
 1000  10363   8568 bc -l
 1000  10863  10363 dc -x
 1000  13143   7773 grep --color -q ^\.
 1000  13798  97748 /bin/sh /home/vermaden/scripts/__conky_if_ip.sh
 1000  15089  14235 ifconfig -u
 1000  16439  14235 grep -v 127.0.0.1
 1000  17738  14235 grep -c inet 
 1000  19069  18612 ifconfig -l -u
 1000  19927  18612 sed s/lo0//g
 1000  20772  13798 ifconfig wlan0
 1000  23388  21410 grep ssid
 1000  24588  13798 grep -q "
 1000  25965  25282 awk /ssid/ {print $2}
 1000  27917  27217 awk /inet / {print $2}
 1000  29941  97748 /bin/sh /home/vermaden/scripts/__conky_if_gw.sh
 1000  32808  31412 route -n -4 -v get default
 1000  34012  31412 awk END{print $2}
 1000  34895  97748 /bin/sh /home/vermaden/scripts/__conky_if_dns.sh
 1000  36118  34895 awk /^nameserver/ {print $2; exit} /etc/resolv.conf
 1000  37628  97748 /bin/sh /home/vermaden/scripts/__conky_if_ping.sh dzen2
 1000  38829  37628 ping -c 1 -s 0 -t 1 -q 9.9.9.9
 1000  42079  41566 mixer -s vol
 1000  42177  41566 awk -F : {printf("%s",$2)}
 1000  44434  43254 zfs list -H -d 0 -o name,avail
 1000  45866  43254 awk {printf("%s/%s ",$1,$2)}
 1000  47004  97748 /bin/sh /home/vermaden/scripts/__conky_battery_separate.sh dzen2
 1000  48282  47004 sysctl -n hw.acpi.battery.units
 1000  49494  47004 sysctl -n hw.acpi.battery.life
 1000  49948  47004 sysctl -n hw.acpi.acline
 1000  52073  51441 acpiconf -i 0
 1000  53055  51441 awk /^State:/ {print $2}
 1000  53981  53186 acpiconf -i 0
 1000  55354  53186 awk /^Remaining capacity:/ {print $3}
 1000  55968  55631 acpiconf -i 1
 1000  57187  55631 awk /^State:/ {print $2}
 1000  58405  57471 acpiconf -i 1
 1000  59201  57471 awk /^Remaining capacity:/ {print $3}
 1000  60961  59252 bsdgrep -v -E (COMMAND|idle)$
 1000  63534  59252 head -3
 1000  62194  59252 sort -r -n
 1000  64629  59252 awk {printf("%s/%d%%/%.1fGB ",$3,$1,$2/1024/1024)}
 1000  64634  93198 tail -1 /home/vermaden/.dzen2-fifo
```

仅仅为了更新屏幕顶部的信息，就启动了这么多进程。所以我只每 5 分钟刷新一次 **dzen2** 的信息；想要当前时刻的准确信息和系统状态时，我只要点一下 **dzen2** 工具栏，它就会跑一遍这些命令，刷新自己。

这样用 DTrace，你就能知道是否有不必要的东西在偷走宝贵的电池时间。相关的 **dzen2** 配置可以在我那篇 [FreeBSD Desktop – Part 13 – Configuration – Dzen2](https://vermaden.wordpress.com/2018/07/05/freebsd-desktop-part-13-configuration-dzen2/) 文章中找到。

## 其他 {#其他}

### ZFS {#zfs}

默认情况下，ZFS 每 5 秒提交一次事务组，这对 **vfs.zfs.txg.timeout** 参数来说是个不错的默认值。如有需要，你可以稍微调大，比如设为 10。我之所以提到这个参数，是因为很多指南出于各种性能原因建议设为 1；但请记住，设为 1 会让磁盘（和 CPU）无法休眠，反而更耗电。

如果你想调整 **vfs.zfs.txg.timeout** 值，可以在 **/boot/loader.conf** 文件中设置。

### 应用程序 {#应用程序}

想延长电池续航，用什么应用也很关键。例如，Thunar 比 Caja 或 Nautilus 占用的 CPU 时间更少。Geany 编辑器比 Scite 或 Gedit 占用更少的 CPU 资源和内存，连 GVim 都比它更吃资源。更不用说用 Openbox/Fluxbox/**${YOUR_FAVORITE_WM}** 自己搭的窗口管理器，CPU 占用比整个 Gnome 或 Mate 环境低得多。

## 硬件 {#硬件}

有时真的可以靠买硬件换来更多电池续航。例如给笔记本换新固态硬盘时，可以挑不是最快、但最省电的型号。性能上的差别你多半感觉不到，而更长的续航却会让你受用。

大多数内存条的电压是 1.5V，但你的笔记本也可能支持 1.35V 的低功耗 DDR 模块，从而延长续航。另外，每根内存条约耗 0.5–1.0W 功率，所以用单根 8 GB 内存条比用两根 4 GB 的续航更久。当然这也有性能代价：单条内存用不了双通道，内存速度会受限。有些笔记本甚至有四条内存槽（例如 ThinkPad W520），所以在不损失什么的前提下，为了更长续航，应该用两根 8 GB 而不是四根 4 GB。

有时还可以把 DVD 光驱换成内置的第二块电池。这类笔记本有 Dell Latitude D630、ThinkPad T420s、ThinkPad T500/W500 等。有些厂商会提供整块贴在笔记本底部的底座电池，比如 ThinkPad X220、T420/T520/W520 以及第一代 ThinkPad X1 用的那种。

希望这些信息能帮你在 FreeBSD 上多挤出一点电池续航（至少也能省点电）🙂

## 更新 1 – 显卡节能 {#更新-1-–-显卡节能}

如果你装了 **graphics/drm-kmod** 包，那用的多半就是最新的内核模块 **i915kms.ko**。

要为 Intel 核显设置最大化电源管理，请将以下内容添加到 **/boot/loader.conf** 文件中：

```sh,label=sh
# 使用 graphics/drm-kmod 包的 INTEL DRM（新）
# 启动时跳过不必要的模式设置
  compat.linuxkpi.fastboot=1
# 使用信号量进行环间同步
  compat.linuxkpi.semaphores=1
# 启用渲染 C 状态 6 节能
  compat.linuxkpi.enable_rc6=7
# 启用显示 C 状态节能
  compat.linuxkpi.enable_dc=2
# 启用帧缓冲压缩以节能
  compat.linuxkpi.enable_fbc=1
```

过去使用的旧设置如下，但现在已不再使用：

```sh,label=sh
# 使用 graphics/drm-kmod 包的 INTEL DRM（旧）
  drm.i915.enable_rc6=7
  drm.i915.semaphores=1
  drm.i915.intel_iommu_enabled=1
```

## 更新 2 – AMD CPU 温度 {#更新-2-–-amd-cpu-温度}

Intel CPU 用 **coretemp(4)** 内核模块；AMD CPU 的额外温度信息，则由 **amdtemp(4)** 内核模块提供。

## 更新 3 – Suspend/Resume 提示 {#更新-3-–-suspend-resume-提示}

挂起/恢复子系统最大的敌人，是 BIOS/UEFI 固件中的缺陷。有时禁用 *Bluetooth* 能解决问题，比如在 *Lenovo ThinkPad T420s* 上就是如此。在 *Lenovo ThinkPad X240* 上，则是禁用 *TPM*（*Trusted Platform Module*）。

## 更新 4 – Intel Speed Shift {#更新-4-–-intel-speed-shift}

我用的是一台相当不错、但也相当老的 2011 年 *ThinkPad W520*，所以这个选项对我来说还是个谜——不过用较新系统的人也许会受益。

从 *Intel Skylake*（第六代）CPU 开始，FreeBSD 就能利用 *Intel Speed Shift* 技术了。你可以在 [**hwpstate_intel(4)**](https://man.freebsd.org/hwpstate_intel) 手册页中了解更多。要启用它，请在 **/boot/loader.conf** 中添加以下行：

```ini,label=ini
machdep.hwpstate_pkg_ctrl=0
```

然后在 **/etc/sysctl.conf** 文件中，你需要为每个 CPU 线程（而非核心）都添加一行，使用你期望的设置：

```ini,label=ini
dev.hwpstate_intel.N.epp=Y
```

这里的 **N** 代表线程编号。双核四线程的 CPU 会有 4 行这样的设置；八核八线程的 CPU 则有 8 行。

**Y** 的取值含义如下：

- **0** – 最大性能
- **50** – 平衡（默认）
- **100** – 最大节能

若想最大限度省电，可以给所有线程都用 **100**，如下所示：

```ini,label=ini
dev.hwpstate_intel.0.epp=100
dev.hwpstate_intel.1.epp=100
dev.hwpstate_intel.2.epp=100
dev.hwpstate_intel.3.epp=100
dev.hwpstate_intel.4.epp=100
dev.hwpstate_intel.5.epp=100
dev.hwpstate_intel.6.epp=100
dev.hwpstate_intel.7.epp=100
```

当然，你也可以让一个线程跑满性能、留一个线程平衡，其余线程省电，如下所示：

```ini,label=ini
dev.hwpstate_intel.0.epp=0
dev.hwpstate_intel.1.epp=50
dev.hwpstate_intel.2.epp=100
dev.hwpstate_intel.3.epp=100
dev.hwpstate_intel.4.epp=100
dev.hwpstate_intel.5.epp=100
dev.hwpstate_intel.6.epp=100
dev.hwpstate_intel.7.epp=100
```

… 而插着电源而不是用电池时，你也许想让所有线程都放开性能，把值全设为 **0**。

![](https://vermaden.wordpress.com/wp-content/uploads/2018/11/unlimited-power.gif?w=960)

以下是具体设置示例。

```ini,label=ini
dev.hwpstate_intel.0.epp=0
dev.hwpstate_intel.1.epp=0
dev.hwpstate_intel.2.epp=0
dev.hwpstate_intel.3.epp=0
dev.hwpstate_intel.4.epp=0
dev.hwpstate_intel.5.epp=0
dev.hwpstate_intel.6.epp=0
dev.hwpstate_intel.7.epp=0
```

理想情况下，插着电源时用 *performance*（性能）设置，用电池时则运行 *power save*（节能）模式。下面这个简单脚本就能做到，让它跑在 **cron(8)** 里即可。

```sh,label=sh
#! /bin/sh

case $( sysctl -n hw.acpi.acline ) in

  (0) # BATTERY
    doas sysctl dev.hwpstate_intel.0.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.1.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.2.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.3.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.4.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.5.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.6.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.7.epp=100 1> /dev/null 2> /dev/null
    ;;

  (1) # AC
    doas sysctl dev.hwpstate_intel.0.epp=0   1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.1.epp=50  1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.2.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.3.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.4.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.5.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.6.epp=100 1> /dev/null 2> /dev/null
    doas sysctl dev.hwpstate_intel.7.epp=100 1> /dev/null 2> /dev/null
    ;;

esac
```

… 下面是 **crontab(5)** 的条目。我这里假设你已经具备所需的 **doas(1)** 权限。如果你使用 **sudo(8)**，请相应修改脚本。

```sh,label=sh
% crontab -l
# INTEL/SPEED/SHIFT
  * * * * * ~/scripts/acpi-intel-speed-shift.sh
```

遗憾的是，我手头没有搭载 Intel Speed Shift CPU 的笔记本，所以不确定前两个线程分别设为 **0** 和 **50** 是否最佳。也许把所有线程都设为 **100** 更省电。等将来有了这样的笔记本，我再来更新 🙂

## 更新 5 – Intel CPU 功耗包络 {#更新-5-–-intel-cpu-功耗包络}

看来管理 CPU 速度和功耗的手段实在太少，于是 Intel 又推出了另一种……它叫 Intel RAPL。

幸运的是，FreeBSD 驱动就在这个 Microslop GitHub 仓库里：https://github.com/spagu/intel_rapl。

我没有需要这套玩意儿的笔记本，所以如果你运气不如我，就按那个 Microslop GitHub 页面上的说明操作吧。

保重，vermaden


