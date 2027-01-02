+++
title = "内核模块调试"
template = "page.html"
weight = 20
date = 2026-12-16T11:01:26+08:00
updated = 2026-12-16T11:01:26+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/KmodDebugging.md"
nav_key = "dragonflybsd/developer/KmodDebugging.md"
edit_path = "developer/KmodDebugging.md"
updated = "2026-12-16T11:01:26+08:00"
prev = { title = "DragonFly 技术", path = "@/dragonflybsd/developer/DragonFly_Technologies.md" }
next = { title = "锁定与同步", path = "@/dragonflybsd/developer/Locking_and_Synchronization.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# 内核模块调试 {#内核模块调试}

- 获取你的核心转储。

- 启动 kgdb：`kgdb /var/crash/kern.X /var/crash/vmcore.X`。

- 在 kgdb 提示符下加载一些方便的辅助命令：`source /usr/src/test/debug/gdb.kernel`。

- 从内核获取 kld 统计信息：在 kgdb 提示符下执行 `kldstat`。

- 把 kgdb 放到后台（^Z）。

- 执行辅助工具以创建另一个 gdb 脚本：`asf -s /modules`。

- 粘贴上面 kgdb `kldstat` 命令的输出。

- 通知 asf 你已准备好（^D）。

- 再次把 kgdb 切回前台：`fg`。

- 在 kgdb 提示符下加载 asf 上面创建的 gdb 脚本，以加载 kmod 符号：`source .asf`。

- 尽情打印、列出与回溯！不过务必确保模块编译时带有调试符号 ;)。
