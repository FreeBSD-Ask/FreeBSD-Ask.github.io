+++
title = "检查点特性"
template = "page.html"
weight = 27
date = 2026-12-16T11:01:26+08:00
updated = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/CheckpointFeatures.md"
nav_key = "dragonflybsd/developer/CheckpointFeatures.md"
edit_path = "developer/CheckpointFeatures.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "DragonFly 虚拟内核一瞥", path = "@/dragonflybsd/developer/VirtualKernelPeek.md" }
next = { title = "NetMP", path = "@/dragonflybsd/developer/NetMP.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# 检查点特性 {#检查点特性}

关于高级检查点支持的一些随机想法：

- 把检查点抽象为 API 与一组函数。将当前检查点代码转换为 ELF 文件目标

- 利用脏位支持增量快照

- 通过使用 COW 页支持运行时快照/短快照延迟

- 考虑如何处理长时间休眠的线程
