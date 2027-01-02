+++
title = "图片目录"
sort_by = "weight"
template = "section.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Internals/edit/main/images/README.md"
nav_key = "netbsd-internals/images/_index.md"
edit_path = "images/README.md"
updated = "2026-12-16T12:30:00+08:00"
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
+++
# 图片目录 {#图片目录}

本书源文没有插图；本目录用于存放将来可能新增的本地图片。

规则：

- 所有图片必须存放在本目录下（按章或主题分子目录），译文以相对路径引用。
- 禁止在 Markdown 中引用远程图片 URL。
- 上游新增插图时，先用工具下载到本地，在 `upstream/SOURCES.lock.json` 登记来源与 SHA-256，再在译文中引用。
- `nbup check-md` 会拒绝任何远程图片引用。
