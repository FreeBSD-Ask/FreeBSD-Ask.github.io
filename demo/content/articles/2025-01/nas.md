+++
title = "FreeBSD 爱好者团结起来支持新兴项目 zVault——社区分支继 TrueNAS CORE 之后继续发展"
template = "page.html"
weight = 46
date = 2026-12-18T03:36:43Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/nas.md"
nav_key = "articles/2025-01/nas"
edit_path = "2025-01/nas.md"
updated = "2026-12-18T03:36:43Z"
prev = { title = "BSD 在 Unix 发展中的角色", path = "@/articles/2025-01/his.md" }
next = { title = "从 PlayStation 到路由器，你很可能一直在使用 FreeBSD 而不自知", path = "@/articles/2025-01/PlayStation.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 爱好者团结起来支持新兴项目 zVault——社区分支继 TrueNAS CORE 之后继续发展\nFreeBSD 爱好者团结起来支持新兴项目 zVault——社区分支继 TrueNAS CORE 之后继续发展 { freebsd 爱好者团结起来支持新兴项目 zvault——社区分支继 truenas core 之后继续发展} 原文：FreeBSD fans rally round zVault upstart 作者：Liam Proven 2025 年 5 月 12 日 TrueNAS 依然健在且活跃，但 iXsystems 已把重心转向基于 Linux 的 SCALE 版本。仍坚守 CORE 的 FreeBSD 忠实用户，则迎来了一位正在蓄势的新竞争者：zVault。 zVault 项目 是一款基于 FreeBSD 13.3 的全自由开源操作系统，专为网络附加存储（NAS）服务器设计。该项目刚刚发布了 第二个预览版本，解决了一些曾让首个预览版本搁浅的知识产权问题。目前这仍是预览版本，我们绝不建议在上面存放任何重要数据，不过这仍是个令人鼓舞的信号。 正如我们 去年三月报道 的，iXsystems 已把基于 FreeBSD 的 NAS 操作系统 TrueNAS CORE 转入维护模式。接棒的是 TrueNAS SCALE，底层改用 Debian Linux，不再是 FreeBSD。公司着力强调，“没有人会因为转向 Debian 而被‘抛弃’”，这是它对 The Register \nFreeBSD 爱好者团结起来支持新兴项目 zVault——社区分支继 TrueNAS CORE 之后继续发展 {#freebsd-爱好者团结起来支持新兴项目-zvault——社区分支继-truenas-core-之后继续发展}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 爱好者团结起来支持新兴项目 zVault——社区分支继 TrueNAS CORE 之后继续发展 {#freebsd-爱好者团结起来支持新兴项目-zvault——社区分支继-truenas-core-之后继续发展}

- 原文：[FreeBSD fans rally round zVault upstart](https://www.theregister.com/2025/05/12/second_preview_zvault/)
- 作者：Liam Proven
- 2025 年 5 月 12 日

TrueNAS 依然健在且活跃，但 iXsystems 已把重心转向基于 Linux 的 SCALE 版本。仍坚守 CORE 的 FreeBSD 忠实用户，则迎来了一位正在蓄势的新竞争者：zVault。

[zVault 项目](https://www.zvault.io/) 是一款基于 FreeBSD 13.3 的全自由开源操作系统，专为网络附加存储（NAS）服务器设计。该项目刚刚发布了 [第二个预览版本](https://github.com/zvaultio/Community/releases/tag/zVault-13.3-MASTER-202505042329-ca844f8808)，解决了一些曾让首个预览版本搁浅的知识产权问题。目前这仍是预览版本，我们绝不建议在上面存放任何重要数据，不过这仍是个令人鼓舞的信号。

正如我们 [去年三月报道](https://www.theregister.com/2024/03/18/truenas_abandons_freebsd/) 的，iXsystems 已把基于 FreeBSD 的 NAS 操作系统 TrueNAS CORE 转入维护模式。接棒的是 [TrueNAS SCALE](https://www.truenas.com/truenas-scale/)，底层改用 Debian Linux，不再是 FreeBSD。公司着力强调，“没有人会因为转向 Debian 而被‘抛弃’”，这是它对 *The Register* 旗下 *Blocks & Files* 网站说的话。事实上，借助 ZFS [启动环境](https://wiki.freebsd.org/BootEnvironments) 的魔力——完整且可启动的操作系统快照——甚至可以从 FreeBSD 版本就地迁移到新的 Linux 版本。

但如果你不想在存储服务器上运行 Docker 容器，也不想把存储接进 Kubernetes 集群，那么好消息来了：zVault 已经接手了 TrueNAS CORE 最后的 FreeBSD 版本。

zVault 在二月底发布了 [第一个预览版本](https://github.com/zvaultio/Community/releases/tag/ZVault-13.3-MASTER-202502240515-8d9f8c8cc2)，但 iXsystems 的 Kris Moore 就该版本 [提交了一个 issue](https://github.com/zvaultio/Community/issues/7)，声称其中含有 iXsystems 的知识产权，zVault 项目随即撤回了该 ISO 镜像。现在，zVault 团队正设法理清 iXsystems 留下的最后痕迹，移除所有剩余的专有文件，以打造纯自由开源版本。

FreeBSD 博主 Vermaden 发表了一篇题为“[TrueNAS CORE 已死——zVault 万岁](https://vermaden.wordpress.com/2024/04/20/truenas-core-versus-truenas-scale/#truenas-core-dead-long-live-zvault)”的更新，道出了一些 FreeBSD 社区成员对 iXsystems 此举的看法。这篇更新补充了他们去年发布的文章“[TrueNAS CORE 与 TrueNAS SCALE](https://vermaden.wordpress.com/2024/04/20/truenas-core-versus-truenas-scale/)”。文中还附了一张截图，列出第一个版本中 50 多个引用了 TrueNAS 企业许可协议的文件，[截图链接](https://vermaden.wordpress.com/wp-content/uploads/2024/04/zvault-truenas-core-proprietary-files.png)。

zVault 项目主页上的 [路线图](https://zvault.io/#roadmap) 并不复杂。第一步：做出能用的东西并发布；第二步：发布稳定版本；第三步：升级到 13.5 版本；之后才是第四步：把系统迁移到当前的 FreeBSD 14 上。

与此同时，还有 [XigmaNAS](https://xigmanas.com/xnaswp/)。它延续的是 iXsystems 介入之前的旧版 FreeNAS，没有 iXsystems 后来投入的现代化改进。它的部署比 TrueNAS CORE 麻烦一些，网页界面也明显不如后者精致，但它仍在，能用，也还在更新。 ®

