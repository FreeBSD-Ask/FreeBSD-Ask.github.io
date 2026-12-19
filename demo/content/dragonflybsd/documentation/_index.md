+++
title = "通用文档"
sort_by = "weight"
template = "section.html"
weight = 2
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/documentation/index.md"
nav_key = "dragonflybsd/documentation/index"
edit_path = "documentation/index.md"
updated = "2026-12-17T14:22:24+08:00"
prev = { title = "常见问题（FAQ）", path = "@/dragonflybsd/faq/FAQ-English.md" }
next = { title = "支持的硬件", path = "@/dragonflybsd/supportedhardware.md" }
font_preload = [5, 6, 9, 10, 13, 27, 28, 29, 30, 31, 32, 257]
critical_text = "通用文档\n通用文档 { 通用文档} 用户信息 { 用户信息} 手册 如何使用 DPorts 硬件 { 硬件} 支持的硬件 笔记本电脑上的 DragonFly 节能 作为 KVM 客户机的 DragonFly 其他 { 其他} 虚拟化：NVMM 虚拟机监控器 Web 浏览器 设置 swapcache 与 Linux 的比较 贡献的软件 术语表 开发者信息 { 开发者信息} 编程 { 编程} 开发 DevFS DragonFly BSD 许可证 DragonFly 技术 内核模块调试 锁定与同步 Git 的典型用法 如何使用 git 提交补丁 DragonFly BSD 源代码完整历史 如何创建用于调试的崩溃转储 在 DragonFly BSD 下进行 C 开发 虚拟内核窥探 代码赏金 项目 { 项目} 项目页面 研究项目页面 检查点特性 NetMP 新内核启动 回归测试 标准符合性项目 网络栈（状态） KTR 增强 HAMMER 愿望清单 GEM DRM KMS 手动构建 X 及更多组件 谷歌编程之夏笔记与页面 { 谷歌编程之夏笔记与页面} 将 DragonFly 移植到 AMD64 架构 在 2008 年谷歌编程之夏期间增强 dma(8) Device Mapper 镜像目标 谷歌编程之夏学生 2008 年谷歌编程之夏项目 2009 年谷歌编程之夏项目 2009 年谷歌编程之夏学生指南 20\n通用文档 {#通用文档}\n用户信息 {#用户信息}\n硬件 {#硬件}\n其他 {#其他}\n开发者信息 {#开发者信息}\n编程 {#编程}\n项目 {#项目}\n谷歌编程之夏笔记与页面 {#谷歌编程之夏笔记与页面}\n开发者笔记 {#开发者笔记}\n面向所有人的 How-To {#面向所有人的-how-to}\n系统相关 {#系统相关}\n应用相关 {#应用相关}\n镜像 {#镜像}\n真实环境中的 DragonFly 与 HAMMER 实现 {#真实环境中的-dragonfly-与-hammer-实现}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 通用文档 {#通用文档}

## 用户信息 {#用户信息}

- [手册](@/dragonflybsd/handbook/_index.md)
- [如何使用 DPorts](@/dragonflybsd/howtos/DPortsUsage.md)

### 硬件 {#硬件}

- [支持的硬件](@/dragonflybsd/supportedhardware.md)
- [笔记本电脑上的 DragonFly](@/dragonflybsd/user/DragonFlyOnLaptops.md)
- [节能](@/dragonflybsd/user/Powersave.md)
- [作为 KVM 客户机的 DragonFly](@/dragonflybsd/howtos/kvmguest.md)

### 其他 {#其他}

- [虚拟化：NVMM 虚拟机监控器](@/dragonflybsd/howtos/nvmm.md)
- [Web 浏览器](@/dragonflybsd/howtos/WebBrowsers.md)
- [设置 swapcache](@/dragonflybsd/howtos/swapcache.md)
- [与 Linux 的比较](@/dragonflybsd/user/Comparison_with_Linux.md)
- [贡献的软件](@/dragonflybsd/user/ContribSoftware.md)
- [术语表](@/dragonflybsd/user/GlossaryOfTerms.md)

## 开发者信息 {#开发者信息}

### 编程 {#编程}

