+++
title = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Soobin Rho"
template = "page.html"
weight = 85
date = 2026-12-17T05:15:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue/ren-shi-2023-nian-can-yu-freebsd-gu-ge-bian-cheng-zhi-xia-xiang-mu-de-xue-sheng-soobin-rho.md"
nav_key = "articles/2023-nian-9-yue/ren-shi-2023-nian-can-yu-freebsd-gu-ge-bian-cheng-zhi-xia-xiang-mu-de-xue-sheng-soobin-rho"
edit_path = "2023-nian-9-yue/ren-shi-2023-nian-can-yu-freebsd-gu-ge-bian-cheng-zhi-xia-xiang-mu-de-xue-sheng-soobin-rho.md"
updated = "2026-12-17T05:15:29+08:00"
prev = { title = "FreeBSD v14：恪守类 Unix 操作系统传统，提升安全性与性能", path = "@/articles/2023-nian-12-yue/freebsd-keeps-unix-like-os-alive-boosts-security-and-performance-with-v14.md" }
next = { title = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Aymeric Wibo", path = "@/articles/2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-aymeric-wibo.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Soobin Rho\n认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Soobin Rho { 认识 2023 年参与 freebsd 谷歌编程之夏项目的学生 soobin rho} 原链接：Meet the 2023 FreeBSD Google Summer Of Code Students: Soobin Rho 发布日期：2023 8 24 译者：ykla & ChatGPT 自 2005 年谷歌编程之夏创办以来，FreeBSD 项目一直参与其中，并深感自豪。2023 年度项目接近尾声，基金会邀请几位参与该项目的学生，聊聊他们自己，也聊聊参与这个项目的经历。 问：请简单介绍一下你自己，以及你目前的学业进展。 我是 Soobin Rho，在位于南达科他州的奥古斯塔纳大学读第三年，预计 2025 年毕业。我学的是哲学、数学和计算机科学。 我出生于韩国，在迪拜长大，几年前来到美国上大学。我的目标是白天在一家优秀的、有使命感的公司工作，空闲时间则做自己真正关心的事，比如围绕环境和可持续性开展开源项目。 问：你以前参加过谷歌编程之夏吗？ 没有，2023 年的 GSoC 是我第一次参加。我第一次听说 GSoC 是在 Hacker News 上。有评论说 FreeBSD 也是参与的开源项目之一，所以我就申请了。我的项目是从 FreeBSD 维基的 GSoC 项目创意清单里选的。 问：你为什么想\n认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Soobin Rho {#认识-2023-年参与-freebsd-谷歌编程之夏项目的学生-soobin-rho}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Soobin Rho {#认识-2023-年参与-freebsd-谷歌编程之夏项目的学生-soobin-rho}

- 原链接：[Meet the 2023 FreeBSD Google Summer Of Code Students: Soobin Rho](https://freebsdfoundation.org/blog/meet-the-2023-freebsd-google-summer-of-code-students-soobin-rho/)
- 发布日期：2023-8-24
- 译者：ykla & ChatGPT

自 2005 年谷歌编程之夏创办以来，FreeBSD 项目一直参与其中，并深感自豪。2023 年度项目接近尾声，基金会邀请几位参与该项目的学生，聊聊他们自己，也聊聊参与这个项目的经历。

**问：请简单介绍一下你自己，以及你目前的学业进展。**

我是 Soobin Rho，在位于南达科他州的奥古斯塔纳大学读第三年，预计 2025 年毕业。我学的是哲学、数学和计算机科学。

我出生于韩国，在迪拜长大，几年前来到美国上大学。我的目标是白天在一家优秀的、有使命感的公司工作，空闲时间则做自己真正关心的事，比如围绕环境和可持续性开展开源项目。

**问：你以前参加过谷歌编程之夏吗？**

没有，2023 年的 GSoC 是我第一次参加。我第一次听说 GSoC 是在 Hacker News 上。有评论说 FreeBSD 也是参与的开源项目之一，所以我就申请了。我的项目是从 FreeBSD 维基的 GSoC 项目创意清单里选的。

**问：你为什么想参与 FreeBSD 的工作？**

我试过很多操作系统（这里就不一一列举了），也试过很多桌面环境。不过最终，至少就目前而言，我认定自己最喜欢的编码环境是 FreeBSD 配 vim 和 tmux，不要桌面环境，只用终端。

当然，需要用到图形界面时，我偶尔还是会回到其他操作系统。但感觉就是对了。我的开发工作全都在 FreeBSD 上做。参加 2023 年的 GSoC 是我第一次为 FreeBSD 做贡献，但我也打算继续做贡献者，并继续维护 mfsBSD 集成。

**问：请简单介绍一下你的谷歌编程之夏项目。**

说到 mfsBSD，它是 Matuska 在 2007 年创建的，mfs 代表内存文件系统。基本上，只要把 mfsBSD 装进系统并从它启动，整个操作系统就都在内存文件系统里运行了。这意味着你可以做很多事，比如系统恢复和诊断。我尤其喜欢把 mfsBSD 用在我那台只有一块硬盘的笔记本上。我可以从这块硬盘启动 mfsBSD，然后再把 FreeBSD 装回同一块硬盘。由于 mfsBSD 的每个文件都已移入并加载到内存文件系统，原始磁盘甚至可以删掉，再用 mfsBSD 里的 `bsdinstall` 覆盖成一个全新的 FreeBSD 实例。

我的项目把 mfsBSD 集成进 FreeBSD 发布工具集，因此 mfsBSD 镜像（磁盘用 .img，光盘用 .iso）现在可以在 FreeBSD 主页上获取。【注 1】

**问：到目前为止，你从这段经历中学到了什么？**

在接手这个项目之前，我对 MAKE(1) 一无所知。阅读 `/usr/src/Makefile` 和 `/usr/src/release/Makefile` 对我帮助很大。读 `/usr/src/release/Makefile.vm` 也让我获益极大，事实上，我的很多代码都是基于这些 makefile 的。

**问：参与 FreeBSD 项目的感受如何？**

有趣又令人兴奋！每周和导师 Joseph Mingrone、Juraj Lutter 开会很有意思。看到自己的代码生成出我自己能用、也能给许多需要的人用的 mfsBSD 镜像，真让人兴奋。


<https://wiki.freebsd.org/SummerOfCode2023Projects/IntegrateMfsBSDIntoTheReleaseBuildingTools>
