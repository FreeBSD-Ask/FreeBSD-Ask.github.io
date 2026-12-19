+++
title = "常见问题（FAQ）"
template = "page.html"
weight = 4
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/faq/FAQ-English.md"
nav_key = "dragonflybsd/faq/FAQ-English"
edit_path = "faq/FAQ-English.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "译者说明", path = "@/dragonflybsd/yi-zhe-shuo-ming.md" }
next = { title = "通用文档", path = "@/dragonflybsd/documentation/_index.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "常见问题（FAQ）\n常见问题（FAQ） { 常见问题 faq} 这是 DragonFly 的官方 FAQ。 译者注： 原文中指向 HowToDPorts 的链接已失效，本站改为指向 DPorts 使用指南。 DragonFly 是否已可用于生产环境？ { dragonfly 是否已可用于生产环境} 是的。目前 DragonFly 总体稳定且运行迅速。第三方软件使用 DPorts，它基于 FreeBSD Ports 集合，包含超过 24,000 个软件包。我们有一个活跃的社区，持续维护这些软件。与任何开源项目一样，如果你发现问题，报告问题会增加他人修复它的机会。 下一个发行版可能有哪些目标？ { 下一个发行版可能有哪些目标} 关于 DragonFly 的新闻与活动，请关注 DragonFly BSD Digest、本 Wiki 以及 DragonFly 邮件列表/新闻组。 是否有类似 FreeBSD STABLE 的稳定分支？ { 是否有类似 freebsd stable 的稳定分支} 我们提供 分支，它们被视为稳定分支。 启动时屏幕出现乱码，或者无法在初始启动菜单暂停。 { 启动时屏幕出现乱码 或者无法在初始启动菜单暂停。} DragonFly 启动时会同时向显示器和串行端口输出。如果启动的计算机连接了“噪声较大”的串行设备，它可能会在启动过程中从该设备读取数据。要禁用启动期间的串行控制台，可创建 文\n常见问题（FAQ） {#常见问题-faq}\nDragonFly 是否已可用于生产环境？ {#dragonfly-是否已可用于生产环境}\n下一个发行版可能有哪些目标？ {#下一个发行版可能有哪些目标}\n是否有类似 FreeBSD -STABLE 的稳定分支？ {#是否有类似-freebsd-stable-的稳定分支}\n启动时屏幕出现乱码，或者无法在初始启动菜单暂停。 {#启动时屏幕出现乱码-或者无法在初始启动菜单暂停。}\n如何加快构建过程？ {#如何加快构建过程}\n但 `make quickworld` / `make quickkernel` 失败了！ {#但-make-quickworld-make-quickkernel-失败了}\n第三方应用（如 ports、yum、apt-get 等）由什么管理？ {#第三方应用-如-ports、yum、apt-get-等-由什么管理}\nDragonFly 支持哪些架构？ {#dragonfly-支持哪些架构}\n如何贡献？ {#如何贡献}\nDragonFly 是否像 *devfs* 那样使用动态 `/dev` 文件系统？ {#dragonfly-是否像-devfs-那样使用动态-dev-文件系统}\nDragonFly 会采用（在此填入名称）技术吗？ {#dragonfly-会采用-在此填入名称-技术吗}\n这个操作系统的正确名称是什么？ {#这个操作系统的正确名称是什么}\n“Fred”是谁？ {#fred-是谁}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 常见问题（FAQ） {#常见问题-faq}

这是 DragonFly 的官方 FAQ。

> **译者注：** 原文中指向 HowToDPorts 的链接已失效，本站改为指向 [DPorts 使用指南](@/dragonflybsd/howtos/DPortsUsage.md)。

### DragonFly 是否已可用于生产环境？ {#dragonfly-是否已可用于生产环境}

是的。目前 DragonFly 总体稳定且运行迅速。第三方软件使用 [DPorts](@/dragonflybsd/howtos/DPortsUsage.md)，它基于 [FreeBSD Ports 集合](http://www.freebsd.org/ports/index.html)，包含超过 24,000 个软件包。我们有一个活跃的社区，持续维护这些软件。与任何开源项目一样，如果你发现问题，[报告问题](https://bugs.dragonflybsd.org/)会增加他人修复它的机会。

### 下一个发行版可能有哪些目标？ {#下一个发行版可能有哪些目标}

关于 DragonFly 的新闻与活动，请关注 [DragonFly BSD Digest](https://www.dragonflydigest.com/)、本 Wiki 以及 [DragonFly 邮件列表/新闻组](https://www.dragonflybsd.org/mailinglists/)。

### 是否有类似 FreeBSD -STABLE 的稳定分支？ {#是否有类似-freebsd-stable-的稳定分支}

我们提供 `DragonFly_RELEASE_X_X` 分支，它们被视为稳定分支。

### 启动时屏幕出现乱码，或者无法在初始启动菜单暂停。 {#启动时屏幕出现乱码-或者无法在初始启动菜单暂停。}

DragonFly 启动时会同时向显示器和串行端口输出。如果启动的计算机连接了“噪声较大”的串行设备，它可能会在启动过程中从该设备读取数据。要禁用启动期间的串行控制台，可创建 `/boot.config` 文件，内容为 `-V`。

### 如何加快构建过程？ {#如何加快构建过程}

可以使用 `make quickworld` 代替 `make buildworld`。它会复用磁盘上已有的工具，显著加快该步骤。对于内核，也有类似的 `quickkernel` 目标。

### 但 `make quickworld` / `make quickkernel` 失败了！ {#但-make-quickworld-make-quickkernel-失败了}

请改用 `make buildworld` 或 `make buildkernel`。

### 第三方应用（如 ports、yum、apt-get 等）由什么管理？ {#第三方应用-如-ports、yum、apt-get-等-由什么管理}

DragonFly 使用 [DPorts](@/dragonflybsd/howtos/DPortsUsage.md)，它是 [FreeBSD Ports 集合](http://www.freebsd.org/ports/index.html)的修补版本，可在 DragonFly 系统上运行。你可以进入所需 Port 的目录并运行 `make config install clean`，从 DPorts 集合构建。二进制软件包可通过 [`pkg(8)`](https://www.dragonflybsd.org/cgi/web-man?command=pkg&section=) 包管理器轻松安装和管理；除非需要非标准选项，否则建议使用二进制软件包。

### DragonFly 支持哪些架构？ {#dragonfly-支持哪些架构}

DragonFly 目前面向 64 位 x86 处理器系列（x86_64）；3.8 版是最后一个支持 32 位处理器（i386）的发行版。目前没有支持其他处理器类型的计划。不过，未来有可能支持 Sparc、PowerPC 或其他系统。如果你计划向 DragonFly 项目提交代码，请记住这一点。

### 如何贡献？ {#如何贡献}

选择一个你感兴趣的主题并开始工作。查看[团队页面](http://www.dragonflybsd.org/team/)了解是否有其他人对同一主题感兴趣，或在[合适的论坛](https://www.dragonflybsd.org/mailinglists/)中询问。你可以[下载源代码](http://www.dragonflybsd.org/download/)，包括操作系统与官方网站的源码，并以统一 diff 格式（`diff -uN`）将补丁发送到 **submit at dragonflybsd.org** 供审阅。订阅同一个 submit [邮件列表/新闻组](https://www.dragonflybsd.org/mailinglists/)，可看到补丁的反馈，并了解它们是否被接受或拒绝。此外，你也可以更新这个 DragonFly Wiki。

请注意，你不必是程序员才能提供帮助。宣传 DragonFly、在各种硬件上测试并报告结果，都能带来很大帮助。尝试新功能并在论坛中报告你的体验。例如，清理 `/etc/rc.d` 只需要 shell 脚本经验；而且项目始终需要更好的文档。

### DragonFly 是否像 *devfs* 那样使用动态 `/dev` 文件系统？ {#dragonfly-是否像-devfs-那样使用动态-dev-文件系统}

DragonFly 拥有动态 `/dev` 文件系统，又称 [devfs(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=devfs&section=ANY)。

### DragonFly 会采用（在此填入名称）技术吗？ {#dragonfly-会采用-在此填入名称-技术吗}

会也不会。功能必须符合本站列出的现有计划；在完成“非必要”工作之前，还有大量现有问题需要解决。不过，如果你愿意投入，它大概率可以实现。[论坛](http://www.dragonflybsd.org/mailinglists/)是获取反馈、寻找同好的绝佳场所。[团队页面](http://www.dragonflybsd.org/team/)也值得一看。

### 这个操作系统的正确名称是什么？ {#这个操作系统的正确名称是什么}

它是 BSD 的一个变种，称为 DragonFly。注意 F 是大写，这并不符合英语正字法。

### “Fred”是谁？ {#fred-是谁}

**Fred** 是 DragonFly BSD [吉祥物](https://www.dragonflybsd.org/images/)的名字，并从[存储库页面](https://gitweb.dragonflybsd.org/)可以看出，它拥有本项目的资产。
