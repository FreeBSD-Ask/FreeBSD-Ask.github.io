+++
title = "FreeBSD 是一个令人惊叹的操作系统"
template = "page.html"
weight = 113
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-is-an-amazing-operating-system.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-is-an-amazing-operating-system"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-is-an-amazing-operating-system.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "在 OpenBSD 和 FreeBSD 之间选择的区别", path = "@/articles/2023-nian-9-yue-yi-qian/choosing-between-openbsd-and-freebsd.md" }
next = { title = "留意日期：2023 年 11 月的自由软件组织厂商峰会", path = "@/articles/2023-nian-9-yue-yi-qian/save-the-date_november-2023-freebsd-vendor-summit.md" }
font_preload = [5, 6, 7, 9, 13, 14, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 是一个令人惊叹的操作系统\nFreeBSD 是一个令人惊叹的操作系统 { freebsd 是一个令人惊叹的操作系统} 原地址： 译者：ykla & ChatGPT 最后发布日期：2020 01 20 这是一篇小文章，讲述我在 FreeBSD 上的一些经历，以及我为什么认为它是一个令人惊叹的操作系统。 大概是 1999 年末，有一天我在最喜欢的书店翻计算机书，看到了 Greg Lehey 1999 年写的《The Complete FreeBSD》第三版。书里附了 4 张 CD，装着 FreeBSD 3.3。 那时我已经熟悉了 GNU/Linux，并且正在把家里和公司的每一台服务器和桌面操作系统从 Microsoft Windows 迁移到 GNU/Linux。起初我用的是 Red Hat Linux，后来是 Debian GNU/Linux，后者多年来一直是我最喜欢的 Linux 发行版。 第一次看到 Greg Lehey 的《The Complete FreeBSD》时，我记得封面上写着 “The Free Version of Berkeley Unix” 和 “Rock Solid Stability”，一下子就来了兴趣！这是怎么回事？免费的 Unix 操作系统！而且坚如磐石般稳定？听起来太棒了。 我买下了这本书，它在一段时间里成了我最喜欢的读物 :) 我很惊讶自己以前竟从未听说过 FreeBSD，毕竟\nFreeBSD 是一个令人惊叹的操作系统 {#freebsd-是一个令人惊叹的操作系统}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 是一个令人惊叹的操作系统 {#freebsd-是一个令人惊叹的操作系统}

- 原地址：<https://unixsheikh.com/articles/freebsd-is-an-amazing-operating-system.html>
- 译者：ykla & ChatGPT
- 最后发布日期：2020-01-20

这是一篇小文章，讲述我在 FreeBSD 上的一些经历，以及我为什么认为它是一个令人惊叹的操作系统。

大概是 1999 年末，有一天我在最喜欢的书店翻计算机书，看到了 Greg Lehey 1999 年写的[《The Complete FreeBSD》第三版](https://openlibrary.org/books/OL8732144M/The_Complete_FreeBSD)。书里附了 4 张 CD，装着 FreeBSD 3.3。

那时我已经熟悉了 GNU/Linux，并且正在把家里和公司的每一台服务器和桌面操作系统从 Microsoft Windows 迁移到 GNU/Linux。起初我用的是 Red Hat Linux，后来是 Debian GNU/Linux，后者多年来一直是我最喜欢的 Linux 发行版。

第一次看到 Greg Lehey 的《The Complete FreeBSD》时，我记得封面上写着 “The Free Version of Berkeley Unix” 和 “Rock Solid Stability”，一下子就来了兴趣！这是怎么回事？免费的 Unix 操作系统！而且坚如磐石般稳定？听起来太棒了。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/a60cad03-32c4-4613-adbb-53904e6fc720)

我买下了这本书，它在一段时间里成了我最喜欢的读物 :)

我很惊讶自己以前竟从未听说过 FreeBSD，毕竟它 1993 年就有了。不过好在有 Linux 的经验，另一个类 UNIX 操作系统对我来说不算太陌生——事实也确实如此。

我在不同的硬件上做了几次测试安装，立刻就喜欢上了 FreeBSD。FreeBSD 成了我在家里运行的第一个 FTP 服务器。

后来在 2000 年，当时丹麦发展最快的 ISP 之一聘用了我，我惊讶地发现，他们整个服务器和网络基础设施都跑在 FreeBSD 上。唯一不跑 FreeBSD 的，是办公室里销售人员和秘书用的那几台电脑，它们运行 Microsoft Windows 98。我问他们为什么用 FreeBSD，系统管理员说了类似这样的话：

