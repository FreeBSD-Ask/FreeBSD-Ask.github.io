+++
title = "6.4 基于 Apple M1 和 Parallels Desktop 安装 FreeBSD"
template = "page.html"
weight = 35
date = 2026-06-25T16:49:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.4-jie-ji-yu-apple-m1-he-parallels-desktop-an-zhuang-freebsd.md"
nav_key = "book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.4-jie-ji-yu-apple-m1-he-parallels-desktop-an-zhuang-freebsd"
edit_path = "di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.4-jie-ji-yu-apple-m1-he-parallels-desktop-an-zhuang-freebsd.md"
updated = "2026-06-25T16:49:09+08:00"
prev = { title = "6.3 使用 Hyper-V 安装 FreeBSD", path = "@/book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.3-jie-shi-yong-hyper-v-an-zhuang-freebsd.md" }
next = { title = "6.5 基于 Apple M1 和 VMware Fusion Pro 安装 FreeBSD", path = "@/book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.5-jie-ji-yu-apple-m1-he-vmware-fusion-pro-an-zhuang-freebsd.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "6.4 基于 Apple M1 和 Parallels Desktop 安装 FreeBSD\n6.4 基于 Apple M1 和 Parallels Desktop 安装 FreeBSD { 6 4 基于 apple m1 和 parallels desktop 安装 freebsd} 在 macOS 15.7.3 与 Parallels Desktop 26.3.3（57507）环境下，FreeBSD 16.0 的图形界面、键盘和鼠标均可正常使用。 警告 本节基于 Apple M1，因此应选择 aarch64 架构的 FreeBSD。 6.4.1 配置虚拟机 { 配置虚拟机} 环境准备就绪后，安装 FreeBSD。下图所示为新建页面，选中“通过映像文件安装 Windows、Linux 或 macOS”，确认并继续。 点击左下角“没有指定源也继续”，确认并继续。 在“请选中您的操作系统”界面中，选中“其他”。 预览操作系统类型，确认并继续。 在“名称和位置”页面中，可调整各项设置。勾选“安装前设定”，确认并继续。 进入配置页面后，可调整各项设置。 在顶部选择“硬件”选项卡，在左侧边栏选择“CD/DVD”，在右侧“源”中选择下载的 FreeBSD 镜像。 预览虚拟机配置后点击继续。 技巧 Parallels Desktop 的默认设置通常已足够，默认使用 UEFI 引导，无需调整硬件配置。 6.4.2 安装 FreeBSD { 安装 freebsd} 开始安装 FreeBSD\n6.4 基于 Apple M1 和 Parallels Desktop 安装 FreeBSD {#_6-4-基于-apple-m1-和-parallels-desktop-安装-freebsd}\n6.4.1 配置虚拟机 {#配置虚拟机}\n6.4.2 安装 FreeBSD {#安装-freebsd}\n6.4.3 CPU 使用率验证 {#cpu-使用率验证}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 6.4 基于 Apple M1 和 Parallels Desktop 安装 FreeBSD {#_6-4-基于-apple-m1-和-parallels-desktop-安装-freebsd}

在 macOS 15.7.3 与 Parallels Desktop 26.3.3（57507）环境下，FreeBSD 16.0 的图形界面、键盘和鼠标均可正常使用。

> **警告**
>
> 本节基于 Apple M1，因此应选择 aarch64 架构的 FreeBSD。

## 6.4.1 配置虚拟机 {#配置虚拟机}

环境准备就绪后，安装 FreeBSD。下图所示为新建页面，选中“通过映像文件安装 Windows、Linux 或 macOS”，确认并继续。

![新建](../../assets/parallels-1.png)

点击左下角“没有指定源也继续”，确认并继续。

![没有指定源也继续](../../assets/parallels-2.png)

在“请选中您的操作系统”界面中，选中“其他”。

![请选中您的操作系统](../../assets/parallels-3.png)

预览操作系统类型，确认并继续。

![预览操作系统类型](../../assets/parallels-3-2.png)

在“名称和位置”页面中，可调整各项设置。勾选“安装前设定”，确认并继续。

![名称和位置](../../assets/parallels-3-3.png)

进入配置页面后，可调整各项设置。

![名称和位置](../../assets/parallels-3-4.png)

在顶部选择“硬件”选项卡，在左侧边栏选择“CD/DVD”，在右侧“源”中选择下载的 FreeBSD 镜像。

![CD/DVD](../../assets/parallels-4.png)

预览虚拟机配置后点击继续。

![CD/DVD](../../assets/parallels-4-1.png)

> **技巧**
>
> Parallels Desktop 的默认设置通常已足够，默认使用 UEFI 引导，无需调整硬件配置。

## 6.4.2 安装 FreeBSD {#安装-freebsd}

开始安装 FreeBSD 系统。

![安装 FreeBSD 系统](../../assets/parallels-8.png)

安装桌面环境后的效果预览：

![桌面界面](../../assets/parallels-9.png)

安装桌面环境后，系统即可正常运行，但分辨率无法调整。

## 6.4.3 CPU 使用率验证 {#cpu-使用率验证}

手动安装 Port **sysutils/htop** 后观察，CPU 使用率正常，无需额外调整。

![htop](../../assets/parallels-10.png)
