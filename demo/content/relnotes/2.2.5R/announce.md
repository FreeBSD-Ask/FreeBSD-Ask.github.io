+++
title = "FreeBSD 2.2.5-RELEASE 发行公告"
template = "page.html"
weight = 811
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/2.2.5R/announce.md"
nav_key = "relnotes/2.2.5R/announce"
edit_path = "2.2.5R/announce.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 2.2.5-RELEASE 发行说明", path = "@/relnotes/2.2.5R/notes.md" }
next = { title = "FreeBSD 2.2.5-RELEASE 勘误", path = "@/relnotes/2.2.5R/errata.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 2.2.5-RELEASE 发行公告\nFreeBSD 2.2.5 RELEASE 发行公告 { freebsd 2 2 5 release 发行公告} 日期 ：1997 年 10 月 22 日 14:09:08 0500 发件人 ：“Jordan K. Hubbard” jkh@time.cdrom.com 主题 ：2.2.5 RELEASE 现可从 ftp.freebsd.org（以及部分镜像）获取 一如既往，我非常高兴地宣布 FreeBSD 2.2.5 发布，这是 2.2 stable 分支的下一个版本。仍在使用 2.1.x 并希望升级到 2.2 技术的用户，现在可以放心升级，因为 2.2.5 在我们的各项测试中已达到同等的稳定性。修复了 2.2.2 中若干恼人的问题（详情请参阅发行说明）。 FreeBSD 2.2.5 RELEASE 可从 ftp.freebsd.org 以及世界各地的多个 FTP 镜像站点获取。你也可以向 Walnut Creek CDROM 订购 CD 版本；该版本即将以全新的 4 张 CD 套装形式发货，其中包含大量程序员和普通用户都会感兴趣的额外内容。 FreeBSD 的官方 FTP 分发站点为： 或通过以下网页访问： 也可从 Walnut Creek CDROM 获取 CD ROM： 此外，你还可以通过匿名 FTP 从位于阿根廷、澳大利亚、巴西、加拿大、捷克共和国、丹麦、爱沙尼亚、芬兰、\nFreeBSD 2.2.5-RELEASE 发行公告 {#freebsd-2-2-5-release-发行公告}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 2.2.5-RELEASE 发行公告 {#freebsd-2-2-5-release-发行公告}

**日期**：1997 年 10 月 22 日 14:09:08 -0500

**发件人**：“Jordan K. Hubbard” [jkh@time.cdrom.com](mailto:jkh@time.cdrom.com)

**主题**：2.2.5 RELEASE 现可从 ftp.freebsd.org（以及部分镜像）获取

一如既往，我非常高兴地宣布 FreeBSD 2.2.5 发布，这是 2.2-stable 分支的下一个版本。仍在使用 2.1.x 并希望升级到 2.2 技术的用户，现在可以放心升级，因为 2.2.5 在我们的各项测试中已达到同等的稳定性。修复了 2.2.2 中若干恼人的问题（详情请参阅[发行说明](@/relnotes/2.2.5R/notes.md)）。

FreeBSD 2.2.5-RELEASE 可从 [ftp.freebsd.org](ftp://ftp.freebsd.org/pub/FreeBSD) 以及世界各地的多个 [FTP 镜像站点](https://www.FreeBSD.org/handbook/mirrors.html)获取。你也可以向 [Walnut Creek CDROM](http://www.cdrom.com/) 订购 CD 版本；该版本即将以全新的 4 张 CD 套装形式发货，其中包含大量程序员和普通用户都会感兴趣的额外内容。

FreeBSD 的官方 FTP 分发站点为：

```sh,label=sh
ftp://ftp.FreeBSD.org/pub/FreeBSD
```

或通过以下网页访问：

```sh,label=sh
http://www.cdrom.com/pub/FreeBSD/
```

也可从 Walnut Creek CDROM 获取 CD-ROM：

```sh,label=sh
Walnut Creek CDROM
4041 Pike Lane, #D
Concord CA, 94520 USA
Phone: +1 510 674-0783
Fax: +1 510 674-0821
Tech Support: +1 510 603-1234
Email: info@cdrom.com
WWW: http://www.cdrom.com/
```

此外，你还可以通过匿名 FTP 从位于阿根廷、澳大利亚、巴西、加拿大、捷克共和国、丹麦、爱沙尼亚、芬兰、法国、德国、香港、爱尔兰、以色列、日本、韩国、荷兰、波兰、葡萄牙、俄罗斯、南非、瑞典、台湾、泰国和英国（以及其他国家 :)）的[镜像站点](https://www.FreeBSD.org/handbook/mirrors.html)获取 FreeBSD。请先访问以下地址查看你所在区域的镜像：

```sh,label=sh
ftp://ftp.<yourdomain>.freebsd.org/pub/FreeBSD
```

因为 ftp.freebsd.org 目前本身已相当过载（Id software 和 Slackware Linux 恰好也选择在同一时间发布各自的最新产品 :)）。

FreeBSD 的出口受限代码（2.0C 或更高版本）（eBones 和 secure）最新版本也可从以下地点获取。如果你身处美国或加拿大之外，请从下列境外分发站点之一获取 secure（DES）和 eBones（Kerberos）：

**南非**

- [ftp://ftp.internat.FreeBSD.ORG/pub/FreeBSD](ftp://ftp.internat.FreeBSD.ORG/pub/FreeBSD)
- [ftp://ftp2.internat.FreeBSD.ORG/pub/FreeBSD](ftp://ftp2.internat.FreeBSD.ORG/pub/FreeBSD)

**巴西**

[ftp://ftp.br.FreeBSD.ORG/pub/FreeBSD](ftp://ftp.br.FreeBSD.ORG/pub/FreeBSD)

**芬兰**

[ftp://nic.funet.fi/pub/unix/FreeBSD/eurocrypt](ftp://nic.funet.fi/pub/unix/FreeBSD/eurocrypt)

[发行版主页](https://www.freebsd.org/releases/)
