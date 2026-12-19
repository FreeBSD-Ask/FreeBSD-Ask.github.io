+++
title = "2023 年 FreebBSD 谷歌编程之夏学生介绍：Raghav Sharma"
template = "page.html"
weight = 118
date = 2026-12-16T23:59:58Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/meet-the-2023-freebsd-google-summer-of-code-students-raghav-sharma.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/meet-the-2023-freebsd-google-summer-of-code-students-raghav-sharma"
edit_path = "2023-nian-9-yue-yi-qian/meet-the-2023-freebsd-google-summer-of-code-students-raghav-sharma.md"
updated = "2026-12-16T23:59:58Z"
prev = { title = "FreeBSD Bhyve 上的 PCI 直通", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-bhyvedepci-passthrough.md" }
next = { title = "2023 年 7 月软件开发项目进展报道", path = "@/articles/2023-nian-9-yue-yi-qian/july-2023-software-development-projects-update.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "2023 年 FreebBSD 谷歌编程之夏学生介绍：Raghav Sharma\n2023 年 FreebBSD 谷歌编程之夏学生介绍：Raghav Sharma { 2023 年 freebbsd 谷歌编程之夏学生介绍 raghav sharma} 原文链接：Meet the 2023 FreeBSD 谷歌编程之夏 Students: Raghav Sharma 发布日期：2023 年 8 月 24 日 译者：ykla & ChatGPT FreeBSD 项目自 2005 年谷歌编程之夏创办起就参与其中，我们对此深感自豪。2023 年度活动接近尾声，基金会邀请了几位参加谷歌编程之夏的学生，谈谈自己以及与项目合作的经验。 问：请简要介绍一下你自己，以及你目前在求学路上的哪个阶段？ 我叫 Raghav Sharma，是印度的一名本科生，攻读电子工程技术学士学位。目前我在读 B.Tech【译者注：B.Tech 是技术学士学位的缩写】的最后一年。我感兴趣的方向是系统编程、内核开发、编译器和后端项目。 问：你之前有参与过谷歌编程之夏项目吗？ 有的。我在 2022 年参加了谷歌编程之夏，在 Haiku 组织下把 XFS 文件系统驱动移植到 HaikuOS。 问：你为什么想参与 FreeBSD 项目？ FreeBSD 项目给了我一个绝佳机会，让我更深入地接触系统编程和内核开发。社区正在开展许多出色的项目，我想去探索这些想法。 问：请简单介绍一下你的谷歌编程之夏项目。 我的项\n2023 年 FreebBSD 谷歌编程之夏学生介绍：Raghav Sharma {#_2023-年-freebbsd-谷歌编程之夏学生介绍-raghav-sharma}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 2023 年 FreebBSD 谷歌编程之夏学生介绍：Raghav Sharma {#_2023-年-freebbsd-谷歌编程之夏学生介绍-raghav-sharma}

- 原文链接：[Meet the 2023 FreeBSD 谷歌编程之夏 Students: Raghav Sharma](https://freebsdfoundation.org/blog/meet-the-2023-freebsd-google-summer-of-code-students-raghav-sharma/)
- 发布日期：2023 年 8 月 24 日
- 译者：ykla & ChatGPT

FreeBSD 项目自 2005 年谷歌编程之夏创办起就参与其中，我们对此深感自豪。2023 年度活动接近尾声，基金会邀请了几位参加谷歌编程之夏的学生，谈谈自己以及与项目合作的经验。

**问：请简要介绍一下你自己，以及你目前在求学路上的哪个阶段？**

我叫 Raghav Sharma，是印度的一名本科生，攻读电子工程技术学士学位。目前我在读 B.Tech【译者注：B.Tech 是技术学士学位的缩写】的最后一年。我感兴趣的方向是系统编程、内核开发、编译器和后端项目。

**问：你之前有参与过谷歌编程之夏项目吗？**

有的。我在 2022 年参加了谷歌编程之夏，在 Haiku 组织下把 XFS 文件系统驱动移植到 HaikuOS。

**问：你为什么想参与 FreeBSD 项目？**

FreeBSD 项目给了我一个绝佳机会，让我更深入地接触系统编程和内核开发。社区正在开展许多出色的项目，我想去探索这些想法。

**问：请简单介绍一下你的谷歌编程之夏项目。**

我的项目目标是为 FreeBSD 内核添加 SquashFS 驱动支持。SquashFS 是只读文件系统，能把整个文件系统或单个目录压缩后写入其他设备、分区或普通文件，再直接挂载。SquashFS 有两种实现：一是 Linux 内核驱动，二是 SquashFuse 项目。我参考这两种实现，把驱动移植到 FreeBSD 内核。编程之夏已接近尾声，我也完成了驱动实现。现在 SquashFS 已支持 mount(8)、目录、文件和符号链接。

**问：迄今为止，你从这次经历中学到了什么？**

到目前为止，我学到的东西包括：

- FreeBSD VFS 层的内部机制，比如内核如何通过一套漂亮的 API 管理多个文件系统。大部分时间都花在探索和理解这些机制上。
- 软件常用的几种压缩技术，如 zlib、zstd 等，以及为什么需要压缩。
- 更深入的文件系统理论，以及可以用哪些技术减少磁盘寻道、最大化性能。
- 其他 FreeBSD 内核文件系统的实现细节，比如 ext2fs、nullfs、tarfs 等。

**问：和 FreeBSD 项目合作的感觉怎么样？**

到目前为止，感觉非常棒。感谢导师 Chuck Tuffli 带我入门：帮我搭建开发环境，指引我查阅 SquashFS 实现所需的文档等。

社区也非常友好、活跃。
