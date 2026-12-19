+++
title = "图片目录"
sort_by = "weight"
template = "section.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/images/README.md"
nav_key = "netbsd-internals/images/README"
edit_path = "images/README.md"
updated = "2026-12-16T12:30:00+08:00"
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "图片目录\n图片目录 { 图片目录} 本书源文没有插图；本目录用于存放将来可能新增的本地图片。 规则： 所有图片必须存放在本目录下（按章或主题分子目录），译文以相对路径引用。 禁止在 Markdown 中引用远程图片 URL。 上游新增插图时，先用工具下载到本地，在 登记来源与 SHA 256，再在译文中引用。 会拒绝任何远程图片引用。\n图片目录 {#图片目录}\nNetBSD 内部机制\n前言\n第 1 章 内存管理\n1.1 UVM 虚拟内存管理器\n1.2 管理固定内存\n第 2 章 文件系统内部结构\n2.1 结构概览\n2.2 vnode 接口概述\n2.3 VFS 接口概述\n2.4 文件系统概览\n2.5 初始化与清理\n2.6 挂载与卸载\n2.7 文件系统统计\n2.8 vnode 管理\n2.9 根 vnode\n2.10 路径名解析过程\n2.11 文件管理\n2.12 符号链接管理\n2.13 目录管理\n2.14 特殊节点"
+++
# 图片目录 {#图片目录}

本书源文没有插图；本目录用于存放将来可能新增的本地图片。

规则：

- 所有图片必须存放在本目录下（按章或主题分子目录），译文以相对路径引用。
- 禁止在 Markdown 中引用远程图片 URL。
- 上游新增插图时，先用工具下载到本地，在 `upstream/SOURCES.lock.json` 登记来源与 SHA-256，再在译文中引用。
- `nbup check-md` 会拒绝任何远程图片引用。
