+++
title = "FreeBSD 6.4-RELEASE 发行说明"
template = "page.html"
weight = 355
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/6.4R/relnotes.md"
nav_key = "relnotes/6.4R/relnotes"
edit_path = "6.4R/relnotes.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 7.0-RELEASE 批准清单", path = "@/relnotes/7.0R/approvals.md" }
next = { title = "FreeBSD 6.4-RELEASE amd64 发行说明", path = "@/relnotes/6.4R/relnotes-amd64.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 6.4-RELEASE 发行说明\nFreeBSD 6.4 RELEASE 发行说明 { freebsd 6 4 release 发行说明} 发行亮点 { 发行亮点} 6.4 RELEASE 的亮点如下： 全新且经过大幅改进的 NFS 锁管理器（NLM）客户端 支持 Camellia 加密算法 引导加载程序的改动带来了多项改进，其中包括可从 USB 设备启动，以及在启用 GPT 的 BIOS 上从带 GPT 标签的设备启动 为 amd64/i386 提供 DVD 安装 ISO 镜像 KDE 更新至 3.5.10，GNOME 更新至 2.22.3 BIND、sendmail、OpenPAM 等的更新 更多详情，请参阅下方的发行说明。 详细发行说明 { 详细发行说明} FreeBSD 的发行说明针对不同平台分别定制，因为对 FreeBSD 所做的某些更改只适用于特定的处理器架构。 FreeBSD 6.4 RELEASE 的发行说明适用于以下平台： alpha amd64 i386 pc98 powerpc sparc64 当前仍在开发中的全部平台列表，可在支持的平台页面找到。\nFreeBSD 6.4-RELEASE 发行说明 {#freebsd-6-4-release-发行说明}\n发行亮点 {#发行亮点}\n详细发行说明 {#详细发行说明}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 6.4-RELEASE 发行说明 {#freebsd-6-4-release-发行说明}

## 发行亮点 {#发行亮点}

6.4-RELEASE 的亮点如下：

- 全新且经过大幅改进的 NFS 锁管理器（NLM）客户端
- 支持 Camellia 加密算法
- 引导加载程序的改动带来了多项改进，其中包括可从 USB 设备启动，以及在启用 GPT 的 BIOS 上从带 GPT 标签的设备启动
- 为 amd64/i386 提供 DVD 安装 ISO 镜像
- KDE 更新至 3.5.10，GNOME 更新至 2.22.3
- BIND、sendmail、OpenPAM 等的更新

更多详情，请参阅下方的发行说明。

## 详细发行说明 {#详细发行说明}

FreeBSD 的发行说明针对不同平台分别定制，因为对 FreeBSD 所做的某些更改只适用于特定的处理器架构。

FreeBSD 6.4-RELEASE 的发行说明适用于以下平台：

- [alpha](@/relnotes/6.4R/relnotes-alpha.md)
- [amd64](@/relnotes/6.4R/relnotes-amd64.md)
- [i386](@/relnotes/6.4R/relnotes-i386.md)
- [pc98](@/relnotes/6.4R/relnotes-pc98.md)
- [powerpc](@/relnotes/6.4R/relnotes-powerpc.md)
- [sparc64](@/relnotes/6.4R/relnotes-sparc64.md)

当前仍在开发中的全部平台列表，可在[支持的平台](https://www.freebsd.org/platforms/)页面找到。
