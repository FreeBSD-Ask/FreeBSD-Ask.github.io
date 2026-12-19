+++
title = "庆祝 FreeBSD 成立 30 周年：许可证"
template = "page.html"
weight = 96
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/celebrating-30-years-of-freebsd-licensing.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/celebrating-30-years-of-freebsd-licensing"
edit_path = "2023-nian-9-yue-yi-qian/celebrating-30-years-of-freebsd-licensing.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "恭喜 FreeBSD 迎来 30 周年！为什么开源项目 FreeBSD 能够持续存在", path = "@/articles/2023-nian-9-yue-yi-qian/happy-30th-freebsd-why-the-freebsd-open-source-project-has-endured.md" }
next = { title = "聚集在开放领域工作的公益和慈善基金会", path = "@/articles/2023-nian-9-yue-yi-qian/convening-public-benefit-and-charitable-foundations-working-in-open-domains.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "庆祝 FreeBSD 成立 30 周年：许可证\n庆祝 FreeBSD 成立 30 周年：许可证 { 庆祝 freebsd 成立 30 周年 许可证} 译者：ykla 我们整周都在庆祝 FreeBSD 日，每天聚焦 FreeBSD 的一个不同方面！ 今天的主题：许可证 决定新项目用什么许可证时，可选的许可证很多。今天我们专门聊伯克利软件发行版（BSD）许可证的 2 条款版本，也就是 FreeBSD 许可证。对许多人来说，商业友好的 FreeBSD 许可证正好提供了他们想要的灵活性。为什么？先来看看许可证本身。 FreeBSD 许可证 换句话说，FreeBSD 许可证不要求衍生源代码沿用与原始代码相同的许可条款。这意味着，FreeBSD 可以作为组件用于其他项目和专有软件，而不必共享衍生代码。相比之下，Linux 采用 GNU 通用公共许可证（GPL）。GPL 又称“相同方式共享”许可证，具有互惠性：GPL 项目的衍生代码也必须按同样的许可条款发布。 FreeBSD 及其组件可以用于构建专有软件，没有任何附加条件。从法律角度来看，这对开发者同样具有吸引力。你可以随心所欲地使用这些代码。 此外，自由软件基金会已确认 FreeBSD 许可证与 GPL 兼容，开放源代码促进会【注 1】也审核认定它是开源许可证。这意味着，FreeBSD 依然是开发产品时理想的参考平台。FreeBSD 代码的适用性最广。你可以从 FreeBSD 起步，再发布\n庆祝 FreeBSD 成立 30 周年：许可证 {#庆祝-freebsd-成立-30-周年-许可证}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 庆祝 FreeBSD 成立 30 周年：许可证 {#庆祝-freebsd-成立-30-周年-许可证}

- 译者：ykla

我们整周都在庆祝 FreeBSD 日，每天聚焦 FreeBSD 的一个不同方面！

**今天的主题：许可证**

决定新项目用什么许可证时，可选的许可证很多。今天我们专门聊伯克利软件发行版（BSD）许可证的 2 条款版本，也就是 FreeBSD 许可证。对许多人来说，商业友好的 FreeBSD 许可证正好提供了他们想要的灵活性。为什么？先来看看许可证本身。

**FreeBSD 许可证**

```
Copyright <YEAR> <COPYRIGHT HOLDER>

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS “AS IS” AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.”
```

换句话说，FreeBSD 许可证不要求衍生源代码沿用与原始代码相同的许可条款。这意味着，FreeBSD 可以作为组件用于其他项目和专有软件，而不必共享衍生代码。相比之下，Linux 采用 GNU 通用公共许可证（GPL）。GPL 又称“相同方式共享”许可证，具有互惠性：GPL 项目的衍生代码也必须按同样的许可条款发布。

FreeBSD 及其组件可以用于构建专有软件，没有任何附加条件。从法律角度来看，这对开发者同样具有吸引力。你可以随心所欲地使用这些代码。

此外，自由软件基金会已确认 FreeBSD 许可证与 GPL 兼容，开放源代码促进会【注 1】也审核认定它是开源许可证。这意味着，FreeBSD 依然是开发产品时理想的参考平台。FreeBSD 代码的适用性最广。你可以从 FreeBSD 起步，再发布到任何地方。

以 Netflix 及其 Open Connect Appliances 为例：最初吸引 Open Connect 工程师使用 FreeBSD 的，正是这种宽松的许可证【注 2】。

其他公司，例如 Beckhoff，之所以选择 FreeBSD 和宽松的许可证，部分原因在于没有 GPL 的束缚【注 3】。

简而言之，BSD 许可证，尤其是 FreeBSD 许可证，让你在构建产品和服务时既灵活又安心。

1.-BSD 许可证维基百科页面-https://en.wikipedia.org/wiki/BSD_licenses

2.-FreeBSD 案例研究：Netflix-https://freebsdfoundation.org/blog/freebsd-case-study-netflix/

3.-2020 年 FreeBSD 供应商峰会：Beckhoff-https://youtu.be/8LUdZseNrpE

---

原文地址：https://freebsdfoundation.org/blog/celebrating-30-years-of-freebsd-licensing/
