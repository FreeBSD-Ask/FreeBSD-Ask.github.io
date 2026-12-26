+++
title = "3.5 DragonFly BSD 概论"
template = "page.html"
weight = 24
slug = "di-3-5-jie-dragonfly-bsd-gai-lun"
date = 2026-06-25T16:49:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.5-jie-dragonfly-bsd-gai-lun.md"
nav_key = "book/di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.5-jie-dragonfly-bsd-gai-lun.md"
edit_path = "di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.5-jie-dragonfly-bsd-gai-lun.md"
updated = "2026-06-25T16:49:09+08:00"
prev = { title = "3.4 OpenBSD 概论", path = "@/book/di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.4-jie-openbsd-gai-lun.md" }
next = { title = "4.1 Windows 用户迁移指南", path = "@/book/di-4-zhang-qian-yi-zhi-nan/di-4.1-jie-windows-yong-hu-qian-yi-zhi-nan.md" }
font_preload = [5, 6, 7, 9, 13, 16, 27, 28, 29, 30, 257]
critical_text = "3.5 DragonFly BSD 概论\n3.5 DragonFly BSD 概论 DragonFly BSD（蜻蜓 BSD）是一种基于 FreeBSD 4.8 衍生而来的类 UNIX 系统。该项目由 Matthew Dillon（20 世纪 80 年代末至 90 年代初的 Amiga 开发者，1994 至 2003 年间的 FreeBSD 开发者）于 2003 年 6 月启动，并于 2003 年 7 月正式发布于 FreeBSD 邮件列表。 Dillon 启动 DragonFly BSD 项目，是因为他对 FreeBSD 5 采用的 SMP（对称多处理）并行计算架构有不同判断。SMP 是指多个处理器共享同一内存空间的架构设计，他认为该设计可能引入不必要的性能开销。这一技术分歧导致与 FreeBSD 核心开发团队的讨论，最终促成了独立项目。尽管存在技术路径差异，DragonFly BSD 与 FreeBSD 项目在错误修复和驱动程序更新等领域仍保持协作关系。 DragonFly BSD 继承了 FreeBSD 4 的技术路线，同时在多个关键系统层面做了创新设计，包括轻量级内核线程实现机制和 HAMMER/HAMMER2 文件系统等核心组件。DragonFly BSD 的部分设计理念受到了 AmigaOS 架构的启发。 截至 2026 年 6 月，DragonFly BSD 的最新版本为 6.4.2（2025 年 5 月发布\n3.5 DragonFly BSD 概论\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 3.5 DragonFly BSD 概论 {#_3-5-dragonfly-bsd-概论}

DragonFly BSD（蜻蜓 BSD）是一种基于 FreeBSD 4.8 衍生而来的类 UNIX 系统。该项目由 Matthew Dillon（20 世纪 80 年代末至 90 年代初的 Amiga 开发者，1994 至 2003 年间的 FreeBSD 开发者）于 2003 年 6 月启动，并于 2003 年 7 月正式发布于 [FreeBSD 邮件列表](https://lists.freebsd.org/pipermail/freebsd-current/2003-July/006889.html)。

Dillon 启动 DragonFly BSD 项目，是因为他对 FreeBSD 5 采用的 SMP（对称多处理）并行计算架构有不同判断。SMP 是指多个处理器共享同一内存空间的架构设计，他认为该设计可能引入不必要的性能开销。这一技术分歧导致与 FreeBSD 核心开发团队的讨论，最终促成了独立项目。尽管存在技术路径差异，DragonFly BSD 与 FreeBSD 项目在错误修复和驱动程序更新等领域仍保持协作关系。

DragonFly BSD 继承了 FreeBSD 4 的技术路线，同时在多个关键系统层面做了创新设计，包括轻量级内核线程实现机制和 HAMMER/HAMMER2 文件系统等核心组件。DragonFly BSD 的部分设计理念受到了 AmigaOS 架构的启发。

截至 2026 年 6 月，DragonFly BSD 的最新版本为 6.4.2（2025 年 5 月发布）。6.4 系列新增了对第二类管理程序（Type-2 Hypervisor）的 NVMM 支持、amdgpu 显卡驱动，以及远程挂载 HAMMER2 卷的实验性功能。

从硬件支持现状来看，DragonFly BSD 自带 i915 显卡驱动，架构仅支持 x86-64 平台，未提供 Linux 兼容层。其 DPorts 软件包系统与 FreeBSD Ports 基本保持兼容，当前版本基于 FreeBSD Ports 2024Q3 分支，正在向 2025Q2 推进。需注意 DragonFly BSD 的驱动支持相对滞后，特别是显卡驱动的更新节奏相对较慢。

捐赠 DragonFly BSD：[Sponsoring projects](https://www.dragonflybsd.org/donations/)，目前仅支持国际 PayPal。

DragonFly BSD 的文档相对陈旧，但这并不反映其实际开发进度。DragonFly BSD 的开发仍然活跃，不应因官方文档陈旧而放弃使用。
