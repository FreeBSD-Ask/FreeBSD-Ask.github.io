+++
title = "BSD 老将：Michael J. Karels 逝世，享年 68 岁"
template = "page.html"
weight = 62
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/BSD-Urgestein-Michael-J.-Karels-mit-68-Jahren-gestorben.md"
nav_key = "articles/2024-07/BSD-Urgestein-Michael-J.-Karels-mit-68-Jahren-gestorben"
edit_path = "2024-07/BSD-Urgestein-Michael-J.-Karels-mit-68-Jahren-gestorben.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "主权科技基金将投资 68.64 万欧元用于 FreeBSD 基础设施现代化", path = "@/articles/2024-nian-11-yue/Sovereign.md" }
next = { title = "讣告——Michael \"Mike\" John Karels", path = "@/articles/2024-07/fugao.md" }
font_preload = [5, 6, 7, 9, 11, 13, 14, 27, 28, 29, 30, 34, 257]
critical_text = "BSD 老将：Michael J. Karels 逝世，享年 68 岁\nBSD 老将：Michael J. Karels 逝世，享年 68 岁 { bsd 老将 michael j karels 逝世 享年 68 岁} 原文地址： 作者：Michael Plura 发布时间：2024 年 6 月 7 日上午 10:07 他为开源的 BSD Unix 项目做出了重要贡献，创建了 BSD 许可证，直到最后仍在为 FreeBSD 工作。以下是悼念 Michael J. Karels 逝世的讣告。 (图片：FreeBSD 基金会) Michael J. Karels 在加利福尼亚大学伯克利分校（University of California, Berkeley）攻读分子生物学时，第一次接触到伯克利软件发行版（Berkeley Software Distribution，BSD）。他所在的实验室分两个区域：一个研究细菌遗传学，按他的说法，那里的高科技设备就是牙签和培养皿；另一个区域里，他分析细菌基因的一部分，这部分是某种特定酶的“构建蓝图”。那里有许多技术设备，还有一台 PDP 11/40，负责数据采集与分析。 Unix V6/V7：摸着石头过河 { unix v6 v7 摸着石头过河} 这台机器上运行着第六版 Unix（V6 Unix），并附带了一些来自 2.8BSD、2.9BSD 的增强功能。PDP 11/40 引起了他的兴趣，为了做科学分析，他写了一个 \nBSD 老将：Michael J. Karels 逝世，享年 68 岁 {#bsd-老将-michael-j-karels-逝世-享年-68-岁}\nUnix V6/V7：摸着石头过河 {#unix-v6-v7-摸着石头过河}\n计算机系统研究小组（CSRG） {#计算机系统研究小组-csrg}\n出任 BSDi 首席系统架构师 {#出任-bsdi-首席系统架构师}\n奖项、书籍和演讲 {#奖项、书籍和演讲}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# BSD 老将：Michael J. Karels 逝世，享年 68 岁 {#bsd-老将-michael-j-karels-逝世-享年-68-岁}

- 原文地址：<https://www.heise.de/news/BSD-Urgestein-Michael-J-Karels-mit-68-Jahren-gestorben-9751528.html>
- 作者：Michael Plura
- 发布时间：2024 年 6 月 7 日上午 10:07

他为开源的 BSD-Unix 项目做出了重要贡献，创建了 BSD 许可证，直到最后仍在为 FreeBSD 工作。以下是悼念 Michael J. Karels 逝世的讣告。

