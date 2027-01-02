+++
title = "josepht"
template = "page.html"
weight = 54
date = 2026-12-16T11:01:26+08:00
updated = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/josepht.md"
nav_key = "dragonflybsd/developer/josepht.md"
edit_path = "developer/josepht.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "lentferj", path = "@/dragonflybsd/developer/lentferj.md" }
next = { title = "luxh", path = "@/dragonflybsd/developer/luxh.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# josepht {#josepht}

- 为 hammer(8) 添加 remove-history 命令，使用与 undo 命令类似的逻辑，找出文件因复制/重命名修改而可能拥有过的所有 inode 编号。
