+++
title = "JENNY 日常使用的系统：FreeBSD 13.2"
template = "page.html"
weight = 115
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/jennys-daily-drivers_freebsd-13.2.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/jennys-daily-drivers_freebsd-13.2"
edit_path = "2023-nian-9-yue-yi-qian/jennys-daily-drivers_freebsd-13.2.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "留意日期：2023 年 11 月的自由软件组织厂商峰会", path = "@/articles/2023-nian-9-yue-yi-qian/save-the-date_november-2023-freebsd-vendor-summit.md" }
next = { title = "FreeBSD Ports 中的 OPTIONS 功能介绍——使用 OPTIONS_SET/OPTIONS_UNSET/NO_DIALOG 进行操作和实践", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-ports-zhong-de-options-gong-neng-jie-shao-shi-yong-optionssetoptionsunsetnodialog-jin-hang-c.md" }
font_preload = [5, 6, 9, 12, 13, 14, 27, 28, 29, 30, 257]
critical_text = "JENNY 日常使用的系统：FreeBSD 13.2\nJENNY 日常使用的系统：FreeBSD 13.2 { jenny 日常使用的系统 freebsd 13 2} 原地址 作者：Jenny List 译者：ykla & ChatGPT 上个月，我开了一个新系列：用不同的操作系统完成日常工作。我选的是 Slackware 15：我在 20 世纪 90 年代中期最早尝试的 Linux 发行版就是它，这次用的是最新版本。之后我还会适时介绍更多基于 Linux 的操作系统，不过这个系列的目的就是把范围铺得越宽越好，凡是说得过去的操作系统都尽量试一遍。所以今天我就顺理成章地换个方向，试试基于 BSD 的操作系统。这块领域对我来说完全陌生，选哪一个也颇费斟酌。读了些资料之后，我选定了 FreeBSD，因为它似乎最容易上手。 先说说背景 { 先说说背景} 成功了！这是我第一次亲眼看到能正常运行的 FreeBSD 安装。 大多数读者应该都知道，BSD 操作系统一脉相承，直接源自 AT&T 最初的 UNIX。GNU/Linux 则是不错的 UNIX 克隆：源头一是 1990 年代初 Linus Torvalds 的工作，二是 Richard Stallman 从 1980 年代起推进的 GNU 项目。因此，Linux 用户得先适应一套不同的术语。 Linux 是内核，各发行版围绕它构建，用户空间组件的实现各不相同；各种 BSD 操作系统则是各自独立\nJENNY 日常使用的系统：FreeBSD 13.2 {#jenny-日常使用的系统-freebsd-13-2}\n先说说背景 {#先说说背景}\n安装意外地简单 {#安装意外地简单}\n确保硬件足够新（但不要太新） {#确保硬件足够新-但不要太新}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# JENNY 日常使用的系统：FreeBSD 13.2 {#jenny-日常使用的系统-freebsd-13-2}

- 原地址 <https://hackaday.com/2023/08/01/jennys-daily-drivers-freebsd-13-2/>
- 作者：Jenny List
- 译者：ykla & ChatGPT

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/33485271-7297-4391-ae82-5c1d486b2a5e)


上个月，我开了一个新系列：用不同的操作系统完成日常工作。[我选的是 Slackware 15](https://hackaday.com/2023/07/10/jennys-daily-drivers-slackware-15/)：我在 20 世纪 90 年代中期最早尝试的 Linux 发行版就是它，这次用的是最新版本。之后我还会适时介绍更多基于 Linux 的操作系统，不过这个系列的目的就是把范围铺得越宽越好，凡是说得过去的操作系统都尽量试一遍。所以今天我就顺理成章地换个方向，试试基于 BSD 的操作系统。这块领域对我来说完全陌生，选哪一个也颇费斟酌。读了些资料之后，我选定了 FreeBSD，因为它似乎最容易上手。

## 先说说背景 {#先说说背景}

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/8cde3a3d-cf16-450b-8ad2-b5dde29e2e32)

成功了！这是我第一次亲眼看到能正常运行的 FreeBSD 安装。

