+++
title = "FreeBSD 4.1-RELEASE 发行公告"
template = "page.html"
weight = 778
date = 2026-12-17T11:16:43+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/4.1R/announce.md"
nav_key = "relnotes/4.1R/announce"
edit_path = "4.1R/announce.md"
updated = "2026-12-17T11:16:43+08:00"
prev = { title = "FreeBSD 4.1-RELEASE 发行说明", path = "@/relnotes/4.1R/notes.md" }
next = { title = "FreeBSD 4.1-RELEASE 勘误", path = "@/relnotes/4.1R/errata.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 4.1-RELEASE 发行公告\nFreeBSD 4.1 RELEASE 发行公告 { freebsd 4 1 release 发行公告} 日期： Thu, 27 Jul 2000 05:17:09 0700 发件人： “Jordan K. Hubbard” 收件人： 主题： 4.1 RELEASE 现已可从 ftp.freebsd.org 获取 我非常高兴地宣布 FreeBSD 4.1 RELEASE 发布，这是 4.x STABLE 分支技术的最新成果。在 2000 年 3 月 FreeBSD 4.0 发布之后，我们修复了许多错误、处理了重要的安全问题，并新增了不少功能。更多信息请参阅发行说明。 4.1 RELEASE 现已可用于 i386 和 alpha 架构，可以使用引导软盘直接通过网络安装，也可以复制到本地 NFS/FTP 服务器进行安装。ISO 镜像稍后也将提供（见下文）。 ISO（CD）镜像 { iso cd 镜像} 安装 CD 的 ISO 镜像将于 2000 年 8 月 1 日前提供，因为相关文件还需要进行一些集成测试。由于 ISO 镜像非常大（每个约 650MB），而且多数人不想反复传输，这一额外延迟是必要的。ISO 镜像就绪后将发出后续公告，因此请不要发邮件问我它们在哪里或何时就绪。一旦就绪，它们就会被上传并发出公告。 我们也无法保证所有镜像站点都会提供这些大型 ISO 镜像，但至少可从以下地址\nFreeBSD 4.1-RELEASE 发行公告 {#freebsd-4-1-release-发行公告}\nISO（CD）镜像 {#iso-cd-镜像}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 4.1-RELEASE 发行公告 {#freebsd-4-1-release-发行公告}

**日期：** Thu, 27 Jul 2000 05:17:09 -0700

**发件人：** “Jordan K. Hubbard” <jkh@zippy.osd.bsdi.com>

**收件人：** <announce@FreeBSD.org>

**主题：** 4.1-RELEASE 现已可从 ftp.freebsd.org 获取

我非常高兴地宣布 FreeBSD 4.1-RELEASE 发布，这是 4.x-STABLE 分支技术的最新成果。在 2000 年 3 月 FreeBSD 4.0 发布之后，我们修复了许多错误、处理了重要的安全问题，并新增了不少功能。更多信息请参阅发行说明。

4.1-RELEASE 现已可用于 [i386](ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/i386/4.1-RELEASE) 和 [alpha](ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/alpha/4.1-RELEASE) 架构，可以使用引导软盘直接通过网络安装，也可以复制到本地 NFS/FTP 服务器进行安装。ISO 镜像稍后也将提供（见下文）。

## ISO（CD）镜像 {#iso-cd-镜像}

安装 CD 的 ISO 镜像将于 2000 年 8 月 1 日前提供，因为相关文件还需要进行一些集成测试。由于 ISO 镜像非常大（每个约 650MB），而且多数人不想反复传输，这一额外延迟是必要的。ISO 镜像就绪后将发出后续公告，因此请不要发邮件问我它们在哪里或何时就绪。一旦就绪，它们就会被上传并发出公告。

我们也无法保证所有镜像站点都会提供这些大型 ISO 镜像，但至少可从以下地址获取：

- <ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/i386/ISO-IMAGES/4.1-install.iso>
- <ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/alpha/ISO-IMAGES/4.1-install.iso>

如果你买不起 CD、没有耐心，或者只是想用它来宣传，那么尽管下载 ISO；否则请继续通过从 BSDi 购买官方 CD 发行版来支持 FreeBSD 项目。FreeBSD 4.1-RELEASE 可以 4 CD 套装形式向 [The FreeBSD Mall](http://www.freebsdmall.com) 订购，不久后即可发货。每套 CD 包含 x86 或 alpha 架构的 FreeBSD 安装和应用程序软件包（每种架构都有自己的一套 CD）。如需用于构建 Ports 中 Port 的 distfiles 集合，请参阅 FreeBSD Toolkit，这是一套 6 CD 合集，包含所有那些我们已无法再放进 4 CD 套装的额外内容。你也可以通过电话、邮政信件、传真或电子邮件订购：

```sh,label=sh
BSDi
4041 Pike Lane, #F
Concord CA, 94520 USA
```

- 电话：+1 925 674-0783
- 传真：+1 925 674-0821
- 技术支持：+1 925 603-1234
- 电子邮件：<orders@wccdrom.com>
- 网址：<http://www.wccdrom.com/>

此外，FreeBSD 还可通过匿名 FTP 从以下国家的镜像站点获取：阿根廷、澳大利亚、奥地利、巴西、保加利亚、加拿大、捷克共和国、丹麦、爱沙尼亚、芬兰、法国、德国、中国香港、匈牙利、冰岛、爱尔兰、以色列、日本、韩国、拉脱维亚、马来西亚、荷兰、波兰、葡萄牙、罗马尼亚、俄罗斯、斯洛文尼亚、南非、西班牙、瑞典、中国台湾、泰国、埃尔博尼亚、乌克兰和英国（很可能还有我从未听说过的其他几个国家 :)）。

在尝试访问中央 FTP 站点之前，请先前往以下地址查看你所在区域的镜像站点：

**ftp://ftp.<yourdomain>.FreeBSD.org/pub/FreeBSD**

任何额外的镜像站点将依次标记为 ftp2、ftp3 等。

FreeBSD 受出口限制的代码的最新版本也可从以下位置获取。由于 FreeBSD 已获得美国政府出口加密代码的许可，你可以从以下位置或 ftp.freebsd.org 获取：

**南非**

- <ftp://ftp.internat.FreeBSD.org/pub/FreeBSD>
- <ftp://ftp2.internat.FreeBSD.org/pub/FreeBSD>

**巴西**

- <ftp://ftp.br.FreeBSD.org/pub/FreeBSD>

**芬兰**

- <ftp://nic.funet.fi/pub/unix/FreeBSD/eurocrypt>

谢谢！

- Jordan
