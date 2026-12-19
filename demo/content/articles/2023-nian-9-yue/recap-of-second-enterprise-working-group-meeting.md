+++
title = "第二次企业工作组会议回顾"
template = "page.html"
weight = 91
date = 2026-12-17T05:15:29+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue/recap-of-second-enterprise-working-group-meeting.md"
nav_key = "articles/2023-nian-9-yue/recap-of-second-enterprise-working-group-meeting"
edit_path = "2023-nian-9-yue/recap-of-second-enterprise-working-group-meeting.md"
updated = "2026-12-17T05:15:29+08:00"
prev = { title = "FreeBSD 基金会 2023 年暑期实习生：Jake Freeland", path = "@/articles/2023-nian-9-yue/meet-freebsd-foundation-2023-summer-intern-jake-freeland.md" }
next = { title = "OpenBSD 与 FreeBSD：有何不同，哪个更好？", path = "@/articles/2023-nian-9-yue/openbsd-vs.-freebsd-what-is-the-difference-which-is-best.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "第二次企业工作组会议回顾\n第二次企业工作组会议回顾 { 第二次企业工作组会议回顾} 原文：Recap of Second Enterprise Working Group Meeting 发布日期：2023.9.18 译者：ykla & ChatGPT 会议日期： 2023 年 9 月 4 日当周 会议录像链接： Meeting Recording TL;DR 下表总结了优先项目的状态。蓝色行似乎是可以立即着手推进的项目： 项目 下一步明确 项目负责人 用户/测试者 开发者 云原生 / OCI 运行时 是 Greg W 是 是 AD / DNS 是 Michael O 是 否 NVIDIA GPU 是 Greg W 是 否 Samba 是 Greg W 是 是 Definitive manager bhyve/VM/Jail 是 ? 是 否 Zero Trust Build 是 FreeBSD 基金会 是 否 Ports Automation 否 FreeBSD 基金会 是 否 Enterprise CA 是 Greg W 是 是 这个工作组在“Zero Trust Builds”和“Ports Automation”上恐怕难有多少进展，因此我建议先把这两项搁置，转而把更好的证书颁发机构（CA）支持纳入范围，因为社区似乎已经可以迈出明确的下一步。 我们回顾了功能和基础设施优先级与难度调查的结果，并开始规划下\n第二次企业工作组会议回顾 {#第二次企业工作组会议回顾}\n云原生 / OCI 运行时 {#云原生-oci-运行时}\n接下来的步骤 {#接下来的步骤}\nAD / DNS 集成 {#ad-dns-集成}\nNVIDIA GPU / CUDA {#nvidia-gpu-cuda}\nSamba {#samba}\nbhyve/VM/Jail 的 Definitive manager {#bhyve-vm-jail-的-definitive-manager}\n企业 CA（之所以推进，是因为看起来工作量相对较小，而且“Zero Trust Builds”和“Ports Automation”目前工作组也无法推进） {#企业-ca-之所以推进-是因为看起来工作量相对较小-而且-zero-trust-builds-和-ports-automation-目前工作组也无法推进}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 第二次企业工作组会议回顾 {#第二次企业工作组会议回顾}

- 原文：[Recap of Second Enterprise Working Group Meeting](https://freebsdfoundation.org/blog/recap-of-second-enterprise-working-group-meeting/)
- 发布日期：2023.9.18
- 译者：ykla & ChatGPT

- **会议日期：** 2023 年 9 月 4 日当周
- **会议录像链接：** [Meeting Recording](https://youtu.be/rCRi57tdHns)

TL;DR 下表总结了优先项目的状态。蓝色行似乎是可以立即着手推进的项目：

| 项目                                | 下一步明确 | 项目负责人           | 用户/测试者       | 开发者         |
| ----------------------------------- | :----------: | :--------------------: | :----------------: | :--------------: |
| **云原生 / OCI 运行时**     | **是**         | **Greg W**      | **是**               | **是**             |
| AD / DNS                            | 是         | Michael O            | 是               | 否             |
| NVIDIA GPU                          | 是         | Greg W               | 是               | 否             |
| **Samba**              | **是**         | **Greg W**              | **是**               | **是**            |
| Definitive manager bhyve/VM/Jail   | 是         | ?                    | 是               | 否             |
| Zero Trust Build                    | 是         | FreeBSD 基金会   | 是               | 否             |
| Ports Automation                    | 否         | FreeBSD 基金会   | 是               | 否             |
| **Enterprise CA**                    | **是**         | **Greg W**               | **是**         | **是**     |


这个工作组在“Zero Trust Builds”和“Ports Automation”上恐怕难有多少进展，因此我建议先把这两项搁置，转而把更好的证书颁发机构（CA）支持纳入范围，因为社区似乎已经可以迈出明确的下一步。

我们回顾了功能和基础设施优先级与难度调查的结果，并开始规划下一步，着手处理优先级最高的问题。

工作组对通用企业调查用例的功能和基础设施需求排序如下：

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/3d5b6a72-49f5-43f3-bc7d-0d54cf0b8aed)
![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/21d03053-e490-483d-903e-26e64e9ebf28)


接着，我们按类别逐一讨论了前三项，并商量了如何推进。

### 云原生 / OCI 运行时 {#云原生-oci-运行时}

大家认为这一项是最重要的缺失环节，而且明显领先于其他项。好消息是，已经有人在做相关工作。

以下是我所知道的现有项目：


| 项目               | 说明                 | 链接                                 |
|:----------------------:| --------------------------------------- |:---------------------------------------------:|
| Planternetes                         | 将 K8s v1.28.0 移植到 illumos，并为 FreeBSD 和 OpenBSD 编译了二进制文件。                                                                                                                                                                                  | [链接](https://medium.com/@norlin.t/by-the-way-planternetes-kubernetes-v1-28-0-for-illumos-freebsd-and-openbsd-5d57026d6a25) |
| runj                                 | 用于 FreeBSD jail 的实验性 OCI 兼容运行时，属于概念验证。                                                                                                                                                                                            | [链接](https://samuel.karp.dev/blog/2021/03/runj-a-new-oci-runtime-for-freebsd-jails/)                                       |
| ocijail                              | 用于 jail 的实验性 OCI 兼容运行时，属于概念验证。                                                                                                                                                                                                            | [链接](https://www.freshports.org/sysutils/ocijail/)                                                                         |
| Podman port to FreeBSD               | 在 FreeBSD 上使用 Podman 来管理 Pod、容器和容器镜像。                                                                                                                                                                                                     | [链接](https://www.freshports.org/sysutils/podman/)                                                                          |
| FreeBSD containers on macOS          | Podman 支持在主流客户端操作系统（macOS、Windows）上运行 Linux 容器，让人们能在这些系统上工作，再部署到云端。它的做法是启动一个 Linux 虚拟机，再从外部连进去。该项目希望让 FreeBSD 服务器也能拥有 Linux 服务器用户所享受的同款 podman 桌面/笔记本体验。 | [链接](https://www.linkedin.com/pulse/freebsd-containers-macos-david-chisnall/)                                              |
| XC                                   | 仍在开发中的 FreeBSD 容器引擎，可运行 Linux 和 FreeBSD 容器。它支持 OCI 兼容的镜像仓库（如 DockerHub 或 Azure 容器注册表）来分发镜像。EuroBSDCon 演讲笔记见[《在 FreeBSD 上运行原生容器和 Docker 容器，并分发到 OCI 镜像仓库》（Yan Ka Chiu）](https://docs.google.com/document/d/1MXFz8ZQSTgZcIrma9DlQi2oxzJBuj80W6i9Fece6MqQ/edit?usp=sharing)。                                                                                                       | [链接](https://github.com/michael-yuji/xc)                                                                                   |
| 在 Kubelet 上加入基本的 FreeBSD 支持 | 让 kubelet 能在 FreeBSD 上启动，并与 CRI 运行时（我这里是 containerd+runj）通信，从而运行 FreeBSD 容器（目前如此）的第一批基础工作。                                                                                                                              | [链接](https://github.com/kubernetes/kubernetes/pull/115870)                                                                 |                                                                       |


## 接下来的步骤 {#接下来的步骤}

- 我们商定先写一份非常轻量的 PRD（产品需求文档），好让大家对最终目标有共识。
  - 需要志愿者。
- 制定测试与文档流程，并对照 PRD 评估上面列出的几种方案。
  - 已有 3 名志愿者，还需要更多。
- 确定哪种方案最符合需求，再规划如何让它达到生产可用状态。
  - 已有 2 名志愿者。
- 我已经建了一个 Wrike 项目，包含上述三项任务，并会邀请志愿者加入。

### AD / DNS 集成 {#ad-dns-集成}

还需要志愿者帮忙。下一步是开个电话会，摸清现状和需要做哪些工作。

### NVIDIA GPU / CUDA {#nvidia-gpu-cuda}

这一项引发了不少精彩讨论。高性能计算和人工智能工作负载需要 FreeBSD 支持这些芯片和驱动。这些领域的许多用户喜欢 FreeBSD，是看中它的安全、稳定和性能，但希望 NVIDIA 提供更多原生支持。讨论到的一种使用模式是：先在私有数据上训练模型，再托管到 FreeBSD 上，从而享受 ZFS、安全等特性带来的好处。保护数据模型至关重要，而托管在 FreeBSD 上是实现这一点的好办法。

我答应分享两个链接，方便大家向 Nvidia 提功能请求：

- [Will CUDA work with FreeBSD?](https://forums.developer.nvidia.com/t/will-cuda-work-with-freebsd/926/4)
- [UDA and /(nv_(un|)register|os_(un|)lock)_user_pages/](https://forums.developer.nvidia.com/t/cuda-and-nv-un-register-os-un-lock-user-pages/174678)

如果社区能持续争取对 FreeBSD 的支持，希望能得到 NVIDIA 的一些帮助。

工作组另外两名成员表示愿意帮忙。谢谢他们！

- 来自 Supermicro 的 Zoran 可以测试并反馈错误，协助驱动开发。
- Jason 能在 Azure 上帮忙。
- 下周我有机会与 NVIDIA 的一些人交流，届时会提出这些讨论，并反馈他们的回应。

### Samba {#samba}

上周早些时候，我们与一位在 Samba 团队有丰富合作经验的开发者聊过。他会发邮件给 Samba 团队，主动帮忙把补丁推向上游。

Samba 团队和其他项目提出的要求之一，是让 GitHub Actions 支持 FreeBSD，以帮助自动化。FreeBSD 基金会将联系 GitHub 和 Microsoft 的人，争取把这件事落实。

我已经建了一个 Wrike 项目，包含上述三项任务，并会邀请志愿者加入。

### bhyve/VM/Jail 的 Definitive manager {#bhyve-vm-jail-的-definitive-manager}

现在有 5-6 个 VM 管理器，大多大同小异。

工作组似乎同意，下一步最好是安排一次电话会或别的形式的讨论，和各个工具的维护者聊聊，看看整合起来能否提高效率。

理想的结果是，经过这一过程能形成一个默认配置。

还需要志愿者帮忙。

### 企业 CA（之所以推进，是因为看起来工作量相对较小，而且“Zero Trust Builds”和“Ports Automation”目前工作组也无法推进） {#企业-ca-之所以推进-是因为看起来工作量相对较小-而且-zero-trust-builds-和-ports-automation-目前工作组也无法推进}

与 AD/DNS 类似，下一步是快速开个电话会——看看还有什么未解决，需要做哪些工作，也需要有人能把补丁提交进去。

Greg 将着手与 Joe、Ed 等人一起确定谁最适合帮忙。

这是第二次企业工作组会议的回顾摘要，详细信息可在会议录像中找到。
