+++
title = "FreeBSD 3.0-RELEASE 勘误"
template = "page.html"
weight = 800
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/3.0R/errata.md"
nav_key = "relnotes/3.0R/errata"
edit_path = "3.0R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 3.0-RELEASE 发行公告", path = "@/relnotes/3.0R/announce.md" }
next = { title = "FreeBSD 2.2.8-RELEASE 发行说明", path = "@/relnotes/2.2.8R/notes.md" }
font_preload = [5, 6, 7, 9, 13, 16, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 3.0-RELEASE 勘误\nFreeBSD 3.0 RELEASE 勘误 { freebsd 3 0 release 勘误} 文件 包含 3.0 发行后的勘误信息，在报告本发行版的问题之前，应始终将其视为 首先 查阅的权威来源。此文件也会随着新问题的报告而定期更新，因此即使你最近查看过此文件，在提交错误报告之前也请再次查阅。对此文件的任何更改也会自动发送电子邮件至： 有关 3.0 的安全公告，请参见： ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/ 以获取最新信息。 安全公告 { 安全公告} 3.0 当前有效的安全公告：1 项 SA 98:08：IP 分片拒绝服务 修复：升级到 3.0 current，或应用公告 98:08 所附的补丁，位于： ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/advisories/FreeBSD SA 98:08.fragment.asc 系统更新信息 { 系统更新信息} 内核选项会在系统启动时导致致命陷阱。 修复：用默认的数学仿真选项 替换 选项。这只影响修改过内核配置文件的用户。该问题已在文件 /usr/src/sys/gnu/i386/fpemul/fpu entry.c 的 1.16 修订版中修正。 DOS 分区安装无法找到安装文件。 修复：把 C:\\FREEBSD 重命名为 C:\\3.0 RELEASE \nFreeBSD 3.0-RELEASE 勘误 {#freebsd-3-0-release-勘误}\n安全公告 {#安全公告}\n系统更新信息 {#系统更新信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 3.0-RELEASE 勘误 {#freebsd-3-0-release-勘误}

文件 `ERRATA.TXT` 包含 3.0 发行后的勘误信息，在报告本发行版的问题之前，应始终将其视为**首先**查阅的权威来源。此文件也会随着新问题的报告而定期更新，因此即使你最近查看过此文件，在提交错误报告之前也请再次查阅。对此文件的任何更改也会自动发送电子邮件至：

<freebsd-stable@FreeBSD.org>

有关 3.0 的安全公告，请参见：

[ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/](ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/)

以获取最新信息。

## 安全公告 {#安全公告}

3.0 当前有效的安全公告：1 项

- SA-98:08：IP 分片拒绝服务

修复：升级到 3.0-current，或应用公告 98:08 所附的补丁，位于：

[ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/advisories/FreeBSD-SA-98:08.fragment.asc](ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/advisories/FreeBSD-SA-98:08.fragment.asc)

## 系统更新信息 {#系统更新信息}

- `GPL_MATH_EMULATE` 内核选项会在系统启动时导致致命陷阱。

修复：用默认的数学仿真选项 `MATH_EMULATE` 替换 `GPL_MATH_EMULATE` 选项。这只影响修改过内核配置文件的用户。该问题已在文件 **/usr/src/sys/gnu/i386/fpemul/fpu_entry.c** 的 1.16 修订版中修正。

- DOS 分区安装无法找到安装文件。

修复：把 **C:\FREEBSD** 重命名为 **C:\3.0-RELEASE**，然后重试安装。命名语法已更改，以便 DOS 安装更像其他类型的安装介质，但有关 DOS 安装的文档没有相应妥善更新。当前的 sysinstall 现在两种位置都接受，它本来就该如此。

[发行版首页](https://www.freebsd.org/releases/)
