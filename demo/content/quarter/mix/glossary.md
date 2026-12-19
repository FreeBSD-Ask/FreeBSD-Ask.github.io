+++
title = "术语表"
template = "page.html"
weight = 33
date = 2026-12-17T00:26:14+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/A-Quarter-Century-of-UNIX-zh/edit/main/mix/glossary.md"
nav_key = "quarter/mix/glossary"
edit_path = "mix/glossary.md"
updated = "2026-12-17T00:26:14+08:00"
prev = { title = "人物与术语表", path = "@/quarter/mix/who.md" }
next = { title = "附图", path = "@/quarter/mix/Attached_Photos.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 42, 257]
critical_text = "术语表\n术语表 { 术语表} 本表为全书中文译文的 全局术语对照表 ，收录本书常见术语的统一译法，并给出该术语的主要章节索引。正文翻译与修订一律以本表为准； 是原书附录 “Who's Who and What's What” 的译文，两者互为补充：查人名、机构缩写请先看本表，查原书词条释义再看 who.md。新出现的术语先查本表，没有的确定译法后先登记进本表，再在正文使用。 基本约定 { 基本约定} 人名：当代 Unix 人物（Thompson、Ritchie、McIlroy、Joy 等）保留英文原名；历史人物（帕斯卡、莱布尼茨、巴贝奇、霍勒里斯等）与原著已有中文名的（石田晴久、高桥徹）用中文。 地名、机构园区名：保留英文（Murray Hill、Holmdel、Indian Hill、Columbus 等），城市名可视行文用中文（新泽西、波士顿）。 产品、型号、系统、命令、语言、缩写：一律不译（PDP 11、VAX 11/780、System V、troff、SCCS、CSRG、USENIX）。 UNIX/Unix：原著大小写混用（致谢中说明采用 Unix），译文随原文，不做全篇统一。 系统与版本 { 系统与版本} 英文 中文 主要章节 Multics Multics（不译） 第 4 章 CTSS（Compatible Time Sharing System） 兼容分时系统 第 4 章 \n术语表 {#术语表}\n基本约定 {#基本约定}\n系统与版本 {#系统与版本}\n机构与组织 {#机构与组织}\n硬件 {#硬件}\n概念 {#概念}\n命令与工具（一律不译） {#命令与工具-一律不译}\n与原书词条的关系 {#与原书词条的关系}\nUNIX 四分之一世纪\n目录\n前言\n致谢\n简介\n太空序曲\n1969 年夏到 1970 年秋\n机械计算和电子计算\n操作系统\nMAC 项目：CTSS 和 Multics\nPDP-11\n1971 年，第 1 版\n1971-1973，C 语言和管道\n1973，第一篇论文\n法律 第一幕\n用户 第一幕\n风格和工具\nPWB 和 MERT\n实用工具\n用户 第二幕"
+++
# 术语表 {#术语表}

本表为全书中文译文的 **全局术语对照表** ，收录本书常见术语的统一译法，并给出该术语的主要章节索引。正文翻译与修订一律以本表为准；`[人物与术语表](who.md)` 是原书附录 “Who's Who and What's What” 的译文，两者互为补充：查人名、机构缩写请先看本表，查原书词条释义再看 who.md。新出现的术语先查本表，没有的确定译法后先登记进本表，再在正文使用。

## 基本约定 {#基本约定}

* 人名：当代 Unix 人物（Thompson、Ritchie、McIlroy、Joy 等）保留英文原名；历史人物（帕斯卡、莱布尼茨、巴贝奇、霍勒里斯等）与原著已有中文名的（石田晴久、高桥徹）用中文。
* 地名、机构园区名：保留英文（Murray Hill、Holmdel、Indian Hill、Columbus 等），城市名可视行文用中文（新泽西、波士顿）。
* 产品、型号、系统、命令、语言、缩写：一律不译（PDP-11、VAX-11/780、System V、troff、SCCS、CSRG、USENIX）。
* UNIX/Unix：原著大小写混用（致谢中说明采用 Unix），译文随原文，不做全篇统一。

## 系统与版本 {#系统与版本}

| 英文 | 中文 | 主要章节 |
| ---- | ---- | -------- |
| Multics | Multics（不译） | [第 4 章](@/quarter/chapters/4-Project_MAC_CTSS_and_Multics.md) |
| CTSS（Compatible Time-Sharing System） | 兼容分时系统 | [第 4 章](@/quarter/chapters/4-Project_MAC_CTSS_and_Multics.md) |
| Time-Sharing System（TSS） | 分时系统 | [第 4 章](@/quarter/chapters/4-Project_MAC_CTSS_and_Multics.md) |
| Version 1 … Version 7（V1…V7）、Sixth Edition 等 | 第 6 版、第 7 版（“第 X 版”；Edition 亦可作“第 X 版”） | [第 6 章](@/quarter/chapters/6-First_Edition_1971.md)、[第 17 章](@/quarter/chapters/17-Version_7.md) |
| PWB（Programmer's Workbench） | 程序员工作台 | [第 13 章](@/quarter/chapters/13-PWB_and_MERT.md) |
| MERT（Multi-Environment Real Time） | 多环境实时系统 | [第 13 章](@/quarter/chapters/13-PWB_and_MERT.md) |
| Berkeley Unix（BSD） | 伯克利 Unix | [第 16 章](@/quarter/chapters/16-Berkeley_Unix_Part_I.md)、[第 18 章](@/quarter/chapters/18-Berkeley_Unix_Part_II.md) |
| System III / System V（SVR2、SVR3） | System III / System V（不译） | [第 19 章](@/quarter/chapters/19-Commercial_Unix.md) |
| Xenix、SunOS、Ultrix、HP-UX、AIX 等 | 不译 | [第 19 章](@/quarter/chapters/19-Commercial_Unix.md)、[第 25 章](@/quarter/chapters/25-Dulling_Unixes.md) |
| Space Travel | 《太空旅行》（游戏名，首见可括注 Space Travel） | [第 0 章](@/quarter/chapters/0-Prelude_to_Space.md) |

## 机构与组织 {#机构与组织}

| 英文 | 中文 | 主要章节 |
| ---- | ---- | -------- |
| Bell Telephone Laboratories（BTL） | 贝尔电话实验室 | 全书 |
| Bell Labs | 贝尔实验室 | 全书 |
| Western Electric | 西部电气 | [第 9 章](@/quarter/chapters/9-The_Law_Part_I.md) |
| AT&T | AT&T（不译） | 全书 |
| MIT / Project MAC | 麻省理工学院 / MAC 项目 | [第 4 章](@/quarter/chapters/4-Project_MAC_CTSS_and_Multics.md) |
| CSRG（Computer Systems Research Group） | 计算机系统研究组 | [第 16 章](@/quarter/chapters/16-Berkeley_Unix_Part_I.md) |
| USG（UNIX Support Group） | USG（UNIX 支持组） | [第 13 章](@/quarter/chapters/13-PWB_and_MERT.md) |
| USDL（UNIX System Development Laboratory） | USDL（UNIX 系统开发实验室） | [第 19 章](@/quarter/chapters/19-Commercial_Unix.md) |
| USENIX | USENIX（不译） | 全书 |
| /usr/group（后为 UniForum） | /usr/group（不译） | [第 22 章](@/quarter/chapters/22-usr_group.md) |
| AUUG / UKUUG / EUUG / EurOpen | 不译（首见可括注“澳大利亚 Unix 用户组”等） | [第 15 章](@/quarter/chapters/15-The_Users_Part_II.md) |
| IEEE / POSIX / X3J11 | 不译 | [第 24 章](@/quarter/chapters/24-Standards.md) |
| OSF（Open Software Foundation）/ UI（UNIX International） | 不译 | [第 27 章](@/quarter/chapters/27-OSF_and_UI.md) |
| BBN（Bolt Beranek and Newman） | BBN（不译） | [第 10 章](@/quarter/chapters/10-The_Users.md) |
| DARPA / ARPA | DARPA / ARPA（不译） | [第 16 章](@/quarter/chapters/16-Berkeley_Unix_Part_I.md) |

## 硬件 {#硬件}

| 英文 | 中文 | 备注 |
| ---- | ---- | ---- |
| PDP-1/5/7/8/11、VAX-11/780、IBM 7090/7094、GE-645、SDS 940、3B20D 等 | 型号一律不译 | 连字符与写法随原文（PDP-11/45、Cray-2） |
| DEC（Digital Equipment Corporation） | DEC（公司名不译；全称可译“数字设备公司”） | [第 20 章](@/quarter/chapters/20-DEC.md) |
| minicomputer | 小型计算机 | [第 5 章](@/quarter/chapters/5-The_PDP_11.md) |
| mainframe | 大型计算机 | [第 2 章](@/quarter/chapters/2-Calculating_and_Computing.md) |
| microcomputer | 微型计算机 | [第 25 章](@/quarter/chapters/25-Dulling_Unixes.md) |
| teletype / teleprinter | 电传打字机 | [第 1 章](@/quarter/chapters/1-Summer_1969-Fall_1970.md) |
| hard-copy terminal | 硬拷贝终端 | [第 9 章](@/quarter/chapters/9-The_Law_Part_I.md)（“硬拷贝”不改“硬复制”） |
| core memory / ferrite-core | 磁芯存储器 / 铁氧体磁芯 | [第 2 章](@/quarter/chapters/2-Calculating_and_Computing.md) |

## 概念 {#概念}

| 英文 | 中文 | 备注 |
| ---- | ---- | ---- |
| time-sharing / timesharing | 分时 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| multiprogramming | 多道程序设计 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| multitasking | 多任务 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| batch (processing) | 批处理 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| spooling | 假脱机 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| buffering | 缓冲 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| interrupt | 中断 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| device driver | 设备驱动程序 | [第 3 章](@/quarter/chapters/3-Operating_System.md) |
| pipe | 管道 | [第 7 章](@/quarter/chapters/7-C_and_pipes_1971_to_1973.md) |
| file system | 文件系统 | [第 1 章](@/quarter/chapters/1-Summer_1969-Fall_1970.md) |
| shell | shell（不译） | [第 8 章](@/quarter/chapters/8-The_First_Paper_1973.md) |
| kernel | 内核 | [第 13 章](@/quarter/chapters/13-PWB_and_MERT.md) |
| portability / portable | 可移植性 / 可移植 | [第 7 章](@/quarter/chapters/7-C_and_pipes_1971_to_1973.md) |
| port (v.) | 移植 | [第 15 章](@/quarter/chapters/15-The_Users_Part_II.md) |
| installation(s) | 安装（装机站点）；“installation 数”可作“安装数量” | [第 8 章](@/quarter/chapters/8-The_First_Paper_1973.md) |
| user group / user community | 用户组 / 用户社区 | [第 22 章](@/quarter/chapters/22-usr_group.md) |
| newsletter | 通讯（刊物） | [第 15 章](@/quarter/chapters/15-The_Users_Part_II.md) |
| consent decree | 同意法令 | [第 9 章](@/quarter/chapters/9-The_Law_Part_I.md) |
| antitrust | 反托拉斯 | [第 9 章](@/quarter/chapters/9-The_Law_Part_I.md) |
| common carrier | 公共承运人 | [第 9 章](@/quarter/chapters/9-The_Law_Part_I.md) |
| source license / binary license | 源码许可证 / 二进制许可证 | [第 21 章](@/quarter/chapters/21-The_Law_Part_II.md) |
| desk calculator | 台式计算器 | [第 6 章](@/quarter/chapters/6-First_Edition_1971.md)（指 dc 时保留 dc） |
| permuted index | 置换索引 | [第 6 章](@/quarter/chapters/6-First_Edition_1971.md) |
| phototypesetter | 照排机 | [第 12 章](@/quarter/chapters/12-Style_and_Tools.md) |
| typesetting | 排版 | [第 12 章](@/quarter/chapters/12-Style_and_Tools.md) |

## 命令与工具（一律不译） {#命令与工具-一律不译}

| 英文 | 备注 |
| ---- | ---- |
| ed、ex、vi、em、TECO、QED | 编辑器 |
| sh、Bourne shell、csh | shell 及其变体 |
| grep、sed、awk、diff、cmp、find、cpio | 文本与文件工具 |
| troff、nroff、eqn、tbl、refer、ms、mm、me | 排版与宏包 |
| yacc、lex、lint、make、SCCS、RJE | 开发工具 |
| uucp、uux、mail、USENET、netnews | 网络与通信 |
| C、B、BCPL、FORTRAN、COBOL、PL/I、Pascal、ALGOL | 语言 |
| cat、cp、mv、rm、chmod、chown、ln、df、du、ps | 基础命令 |

## 与原书词条的关系 {#与原书词条的关系}

原书附录 “Who's Who and What's What”（印刷第 239–248 页）按字母顺序简要解释书中出现的人物、机构与缩写，其译文见 `[人物与术语表](who.md)`。本表与之分工： **本表定译法，who.md 存原书释义** 。两处不一致时，以本表校订，并回改 who.md。
