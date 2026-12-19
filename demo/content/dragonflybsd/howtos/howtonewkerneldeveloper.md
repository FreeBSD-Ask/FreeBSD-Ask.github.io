+++
title = "DragonFly BSD 新内核开发者指南"
template = "page.html"
weight = 66
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/howtonewkerneldeveloper.md"
nav_key = "dragonflybsd/howtos/howtonewkerneldeveloper"
edit_path = "howtos/howtonewkerneldeveloper.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "如何开发内核模块", path = "@/dragonflybsd/howtos/HowTo_Develop_Kernel_Modules.md" }
next = { title = "如何重装 HAMMER", path = "@/dragonflybsd/howtos/howto_reinstall_hammer.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly BSD 新内核开发者指南\nDragonFly BSD 新内核开发者指南 { dragonfly bsd 新内核开发者指南} 引言 { 引言} 虽然 DragonFly 从 FreeBSD 分叉而来，并且与其他 \\ BSD 有很多相似之处，但你绝不能指望靠理解 FreeBSD 就能理解这里发生的事情。目前，要准确了解 DragonFly 中发生的事情，唯一方法是直接深入代码。我建议你获取 cscope（如果想要图形界面，还有 kscope）来浏览代码；这会让事情容易得多。 另一个重要资源是 efnet 上的 IRC 频道 \\ dragonflybsd，不少开发者在那里出没。如果你就是搞不懂某段代码做什么，或者无法理解某个更大的图景，在那里提问可能是合适的。 最后一个资源始终是邮件列表。在那里问任何问题都没错，但如果问题非常小，专门提问可能不值得。最好自己解决，或者去 IRC 上找答案。 其他宝贵资源可在附录“宝贵资源”中找到。其中大多数是书，与 DragonFly 虽无直接关系，却勾勒出操作系统内部机制的整体图景。 如何贡献 { 如何贡献} 如果你在寻找可以直接动手的事情，一定应该看看 ProjectsPage 与 SimonsTODOs。除此之外，总有其他任务可做： 从其他 \\ BSD 移植驱动 编写手册页（我们缺少很多） 通用代码准则 { 通用代码准则} 详细风格准则见 style(9) 手册页。处理 D\nDragonFly BSD 新内核开发者指南 {#dragonfly-bsd-新内核开发者指南}\n引言 {#引言}\n如何贡献 {#如何贡献}\n通用代码准则 {#通用代码准则}\n源代码管理 {#源代码管理}\nVKERNEL {#vkernel}\n内核调试 {#内核调试}\n向内核添加文件 {#向内核添加文件}\n宝贵资源 {#宝贵资源}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly BSD 新内核开发者指南 {#dragonfly-bsd-新内核开发者指南}

## 引言 {#引言}

虽然 DragonFly 从 FreeBSD 分叉而来，并且与其他 \*BSD 有很多相似之处，但你绝不能指望靠理解 FreeBSD 就能理解这里发生的事情。目前，要准确了解 DragonFly 中发生的事情，唯一方法是直接深入代码。我建议你获取 cscope（如果想要图形界面，还有 kscope）来浏览代码；这会让事情容易得多。

另一个重要资源是 efnet 上的 IRC 频道 \#dragonflybsd，不少开发者在那里出没。如果你就是搞不懂某段代码做什么，或者无法理解某个更大的图景，在那里提问可能是合适的。

最后一个资源始终是邮件列表。在那里问任何问题都没错，但如果问题非常小，专门提问可能不值得。最好自己解决，或者去 IRC 上找答案。

其他宝贵资源可在附录“宝贵资源”中找到。其中大多数是书，与 DragonFly 虽无直接关系，却勾勒出操作系统内部机制的整体图景。

## 如何贡献 {#如何贡献}

如果你在寻找可以直接动手的事情，一定应该看看 [ProjectsPage](@/dragonflybsd/developer/ProjectsPage.md) 与 [SimonsTODOs](@/dragonflybsd/developer/SimonsTODOs.md)。除此之外，总有其他任务可做：

- 从其他 \*BSD 移植驱动
- 编写手册页（我们缺少很多）

## 通用代码准则 {#通用代码准则}

详细风格准则见 style(9) 手册页。处理 DragonFly BSD 内核代码时，还有一些总体目标和注意事项：

- 尽可能使用 sizeof()，而不是固定大小
- 尽量避免锁定，通常改用 lwkt 消息是可行的替代方案
- 尽量消除编译代码时出现的任何警告
- 不要重复造轮子，已有大量现成的东西可用（例如 sys/queue.h 中的基础数据结构）
- 提前返回并不坏
- goto 不是你的敌人
- 会频繁分配（与释放）的对象类型，应使用 objcache 而不是 kmalloc
- 让别人审查你的代码，接受修正并不丢人

## 源代码管理 {#源代码管理}

在 DragonFly BSD 中，与其他 *BSD 不同，我们用 git 管理源代码。它非常强大，又易于使用。

- git clone \<repo\> *把远程存储库初始复制到本地*
- git pull \<repo\> *从远程存储库更新本地存储库*
- git branch \<foo\> *创建名为 foo 的本地分支*
- git checkout \<foo\> *把活动的本地分支切换为 foo*
- git rebase \<bar\> *尝试把当前活动本地分支合并到 bar 上。*

## VKERNEL {#vkernel}

这里有一份[指南](@/dragonflybsd/howtos/HowToDebugVKernels.md)。

## 内核调试 {#内核调试}

如果你不想指望 VKERNEL 能正常工作，最好的选择是使用 VirtualBox。务必从存储库获取 VirtualBox OSE，因为它是唯一能正常工作的版本（撰写本文时，非 OSE 版本无法与 DragonFly 配合，预构建的 OSE 也不行）。

要启用串行端口调试，请把内核配置文件中的

     device  sio0  at  isa?  port  IO_COM1  flags  0x10  irq  4

改为

     device  sio0  at  isa?  port  IO_COM1  flags  0x90  irq  4

在 VirtualBox 中，把串行端口 1（COM1）启用为主机管道，例如 /tmp/dfly。然后用 socat 或类似工具充当代理，连接 Unix 套接字 /tmp/dfly 与 gdb 可以访问的 pty 设备或类似设备。

完成所有这些后，要在启动时立即启用调试，请跳到引导加载器命令行并输入

    boot  kernel  -d

这应带你进入内核调试器提示符。只需输入：

    gdb

    s

先启用远程 gdb 调试，然后再切换到远程调试器。

要正确调试任何东西，你肯定应先熟悉 gdb。

## 向内核添加文件 {#向内核添加文件}

当你编写需要新文件的新子系统或驱动时，必须修改一些文件。如果你打算添加的东西不是模块，也不能作为模块编译，只需编辑 /usr/src/sys/conf/files。如果打算让它能作为模块加载，还必须编辑几个 Makefile：通常是你目录中该模块的 Makefile，以及上层目录中的 Makefile。在上层 Makefile 中，只需把你的目录加入路径。你的 Makefile 应类似：

    SRCS=   est.c

    KMOD=   est

    .include <bsd.kmod.mk>

conf/files 基本格式如下：

    path/from/src/sys/to/your/code.c <optional / standard> [config_variable_which_enables_this_code]

“standard”表示它始终编译进内核，“optional”表示它是可选的，必须在配置文件中显式指定才会编译进去。两个例子：

    dev/drm/drm_irq.c                       optional drm

    libkern/strtouq.c                       standard

第一个例子会在配置文件中指定选项或驱动 `drm` 时把 drm_irq.c 编译进内核。第二个例子始终把 strtouq.c 编译进内核。

## 宝贵资源 {#宝贵资源}

- Modern Operating Systems（Andrew S. Tanenbaum）
- Operating Systems Concepts（Abraham Silberschatz）
- Design and Implementation of the 4.4BSD Operating System（John S. Quarterman）
- DragonFly 内核邮件列表存档
