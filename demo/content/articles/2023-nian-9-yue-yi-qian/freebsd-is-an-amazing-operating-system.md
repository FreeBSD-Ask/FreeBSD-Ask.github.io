+++
title = "FreeBSD 是一个令人惊叹的操作系统"
template = "page.html"
weight = 113
date = 2026-12-11T17:48:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-is-an-amazing-operating-system.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-is-an-amazing-operating-system"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-is-an-amazing-operating-system.md"
updated = "2026-12-11T17:48:56+08:00"
prev = { title = "在 OpenBSD 和 FreeBSD 之间选择的区别", path = "@/articles/2023-nian-9-yue-yi-qian/choosing-between-openbsd-and-freebsd.md" }
next = { title = "留意日期：2023 年 11 月的自由软件组织厂商峰会", path = "@/articles/2023-nian-9-yue-yi-qian/save-the-date_november-2023-freebsd-vendor-summit.md" }
+++
# FreeBSD 是一个令人惊叹的操作系统 {#freebsd-是一个令人惊叹的操作系统}

- 原地址：<https://unixsheikh.com/articles/freebsd-is-an-amazing-operating-system.html>
- 译者：ykla & ChatGPT
- 最后发布日期：2020-01-20

这是一篇小文章，讲述我在 FreeBSD 上的一些经历，以及我为什么认为它是一个令人惊叹的操作系统。

我想那应该是 1999 年末，有一天我在最喜欢的书店翻阅计算机书籍，发现了 Greg Lehey 于 1999 年写的[《The Complete FreeBSD 第三版》](https://openlibrary.org/books/OL8732144M/The_Complete_FreeBSD)。随书附带了 4 张装有 FreeBSD 3.3 的 CD 光盘。

那时我已经熟悉了 GNU/Linux，并且正在把家里和公司的每一台服务器和桌面操作系统从 Microsoft Windows 迁移到 GNU/Linux。起初我用的是 Red Hat Linux，后来是 Debian GNU/Linux，后者多年来一直是我最喜欢的 Linux 发行版。

当我第一次看到 Greg Lehey 的《The Complete FreeBSD》时，我记得注意到封面上的文字写着 “The Free Version of Berkeley Unix” 和 “Rock Solid Stability”，我立刻被吸引住了！这是怎么回事？一个免费的 Unix 操作系统！而且坚如磐石的稳定？听起来太棒了。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/a60cad03-32c4-4613-adbb-53904e6fc720)

我买下了这本书，它在一段时间里成了我最喜欢的读物 :)

我很惊讶自己以前从未听说过 FreeBSD，因为它从 1993 年就存在了。不过至少由于我有 Linux 的经验，对另一个类 UNIX 操作系统不会太陌生——事实也确实如此。

我在不同的硬件上做了几次测试安装，立刻就喜欢上了 FreeBSD。FreeBSD 成了我在家里运行的第一个 FTP 服务器。

后来在 2000 年，我被当时丹麦发展最快的 ISP 之一聘用，并惊讶地发现他们整个服务器和网络基础设施都运行在 FreeBSD 上。唯一不运行 FreeBSD 的计算机，是办公室里销售人员和秘书使用的那几台，它们运行 Microsoft Windows 98。当我问他们为什么运行 FreeBSD 时，系统管理员说了类似这样的话：

> 知道自己在干什么的人才用 FreeBSD！通信行业的每个人都在用 FreeBSD！

我终于亲身体验到了 Greg Lehey 书中提到的 FreeBSD 坚如磐石的稳定性。FreeBSD 真是令人惊叹。它非常高效且极其稳定，这在当时的 Microsoft Windows 甚至 Linux 上都很少见。在 ISP 做网页或电子邮件托管的每一个客户——客户数量非常多——都由 FreeBSD 提供服务，而且它运行在从老旧的 Intel 386 PC 到最新的 Intel Pentium 4 机器上。FreeBSD 唯一需要重启的情况，就是基本系统升级之后。我在那里的那段时间里，凡是运行 FreeBSD 的地方，我真的从未遇到过一次问题。