大多数读者应该都知道，[BSD 操作系统一脉相承，直接源自 AT&T 最初的 UNIX](https://hackaday.com/2019/11/05/will-the-real-unix-please-stand-up/)。GNU/Linux 则是不错的 UNIX 克隆：源头一是 1990 年代初 Linus Torvalds 的工作，二是 Richard Stallman 从 1980 年代起推进的 GNU 项目。因此，Linux 用户得先适应一套不同的术语。

Linux 是内核，各发行版围绕它构建，用户空间组件的实现各不相同；各种 BSD 操作系统则是各自独立的完整操作系统。所以我们会说 Slackware、Debian 等是不同的 Linux 发行版，相比之下，[NetBSD](https://www.netbsd.org/) 和 FreeBSD 即便同源，也是不同的操作系统。也有一些以 FreeBSD 为核心的 BSD 发行版，比如 [GhostBSD](https://www.ghostbsd.org/)，但在这种语境下，“发行版”这个词用得少得多。于是我从种子下载了 FreeBSD 13.2 的 U 盘镜像，写入 U 盘，拿出 Hackaday 的测试机，开工。



## 安装意外地简单 {#安装意外地简单}

安装 FreeBSD，只需从 U 盘启动并运行安装脚本，就这么简单。界面是纯文本的，感觉很老派，但整个过程相当顺利。你可以选择自动分区，需要的话再勾选几个基础服务，然后安装程序就开始干活。装完之后，你就得到一个可用的 FreeBSD 系统。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/98af25ab-4530-414b-8c23-27ade8bbc11f)

我很久没见过原汁原味的 X 窗口了。

常见的 Linux 发行版在安装时会尽量替你配置好系统、装好需要的软件：设置过程中创建用户，从庞大的软件库里挑选，或者干脆让它装一大堆软件，其中就有你需要的程序。它多半还会把自己配置成开机进入图形桌面；装完之后你什么都不用管，直接当桌面机用就行。

如果你对操作系统的期待就是前面说的那样，那 FreeBSD 确实不适合你，因为它走的是另一条路：给你一块空白画布，故事由你自己来写。装好之后，你得到的只是一个命令提示符，能用 root 登录，仅此而已。

你的第一件事是用 `adduser` 给自己加一个日常用户；而在给自己 sudo 权限之前，你还得先安装 `sudo`。这也是你第一次接触 `pkg` 包管理器。我长期使用 Linux 发行版里类似的包管理器，觉得 pkg 相当容易上手。我想要桌面环境，于是又用 pkg 装了 X，接着装[桌面环境](https://docs.freebsd.org/en/books/handbook/desktop/)（我选了 [Lumina](https://lumina-desktop.org/)，其实还有很多别的选择），以及 Firefox、GIMP、OpenSCAD、KiCAD 这些常用软件。这些都不算难，不过配置桌面环境时，我确实上网找了几篇指南。

## 确保硬件足够新（但不要太新） {#确保硬件足够新-但不要太新}

一块 Nvidia GeForce GT520 显卡，古老得早已不再受支持。

![image](https://github.com/FreeBSD-Ask/Translated-articles/assets/10327999/f8b87661-766f-42e5-ab62-b2994f9957de)


所以，虽说上手需要对 UNIX 或类 UNIX 系统有一点了解，但在 FreeBSD 上折腾出一台日常可用的桌面机还是相当简单的。这样一来，我就可以写这篇文章了，只差一件事。我的显卡是 Nvidia GT520，相当古老，是塞进测试机里的，替换下来一块更年轻的卡，后者已经转战别处。

跟功能齐全的 Linux 发行版不同，FreeBSD 并不开箱即带各种驱动，所以如果你有什么不常见的硬件，就得自己找到并安装驱动。在装上驱动之前，我只能用 VESA 分辨率，麻烦就出在这里。[Nvidia 在 FreeBSD 下对自家显卡的支持做得不错](https://www.nvidia.com/en-us/drivers/unix/)，可这么老的卡，他们早就放弃支持了。我能找到的最后一个支持它的驱动也不配合，所以我始终没能发挥出这块 GPU 的潜力。这不是在挑 FreeBSD 的毛病，实在是显卡太老了。

于是，这篇文章是在非常复古的 1024 x 768 VESA 分辨率下写成的；除此之外，我倒是挺喜欢 FreeBSD。我喜欢它精简的安装方式：跟典型的 Linux 发行版不同，你需要什么就得自己装什么。我喜欢它的安装过程：对我这样中等水平的 Linux 用户来说，相对轻松。我喜欢它的速度，也觉得它确实是个相当称职的日常用系统。当然，有些 Linux 发行版装起来要难得多。

我相信换一块更新、受支持的显卡，就能拿到完整的分辨率；这个系统我甚至可能装到另一台配置更好的机器上继续实验。不过，要说对 FreeBSD 有什么不满，那就是面向新手的文档。我有多年的 Linux 使用经验，找东西还算顺利；可尽管安装过程相对轻松，我问的那几个问题，答案却不容易挖出来。这绝对是个值得一看的操作系统，但如果你不是 UNIX 老手，偶尔得拿出顶级的 Google-fu【译者注：指在 Google 上运用高超的搜索技巧来解决问题的能力】。去吧，试一试！


>译者注：实际上 freebsd 是支持 GT520 这块显卡的，你只需要 `pkg install nvidia-driver-390`，然后再执行 `sysrc kld_list+="nvidia-modeset"` 即可。
