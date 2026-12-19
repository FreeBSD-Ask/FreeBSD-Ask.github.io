+++
title = "如何使用 fromcvs"
template = "page.html"
weight = 77
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToFromcvs.md"
nav_key = "dragonflybsd/howtos/HowToFromcvs"
edit_path = "howtos/HowToFromcvs.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "DragonFlyBSD 上的 Firefox 与 Flashplayer", path = "@/dragonflybsd/howtos/HowToFirefoxandFlashplayer.md" }
next = { title = "如何安装 MPD", path = "@/dragonflybsd/howtos/HowToInstallingMPD.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何使用 fromcvs\n如何使用 fromcvs { 如何使用 fromcvs} fromcvs 是一个 CVS 到 hg 的转换器。本 howto 展示如何测试 Simon“corecode”Schubert 的 fromcvs 。 你需要什么 { 你需要什么} 软件包 { 软件包} 运行 fromcvs 需要以下软件包。 mercurial（devel/mercurial） git（devel/scmgit），如果要转换为 git rcsparse ruby（lang/ruby） ruby rbtree 安装 { 安装} 首先安装 ruby 与 mercurial。 cd /usr/pkgsrc/lang/ruby bmake install clean cd /usr/pkgsrc/devel/mercurial bmake install clean 或者，如果偏好使用二进制（需要正确设置 PKG PATH）： pkg add ruby pkg add mercurial 安装 ruby 模块。 hg clone cd rcsparse && ruby extconf.rb && make make site install ftp tar xzf rbtree 0.1.3.tar.gz cd rbtree 0.1.3 && ruby extconf.rb && make make site in\n如何使用 fromcvs {#如何使用-fromcvs}\n你需要什么 {#你需要什么}\n软件包 {#软件包}\n安装 {#安装}\n使用 fromcvs {#使用-fromcvs}\n基础 {#基础}\n示例 {#示例}\n问题 {#问题}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何使用 fromcvs {#如何使用-fromcvs}

**fromcvs** 是一个 CVS 到 hg 的转换器。本 howto 展示如何测试 Simon“corecode”Schubert 的 ***fromcvs***。

------------------------------------------------------------------------

## 你需要什么 {#你需要什么}

### 软件包 {#软件包}

运行 fromcvs 需要以下软件包。

- mercurial（devel/mercurial）

- git（devel/scmgit），如果要转换为 git

- rcsparse http://ww2.fs.ei.tum.de/~corecode/hg/rcsparse

- ruby（lang/ruby）

- ruby-rbtree http://www.geocities.co.jp/SiliconValley-PaloAlto/3388/rbtree/rbtree-0.1.3.tar.gz

### 安装 {#安装}

首先安装 ruby 与 mercurial。

    # cd /usr/pkgsrc/lang/ruby
    # bmake install clean
    # cd /usr/pkgsrc/devel/mercurial
    # bmake install clean

或者，如果偏好使用二进制（需要正确设置 PKG_PATH）：

    # pkg_add ruby
    # pkg_add mercurial

安装 ruby 模块。

    > hg clone http://ww2.fs.ei.tum.de/~corecode/hg/rcsparse
    > cd rcsparse && ruby extconf.rb && make
    # make site-install

    > ftp http://www.geocities.co.jp/SiliconValley-PaloAlto/3388/rbtree/rbtree-0.1.3.tar.gz
    > tar xzf rbtree-0.1.3.tar.gz
    > cd rbtree-0.1.3 && ruby extconf.rb && make
    # make site-install

## 使用 fromcvs {#使用-fromcvs}

### 基础 {#基础}

最后，获取程序并运行它！

    > hg clone http://ww2.fs.ei.tum.de/~corecode/hg/fromcvs

    > ruby tohg.rb <CVSROOT> <module> <hgdir>

或者

    > ruby togit.rb <CVSROOT> <module> <gitdir>

### 示例 {#示例}

把本地 CVS 存储库中的 DragonFly 源代码转换到你自己的 Mercurial 存储库：

    > hg init myhgrepo
    > ruby tohg.rb /home/dcvs src myhgrepo

或者对于 git：

    > mkdir mygitrepo && ( cd mygitrepo && git init --bare )
    > ruby togit.rb /home/dcvs src mygitrepo

## 问题 {#问题}

把问题（以及修复）报告给 corecode。
