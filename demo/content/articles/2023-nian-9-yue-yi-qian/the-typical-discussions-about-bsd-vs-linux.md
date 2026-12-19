+++
title = "关于 BSD 与 Linux 的典型讨论"
template = "page.html"
weight = 106
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/the-typical-discussions-about-bsd-vs-linux.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/the-typical-discussions-about-bsd-vs-linux"
edit_path = "2023-nian-9-yue-yi-qian/the-typical-discussions-about-bsd-vs-linux.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "我们使用开源的 FreeBSD 作为企业操作系统的 5 个原因", path = "@/articles/2023-nian-9-yue-yi-qian/5-reasons-we-use-open-source-freebsd-as-our-enterprise-os.md" }
next = { title = "OpenBSD 太棒了", path = "@/articles/2023-nian-9-yue-yi-qian/openbsd-is-fantastic.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "关于 BSD 与 Linux 的典型讨论\n关于 BSD 与 Linux 的典型讨论 { 关于 bsd 与 linux 的典型讨论} 原地址： 译者：ykla & ChatGPT 发布日期：2017 10 15 本文简要聊聊 BSD 与 Linux 等流行操作系统之间的差异，以及围绕这些差异的典型讨论。 如果你对操作系统感兴趣，很可能见过有人问：“我应该用 FreeBSD 还是 Ubuntu？”或者“我应该用 Arch Linux 还是 Debian？”你大概也见过，有人看到别人从一套系统换到另一套系统就兴奋不已。 这类问题和这种行为毫无意义。 这相当于有人问：“我该用甲车而不是乙车吗？” 事实上，大多数人其实很少直接跟操作系统打交道，更多是跟第三方软件打交道，比如浏览器、邮件客户端等。 有人从某个 Linux 发行版换到某个 BSD，或者反过来，你就为此高兴，这毫无意义。但如果有人是从 Microsoft Windows 或 Apple 的 macOS 这类专有系统迁移过来，高兴就有道理，因为这些系统不仅侵犯用户自由，还包含一些可疑的内容。 有人会说：“我们一直在这几台机器上跑 Linux，最后它们都挂了、彻底崩了。于是我们决定装上 FreeBSD，结果性能翻了一倍，到现在还跑得很好！”这样的话，完全说明不了他们原先用的是哪个 Linux 发行版，也说明不了问题到底出在哪。也许这些人从一开始就根本不知道自己在干什么。 弄清\n关于 BSD 与 Linux 的典型讨论 {#关于-bsd-与-linux-的典型讨论}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 关于 BSD 与 Linux 的典型讨论 {#关于-bsd-与-linux-的典型讨论}

- 原地址：<https://unixsheikh.com/articles/the-typical-discussions-about-bsd-vs-linux.html>
- 译者：ykla & ChatGPT
- 发布日期：2017-10-15

**本文简要聊聊 BSD 与 Linux 等流行操作系统之间的差异，以及围绕这些差异的典型讨论。**

如果你对操作系统感兴趣，很可能见过有人问：“我应该用 FreeBSD 还是 Ubuntu？”或者“我应该用 Arch Linux 还是 Debian？”你大概也见过，有人看到别人从一套系统换到另一套系统就兴奋不已。

这类问题和这种行为毫无意义。

这相当于有人问：“我该用甲车而不是乙车吗？”

事实上，大多数人其实很少直接跟操作系统打交道，更多是跟第三方软件打交道，比如浏览器、邮件客户端等。

有人从某个 Linux 发行版换到某个 BSD，或者反过来，你就为此高兴，这毫无意义。但如果有人是从 Microsoft Windows 或 Apple 的 macOS 这类专有系统迁移过来，高兴就有道理，因为这些系统不仅侵犯用户自由，还包含一些可疑的内容。

有人会说：“我们一直在这几台机器上跑 Linux，最后它们都挂了、彻底崩了。于是我们决定装上 FreeBSD，结果性能翻了一倍，到现在还跑得很好！”这样的话，完全说明不了他们原先用的是哪个 Linux 发行版，也说明不了问题到底出在哪。也许这些人从一开始就根本不知道自己在干什么。

弄清楚自己的具体需求后，就要寻找最能解决问题的工具；有时这需要测试，需要反复试错。有时你还需要多套方案，因为你手上有多个独特的问题，并不适合“一刀切”的解决办法。

大多数通用需求，最终主要取决于个人品味和偏好，而不是技术要求。几乎任何操作系统都能很好地满足你的需求，只有少数例外（主要是硬件限制，例如 OpenBSD 不支持 NVIDIA 显卡）。但如果你需要定制方案，必须调整编译期选项，那这就不是通用问题，而是非常具体的问题了。

你需要问自己一些问题，比如：

- 你用的是什么硬件？
- 你需要内核提供什么？
- 你需要哪类驱动？
- 你希望怎样安装第三方软件？
- 你需要修改编译期选项并自行编译软件吗？
- 你需要多大的系统控制权，或者喜欢多大的控制权？
- 你需要多高的系统安全性？
- 你更喜欢图形界面应用还是命令行应用？
- 等等。

有些操作系统在设计上对细节极为讲究，比如 OpenBSD；另一些则几乎毫无计划，只是“有机地”拼凑起来。这极大影响了安全性、性能和控制权。
