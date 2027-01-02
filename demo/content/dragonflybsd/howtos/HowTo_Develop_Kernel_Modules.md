+++
title = "如何开发内核模块"
template = "page.html"
weight = 65
date = 2026-12-16T11:01:26+08:00
updated = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowTo_Develop_Kernel_Modules.md"
nav_key = "dragonflybsd/howtos/HowTo_Develop_Kernel_Modules.md"
edit_path = "howtos/HowTo_Develop_Kernel_Modules.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "如何进行压力测试", path = "@/dragonflybsd/howtos/HowToStressTest.md" }
next = { title = "DragonFly BSD 新内核开发者指南", path = "@/dragonflybsd/howtos/howtonewkerneldeveloper.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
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
