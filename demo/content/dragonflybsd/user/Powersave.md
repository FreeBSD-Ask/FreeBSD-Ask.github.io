+++
title = "DragonFly 笔记本节能"
template = "page.html"
weight = 8
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/user/Powersave.md"
nav_key = "dragonflybsd/user/Powersave"
edit_path = "user/Powersave.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "笔记本电脑上的 DragonFly", path = "@/dragonflybsd/user/DragonFlyOnLaptops.md" }
next = { title = "作为 KVM 客户机的 DragonFly", path = "@/dragonflybsd/howtos/kvmguest.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly 笔记本节能\nDragonFly 笔记本节能 { dragonfly 笔记本节能} 以下是一些让 DragonFly 笔记本少耗电、从而运行更久、更凉快的提示。 首先一条一般性建议：把笔记本里的灰尘吹出来。由于笔记本散热方式的特性，这可能对温度产生巨大差异。我见过吹五秒后温度下降约 20°C 的笔记本。 CPU C 状态 { cpu c 状态} 让 CPU 切换到比默认 C1 更低的 C 状态。在 DragonFly 中，这可以通过 hw.acpi.cpu.cx lowest 或 hw.cpu\\[NUM\\].cx lowest sysctl(8) 控制。CPU 必须支持更低状态。用 hw.acpi.cpu.cx lowest 可以一次控制所有 CPU（核心），用 hw.cpu\\[NUM\\].cx lowest 可单独控制每个 CPU。 hw.cpu\\[NUM\\].cx supported 给出受支持 C 状态列表及每个状态的延迟（从 Cx 切换到 C0 需要多久）。 hw.cpu\\[NUM\\].cx usage 给出一些统计。 通常你会希望一次控制所有 CPU： sysctl hw.acpi.cpu.cx lowest=C3 此外，这会启用深度 C 状态： sysctl machdep.mwait.CX.idle=AUTODEEP （注意，可以把这些 sysctl 命令加入 /etc/sysct\nDragonFly 笔记本节能 {#dragonfly-笔记本节能}\nCPU C 状态 {#cpu-c-状态}\n频率调节 {#频率调节}\n背光 {#背光}\n关闭网络接口 {#关闭网络接口}\n未使用的设备 {#未使用的设备}\nAHCI {#ahci}\n其他资源 {#其他资源}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly 笔记本节能 {#dragonfly-笔记本节能}

以下是一些让 DragonFly 笔记本少耗电、从而运行更久、更凉快的提示。

首先一条一般性建议：把笔记本里的灰尘吹出来。由于笔记本散热方式的特性，这可能对温度产生巨大差异。我见过吹五秒后温度下降约 20°C 的笔记本。

## CPU C 状态 {#cpu-c-状态}

让 CPU 切换到比默认 C1 更低的 C 状态。在 DragonFly 中，这可以通过 *hw.acpi.cpu.cx_lowest* 或 *hw.cpu\[NUM\].cx_lowest* [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 控制。CPU 必须支持更低状态。用 *hw.acpi.cpu.cx_lowest* 可以一次控制所有 CPU（核心），用 *hw.cpu\[NUM\].cx_lowest* 可单独控制每个 CPU。*hw.cpu\[NUM\].cx_supported* 给出受支持 C 状态列表及每个状态的延迟（从 Cx 切换到 C0 需要多久）。*hw.cpu\[NUM\].cx_usage* 给出一些统计。

通常你会希望一次控制所有 CPU：

     # sysctl hw.acpi.cpu.cx_lowest=C3

此外，这会启用深度 C 状态：

     # sysctl machdep.mwait.CX.idle=AUTODEEP

（注意，可以把这些 sysctl 命令加入 */etc/sysctl.conf*，使其在启动时自动执行。）

相关的 sysctl 如下所示：

     $ sysctl hw.acpi | grep cx
     hw.acpi.cpu.cx_lowest: C3
     hw.acpi.cpu.cx_lowest_use: C3
     hw.acpi.cpu0.cx_supported: C1/1 C2/1 C3/57
     hw.acpi.cpu0.cx_lowest: C3
     hw.acpi.cpu0.cx_lowest_use: C3
     hw.acpi.cpu0.cx_usage: 3.54% 57.09% 39.36% last 9us
     hw.acpi.cpu1.cx_supported: C1/1 C2/1 C3/57
     hw.acpi.cpu1.cx_lowest: C3
     hw.acpi.cpu1.cx_lowest_use: C3
     hw.acpi.cpu1.cx_usage: 0.00% 9.09% 90.90% last 804us

可能需要把以下行加入 */boot/loader.conf*（例如，在用上述参数调用 sysctl 时，dmesg 中出现“No such file or directory”错误与“no suitable intr cputimer found”消息）：

     # 使用 i8254 作为中断 cputimer
     hw.i8254.intr_disable="0"
     # 获得正确的深度 C 状态
     machdep.cpu.mwait.bm_sts="0"

在我的闲置笔记本（Lenovo Thinkpad X61s）上，把最低状态从 C1 改为 C3，功耗约差 2.5W，温度约差 10°C。

ACPI 只支持到 C3 状态，但现代移动 CPU 支持到 C6。可以强制 CPU 进入这些更低状态，但不太推荐。如果真的想试验，必须查阅所用芯片组手册。注意 C5 与 C6 只在无滴答系统中才有意义（DragonFly 不是）。

关于处理器 C 状态的更多一般信息见[这里](http://www.techarp.com/showarticle.aspx?artno=420&pgno=5)。

## 频率调节 {#频率调节}

使用 [powerd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=powerd&section=8) 进行频率调节，把 `powerd_enable="YES"` 加入 */etc/rc.conf*。然后可以在 sysctl 中观察频率值（示例来自 leaf.dragonflybsd.org 机器）：

     $ sysctl hw.acpi.cpu | grep px
     hw.acpi.cpu.px_dom3.available: 2600 1300
     hw.acpi.cpu.px_dom3.members: cpu3(2600)
     hw.acpi.cpu.px_dom3.select: 2600
     hw.acpi.cpu.px_dom2.available: 2600 1300
     hw.acpi.cpu.px_dom2.members: cpu2(2600)
     hw.acpi.cpu.px_dom2.select: 2600
     hw.acpi.cpu.px_dom1.available: 2600 1300
     hw.acpi.cpu.px_dom1.members: cpu1(2600)
     hw.acpi.cpu.px_dom1.select: 2600
     hw.acpi.cpu.px_dom0.available: 2600 1300
     hw.acpi.cpu.px_dom0.members: cpu0(2600)
     hw.acpi.cpu.px_dom0.select: 2600
     hw.acpi.cpu.px_global: 2600

## 背光 {#背光}

把背光调到（可用的）最低。可能有几种方法，你必须找到适合自己的那一种。

可以查看：

- [acpi_video(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpi_video&section=4)——ACPI 视频扩展。应在每台现代笔记本上工作，但接口……混乱……
- [acpi_thinkpad(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpi_thinkpad&section=4)——用于 IBM/Lenovo Thinkpad 笔记本各种功能的 ACPI 驱动。亮度控制在新款笔记本上工作不佳，修复在我的 TODO 中。
- [acpi_toshiba(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpi_toshiba&section=4)——用于 Toshiba 笔记本所用的 HCI（硬件控制接口）的 ACPI 驱动。我没有 Toshiba，未测试。
- [xbacklight(1)](http://pkgsrc.se/x11/xbacklight)——使用 RandR 扩展调节背光亮度的用户态应用。应适用于所有 Intel 图形芯片与较新的 ATI/AMD 芯片。

在我的 X61s 上，用 acpi_video(4) 把背光从 100% 调到 20%（仍完全可用），功耗约差 2.6W。

## 关闭网络接口 {#关闭网络接口}

把未使用的网络接口关闭（ifconfig if\[NUM\] down）。这对功耗与温度都可能有巨大影响，尤其是无线设备。

在我的 X61s 上配合 [ath(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=ath&section=4) 卡，功耗约差 2.5W，温度约差 10°C（根据 [acpi_thinkpad(4)](https://leaf.dragonflybsd.org/cgi/web-man/?command=acpi_thinkpad&section4) 传感器）。

## 未使用的设备 {#未使用的设备}

DragonFly 允许把未使用的设备（未附加驱动）置于 D3（断电）状态。默认没有设备进入 D3，但可以用 hw.pci.do_power_nodriver 可调参数控制（如果没有充分理由不这样做，把它设为 3）。可以在运行时通过卸载模块（即让设备“未使用”）把设备切换到 D3。请注意，模块卸载/加载测试不足，常见情况是卸载模块（或卸载后再加载）会使设备不可用甚至导致系统 panic。

节能效果高度取决于硬件。以下是我的 X61s 上的一些数字：

- [em(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=em&section=4)——无差异
- [ath(4)](https://leaf.dragonflybsd.org/cgi/web-man/?command#ath&section4)——约 0.2W
- [snd_hda(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=snd_hda&section=4)——约 0.3W

[这里](http://www.techarp.com/showarticle.aspx?artno=420&pgno=4)可以找到关于设备 D 状态的更多一般信息。

## AHCI {#ahci}

一些 AHCI 主机总线适配器支持链路电源管理。该功能可以通过按端口的 sysctl 控制，例如在端口 0 与 1 上激活激进电源管理：

     # sysctl hw.ahci0.0.link_pwr_mgmt=2
     # sysctl hw.ahci0.1.link_pwr_mgmt=2

启用 AHCI 链路电源管理可节省约 0.8W。

## 其他资源 {#其他资源}

如果使用兼容的 Intel CPU，corepower(4) 内核模块加载后可以通过以下任一命令报告功耗：

     sysctl hw.sensors 

     systat -sensors
