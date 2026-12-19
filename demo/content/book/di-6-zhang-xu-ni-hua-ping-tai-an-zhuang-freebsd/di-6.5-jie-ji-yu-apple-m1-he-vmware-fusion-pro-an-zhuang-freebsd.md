+++
title = "6.5 基于 Apple M1 和 VMware Fusion Pro 安装 FreeBSD"
template = "page.html"
weight = 36
date = 2026-07-03T01:23:53+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.5-jie-ji-yu-apple-m1-he-vmware-fusion-pro-an-zhuang-freebsd.md"
nav_key = "book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.5-jie-ji-yu-apple-m1-he-vmware-fusion-pro-an-zhuang-freebsd"
edit_path = "di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.5-jie-ji-yu-apple-m1-he-vmware-fusion-pro-an-zhuang-freebsd.md"
updated = "2026-07-03T01:23:53+08:00"
prev = { title = "6.4 基于 Apple M1 和 Parallels Desktop 安装 FreeBSD", path = "@/book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.4-jie-ji-yu-apple-m1-he-parallels-desktop-an-zhuang-freebsd.md" }
next = { title = "7.1 虚拟控制台和终端", path = "@/book/di-7-zhang-ming-ling-xing-huan-jing/di-7.1-jie-xu-ni-kong-zhi-tai-he-zhong-duan.md" }
font_preload = [5, 6, 7, 8, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "6.5 基于 Apple M1 和 VMware Fusion Pro 安装 FreeBSD\n6.5 基于 Apple M1 和 VMware Fusion Pro 安装 FreeBSD { 6 5 基于 apple m1 和 vmware fusion pro 安装 freebsd} 在 macOS 15.7.3 与 VMware Fusion Professional 26H1 (25388279) 环境下，FreeBSD 16.0 可正常安装运行。 注意 不建议使用 macOS 14，可能因兼容性问题导致键盘无法输入，需特别注意。 6.5.1 下载 FreeBSD { 下载 freebsd} 首先需下载适用于 Apple M1 架构的 FreeBSD 镜像。Apple M1 采用 ARM 架构，请下载名称中包含 的镜像。 切勿 下载 架构的镜像，否则虚拟机将无法正常运行。 6.5.2 配置虚拟机 { 配置虚拟机} 镜像下载完成后，开始配置虚拟机。点击创建自定义虚拟机（Create a custom virtual machine），然后点击继续（Continue）： 在操作系统选择界面，点击“Other”，右侧选择当前最新的“FreeBSD 15 64 bit Arm”（Fusion 目前只有 15 的模板但对 16 同样适用），然后点击继续（Continue）： 选择虚拟磁盘：选中“新建虚拟磁盘”，容量稍后可调整。然后点击继续（Continue）： 在“完成”页面，\n6.5 基于 Apple M1 和 VMware Fusion Pro 安装 FreeBSD {#_6-5-基于-apple-m1-和-vmware-fusion-pro-安装-freebsd}\n6.5.1 下载 FreeBSD {#下载-freebsd}\n6.5.2 配置虚拟机 {#配置虚拟机}\n6.5.3 安装 FreeBSD 虚拟机 {#安装-freebsd-虚拟机}\n6.5.4 虚拟机增强工具 {#虚拟机增强工具}\npkg ins open-vm-tools\ncd /usr/ports/emulators/open-vm-tools/\nmake install clean\n6.5.5 调整分辨率 {#调整分辨率}\n6.5.6 配置桌面 {#配置桌面}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 6.5 基于 Apple M1 和 VMware Fusion Pro 安装 FreeBSD {#_6-5-基于-apple-m1-和-vmware-fusion-pro-安装-freebsd}

在 macOS 15.7.3 与 VMware Fusion Professional 26H1 (25388279) 环境下，FreeBSD 16.0 可正常安装运行。

> **注意**
>
> 不建议使用 macOS 14，可能因兼容性问题导致键盘无法输入，需特别注意。

## 6.5.1 下载 FreeBSD {#下载-freebsd}

首先需下载适用于 Apple M1 架构的 FreeBSD 镜像。Apple M1 采用 ARM 架构，请下载名称中包含 `aarch64` 的镜像。**切勿** 下载 `amd64` 架构的镜像，否则虚拟机将无法正常运行。

## 6.5.2 配置虚拟机 {#配置虚拟机}

镜像下载完成后，开始配置虚拟机。点击创建自定义虚拟机（Create a custom virtual machine），然后点击继续（Continue）：

![创建自定义虚拟机](../../assets/vmware-fusion-1.png)

在操作系统选择界面，点击“Other”，右侧选择当前最新的“FreeBSD 15 64-bit Arm”（Fusion 目前只有 15 的模板但对 16 同样适用），然后点击继续（Continue）：

![选择操作系统](../../assets/vmware-fusion-1-2.png)

选择虚拟磁盘：选中“新建虚拟磁盘”，容量稍后可调整。然后点击继续（Continue）：

![选择虚拟磁盘](../../assets/vmware-fusion-1-3.png)

在“完成”页面，预览配置后点击继续（Continue）：

![完成](../../assets/vmware-fusion-1-4.png)

在“命名虚拟机”页面，“存储为”可设置虚拟机名称，此处设为“FreeBSD 16 64-bit Arm”，标签和位置均可自定义。然后点击存储。

![命名虚拟机](../../assets/vmware-fusion-1-5.png)

完成创建后，打开虚拟机设置。

调整处理器数量和内存容量。默认内存配置可能不足（`4096 MB` 即 4 GB），建议适当增加。

![处理器数量和内存容量](../../assets/vmware-fusion-1-6.png)

调整虚拟磁盘容量后，点击应用（Apply）。

![调整虚拟磁盘容量](../../assets/vmware-fusion-1-7.png)

连接 CD/DVD 设备，勾选“Connect CD/DVD Drive”。

![CD/DVD 设备](../../assets/vmware-fusion-1-8.png)

点击“选择镜像”（Choose a disc or disc image），选择下载的 FreeBSD 镜像。

![选择镜像](../../assets/vmware-fusion-1-9.png)

## 6.5.3 安装 FreeBSD 虚拟机 {#安装-freebsd-虚拟机}

![安装界面](../../assets/vmware-fusion-5.png)

![安装界面](../../assets/vmware-fusion-6.png)

## 6.5.4 虚拟机增强工具 {#虚拟机增强工具}

- 使用 pkg 安装：

```sh,label=sh
# pkg ins open-vm-tools
```

- 使用 Ports 安装：

```sh,label=sh
# cd /usr/ports/emulators/open-vm-tools/
# make install clean
```

无需额外配置。

## 6.5.5 调整分辨率 {#调整分辨率}

将 `efi_max_resolution="1080p"` 写入 **/boot/loader.conf** 文件即可将虚拟机分辨率设为 1920x1080。参见虚拟控制台和终端章节。

## 6.5.6 配置桌面 {#配置桌面}

![桌面界面](../../assets/vmware-fusion-7.png)
