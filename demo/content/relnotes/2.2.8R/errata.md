+++
title = "FreeBSD 2.2.8-RELEASE 勘误"
template = "page.html"
weight = 803
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/2.2.8R/errata.md"
nav_key = "relnotes/2.2.8R/errata"
edit_path = "2.2.8R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 2.2.8-RELEASE 发行公告", path = "@/relnotes/2.2.8R/announce.md" }
next = { title = "FreeBSD 2.2.7-RELEASE 发行说明", path = "@/relnotes/2.2.7R/notes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 2.2.8-RELEASE 勘误\nFreeBSD 2.2.8 RELEASE 勘误 { freebsd 2 2 8 release 勘误} 文件 包含 2.2.8 的发布后勘误，在报告此版本的问题之前，应始终 首先 查阅此文件。此文件也会随着新问题的报告而定期更新，因此即使你最近查阅过，在提交漏洞报告前请再次检查。对此文件的任何更改也会自动发送邮件至： 2.2.8 的安全公告请参见： ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/ 以获取最新信息。 安全公告 { 安全公告} 2.2.8 当前有效的安全公告：无 系统更新信息 { 系统更新信息} /usr/sbin/sysctl 是无效链接， whereis(1) 无法工作。 修复： sysctl(8) 实际上已移至 /sbin/sysctl 。只需创建符号链接以兼容： 或者将你的源码同步至 2.2 stable 并从 /usr/src/usr.bin/whereis/ 重新构建/安装，然后删除 /usr/sbin/sysctl 。 /usr/share/doc/FAQ 是西班牙语的。 修复：这是一个仅影响 FAQ 的构建失败，此后修复完成。如果你已经在通过 / 同步 标签，则可以直接从源码重新制作并安装 FAQ。否则，获取 ftp://ftp.FreeBSD.org/pub/FreeBSD/doc/FAQ.tar.gz 并按以下方式解\nFreeBSD 2.2.8-RELEASE 勘误 {#freebsd-2-2-8-release-勘误}\n安全公告 {#安全公告}\n系统更新信息 {#系统更新信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 2.2.8-RELEASE 勘误 {#freebsd-2-2-8-release-勘误}

文件 `ERRATA.TXT` 包含 2.2.8 的发布后勘误，在报告此版本的问题之前，应始终**首先**查阅此文件。此文件也会随着新问题的报告而定期更新，因此即使你最近查阅过，在提交漏洞报告前请再次检查。对此文件的任何更改也会自动发送邮件至：

<freebsd-stable@FreeBSD.org>

2.2.8 的安全公告请参见：

[ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/](ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/)

以获取最新信息。

## 安全公告 {#安全公告}

2.2.8 当前有效的安全公告：无

## 系统更新信息 {#系统更新信息}

- **/usr/sbin/sysctl** 是无效链接，**whereis(1)** 无法工作。

  修复：**sysctl(8)** 实际上已移至 **/sbin/sysctl**。只需创建符号链接以兼容：

```sh,label=sh
  ln -sf /sbin/sysctl /usr/sbin
```

  或者将你的源码同步至 2.2-stable 并从 **/usr/src/usr.bin/whereis/** 重新构建/安装，然后删除 **/usr/sbin/sysctl**。

- **/usr/share/doc/FAQ** 是西班牙语的。

  修复：这是一个仅影响 FAQ 的构建失败，此后修复完成。如果你已经在通过 `cvsup`/`CTM` 同步 `doc-all` 标签，则可以直接从源码重新制作并安装 FAQ。否则，获取 [ftp://ftp.FreeBSD.org/pub/FreeBSD/doc/FAQ.tar.gz](ftp://ftp.FreeBSD.org/pub/FreeBSD/doc/FAQ.tar.gz) 并按以下方式解压：

```sh,label=sh
  tar --unlink -xvzf FAQ.tar.gz -C /usr/share/doc
```

  以获取英文 FAQ。

- **getpwnam(3)** 语义在某些情况下不正确。

  修复：如果传入的字符串长度超过用户名允许的最大长度，`getpwnam` 会错误地返回用户条目，该用户名与字符串开头到最大允许长度之间的字符匹配。要纠正此行为，需要对 libc 打补丁并重新编译。相应的补丁可从以下地址获取：

  `http://cvsweb.FreeBSD.org/src/lib/libc/gen/getpwent.c.diff?r1="1".35.2.2&r2="1".35.2.3`

[发行版首页](https://www.freebsd.org/releases/)