![](https://heise.cloudimg.io/width/610/q85.png-lossy-85.webp-lossy-85.foil1/_www-heise-de_/imgs/18/4/6/0/7/7/5/3/IMG_1018-1-5f2b0351b7c569ce.jpeg)

(图片：FreeBSD 基金会)

Michael J. Karels 在加利福尼亚大学伯克利分校（University of California, Berkeley）攻读分子生物学时，第一次接触到伯克利软件发行版（Berkeley Software Distribution，BSD）。他所在的实验室分两个区域：一个研究细菌遗传学，按他的说法，那里的高科技设备就是牙签和培养皿；另一个区域里，他分析细菌基因的一部分，这部分是某种特定酶的“构建蓝图”。那里有许多技术设备，还有一台 PDP 11/40，负责数据采集与分析。

### Unix V6/V7：摸着石头过河 {#unix-v6-v7-摸着石头过河}

这台机器上运行着第六版 Unix（V6 Unix），并附带了一些来自 2.8BSD、2.9BSD 的增强功能。PDP 11/40 引起了他的兴趣，为了做科学分析，他写了一个 Fortran 程序。后来系统出了问题，一位员工把 V6 Unix 换成了第 7 版 Unix（V7）。这位员工就是 Bill Jolitz，他已于 2022 年 3 月去世；他与妻子在 386BSD 的开发中发挥了重要作用。V7 Unix 在 PDP 11/40 上运行得并不理想，技术仪器用的设备驱动也无法正常工作。在几乎没有预备知识的情况下，Michael J. Karels 钻研起这个问题，并在 Bill Jolitz 的帮助下，把程序与驱动适配到了 V7 Unix 上。

### 计算机系统研究小组（CSRG） {#计算机系统研究小组-csrg}

1974 年，加州大学伯克利分校的 Bob Fabry 教授从 AT&T 取得了 UNIX 源代码许可证。他与同事开始修改 UNIX，并以伯克利软件发行版（BSD）的名义出售这一版本。1980 年 4 月，为了继续开发 UNIX 并满足 ARPAnet 的特殊需求，Fabry 与 DARPA 签订了合同。靠着这笔经费，Fabry 成立了计算机系统研究小组（CSRG）。

Michael J. Karels 也早早加入 CSRG，参与开发，尤其是 BSD 的 TCP 协议栈。BSD4.2 中没有任何版权声明，许多美国公司稍作修改便加上自己的版权，这让 Karels 感到不满。于是他与律师合作，设计出一套版权声明，如今每个源代码文件中都能看到它；这种形式从 4.3BSD 起才开始分发。后来，FreeBSD、NetBSD、OpenBSD、DragonFly BSD 以及 Sun Solaris 等系统都由此诞生。

### 出任 BSDi 首席系统架构师 {#出任-bsdi-首席系统架构师}

1992 年 2 月，Karels 加入 BSDi（Berkeley Software Design），参与 BSD/OS 的开发；BSD/OS 多年来一直是英特尔平台上唯一商业化发售的 BSD 风格 Unix。2001 年 4 月，风河（Wind River）收购了 BSDi 的软件资产，Karels 随后作为 BSD/OS 平台的首席技术专家（Principal Technologist）加入风河。

2003 年，Karels 作为高级首席工程师（Senior Principal Engineer）加入 Secure Computing Corporation，该公司以 BSD/OS 作为 SecureOS 的基础。在那里，主要开发的是一款产品：Sidewinder 防火墙，它后来以 McAfee Firewall Enterprise 之名广为人知（也声名不佳）。由于 BSD/OS 的后续开发逐渐停滞，Karels 提议将 SecureOS 从 BSD/OS 迁移到 FreeBSD。多年来，这个项目中的许多重要开发成果都回馈给了 FreeBSD。2017 年，他正式获任 FreeBSD 提交者。退休后，他仍在业余时间继续为 FreeBSD 工作。

### 奖项、书籍和演讲 {#奖项、书籍和演讲}

1993 年，USENIX 协会把终身成就奖（Flame 奖）授予加利福尼亚大学伯克利分校计算机系统研究小组，以表彰为 CSRG 发布 4.4BSD-Lite 做出贡献的 180 位人士，Karels 也在其中。

Michael J. Karels 与 Marshall Kirk McKusick 合著了多本关于《4.3BSD UNIX 操作系统设计与实现》的著作。去年五月，Karels 在渥太华举行的 FreeBSD 开发者峰会 2023 上，谈到了自己在 BSD 生态系统内的职业生涯。
