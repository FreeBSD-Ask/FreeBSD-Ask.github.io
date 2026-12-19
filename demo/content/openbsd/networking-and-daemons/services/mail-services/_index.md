+++
title = "邮件"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/mail-services/README.md"
nav_key = "openbsd/networking-and-daemons/services/mail-services/README"
edit_path = "networking-and-daemons/services/mail-services/README.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "TFTP", path = "@/openbsd/networking-and-daemons/services/ftp-services/tftp.md" }
next = { title = "smtpd", path = "@/openbsd/networking-and-daemons/services/mail-services/smtpd.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "邮件\n邮件 { 邮件} 邮件服务器页面： Dovecot 在 OpenBSD 上的配置与使用。 Exim 在 OpenBSD 上使用 Exim 作为灵活且完全可配置的邮件传输代理。涵盖安装、TLS 设置、本地与远程投递，以及常见配置示例。 Postfix 在 OpenBSD 上使用 Postfix 作为安全、灵活且广泛支持的邮件传输代理。涵盖安装、中继、TLS 与虚拟域支持。 Rspamd 在 OpenBSD 上配置 Rspamd 进行垃圾邮件过滤与邮件分类，并提供与 smtpd 及其他 MTA 的集成示例。 smtpd 在 OpenBSD 上使用 smtpd(8) 收发邮件，默认配置安全，支持中继、本地投递与 TLS。\n邮件 {#邮件}\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# 邮件 {#邮件}

邮件服务器页面：

- [Dovecot](@/openbsd/networking-and-daemons/services/mail-services/dovecot.md)
  在 OpenBSD 上的配置与使用。
- [Exim](@/openbsd/networking-and-daemons/services/mail-services/exim.md)
  在 OpenBSD 上使用 Exim 作为灵活且完全可配置的邮件传输代理。涵盖安装、TLS 设置、本地与远程投递，以及常见配置示例。
- [Postfix](@/openbsd/networking-and-daemons/services/mail-services/postfix.md)
  在 OpenBSD 上使用 Postfix 作为安全、灵活且广泛支持的邮件传输代理。涵盖安装、中继、TLS 与虚拟域支持。
- [Rspamd](@/openbsd/networking-and-daemons/services/mail-services/rspamd.md)
  在 OpenBSD 上配置 Rspamd 进行垃圾邮件过滤与邮件分类，并提供与 smtpd 及其他 MTA 的集成示例。
- [smtpd](@/openbsd/networking-and-daemons/services/mail-services/smtpd.md)
  在 OpenBSD 上使用 smtpd(8) 收发邮件，默认配置安全，支持中继、本地投递与 TLS。
