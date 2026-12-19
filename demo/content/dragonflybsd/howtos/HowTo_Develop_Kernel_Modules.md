+++
title = "如何开发内核模块"
template = "page.html"
weight = 65
date = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowTo_Develop_Kernel_Modules.md"
nav_key = "dragonflybsd/howtos/HowTo_Develop_Kernel_Modules"
edit_path = "howtos/HowTo_Develop_Kernel_Modules.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "如何进行压力测试", path = "@/dragonflybsd/howtos/HowToStressTest.md" }
next = { title = "DragonFly BSD 新内核开发者指南", path = "@/dragonflybsd/howtos/howtonewkerneldeveloper.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何开发内核模块\n如何开发内核模块 { 如何开发内核模块} 如何为 DragonFly 编写内核模块 { 如何为 dragonfly 编写内核模块} 主要内核目录：/usr/src/sys/kern 通用编码规范：man style 示例：加载模块 { 示例 加载模块} cd /usr/src/sys/vfs/portal 构建模块 make 加载模块 kldload portal 查看模块占用 kldstat 修改源代码 make clean make lsvfs 卸载模块 kldunload portal 查看模块占用 kldstat lsvfs 重要函数 { 重要函数} 待办 { 待办} 如何查看模块的调试输出？ 如何把调试输出重定向到 dmesg？ 应使用哪种调试输出设施（而不是 dmesg？）来查看模块消息？\n如何开发内核模块 {#如何开发内核模块}\n如何为 DragonFly 编写内核模块 {#如何为-dragonfly-编写内核模块}\n示例：加载模块 {#示例-加载模块}\n重要函数 {#重要函数}\n待办 {#待办}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何开发内核模块 {#如何开发内核模块}

## 如何为 DragonFly 编写内核模块 {#如何为-dragonfly-编写内核模块}

- 主要内核目录：/usr/src/sys/kern

- 通用编码规范：man style

### 示例：加载模块 {#示例-加载模块}

    cd /usr/src/sys/vfs/portal
    # 构建模块
    make

    # 加载模块
    kldload portal
    # 查看模块占用
    kldstat

    # 修改源代码
    make clean
    make
    lsvfs

    # 卸载模块
    kldunload portal
    # 查看模块占用
    kldstat
    lsvfs

### 重要函数 {#重要函数}

- `kprintf("Message, displayed in dmesg");`

### 待办 {#待办}

如何查看模块的调试输出？

如何把调试输出重定向到 dmesg？

应使用哪种调试输出设施（而不是 dmesg？）来查看模块消息？