> 知道自己在干什么的人才用 FreeBSD！通信行业的每个人都在用 FreeBSD！

我终于亲身体验到了 Greg Lehey 书中提到的 FreeBSD 坚如磐石的稳定性。FreeBSD 确实了不起：性能出色，又极其稳定，这在当时的 Microsoft Windows 乃至 Linux 上都很罕见。在 ISP 做网页或邮件托管的每一个客户（数量非常多），用的都是 FreeBSD 提供的服务，硬件则涵盖从老旧的 Intel 386 PC 到最新的 Intel Pentium 4 机器。FreeBSD 只有在基本系统升级后才需要重启。我在那里期间，凡是运行 FreeBSD 的地方，真的从没出过任何问题。

与 FreeBSD 不同，那时的 GNU/Linux 在系统管理员和网络工程师眼里多少像是个“玩具”操作系统。不过，有些 IT 支持人员在私人的机器上用 Debian，并获准接入 ISP 的网络；我们还有一个内网论坛，是同事用 PHP 写的，跑在 Debian 上的 Apache Web 服务器上。我就是在那时知道了 PHP，开始用 PHP（数据库用 MySQL）写网站。在此之前，我写网站只用过 HTML、CSS 和一点 JavaScript。那真是段激动人心的时光。

接下来几年，GNU/Linux 的硬件支持越来越好，Linux 的开发也非常迅速。Linux 发行版越来越多，我最终用 Debian 的时间超过了 FreeBSD。部分原因是我桌面上已经在用 Debian，另外也因为硬件支持更好，还有其他几个问题。我依然非常喜欢 FreeBSD，也在桌面上用了它几年，之后才换回 Debian。

我一直喜欢 FreeBSD 的一些地方包括：

