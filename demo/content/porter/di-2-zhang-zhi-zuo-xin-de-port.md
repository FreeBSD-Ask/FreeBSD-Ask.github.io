+++
title = "2.1.制作新的 Port"
template = "page.html"
weight = 7
date = 2026-12-11T18:15:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/porter-handbook/edit/main/di-2-zhang-zhi-zuo-xin-de-port.md"
nav_key = "porter/di-2-zhang-zhi-zuo-xin-de-port"
edit_path = "di-2-zhang-zhi-zuo-xin-de-port.md"
updated = "2026-12-11T18:15:47+08:00"
prev = { title = "1.1.简介", path = "@/porter/di-1-zhang-jian-jie.md" }
next = { title = "3.1.编写 Makefile", path = "@/porter/di-3-zhang-jian-dan-de-port/3.1.-bian-xie-makefile.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "2.1.制作新的 Port\n2.1.制作新的 Port { 2 1 制作新的 port} 有兴趣制作新的 Port，或升级现有的 Port？太好了！ 下面是创建 FreeBSD 新 Port 的一些指导原则。要升级现有的 Port，请先阅读本文，再阅读“升级 Port”一节。 当本文档不够详细时，请参阅 /usr/ports/Mk/bsd.port.mk ，所有 Port 的 Makefile 都会包含它。即使你不每天折腾 Makefile ，也能从中获益良多。此外，具体问题可以发送到 FreeBSD Ports 邮件列表。 注意 本文档只提及了一部分可以覆盖的变量（ ）。大多数（即使不是全部）变量都在 /usr/ports/Mk/bsd.port.mk 开头有说明；其余的也应该有。请注意，该文件使用了非标准的制表符设置：Emacs 和 Vim 在加载文件时会识别该设置。加载文件后，vi(1) 和 ex(1) 都可以通过输入 来使用正确的值。 想从简单的开始？看看请求的 Port 列表，看看你能否处理其中一个（或多个）。\n2.1.制作新的 Port {#_2-1-制作新的-port}\nFreeBSD Port 开发者手册\n编辑日志\n译者说明\nFreeBSD Port 开发者手册\n目录\n1.1.简介\n2.1.制作新的 Port\n3.1.编写 Makefile\n3.2.编写描述文件\n3.3.创建校验和文件\n3.4.测试 Port\n3.5.用 portlint 来检查 Port\n3.6.提交新的 Port\n4.1.Port 工作原理\n4.2.获取源代码\n4.3.修改 Port\n4.4.打补丁\n4.5.配置\n4.6.处理用户输入\n5.1.原始来源"
+++
# 2.1.制作新的 Port {#_2-1-制作新的-port}

有兴趣制作新的 Port，或升级现有的 Port？太好了！

下面是创建 FreeBSD 新 Port 的一些指导原则。要升级现有的 Port，请先阅读本文，再阅读“升级 Port”一节。

当本文档不够详细时，请参阅 **/usr/ports/Mk/bsd.port.mk**，所有 Port 的 **Makefile** 都会包含它。即使你不每天折腾 **Makefile**，也能从中获益良多。此外，具体问题可以发送到 [FreeBSD Ports 邮件列表](https://lists.freebsd.org/subscription/freebsd-ports)。

> **注意**
>
> 本文档只提及了一部分可以覆盖的变量（`_VAR_`）。大多数（即使不是全部）变量都在 **/usr/ports/Mk/bsd.port.mk** 开头有说明；其余的也应该有。请注意，该文件使用了非标准的制表符设置：Emacs 和 Vim 在加载文件时会识别该设置。加载文件后，[vi(1)](https://man.freebsd.org/cgi/man.cgi?query=vi&sektion=1&format=html) 和 [ex(1)](https://man.freebsd.org/cgi/man.cgi?query=ex&sektion=1&format=html) 都可以通过输入 `:set tabstop=4` 来使用正确的值。

想从简单的开始？看看[请求的 Port 列表](https://wiki.freebsd.org/WantedPorts)，看看你能否处理其中一个（或多个）。
