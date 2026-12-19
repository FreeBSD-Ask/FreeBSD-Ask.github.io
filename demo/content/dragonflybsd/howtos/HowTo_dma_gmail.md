+++
title = "使用 dma 通过 Gmail 发送邮件"
template = "page.html"
weight = 83
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowTo_dma_gmail.md"
nav_key = "dragonflybsd/howtos/HowTo_dma_gmail"
edit_path = "howtos/HowTo_dma_gmail.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "如何使用 VMware Player", path = "@/dragonflybsd/howtos/HowToVMwarePlayer.md" }
next = { title = "如何设置 ipw2200", path = "@/dragonflybsd/howtos/HowToSetUpIpw2200.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "使用 dma 通过 Gmail 发送邮件\n使用 dma 通过 Gmail 发送邮件 { 使用 dma 通过 gmail 发送邮件} 使用 dma 通过 Gmail SMTP 发送邮件 { 使用 dma 通过 gmail smtp 发送邮件} 关于 { 关于} 本 HOWTO 帮助你设置 dma，以便通过 Gmail 账户发送邮件。如果你不想运行——尤其是配置——sendmail、postfix 或其他大型 MTA，它会对你很有用。因此它非常适合家庭使用。 通过 Gmail 发送邮件可降低邮件落入垃圾邮件箱的风险。 为什么用这些？ { 为什么用这些} DragonFly Mail Agent（dma）是一个小型邮件传输代理（MTA），为家庭与办公使用设计。在 DragonFly 系统上，你为什么还要用别的？ Mutt 是一个小巧但非常强大的、面向 Unix 的文本邮件客户端。到目前为止我还没找到更好的。 安装 { 安装} dma：属于 DragonFly 基本系统，因此你已经有它了。 Mutt：可以从 pkgsrc 树安装（mail/mutt 或 mail/mutt devel），也可以使用预编译二进制。 设置 { 设置} dma { dma} /etc/dma/auth.conf gmail user@gmail.com smtp.gmail.com:PaSsWorD /etc/dma/dma.conf SMARTHOST\n使用 dma 通过 Gmail 发送邮件 {#使用-dma-通过-gmail-发送邮件}\n使用 dma 通过 Gmail SMTP 发送邮件 {#使用-dma-通过-gmail-smtp-发送邮件}\n关于 {#关于}\n为什么用这些？ {#为什么用这些}\n安装 {#安装}\n设置 {#设置}\ndma {#dma}\nmutt {#mutt}\nGoogle 应用专用密码 {#google-应用专用密码}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 使用 dma 通过 Gmail 发送邮件 {#使用-dma-通过-gmail-发送邮件}

## 使用 dma 通过 Gmail SMTP 发送邮件 {#使用-dma-通过-gmail-smtp-发送邮件}

### 关于 {#关于}

本 HOWTO 帮助你设置 dma，以便通过 Gmail 账户发送邮件。如果你不想运行——尤其是配置——sendmail、postfix 或其他大型 MTA，它会对你很有用。因此它非常适合家庭使用。

通过 Gmail 发送邮件可降低邮件落入垃圾邮件箱的风险。

### 为什么用这些？ {#为什么用这些}

DragonFly Mail Agent（dma）是一个小型邮件传输代理（MTA），为家庭与办公使用设计。在 DragonFly 系统上，你为什么还要用别的？

[Mutt](http://www.mutt.org) 是一个小巧但非常强大的、面向 Unix 的文本邮件客户端。到目前为止我还没找到更好的。

### 安装 {#安装}

dma：属于 DragonFly 基本系统，因此你已经有它了。

[Mutt](http://www.mutt.org)：可以从 pkgsrc 树安装（mail/mutt 或 mail/mutt-devel），也可以使用预编译二进制。

### 设置 {#设置}

#### dma {#dma}

/etc/dma/auth.conf

    gmail_user@gmail.com|smtp.gmail.com:PaSsWorD

/etc/dma/dma.conf

    SMARTHOST smtp.gmail.com

    PORT 587

    AUTHPATH /etc/dma/auth.conf

    SECURETRANSFER

    STARTTLS

    INSECURE

> **注意：** 使用上面的 INSECURE 指令前，请先阅读 man dma。

#### mutt {#mutt}

~/.muttrc

    set sendmail="/usr/libexec/dma"

#### Google 应用专用密码 {#google-应用专用密码}

对于启用了双重验证的 Google 账户，使用普通密码的 SMTP 授权会失败。相反，你需要登录并创建[应用专用密码](https://myaccount.google.com/apppasswords)。
