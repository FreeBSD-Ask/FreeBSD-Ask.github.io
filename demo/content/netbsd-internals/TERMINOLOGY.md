+++
title = "术语库"
template = "page.html"
weight = 0
date = 2026-12-16T12:30:00+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/TERMINOLOGY.md"
nav_key = "netbsd-internals/TERMINOLOGY"
edit_path = "TERMINOLOGY.md"
updated = "2026-12-16T12:30:00+08:00"
font_preload = [5, 6, 7, 8, 9, 12, 13, 27, 28, 29, 30, 32, 257]
critical_text = "术语库\n术语库 { 术语库} 本文件是维护与审校用的术语库， 不进入 ，不属于书中附录 。正文术语首次出现写作“中文（English）”，其后只写中文；代码标识符、函数名、结构体名、man 页名一律保留英文。 英文 中文 说明 address space 地址空间 backing object 支撑对象 UVM 术语，首次出现括注 backing store 支撑存储 buffer cache 缓冲区缓存 cloning device 克隆设备 cloning route 克隆路由 directory entry 目录项 file descriptor 文件描述符 file handle 文件句柄 file system 文件系统 不使用其他变体 hard link 硬链接 inode inode 保留原词，必要时“inode（索引节点）” kernel thread 内核线程 lock protocol 锁协议 malloc type malloc 类型 mbuf mbuf 保留原词，不译作“内存缓冲” mount point 挂载点 mutex 互斥锁 name space 名字空间 on disk file system 磁盘文件系统 ordinary file 普通文件 与“特殊文件”相对 page 页 page fault 页错误 不译作“缺页中断” page frame 页帧 \n术语库 {#术语库}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 术语库 {#术语库}

本文件是维护与审校用的术语库，**不进入 `SUMMARY.md`，不属于书中附录**。正文术语首次出现写作“中文（English）”，其后只写中文；代码标识符、函数名、结构体名、man 页名一律保留英文。

| 英文 | 中文 | 说明 |
| ---- | ---- | ---- |
| address space | 地址空间 | |
| backing object | 支撑对象 | UVM 术语，首次出现括注 |
| backing store | 支撑存储 | |
| buffer cache | 缓冲区缓存 | |
| cloning device | 克隆设备 | |
| cloning route | 克隆路由 | |
| directory entry | 目录项 | |
| file descriptor | 文件描述符 | |
| file handle | 文件句柄 | |
| file system | 文件系统 | 不使用其他变体 |
| hard link | 硬链接 | |
| inode | inode | 保留原词，必要时“inode（索引节点）” |
| kernel thread | 内核线程 | |
| lock protocol | 锁协议 | |
| malloc type | malloc 类型 | |
| mbuf | mbuf | 保留原词，不译作“内存缓冲” |
| mount point | 挂载点 | |
| mutex | 互斥锁 | |
| name space | 名字空间 | |
| on-disk file system | 磁盘文件系统 | |
| ordinary file | 普通文件 | 与“特殊文件”相对 |
| page | 页 | |
| page fault | 页错误 | 不译作“缺页中断” |
| page frame | 页帧 | |
| path name resolution | 路径名解析 | |
| pseudo-device | 伪设备 | |
| reference count | 引用计数 | |
| root vnode | 根 vnode | |
| routing table | 路由表 | |
| scheduler | 调度器 | |
| socket | 套接字 | |
| socket buffer | 套接字缓冲区 | |
| soft interrupt | 软中断 | |
| special file | 特殊文件 | |
| superblock | 超级块 | |
| symbolic link | 符号链接 | |
| system call | 系统调用 | |
| thread | 线程 | |
| time slice | 时间片 | |
| trap | 陷阱 | |
| uio | uio 对象 | |
| virtual memory | 虚拟内存 | |
| vnode | vnode | 保留原词 |
| VFS | 虚拟文件系统（VFS） | 首现括注 |
| wired memory | 固定内存 | 首次出现括注 wired memory |
| extended attributes | 扩展属性 | |
| quota | 配额 | |
| mount | 挂载 | |
| unmount | 卸载 | |
| layered file system | 分层文件系统 | |
| helper file system | 辅助文件系统 | |
| synthetic file system | 合成文件系统 | |