- 与 Linux 不同，FreeBSD 是完整的操作系统。
- FreeBSD 设计得非常好。一旦你理解了 FreeBSD 是如何设置和工作的，你会惊讶于开发者考虑到了多少细节。
- FreeBSD 将内核和基本系统与第三方软件包分开（其他 BSD 也这样做，而 Linux 发行版则把所有东西混在一起）。
- 第三方应用都装在 `/usr/local/` 下，配置则放在 `/usr/local/etc/`。再加上基本系统与第三方应用彼此分离，管理第三方应用就轻而易举；如果想彻底重来，只需用 `pkg delete -a` 删除所有已安装的软件包，再装你需要的。
- 除了默认运行的一些基本服务（比如 cron，它属于基本系统维护工具），FreeBSD 只安装你启用的功能（无论是在安装过程中还是手动启用），不会有你不知道的东西在运行。FreeBSD 是“选择加入”式的：只有你启用某项功能，它才会运行。
- FreeBSD 的基本安装中同时包含 UFS 和 ZFS 文件系统。
- FreeBSD 自带功能丰富的存储系统 GEOM。
- FreeBSD 还有 geli：基于块设备层的磁盘加密系统，使用 [GEOM](https://en.wikipedia.org/wiki/GEOM) 磁盘框架。
- FreeBSD 的服务处理非常简单。每个服务，无论属于基本系统还是从 Port 安装，都附带一个负责启停它的脚本（通常还有其他选项）。默认脚本放在默认目录里，带有默认设置，比如 `/etc/default/rc.conf`，但所有设置都可以通过 `/etc/rc.conf` 覆盖。想启用 OpenSSH 守护进程，只需把 `sshd_enable="YES"` 加到 `/etc/rc.conf`，OpenSSH 服务就会开机启用；也可以用 `service sshd enable`，更简单，效果一样。FreeBSD 的 rc 系统会读取配置文件，懂得服务之间的依赖关系，可以自动启动服务，也可以等某个服务结束后再启动依赖它的服务。现代配置系统的所有好处你都拿到了，却没有复杂的界面。
- FreeBSD 同时提供 [ports 系统](https://en.wikipedia.org/wiki/FreeBSD_Ports) 和 [pkg](https://en.wikipedia.org/wiki/FreeBSD_Ports#Packages)。
- FreeBSD 拥有令人惊叹的 Jails 系统，让你在一个无法访问系统其余部分的沙盒中运行应用程序或整个系统。早在 Docker 出现之前，FreeBSD 就已经有了 Jails。FreeBSD 还有 Bastille 容器管理框架，可以从 ports 和 packages 系统安装。
- FreeBSD 有强制访问控制（Mandatory Access Control），来自 TrustedBSD 项目，它允许你为所有操作系统资源配置访问控制策略。
- FreeBSD 有 Capsicum，允许开发者实现特权分离，减少受损代码的影响。
- FreeBSD 还有 VuXML 系统，用于发布 Ports 中的漏洞，它与 pkg 等工具集成，因此你每日的安全邮件会告诉你 Ports 软件中任何已知的漏洞。
- FreeBSD 还提供安全事件审计，采用 BSM 标准。

如前所述，FreeBSD 是真正的多用途操作系统，有许多不同的用途，因此非常灵活，可调性很强。无论想在桌面计算机还是服务器上运行 FreeBSD，它都提供许多可调选项，让你把性能调到很高。默认设置可能不完全合你的需求，但 FreeBSD 提供了大量文档，教你如何让它按你的需要工作；它还有非常乐于助人的社区，其中许多人处理过各种情况和问题。

要明白，FreeBSD 不是 Linux 发行版那样的东西。FreeBSD 由本身既是开发者又是系统管理员的人打造——至少过去如此，今天也许没那么明显。无论如何，你本来就该弄懂系统怎么运作。你不能从 Ubuntu、Fedora 或 OpenSUSE 之类系统直接跳过来，指望在 FreeBSD 上得到同样的体验；本来也不该这么指望，而这恰恰是它的好处。

Linux 发行版是不同群体写的一套工具，利益和优先级往往互相冲突。

FreeBSD 不是这样。FreeBSD 是完整的操作系统，由一支热爱自己工作的团队打造，项目内部没有利益冲突。维护内核的，也正是维护 C 库、`ls` 命令、`top` 命令和其他所有系统命令的人。FreeBSD 还为操作系统的方方面面提供了完整文档。

**更新于 2020-01-21：** 有人指出 FreeBSD 项目中也确实存在利益冲突，我想到的一个例子，也许是 Matthew Dillon 与其他 FreeBSD 开发者在性能问题上意见不合，最终分叉出了 DragonflyBSD。但我的原话也许容易让人误解。我不认为 Matthew Dillon 那样的分歧，等同于完全不同的项目（比如 Linux 内核与 systemd 开发者）之间的冲突。Linux 圈子里一次严重冲突，可能让整个操作系统无法工作；而 BSD 项目由于其结构，不会出现这种情况。FreeBSD 的争议由核心团队投票解决；OpenBSD 则由项目负责人 Theo de Raadt 拍板。这与 Linux 圈子里的情况不同，我想表达的就是这一点。

无论你是 Linux、MacOS 还是 Windows 用户，我都强烈建议你试试 FreeBSD。但在动手之前，请花点时间好好读读 FreeBSD 文档——对它的运作方式有所了解，才能从这个系统里收获最多。可以在 [IRC 频道](https://wiki.freebsd.org/IRC/Channels)、[FreeBSD 邮件列表](https://www.freebsd.org/community/mailinglists.html) 或 [FreeBSD 论坛](https://forums.freebsd.org/) 上与人交流，你会发现那里的人非常友好、乐于助人。

我还强烈推荐 Michael W. Lucas 的[《Absolute FreeBSD》](https://nostarch.com/absfreebsd3)。他是一位系统管理员和网络/安全工程师，有大量在 FreeBSD 上运行高可用系统的经验。Michael 的书深入介绍了 FreeBSD 操作系统的许多细节。书写得很好，包含许多相关细节。

Michael W. Lucas 与 [Allan Jude](http://www.allanjude.com/resume/) 还合著了[《FreeBSD Mastery: ZFS》](https://www.goodreads.com/book/show/25595471-freebsd-mastery) 和 [《FreeBSD Mastery: Advanced ZFS》](https://www.goodreads.com/book/show/29894975-freebsd-mastery)，适合对在 FreeBSD 上运行 ZFS 文件系统感兴趣的读者。第二本是第一本的续作，涉及更高级的用例。这两本书都非常宝贵。

我在主工作站和所有服务器上都日常使用 FreeBSD。如果你想看如何在桌面上安装 FreeBSD 的教程，可以看看我的教程。

FreeBSD 是一个令人惊叹的操作系统！