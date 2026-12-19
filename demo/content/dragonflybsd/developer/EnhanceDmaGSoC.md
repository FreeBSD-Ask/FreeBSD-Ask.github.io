+++
title = "在 2008 年谷歌编程之夏期间增强 dma(8)"
template = "page.html"
weight = 39
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/EnhanceDmaGSoC.md"
nav_key = "dragonflybsd/developer/EnhanceDmaGSoC"
edit_path = "developer/EnhanceDmaGSoC.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "将 DragonFly 移植到 AMD64 架构", path = "@/dragonflybsd/developer/AMD64GSoC.md" }
next = { title = "Device Mapper 镜像目标", path = "@/dragonflybsd/developer/dmmirror.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "在 2008 年谷歌编程之夏期间增强 dma(8)\n在 2008 年谷歌编程之夏期间增强 dma(8) { 在 2008 年谷歌编程之夏期间增强 dma 8} 一个2008 年谷歌编程之夏项目。\\ 学生：Max Lindner\\ 导师：Matthias Schmidt 项目提案摘要 { 项目提案摘要} dma——为 DragonFlyBSD 提供的最小化非监听 MTA——应在邮件处理与投递方面获得更多功能。 项目涉及两个主要主题： 向 smarthost 智能投递 支持 .forward 本地投递 状态 { 状态} 已完成 时间表 { 时间表} 直到 5 月 25 日——阅读 dma 源代码、创建构建环境、了解 DragonFlyBSD 中的开发周期、细化时间表、在本页提供更多细节 5 月 26 日至 7 月 6 日——创建 .forward 处理并测试 7 月 7 日至 7 月 14 日——中期评估 7 月 15 日至 8 月 10 日——改进 smarthost 处理 添加 .forward 支持 以下条目的任意组合都应在 .forward 文件中有效： /pipe/to/executable mailbox@remote.host !deliverdirekttomailbox dma 以 root 运行，现在把自己分成 3 个分支： 1. 旧代码库，把权限降为 nobody 用户 / mail 组 2. 读取用户 .forw\n在 2008 年谷歌编程之夏期间增强 dma(8) {#在-2008-年谷歌编程之夏期间增强-dma-8}\n项目提案摘要 {#项目提案摘要}\n状态 {#状态}\n时间表 {#时间表}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 在 2008 年谷歌编程之夏期间增强 dma(8) {#在-2008-年谷歌编程之夏期间增强-dma-8}

一个[2008 年谷歌编程之夏](http://code.google.com/soc/2008)项目。\
学生：Max Lindner\
导师：Matthias Schmidt

## 项目提案摘要 {#项目提案摘要}

dma——为 DragonFlyBSD 提供的最小化非监听 MTA——应在邮件处理与投递方面获得更多功能。

项目涉及两个主要主题：

- 向 smarthost 智能投递

- 支持 .forward 本地投递

## 状态 {#状态}

已完成

## 时间表 {#时间表}

直到 5 月 25 日——阅读 dma 源代码、创建构建环境、了解 DragonFlyBSD 中的开发周期、细化时间表、在本页提供更多细节 ![;-)](../../assets/smileys/smile4.png)

5 月 26 日至 7 月 6 日——创建 .forward 处理并测试

7 月 7 日至 7 月 14 日——中期评估

7 月 15 日至 8 月 10 日——改进 smarthost 处理

**添加 .forward 支持**

以下条目的任意组合都应在 .forward 文件中有效：

    |/pipe/to/executable

    mailbox@remote.host

    !deliverdirekttomailbox

dma 以 root 运行，现在把自己分成 3 个分支：

1.  旧代码库，把权限降为 nobody 用户 / mail 组

2.  读取用户 .forward 的进程（dotforwardhandler 函数），它为每个要读取的文件 fork，并在读取前把权限降为该用户。

3.  写入用户邮箱/执行 pipe 以投递邮件的进程（write_to_local_user 函数），它为每封要投递的邮件 fork，并在打开文件/pipe 前把权限降为该用户。

3 个分支之间通过两对 socketpair 通信，每个新分支一对。为防止并发通信，每对用一个信号量同步。

一旦所有入队邮件都已发送或退回，新进程会自行终止。另一个信号量负责发出终止信号：投递开始前递增，邮件成功发送或写入、或退信生成并投递后递减。

**更智能的 smarthost 投递**

为实现新的 smarthost 投递，我使用了新函数 deliver_smarthost。deliver 函数一次处理一个 qitem，而 deliver_smarthost 函数接收一个队列。该队列在 go_background 期间生成，是移除了本地收件人的主队列。deliver_remote 函数接收该队列，该函数为每个 qitem 发送一个“RCPT TO: xy@foo.bar”。

根据返回状态码（接受、临时错误、永久错误），deliver_smarthost 会把 qitem 复制到另外 3 个队列之一，在完成 deliver_remote 函数后再次处理这 3 个队列。已发送的 qitem 会被删除，临时失败的项会重试，永久失败的项会退信。

对于 cram-md5 认证，我修改了 read_remote() 函数，让它能返回收到的缓冲区。该缓冲区中包含一个 challenge，必须与用户名和密码一起使用，以创建适当的响应。
