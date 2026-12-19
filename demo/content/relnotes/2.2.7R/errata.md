+++
title = "FreeBSD 2.2.7-RELEASE 勘误"
template = "page.html"
weight = 806
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/2.2.7R/errata.md"
nav_key = "relnotes/2.2.7R/errata"
edit_path = "2.2.7R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 2.2.7-RELEASE 发行公告", path = "@/relnotes/2.2.7R/announce.md" }
next = { title = "FreeBSD 2.2.6-RELEASE 发行说明", path = "@/relnotes/2.2.6R/notes.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 2.2.7-RELEASE 勘误\nFreeBSD 2.2.7 RELEASE 勘误 { freebsd 2 2 7 release 勘误} 文件 包含 2.2.7 的发布后勘误，在报告此版本的问题之前，应始终 首先 查阅此文件。此文件也会随着新问题的报告而定期更新，因此即使你最近查阅过，在提交错误报告之前也请再次检查。对此文件的任何更改也会自动发送邮件至： 2.2.7 的安全公告请参见： ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/ 以获取最新信息。 安全公告 { 安全公告} 2.2.7 当前有效的安全公告：无 系统更新信息 { 系统更新信息} XFree86：如果你在系统安装期间运行 工具，它有时会以 XIO 错误（在第二个 VTY 上可见）失败，而不是正常启动。这不是新问题，以前的 FreeBSD 版本中也出现过，但在 2.2.7 中似乎更容易复现（原因尚不清楚）。 修复：如果遇到此情况，请在系统首次从硬盘启动后手动运行 /usr/X11R6/bin/XF86Setup 。不知为何，当不从引导软盘或 CD 运行时，它能完美工作（这使得该问题更难调试）。 发行说明中称 Texas Instruments ThunderLAN PCI 网卡在 2.2.7 中受支持。 修复：这是一次令人尴尬的误合并，内容来自 3.0 发行说明，实际上这些网卡仅在 3.0 current 中受支持。请\nFreeBSD 2.2.7-RELEASE 勘误 {#freebsd-2-2-7-release-勘误}\n安全公告 {#安全公告}\n系统更新信息 {#系统更新信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 2.2.7-RELEASE 勘误 {#freebsd-2-2-7-release-勘误}

文件 `ERRATA.TXT` 包含 2.2.7 的发布后勘误，在报告此版本的问题之前，应始终**首先**查阅此文件。此文件也会随着新问题的报告而定期更新，因此即使你最近查阅过，在提交错误报告之前也请再次检查。对此文件的任何更改也会自动发送邮件至：

<freebsd-stable@FreeBSD.org>

2.2.7 的安全公告请参见：

[ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/](ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/)

以获取最新信息。

## 安全公告 {#安全公告}

2.2.7 当前有效的安全公告：无

## 系统更新信息 {#系统更新信息}

- XFree86：如果你在系统安装期间运行 `XF86Setup` 工具，它有时会以 XIO 错误（在第二个 VTY 上可见）失败，而不是正常启动。这不是新问题，以前的 FreeBSD 版本中也出现过，但在 2.2.7 中似乎更容易复现（原因尚不清楚）。

  修复：如果遇到此情况，请在系统首次从硬盘启动后手动运行 **/usr/X11R6/bin/XF86Setup**。不知为何，当不从引导软盘或 CD 运行时，它能完美工作（这使得该问题更难调试）。

- 发行说明中称 Texas Instruments ThunderLAN PCI 网卡在 2.2.7 中受支持。

  修复：这是一次令人尴尬的误合并，内容来自 3.0 发行说明，实际上这些网卡仅在 3.0-current 中受支持。请忽略发行说明中的这一部分，以及任何其他声称 ThunderLAN 网卡在 2.2.7 中受支持的文档。

- `rshd` 在 `-Wall` 清理过程中被破坏，如 PR#7500 所述。

  修复：此问题在 2.2-stable 分支的 **/usr/src/libexec/rshd/rshd.c** 修订版 1.9.2.9 中修复完成（1998/07/24 04:32:21）。可通过 CVSup 获取修复版本（参见手册中的说明，或直接执行 `pkg_add ftp://ftp.FreeBSD.org/pub/FreeBSD/development/CVSup/cvsupit.tgz` 并按照提示操作），也可从 FTP 获取：

  [ftp://ftp.FreeBSD.org/pub/FreeBSD/FreeBSD-stable/src/libexec/rshd/rshd.c](ftp://ftp.FreeBSD.org/pub/FreeBSD/FreeBSD-stable/src/libexec/rshd/rshd.c)

[发行版首页](https://www.freebsd.org/releases/)
