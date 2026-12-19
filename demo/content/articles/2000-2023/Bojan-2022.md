+++
title = "遇见 2022 年 FreeBSD 谷歌编程之夏学生：Bojan Novković"
template = "page.html"
weight = 130
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/Bojan-2022.md"
nav_key = "articles/2000-2023/Bojan-2022"
edit_path = "2000-2023/Bojan-2022.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "EuroBSDCon 2022 旅行报告：Muhammad Moinur Rahman", path = "@/articles/2000-2023/Muhammad-2022.md" }
next = { title = "遇见 2022 年 FreeBSD 谷歌编程之夏学生：Koichi Imai", path = "@/articles/2000-2023/Imai-2022.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "遇见 2022 年 FreeBSD 谷歌编程之夏学生：Bojan Novković\n遇见 2022 年 FreeBSD 谷歌编程之夏学生：Bojan Novković { 遇见 2022 年 freebsd 谷歌编程之夏学生 bojan novkovic} Meet the 2022 FreeBSD Google Summer of Code Students: Bojan Novković 2022 年 10 月 14 日 译者注：Bojan Novković 已于 2024 年获得 src 提交者权限。 谷歌编程之夏自 2005 年创办以来，FreeBSD 项目就一直参与其中，并深感自豪。2022 年赛季结束后，基金会请几位参加 GSoC 的学生谈谈自己的情况，以及参与项目的经历。 问：请简单介绍一下你自己以及你的教育经历。 我是克罗地亚萨格勒布电气工程与计算机学院的博士二年级学生。 问：你之前参与过谷歌编程之夏吗？ 没有，这是我第一次参加谷歌编程之夏。 问：你为什么想参与 FreeBSD 项目？ 我用 FreeBSD 做个人工作站已经有一段时间了，最近还把它用于研究。这期间我熟悉了代码库和各种工具，也遇到一些限制和问题，后来都成了不错的项目选题。其中一个正好和我的 GSoC 项目相近，于是我决定试着解决它。 问：请介绍一下你的谷歌编程之夏项目。 我的项目与 bhyve 虚拟机管理程序有关，目标是增强调试服务器的功能，改进内核开发流程。第一项主要任务，是为现有\n遇见 2022 年 FreeBSD 谷歌编程之夏学生：Bojan Novković {#遇见-2022-年-freebsd-谷歌编程之夏学生-bojan-novkovic}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 遇见 2022 年 FreeBSD 谷歌编程之夏学生：Bojan Novković {#遇见-2022-年-freebsd-谷歌编程之夏学生-bojan-novkovic}

- [Meet the 2022 FreeBSD Google Summer of Code Students: Bojan Novković](https://freebsdfoundation.org/blog/meet-the-2022-freebsd-google-summer-of-code-students-bojan-novkovic/)
- 2022 年 10 月 14 日

**译者注：Bojan Novković 已于 2024 年获得 src 提交者权限。**

谷歌编程之夏自 2005 年创办以来，FreeBSD 项目就一直参与其中，并深感自豪。2022 年赛季结束后，基金会请几位参加 GSoC 的学生谈谈自己的情况，以及参与项目的经历。

**问：请简单介绍一下你自己以及你的教育经历。**

我是克罗地亚萨格勒布电气工程与计算机学院的博士二年级学生。

**问：你之前参与过谷歌编程之夏吗？**

没有，这是我第一次参加谷歌编程之夏。

**问：你为什么想参与 FreeBSD 项目？**

我用 FreeBSD 做个人工作站已经有一段时间了，最近还把它用于研究。这期间我熟悉了代码库和各种工具，也遇到一些限制和问题，后来都成了不错的项目选题。其中一个正好和我的 GSoC 项目相近，于是我决定试着解决它。

**问：请介绍一下你的谷歌编程之夏项目。**

我的项目与 bhyve 虚拟机管理程序有关，目标是增强调试服务器的功能，改进内核开发流程。第一项主要任务，是为现有的虚拟机单步执行机制增加 AMD 平台支持。第二项任务是支持硬件监视点。这项工作相当棘手，因为调试服务器既要占用客户机的硬件资源，又得确保不干扰客户机的执行。

**问：你从这次经历中学到了什么？**

我学到了大量与虚拟机管理程序相关的实践知识，也第一次亲手使用平台特定的虚拟化扩展，连其中的种种毛病都一同领教了。在真实的虚拟机管理程序上工作是一次很棒的体验。我需要适应另一种开发流程和环境，那里没有任何常规调试工具。我花了很多时间调试虚拟机管理程序中的几个 bug，它们既让人困惑，又难以捉摸，简直令人抓狂；经过这些之后，我可以肯定地说，现在我更珍惜在虚拟机环境下开发 FreeBSD 的那份便利了。

**问：与 FreeBSD 项目合作的体验如何？**

与 FreeBSD 项目合作非常愉快。GSoC 相关的文档和资料都很出色，项目期间帮了大忙；导师乐于助人、有问必答，整个经历十分美好。
