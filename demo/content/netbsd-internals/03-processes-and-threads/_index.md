+++
title = "第 3 章 进程与线程"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/03-processes-and-threads/README.md"
nav_key = "netbsd-internals/03-processes-and-threads/_index.md"
edit_path = "03-processes-and-threads/README.md"
updated = "2026-12-17T09:53:08+08:00"
prev = { title = "2.16 逐步编写文件系统", path = "@/netbsd-internals/02-file-system-internals/2.16-writing-a-file-system.md" }
next = { title = "3.1 进程启动", path = "@/netbsd-internals/03-processes-and-threads/3.1-process-startup.md" }
font_preload = [5, 6, 7, 8, 9, 13, 16, 27, 28, 29, 30, 257]
+++
# 第 3 章 进程与线程 {#第-3-章-进程与线程}

<a></a>

本章描述 NetBSD 中的进程与线程，包括进程启动、陷阱与系统调用、进程与线程的创建和终止、信号递送以及线程调度。

注意！本章仍在编写中：它尚未经过审阅，拼写错误与技术错误均未检查。

> **译者注**：以上“注意”为源文自带的警示，说明本章内容尚未经过作者审阅。本书如实译出，读者应以 NetBSD 源码为准。

## 本章内容 {#本章内容}

- [3.1 进程启动](@/netbsd-internals/03-processes-and-threads/3.1-process-startup.md)
- [3.2 陷阱与系统调用](@/netbsd-internals/03-processes-and-threads/3.2-traps-and-system-calls.md)
- [3.3 进程与线程的创建](@/netbsd-internals/03-processes-and-threads/3.3-process-and-thread-creation.md)
- [3.4 进程与线程的终止](@/netbsd-internals/03-processes-and-threads/3.4-process-and-thread-termination.md)
- [3.5 信号递送](@/netbsd-internals/03-processes-and-threads/3.5-signal-delivery.md)
- [3.6 线程调度](@/netbsd-internals/03-processes-and-threads/3.6-thread-scheduling.md)