- [开发](@/dragonflybsd/developer/Development.md)
- [DevFS](@/dragonflybsd/developer/devfs.md)
- [DragonFly BSD 许可证](@/dragonflybsd/developer/DragonFly_BSD_License.md)
- [DragonFly 技术](@/dragonflybsd/developer/DragonFly_Technologies.md)
- [内核模块调试](@/dragonflybsd/developer/KmodDebugging.md)
- [锁定与同步](@/dragonflybsd/developer/Locking_and_Synchronization.md)
- [Git 的典型用法](@/dragonflybsd/developer/TypicalGitUsage.md)
- [如何使用 git 提交补丁](@/dragonflybsd/developer/TypicalGitUsage.md)
- [DragonFly BSD 源代码完整历史](@/dragonflybsd/developer/dfly_source_full_history.md)
- [如何创建用于调试的崩溃转储](@/dragonflybsd/user/DebugKernelCrashDumps.md)
- [在 DragonFly BSD 下进行 C 开发](@/dragonflybsd/developer/c_development_under_dragonfly_bsd.md)
- [虚拟内核窥探](@/dragonflybsd/developer/VirtualKernelPeek.md)
- [代码赏金](@/dragonflybsd/developer/Code_Bounties.md)

### 项目 {#项目}

- [项目页面](@/dragonflybsd/developer/ProjectsPage.md)
- [研究项目页面](@/dragonflybsd/developer/researchprojectspage.md)
- [检查点特性](@/dragonflybsd/developer/CheckpointFeatures.md)
- [NetMP](@/dragonflybsd/developer/NetMP.md)
- [新内核启动](@/dragonflybsd/developer/NewkernelBoot.md)
- [回归测试](@/dragonflybsd/developer/RegressionTest.md)
- [标准符合性项目](@/dragonflybsd/developer/StandardsConformanceProject.md)
- [网络栈（状态）](@/dragonflybsd/developer/Status-NetworkStack.md)
- [KTR 增强](@/dragonflybsd/developer/ktrenhancements.md)
- [HAMMER 愿望清单](@/dragonflybsd/developer/hammerwishlist.md)
- [GEM DRM KMS](@/dragonflybsd/developer/GEMdrmKMS.md)
- [手动构建 X 及更多组件](@/dragonflybsd/developer/manually_build_x_and_beyond.md)

## 谷歌编程之夏笔记与页面 {#谷歌编程之夏笔记与页面}

- [将 DragonFly 移植到 AMD64 架构](@/dragonflybsd/developer/AMD64GSoC.md)
- [在 2008 年谷歌编程之夏期间增强 dma(8)](@/dragonflybsd/developer/EnhanceDmaGSoC.md)
- [Device Mapper 镜像目标](@/dragonflybsd/developer/dmmirror.md)
- [谷歌编程之夏学生](@/dragonflybsd/developer/GoogleSoCStudent.md)
- [2008 年谷歌编程之夏项目](@/dragonflybsd/developer/GoogleSoC2008.md)
- [2009 年谷歌编程之夏项目](@/dragonflybsd/developer/gsoc2009.md)
- [2009 年谷歌编程之夏学生指南](@/dragonflybsd/developer/gsoc2009student.md)
- [2010 年谷歌编程之夏项目](@/dragonflybsd/developer/gsoc2010.md)
- [2010 年谷歌编程之夏学生指南](@/dragonflybsd/developer/gsoc2010student.md)
- [2011 年谷歌编程之夏项目](@/dragonflybsd/developer/gsoc2011.md)
- [2011 年谷歌编程之夏学生指南](@/dragonflybsd/developer/gsoc2011student.md)
- [2012 年谷歌编程之夏项目](@/dragonflybsd/developer/gsoc2012.md)
- [2012 年谷歌编程之夏学生指南](@/dragonflybsd/developer/gsoc2012student.md)
- [2014 年谷歌编程之夏创意页面](@/dragonflybsd/developer/gsoc2014ideas.md)

### 开发者笔记 {#开发者笔记}