与 FreeBSD 相反，当时的 GNU/Linux 在系统管理员和网络工程师眼里有点被看作“玩具”操作系统。不过，一些 IT 支持人员在自己的私人配置中使用 Debian，并获准在 ISP 的网络上运行；我们还有一个内网论坛，是一个同事用 PHP 写的，运行在 Debian 上的 Apache Web 服务器上。正是在那时我了解了 PHP，并开始用 PHP（以 MySQL 作为数据库）编写网站。在那之前，我在写网站时只做过 HTML、CSS 和一点 JavaScript。那是一段非常令人兴奋的时光。

在接下来的几年里，GNU/Linux 获得了更好的硬件支持，Linux 的开发也非常迅速。越来越多的 Linux 发行版开始涌现，我最终运行 Debian 的次数超过了 FreeBSD。部分原因是我已经在桌面上运行 Debian，同时也因为更好的硬件支持和另外几个问题。我依然非常喜欢 FreeBSD，也在桌面上运行了它几年，然后才换回 Debian。

我一直喜欢 FreeBSD 的一些地方包括：

- 与 Linux 不同，FreeBSD 是一个完整的操作系统。
- FreeBSD 设计得非常好。一旦你理解了 FreeBSD 是如何设置和工作的，你会惊讶于开发者考虑到了多少细节。
- FreeBSD 将内核和基本系统与第三方软件包分开（其他 BSD 也这样做，而 Linux 发行版则把所有东西混在一起）。
- 所有第三方应用程序都安装在 `/usr/local/` 下，所有第三方应用程序的配置都放在 `/usr/local/etc/`。加上基本系统与第三方应用程序之间的分离，管理第三方应用程序变得轻而易举；如果你需要彻底改变配置，只需用 `pkg delete -a` 删除所有已安装的软件包，然后开始安装你需要的那些。
- 除了默认会运行的一些基本服务（比如 cron，因为它是基本操作系统维护工具的一部分）之外，FreeBSD 只安装你启用的功能（无论是在安装过程中还是手动启用），没有任何你不知道的东西在运行。FreeBSD 是“选择加入”的，也就是说你必须启用某个东西，它才会运行和工作。
- FreeBSD 的基本安装中同时包含 UFS 和 ZFS 文件系统。
- FreeBSD 自带功能丰富的存储系统 GEOM。
- FreeBSD 还有 geli，它是一个基于块设备层的磁盘加密系统，使用 [GEOM](https://en.wikipedia.org/wiki/GEOM) 磁盘框架。
- FreeBSD 的服务处理非常简单。每个服务，无论是基本系统的一部分还是从 Port 安装的，都带有一个负责启动和停止它的脚本（通常还有一些其他选项）。默认脚本位于默认目录中并带有默认设置，比如 `/etc/default/rc.conf`，但所有设置都可以通过 `/etc/rc.conf` 覆盖。如果你想启用 OpenSSH 守护进程，只需把 `sshd_enable="YES"` 加到 `/etc/rc.conf`，OpenSSH 服务就会在启动时启用；或者你可以使用命令 `service sshd enable`，这更简单，效果相同。读取配置文件的 FreeBSD rc 系统理解服务之间的依赖关系，可以自动启动它们，或者等某个服务完成后才启动依赖它的服务。你获得了现代配置系统的所有好处，却没有复杂的界面。
- FreeBSD 同时具有 [ports 系统](https://en.wikipedia.org/wiki/FreeBSD_Ports) 和 [pkg](https://en.wikipedia.org/wiki/FreeBSD_Ports#Packages)。
- FreeBSD 拥有令人惊叹的 Jails 系统，让你在一个无法访问系统其余部分的沙盒中运行应用程序或整个系统。早在 Docker 出现之前，FreeBSD 就已经有了 Jails。FreeBSD 还有 Bastille 容器管理框架，可以从 ports 和 packages 系统安装。
- FreeBSD 有强制访问控制（Mandatory Access Control），来自 TrustedBSD 项目，它允许你为所有操作系统资源配置访问控制策略。
- FreeBSD 有 Capsicum，允许开发者实现特权分离，减少受损代码的影响。
- FreeBSD 还有 VuXML 系统，用于发布 Ports 中的漏洞，它与 pkg 等工具集成，因此你每日的安全邮件会告诉你 Ports 软件中任何已知的漏洞。
- FreeBSD 具有安全事件审计，使用 BSM 标准。

如前所述，FreeBSD 是一个真正的多用途操作系统，有着许多不同的用例，因此它非常灵活、可调整。无论你想在桌面计算机还是服务器上运行 FreeBSD，它都提供许多可调整的选项，让你能使其性能非常高效。开箱即用的设置可能不完全符合你的需求，但 FreeBSD 提供了大量文档，教你如何让它按你的需要工作；它还提供了一个非常乐于助人的社区，其中许多人处理过各种不同的情况和问题。

重要的是要理解，FreeBSD 不像 Linux 发行版。FreeBSD 是由既是开发者又是系统管理员的人制作的操作系统——至少过去是这样，也许今天程度小一些。无论如何，你应该理解这个系统是如何工作的。你不能简单地从 Ubuntu、Fedora 或 OpenSUSE 之类的系统跳过来，然后期望在 FreeBSD 上获得同样的体验；你不应该这样期望，而这正是它非常好的一点。

Linux 发行版是由不同群体编写的一组工具，往往存在相互冲突的利益和优先级。

FreeBSD 不是这样。FreeBSD 是一个完整的操作系统，由一个对自己的工作充满热情、项目内部没有利益冲突的团队制作。维护内核的人同时也是维护 C 库、`ls` 命令、`top` 命令和所有其他系统命令的人。FreeBSD 还为与操作系统相关的一切提供完整的文档。

**更新于 2020-01-21：** 有人指出 FreeBSD 项目中也确实存在利益冲突，我脑海中浮现的一个例子，也许是 Matthew Dillon 与其他 FreeBSD 开发者在性能问题上意见不合，最终把 FreeBSD 复刻成了 DragonflyBSD。但我的原始表述可能被误解了。我不认为像 Matthew Dillon 那样的分歧，与完全不同的项目（例如 Linux 内核和 systemd 开发者）之间的冲突是一回事。Linux 领域里一次严重的冲突可能导致操作系统无法工作，而由于 BSD 项目的结构，这种情况不会发生在 BSD 项目上。在 FreeBSD 上，争议由核心团队通过投票解决；在 OpenBSD 上，项目领导者 Theo de Raadt 拥有最后决定权。这与 Linux 领域的情况不同，而这正是我想表达的。

无论你是 Linux 用户、MacOS 用户还是 Windows 用户，我都强烈建议你尝试一下 FreeBSD。但在这样做之前，请花些高质量的时间学习 FreeBSD 文档——如果你对它的工作方式有所了解，你就能从这个系统中获得最大的收益。可以在 [IRC 频道](https://wiki.freebsd.org/IRC/Channels)、[FreeBSD 邮件列表](https://www.freebsd.org/community/mailinglists.html) 或 [FreeBSD 论坛](https://forums.freebsd.org/) 上与人交流，你会发现人们非常友好、乐于助人。

我还强烈推荐 Michael W. Lucas 的[《Absolute FreeBSD》](https://nostarch.com/absfreebsd3)，他是一位系统管理员和网络/安全工程师，在 FreeBSD 上运行高可用系统方面拥有丰富经验。Michael 的书深入介绍了 FreeBSD 操作系统的许多细节。它写得很好，包含许多相关内容。

Michael W. Lucas 与 [Allan Jude](http://www.allanjude.com/resume/) 还合著了[《FreeBSD Mastery: ZFS》](https://www.goodreads.com/book/show/25595471-freebsd-mastery) 和 [《FreeBSD Mastery: Advanced ZFS》](https://www.goodreads.com/book/show/29894975-freebsd-mastery)，献给那些对在 FreeBSD 上运行 ZFS 文件系统感兴趣的人。第二本是第一本的续集，介绍了更高级的用例。这两本书都非常宝贵。

我在我的主工作站和所有服务器上都把 FreeBSD 作为日常使用的系统。如果你对如何在桌面上安装 FreeBSD 的教程感兴趣，可以看看我的教程。

FreeBSD 是一个令人惊叹的操作系统！