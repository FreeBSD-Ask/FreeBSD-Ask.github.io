+++
title = "josepht"
template = "page.html"
weight = 54
date = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/josepht.md"
nav_key = "dragonflybsd/developer/josepht"
edit_path = "developer/josepht.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "lentferj", path = "@/dragonflybsd/developer/lentferj.md" }
next = { title = "luxh", path = "@/dragonflybsd/developer/luxh.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "josepht\njosepht { josepht} 为 hammer(8) 添加 remove history 命令，使用与 undo 命令类似的逻辑，找出文件因复制/重命名修改而可能拥有过的所有 inode 编号。\njosepht {#josepht}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# josepht {#josepht}

- 为 hammer(8) 添加 remove-history 命令，使用与 undo 命令类似的逻辑，找出文件因复制/重命名修改而可能拥有过的所有 inode 编号。