- [Alex Hornung 待办](@/dragonflybsd/developer/alexh_todo.md)
- [Antonio Huete 待办](@/dragonflybsd/developer/tuxillo_TODO.md)
- [Jan Lentfer（lentferj@）](@/dragonflybsd/developer/lentferj.md)
- [Joe Talbott（josepht@）](@/dragonflybsd/developer/josepht.md)
- [Max Herrgard（luxh）](@/dragonflybsd/developer/luxh.md)
- [Simon Schubert 待办](@/dragonflybsd/developer/SimonsTODOs.md)
- [DPorts 待办](@/dragonflybsd/dports/TODO.md)

## 面向所有人的 How-To {#面向所有人的-how-to}

### 系统相关 {#系统相关}

- [通用设备 How-To](@/dragonflybsd/howtos/HowToDevice.md)
- [如何使用 LiveCD 构建内核](@/dragonflybsd/howtos/HowToBuildKernelFromLiveCD.md)
- [如何创建核心转储](@/dragonflybsd/howtos/HowToCreateACoreDump.md)
- [如何调试 vkernel](@/dragonflybsd/howtos/HowToDebugVKernels.md)
- [如何将 DragonFly 安装为 KVM 客户机](@/dragonflybsd/howtos/HowToKvmGuest.md)
- [如何使用 UHIDD](@/dragonflybsd/howtos/HowToUseUHIDD.md)
- [如何设置压力测试](@/dragonflybsd/howtos/HowToStressTest.md)
- [如何开发内核模块](@/dragonflybsd/howtos/HowTo_Develop_Kernel_Modules.md)
- [如何进行内核开发](@/dragonflybsd/howtos/howtonewkerneldeveloper.md)
- [如何重装 HAMMER](@/dragonflybsd/howtos/howto_reinstall_hammer.md)
- [如何实现 HAMMER PFS 从属镜像](@/dragonflybsd/howtos/hammer-pfs-slave-mirroring.md)
- [如何恢复 HAMMER 文件系统上的数据](@/dragonflybsd/howtos/howtorecoverdataonhammerfs.md)
- [如何使用 HAMMER 文件系统时间滑块工具（Slider）](@/dragonflybsd/howtos/howtoslide.md)
- [如何将 VMware 磁盘迁移到 VirtualBox](@/dragonflybsd/howtos/howtomovevmwaredisk.md)
- [如何移植到 DragonFly](@/dragonflybsd/howtos/howtoporttodragonfly.md)
- [如何使用 DragonFlyBSD 与 natacontrol 设置简易软件 RAID](@/dragonflybsd/howtos/howtosoftwareraid.md)

### 应用相关 {#应用相关}

- [如何创建过滤网桥](@/dragonflybsd/howtos/HowToFilteringBridge.md)
- [如何在同一套隧道中同时使用 pf 处理 IPv6 与 IPv4](@/dragonflybsd/howtos/HowToPF6and4.md)
- [如何在 Firefox 上安装 Flash](@/dragonflybsd/howtos/HowToFirefoxandFlashplayer.md)
- [如何使用 fromcvs](@/dragonflybsd/howtos/HowToFromcvs.md)
- [如何安装 MPD](@/dragonflybsd/howtos/HowToInstallingMPD.md)
- [如何设置 KDE](@/dragonflybsd/howtos/HowToKde.md)
- [如何挂载 Windows 共享](@/dragonflybsd/howtos/HowToMountWindowsShares.md)
- [如何设置 TFTP](@/dragonflybsd/howtos/HowToSetupATFTPServer.md)
- [如何设置 VMware Player](@/dragonflybsd/howtos/HowToVMwarePlayer.md)
- [如何配合 GMail 使用 DMA](@/dragonflybsd/howtos/HowTo_dma_gmail.md)
- [如何设置 ipw2000 驱动程序](@/dragonflybsd/howtos/HowToSetUpIpw2200.md)
- [如何进入桌面](@/dragonflybsd/how_to_get_to_the_desktop.md)

### 镜像 {#镜像}

- [如何使用 Git 镜像 DragonFly](@/dragonflybsd/howtos/How_to_mirror_DragonFly_with_Git.md)

## 真实环境中的 DragonFly 与 HAMMER 实现 {#真实环境中的-dragonfly-与-hammer-实现}

- [面向 Microsoft Windows、Linux、BSD 与 Mac OS X 客户端的实时备份服务器](@/dragonflybsd/real_time_backup_server_for_microsoft_windows__44___linux__44___bsd_and_mac_os_x_clients.md)
