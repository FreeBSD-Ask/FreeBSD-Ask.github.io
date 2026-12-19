+++
title = "FreeBSD Port 开发者手册"
template = "page.html"
weight = 4
date = 2024-07-02T23:37:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/porter-handbook/edit/main/freebsd-kai-fa-zhe-shou-ce.md"
nav_key = "porter/freebsd-kai-fa-zhe-shou-ce"
edit_path = "freebsd-kai-fa-zhe-shou-ce.md"
updated = "2024-07-02T23:37:28+08:00"
prev = { title = "译者说明", path = "@/porter/yi-zhe-shuo-ming.md" }
next = { title = "目录", path = "@/porter/mu-lu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD Port 开发者手册\nFreeBSD Port 开发者手册 { freebsd port 开发者手册} 版权所有 © 2000 2023 FreeBSD 文档项目 商标 FreeBSD 是 FreeBSD 基金会的注册商标。 Sun、Sun 微系统、Java、Java 虚拟机、JDK、JRE、JSP、JVM、Netra、OpenJDK、Solaris、StarOffice、SunOS 和 VirtualBox 是 Sun 微系统公司在美国和其他国家的商标或注册商标。 UNIX 是 The Open Group 在美国和其他国家的注册商标。 制造商和销售商用来区分其产品的许多名称被视为商标。如果这些名称出现在本文档中，并且 FreeBSD 项目意识到了商标声明，则这些名称后面将跟随“™”或“®”符号。\nFreeBSD Port 开发者手册 {#freebsd-port-开发者手册}\nFreeBSD Port 开发者手册\n编辑日志\n译者说明\nFreeBSD Port 开发者手册\n目录\n1.1.简介\n2.1.制作新的 Port\n3.1.编写 Makefile\n3.2.编写描述文件\n3.3.创建校验和文件\n3.4.测试 Port\n3.5.用 portlint 来检查 Port\n3.6.提交新的 Port\n4.1.Port 工作原理\n4.2.获取源代码\n4.3.修改 Port\n4.4.打补丁\n4.5.配置\n4.6.处理用户输入\n5.1.原始来源"
+++
# FreeBSD Port 开发者手册 {#freebsd-port-开发者手册}

版权所有 © 2000-2023 FreeBSD 文档项目

商标

FreeBSD 是 FreeBSD 基金会的注册商标。

Sun、Sun 微系统、Java、Java 虚拟机、JDK、JRE、JSP、JVM、Netra、OpenJDK、Solaris、StarOffice、SunOS 和 VirtualBox 是 Sun 微系统公司在美国和其他国家的商标或注册商标。

UNIX 是 The Open Group 在美国和其他国家的注册商标。

制造商和销售商用来区分其产品的许多名称被视为商标。如果这些名称出现在本文档中，并且 FreeBSD 项目意识到了商标声明，则这些名称后面将跟随“™”或“®”符号。
