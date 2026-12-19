+++
title = "FreeBSD 2.2-RELEASE 介质变更公告"
template = "page.html"
weight = 818
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/2.2R/install-media.md"
nav_key = "relnotes/2.2R/install-media"
edit_path = "2.2R/install-media.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 2.2-RELEASE 发行公告", path = "@/relnotes/2.2R/announce.md" }
next = { title = "FreeBSD 2.1.7-RELEASE 发行说明", path = "@/relnotes/2.1.7R/notes.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 2.2-RELEASE 介质变更公告\nFreeBSD 2.2 RELEASE 介质变更公告 { freebsd 2 2 release 介质变更公告} 来自 jkh： 2.2 RELEASE 不支持在只有 4MB 内存或 1.2MB 软驱的机器上安装。也就是说，仅支持内存大于 5MB 且配备 1.44MB 软驱的系统。实际上，推荐的最低内存为 8MB。 因此，配置受限且因故无法升级的用户，建议继续使用 2.1.6 RELEASE；它同时支持这两种安装方式，而且在你可能想继续运行此类系统的整个期间，其功能大概都绰绰有余。 对由此可能给部分用户带来的不便，我们深表歉意；但安装介质的空间紧张问题已经困扰我们一段时间了，这或多或少是不可避免的。我们谈论取消 4MB 安装和 1.2MB 软盘支持已经一年多了，全靠一些最不可思议的戏法（你不会想知道的），我们才得以把所有内容留在一张软盘上。既然我们已经跨入 1.44MB/ 6MB 级机器，至少为将来的增强争取到了一些空间，同时仍保持在一张软盘上。 请注意，你仍然可以构建能在 4MB 系统上相当舒适运行的内核，只是不能在一台仅有 4MB 的机器上 安装 。例如，如果你想打造一台 4MB 内存、配置精简的定制机器，可以干脆在另一台专门为此配置的机器上构建它的磁盘。 发行版主页\nFreeBSD 2.2-RELEASE 介质变更公告 {#freebsd-2-2-release-介质变更公告}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 2.2-RELEASE 介质变更公告 {#freebsd-2-2-release-介质变更公告}

*来自 [jkh](mailto:jkh@FreeBSD.org)：*

2.2-RELEASE 不支持在只有 4MB 内存或 1.2MB 软驱的机器上安装。也就是说，仅支持内存大于 5MB 且配备 1.44MB 软驱的系统。实际上，推荐的最低内存为 8MB。

因此，配置受限且因故无法升级的用户，建议继续使用 2.1.6-RELEASE；它同时支持这两种安装方式，而且在你可能想继续运行此类系统的整个期间，其功能大概都绰绰有余。

对由此可能给部分用户带来的不便，我们深表歉意；但安装介质的空间紧张问题已经困扰我们一段时间了，这或多或少是不可避免的。我们谈论取消 4MB 安装和 1.2MB 软盘支持已经一年多了，全靠一些最不可思议的戏法（你不会想知道的），我们才得以把所有内容留在一张软盘上。既然我们已经跨入 1.44MB/>6MB 级机器，至少为将来的增强争取到了一些空间，同时仍保持在一张软盘上。

请注意，你仍然可以构建能在 4MB 系统上相当舒适运行的内核，只是不能在一台仅有 4MB 的机器上*安装*。例如，如果你想打造一台 4MB 内存、配置精简的定制机器，可以干脆在另一台专门为此配置的机器上构建它的磁盘。

[发行版主页](https://www.freebsd.org/releases/)
