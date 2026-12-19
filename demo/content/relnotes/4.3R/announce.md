+++
title = "FreeBSD 4.3-RELEASE 发行公告"
template = "page.html"
weight = 769
date = 2026-12-17T11:16:43+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/4.3R/announce.md"
nav_key = "relnotes/4.3R/announce"
edit_path = "4.3R/announce.md"
updated = "2026-12-17T11:16:43+08:00"
prev = { title = "FreeBSD 4.3-RELEASE 发行说明", path = "@/relnotes/4.3R/notes.md" }
next = { title = "FreeBSD 4.3-RELEASE 勘误", path = "@/relnotes/4.3R/errata.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 4.3-RELEASE 发行公告\nFreeBSD 4.3 RELEASE 发行公告 { freebsd 4 3 release 发行公告} 日期： 2001 年 4 月 20 日（星期五）21:00:00 0800 发件人： “Jordan K. Hubbard” 收件人： 主题： 4.3 RELEASE 现已发布 我非常高兴地宣布 FreeBSD 4.3 RELEASE 发布，这大概是 4.x STABLE 分支迄今为止最出色的发行版本。在 2000 年 11 月 FreeBSD 4.2 发布之后，我们修复了许多错误，处理了重要的安全问题，并增加了数量可观的新特性。更多信息请参阅发行说明。 4.3 RELEASE 现已支持 i386 和 alpha 架构，可以使用启动软盘直接从网络安装，也可以复制到本地 NFS/ftp 服务器。 ISO（CD）映像 { iso cd 映像} 我们无法保证所有镜像站点都会提供较大的 ISO 镜像，但至少可以从以下地址获取： ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/i386/ISO IMAGES/4.3 install.iso 和 ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/alpha/ISO IMAGES/4.3 install.iso 如果你买不起 CD、等不及，或者只是想用它来宣传，那么尽管\nFreeBSD 4.3-RELEASE 发行公告 {#freebsd-4-3-release-发行公告}\nISO（CD）映像 {#iso-cd-映像}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 4.3-RELEASE 发行公告 {#freebsd-4-3-release-发行公告}

**日期：** 2001 年 4 月 20 日（星期五）21:00:00 -0800

**发件人：** “Jordan K. Hubbard” <jkh@freebsd.org>

**收件人：** <announce@FreeBSD.org>

**主题：** 4.3-RELEASE 现已发布

我非常高兴地宣布 FreeBSD 4.3-RELEASE 发布，这大概是 4.x-STABLE 分支迄今为止最出色的发行版本。在 2000 年 11 月 FreeBSD 4.2 发布之后，我们修复了许多错误，处理了重要的安全问题，并增加了数量可观的新特性。更多信息请参阅发行说明。

4.3-RELEASE 现已支持 [i386](ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/i386/4.3-RELEASE) 和 [alpha](ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/alpha/4.3-RELEASE) 架构，可以使用启动软盘直接从网络安装，也可以复制到本地 NFS/ftp 服务器。

## ISO（CD）映像 {#iso-cd-映像}

我们无法保证所有镜像站点都会提供较大的 ISO 镜像，但至少可以从以下地址获取：

[ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/i386/ISO-IMAGES/4.3-install.iso](ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/i386/ISO-IMAGES/4.3-install.iso) 和 [ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/alpha/ISO-IMAGES/4.3-install.iso](ftp://ftp.FreeBSD.org/pub/FreeBSD/releases/alpha/ISO-IMAGES/4.3-install.iso)

如果你买不起 CD、等不及，或者只是想用它来宣传，那么尽管下载 ISO；否则，请继续通过从 BSDi 购买官方 CD 发行版来支持 FreeBSD 项目。FreeBSD 4.3-RELEASE 可以作为 4 张 CD 的套装从 [FreeBSD Mall](http://www.freebsdmall.com) 订购，很快即可发货。每套 CD 都包含 x86 或 alpha 架构的 FreeBSD 安装程序与应用程序软件包（每种架构各有自己的 CD 套装）。若要获取用于构建 Ports 中 Port 的 distfiles 集合，另请参阅 FreeBSD Toolkit，这是一套 6 张 CD，包含再也放不进 4 张 CD 套装的额外内容。你也可以通过电话、邮政信件、传真或电子邮件下单：

```sh,label=sh
  BSDi
  4041 Pike Lane, #F
  Concord CA, 94520 USA
  Phone: +1 925 674-0783
  Fax: +1 925 674-0821
  Tech Support: +1 925 603-1234
  Email: orders@wccdrom.com
  WWW: http://www.freebsdmall.com/
```

**注意：** 尽管 BSDi 的软件资产最近被 Wind River 收购，上述信息在可预见的未来仍然有效，至少不会在 FreeBSD 4.3 产品的生命周期内改变。FreeBSD 产品销售基础设施的任何变化，若发生并得知，将公告。

FreeBSD 还可通过匿名 FTP 从下列国家的镜像站点获取：阿根廷、澳大利亚、奥地利、巴西、保加利亚、加拿大、捷克共和国、丹麦、爱沙尼亚、芬兰、法国、德国、香港、匈牙利、冰岛、爱尔兰、以色列、日本、韩国、拉脱维亚、马来西亚、荷兰、波兰、葡萄牙、罗马尼亚、俄罗斯、斯洛文尼亚、南非、西班牙、瑞典、台湾、泰国、Elbonia、乌克兰和英国等。

在尝试中央 FTP 站点之前，请先访问以下地址查看你所在地区的镜像：

`ftp://ftp.<yourdomain>.FreeBSD.org/pub/FreeBSD`

其他镜像站点将标记为 ftp2、ftp3，依此类推。

谢谢！- Jordan
