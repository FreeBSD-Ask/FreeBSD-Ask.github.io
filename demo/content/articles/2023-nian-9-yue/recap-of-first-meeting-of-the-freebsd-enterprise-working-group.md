+++
title = "FreeBSD 企业工作组首次会议总结"
template = "page.html"
weight = 87
date = 2026-12-17T05:15:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue/recap-of-first-meeting-of-the-freebsd-enterprise-working-group.md"
nav_key = "articles/2023-nian-9-yue/recap-of-first-meeting-of-the-freebsd-enterprise-working-group"
edit_path = "2023-nian-9-yue/recap-of-first-meeting-of-the-freebsd-enterprise-working-group.md"
updated = "2026-12-17T05:15:29+08:00"
prev = { title = "认识 2023 年参与 FreeBSD 谷歌编程之夏项目的学生：Aymeric Wibo", path = "@/articles/2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-aymeric-wibo.md" }
next = { title = "认识 2023 年 FreeBSD 谷歌编程之夏的学生：Sudhanshu Mohan Kashyap", path = "@/articles/2023-nian-9-yue/meet-the-2023-freebsd-google-summer-of-code-students-sudhanshu-mohan-kashyap.md" }
font_preload = [5, 6, 7, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 企业工作组首次会议总结\nFreeBSD 企业工作组首次会议总结 { freebsd 企业工作组首次会议总结} 原地址：Recap of first meeting of the FreeBSD Enterprise Working Group 发布日期：2023 8 24 译者：ykla & ChatGPT 这个工作组之所以成立，是因为长期使用 FreeBSD 的用户 Michael Osipov 花时间给基金会写了详细笔记，说明他在哪些地方受限于 FreeBSD。 下一步是摸清有多少人感兴趣——我在 LinkedIn 和 Discord 上发了征集意愿的帖子，反响非常好。40 人举手表示愿意加入工作组。下面是这 40 人的角色分布。 进入正题 { 进入正题} 8 月 16 日，包括我在内的 13 人参加了企业工作组的第一次会议。以下是会议回顾。 处理完会务（包括提醒大家遵守 FreeBSD 行为准则）后，我们批准了工作组章程，然后转向差距清单。 会上，我们围绕以下几个方面聊得很愉快： 科学计算 { 科学计算} 最先讨论的一点，是科学计算这个相近、但我认为略有不同的用例。时机正好：就在那周早些时候，我和一位长期使用 FreeBSD 的社区成员通了电话，他正设法改进 FreeBSD 在这一领域的表现。通话后，我把大家拉到了一起，我的基金会同事 Joe Mingrone 还拉来几位在这一领域工作的 ports\nFreeBSD 企业工作组首次会议总结 {#freebsd-企业工作组首次会议总结}\n进入正题 {#进入正题}\n科学计算 {#科学计算}\nSamba {#samba}\n云原生 {#云原生}\n高端人工智能/高性能计算 Nvidia GPU 驱动 {#高端人工智能-高性能计算-nvidia-gpu-驱动}\n加入差距清单 {#加入差距清单}\n配置管理的问题 {#配置管理的问题}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 企业工作组首次会议总结 {#freebsd-企业工作组首次会议总结}

- 原地址：[Recap of first meeting of the FreeBSD Enterprise Working Group](https://freebsdfoundation.org/blog/recap-of-first-meeting-of-the-freebsd-enterprise-working-group/)
- 发布日期：2023-8-24
- 译者：ykla & ChatGPT

这个工作组之所以成立，是因为长期使用 FreeBSD 的用户 Michael Osipov 花时间给基金会写了详细笔记，说明他在哪些地方受限于 FreeBSD。

下一步是摸清有多少人感兴趣——我在 [LinkedIn](https://www.linkedin.com/posts/gtewallace_enterprise-freebsd-opensource-activity-7084607866363359234-YMZx?utm_source=share&utm_medium=member_desktop) 和 Discord 上发了征集意愿的帖子，反响非常好。40 人举手表示愿意加入工作组。下面是这 40 人的角色分布。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/55c74769-4274-4d76-b539-c71108a6bf12)


## 进入正题 {#进入正题}

8 月 16 日，包括我在内的 13 人参加了企业工作组的第一次会议。以下是会议回顾。

处理完会务（包括提醒大家遵守 FreeBSD [行为准则](https://www.freebsd.org/internal/code-of-conduct/)）后，我们批准了工作组章程，然后转向差距清单。


![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/32792fb2-3260-46f3-85e9-04cf5c69878d)

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/af2ccd45-9c5f-4232-b350-fe54caf7552e)


会上，我们围绕以下几个方面聊得很愉快：



## 科学计算 {#科学计算}

最先讨论的一点，是科学计算这个相近、但我认为略有不同的用例。时机正好：就在那周早些时候，我和一位长期使用 FreeBSD 的社区成员通了电话，他正设法改进 FreeBSD 在这一领域的表现。通话后，我把大家拉到了一起，我的基金会同事 Joe Mingrone 还拉来几位在这一领域工作的 ports 维护者。如果你有兴趣帮忙，请告诉我，我会帮你对接合适的人。

## Samba {#samba}

接着讨论的是如何加强 Samba 支持。Allan Jude 提到，Klara 正在开发一个专用的 Samba 模块，准备并入上游，好让它利用 ZFS 新的块引用树功能。为了让 FreeBSD 在 Samba 中获得更全面的上游支持，需要在 Samba CI 系统里加入 FreeBSD worker（工作节点）。下一步是征集社区志愿者，参与 FreeBSD 支持的上游工作。如果你能帮忙，请联系我。

## 云原生 {#云原生}

一位与会者认为，所有议题中云原生最重要，甚至可能比其他议题加起来还重要。Allan 向大家介绍了一个名为 XC 的新项目：<https://github.com/michael-yuji/xc> 其他人问，这和 runj 是什么关系。开放容器倡议社区正在推进对 FreeBSD 的支持，企业工作组的一些参与者表示愿意帮忙。非常感谢！

## 高端人工智能/高性能计算 Nvidia GPU 驱动 {#高端人工智能-高性能计算-nvidia-gpu-驱动}

一位在数据中心服务器制造商工作的参与者问起 FreeBSD 中 Nvidia GPU 驱动的现状，特别是用于 AI 和 HPC 应用（如 Nvidia h100/a100）的部分。

## 加入差距清单 {#加入差距清单}

大家提出把以下几项加入差距清单：

- eBPF
- 零信任 FreeBSD 构建
- 可复现的 FreeBSD 构建
- FreeBSD 的软件物料清单（SBOM）

## 配置管理的问题 {#配置管理的问题}

一名与会者问了 SALT、Puppet 和 Ansible 对 FreeBSD 的支持情况。

三者都在生产环境中使用，而且运行良好，其中 Ansible 和 SALT 似乎更受欢迎。下面是一些资源：

- SALT
  - 在 FreeBSD 上安装：<https://docs.saltproject.io/salt/install-guide/en/latest/topics/install-by-operating-system/freebsd.html>
  - 使用 SALT：<https://papers.freebsd.org/2019/bsdcan/hendryxparker-masters_and_minions_or_the_dream_of_bsd_automation/>
- Ansible
  - 在 BSD 主机上使用 Ansible：<https://docs.ansible.com/ansible/latest/os_guide/intro_bsd.html>
  - 快速入门指南：<https://blog.andreev.it/2021/02/ansible-quick-start-guide-for-freebsd-centos-and-ubuntu/>
  - [使用 Ansible Playbooks 自动部署 FreeBSD 上的各种服务](https://youtu.be/t03fVZn5nKs)（Roller Angel）
- Puppet
  - <https://wiki.freebsd.org/Puppet/GettingStarted/>

会议录像见这里：[FreeBSD 基金会企业工作组第 1 次会议](https://youtu.be/0TQUlipFvXM)

如果你对这个领域感兴趣，也愿意帮忙，[请填写这份 Google 表单](https://forms.gle/beKQFL9nBpG11CFB7)，一起让 FreeBSD 成为更好的通用企业操作系统。
