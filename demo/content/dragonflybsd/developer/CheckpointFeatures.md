+++
title = "检查点特性"
template = "page.html"
weight = 27
date = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/CheckpointFeatures.md"
nav_key = "dragonflybsd/developer/CheckpointFeatures"
edit_path = "developer/CheckpointFeatures.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "DragonFly 虚拟内核一瞥", path = "@/dragonflybsd/developer/VirtualKernelPeek.md" }
next = { title = "NetMP", path = "@/dragonflybsd/developer/NetMP.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "检查点特性\n检查点特性 { 检查点特性} 关于高级检查点支持的一些随机想法： 把检查点抽象为 API 与一组函数。将当前检查点代码转换为 ELF 文件目标 利用脏位支持增量快照 通过使用 COW 页支持运行时快照/短快照延迟 考虑如何处理长时间休眠的线程\n检查点特性 {#检查点特性}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 检查点特性 {#检查点特性}

关于高级检查点支持的一些随机想法：

- 把检查点抽象为 API 与一组函数。将当前检查点代码转换为 ELF 文件目标

- 利用脏位支持增量快照

- 通过使用 COW 页支持运行时快照/短快照延迟

- 考虑如何处理长时间休眠的线程
