+++
title = "4.3BSD UNIX 操作系统设计与实现"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/4.3BSD/edit/main/README.md"
edit_path = "README.md"
updated = "2026-10-26T16:15:41+08:00"
next = { title = "献词", path = "@/bsd43/qian-yan/xian-ci.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "4.3BSD UNIX 操作系统设计与实现\n4.3BSD UNIX 操作系统设计与实现 { 4 3bsd unix 操作系统设计与实现} 《4.3BSD UNIX 操作系统设计与实现》（ The Design and Implementation of the 4.3BSD UNIX Operating System ）简体中文翻译项目。 FreeBSD 中文社区译制，基于 Markdown 格式发布。 关于本书 { 关于本书} 原书： The Design and Implementation of the 4.3BSD UNIX Operating System 作者：Samuel J. Leffler、Marshall Kirk McKusick、Michael J. Karels、John S. Quarterman 出版：Addison Wesley，1989 年 篇幅：5 个部分共 13 章，另有词汇表与索引，中文章号与原书 1:1 对应 本书是关于 Berkeley UNIX（BSD）内核设计与实现的权威著作：从 UNIX 历史与设计目标讲起，依次剖析内核服务、进程管理与内存管理、I/O 系统（描述符、文件系统、设备驱动、终端处理）、进程间通信与网络协议栈，最后以系统启动流程收尾。书中对 4.3BSD 内核数据结构、算法与权衡取舍的论述，是后续《4.4BSD 操作系统设计与实现》一书的直接前身。 关于译本 { \n4.3BSD UNIX 操作系统设计与实现 {#_4-3bsd-unix-操作系统设计与实现}\n关于本书 {#关于本书}\n关于译本 {#关于译本}\n许可 {#许可}\n4.3BSD UNIX 操作系统设计与实现\n献词\n前言\n1 历史和目标\n1.1 UNIX 系统的历史\n1.2 BSD 与其他系统\n1.3 4BSD 的设计目标\n1.4 发布工程\n2 4.3BSD 设计综述\n2.1 UNIX 设施与内核\n2.2 内核结构\n2.3 内核服务\n2.4 进程管理\n2.5 存储管理\n2.6 I/O 系统\n2.7 文件系统\n2.8 设备\n2.9 终端\n2.10 进程间通信\n2.11 网络通信"
+++
# 4.3BSD UNIX 操作系统设计与实现 {#_4-3bsd-unix-操作系统设计与实现}

《4.3BSD UNIX 操作系统设计与实现》（*The Design and Implementation of the 4.3BSD UNIX Operating System*）简体中文翻译项目。

FreeBSD 中文社区译制，基于 Markdown 格式发布。

## 关于本书 {#关于本书}

* 原书：*The Design and Implementation of the 4.3BSD UNIX Operating System*
* 作者：Samuel J. Leffler、Marshall Kirk McKusick、Michael J. Karels、John S. Quarterman
* 出版：Addison-Wesley，1989 年
* 篇幅：5 个部分共 13 章，另有词汇表与索引，中文章号与原书 1:1 对应

本书是关于 Berkeley UNIX（BSD）内核设计与实现的权威著作：从 UNIX 历史与设计目标讲起，依次剖析内核服务、进程管理与内存管理、I/O 系统（描述符、文件系统、设备驱动、终端处理）、进程间通信与网络协议栈，最后以系统启动流程收尾。书中对 4.3BSD 内核数据结构、算法与权衡取舍的论述，是后续《4.4BSD 操作系统设计与实现》一书的直接前身。

## 关于译本 {#关于译本}

* 术语以[译者说明与全局术语表](@/bsd43/yi-zhe-shuo-ming.md)为准，并尽量与《4.4BSD 操作系统设计与实现》官方中译本保持一致。
* 原书各章末的习题（Exercises）照译；参考文献（References）保留英文原样。
* 原书版权页与商标说明页保留英文原文，不作翻译。
* 另有配套书籍 《4.3BSD UNIX 操作系统设计与实现习题解答》（*The Design and Implementation of the 4.3 Bsd Unix Operating System: Answer Book* ISBN-10: 0201546299、ISBN-13: 978-0201546293）由于成本过高，未能获取有效底本，无法一同译出。如有资源，请提交 issue 反馈，以飨读者。

## 许可 {#许可}

译文以 BSD 2-Clause 许可发布，见 [LICENSE](LICENSE)。
