+++
title = "SD 卡"
template = "page.html"
weight = 24
date = 2026-10-21T14:57:34+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/rpicn/edit/main/pei-jian/sd-ka.md"
nav_key = "rpicn/pei-jian/sd-ka"
edit_path = "pei-jian/sd-ka.md"
updated = "2026-10-21T14:57:34+08:00"
prev = { title = "旧版 config.txt 参数", path = "@/rpicn/shu-mei-pai/jiu-ban-config.txt-can-shu.md" }
next = { title = "SSD", path = "@/rpicn/pei-jian/ssd.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "SD 卡\nSD 卡 { sd 卡} 关于 { 关于} 插入树莓派 5 中的树莓派 SD 卡 SD 卡质量是决定树莓派整体用户体验的关键因素。总线速度慢、缺少命令队列，即使性能最强的树莓派型号，表现也会下降。 树莓派官方 microSD 卡支持 DDR50 和 SDR104 总线速度。此外，树莓派 SD 卡支持命令队列（CQ）扩展，该扩展允许对随机读取操作进行一定程度的流水线处理，从而确保最佳性能。 你甚至可以购买预装了最新版树莓派系统的树莓派 SD 卡。 树莓派 SD 卡提供以下容量： 32 GB 64 GB 128 GB 规格 { 规格} 128 GB 树莓派 SD 卡 树莓派 SD 卡采用 SD6.1 SD 规范。 树莓派 SD 卡采用 microSDHC/microSDXC 外形尺寸。 树莓派 SD 卡具有以下速度等级：C10、U3、V30、A2。 下表描述了使用 4 kB 随机数据时树莓派 SD 卡的读取和写入速度： 树莓派型号 接口 读取速度 写入速度 4 DDR50 3,200 IOPS 1,200 IOPS 5 SDR104 5,000 IOPS 2,000 IOPS\nSD 卡 {#sd-卡}\n关于 {#关于}\n规格 {#规格}\nRaspberry Pi 树莓派中文文档\n目录\n词汇表\n编辑日志\n关于我们\n版权说明\n入门\n树莓派系统（Raspberry Pi OS）\n系统配置\nconfig.txt\nLinux 内核\n远程访问\n摄像头软件\n人工智能软件\n树莓派硬件\n经典型单板计算机\nZero 型号\n键盘计算机\n计算模块硬件\n处理器"
+++
# SD 卡 {#sd-卡}

## 关于 {#关于}

![插入树莓派 5 中的树莓派 SD 卡](../../assets/sd-hero.jpg)

插入树莓派 5 中的树莓派 SD 卡

SD 卡质量是决定树莓派整体用户体验的关键因素。总线速度慢、缺少命令队列，即使性能最强的树莓派型号，表现也会下降。

树莓派官方 microSD 卡支持 DDR50 和 SDR104 总线速度。此外，树莓派 SD 卡支持命令队列（CQ）扩展，该扩展允许对随机读取操作进行一定程度的流水线处理，从而确保最佳性能。

你甚至可以购买预装了最新版树莓派系统的树莓派 SD 卡。

树莓派 SD 卡提供以下容量：

* 32 GB
* 64 GB
* 128 GB

## 规格 {#规格}

![128 GB 树莓派 SD 卡](../../assets/microSD.png)

128 GB 树莓派 SD 卡

树莓派 SD 卡采用 SD6.1 SD 规范。

树莓派 SD 卡采用 microSDHC/microSDXC 外形尺寸。

树莓派 SD 卡具有以下速度等级：C10、U3、V30、A2。

下表描述了使用 4 kB 随机数据时树莓派 SD 卡的读取和写入速度：

| 树莓派型号 | 接口 | 读取速度 | 写入速度 |
| --- | :---: | :---: | :---: |
| 4 | DDR50 | 3,200 IOPS | 1,200 IOPS |
| 5 | SDR104 | 5,000 IOPS | 2,000 IOPS |
