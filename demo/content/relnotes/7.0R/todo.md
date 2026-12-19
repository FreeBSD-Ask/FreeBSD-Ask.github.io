+++
title = "FreeBSD 7.0-RELEASE 待办事项"
template = "page.html"
weight = 353
date = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/7.0R/todo.md"
nav_key = "relnotes/7.0R/todo"
edit_path = "7.0R/todo.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 7.0-RELEASE 发布计划", path = "@/relnotes/7.0R/schedule.md" }
next = { title = "FreeBSD 7.0-RELEASE 批准清单", path = "@/relnotes/7.0R/approvals.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 7.0-RELEASE 待办事项\nFreeBSD 7.0 RELEASE 待办事项 { freebsd 7 0 release 待办事项} 这是需要为 FreeBSD 7.0 解决的未决问题列表。如果你对此列表有更新，请发送电子邮件至 re@FreeBSD.org。 主要问题 次要问题 测试重点 内核压力测试套件发现的问题 7.0 RELEASE 的主要问题 { 7 0 release 的主要问题} 问题 状态 负责人 描述 routed 无法工作 完成 Robert Watson 由于底层网络基础设施的更新，routed 本应随之更新。旧接口已被重新加入，但标记为已弃用。 TCP accept 竞态条件 完成 Gleb Smirnoff、Robert Watson TCP 中的竞态条件偶尔会导致 返回的套接字地址为 0.0.0.0:0，而非正确的 IP 地址。补丁已合并到 HEAD、RELENG 7 和 RELENG 7 0。 sleepq 竞态条件 完成 John Baldwin sleepq 实现中的竞态条件偶尔会导致带超时的睡眠无法唤醒，并出现其他症状。补丁已合并到 HEAD、RELENG 7 和 RELENG 7 0。 pty 竞态条件 完成 Konstantin Belousov tty/pty 代码中的多处竞态条件曾偶尔导致崩溃。其中一组问题已经解决，但其他问题仍在排查中。预计剩余问题将在 7.0RC\nFreeBSD 7.0-RELEASE 待办事项 {#freebsd-7-0-release-待办事项}\n7.0-RELEASE 的主要问题 {#_7-0-release-的主要问题}\n7.0-RELEASE 的次要问题 {#_7-0-release-的次要问题}\n7.0-RELEASE 的测试重点 {#_7-0-release-的测试重点}\n压力测试崩溃 {#压力测试崩溃}\nFreeBSD 发行说明\n编辑日志\n目录\nFreeBSD 15.2-RELEASE 发行说明\nFreeBSD 15.2-RELEASE 发行公告\nFreeBSD 15.2-RELEASE 升级说明\nFreeBSD 15.2-RELEASE 硬件兼容列表\nFreeBSD 15.2-RELEASE 自述文件\nFreeBSD 15.2-RELEASE 勘误\nFreeBSD 15.2-RELEASE 签名校验文件\nFreeBSD 15.2-RELEASE 发布计划\nFreeBSD 15.2-RELEASE EC2 修补版 AMI\nFreeBSD 15.2-RELEASE EC2 AMI\nFreeBSD 15.1-RELEASE 发行说明\nFreeBSD 15.1-RELEASE 发行公告\nFreeBSD 15.1-RELEASE 升级说明\nFreeBSD 15.1-RELEASE 硬件兼容列表\nFreeBSD 15.1-RELEASE 自述文件\nFreeBSD 15.1-RELEASE 勘误\nFreeBSD 15.1-RELEASE 签名校验文件"
+++
# FreeBSD 7.0-RELEASE 待办事项 {#freebsd-7-0-release-待办事项}

这是需要为 FreeBSD 7.0 解决的未决问题列表。如果你对此列表有更新，请发送电子邮件至 [re@FreeBSD.org](mailto:re@FreeBSD.org)。

- [主要问题](https://www.freebsd.org/releases/7.0R/todo.html#major)
- [次要问题](https://www.freebsd.org/releases/7.0R/todo.html#minor)
- [测试重点](https://www.freebsd.org/releases/7.0R/todo.html#testing)
- [内核压力测试套件发现的问题](https://www.freebsd.org/releases/7.0R/todo.html#stresstest)

## 7.0-RELEASE 的主要问题 {#_7-0-release-的主要问题}

| 问题 | 状态 | 负责人 | 描述 |
| :--: | :--: | :----: | :--: |
| routed 无法工作 | 完成 | Robert Watson | 由于底层网络基础设施的更新，routed 本应随之更新。旧接口已被重新加入，但标记为已弃用。 |
| TCP accept 竞态条件 | 完成 | Gleb Smirnoff、Robert Watson | TCP 中的竞态条件偶尔会导致 `accept()` 返回的套接字地址为 0.0.0.0:0，而非正确的 IP 地址。补丁已合并到 HEAD、RELENG_7 和 RELENG_7_0。 |
| sleepq 竞态条件 | 完成 | John Baldwin | sleepq 实现中的竞态条件偶尔会导致带超时的睡眠无法唤醒，并出现其他症状。补丁已合并到 HEAD、RELENG_7 和 RELENG_7_0。 |
| pty 竞态条件 | 完成 | Konstantin Belousov | tty/pty 代码中的多处竞态条件曾偶尔导致崩溃。其中一组问题已经解决，但其他问题仍在排查中。预计剩余问题将在 7.0RC2 中修复。 |
| amd64 minidump 竞态条件 | 完成 | Ruslan Ermilov | 在 SMP amd64 上生成 minidump 时的竞态条件，可能因写入交换区之外而导致文件系统损坏。补丁已合并到 HEAD、RELENG_7 和 RELENG_7_0。 |
| libkse fork 进程卡死 | 完成 | Julian Elischer、Daniel Eischen | libkse 中的一个错误可能导致进程在运行多线程时执行 fork 后挂起。一个能在 fork 后正确重新初始化线程库内部锁的补丁已提交到 HEAD，并已合并到 RELENG_7 和 RELENG_7_0。 |

## 7.0-RELEASE 的次要问题 {#_7-0-release-的次要问题}

| 问题 | 状态 | 负责人 | 描述 |
| :--: | :--: | :----: | :--: |
| sparc64 在构建 OpenSP 时存在问题，因此无法完成带文档的发行构建 | 完成 | Marius Strobl | 修复完成。 |

## 7.0-RELEASE 的测试重点 {#_7-0-release-的测试重点}

| 问题 | 状态 | 负责人 | 描述 |
| :--: | :--: | :----: | :--: |
| TCP 定时器 | 需要测试 | Mike Silbersack | |
| MAC 框架 | | Robert Watson | 已提交与 Mac OS X Leopard 的 MAC 框架代码同步。 |
| TCP 问题 | 完成 | Mike Silbersack | 最终证明并非 TCP 问题，而是 mountd 中的信号处理问题。 |

## 压力测试崩溃 {#压力测试崩溃}

系统持续接受 Peter Holm 的[内核压力测试套件](http://www.holm.cc/stress/)的测试。以下问题最近由该测试套件发现。
