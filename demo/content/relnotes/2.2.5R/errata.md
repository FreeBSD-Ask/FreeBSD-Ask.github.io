+++
title = "FreeBSD 2.2.5-RELEASE 勘误"
template = "page.html"
weight = 812
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/2.2.5R/errata.md"
nav_key = "relnotes/2.2.5R/errata"
edit_path = "2.2.5R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 2.2.5-RELEASE 发行公告", path = "@/relnotes/2.2.5R/announce.md" }
next = { title = "FreeBSD 2.2.2-RELEASE 发行说明", path = "@/relnotes/2.2.2R/notes.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 32, 257]
critical_text = "FreeBSD 2.2.5-RELEASE 勘误\nFreeBSD 2.2.5 RELEASE 勘误 { freebsd 2 2 5 release 勘误} 文件 ERRATA.TXT 包含 2.2.5 的发布后勘误；在报告此版本的问题之前，应始终首先查阅此文件。该文件还会随新问题的报告定期更新，因此即使你最近查阅过，在提交错误报告前也请再次检查。对此文件的任何更改也会自动通过电子邮件发送至： freebsd stable@FreeBSD.org 2.2.5 的安全公告请参见： ftp://FreeBSD.org/pub/CERT/ 有关最新信息（请仔细留意该 URL，这不是 ftp.FreeBSD.org）。 安全公告 { 安全公告} 2.2.5 当前有效的安全公告：1 条 FreeBSD SA 97:05（可从 ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT 获取）。 如果你没有运行 X 服务器或其他需要访问 I/O 指令的专用工具，也可以直接删除 /dev/io 作为快速变通方法。 系统更新信息 { 系统更新信息} 2.2.5 中的 appletalk 协议栈存在故障。 修复： 如果你计划运行 appletalk，应当应用以下补丁： ftp://ftp.FreeBSD.org/pub/FreeBSD/updates/2.2.5 RELEASE/atalk.diff.2.2.gz 行式打印机后台程序\nFreeBSD 2.2.5-RELEASE 勘误 {#freebsd-2-2-5-release-勘误}\n安全公告 {#安全公告}\n系统更新信息 {#系统更新信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 2.2.5-RELEASE 勘误 {#freebsd-2-2-5-release-勘误}

文件 **ERRATA.TXT** 包含 2.2.5 的发布后勘误；在报告此版本的问题之前，应始终首先查阅此文件。该文件还会随新问题的报告定期更新，因此即使你最近查阅过，在提交错误报告前也请再次检查。对此文件的任何更改也会自动通过电子邮件发送至：

[freebsd-stable@FreeBSD.org](mailto:freebsd-stable@FreeBSD.org)

2.2.5 的安全公告请参见：

[ftp://FreeBSD.org/pub/CERT/](ftp://FreeBSD.org/pub/CERT/)

有关最新信息（请仔细留意该 URL，这不是 ftp.FreeBSD.org）。

## 安全公告 {#安全公告}

2.2.5 当前有效的安全公告：1 条

- FreeBSD-SA-97:05（可从 [ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT](ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT) 获取）。

  如果你没有运行 X 服务器或其他需要访问 I/O 指令的专用工具，也可以直接删除 **/dev/io** 作为快速变通方法。

## 系统更新信息 {#系统更新信息}

- 2.2.5 中的 appletalk 协议栈存在故障。

  **修复：**如果你计划运行 appletalk，应当应用以下补丁：

  [ftp://ftp.FreeBSD.org/pub/FreeBSD/updates/2.2.5-RELEASE/atalk.diff.2.2.gz](ftp://ftp.FreeBSD.org/pub/FreeBSD/updates/2.2.5-RELEASE/atalk.diff.2.2.gz)

- 行式打印机后台程序 `lpd` 在向远程打印机发送任务时，会在 `ct` 功能指定的超时时间（默认为 2 分钟）之后终止负责向远程打印机发送任务的子进程。

  **修复：**请将 `lpd` 子系统升级到 2.2-stable。作为变通方法，可以把 `ct` 功能增大到大得离谱的秒数（例如 3600）。

- Intel“F00F bug”使得有权访问机器并能执行程序的用户能够挂起配备 Pentium 处理器的机器。

  **修复：**请更新到 2.2-stable 版本的内核，或应用以下补丁：

  [ftp://ftp.FreeBSD.org/pub/FreeBSD/updates/2.2.5-RELEASE/f00f.diff.2.2.gz](ftp://ftp.FreeBSD.org/pub/FreeBSD/updates/2.2.5-RELEASE/f00f.diff.2.2.gz)

- `ipfw` 代码中存在一处错误：使用“reset tcp”防火墙命令会导致内核把以太网首部写入随机的内核栈位置。

  **修复：**请更新到 2.2-stable 版本的内核，或应用以下补丁：

  [ftp://ftp.FreeBSD.org/pub/FreeBSD/updates/2.2.5-RELEASE/ipfw.diff.gz](ftp://ftp.FreeBSD.org/pub/FreeBSD/updates/2.2.5-RELEASE/ipfw.diff.gz)

- `XF86Setup` 中存在一处错误：如果链接尚不存在，它就无法创建从 **/usr/X11R6/bin/X** 指向适合你硬件的正确 X 服务器的符号链接。当你输入 `startx` 时，会显示以下错误：

```sh,label=sh
  xinit:  No such file or directory (errno 2):  no server "X" found in PATH
```

  **修复：**以 root 身份执行以下命令，然后重新运行 `XF86Setup`。

```sh,label=sh
  # cd /usr/X11R6/bin
  # ln -s XF86_VGA16 X
```

  如果 `XF86Setup` 询问你是否要使用现有的 **XF86Config** 作为默认配置，请选择否；当它询问你是否要创建指向服务器的“X”链接时，请选择是。

- 用户级 `ppp` 的状态图实现中存在一处错误，关闭链路时会给某些 ppp 实现带来问题。线路会失效，但除非使用 `pppctl`（或开关）手动操作，调制解调器不会挂断。

  **修复：**源自 -current 源码的 `ppp` 版本可从 [http://www.FreeBSD.org/~brian](http://www.FreeBSD.org/~brian) 获取。

  它应当能在 2.0.5 及之后的任何 FreeBSD 版本上构建。此代码可在 -current 树中获取，但（尚）未进入 2.2-STABLE 树。

  更多文档可在以下位置找到：

  - 文档参考
  - FAQ
  - 手册

[发行版主页](https://www.freebsd.org/releases/)
