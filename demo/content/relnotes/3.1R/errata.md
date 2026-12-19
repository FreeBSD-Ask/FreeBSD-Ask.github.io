+++
title = "FreeBSD 3.1-RELEASE 勘误"
template = "page.html"
weight = 797
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/3.1R/errata.md"
nav_key = "relnotes/3.1R/errata"
edit_path = "3.1R/errata.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 3.1-RELEASE 发行公告", path = "@/relnotes/3.1R/announce.md" }
next = { title = "FreeBSD 3.0-RELEASE 发行说明", path = "@/relnotes/3.0R/notes.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 3.1-RELEASE 勘误\nFreeBSD 3.1 RELEASE 勘误 { freebsd 3 1 release 勘误} 文件 包含 3.1 发行后的勘误，在报告本发行版的问题之前，应始终将其视为 首先 查阅的权威来源。该文件也会随新问题的报告而定期更新，因此即使你最近查看过，也请在提交错误报告之前再次查阅。对此文件的任何更改也会自动通过电子邮件发送至： 有关所有 FreeBSD 安全公告，请参见： 以获取最新信息。 安全公告 { 安全公告} 3.1 当前有效的安全公告：无 系统更新信息 { 系统更新信息} 某些软件包（如 netscape）在选择于系统初次安装时安装会失败，有时还声称需要安装“compat22”发行版，尽管它实际上已经装好。 修复：问题在于，虽然兼容的 a.out 库可能已通过 compat22 以及 XFree86 发行版的一部分装好，但 a.out 库（ldconfig）缓存尚未建立，因为这一过程要等系统至少完整启动一次之后才会进行。这使那些需要旧 a.out 库的软件包（如 netscape）若在那之前安装就会犯迷糊。要绕过此问题，只需照常完成安装并完整启动系统，然后重新运行 /stand/sysinstall （或直接使用 pkg add(1) 命令）重新安装出错的软件包。 内核改动信息不会保存到新内核中，尽管文档声称这可以工作。 修复：实际上改动信息确实被写出来了，只是写到了错\nFreeBSD 3.1-RELEASE 勘误 {#freebsd-3-1-release-勘误}\n安全公告 {#安全公告}\n系统更新信息 {#系统更新信息}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 3.1-RELEASE 勘误 {#freebsd-3-1-release-勘误}

文件 `ERRATA.TXT` 包含 3.1 发行后的勘误，在报告本发行版的问题之前，应始终将其视为*首先*查阅的权威来源。该文件也会随新问题的报告而定期更新，因此即使你最近查看过，也请在提交错误报告之前再次查阅。对此文件的任何更改也会自动通过电子邮件发送至：

`freebsd-stable@FreeBSD.org`

有关所有 FreeBSD 安全公告，请参见：

<ftp://ftp.FreeBSD.org/pub/FreeBSD/CERT/>

以获取最新信息。

## 安全公告 {#安全公告}

3.1 当前有效的安全公告：无

## 系统更新信息 {#系统更新信息}

- 某些软件包（如 netscape）在选择于系统初次安装时安装会失败，有时还声称需要安装“compat22”发行版，尽管它实际上已经装好。

修复：问题在于，虽然兼容的 a.out 库可能已通过 compat22 以及 XFree86 发行版的一部分装好，但 a.out 库（ldconfig）缓存尚未建立，因为这一过程要等系统至少完整启动一次之后才会进行。这使那些需要旧 a.out 库的软件包（如 netscape）若在那之前安装就会犯迷糊。要绕过此问题，只需照常完成安装并完整启动系统，然后重新运行 **/stand/sysinstall**（或直接使用 **pkg_add(1)** 命令）重新安装出错的软件包。

- 内核改动信息不会保存到新内核中，尽管文档声称这可以工作。

修复：实际上改动信息确实被写出来了，只是写到了错误的位置。把 **/kernel.config** 移到 **/boot/kernel.conf**（如果存在，否则说明没有改动需要保存），并把以下几行加入 **/boot/loader.rc**：

```sh,label=sh
        load /kernel
        load -t userconfig_script /boot/kernel.conf
        autoboot 5
```

这会让内核改动信息被正确读取并使用（在此过程中你还顺带了解了新的三阶段加载器，所以这番折腾也不算全无收获）。

- 当你真的按照说明把东西装到 **C:\FREEBSD\BIN\...** 之下时，DOS 安装会失败。

修复：说明是正确的，但 3.1-RELEASE 中的代码有误，sysinstall 反而直接在 `C:\` 下查找（例如 **C:\BIN\...**）或在 `C:\RELEASES\` 下查找（**C:\RELEASES\BIN\...** 等）。在 3.1-STABLE 中修复。

[发行版首页](https://www.freebsd.org/releases/)
