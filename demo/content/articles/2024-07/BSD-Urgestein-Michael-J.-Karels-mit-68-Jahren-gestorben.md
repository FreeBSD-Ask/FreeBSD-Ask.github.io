+++
title = "BSD 老将：Michael J. Karels 逝世，享年 68 岁"
template = "page.html"
weight = 62
date = 2026-12-11T17:48:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/BSD-Urgestein-Michael-J.-Karels-mit-68-Jahren-gestorben.md"
nav_key = "articles/2024-07/BSD-Urgestein-Michael-J.-Karels-mit-68-Jahren-gestorben"
edit_path = "2024-07/BSD-Urgestein-Michael-J.-Karels-mit-68-Jahren-gestorben.md"
updated = "2026-12-11T17:48:56+08:00"
prev = { title = "主权科技基金将投资 68.64 万欧元用于 FreeBSD 基础设施现代化", path = "@/articles/2024-nian-11-yue/Sovereign.md" }
next = { title = "讣告——Michael \"Mike\" John Karels", path = "@/articles/2024-07/fugao.md" }
+++
# BSD 老将：Michael J. Karels 逝世，享年 68 岁 {#bsd-老将-michael-j-karels-逝世-享年-68-岁}

- 原文地址：<https://www.heise.de/news/BSD-Urgestein-Michael-J-Karels-mit-68-Jahren-gestorben-9751528.html>
- 作者：Michael Plura
- 发布时间：2024 年 6 月 7 日上午 10:07

他在开源的 BSD-Unix 项目中发挥了重要作用，创建了 BSD 许可证，并且直到最后仍在为 FreeBSD 工作——这是一篇悼念 Michael J. Karels 逝世的讣告。

![](https://heise.cloudimg.io/width/610/q85.png-lossy-85.webp-lossy-85.foil1/_www-heise-de_/imgs/18/4/6/0/7/7/5/3/IMG_1018-1-5f2b0351b7c569ce.jpeg)

(图片：FreeBSD 基金会)

Michael J. Karels 在加利福尼亚大学伯克利分校（University of California, Berkeley）攻读分子生物学时，首次接触到了伯克利软件发行版（Berkeley Software Distribution，BSD）。他当时所在的实验室分为两个区域：一个区域研究细菌的遗传学，按他的说法，那里的高科技设备都是由牙签和培养皿组成的；另一个区域则分析细菌基因中某段编码特定酶“构建蓝图”的部分。那里有许多技术设备，还有一台负责数据采集与分析的 PDP 11/40。

### Unix V6/V7：摸着石头过河 {#unix-v6-v7-摸着石头过河}

这台机器上运行着第六版 Unix（V6 Unix），附带了一些来自 2.8BSD、2.9BSD 的增强功能。PDP11/40 引起了他的兴趣，为了进行科学分析，他编写了一个 Fortran 程序。后来系统出现错误，一位员工将 V6 Unix 替换为第 7 版 Unix（V7）——这位员工就是于 2022 年 3 月去世的 Bill Jolitz，他与其妻子在 386BSD 的开发中发挥了重要作用。Unix V7 在 PDP11/40 上运行得并不理想，用于技术仪器的设备驱动也无法正常工作。在没有多少先备知识的情况下，Michael J. Karels 钻研起这个问题，并在 Bill Jolitz 的帮助下将程序与驱动适配到了 V7 Unix 上。

### 计算机系统研究小组（CSRG） {#计算机系统研究小组-csrg}

1974 年，加州大学伯克利分校的 Bob Fabry 教授从 AT&T 获得了 UNIX 源代码许可证。他与同事开始修改 UNIX，并将这一版本以伯克利软件发行版（BSD）的名义进行销售。1980 年 4 月，为了继续开发 UNIX 并满足 ARPAnet 的特殊需求，Fabry 与 DARPA 签订了合同。凭借这笔资助，Fabry 成立了计算机系统研究小组（CSRG）。

Michael J. Karels 也早早成为了 CSRG 的成员，从而参与到开发之中，尤其是 BSD 的 TCP 协议栈。BSD4.2 中没有任何版权声明，而许多美国公司在稍作修改后就加入了自己的版权，这让 Karels 感到不满。于是他与律师合作，设计出了如今在每个源代码文件中都能看到的版权声明，这种形式直到 4.3BSD 才开始分发。随着时间推移，FreeBSD、NetBSD、OpenBSD、DragonFly BSD 以及 Sun Solaris 等系统由此诞生。

### 转职为 BSDi 的首席系统架构师 {#转职为-bsdi-的首席系统架构师}

1992 年 2 月，Karels 转职到 BSDi（Berkeley Software Design），参与 BSD/OS 的开发；BSD/OS 多年来一直是英特尔平台上唯一可商业获得的 BSD 风格 Unix。BSDi 的软件资产于 2001 年 4 月被风河（Wind River）收购，Karels 随后以 BSD/OS 平台首席技术专家（Principal Technologist）的身份加入风河。

2003 年，Karels 作为高级首席工程师（Senior Principal Engineer）转职到 Secure Computing Corporation，该公司以 BSD/OS 作为 SecureOS 的基础。在那里，他们主要开发一款产品：Sidewinder 防火墙，它后来以 McAfee Firewall Enterprise 之名广为人知（也声名不佳）。由于 BSD/OS 的后续开发逐渐停滞，Karels 提议将 SecureOS 从 BSD/OS 迁移到 FreeBSD。多年来，该项目中的许多重要开发成果都回馈给了 FreeBSD。Karels 于 2017 年被正式任命为 FreeBSD 提交者。退休后，他仍在业余时间继续为 FreeBSD 工作。

### 奖项、书籍和演讲 {#奖项、书籍和演讲}

1993 年，USENIX 协会将终身成就奖（Flame 奖）授予加利福尼亚大学伯克利分校计算机系统研究小组，以此表彰包括 Karels 在内的 180 位人士，他们曾为 CSRG 发布 4.4BSD-Lite 做出贡献。

Michael J. Karels 与 Marshall Kirk McKusick 合著了多本关于《4.3BSD UNIX 操作系统设计与实现》的书籍。去年五月，Karels 在渥太华举行的 FreeBSD 开发者峰会 2023 上谈到了他在 BSD 生态系统内的职业生涯。
