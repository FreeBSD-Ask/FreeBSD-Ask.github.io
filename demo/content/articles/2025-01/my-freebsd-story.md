+++
title = "我的 FreeBSD 故事"
template = "page.html"
weight = 24
date = 2026-12-18T01:05:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/my-freebsd-story.md"
nav_key = "articles/2025-01/my-freebsd-story"
edit_path = "2025-01/my-freebsd-story.md"
updated = "2026-12-18T01:05:31+08:00"
prev = { title = "服务之力：FreeBSD 电源管理", path = "@/articles/2025-01/the-power-to-serve-freebsd-power-management.md" }
next = { title = "在 FreeBSD 上部署 Syncthing", path = "@/articles/2025-01/syncthing-on-freebsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "我的 FreeBSD 故事\n我的 FreeBSD 故事 { 我的 freebsd 故事} My FreeBSD Story 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 2018/09 Roman Zolotarev 邀请我为他的 Tell Your BSD Story（讲述你的 BSD 故事） 页面写一篇，我实在无法拒绝。该页面原本位于 后来放弃了 bsdjobs.com 这个域名。我本想写得简短些，但看来还是不够直白 :🙂: 最近，它也被加到了 cybersynapse.ro 页面。 在我印象中，我最早接触的设备/电脑/游戏机是 Atari 2600 和 Pegasus 游戏机（两者并非同时拥有），其中 Pegasus 是 Nintendo NES 的硬件克隆版。 那时我甚至不知道它是 Atari 2600 ，只把它叫作 Video Computer System ……当时我也完全不懂英语。大约过了二十年，我才偶然得知这个 Video Computer System 其实就是 Atari 2600 :🙂: 这台设备只用来玩电子游戏。 后来我有了 AMIGA 600 电脑（也可以说是父母给我买的），它第一次既能玩游戏，也能干别的。 AMIGA 是对我影响最大的电脑：我第一次研读讲 Amiga Workbench 操作系统的书，也在 Amiga Shell 终端里学命令。我特别喜欢桌面上 Ram Disk 图标\n我的 FreeBSD 故事 {#我的-freebsd-故事}\n更新 1 {#更新-1}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 我的 FreeBSD 故事 {#我的-freebsd-故事}

- [My FreeBSD Story](https://vermaden.wordpress.com/2018/09/07/my-freebsd-story/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 2018/09

[Roman Zolotarev](https://www.romanzolotarev.com/) 邀请我为他的 ***Tell Your BSD Story（讲述你的 BSD 故事）*** 页面写一篇，我实在无法拒绝。该页面原本位于 **[https://www.bsdjobs.com/people/hi.html](https://www.bsdjobs.com/people/hi.html)**，但很遗憾，Roman 后来放弃了 **bsdjobs.com** 这个域名。我本想写得简短些，但看来还是不够直白 :🙂:

最近，它也被加到了 [**cybersynapse.ro**](https://cybersynapse.ro/Vermaden_My_FreeBSD_Story.php) 页面。

在我印象中，我最早接触的设备/电脑/游戏机是 [Atari 2600](https://pl.wikipedia.org/wiki/Atari_2600) 和 [Pegasus](https://en.wikipedia.org/wiki/Pegasus_%28console%29) 游戏机（两者并非同时拥有），其中 Pegasus 是 *Nintendo NES* 的硬件克隆版。

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/atari-2600.png?w=960)

那时我甚至不知道它是 *Atari 2600*，只把它叫作 **Video Computer System**……当时我也完全不懂英语。大约过了二十年，我才偶然得知这个 **Video Computer System** 其实就是 *Atari 2600* :🙂:

这台设备只用来玩电子游戏。

后来我有了 [AMIGA 600](https://en.wikipedia.org/wiki/Amiga_600) 电脑（也可以说是父母给我买的），它第一次既能玩游戏，也能干别的。*AMIGA* 是对我影响最大的电脑：我第一次研读讲 *Amiga Workbench* 操作系统的书，也在 *Amiga Shell* 终端里学命令。我特别喜欢桌面上 *Ram Disk* 图标/目录这个概念，有了它，我可以透明地把任何东西放进系统内存。我至今仍怀念当今桌面系统上的这个概念，也仍记得看 [Amiga Deathbed Vigil](http://www.amigahistory.plus.com/vigil.html) 电影时的那份落寞。

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/amiga-600.png?w=960)

1998 年底，我有了第一台 PC，自然预装了 *Windows*；它既是游戏机，也是日常干活的工具。有一次，我钻进了 *Windows 注册表*（它的概念和实现让我厌恶）以及 **CMD.EXE** 提供的那个有限命令行界面。我记得，这台机器的核心并不是 CPU 或主板，而是图形加速器——传奇的 *3Dfx Voodoo* 显卡。*3Dfx* 这家公司的态度和理念，也像 *AMIGA* 一样，在我身上留下了深深的印记。

所以我现在的笔记本顶盖就是这个样子 :🙂:

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/laptop.jpg?w=960)

有些游戏甚至出过特别版，唯一特色就是支持 *3Dfx Glide* 驱动，比如 *Need for Speed II: Special Edition（极品飞车 II：特殊版）*。

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/nfs.jpg?w=960)

从 *AMIGA* 转到 PC 之后，就再也没有那种“对了”的感觉。游戏很酷，但 *Windows* 实在糟糕。时间过去，*Windows* 出了各种版本，硬件也不断升级。当时 *Windows XP* 已经显得很沉重，更别提硬件要求更高的 *Windows 2000*。我也不理解大家对 *Windows ME* 的种种抱怨：它的崩溃频率和 *Windows 98* 或 *Windows 98 Second Edition* 差不多，也许只是我的硬件不同 :🙂:

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/windowsme.png?w=960)

那段时间我没能留下任何“属于自己”的截图：当时我用 *Partition Magic* 移动/调整分区，想从比较空的 **C:** 盘腾出些空间，结果我那整整 40 GB（当时算很大）的数据全丢了。那天我痛切地明白：*“有些人会备份数据，有些人将会备份数据”*。从那以后我再没丢过数据，因为我都有多份备份；但就像 *Netheril* 帝国（《龙与地下城》中已毁灭的古老帝国）的覆灭一样，丢掉的数据永远回不来了。

我一直关注各种替代系统，也因此在 2003 年尝试了 *Linux*。在了解了各种发行版的理念后，我决定用 *Slackware Linux* 配 *KDE 3*。当时我的朋友在用 *Aurox Linux*（波兰少数几个 *Linux* 发行版之一），劝我也用这个——尤其是遇到问题要解决的时候，因为他已经熟悉它，而且他刚弃用 *Windows*。但我觉得 *Slackware* 听起来更好，于是走了这条路。起初我在 *Windows XP* 和 *Slackware Linux* 之间双系统切换：*Windows* 那边一切都很顺手，而 *Linux* 这边我常常束手无策，所以只要想玩游戏或要解决 *Linux* 的问题，我就重启回 *Windows*。我还记得，当时双剪贴板（PRIMARY 和 SECONDARY）的概念让我觉得非常陌生。我很纳闷：*Linux* 号称“更优秀”（至少宣传如此），为什么还得靠一个系统托盘程序来管理剪贴板？在 *Windows* 上这很简单，[CTRL]+[C] 复制，[CTRL]+[V] 粘贴，完事；可在 *Linux* 上（现在我知道这是 *X11* 的特性）有两个剪贴板，要靠 *KDE 3* 的这个小托盘程序同步。还有一点我也难以接受：如果我关掉复制内容所在的应用程序，最后一次 [CTRL]+[C] 的内容就会“丢失”。我在 *Slackware* 上安顿了一阵子，但没待多久。我实在不喜欢手动管理软件包依赖，而且 *KDE 3* 太丑了，我试遍各种选项，也没能把它调得好看一点。

在 *Slackware* 上用了半年后，我又回头看了看各家 *Linux* 发行版，决定试试 *Gentoo Linux*。下面这张图我完全赞同，它很能说明第一次安装 *Gentoo Linux* 的体验 :🙂:

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/gentoo-fly.png?w=960)

当然，我选了最硬核的版本：自建 Stage 1（编译器和工具链）。这在当时是个坏主意，因为在慢吞吞的单核机器上编译简直没完没了……但熬了好几个小时后，我终于装好了 *Gentoo*。接下来得决定用哪个桌面环境。当时我读到不少 *Fluxbox* 的好评，就试了它。那是一次非常奇特的体验（一切都要在图形界面里从零搭起），但也很愉快，让我回想起 *AMIGA* 的时光……只是 *Linux* 太常来碍事了。越深入 *Gentoo Linux*，我越读越发现 *Gentoo* 的许多特性都源自 *FreeBSD* 的方案。*Gentoo Portage* 就是 *FreeBSD Ports* 的翻版；那个“集中式”的 **/etc/rc.conf** 系统配置文件概念，同样来自 *FreeBSD*。于是我开始搜集 *FreeBSD* 的资料。当时的 *FreeBSD* 网站和 *FreeBSD Ports* 网站（后者至今如此）至少可以说有些过时，但这并没有让我打退堂鼓。

大约在 2005 年，我在电脑上装了 *FreeBSD 5.4*。起步很艰难，和当初用 *Gentoo* 时一样；但和 *Gentoo* 一样，*FreeBSD* 项目也提供了大量优秀的文档。*Gentoo* 的文档分散在各种 *Gentoo Wiki* 网站上，*FreeBSD* 项目则有“官方”文档，比如 *手册* 和 *FAQ*。我还记得自己在如今已不存在的 *BSDForums.org* 网站上的第一批提问，比如最早的问题之一：怎么在纯文本终端里滚动查看输出。现在我知道那要按 Scroll Lock 键，但当时对我来说完全是新鲜事。

当年的 *BSDForums.org* 就是这个样子。

[![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/bsdforums.png?w=960)](https://vermaden.wordpress.com/wp-content/uploads/2018/09/bsdforums.png)

这是那个时期我留下的最早截图，*Gentoo* 的安装界面看起来非常相似。

[![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-2005-11-08.jpg?w=960)](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-2005-11-08.jpg)

为什么选 *FreeBSD* 而不是 *OpenBSD* 或 *NetBSD*？大概是因为 *Gentoo* 的大部分概念都源自 *FreeBSD* 的方案，这把我引向了 *FreeBSD*，而不是其他 BSD 操作系统。目前我仍在使用 *FreeBSD*，但也始终留意 *OpenBSD*、*HardenedBSD* 和 *DragonFly BSD* 的方案与改进。

从 *Linux* 迁到 *FreeBSD* 容易得多：`/home` 下的所有配置文件直接复制过去就行，所以迁移又快又轻松（译注：原文此处缺路径，译文按 `/home` 理解）。我又用上了在 *Gentoo* 时的 *Fluxbox* 配置。到了 *FreeBSD* 上，它甚至更像 *AMIGA* 时代的感觉。一切都考虑得很周到，每个功能都有它的位置和道理。文档很完善，而 *FreeBSD 社区* 更是无与伦比。

我甚至决定升级硬件，玩点更“奇特”的配置。我弄到一块 *Gigabyte-GA-7DPXDW* 服务器主板，它有两个 CPU 插槽；而 *Athlon XP*（桌面）处理器很容易改成 *Athlon MP*（服务器）处理器，于是我又弄到了第二颗 CPU，还有 1 GB ECC 内存。

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/gigabyte-ga-7dpxdw.jpg?w=960)

这套双 CPU 配置在当时很不常见，但用起来很顺手。我把 nvidia 的闭源驱动换成了开源 nv 驱动，因为 nvidia 驱动每隔几天就会让我的正常运行时间中断一次（译注：原文此处文字残缺，译文按开源 nv 驱动理解） :🙂:

我在这台桌面机器上攒到了 30 天的正常运行时间；对于一个没有应急 UPS 的系统来说，这还不错 :🙂:

![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/uptime-vermaden.png?w=960)

这也是我最后一次在 FreeBSD 上（至少在我自己的机器上）用 ECC 内存，那时 FreeBSD 上连 ZFS 都还没有 :🙂: 随着时间流逝，我开始觉得需要更快的硬件。后来我又对 *Intel* 显卡产生了兴趣，于是换了一块新主板，配当时最快的 *Intel X3000 GMA* 显卡——说来可笑——就是 *Asus P5B-V*……这主意糟透了，因为 *FreeBSD* 的图形栈支持了所有 *Intel* 显卡，唯独不支持这一款。起初我用的是软件 VESA 驱动，但问题不在驱动性能（我当时已有四核 *Intel Q6600 CPU*），而在屏幕分辨率。当时我的显示器是 1280 x 1024，却只能用 1024 x 768，实在难受。我决定先试试别的，等 *FreeBSD* 支持 *Intel X3000* 再说。我得赶紧想办法，因为当时还要写 *硕士论文*。

那是 2007 年中期。我想试试 *Linux* 发行版光谱的另一端——*Ubuntu*。还能怎么更“桌面化”呢 :🙂: 它当然顺利地装好了 *GNOME 2* 桌面环境，但不幸的是 pulseaudio 已经存在。当时我习惯让电脑一直开着（电费不是我付），有几件事让我非常恼火。比如前面提到的 pulseaudio：用上一两天，声音就会卡死（哪怕我没放音乐也没看视频），而且一直卡着。可以重启 pulseaudio 或重新加载 ALSA 模块，但它仍然处于 *SUSFU* 状态（Situation Unchanged Still Fucked Up，情况没变，还是一团糟），只能重启系统。因为要赶 *硕士论文*，我没时间重装别的系统：pulseaudio 在别的 *Linux* 发行版上多半也一样坏，而 *FreeBSD* 又还不支持 *Intel X3000 GMA*。总的来说 *GNOME 2* 的体验不算差，但我非常怀念自己那套设置、键盘快捷键和自定义行为。我在 *Ubuntu* 上熬了两个月，直到写完那篇关于 [*操作系统虚拟化*](https://toya.net.pl/~vermaden/tmp/thesis.pdf) 的 *硕士论文*（PDF 是波兰语，需要的话可以用翻译工具读） :🙂:

当时的 *Ubuntu* 是这样的。

[![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/ubuntu.jpg?w=960)](https://vermaden.wordpress.com/wp-content/uploads/2018/09/ubuntu.jpg)

我也曾短暂遨游 *Mac* 的仙境：当时有机会用了一年 *MacBook Pro*，配 *Mac OS X Leopard*。这让我真正体会到了 *Mac* 的生态、硬件（以及理念），所以我不会像许多反苹果的人那样老调重弹。但在工作中换回 *FreeBSD* 之后，感觉更自在。我在 *Mac* 上大量使用 Terminal.app，但 *FreeBSD* 的 xterm(1) 对我来说更顺手。

现在想来好笑：我做了好几年的 *Mac* 风格 *Fluxbox* 主题，后来才真正用上 *Mac*；而直到今天，我仍然喜欢 *Leopard* 时代的 *Mac OS X* 外观。

[![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-2007-10-14-mac.png?w=960)](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-2007-10-14-mac.png)

我还折腾过 *Solaris*（后来是 *OpenSolaris*）。必须承认，有一阵子 *Solaris* 那个基于 *GNOME 2* 的所谓 *Java Desktop* 确实很好看，当时只有 *Mac OS X* 能与之相比。

[![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/solaris-10-gnome-2-java-desktop.png?w=960)](https://vermaden.wordpress.com/wp-content/uploads/2018/09/solaris-10-gnome-2-java-desktop.png)

我很喜欢 *Solaris* 的概念和方案，比如 *Zones*、*ZFS*，还有 *Crossbow*、*Comstar* 或 *IPS*（当时 *FreeBSD* 还没有 *PNGng*）。但桌面软件始终是个问题。*FreeBSD Ports* 里什么都有，应用数量和 *Linux* 差不多，可在 *Solaris* 世界里总缺那么一些应用。

这段 *Solaris* 之旅也在我的心里留下了印记，所以我的 *Fluxbox* 主题也转向了 *Solaris* 风格 :🙂:

[![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-2007-07-30-solaris-java-fluxbox-system.png?w=960)](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-2007-07-30-solaris-java-fluxbox-system.png)

*Ubuntu* 这场惨败之后，我又换了一块主板，因为 *FreeBSD* 当时仍不支持 *Intel GMA X3000*，于是重新回到了 *FreeBSD* 的世界。终于摆脱了 pulseaudio 那堆麻烦，真是松了一口气。与此同时，我看过不少 *Openbox* 的好评，决定用它替代 *Fluxbox*。一开始摆弄 XML 配置文件感觉很奇怪；但习惯之后，把 rc.xml 和 menu.xml 两个配置文件理顺，也就没什么问题了。从那以后，我在各种机器上使用 *FreeBSD*，包括物理服务器、虚拟机和笔记本电脑。我由此明白：在 *FreeBSD* 的生态里，硬件是否得到良好支持是最重要的因素。

我至今仍在使用 *Openbox* 和 *FreeBSD*，现在的桌面是这样的：

[![](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-now.jpg?w=960)](https://vermaden.wordpress.com/wp-content/uploads/2018/09/vermaden-now.jpg)

我用过 15 年各种 *Windows*、*UNIX*（*macOS*/*AIX*/*HP-UX*/*Solaris*/*OpenSolaris*/*Illumos*/FreeBSD/OpenBSD/NetBSD）和类 UNIX（*Linux*）系统，每次得出的结论都一样：*FreeBSD* 是“毛病最少”的系统。而且每出一个版本，它的毛病都更少。哪天我会专门写写 *FreeBSD* 为什么这么出色……如果还没写的话 :🙂:

## 更新 1 {#更新-1}

[Roman Zolotarev](https://www.romanzolotarev.com/) 抽空把我的故事加到了他的 ***Tell Your BSD Story*** 页面。该页面原本在 **[https://www.bsdjobs.com/people/](https://www.bsdjobs.com/people/)**，但 Roman 后来似乎放弃了 **bsdjobs.com** 域名。

感谢 Roman！

你可以自己去看看：[Slawomir Wojciech Wojtczak (vermaden) 的 FreeBSD 页面](https://www.bsdjobs.com/people/vermaden.html)。
