+++
title = "GEM 与 KMS 的移植"
template = "page.html"
weight = 35
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/GEMdrmKMS.md"
nav_key = "dragonflybsd/developer/GEMdrmKMS"
edit_path = "developer/GEMdrmKMS.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "HAMMER 愿望清单", path = "@/dragonflybsd/developer/hammerwishlist.md" }
next = { title = "手动构建 X 及更多组件", path = "@/dragonflybsd/developer/manually_build_x_and_beyond.md" }
font_preload = [5, 6, 9, 12, 13, 27, 28, 29, 30, 31, 257]
critical_text = "GEM 与 KMS 的移植\nGEM 与 KMS 的移植 { gem 与 kms 的移植} 译者注： 原文称 Mesa 7.4.x 系列没有 驱动，但同页 Xorg 日志中的实际文件名为 ；译文照原文保留。 一个2010 年谷歌编程之夏项目。 学生：David Shao 导师：Matthew Dillon 简介 { 简介} 我们把已经或正在为 Linux 编写的现代显卡驱动移植到 BSD。对 BSD 来说幸运的是，这些驱动所依据的源代码——用户态部分托管在可从 freedesktop.org 访问的 git 存储库中，甚至现在驻留在 Linux 内核中的部分——大多采用与 MIT X 许可证兼容的条款，因此可以直接移植到 BSD，不存在许可问题。 当我们提到 DRM 时，指的是直接渲染管理器，它是一个仲裁各种图形相关服务请求的内核模块。由于这个缩写，DragonFly 的 DRM 模块源代码位于 sys/dev/drm 目录，而 Linux 的 DRM 模块源代码已拆分为 include/drm （存放公共头文件）与 drivers/gpu/drm 。此外，Linux 文件已把厂商特定代码拆到各自独立目录，BSD 应考虑这一变化，因为把所有文件放在一个目录已变得相当笨重。 我们觉得最快的移植路径是通过 DragonFly BSD 项目，但我们希望我们的代码成为移植到所有 BSD 的基础。 致谢 FreeBSD \nGEM 与 KMS 的移植 {#gem-与-kms-的移植}\n简介 {#简介}\n致谢 FreeBSD 项目 {#致谢-freebsd-项目}\n目标 {#目标}\n免责声明 {#免责声明}\n测试机器 {#测试机器}\n示例 *\\*dmesg* 输出 {#示例-dmesg-输出}\n**var/log/Xorg.0.log** 输出 {#var-log-xorg-0-log-输出}\n状态 {#状态}\n2010 年谷歌编程之夏当前进展 {#_2010-年谷歌编程之夏当前进展}\nminor 与 master 数据结构已移植 {#minor-与-master-数据结构已移植}\n锁定移植几乎完成 {#锁定移植几乎完成}\n后续步骤 {#后续步骤}\n*struct page* 的等价物 {#struct-page-的等价物}\n用户模式设置的 i2c 支持 {#用户模式设置的-i2c-支持}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# GEM 与 KMS 的移植 {#gem-与-kms-的移植}

> **译者注：** 原文称 Mesa 7.4.x 系列没有 `r600_drv.so` 驱动，但同页 Xorg 日志中的实际文件名为 `r600_dri.so`；译文照原文保留。

