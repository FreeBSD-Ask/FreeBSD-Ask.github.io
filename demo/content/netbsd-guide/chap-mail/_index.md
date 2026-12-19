+++
title = "第 27 章 邮件与新闻组"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/chap-mail/README.md"
nav_key = "netbsd-guide/chap-mail/README"
edit_path = "chap-mail/README.md"
updated = "2026-12-19T01:51:35+08:00"
prev = { title = "26.4. 设置仅缓存名称服务器", path = "@/netbsd-guide/chap-dns/26.4.-setting-up-a-caching-only-name-server.md" }
next = { title = "27.1. postfix", path = "@/netbsd-guide/chap-mail/27.1.-postfix.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 27 章 邮件与新闻组\n第 27 章 邮件与新闻组 { 第 27 章 邮件与新闻组} 本章说明如何设置 NetBSD 以使用邮件与新闻组。只描述一种简单但非常常见的设置：一台主机通过调制解调器经提供商接入 Internet。可以把本章看作第 24 章 在 NetBSD 上实践 TCP/IP 配置的延续，假定网络配置类似。这种设置虽然“简单”，但如果你不知道从哪里开始，或只读过入门或技术文档，仍会显得困难。邮件与新闻组配置的一般性描述超出本指南范围；请阅读一本好的 Unix 管理书籍（NetBSD 站点列出了几本好书）。 本章还简要描述两个流行应用程序的配置（但不描述用法）：邮件客户端 mutt 与新闻组客户端 tin。不描述用法是因为它们易于使用且文档齐全。显然，mutt 与 tin 都不是非用不可：还有许多其他类似应用，但我认为它们是很好的起点，因为使用广泛、简单、工作良好，且不占用太多磁盘空间与内存。两者都是控制台模式程序；如果你偏好图形应用，X 下也有许多选择。 简而言之，本章所述配置所需的程序有： postfix fetchmail mutt tin 只有 postfix 随基本系统安装；其他程序可以从 NetBSD 软件包集合 pkgsrc 安装。 注意 由于 sendmail 广受欢迎，且 fetchmail 等若干程序设计为与它配合使用，postfix 提供了一个命令行包装器，它接受 sen\n第 27 章 邮件与新闻组 {#第-27-章-邮件与新闻组}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 第 27 章 邮件与新闻组 {#第-27-章-邮件与新闻组}

本章说明如何设置 NetBSD 以使用邮件与新闻组。只描述一种简单但非常常见的设置：一台主机通过调制解调器经提供商接入 Internet。可以把本章看作[第 24 章 在 NetBSD 上实践 TCP/IP 配置](@/netbsd-guide/chap-net-practice/_index.md)的延续，假定网络配置类似。这种设置虽然“简单”，但如果你不知道从哪里开始，或只读过入门或技术文档，仍会显得困难。邮件与新闻组配置的一般性描述超出本指南范围；请阅读一本好的 Unix 管理书籍（NetBSD 站点列出了几本好书）。

本章还简要描述两个流行应用程序的配置（但不描述用法）：邮件客户端 mutt 与新闻组客户端 tin。不描述用法是因为它们易于使用且文档齐全。显然，mutt 与 tin 都不是非用不可：还有许多其他类似应用，但我认为它们是很好的起点，因为使用广泛、简单、工作良好，且不占用太多磁盘空间与内存。两者都是控制台模式程序；如果你偏好图形应用，X 下也有许多选择。

简而言之，本章所述配置所需的程序有：

- postfix
- fetchmail
- mutt
- tin

只有 postfix 随基本系统安装；其他程序可以从 NetBSD 软件包集合 pkgsrc 安装。

> **注意**
>
> 由于 sendmail 广受欢迎，且 fetchmail 等若干程序设计为与它配合使用，postfix 提供了一个命令行包装器，它接受 sendmail 的命令行语法，但实际使用 postfix。更多细节见 [sendmail(1)](https://man.netbsd.org/sendmail.1)。

继续之前请记住，本章介绍的程序都不是强制性的：还有其他应用执行类似任务，许多用户更喜欢它们。阅读邮件列表你会看到不同意见。你也可以采用不同策略收发邮件：这里解释的只是一个起点；一旦理解它的工作方式，你大概会想按需修改，或干脆采用其他方法。

与本例相反的极端情况，是使用 Mozilla 之类的应用程序，它包办一切，让你无需配置许多组件：用 Mozilla 可以浏览 Internet、收发邮件并阅读新闻组。此外设置非常简单。不过也有代价：Mozilla 是一个“封闭”程序，不易与其他标准 Unix 工具协作。

另一种可能是用 emacs 读写邮件与新闻组。emacs 对 Unix 用户无需介绍；但万一你不知道，它是一个可扩展编辑器（尽管把 emacs 称作编辑器有些贬低），会成为一个完整的工作环境，可用于阅读邮件、新闻组并执行许多操作。对许多人来说，emacs 是他们唯一需要的环境，所有工作都在其中完成。emacs 的邮件与新闻组配置在 emacs 手册中描述。

本章余下部分将处理一台通过串行调制解调器 PPP 连接提供商、接入 Internet 的主机。

- 本地主机名为“ape”，内部网络为“insetti.net”，因此 FQDN（完全限定域名）是“ape.insetti.net”。
- 用户在 ape 上的登录名是“carlo”。
- 提供商名为 BigNet。
- 提供商邮件服务器是“mail.bignet.it”。
- 提供商新闻服务器是“news.bignet.it”。
- 用户（“carlo”）在提供商处的账户是“alan”，密码为“pZY9o”。

先介绍一些基本术语：

**MUA（邮件用户代理）**

用于读写邮件的程序。例如：mutt、elm 与 pine，也包括基本系统附带的简单邮件应用。

**MTA（邮件传输代理）**

在两台主机之间传输邮件的程序，也负责本地（同一主机上）传输。MTA 决定邮件到达目的地经过的路径。在其他 BSD 系统（但不限于 BSD）上，标准 MTA 是 sendmail；其他例子有 qmail、exim 与 Microsoft Exchange。

**MDA（邮件投递代理）**

通常由 MTA 使用、负责投递邮件的程序；例如，它把消息真正放入收件人的邮箱。postfix 使用一个或多个 MDA 投递邮件，procmail 是另一个知名 MDA。

[图 27.1. 邮件系统的结构](@/netbsd-guide/chap-mail/_index.md)描绘了我们要设置的邮件系统。本地网络（或单台主机）与提供商之间有一条调制解调器 PPP 连接。粗边框的“气泡”（postfix、fetchmail、mutt）是用户手动启动的程序；其余气泡是自动启动的程序。圈号表示邮件周期的逻辑步骤：

1. 在步骤（1）中，fetchmail 从提供商的 POP 服务器下载邮件，再把消息交给 postfix 的 sendmail 包装器，放入用户邮箱。
2. 在步骤（2）中，用户启动 mutt（或其他 MUA）阅读邮件、回复并撰写新消息。
3. 在步骤（3）中，用户在 mutt 内“发送”邮件。消息累积在邮件暂存区。
4. 在步骤（4）中，用户调用 postfix 的 sendmail 包装器，把消息传输到提供商的 SMTP 服务器，由后者投递到最终目的地（可能经过其他邮件服务器）。提供商的 SMTP 服务器充当我们的邮件*中继*。

与提供商的连接只需在步骤（1）与（4）期间建立；其余步骤则不需要。

**图 27.1. 邮件系统的结构**

![邮件系统的结构](../images/mail1.gif)
