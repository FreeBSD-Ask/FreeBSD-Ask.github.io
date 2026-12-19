+++
title = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Aymeric Wibo"
template = "page.html"
weight = 86
date = 2026-12-17T05:15:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-aymeric-wibo.md"
nav_key = "articles/2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-aymeric-wibo"
edit_path = "2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-aymeric-wibo.md"
updated = "2026-12-17T05:15:29+08:00"
prev = { title = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Soobin Rho", path = "@/articles/2023-nian-9-yue/ren-shi-2023-nian-can-yu-freebsd-gu-ge-bian-cheng-zhi-xia-xiang-mu-de-xue-sheng-soobin-rho.md" }
next = { title = "FreeBSD 企业工作组首次会议总结", path = "@/articles/2023-nian-9-yue/recap-of-first-meeting-of-the-freebsd-enterprise-working-group.md" }
font_preload = [5, 6, 7, 9, 13, 14, 17, 27, 28, 29, 30, 257]
critical_text = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Aymeric Wibo\n认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Aymeric Wibo { 认识 2023 年参与 freebsd 谷歌编程之夏项目的学生 aymeric wibo} 原文链接：Meet the 2023 FreeBSD Google Summer of Code Students: Aymeric Wibo 发布日期：2023 8 29 译者：ykla & ChatGPT 自 2005 年谷歌编程之夏创办以来，FreeBSD 项目一直参与其中，并深感自豪。2023 年度项目接近尾声，基金会邀请几位参与该项目的学生，聊聊他们自己，也聊聊参与这个项目的经历。 问：请简单介绍一下你自己，以及你目前的学业进展。 嗨！我叫 Aymeric Wibo，目前正在比利时新鲁汶的鲁汶天主教大学攻读计算机科学学士学位。 问：你以前参加过谷歌编程之夏吗？ 没有！这是第一次。 问：你为什么想参与 FreeBSD 的工作？ 我用 FreeBSD 当主力系统已经两年多，之前也零零散散提交过几个补丁。所以我觉得，下一步自然是为 FreeBSD 做点更有分量的工作，尤其是今年在 FOSDEM 上与项目几位成员短暂见过面之后。 问：请简单介绍一下你的谷歌编程之夏项目。 我的项目是让 FreeBSD 支持 BATMAN mesh 网络。BATMAN 是 Freifunk 开发的一种路由协议，用来按\n认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Aymeric Wibo {#认识-2023-年参与-freebsd-谷歌编程之夏项目的学生-aymeric-wibo}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Aymeric Wibo {#认识-2023-年参与-freebsd-谷歌编程之夏项目的学生-aymeric-wibo}

- 原文链接：[Meet the 2023 FreeBSD Google Summer of Code Students: Aymeric Wibo](https://freebsdfoundation.org/blog/meet-the-2023-freebsd-google-summer-of-code-students-aymeric-wibo/)
- 发布日期：2023-8-29
- 译者：ykla & ChatGPT

自 2005 年谷歌编程之夏创办以来，FreeBSD 项目一直参与其中，并深感自豪。2023 年度项目接近尾声，基金会邀请几位参与该项目的学生，聊聊他们自己，也聊聊参与这个项目的经历。

**问：请简单介绍一下你自己，以及你目前的学业进展。**

嗨！我叫 Aymeric Wibo，目前正在比利时新鲁汶的鲁汶天主教大学攻读计算机科学学士学位。

**问：你以前参加过谷歌编程之夏吗？**

没有！这是第一次。

**问：你为什么想参与 FreeBSD 的工作？**

我用 FreeBSD 当主力系统已经两年多，之前也零零散散提交过几个补丁。所以我觉得，下一步自然是为 FreeBSD 做点更有分量的工作，尤其是今年在 FOSDEM 上与项目几位成员短暂见过面之后。

**问：请简单介绍一下你的谷歌编程之夏项目。**

我的项目是让 FreeBSD 支持 BATMAN mesh 网络。BATMAN 是 Freifunk 开发的一种路由协议，用来按网络中立原则搭建城市规模的开放 Wi-Fi 网络。

具体来说，就是把 Linux 的 batman-adv 内核模块移植到 FreeBSD（模块名为 batman_adv）。移植用到了 LinuxKPI 和 FreeBSD 新增的 Netlink 支持；LinuxKPI 是一个内核接口，负责把 Linux 调用转换成 FreeBSD 代码。

**问：到目前为止，你从这段经历中学到了什么？**

学到了很多！

具体说，我对 Linux 和 FreeBSD 网络协议栈的内部机制有了更多了解，现在查阅两者各自的源代码、追查网络相关问题时，也比以前自如得多。我还学会了使用 FreeBSD 提供的出色内核调试工具（kgdb、dtrace，以及最重要的 printf ;)）。

总的来说，我觉得自己作为开发者在这么短的时间里进步很大，也积累了不少可迁移的经验！

**问：参与 FreeBSD 项目的感觉如何？**

非常棒！参与开源项目总是件乐事。FreeBSD 社区的人反应迅速，也乐于帮忙；我非常感谢导师（嗨，mmokhi@！）在我卡壳的地方给予指导。

我期待今后继续为 FreeBSD 工作！
