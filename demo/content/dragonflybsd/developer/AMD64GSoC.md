+++
title = "将 DragonFly 移植到 AMD64 架构"
template = "page.html"
weight = 38
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/AMD64GSoC.md"
nav_key = "dragonflybsd/developer/AMD64GSoC"
edit_path = "developer/AMD64GSoC.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "2008 年谷歌编程之夏", path = "@/dragonflybsd/developer/GoogleSoC2008.md" }
next = { title = "在 2008 年谷歌编程之夏期间增强 dma(8)", path = "@/dragonflybsd/developer/EnhanceDmaGSoC.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "将 DragonFly 移植到 AMD64 架构\n将 DragonFly 移植到 AMD64 架构 { 将 dragonfly 移植到 amd64 架构} 一个谷歌编程之夏项目。 学生：Jordan Gordeev 导师：Matthew Dillon 这到底是怎么回事？ { 这到底是怎么回事} 本项目旨在凭借人的智慧，把 DragonFly/i386 代码与 FreeBSD/amd64 代码混合，生成 DragonFly/amd64。 我承诺交付什么 { 我承诺交付什么} 1. 可运行的 64 位内核（不包括 Linux 仿真与 NDIS 包装器支持）——期中可用 2. 可工作的非线程 64 位用户态。——期中可用 3. 64 位 SMP。 4. 可工作的线程化 64 位程序。 5. 64 位 vkernel。 6. 32 位应用在 64 位内核上工作。——可选，如果一切顺利 代码在哪？ { 代码在哪} 代码在 Subversion 存储库中：svn://sometimes.studgrad.net/amd64。 当前状态如何？ { 当前状态如何} 内核在启动序列中 leavecrit 之后不久崩溃。 串行控制台可用。 ddb 据称可用。 当前热点：pmap 与 vm 代码。 各种问题与答案 { 各种问题与答案} 问： 我如何构建用于测试的 64 位内核？ 答：执行以下步骤： 1. 2. 3. 你的内核现在位于 。 问： 我如何启\n将 DragonFly 移植到 AMD64 架构 {#将-dragonfly-移植到-amd64-架构}\n这到底是怎么回事？ {#这到底是怎么回事}\n我承诺交付什么 {#我承诺交付什么}\n代码在哪？ {#代码在哪}\n当前状态如何？ {#当前状态如何}\n各种问题与答案 {#各种问题与答案}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 将 DragonFly 移植到 AMD64 架构 {#将-dragonfly-移植到-amd64-架构}

一个[谷歌编程之夏](http://code.google.com/soc/2008)项目。

学生：Jordan Gordeev

导师：Matthew Dillon

## 这到底是怎么回事？ {#这到底是怎么回事}

本项目旨在凭借人的智慧，把 DragonFly/i386 代码与 FreeBSD/amd64 代码混合，生成 DragonFly/amd64。

## 我承诺交付什么 {#我承诺交付什么}

1.  可运行的 64 位内核（不包括 Linux 仿真与 NDIS 包装器支持）——期中可用

2.  可工作的非线程 64 位用户态。——期中可用

3.  64 位 SMP。

4.  可工作的线程化 64 位程序。

5.  64 位 vkernel。

6.  32 位应用在 64 位内核上工作。——可选，如果一切顺利

## 代码在哪？ {#代码在哪}

代码在 Subversion 存储库中：svn://sometimes.studgrad.net/amd64。

## 当前状态如何？ {#当前状态如何}

- 内核在启动序列中 leavecrit 之后不久崩溃。

- 串行控制台可用。

- ddb 据称可用。

- 当前热点：pmap 与 vm 代码。

## 各种问题与答案 {#各种问题与答案}

问：**我如何构建用于测试的 64 位内核？**

答：执行以下步骤：

1.  `cd /usr/src`

2.  `make TARGET_ARCH=amd64 TARGET_PLATFORM=pc64 buildworld`

3.  `make TARGET_ARCH=amd64 TARGET_PLATFORM=pc64 KERNCONF=JG64 buildkernel`

你的内核现在位于 `/usr/obj/usr/src/sys/AMD64_GENERIC/kernel.debug`。

问：**我如何启动 64 位内核？**

答：把 64 位内核复制到方便的位置，例如 `/kernel64`。重启 64 位系统，并在 loader 菜单选择选项 6（按 Esc 转到提示符）。输入以下命令：

1.  `unload`

2.  `unset acpi_load`

3.  `load /kernel64`

4.  `boot`

问：***尝试启动 64 位内核时出现错误：`can't load file '/kernel64': input/output error`。哪里错了？***

答：你的引导加载器尚未准备好加载 64 位内核。需要重新编译并重新安装引导加载器。

如果还有其他问题，请添加到这里，或发邮件到 jgordeev@dir.bg。