一个[2010 年谷歌编程之夏](http://socghop.appspot.com/gsoc/program/list_projects/google/gsoc2010)项目。

学生：David Shao

导师：Matthew Dillon

## 简介 {#简介}

我们把已经或正在为 Linux 编写的现代显卡驱动移植到 BSD。对 BSD 来说幸运的是，这些驱动所依据的源代码——用户态部分托管在可从 [freedesktop.org](http://cgit.freedesktop.org/) 访问的 git 存储库中，甚至现在驻留在 Linux 内核中的部分——大多采用与 [MIT X 许可证](http://www.opensource.org/licenses/mit-license.php)兼容的条款，因此可以直接移植到 BSD，不存在许可问题。

当我们提到 DRM 时，指的是[直接渲染管理器](http://dri.freedesktop.org/wiki/DRM)，它是一个仲裁各种图形相关服务请求的内核模块。由于这个缩写，DragonFly 的 DRM 模块源代码位于 **sys/dev/drm** 目录，而 Linux 的 DRM 模块源代码已拆分为 **include/drm**（存放公共头文件）与 **drivers/gpu/drm**。此外，Linux 文件已把厂商特定代码拆到各自独立目录，BSD 应考虑这一变化，因为把所有文件放在一个目录已变得相当笨重。

我们觉得最快的移植路径是通过 DragonFly BSD 项目，但我们希望我们的代码成为移植到所有 BSD 的基础。

## 致谢 FreeBSD 项目 {#致谢-freebsd-项目}

必须感谢先前 DRM 移植者（例如 FreeBSD 项目的 Robert Noland）已完成的大量工作：他们把许多早期 DRM 转换为 BSD 内核语义。只需对 FreeBSD 与 DragonFlyBSD 版本的 DRM 做 diff，就能看到转换 Linux 驱动锁定语义的艰苦工作大部分已完成，而且更好的是几乎可以自动完成。此外，FreeBSD 移植已转换了操作 AGP 等硬件设备的调用。

## 目标 {#目标}

我们打算编写一个可移植层，使 BSD 能尽可能多地使用 Linux DRM 代码。X.org / freedesktop.org 相关图形驱动的开发者目前把精力集中在 Linux，因为他们必须尽快让东西在任何地方工作。BSD 有责任跟上这些努力，并回馈这些开发者，以证明他们继续慷慨地以 BSD 许可证兼容条款授权 DRM 代码是值得的。

对 BSD 来说，立即移植 Linux DRM 的 GEM、TTM、KMS 代码尤为重要，因为开发者正在从当前图形驱动中移除用户态模式设置代码。套用 freedesktop.org 开发者告诉我们的话：如果我们不移植这些代码，很快 BSD 将只能使用最简单的 VESA 驱动、1024 x 768 分辨率且无硬件加速。

我们相信，尽量减少与 Linux DRM 代码的差异，是 BSD 跟上最新 DRM 发展的最清晰路径。

## 免责声明 {#免责声明}

上传到实验性 git 分支的代码最多只在两块显卡（都是 Radeon 兼容卡）上验证过。很可能存在这样的系统：用实验性 git 分支替换内核代码后，系统无法使用基于 X.org 的软件。特别是对其他厂商图形硬件（如 Intel 或 Nvidia）的系统一无所知。

我们曾因不幸的实验被迫重启，并导致 UFS2 根文件系统损坏；因此，你也很可能遇到同样情况。只应在没有宝贵或不可替代数据的系统上使用此代码。我们不对代码的适用性作任何保证。

## 测试机器 {#测试机器}

我们的测试机器都使用 Radeon 兼容图形硬件：一台较旧的 Radeon 9200 兼容卡（r200），在 Asus P4B266 32 位 i386 机器上；以及一块 Radeon HD 4550（r600），在 Shuttle SG45H7 64 位 x86_64 机器上。

我们在 x86_64 机器上开发，然后把更改推送到 git 实验分支 **gsocdrmalpha**：

git://leaf.dragonflybsd.org/~davshao/dragonfly.git

然后把更改拉到 i386 机器测试构建与兼容性。

### 示例 *\*dmesg* 输出 {#示例-dmesg-输出}

用于图形的软件，无论是内核还是用户态 Mesa，都出奇地有韧性。只要它能编译，它就会尝试回退到默认行为，处理其他不匹配的组件。在快速的 x86_64 机器上工作，很容易误以为一切正常，除非检查日志。

这里 x86_64 机器似乎加载了正确的内核模块。我们以前曾未意识到某个错误导致内核模块完全未加载，而从消息看像是设备不存在问题。

    drm0: <ATI Radeon HD 4550> on vgapci0
    vgapci0: child drm0 requested pci_enable_busmaster
    info: [drm] Initialized radeon 1.31.0 20080613
    info: [drm] Setting GART location based on new memory map
    info: [drm] Loading RV710 Microcode
    info: [drm] Resetting GPU
    info: [drm] writeback test succeeded in 1 usecs

Radeon 9200 兼容的 i386 机器类似：

    drm0: <ATI Radeon If RV250 9000> on vgapci0
    vgapci0: child drm0 requested pci_enable_busmaster
    info::[drm] AGP at 0xf8000000 64MB
    info::[drm] Initialized radeon 1.31.0 20080613
    info::[drm] Setting GART location based on new memory map
    info::[drm] Loading R200 Microcode
    info::[drm] writeback test succeeded in 1 usecs

### **var/log/Xorg.0.log** 输出 {#var-log-xorg-0-log-输出}

系统某处有 X 服务器最近一次启动及其找到模块的日志。如果安装了第二个 X.org（例如在 */opt/xtest*），位置可能不同，此时应查看 **/opt/xtest/var/log/Xorg.0.log** 而不是 **/var/log/Xorg.0.log**。

以下是快速 x86_64 机器上一个看似正常却失败的案例：我们在 Firefox 3.6.3 中编写此 wiki，系统上正确模块未能加载，但由于机器速度，该应用没有明显问题。

    drmOpenDevice: node name is /dev/dri/card0
    drmOpenDevice: open result is 10, (OK)
    drmOpenByBusid: Searching for BusID pci:0000:01:00.0
    drmOpenDevice: node name is /dev/dri/card0
    drmOpenDevice: open result is 10, (OK)
    drmOpenByBusid: drmOpenMinor returns 10
    drmOpenByBusid: drmGetBusid reports pci:0000:01:00.0
    (EE) AIGLX error: dlopen of /usr/pkg/lib/dri/r600_dri.so failed (Cannot open "/usr/pkg/lib/dri/r600_dri.so")
    (EE) AIGLX: reverting to software rendering
    (II) AIGLX: Loaded and initialized /usr/pkg/lib/dri/swrast_dri.so

Mesa 7.4.x 系列根本*没有* r600_drv.so 驱动，所以当然找不到。Mesa 乐于回退到软件渲染，看起来没大问题。

现在是一个在 x86_64 机器上使用最新 Mesa 以及其他来自 git 的组件、并且驱动被找到的例子：

    [    95.404] drmOpenDevice: node name is /dev/dri/card0
    [    95.405] drmOpenDevice: open result is 11, (OK)
    [    95.405] drmOpenByBusid: Searching for BusID pci:0000:01:00.0
    [    95.405] drmOpenDevice: node name is /dev/dri/card0
    [    95.405] drmOpenDevice: open result is 11, (OK)
    [    95.405] drmOpenByBusid: drmOpenMinor returns 11
    [    95.405] drmOpenByBusid: drmGetBusid reports pci:0000:01:00.0
    [    95.507] (II) AIGLX: enabled GLX_MESA_copy_sub_buffer
    [    95.507] (II) AIGLX: enabled GLX_SGI_make_current_read
    [    95.507] (II) AIGLX: enabled GLX_texture_from_pixmap with driver support
    [    95.507] (II) AIGLX: Loaded and initialized /opt/xtest/lib/dri/r600_dri.so
    [    95.507] (II) GLX: Initialized DRI GL provider for screen 0
    [    95.508] (II) RADEON(0): Setting screen physical size to 508 x 285

i386 r200 机器上的 pkgsrc 确实有支持驱动；因此从日志得到：

    drmOpenDevice: node name is /dev/dri/card0
    drmOpenDevice: open result is 10, (OK)
    drmOpenByBusid: Searching for BusID pci:0000:01:00.0
    drmOpenDevice: node name is /dev/dri/card0
    drmOpenDevice: open result is 10, (OK)
    drmOpenByBusid: drmOpenMinor returns 10
    drmOpenByBusid: drmGetBusid reports pci:0000:01:00.0
    (II) AIGLX: enabled GLX_MESA_copy_sub_buffer
    (II) AIGLX: enabled GLX_SGI_make_current_read
    (II) AIGLX: enabled GLX_SGI_swap_control and GLX_MESA_swap_control
    (II) AIGLX: enabled GLX_texture_from_pixmap with driver support
    (II) AIGLX: Loaded and initialized /usr/pkg/lib/dri/r200_dri.so
    (II) GLX: Initialized DRI GL provider for screen 0
    (II) RADEON(0): Setting screen physical size to 510 x 290

讽刺的是，当我们成功把机器硬锁死时，就知道移植最新 git 版 X.org 栈的方向是对的。这意味着加载了真正的硬件加速模块，而之前的内核无法处理它，这也是必须导入 FreeBSD 最新 DRM 的原因。

## 状态 {#状态}

FreeBSD 9.x current 的最新 DRM 代码已成功移植到 DragonFly BSD（[补丁](https://leaf.dragonflybsd.org/~davshao/r600fbsd.diff)与 git 分支 **r600fbsd** git://leaf.dragonflybsd.org/~davshao/dragonfly.git），并在 x86_64 机器（Shuttle SG45H7）的 Radeon HD 4550 上测试。不过必须记住，只在这一块显卡上测试过，完全不知道 Intel 机器等是否会硬锁死。也没有移植 FreeBSD 已移植过来的大量 Via 驱动。

## 2010 年谷歌编程之夏当前进展 {#_2010-年谷歌编程之夏当前进展}

当前把 Linux DRM 移植到 DragonFly BSD 的工作可在 git 分支 **gsocdrmalpha** 中找到：git://leaf.dragonflybsd.org/~davshao/dragonfly.git

截至 2010 年 7 月 16 日星期五，数周的工作已让我们处在许多好事即将发生的临界点。

### minor 与 master 数据结构已移植 {#minor-与-master-数据结构已移植}

Linux DRM 有用于表示不同设备（例如 */dev/dri/card0*，类似于设备 minor）的数据结构，以及表示拥有使用该设备认证的当前 master 进程的数据结构。这些数据结构现已移植到最新 DragonFly BSD DRM 移植版。minor 最终允许使用双头卡，并且还有传统 minor 与控制 minor 的概念。不过，Linux 有所谓的 VGA 仲裁器代码，BSD 可能没有对应物。

### 锁定移植几乎完成 {#锁定移植几乎完成}

传统 BSD 代码对 DRM 设备使用相当于一个全局锁，而 Linux 代码已改用更多锁，并为 DRM 设备使用不同的全局锁。移植的大部分时间花在仔细更改锁定以适配 Linux 模型，同时让所有机器继续工作；这个过程就是锁死测试机，然后想办法修复。截至 7 月 16 日，我们几乎完全采用 Linux DRM 锁；用 DragonFly BSD 术语翻译，就是使用 *lockmgr*。我们很清楚，在 DragonFly BSD 上尤其有更好的替代方案，但眼下使用最低共同标准只是为了让东西以某种方式工作。

移植 minor/master 数据结构与 Linux DRM 锁定的组合，意味着 DragonFly BSD 非常接近与 Linux DRM 说同一种语言。

## 后续步骤 {#后续步骤}

### *struct page* 的等价物 {#struct-page-的等价物}

每个操作系统都会有可具有各种映射的虚拟内存页抽象，但 Linux 似乎有一个概念，允许映射超过 32 位机器上半部虚拟内存空间（约 1 GB）所分配的虚拟内存。我们正在研究对 DragonFly BSD 的最佳转换——如果情况更糟，也许只能支持图形内存容量较低的卡。

### 用户模式设置的 i2c 支持 {#用户模式设置的-i2c-支持}

感谢 DragonFly BSD 同行开发者，i2c 总线 API 已更新以反映 FreeBSD 后来的工作。我们预期可以把 Linux DRM i2c 回调直接映射到该 API。
