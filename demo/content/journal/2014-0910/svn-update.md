+++
title = "SVN 动态"
template = "page.html"
weight = 659
date = 2026-12-24T06:53:43+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2014-0910/svn-update.md"
nav_key = "journal/2014-0910/svn-update.md"
edit_path = "2014-0910/svn-update.md"
updated = "2026-12-24T06:53:43+08:00"
prev = { title = "FreeBSD 本月动态", path = "@/journal/2014-0910/this-month-in-freebsd.md" }
next = { title = "会议报告", path = "@/journal/2014-0910/conference-report.md" }
font_preload = [5, 6, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "SVN 动态\nSVN 动态 原文：svn update 作者： Glen Barber 又到了一年中的这个时候，FreeBSD 10.1 RELEASE 周期已经开始。本专栏介绍 FreeBSD 10.1 中预计首发的一些激动人心的新功能。 bhyve 的改进 bhyve(8) 是在 FreeBSD 上原生运行的虚拟机管理程序。 bhyve(8) 最初出现在 FreeBSD 10.0 中，此后又加入了许多改进和新功能。 —stable/10@r267399— FreeBSD 10.1 中的 bhyve(8) 将支持 32 位 FreeBSD 客户机虚拟机，而 FreeBSD 10.0 中的版本仅支持 64 位客户机。 —stable/10@r268932— bhyve(8) 现在支持启动使用完整 ZFS 文件系统的 FreeBSD 虚拟机。 —stable/10@r261090— 新增对 ACPI S5 状态的支持，允许客户机使用“软关机”ACPI 功能。 扩展的 ARM 平台支持 FreeBSD 10.1 在 FreeBSD 10.0 引入的 ARM 平台支持基础上，新增了对若干系统、内核更新和用户态更新的支持。 除以下引用的提交外，还新增了对以下主板的支持： CHROMEBOOK COLIBRI COSMIC IMX53 QSB QUARTZ RADXA WANDBOARD 此外，还添加了对\nSVN 动态\nbhyve 的改进\n扩展的 ARM 平台支持\nUEFI 支持\n新的自动挂载设施——**autofs(5)**\n新的系统控制台驱动——**vt(4)**\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# SVN 动态 {#svn-动态}

- 原文：[svn update](http://issue.freebsdfoundation.org/publication/?m=33057&i=230897&p=36)
- 作者：**Glen Barber**

又到了一年中的这个时候，FreeBSD 10.1-RELEASE 周期已经开始。本专栏介绍 FreeBSD 10.1 中预计首发的一些激动人心的新功能。

## bhyve 的改进 {#bhyve-的改进}

**bhyve(8)** 是在 FreeBSD 上原生运行的虚拟机管理程序。**bhyve(8)** 最初出现在 FreeBSD 10.0 中，此后又加入了许多改进和新功能。

—stable/10@r267399—

FreeBSD 10.1 中的 **bhyve(8)** 将支持 32 位 FreeBSD 客户机虚拟机，而 FreeBSD 10.0 中的版本仅支持 64 位客户机。

—stable/10@r268932—

**bhyve(8)** 现在支持启动使用完整 ZFS 文件系统的 FreeBSD 虚拟机。

—stable/10@r261090—

新增对 ACPI S5 状态的支持，允许客户机使用“软关机”ACPI 功能。

## 扩展的 ARM 平台支持 {#扩展的-arm-平台支持}

FreeBSD 10.1 在 FreeBSD 10.0 引入的 ARM 平台支持基础上，新增了对若干系统、内核更新和用户态更新的支持。

除以下引用的提交外，还新增了对以下主板的支持：

- CHROMEBOOK
- COLIBRI
- COSMIC
- IMX53-QSB
- QUARTZ
- RADXA
- WANDBOARD

此外，还添加了对称多处理（SMP）支持，所有支持 SMP 的主板的内核配置文件现在默认启用 SMP。

—stable/10@r266000—

现在可以通过设置 u-boot 环境变量 `loaderdev` 来指定启动设备，例如 `loaderdev=/dev/mmcsd0p1`。如果 u-boot 环境中未指定启动设备，将回退到设备探测机制来确定启动设备。

## UEFI 支持 {#uefi-支持}

从 FreeBSD-Current 合并了对 FreeBSD/amd64 加载器的更改，提供对 UEFI 启动的支持。FreeBSD 10.1-RELEASE 将同时支持 UEFI 和 BIOS 启动机制，10.1 发布时将分别提供独立的 ISO 和 U 盘镜像。未来版本计划将 UEFI 和 BIOS 启动支持合并到单个镜像中。

UEFI 支持开发的大部分工作由 FreeBSD 基金会赞助。

## 新的自动挂载设施——**autofs(5)** {#新的自动挂载设施——autofs-5}

新的文件系统自动挂载设施 **autofs(5)** 从 FreeBSD-Current 合并而来。新的自动挂载器类似于其他类 UNIX 操作系统（如 Apple OS X 和 Solaris）中的实现，使用标准化的、兼容 Sun 的配置文件。

**autofs(5)** 实现的开发由 FreeBSD 基金会赞助。

## 新的系统控制台驱动——**vt(4)** {#新的系统控制台驱动——vt-4}

**vt(4)** 驱动最初在 9.3-RELEASE 中登场，现在默认可用，无需重新编译内核。**vt(4)** 驱动是与 KMS（内核模式设置）显卡集成的系统控制台驱动。

在 **vt(4)** 驱动出现之前，Xorg 环境启动后无法切回系统虚拟终端。本次更改新增了一个 **loader(8)** 可调参数 `kern.vty`，将其设置为 `vt` 时激活 **vt(4)** 虚拟终端驱动。

自 FreeBSD 9.3-RELEASE 以来，**vt(4)** 驱动经历了大量更新和增强，并将对新系统控制台驱动的支持添加到了多种非 x86 架构，如 powerpc64。

**vt(4)** 的大部分开发工作以及自 FreeBSD 9.3-RELEASE 以来的性能改进和更新，由 FreeBSD 基金会赞助。

---

**Glen Barber** 大约在 2007 年以爱好者身份深度参与 FreeBSD 项目。此后他参与过多种工作，最近的岗位让他能够专注于 FreeBSD 项目的系统管理和发布工程。Glen 居住在美国宾夕法尼亚州。
