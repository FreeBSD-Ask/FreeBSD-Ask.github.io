+++
title = "OSF 和 UI"
template = "page.html"
weight = 28
date = 2026-12-17T00:26:14+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/A-Quarter-Century-of-UNIX-zh/edit/main/chapters/27-OSF_and_UI.md"
nav_key = "quarter/chapters/27-OSF_and_UI"
edit_path = "chapters/27-OSF_and_UI.md"
updated = "2026-12-17T00:26:14+08:00"
prev = { title = "衍生版本", path = "@/quarter/chapters/26-Offspring_Systems.md" }
next = { title = "法律 第三幕", path = "@/quarter/chapters/29-The_Law_Part_III.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "OSF 和 UI\nOSF 和 UI { osf 和 ui} 1987 年末，AT\\&T 宣布已收购了 Sun Microsystems 的相当大比例股份，并且随着 AT\\&T/Unix 系统实验室开发新软件，Sun 将获得优先待遇。Sun 宣布其下一代操作系统将不再是基于伯克利 Unix 衍生的 SunOS 的进一步扩展，而是基于 System V 第 4 版（SVR4）。这消息让 Unix 领域的许多人震惊不已：科学界感到 Sun 正在背弃他们，而其他厂商则担心这“特殊关系”会让 Sun 抢先一步。Armando Stettner 曾对我说道： 当 Sun 和 AT\\&T 宣布结盟时，我们 Digital 公司的担忧是，AT\\&T 已不再是那个仁慈、善意的 Unix 诞生者…… Sun 是所有人最具侵略性的竞争对手。我们看到 Sun 的系统直接取代了 VAX。试想一下：这次联盟将我们最具侵略性和创新力的竞争对手与系统软件的唯一来源结合起来——平衡发生了转变。 直接的结果是，1988 年 1 月 7 日，在加州帕洛阿尔托的 DEC 西部办公室召开了一次会议。参会者来自 Apollo、DEC、Gould Electronics、Hewlett Packard、Honeywell Bull、InfoCorp、MIPS、NCR、Silicon Graphics、UniSoft 和 Unisys。由于 DE\nOSF 和 UI {#osf-和-ui}\nUNIX 四分之一世纪\n目录\n前言\n致谢\n简介\n太空序曲\n1969 年夏到 1970 年秋\n机械计算和电子计算\n操作系统\nMAC 项目：CTSS 和 Multics\nPDP-11\n1971 年，第 1 版\n1971-1973，C 语言和管道\n1973，第一篇论文\n法律 第一幕\n用户 第一幕\n风格和工具\nPWB 和 MERT\n实用工具\n用户 第二幕"
+++
# OSF 和 UI {#osf-和-ui}

1987 年末，AT\&T 宣布已收购了 Sun Microsystems 的相当大比例股份，并且随着 AT\&T/Unix 系统实验室开发新软件，Sun 将获得优先待遇。Sun 宣布其下一代操作系统将不再是基于伯克利 Unix 衍生的 SunOS 的进一步扩展，而是基于 System V 第 4 版（SVR4）。这消息让 Unix 领域的许多人震惊不已：科学界感到 Sun 正在背弃他们，而其他厂商则担心这“特殊关系”会让 Sun 抢先一步。Armando Stettner 曾对我说道：

>当 Sun 和 AT\&T 宣布结盟时，我们 Digital 公司的担忧是，AT\&T 已不再是那个仁慈、善意的 Unix 诞生者……
>
>Sun 是所有人最具侵略性的竞争对手。我们看到 Sun 的系统直接取代了 VAX。试想一下：这次联盟将我们最具侵略性和创新力的竞争对手与系统软件的唯一来源结合起来——平衡发生了转变。

直接的结果是，1988 年 1 月 7 日，在加州帕洛阿尔托的 DEC 西部办公室召开了一次会议。参会者来自 Apollo、DEC、Gould Electronics、Hewlett-Packard、Honeywell-Bull、InfoCorp、MIPS、NCR、Silicon Graphics、UniSoft 和 Unisys。由于 DEC 的办公楼地址是 Hamilton 大街 100 号，参会者被称为 Hamilton 组。会议的直接成果是在 1 月 15 日向 AT\&T CEO James E. Olson 发送了一份电报，内容如下：

>作为 AT\&T 软件的许可方和开放 Unix 标准的支持者，我们对 AT\&T 与 Sun Microsystems 之间最近的声明表示关切。这些声明在我们公司及客户中引发了对 Unix 作为开放标准未来的担忧。我们认为，在即将举行的“UNIFORUM”会议之前，深入了解这些问题非常重要，因此请求在 1988 年 1 月 25 日当周，安排我们的企业经理（负责 Unix 战略）与 Cassoni 先生会面……

Vittorio Cassoni 是 AT\&T 数据系统部门的高级副总裁。经过大量活动，这份电报由 Apollo、Data General、DEC、Gould、惠普、Intergraph、Integrated Solutions、MIPS、Motorola、NCR、Prime、SGI、Tandem、UniSoft 和 Wyse 等公司的代表签署。

HP 的 Larry Lytle 于 1 月 27 日晚在 JFK Marriott 召集了预备会议。与 Cassoni 的会议于 1 月 28 日举行。汉密尔顿集团于 2 月 9 日在达拉斯进行了后续会议。与 Cassoni 的会议未能给该集团带来积极成果。到了 3 月，集团决定邀请 IBM 加入。

Apollo、DEC（在 Stettner 劝说 Ken Olsen 的推动下）、HP、IBM、Bull（法国）、Nixdorf 和 Siemens（德国）举行了半秘密会议，并于 1988 年 5 月宣布成立开放软件基金会（Open Software Foundation，OSF），致力于开发操作系统、用户界面、分布式环境和免费棉花糖。最终，这个 Unix 分支将不再受 AT\&T 许可限制。1988 年 5 月 18 日的《华尔街日报》指出，在 OSF 启动仪式上，没有人记得 Ken Olsen 曾与 IBM 的首席执行官“同台出现”。

Thompson 当时人在澳大利亚。当 Ritchie 告诉他发生的事情时，他说：“想想看，IBM 和 DEC 同在一间房里，而这就是我们做到的！”

AT\&T、Sun 及其圈内人很快组建了一个对立联盟：UNIX 国际（UI），专注于推广 SVR4。

到 1989 年底，OSF 推出了用户界面 Motif，反响良好。OSF 还增加了 Philips 和 Hitachi 作为赞助商。然而，HP 吞并了 Apollo，Siemens 收购了 Nixdorf。OSF 和 UI 都进行了会员招募，发放笔、徽章和贴纸，最终各自约有 200 名成员。

1991 年和 1992 年，随着经济恶化，Bull、DEC、IBM 以及 Siemens 的计算机部门都出现亏损，AT\&T 出售了其持有的 Sun 股份，激烈的争斗和抹黑似乎告一段落。早在 1989 年 11 月，就已有为了 Unix 的利益而合并 OSF/UI 的讨论。到了 1992 年底，这些争论几乎无关紧要：OSF 不再谈论无 AT\&T 许可的操作系统，Sun 也采用了 Motif。到了 1993 年底，UI 已经倒闭，OSF 放弃了此前宣布的多个产品——封装软件和分布式管理环境。Bull 和 Siemens（出于财务原因）以及 Philips（因出售其计算机业务）停止了对 OSF 的赞助。Armando Stettner 对我说：“现在不清楚 OSF 是否还有存在的意义。”
