+++
title = "BSD 中的实用 rc.d 脚本编程"
template = "page.html"
weight = 32
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/bsd-zhong-de-shi-yong-rc.d-jiao-ben-bian-cheng.md"
nav_key = "project-articles/bsd-zhong-de-shi-yong-rc.d-jiao-ben-bian-cheng"
edit_path = "bsd-zhong-de-shi-yong-rc.d-jiao-ben-bian-cheng.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "Port 导师指南", path = "@/project-articles/port-dao-shi-zhi-nan.md" }
next = { title = "问题报告处理指南", path = "@/project-articles/wen-ti-bao-gao-chu-li-zhi-nan.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "BSD 中的实用 rc.d 脚本编程\nBSD 中的实用 rc.d 脚本编程 { bsd 中的实用 rc d 脚本编程} 原文：Practical rc.d scripting in BSD 摘要 { 摘要} 本文是一份实用指南，介绍如何编写新的 rc.d 脚本，以及如何读懂已有的 rc.d 脚本。初学者往往难以把 BSD rc.d 框架正式文档中的说法与实际的 rc.d 脚本编写工作对应起来，本文因此考察几个复杂度递增的典型案例，说明各案例该用哪些 rc.d 特性、这些特性如何工作，从而为进一步研究 rc.d 的设计与高效运用提供参照。 1. 引言 { 1 引言} 历史上的 BSD 只有一个庞大的启动脚本 /etc/rc 。它在系统启动时由 init(8) 调用，完成多用户运行所需的全部用户空间任务：检查并挂载文件系统、配置网络、启动守护进程等等。具体的任务清单并非每个系统都相同，管理员需要自行定制。除少数例外， /etc/rc 都必须改动，而真正的黑客乐在其中。 这种单一脚本做法的真正问题在于，它无法控制从 /etc/rc 启动的各个组件。例如， /etc/rc 无法重启单个守护进程。系统管理员只能手工找出那个守护进程的进程，把它杀掉，等它真正退出，再翻遍 /etc/rc 找出该用的标志，最后敲入完整命令行重新启动它。如果待重启的服务由不止一个守护进程组成，或者还需要额外操作，这件事就更难、更容易出错。一句话，这个单\nBSD 中的实用 rc.d 脚本编程 {#bsd-中的实用-rc-d-脚本编程}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 概述任务 {#_2-概述任务}\n3. 一个虚拟脚本 {#_3-一个虚拟脚本}\n/etc/rc.d/dummy start\n4. 可配置的虚拟脚本 {#_4-可配置的虚拟脚本}\n5. 简单守护进程的启动与关闭 {#_5-简单守护进程的启动与关闭}\n6. 高级守护进程的启动与关闭 {#_6-高级守护进程的启动与关闭}\n/etc/rc.d/mumbled\n7. 将脚本接入 rc.d 框架 {#_7-将脚本接入-rc-d-框架}\nPROVIDE: mumbled oldmumble\nREQUIRE: DAEMON cleanvar frotz\nBEFORE:  LOGIN\nKEYWORD: nojail shutdown\n8. 为 rc.d 脚本提供更多灵活性 {#_8-为-rc-d-脚本提供更多灵活性}\n/etc/rc.d/dummy start\n/etc/rc.d/dummy start Hello world!\n/etc/rc.d/dummy kiss\n/etc/rc.d/dummy kiss Once I was Etaoin Shrdlu...\n9. 让脚本适配服务 Jail {#_9-让脚本适配服务-jail}\n10. 高级 rc 脚本：实例化 {#_10-高级-rc-脚本-实例化}\n# PROVIDE: dummy\nREQUIRE: NETWORKING SERVERS\nKEYWORD: shutdown\n# 将下面这行加入 /etc/rc.conf.local 或 /etc/rc.conf\n以启用此服务：\n# dummy_enable (bool):\t设为 YES 以在启动时启用 dummy。\n默认值：NO\ndummy_user (string):\t运行该服务所用的用户账户。\n默认值：www\n. /etc/rc.subr\nln -s dummy /usr/local/etc/rc.d/dummy_foo\nsysrc dummy_foo_enable=YES\nservice dummy_foo start\n11. 延伸阅读 {#_11-延伸阅读}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# BSD 中的实用 rc.d 脚本编程 {#bsd-中的实用-rc-d-脚本编程}

- 原文：[Practical rc.d scripting in BSD](https://docs.freebsd.org/en/articles/rc-scripting/)

## 摘要 {#摘要}

本文是一份实用指南，介绍如何编写新的 **rc.d** 脚本，以及如何读懂已有的 **rc.d** 脚本。初学者往往难以把 BSD **rc.d** 框架正式文档中的说法与实际的 **rc.d** 脚本编写工作对应起来，本文因此考察几个复杂度递增的典型案例，说明各案例该用哪些 **rc.d** 特性、这些特性如何工作，从而为进一步研究 **rc.d** 的设计与高效运用提供参照。

## 1. 引言 {#_1-引言}

历史上的 BSD 只有一个庞大的启动脚本 **/etc/rc**。它在系统启动时由 [init(8)](https://man.freebsd.org/cgi/man.cgi?query=init&sektion=8&format=html) 调用，完成多用户运行所需的全部用户空间任务：检查并挂载文件系统、配置网络、启动守护进程等等。具体的任务清单并非每个系统都相同，管理员需要自行定制。除少数例外，**/etc/rc** 都必须改动，而真正的黑客乐在其中。

这种单一脚本做法的真正问题在于，它无法控制从 **/etc/rc** 启动的各个组件。例如，**/etc/rc** 无法重启单个守护进程。系统管理员只能手工找出那个守护进程的进程，把它杀掉，等它真正退出，再翻遍 **/etc/rc** 找出该用的标志，最后敲入完整命令行重新启动它。如果待重启的服务由不止一个守护进程组成，或者还需要额外操作，这件事就更难、更容易出错。一句话，这个单一脚本没有做到脚本本该做到的事：让系统管理员的日子好过一些。

后来有人尝试把 **/etc/rc** 的一部分拆出来，以便单独启动最重要的子系统。最著名的例子是用于启用网络的 **/etc/netstart**。它确实让单用户模式也能访问网络，但由于其中一部分代码必须与本质上与网络无关的操作交错执行，它没能很好地融入自动启动流程。正因如此，**/etc/netstart** 演变成了 **/etc/rc.network**。后者不再是一个普通脚本，而是由若干庞大而纠缠的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 函数组成，由 **/etc/rc** 在系统启动的不同阶段调用。然而，随着启动任务日益多样和复杂，这种“准模块化”的做法比单一的 **/etc/rc** 更拖沓。

没有一套干净且设计良好的框架，启动脚本只能费尽周折去满足快速发展的 BSD 操作系统的需求。最终人们清楚地认识到，要得到细粒度且可扩展的 **rc** 系统，还需要再走几步。BSD **rc.d** 就这样诞生了。公认的创始人是 Luke Mewburn 与 NetBSD 社区，后来它被引入 FreeBSD。它的名字来自各服务的系统脚本所在的位置，即 **/etc/rc.d**。稍后我们将了解 **rc.d** 系统的更多组成部分，并看看各个脚本是如何被调用的。

BSD **rc.d** 背后的基本理念是*细粒度模块化*与*代码重用*。*细粒度模块化*意味着每个基本“服务”（例如某个系统守护进程或某项原始的启动任务）都有各自的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 脚本，能够启动该服务、停止它、重新加载它、检查其状态。具体执行哪个动作由传给脚本的命令行参数决定。**/etc/rc** 脚本仍然驱动系统启动，但它现在只是用 `start` 参数逐个调用那些更小的脚本。用 `stop` 参数运行同一组脚本即可完成关机任务，这由 **/etc/rc.shutdown** 负责。请注意这种做法多么贴近 Unix 的传统：一组小巧的专用工具，每个都尽可能好地完成自己的任务。*代码重用*意味着把常见操作实现为 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 函数，集中放在 **/etc/rc.subr** 里。于是如今一个典型的脚本可能只有几行 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 代码。最后，**rc.d** 框架的一个重要组成部分是 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html)，它帮助 **/etc/rc** 依照脚本之间的依赖关系有序地运行这些小脚本。它也能帮上 **/etc/rc.shutdown** 的忙，因为关机序列的正确顺序与启动顺序正好相反。

BSD **rc.d** 的设计在 Luke Mewburn 的原始文章中有详细描述，**rc.d** 的各个组件则在相应手册页中有极为详尽的文档说明，两者都列在文末的延伸阅读中。然而，**rc.d** 新手未必看得出该怎样把这些零碎的部件拼装起来，为某项具体任务写出风格良好的脚本。因此本文换一种方式来描述 **rc.d**：通过若干典型案例说明该用哪些特性，以及为什么。请注意，本文不是操作指南，因为我们的目的不是给出拿来就用的配方，而是指出几条进入 **rc.d** 领域的便捷入口。本文也不能取代相关手册页，阅读时请随时查阅它们，以获取更正式、更完整的说明。

理解本文有一些前提。首先，要掌握 **rc.d**，你应当熟悉 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 脚本语言。此外，你应当了解系统如何执行用户空间的启动与关机任务，[rc(8)](https://man.freebsd.org/cgi/man.cgi?query=rc&sektion=8&format=html) 对此有说明。

本文着眼于 **rc.d** 的 FreeBSD 分支。不过，它对 NetBSD 开发者也可能有用，因为 BSD **rc.d** 的这两个分支不仅设计相同，在脚本作者可见的方面也保持一致。

## 2. 概述任务 {#_2-概述任务}

在启动 `$EDITOR` 之前稍作思考没有坏处。要为某个系统服务写出规矩的 **rc.d** 脚本，我们应当先能回答下面几个问题：

- 该服务是必需的还是可选的？
- 脚本是服务于单个程序（例如一个守护进程），还是要执行更复杂的操作？
- 我们的服务依赖哪些其他服务，反过来又有哪些服务依赖它？

从后面的示例中可以看到，弄清这些答案为何重要。

## 3. 一个虚拟脚本 {#_3-一个虚拟脚本}

下面的脚本只是在系统每次启动时输出一条消息：

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name="dummy"
start_cmd="${name}_start"
stop_cmd=":"

dummy_start()
{
	echo "Nothing started."
}

load_rc_config $name
run_rc_command "$1"
```

需要注意的地方如下：

- `#!/bin/sh`：解释型脚本应当以那句神奇的“shebang”行开头。该行指定脚本所用的解释程序。有了 shebang 行，只要脚本设置了可执行位，就能像二进制程序一样被调用（见 [chmod(1)](https://man.freebsd.org/cgi/man.cgi?query=chmod&sektion=1&format=html)）。例如，系统管理员可以从命令行手工运行我们的脚本：

```sh,label=sh
# /etc/rc.d/dummy start
```

> **注意**
>
>要由 **rc.d** 框架正确管理，**rc.d** 脚本必须用 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 语言编写。如果你的服务或 Port 使用二进制控制工具，或者使用用其他语言编写的启动例程，就把那个部件安装到 **/usr/sbin**（系统服务）或 **/usr/local/sbin**（Port），再由相应 **rc.d** 目录中的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 脚本调用它。

> **技巧**
>
>如果你想弄清 **rc.d** 脚本为什么必须用 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 语言编写，可以看 **/etc/rc** 是如何通过 `run_rc_script` 调用它们的，然后研究 **/etc/rc.subr** 中 `run_rc_script` 的实现。

- `. /etc/rc.subr`：**/etc/rc.subr** 中定义了许多供 **rc.d** 脚本使用的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 函数。这些函数在 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 中有文档说明。理论上可以完全不使用 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 来编写 **rc.d** 脚本，但它的函数非常顺手，能让工作轻松一个数量级。因此所有 **rc.d** 脚本都求助于 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 也就不足为奇了，我们也不例外。

**rc.d** 脚本必须在调用 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 函数*之前*“source”**/etc/rc.subr**（即用 `.` 把它包含进来），这样 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 才有机会认识这些函数。推荐的写法是把 **/etc/rc.subr** 放在最前面 source。

> **注意**
>
>与网络有关的一些有用的函数由另一个包含文件 **/etc/network.subr** 提供。

- `name="dummy"`：必须设置的变量 `name` 指定脚本的名称。[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 要求这样做。也就是说，每个 **rc.d** 脚本*必须*在调用 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 函数之前设置 `name`。

现在是时候为脚本一劳永逸地选定一个唯一的名称了，开发脚本的过程中我们会多处用到它。`name` 变量的内容需要与脚本文件名一致，FreeBSD 的某些部分依赖于此，例如服务 Jail 以及 rc 框架的 cpuset 功能。正因如此，文件名也不应包含在脚本中会带来麻烦的字符，例如不要使用连字符“-”等。

> **注意**
>
>当前的 **rc.d** 脚本风格是把赋给变量的值用双引号括起来。请记住，这只是风格问题，未必总是适用。对于不含 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 元字符的简单词，完全可以省掉引号；而在某些情况下，你需要用单引号来阻止 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 对该值作任何解释。程序员应当能区分语言语法与风格约定，并明智地运用两者。

- `start_cmd="${name}_start"`：[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 的核心思想是：**rc.d** 脚本提供处理程序（也就是方法）供 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 调用。`start`、`stop` 以及传给 **rc.d** 脚本的其他参数都是用这种方式处理的。所谓方法，就是存放在名为 `argument_cmd` 的变量中的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 表达式，其中 *argument* 对应脚本命令行上可以指定的那个参数。稍后我们会看到 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 如何为标准参数提供默认方法。

> **注意**
>
>为了让 **rc.d** 中的代码更统一，通常在合适的地方使用 `${name}`。这样一来，许多行可以直接从一个脚本复制到另一个脚本。

- `stop_cmd=":"`：应当记住，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 为标准参数提供了默认方法。因此，若希望某个标准方法什么都不做，就必须用一个空操作的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 表达式覆盖它。
- `dummy_start()`：复杂方法的主体可以实现为一个函数。函数名取得有意义是个好主意。

> **重要**
>
>强烈建议给脚本中定义的所有函数名加上 `${name}` 前缀，这样它们就不会与 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 或其他公共包含文件中的函数重名。

- `load_rc_config $name`：这次对 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 的调用会加载 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量。我们的脚本尚未用到它们，但仍然建议加载 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html)，因为可能存在控制 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 本身的 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量。
- `run_rc_command "$1"`：通常这是 **rc.d** 脚本的最后一条命令。它调用 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 的机制，用脚本提供的变量和方法执行所请求的动作。

## 4. 可配置的虚拟脚本 {#_4-可配置的虚拟脚本}

现在给这个虚拟脚本加上一些控制项。如你所知，**rc.d** 脚本由 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 控制。幸运的是，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 替我们掩盖了所有复杂之处。下面的脚本通过 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 使用 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html)，先判断服务是否已启用，再取一条在启动时显示的消息。这两件事其实是独立的：一方面，**rc.d** 脚本可以只支持启用与禁用其服务；另一方面，必需的 **rc.d** 脚本也可以带配置变量。不过我们将在同一个脚本里把两件事都做：

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name=dummy
rcvar=dummy_enable

start_cmd="${name}_start"
stop_cmd=":"

load_rc_config $name
: ${dummy_enable:=no}
: ${dummy_msg="Nothing started."}

dummy_start()
{
	echo "$dummy_msg"
}

run_rc_command "$1"
```

这个例子有哪些变化？

- `rcvar=dummy_enable`：变量 `rcvar` 指定 ON/OFF 开关变量的名称。
- `load_rc_config $name`：现在 `load_rc_config` 在脚本中调用得更早，位于访问任何 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量之前。

> **注意**
>
>在查看 **rc.d** 脚本时，请记住 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 会推迟求值函数中的表达式，直到该函数被调用。因此，即使把 `load_rc_config` 调用得很晚，比如紧挨着 `run_rc_command` 之前，并且仍然从交给 `run_rc_command` 的方法函数中访问 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量，这也不算错误。因为这些方法函数最终是由 `run_rc_command` 调用的，而 `run_rc_command` 是在 `load_rc_config`*之后*才被调用的。

- `: ${dummy_enable:=no}`：如果 `rcvar` 本身已设置，而所指的开关变量未设置，`run_rc_command` 会发出警告。如果你的 **rc.d** 脚本属于基本系统，就应当把开关的默认设置加到 **/etc/defaults/rc.conf** 中，并在 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中加以说明。否则，就应由你的脚本提供该开关的默认设置。后一种情形的标准做法如本例所示。

> **注意**
>
>你可以给脚本的参数加上 `one` 或 `force` 前缀，比如 `onestart` 或 `forcestop`，让 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 无视开关的当前设置，当作它已设为 `ON`。不过请记住，`force` 还有其他危险效果，稍后会谈到；而 `one` 只是覆盖 ON/OFF 开关。例如假设 `dummy_enable` 为 `OFF`，下面的命令仍会执行 `start` 方法：
>
>```sh
># /etc/rc.d/dummy onestart
>```

- `: ${dummy_msg="Nothing started."}`：现在启动时显示的消息不再硬编码在脚本里，而由一个名为 `dummy_msg` 的 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量指定。这是 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量控制 **rc.d** 脚本的一个简单的例子。

> **重要**
>
>仅由我们脚本使用的所有 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量名*必须*带同样的前缀：`${name}_`。例如 `dummy_mode`、`dummy_state_file` 等等。

> **注意**
>
>虽然在脚本内部使用更短的名字（例如只用 `msg`）是可行的，但给脚本引入的所有全局名称都加上唯一前缀 `${name}_`，能避免与 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 的命名空间撞车。
>
>按惯例，基本系统的 **rc.d** 脚本无需为自己的 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量提供默认值，因为默认值应设在 **/etc/defaults/rc.conf** 里。反过来，Port 的 **rc.d** 脚本则应像示例那样提供默认值。

- `echo "$dummy_msg"`：这里我们用 `dummy_msg` 真正控制脚本，也就是输出一条可变的消息。此处用 shell 函数有点大材小用，因为它只运行一条命令；同样可行的写法是：

```sh,label=sh
start_cmd="echo \"$dummy_msg\""
```

## 5. 简单守护进程的启动与关闭 {#_5-简单守护进程的启动与关闭}

前面说过，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 可以提供默认方法。显然，这些默认方法不能过于笼统，它们适用于启动和关闭一个简单守护进程程序的常见情形。现在假设我们要为一个名为 `mumbled` 的守护进程编写 **rc.d** 脚本，如下：

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name=mumbled
rcvar=mumbled_enable

command="/usr/sbin/${name}"

load_rc_config $name
run_rc_command "$1"
```

简单得令人愉快，不是吗？来看看这个小脚本。唯一值得注意的新内容是：

- `command="/usr/sbin/${name}"`：`command` 变量对 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 是有意义的。如果设置了它，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 就会按管理常规守护进程的那套逻辑行事。特别地，它会为 `start`、`stop`、`restart`、`poll` 和 `status` 这些参数提供默认方法。

守护进程的启动方式是运行 `$command`，并加上 `$mumbled_flags` 指定的命令行标志。因此，默认 `start` 方法所需的全部输入数据都取自我们脚本设置的变量。与 `start` 不同，其他方法可能需要关于所启动进程的额外信息。例如 `stop` 必须知道进程的 PID 才能终止它。在本例中，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 会扫描所有进程的列表，寻找名字等于 `procname` 的进程。后者也是对 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 有意义的另一个变量，其值默认取 `command` 的值。换句话说，当我们设置 `command` 时，`procname` 事实上也被设成了同一个值。这使我们的脚本能够杀掉守护进程，也能先检查它是否在运行。

> **注意**
>
>有些程序事实上是可执行脚本。系统运行这类脚本时，会启动它的解释器，并把脚本名作为命令行参数传给解释器。这会反映在进程列表里，可能让 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 困惑。如果 `$command` 是个脚本，你应当另外设置 `command_interpreter`，让 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 知道真正的进程名。
>
>每个 **rc.d** 脚本都有一个可选的 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量，其优先级高于 `command`。它的名字按如下方式构造：`${name}_program`，其中 `name` 就是我们前文讨论过的那个必须设置的变量。例如在本例中，它就是 `mumbled_program`。正是 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 让 `${name}_program` 覆盖 `command`。
>
>当然，即使没有设置 `command`，[sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 也允许你从 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 或脚本本身设置 `${name}_program`。在这种情况下，`${name}_program` 的特殊性质就丧失了，它变成脚本可以自用的普通变量。不过不建议单独使用 `${name}_program`，因为把它与 `command` 一起使用已经成为 **rc.d** 脚本的惯用法。

关于默认方法的更多细节，请参阅 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html)。

## 6. 高级守护进程的启动与关闭 {#_6-高级守护进程的启动与关闭}

让我们给上一个脚本添些血肉，使它更复杂、功能更多。默认方法能为我们做得很好，但其中某些方面也许需要调整。接下来我们就来学习如何按需调校默认方法。

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name=mumbled
rcvar=mumbled_enable

command="/usr/sbin/${name}"
command_args="mock arguments > /dev/null 2>&1"

pidfile="/var/run/${name}.pid"

required_files="/etc/${name}.conf /usr/share/misc/${name}.rules"

sig_reload="USR1"

start_precmd="${name}_prestart"
stop_postcmd="echo Bye-bye"

extra_commands="reload plugh xyzzy"

plugh_cmd="mumbled_plugh"
xyzzy_cmd="echo 'Nothing happens.'"

mumbled_prestart()
{
	if checkyesno mumbled_smart; then
		rc_flags="-o smart ${rc_flags}"
	fi
	case "$mumbled_mode" in
	foo)
		rc_flags="-frotz ${rc_flags}"
		;;
	bar)
		rc_flags="-baz ${rc_flags}"
		;;
	*)
		warn "Invalid value for mumbled_mode"
		return 1
		;;
	esac
	run_rc_command xyzzy
	return 0
}

mumbled_plugh()
{
	echo 'A hollow voice says "plugh".'
}

load_rc_config $name
run_rc_command "$1"
```

和前面一样，下面逐一细说：

- `command_args`：传给 `$command` 的附加参数可以放在 `command_args` 中。它们会被追加到 `$mumbled_flags` 之后的命令行上。由于最终的命令行交由 `eval` 实际执行，因此可以在 `command_args` 中指定输入输出重定向。

> **注意**
>
>*绝不要*在 `command_args` 中放入 `-X`、`--foo` 这类带短横线的选项。`command_args` 的内容会出现在最终命令行的末尾，因此很可能排在 `${name}_flags` 中的参数之后；而大多数命令不认普通参数后面的带短横线选项。把额外选项传给 `$command` 的更好办法是加到 `${name}_flags` 的开头，另一种办法是修改 `rc_flags`，后文会讲到。

- `pidfile`：守规矩的守护进程应当创建 *pidfile*，这样它的进程能更容易、更可靠地被找到。若设置了 `pidfile` 变量，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 就知道从哪里找到 pidfile，供其默认方法使用。

> **注意**
>
>实际上，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 在启动守护进程之前，还会用 pidfile 判断它是否已在运行。使用 `faststart` 参数可以跳过这项检查。

- `required_files`：如果守护进程缺少某些文件就无法运行，只需把它们列在 `required_files` 中，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 会在启动守护进程之前检查这些文件确实存在。另外还有 `required_dirs` 与 `required_vars`，分别用于目录与环境变量。它们都在 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 中有详细说明。

> **注意**
>
>用 `forcestart` 作为脚本参数，可以强制 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 的默认方法跳过这些前置条件检查。

- `sig_reload`：当要发给守护进程的信号与常见信号不同时，我们可以自定义它们。具体而言，`sig_reload` 指定让守护进程重新加载配置的信号，默认为 SIGHUP。停止守护进程用的则是另一个信号，默认是 SIGTERM，可通过适当设置 `sig_stop` 改变。

> **注意**
>
>向 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 指定信号名时不要带 `SIG` 前缀，如示例所示。FreeBSD 版的 [kill(1)](https://man.freebsd.org/cgi/man.cgi?query=kill&sektion=1&format=html) 能识别 `SIG` 前缀，但其他操作系统的版本未必能。

- `start_precmd` 与 `stop_postcmd`：在默认方法之前或之后执行额外任务很容易。对脚本支持的每个命令参数，我们都可以定义 `argument_precmd` 与 `argument_postcmd`。顾名思义，这些 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 命令会在相应方法之前和之后被调用。

> **注意**
>
>即使用自定义的 `argument_cmd` 覆盖了默认方法，需要时我们仍然可以使用 `argument_precmd` 或 `argument_postcmd`。其中前者尤其适合检查自定义的复杂条件，只有这些条件满足后才执行命令本身。把 `argument_precmd` 与 `argument_cmd` 一起使用，可以把检查与动作在逻辑上分开。
>
>别忘了，你可以在自己定义的方法、前置命令和后置命令里放入任何有效的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 表达式。调用一个真正干活的函数在多数情况下是好风格，但绝不要让风格限制你对幕后机制的理解。

- `extra_commands`：如果想实现自定义参数（也可以看作脚本的*命令*），就需要把它们列在 `extra_commands` 中，并提供相应的方法来处理。

> **注意**
>
>`reload` 命令是特殊的。一方面，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 中为它预置了方法；另一方面，`reload` 默认并不提供。原因在于并非所有守护进程都用同一种重载机制，有些根本没有什么可重载的。因此我们需要显式要求提供这项内建功能，可以通过 `extra_commands` 做到。
>
>`reload` 的默认方法给了我们什么？守护进程收到某个信号后重新加载配置，这种情况相当常见，那个信号通常就是 SIGHUP。因此 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 会尝试向守护进程发送信号来完成重载。信号预设为 SIGHUP，必要时可通过 `sig_reload` 定制。

- `plugh_cmd` 与 `mumbled_plugh`：我们的脚本支持两个非标准命令 `plugh` 与 `xyzzy`。它们已列在 `extra_commands` 中，现在该为它们提供方法了。`xyzzy` 的方法直接内联，而 `plugh` 的方法由 `mumbled_plugh` 函数实现。

非标准命令不会在启动或关机过程中被调用，通常是为系统管理员的方便而设。它们也可以被其他子系统使用，例如 [devd(8)](https://man.freebsd.org/cgi/man.cgi?query=devd&sektion=8&format=html)，只要在 [devd.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=devd.conf&sektion=5&format=html) 中指定即可。

可用命令的完整列表，见脚本不带参数被调用时 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 打印的用法行。例如，正在讨论的这个脚本的用法行如下：

```sh,label=sh
# /etc/rc.d/mumbled
Usage: /etc/rc.d/mumbled [fast|force|one](start|stop|restart|rcvar|reload|plugh|xyzzy|status|poll)
```

- `run_rc_command xyzzy`：脚本在需要时可以调用自己的标准或非标准命令。这看起来像调用函数，但我们知道命令与 shell 函数并不总是同一回事。例如本例中的 `xyzzy` 就并未实现为函数。此外还可能有前置命令与后置命令，它们应当按顺序被调用。因此，脚本运行自己命令的正确方式是通过 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html)，如示例所示。
- `checkyesno mumbled_smart`：`checkyesno` 是一个很方便的函数，由 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 提供。它以变量名作为参数，当且仅当该变量被设为 `YES`、`TRUE`、`ON` 或 `1`（不区分大小写）时返回零退出码，否则返回非零退出码。在后一种情况下，函数还会检查变量是否被设为 `NO`、`FALSE`、`OFF` 或 `0`（不区分大小写）；若变量含有别的什么内容，也就是垃圾值，它就打印一条警告消息。

请记住，对 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 来说，零退出码表示真，非零退出码表示假。

> **重要**
>
>`checkyesno` 函数接受的是*变量名*。不要传给它变量展开后的*值*，那样不会按预期工作。
>
>下面是 `checkyesno` 的正确用法：
>
>```sh
>if checkyesno mumbled_enable; then
>         foo
>fi
>```
>
>相反，像下面这样调用 `checkyesno` 则行不通，至少不会按预期工作：
>
>```sh
>if checkyesno "${mumbled_enable}"; then
>         foo
>fi
>```

- `rc_flags`：在 `$start_precmd` 中修改 `rc_flags`，就可以影响传给 `$command` 的标志。
- `warn`：某些情况下我们需要发出重要消息，而这条消息也应写入 `syslog`。用下面几个 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 函数即可轻松完成：`debug`、`info`、`warn` 与 `err`。其中 `err` 还会以指定的退出码结束脚本。
- `return 1`：方法与前置命令的退出码默认并非一概被忽略。如果 `argument_precmd` 返回非零退出码，主方法就不会执行。反过来，除非主方法返回零退出码，`argument_postcmd` 也不会被调用。

> **注意**
>
>不过，可以用 `force` 前缀（如 `forcestart`）从命令行指示 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 忽略这些退出码，无论如何都调用所有命令。

## 7. 将脚本接入 rc.d 框架 {#_7-将脚本接入-rc-d-框架}

脚本写好后，还需要把它接入 **rc.d**。关键的一步是把脚本安装到 **/etc/rc.d**（用于基本系统）或 **/usr/local/etc/rc.d**（用于 Port）。**bsd.prog.mk** 与 **bsd.port.mk** 都为此提供了方便的钩子，通常你不必操心正确的属主与模式。系统脚本应通过 **src/libexec/rc/rc.d** 中那份 **Makefile** 安装；Port 的脚本可以用 `USE_RC_SUBR` 安装，具体见 [Porter's Handbook 中关于 rc 脚本的说明](https://docs.freebsd.org/en/books/porters-handbook/special/#rc-scripts)。

不过，我们应事先考虑脚本在系统启动序列中的位置。脚本所管理的服务很可能依赖其他服务。例如，网络守护进程在网络接口与路由就绪之前无法工作。即便某项服务看起来不依赖什么，它也几乎不可能在基本文件系统经过检查并挂载之前启动。

前面提到过 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html)，现在该仔细看看它了。简而言之，[rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 接收一组文件，检查其内容，然后把这一组文件按依赖顺序打印到 `stdout`。其要点在于把依赖信息放在文件*内部*，让每个文件只描述自己。文件可以指定以下信息：

- 它*提供*的“条件”（对我们来说就是服务）的名称；
- 它*需要*的“条件”的名称；
- 本文件应在其*之前*运行的“条件”的名称；
- 附加的*关键字*，可用于从整个文件集合中挑选子集（可以通过选项指示 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 包含或排除列有特定关键字的文件）。

[rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 只能处理语法接近 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 的文本文件，这并不奇怪。也就是说，[rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 能识别的特殊行看起来就像 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 的注释。这类特殊行的语法相当刻板，以简化处理过程。细节见 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html)。

除了使用 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 的特殊行，脚本还可以直接强制启动另一个服务，以此强调自己对它的依赖。当另一个服务是可选的，并且因为系统管理员在 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中误将其禁用而不会自行启动时，就需要这样做。

带着这些一般性知识，来看看那个加入了依赖信息的简单守护进程脚本：

```sh,label=sh
#!/bin/sh

# PROVIDE: mumbled oldmumble
# REQUIRE: DAEMON cleanvar frotz
# BEFORE:  LOGIN
# KEYWORD: nojail shutdown

. /etc/rc.subr

name=mumbled
rcvar=mumbled_enable

command="/usr/sbin/${name}"
start_precmd="${name}_prestart"

mumbled_prestart()
{
	if ! checkyesno frotz_enable && \
	    ! /etc/rc.d/frotz forcestatus 1>/dev/null 2>&1; then
		force_depend frotz || return 1
	fi
	return 0
}

load_rc_config $name
run_rc_command "$1"
```

和前面一样，下面逐一细说：

- `# PROVIDE: mumbled oldmumble`：这一行声明我们的脚本所提供的“条件”名称。现在其他脚本可以通过这些名称记录对我们脚本的依赖。

> **注意**
>
>通常一个脚本只声明一个所提供的条件。不过，没有什么理由阻止我们在这里列出多个条件，例如出于兼容性考虑。
>
>无论如何，主要（或唯一）的 `PROVIDE:` 条件名应当与 `${name}` 相同。

- `# REQUIRE: DAEMON cleanvar frotz` 与 `# BEFORE:  LOGIN`：我们的脚本用这两行表明了它依赖其他脚本所提供的哪些“条件”。按照这两行，我们的脚本要求 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 把它排在提供 **DAEMON** 与 **cleanvar** 的脚本之后，排在提供 **LOGIN** 的脚本之前。

> **注意**
>
>`BEFORE:` 行不应被滥用，用来绕开其他脚本中不完整的依赖列表。适合使用 `BEFORE:` 的情形是：另一个脚本并不关心我们的脚本，而我们的脚本若能先运行，就可以更好地完成自己的任务。一个典型的现实例子是网络接口与防火墙：接口完成本职工作并不依赖防火墙，但防火墙在任何网络流量出现之前就已就绪，对系统安全更有利。
>
>除了一一对应单个服务的条件之外，还有一些元条件及其“占位符”脚本，用来确保某些操作组先于其他组执行。它们用**大写**名称表示，清单与用途见 [rc(8)](https://man.freebsd.org/cgi/man.cgi?query=rc&sektion=8&format=html)。
>
>请记住，把某个服务名写进 `REQUIRE:` 行，并不保证该服务在我们的脚本启动时真的已在运行。所需的服务可能启动失败，也可能只是在 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中被禁用了。显然，[rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 无法跟踪这类细节，[rc(8)](https://man.freebsd.org/cgi/man.cgi?query=rc&sektion=8&format=html) 也不会。因此，我们脚本启动的应用程序应当能应对所需服务不可用的情形。在某些情况下，我们可以按下文讨论 `force_depend` 时所说的办法去帮助它。

- `# KEYWORD: nojail shutdown`：如前面所述，[rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 的关键字可用于挑选或剔除某些脚本。也就是说，[rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 的任何使用方都能通过 `-k` 与 `-s` 选项，分别指定哪些关键字进入“保留列表”和“跳过列表”。在待依赖排序的所有文件中，[rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 只挑出那些含保留列表中关键字（若该列表非空）、且不含跳过列表中关键字的文件。

在 FreeBSD 中，**/etc/rc** 与 **/etc/rc.shutdown** 都使用 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html)。这两个脚本定义的标准 FreeBSD **rc.d** 关键字及其含义如下：

- **nojail**：该服务不适用于 [jail(8)](https://man.freebsd.org/cgi/man.cgi?query=jail&sektion=8&format=html) 环境。若在 Jail 之中，自动启动与关机流程会忽略该脚本。
- **nostart**：该服务应手工启动，或者根本不启动。自动启动流程会忽略该脚本。与 **shutdown** 关键字配合使用，可以编写只在系统关机时做事的脚本。
- **shutdown**：如果服务需要在系统关机之前停止，就要*显式*列出此关键字。

> **注意**
>
>系统即将关机时，**/etc/rc.shutdown** 会运行。它假定大多数 **rc.d** 脚本此时无事可做，因此只选择性地调用带 **shutdown** 关键字的 **rc.d** 脚本，其余脚本实际上被忽略。为了更快关机，**/etc/rc.shutdown** 会向它运行的脚本传递 **faststop** 命令，让它们跳过初步检查，例如 pidfile 检查。由于依赖他人的服务应在其所依赖的服务之前停止，**/etc/rc.shutdown** 按依赖关系的反序运行脚本。编写真实的 **rc.d** 脚本时，你应当考虑它在系统关机时是否相关。例如，如果你的脚本只响应 **start** 命令做事，那就不必加这个关键字。然而，如果你的脚本管理着某个服务，那么最好在系统进入 [halt(8)](https://man.freebsd.org/cgi/man.cgi?query=halt&sektion=8&format=html) 所述的关机序列最后阶段之前把它停掉。特别是当某个服务需要较长时间或特殊操作才能干净关闭时，更应显式停止它。数据库引擎就是这类服务的典型例子。

- `force_depend frotz || return 1`：首先，`force_depend` 应当非常谨慎地使用。如果你的 **rc.d** 脚本之间相互依赖，通常更好的做法是重新梳理它们的配置变量层次。

如果你确实离不开 `force_depend`，示例给出了一种有条件调用它的惯用写法。在示例中，我们的 `mumbled` 守护进程要求另一个守护进程 `frotz` 先启动。然而 `frotz` 同样是可选的，而 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 对这些细节一无所知。幸运的是，我们的脚本能访问所有 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 变量。若 `frotz_enable` 为真，我们就往好处想，指望 **rc.d** 已经启动了 `frotz`；否则，我们就强制检查 `frotz` 的状态。最后，若发现 `frotz` 并未运行，就强制执行我们对它的依赖。`force_depend` 会发出警告消息，因为它只应在检测到配置错误时被调用。

## 8. 为 rc.d 脚本提供更多灵活性 {#_8-为-rc-d-脚本提供更多灵活性}

在启动或关机过程中被调用时，**rc.d** 脚本应当作用于它所负责的整个子系统。例如 **/etc/rc.d/netif** 应当启动或停止 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中描述的所有网络接口。这两类任务都可以用单个命令参数（如 `start` 或 `stop`）唯一地表示。在启动与关机之间，**rc.d** 脚本帮助管理员控制运行中的系统，而对更高灵活性与精确性的需求正是在这时出现的。例如，管理员可能想把一个新网络接口的设置加进 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html)，然后只启动这个接口，而不干扰现有接口的运行。下一次，管理员可能只需关闭某一个网络接口。按照命令行的惯例，相应的 **rc.d** 脚本就需要一个额外参数，即接口名。

幸运的是，[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 允许把任意多个参数传给脚本的方法（受系统限制）。因此，脚本本身的改动可以很小。

[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 怎样才能拿到那些额外的命令行参数？直接抓过来就行吗？绝对不行。首先，[sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 函数无法访问调用者的位置参数，而 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 不过是一袋这样的函数。其次，**rc.d** 的良好习惯要求由主脚本决定哪些参数传给它的方法。

于是 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 采用的办法是：`run_rc_command` 把除第一个之外的所有参数原样传给相应的方法。被省略的第一个参数是方法本身的名称，如 `start`、`stop` 等。它会被 `run_rc_command` 移出，因此原命令行中的 `$2` 将以 `$1` 的身份出现在方法中，依此类推。

为了展示这一能力，我们来改造那个最原始的虚拟脚本，让它输出的消息取决于额外提供的参数。如下：

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name="dummy"
start_cmd="${name}_start"
stop_cmd=":"
kiss_cmd="${name}_kiss"
extra_commands="kiss"

dummy_start()
{
        if [ $# -gt 0 ]; then
                echo "Greeting message: $*"
        else
                echo "Nothing started."
        fi
}

dummy_kiss()
{
        echo -n "A ghost gives you a kiss"
        if [ $# -gt 0 ]; then
                echo -n " and whispers: $*"
        fi
        case "$*" in
        *[.!?])
                echo
                ;;
        *)
                echo .
                ;;
        esac
}

load_rc_config $name
run_rc_command "$@"
```

能看出脚本有哪些关键变化？

- `if [ $# -gt 0 ]`（`dummy_start` 中）：你在 `start` 之后输入的所有参数都可能成为相应方法的位置参数。我们可以按自己的任务、技能和喜好以任何方式使用它们。在本例中，我们只是把所有这些参数作为一个字符串传给 [echo(1)](https://man.freebsd.org/cgi/man.cgi?query=echo&sektion=1&format=html)，请注意下一行双引号内的 `$*`。现在可以这样调用脚本：

```sh,label=sh
# /etc/rc.d/dummy start
Nothing started.

# /etc/rc.d/dummy start Hello world!
Greeting message: Hello world!
```

- `if [ $# -gt 0 ]`（`dummy_kiss` 中）：这同样适用于脚本提供的任何方法，而不只是标准方法。我们新增了一个名为 `kiss` 的自定义方法，它能像 `start` 一样利用额外参数。例如：

```sh,label=sh
# /etc/rc.d/dummy kiss
A ghost gives you a kiss.

# /etc/rc.d/dummy kiss Once I was Etaoin Shrdlu...
A ghost gives you a kiss and whispers: Once I was Etaoin Shrdlu...
```

- `run_rc_command "$@"`：如果我们只想把所有额外参数原样传给某个方法，只需在脚本最后调用 `run_rc_command` 的那一行，把 `"$1"` 换成 `"$@"`。

> **重要**
>
>[sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 程序员应当理解 `$*` 与 `$@` 作为表示全部位置参数的两种方式之间的微妙差别。深入讨论请参阅一本好的 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 脚本手册。在完全理解它们之前*不要*使用这些表达式，因为误用会导致脚本有缺陷且不安全。

> **注意**
>
>目前的 `run_rc_command` 可能存在一个缺陷，使它无法保持参数之间原有的边界。也就是说，含内嵌空白的参数可能无法被正确处理。该缺陷源于对 `$*` 的误用。

## 9. 让脚本适配服务 Jail {#_9-让脚本适配服务-jail}

启动长期运行服务的脚本适合用于服务 Jail，并且应当带有合适的服务 Jail 配置。

以下是若干不适合在服务 Jail 中运行的脚本例子：

- 在 start 命令中只更改程序或内核运行时设置的脚本；
- 试图挂载某些东西的脚本；
- 查找并删除文件的脚本。

不适合在服务 Jail 中运行的脚本，必须阻止自己在服务 Jail 中使用。

如果某个运行长期服务的脚本需要在 start 之前或 stop 之后完成上述某事，可以把它拆成两个带依赖关系的脚本，也可以利用脚本的 precommand 与 postcommand 部分来完成该操作。

默认情况下，脚本只有 start 与 stop 部分在服务 Jail 内运行，其余部分在 Jail 之外运行。因此，脚本 start/stop 部分用到的任何设置都不能在诸如 precommand 之类的地方设定。

要让脚本可以配合[服务 Jail](https://docs.freebsd.org/en/books/handbook/jails/#service-jails) 使用，只需再插入一行配置：

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name="dummy"
start_cmd="${name}_start"
stop_cmd=":"

: ${dummy_svcj_options:=""}

dummy_start()
{
        echo "Nothing started."
}

load_rc_config $name
run_rc_command "$1"
```

- `: ${dummy_svcj_options:=""}`：如果脚本在 Jail 中运行是有意义的，它就必须有一份可覆盖的服务 Jail 配置。若它不需要网络访问，也不需要访问 Jail 中受限的其他资源，那么像这样留空即可。

严格说来，空配置并非必需，但它明确表明该脚本已适配服务 Jail，且不需要额外的 Jail 权限。因此在这种情况下，强烈建议加上这样一份空配置。最常用的选项是 `net_basic`，它允许使用主机的 IPv4 与 IPv6 地址。所有可用选项在 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中有说明。

如果 start/stop 的某项设置依赖 rc 框架中的变量（例如在 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中设置的变量），就必须由 `load_rc_config` 与 `run_rc_command` 处理，而不能在 precommand 里处理。

如果由于某种原因脚本无法在服务 Jail 中运行，例如根本无法运行，或在 Jail 中运行没有意义，就按下面的做法处理：

```sh,label=sh
#!/bin/sh

. /etc/rc.subr

name="dummy"
start_cmd="${name}_start"
stop_cmd=":"

dummy_start()
{
        echo "Nothing started."
}

load_rc_config $name
dummy_svcj="NO"		# 在 svcj 中运行没有意义
run_rc_command "$1"
```

- `dummy_svcj="NO"`：禁用操作必须放在 `load_rc_config` 调用之后，否则 [rc.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=rc.conf&sektion=5&format=html) 中的设置可能把它覆盖掉。

## 10. 高级 rc 脚本：实例化 {#_10-高级-rc-脚本-实例化}

有时运行同一服务的多个实例很有用。通常你希望能独立启动、停止这些实例，并让每个实例有各自的配置文件。每个实例都应在启动时启动，在更新后继续存在，并从更新中获益。

下面是一个支持这种用法的 rc 脚本示例：

```sh,label=sh
#!/bin/sh

#
# PROVIDE: dummy
# REQUIRE: NETWORKING SERVERS
# KEYWORD: shutdown
#
# 将下面这行加入 /etc/rc.conf.local 或 /etc/rc.conf
# 以启用此服务：
#
# dummy_enable (bool):	设为 YES 以在启动时启用 dummy。
#			默认值：NO
# dummy_user (string):	运行该服务所用的用户账户。
#			默认值：www
#

. /etc/rc.subr

case $0 in
/etc/rc*)
	# 启动（关机）期间 $0 是 /etc/rc（/etc/rc.shutdown），
	# 因此从 $_file 取得脚本的名称
	name=$_file
	;;
*)
	name=$0
	;;
esac

name=${name##*/}
rcvar="${name}_enable"
desc="Short description of this service"
command="/usr/local/sbin/dummy"

load_rc_config "$name"

eval "${rcvar}=\${${rcvar}:-'NO'}"
eval "${name}_svcj_options=\${${name}_svcj_options:-'net_basic'}"
eval "_dummy_user=\${${name}_user:-'www'}"

_dummy_configname=/usr/local/etc/${name}.cfg
pidfile=/var/run/dummy/${name}.pid
required_files ${_dummy_configname}
command_args="-u ${_dummy_user} -c ${_dummy_configfile} -p ${pidfile}"

run_rc_command "$1"
```

- `case $0 in` 与 `name=${name##*/}`：这两处共同确保把 `name` 变量设为脚本文件名的 [basename(1)](https://man.freebsd.org/cgi/man.cgi?query=basename&sektion=1&format=html)。如果文件名是 **/usr/local/etc/rc.d/dummy**，`name` 就设为 **dummy**。这样，改动 rc 脚本的文件名就会自动改变 `name` 变量的内容。
- `rcvar="${name}_enable"`：指定在 **rc.conf** 中用于启用该服务的变量名，它基于脚本的文件名。在本例中解析为 `dummy_enable`。
- `eval "${rcvar}=\${${rcvar}:-'NO'}"`：确保 `_enable` 变量的默认值为 NO。
- `eval "${name}_svcj_options=..."`：这是为某些服务专属的框架变量提供默认值的示例，本例中是服务 Jail 的选项。
- `eval "_dummy_user=..."` 与 `_dummy_configname=/usr/local/etc/${name}.cfg`：设置脚本内部使用的变量，注意 `_dummy_user` 前面的下划线，使它有别于可以在 **rc.conf** 中设置的 `dummy_user`。

设置 `${name}_svcj_options` 的那一行针对的是不在脚本自身内部使用、而在 rc 框架中使用的变量。脚本中凡在某处作为参数使用的变量，都像 `_dummy_configname` 那样赋给一个通用变量，以便引用，不必在每个使用点重新 eval 一次。

现在，如果这个启动脚本换了名字，它的行为也会不同。这样可以给它创建符号链接：

```sh,label=sh
# ln -s dummy /usr/local/etc/rc.d/dummy_foo
# sysrc dummy_foo_enable=YES
# service dummy_foo start
```

上述做法创建了一个名为 `dummy_foo` 的 dummy 服务实例。它使用的不是配置文件 **/usr/local/etc/dummy.cfg**，而是配置文件 **/usr/local/etc/dummy_foo.cfg**（即设置 `_dummy_configname` 的那一行），PID 文件则用 **/var/run/dummy/dummy_foo.pid** 而非 **/var/run/dummy/dummy.pid**。

`dummy` 与 `dummy_foo` 两个服务可以各自独立管理，而启动脚本在软件包更新时会随符号链接一起更新。但 `REQUIRE` 行不会随之更新，因此没有简便办法依赖某个特定实例。若要在启动顺序中依赖特定实例，就必须复制一份脚本而不是使用符号链接；代价是安装更新时无法自动获得启动脚本的改动。

## 11. 延伸阅读 {#_11-延伸阅读}

[Luke Mewburn 的原始文章](https://www.mewburn.net/luke/papers/rc.d.pdf)概述了 **rc.d**，并详细阐述其设计决策的理由。它有助于理解整个 **rc.d** 框架及其在现代 BSD 操作系统中的地位。

[rc(8)](https://man.freebsd.org/cgi/man.cgi?query=rc&sektion=8&format=html)、[rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 与 [rcorder(8)](https://man.freebsd.org/cgi/man.cgi?query=rcorder&sektion=8&format=html) 三份手册页极为详尽地记录了 **rc.d** 的各组件。不研读这些手册页，并在编写自己的脚本时随时查阅，就无法充分发挥 **rc.d** 的能力。

可用的真实示例主要来自实际系统中的 **/etc/rc.d**。由于大多数粗糙的边角都深藏在 [rc.subr(8)](https://man.freebsd.org/cgi/man.cgi?query=rc.subr&sektion=8&format=html) 里，这些内容读起来轻松愉快。不过请记住，**/etc/rc.d** 里的脚本并非天使所写，因此可能存在缺陷与不够理想的设计。现在，你可以去改进它们了！
