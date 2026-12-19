+++
title = "systemd 在任何地方都不安全"
template = "page.html"
weight = 109
date = 2026-12-17T19:50:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/systemd-isnt-safe-to-run-anywhere.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/systemd-isnt-safe-to-run-anywhere"
edit_path = "2023-nian-9-yue-yi-qian/systemd-isnt-safe-to-run-anywhere.md"
updated = "2026-12-17T19:50:55+08:00"
prev = { title = "systemd 背后的真正动机", path = "@/articles/2023-nian-9-yue-yi-qian/the-real-motivation-behind-systemd.md" }
next = { title = "如何在 FreeBSD 上设置一个简单且实际工作的 WireGuard 服务器", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-how-to-set-up-a-simple-and-actually-working-wireguard-server.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "systemd 在任何地方都不安全\nsystemd 在任何地方都不安全 { systemd 在任何地方都不安全} 原地址： 译者：ykla & ChatGPT 最后发布日期：2021 02 10 自 2010 年 systemd 发布以来，这个项目一直在持续、稳定地增加新功能和能力。代码已超过 130 万行：Lennart Poettering 刚把他个人的 systemd homed git 树合并进 systemd，又添了 2 万行；未关闭的 issue 持续维持在 1400 个左右，新问题和缺陷还在不断出现。因此，systemd 应视为实验性软件，不适合在任何地方运行。 即便是 OpenBSD 开发者这样细致、注重安全、代码审计极严的团队，缺陷和安全问题也仍然时有发生。 就 systemd 的开发方式而言，据我所知，代码甚至连一次代码审计都没有经过；开发者还不断添加新功能，而不是专注解决 缺陷、安全和稳定性问题。这样的项目不该出现在任何 GNU/Linux 发行版里，除非是“测试阶段”。 就连在“testing”和“unstable”分支上做了大量测试的 Debian GNU/Linux，也不适合用于生产系统，因为 systemd 仍有许多可以追溯到 2015 年的未解决缺陷。 给现有代码库添加一个契合度很高的简单功能是一回事，合并一个成千上万行的项目完全是另一回事。这等于新增了一个完整的应用。 Lennart\nsystemd 在任何地方都不安全 {#systemd-在任何地方都不安全}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# systemd 在任何地方都不安全 {#systemd-在任何地方都不安全}

- 原地址：<https://unixsheikh.com/articles/systemd-isnt-safe-to-run-anywhere.html>
- 译者：ykla & ChatGPT
- 最后发布日期：2021-02-10

自 2010 年 systemd 发布以来，这个项目一直在持续、稳定地增加新功能和能力。代码已超过 130 万行：Lennart Poettering 刚把他个人的 systemd-homed git 树合并进 systemd，又添了 2 万行；未关闭的 issue 持续维持在 1400 个左右，新问题和缺陷还在不断出现。因此，systemd 应视为实验性软件，不适合在任何地方运行。

即便是 OpenBSD 开发者这样细致、注重安全、代码审计极严的团队，[缺陷和安全问题也仍然时有发生](https://www.openbsd.org/errata.html)。

就 systemd 的开发方式而言，据我所知，代码甚至连一次代码审计都没有经过；开发者还不断添加新功能，而不是专注解决 [缺陷](https://github.com/systemd/systemd/issues?q=is%3Aissue+is%3Aopen+sort%3Acreated-asc+label%3A%22bug+%F0%9F%90%9B%22)、安全和稳定性问题。这样的项目不该出现在任何 GNU/Linux 发行版里，除非是“测试阶段”。

就连在“testing”和“unstable”分支上做了大量测试的 Debian GNU/Linux，也不适合用于生产系统，因为 systemd 仍有许多可以追溯到 2015 年的未解决缺陷。

给现有代码库添加一个契合度很高的简单功能是一回事，合并一个成千上万行的项目完全是另一回事。这等于新增了一个完整的应用。

Lennart Poettering 在 2013 年 1 月的博客文章 [《The Biggest Myths》](http://0pointer.de/blog/projects/the-biggest-myths.html)（最大的误会）中，试图反驳人们把 systemd 称为“单体化”（monolith）的说法，而许多人确实认为它就是。Lennart 表示：

>一个包含 69 个独立二进制文件的软件包，很难说是单体化。但与以往的方案不同，我们把更多组件打包进一个压缩包，放在同一个仓库里维护，统一发布周期。

然而问题在于，这些所谓的独立二进制文件中有许多，离开其他 systemd 组件就无法工作。举个例：[systemd-networkd](https://www.freedesktop.org/software/systemd/man/systemd.network.html) 的 man 页面明确说明，如果把 UseDNS 选项设为 `true`，*就会使用从 DHCP 服务器收到的 DNS 服务器，并优先于任何静态配置的 DNS 服务器。这对应于 `resolv.conf` 中的 `nameserver` 选项。* 但它忽略了一点：这个设置（以及其他多个设置）离开 systemd-resolved 就无效。systemd 的其他组件也集成得同样紧密。

有些类型的应用确实很难按 UNIX 哲学来设计和构建，比如现代网络浏览器、电子游戏等，但 systemd 显然不属于这一类。它在许多方面都违背了 UNIX 哲学，多得让人难以跟上；这不是因为开发者非这么做不可，而是因为他们就想这么做，根本不在乎。他们尽可以不在乎，继续往 systemd 里加功能；但现在，一些大型 GNU/Linux 发行版该认真对待了。

我们所熟悉的 GNU/Linux 正慢慢变成一场灾难：一个满是安全问题、随时可能爆发的操作系统。原因不过是所有人都想要一个新的 init 系统，最后却得到了除新内核以外的一切。如今唯一缺的，就是一个 systemd-linux 了。
