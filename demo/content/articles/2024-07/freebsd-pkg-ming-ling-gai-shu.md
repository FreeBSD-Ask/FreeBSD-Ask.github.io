+++
title = "FreeBSD pkg 命令概述"
template = "page.html"
weight = 71
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/freebsd-pkg-ming-ling-gai-shu.md"
nav_key = "articles/2024-07/freebsd-pkg-ming-ling-gai-shu"
edit_path = "2024-07/freebsd-pkg-ming-ling-gai-shu.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "FreeBSD ports 开发技术研究", path = "@/articles/2024-07/ports.md" }
next = { title = "portsnap 被淘汰了，本应由 git 代替，但结果我发现自己用的是 got", path = "@/articles/2024-07/git.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 59, 166, 257]
critical_text = "FreeBSD pkg 命令概述\nFreeBSD pkg 命令概述 { freebsd pkg 命令概述} 原文：FreeBSD pkg コマンド 概要 作者：重村法克 2025 02 09 介绍 { 介绍} 随着 FreeBSD 引入第三方工具（Ports 与 Packages）的机制不断完善，二进制包的使用方式也在不断演进。尤其是 Flavors（变体）功能，好处很大：安装内容虽然相同，但由于依赖包的版本不同，组合会变得复杂，而现在即使遇到这种情况，也能简单地准备好相应的包。不过也不禁让人想：要是能为被依赖包的所有版本都准备好包就好了…… 在这里，为了方便利用二进制包，我整理了常用命令。不过细讲每个选项实在太累，所以只列出常用的选项。另外，多数命令执行前都会询问是否继续，因此几乎都带有一个 选项，这部分说明就省略了。习惯之后就用起来吧。除此之外，我也没有写太多实际操作示例。如果哪里看不懂，请告诉我，我再补充。 常用的 pkg 命令 { 常用的 pkg 命令} 下面给命令名（或子命令名）标上 和 ，含义如下： ：查询外部包/仓库中的信息。 ：查询已安装包或本地文件系统中包的信息。 ：根据环境表现为 或 。 pkg update \\[R] { pkg update r} 这是用来收集包元数据的命令。执行时首先要收集元数据，这一点与 很相似。 不过它并不是每次都必须执行：有些命令会自动更新元数据后再运行，如果你不在意\nFreeBSD pkg 命令概述 {#freebsd-pkg-命令概述}\n介绍 {#介绍}\n常用的 pkg 命令 {#常用的-pkg-命令}\npkg update \\[R] {#pkg-update-r}\npkg install \\[R] {#pkg-install-r}\npkg add \\[L] {#pkg-add-l}\npkg delete \\[L] {#pkg-delete-l}\npkg delete -ayf {#pkg-delete-ayf}\npkg version \\[RL] {#pkg-version-rl}\npkg version -L = {#pkg-version-l}\npkg version -t {#pkg-version-t}\npkg upgrade \\[R] {#pkg-upgrade-r}\npkg info \\[L] {#pkg-info-l}\npkg info -a {#pkg-info-a}\npkg info -l {#pkg-info-l-1}\npkg info -D {#pkg-info-d}\npkg lock \\[L] {#pkg-lock-l}\npkg unlock \\[L] {#pkg-unlock-l}\npkg search \\[R] {#pkg-search-r}\npkg which \\[L] {#pkg-which-l}\n不常用但值得了解的 pkg 命令 {#不常用但值得了解的-pkg-命令}\npkg audit \\[RL] {#pkg-audit-rl}\npkg check -s \\[L] {#pkg-check-s-l}\npkg check -d \\[L] {#pkg-check-d-l}\npkg autoremove \\[L] {#pkg-autoremove-l}\npkg updating \\[L] {#pkg-updating-l}\npkg set \\[L] {#pkg-set-l}\npkg set -A {#pkg-set-a}\npkg set -o {#pkg-set-o}\npkg set -n {#pkg-set-n}\n太小众了其实可以不用知道的 pkg 命令 {#太小众了其实可以不用知道的-pkg-命令}\npkg alias \\[L] {#pkg-alias-l}\npkg query \\[L] {#pkg-query-l}\npkg query -e {#pkg-query-e}\npkg rquery \\[R] {#pkg-rquery-r}\npkg annotate \\[L] {#pkg-annotate-l}\npkg shell \\[L] {#pkg-shell-l}\n便利的别名命令 {#便利的别名命令}\n与自动安装标志相关 {#与自动安装标志相关}\npkg leaf \\[L] {#pkg-leaf-l}\npkg list \\[L] {#pkg-list-l}\n语法糖 {#语法糖}\n不用去管的 pkg 命令 {#不用去管的-pkg-命令}\n查询（pkg-query） {#查询-pkg-query}\n想查出依赖于某个包，且是“显式安装”的所有软件包 {#想查出依赖于某个包-且是-显式安装-的所有软件包}\n常见问题及解答 {#常见问题及解答}\nQ． 什么是 origin？ {#q-什么是-origin}\nQ．pkg 命令本身是一个软件包吗？ {#q-pkg-命令本身是一个软件包吗}\nQ． 那 `/usr/sbin/pkg` 是什么？ {#q-那-usr-sbin-pkg-是什么}\nQ． 那它不属于基本系统吗？ {#q-那它不属于基本系统吗}\nQ．pkg 命令和 pkg-static 命令有什么区别？ {#q-pkg-命令和-pkg-static-命令有什么区别}\nQ． 如何删除通过 `pkg update` 获取的仓库信息？ {#q-如何删除通过-pkg-update-获取的仓库信息}\nQ． 用 `pkg query` 过滤总是不太顺利啊。比如说，想列出“最后安装的包”怎么办？ {#q-用-pkg-query-过滤总是不太顺利啊。比如说-想列出-最后安装的包-怎么办}\nQ． 你真的全都记得住？ {#q-你真的全都记得住}\nQ．pkg update / upgrade / updating 总是傻傻分不清楚 {#q-pkg-update-upgrade-updating-总是傻傻分不清楚}\nQ．WITH\\_PKGNG 和 pkg2ng 是什么？ {#q-with-pkgng-和-pkg2ng-是什么}\n小吐槽 {#小吐槽}\n参考文献 {#参考文献}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD pkg 命令概述 {#freebsd-pkg-命令概述}

- 原文：[FreeBSD pkg コマンド 概要](https://qiita.com/nanorkyo/items/2ff7cccfe3bc544f6f5e)
- 作者：重村法克
- 2025-02-09

## 介绍 {#介绍}

随着 FreeBSD 引入第三方工具（Ports 与 Packages）的机制不断完善，二进制包的使用方式也在不断演进。尤其是 Flavors（变体）功能，好处很大：安装内容虽然相同，但由于依赖包的版本不同，组合会变得复杂，而现在即使遇到这种情况，也能简单地准备好相应的包。不过也不禁让人想：要是能为被依赖包的所有版本都准备好包就好了……

在这里，为了方便利用二进制包，我整理了常用命令。不过细讲每个选项实在太累，所以只列出常用的选项。另外，多数命令执行前都会询问是否继续，因此几乎都带有一个 `-y` 选项，这部分说明就省略了。习惯之后就用起来吧。除此之外，我也没有写太多实际操作示例。如果哪里看不懂，请告诉我，我再补充。

## 常用的 pkg 命令 {#常用的-pkg-命令}

下面给命令名（或子命令名）标上 `[R]` 和 `[L]`，含义如下：

- `[R]`：查询外部包/仓库中的信息。
- `[L]`：查询已安装包或本地文件系统中包的信息。
- `[RL]`：根据环境表现为 `[R]` 或 `[L]`。

### pkg update \[R] {#pkg-update-r}

这是用来收集包元数据的命令。执行时首先要收集元数据，这一点与 `yum check-update` 很相似。
不过它并不是每次都必须执行：有些命令会自动更新元数据后再运行，如果你不在意这一点，就不必执行。具体来说，以下子命令会基于最新的元数据执行：

- `pkg install`
- `pkg upgrade`
- `pkg version`
- `pkg search`
- `pkg fetch`
- `pkg rquery`

### pkg install \[R] {#pkg-install-r}

安装软件包。与后面提到的 `pkg add` 不同，`pkg install` 是用关键词确定包，并从网络下载安装。

### pkg add \[L] {#pkg-add-l}

安装指定的包文件。与前面的 `pkg install` 不同，`pkg add` 要明确指定包文件名。

### pkg delete \[L] {#pkg-delete-l}

删除指定的软件包。

### pkg delete -ayf {#pkg-delete-ayf}

删除所有（`-a`）包，毫不留情（`-f`），且不再询问（`-y`）。直观上指定 `-ay` 就够了，但在因依赖关系删不掉的情况下，必须再加上 `-f`。反正都打算全删了，就毫无顾忌地全指定上吧。

### pkg version \[RL] {#pkg-version-rl}

比较包的版本。这个命令脾气不小，一句话说不清，下面按用例分开讲。

- 默认情况下，`pkg version` 会与 `/usr/ports/INDEX-OS 主版本号` 这样的元数据文件比较。
- 如果该文件不存在，会去查各 Ports 的 origin（目录）（相当于指定 `-P` 选项）。
- 如果该目录也不存在，则会查远程仓库（相当于指定 `-R` 选项）。

前两种情况属于 `[L]` 范畴，而后者则属于 `[R]` 范畴。

### pkg version -L = {#pkg-version-l}

通常用 `-L` 选项与已安装的包比较版本，并用等号显示“不存在”的包。按习惯用法，只需指定 `=` 即可。作为参考，除 `=` 之外还可以指定 `>`、`<`、`?`、`!`，不过这些字符都需要加引号。

以下是每个符号的含义，但在使用 `-L` 选项时，表示的是“非该符号”的情况。想看该符号本身的含义，则用 `-l` 选项。

- `>`：当前安装的版本有较新的版本可用。
- `=`：当前安装的版本与发布的版本相同。
- `<`：已发布的版本比当前安装的旧，通常出现在元数据未更新或测试安装新版本时。
- `?`：当前安装的包来源（origin）不存在，无法比较版本（可能已被删除或重命名）。
- `!`：当前安装的版本无法参与比较。

### pkg version -t {#pkg-version-t}

指定任意版本号（其实就是字符串），比较后返回结果。与其说是为包而设的功能，不如说是用来测试各种各样的版本号。只有它与其他子命令画风不同：尤其是替换 alpha 版、beta 版这类版本号时，分不清哪个更大（更新）、哪个更小（更旧），它就是为反复试验而存在的。

关于版本比较的规则，你可以参阅 [FreeBSD Porter's Handbook - 5.2.2. Versions, DISTVERSION or PORTVERSION](https://docs.freebsd.org/en/books/porters-handbook/makefiles/#makefile-versions)。

### pkg upgrade \[R] {#pkg-upgrade-r}

更新指定的包。没有指定时，会逐个检查所有包能否更新，并尝试更新。

### pkg info \[L] {#pkg-info-l}

显示指定包的信息。未指定时，则列出所有包的概要。

### pkg info -a {#pkg-info-a}

与其他选项一起使用时，表示列出所有包的信息。

### pkg info -l {#pkg-info-l-1}

显示指定包的安装路径列表。

### pkg info -D {#pkg-info-d}

显示指定包的注意事项，可能包含安装提示或其他相关信息。

### pkg lock \[L] {#pkg-lock-l}

锁定指定包，使其不被更新。锁定不仅阻止包本身被更改，还影响以下情况：

- 阻止锁定包的重新安装、升级、降级和删除。
- 依赖锁定包的包若依赖的是锁定包的另一版本，则阻止该包升级或降级。
- 阻止锁定包所依赖的其他包被删除、升级或降级。
- 上述情况中，即使依赖是间接共有的，也属于阻止对象。

### pkg unlock \[L] {#pkg-unlock-l}

解锁指定包。

### pkg search \[R] {#pkg-search-r}

用正则表达式搜索包名，不区分大小写。用 `-e` 选项可以精确匹配，但搜索时连版本号也要算进去，所以不太适合普通人使用。`-g` 选项可按 shell glob（例如 `?`、`*`）模糊搜索，但由于搜索目标包含版本号，实际上末尾必须加上 `*`。

### pkg which \[L] {#pkg-which-l}

显示指定的文件、目录等属于哪个包。使用 `-o` 选项可以显示该包的 origin。

## 不常用但值得了解的 pkg 命令 {#不常用但值得了解的-pkg-命令}

### pkg audit \[RL] {#pkg-audit-rl}

报告已安装包与漏洞信息的匹配结果。由于需要从外部获取漏洞信息，这个功能偏向 `[R]`；但如果你没有马上更新信息的需要，就不必特意用 `-F` 选项去获取漏洞信息。通常每天有一个脚本会自动获取漏洞信息。

### pkg check -s \[L] {#pkg-check-s-l}

检查指定包有没有被改动、是否完整一致。通常与 `-a` 选项一起使用。

### pkg check -d \[L] {#pkg-check-d-l}

检查指定包的依赖有没有损坏。通常与 `-a` 选项一起使用。

### pkg autoremove \[L] {#pkg-autoremove-l}

删除孤立的包。所谓“孤立”，是指因别的包的依赖而被安装，后来那个包被删除，或因更新等原因不再被依赖，于是用不上了的包。

实际上，可能有人在“使用”某些“孤立”的包，但包的依赖信息看不出这一点，所以执行时要小心。例如，你平时在用 `bash`，而它是作为某个包的依赖装上的，之后你一直这么用着，这种情况就要特别注意。可以显式安装 `bash`，或者用后面介绍的技巧绕过这个问题。

如果是 ports 系统，就比较直观：构建时“主要”需要的包（编译器之类）会成为删除对象。

### pkg updating \[L] {#pkg-updating-l}

显示需要注意的包更新步骤（手动更新的指示）。具体来说，它会读取 `/usr/ports/UPDATING`，根据已安装（或指定）的包信息匹配出相关条目并显示。该文件是写给人读的，做法相当依赖启发式判断，严谨程度嘛，只能说微妙。另外它必须已经存在，系统并不会主动去下载，这一点也有些不妥。

### pkg set \[L] {#pkg-set-l}

修改指定包的元数据（数据库）。通常是在根据 `pkg updating` 信息操作时才会用到这个命令，一般不需要主动使用。

### pkg set -A {#pkg-set-a}

通过为 `-A` 选项指定以下值，来修改指定包的元数据。此更改会影响 `pkg autoremove` 的行为结果。

- `0`：使指定的包不成为 `pkg autoremove` 的删除对象。
- `1`：使指定的包成为 `pkg autoremove` 的删除对象。

对这个选项感兴趣的人，可能也会好奇 `pkg autoremove` 的工作原理。实际上，光有这个标志并不足以让包成为 `pkg autoremove` 的目标，还要判断没有其他包依赖它等条件。

另外，用 `pkg install` 或 `pkg add` 直接指定的包，安装时会自动把这个标志设为无效。这个标志只对因依赖关系被自动安装的包有效。

### pkg set -o {#pkg-set-o}

使用 `-o 旧 origin:新 origin` 的形式，将所有依赖旧 origin 的包的元数据中的 origin 信息修改为新值。

### pkg set -n {#pkg-set-n}

用 `-n 旧包名:新包名` 的形式修改包名。不过，包名里并不包含版本号，所以说起来这东西还挺微妙的。

## 太小众了其实可以不用知道的 pkg 命令 {#太小众了其实可以不用知道的-pkg-命令}

### pkg alias \[L] {#pkg-alias-l}

显示定义在 `/usr/local/etc/pkg.conf` 中的别名信息。

### pkg query \[L] {#pkg-query-l}

按指定的格式显示软件包的元信息。未指定包名时，以所有包为对象。
格式中可指定的字符串如下：

- `%n`：包名
- `%v`：包的版本
- `%o`：包的 origin
- `%p`：包的 prefix
- `%m`：包的维护者（电子邮件地址）
- `%c`：包的注释
- `%e`：包的描述
- `%w`：包的网址
- `%l`：包的许可证逻辑（无 ／ 单一 ／and／or）
- `%sb` 或 `%sh`：包的大小（字节单位或更适合人类阅读的单位）
- `%a`：包的自动安装标志
- `%Q`：包支持的架构候选项
- `%q`：包的架构（操作系统、版本、CPU 架构）
- `%k`：包的锁定标志
- `%M`：包的消息
- `%t`：包的安装时间戳
- `%R`：包的安装来源仓库
- `%X`：包的校验和
- `%?C`：表示某种条件 `C` 是否成立的布尔标志（`d`/`r`/`C`/`F`/`O`/`D`/`L`/`U`/`G`/`B`/`b`/`A`，各自说明略）
- `%#C`：满足某种条件 `C` 的项目数（与上同）
- `%dC`：该包依赖的其他包列表，通过 `C`（具体为 `n`/`o`/`v`）来选择输出 Name／Origin／Version
- `%rC`：依赖于该包的其他包列表，通过 `C`（具体为 `n`/`o`/`v`）来选择输出 Name／Origin／Version
- `%C`：包所属的分类列表
- `%FC`：包包含的文件列表，通过 `C`（`p`/`s`）来选择 Path 或校验和 Sum
- `%D`：包包含的目录列表
- `%OC`：包的选项列表，通过 `C`（`k`/`v`/`d`/`D`）来选择 key、value、默认值、描述
- `%L`：包的许可证列表
- `%U`：包使用的用户列表
- `%G`：包使用的用户组列表
- `%B`：包的程序中使用的共享库列表
- `%b`：包所提供的共享库列表
- `%AC`：包的注解标签列表，通过 `C`（`t`/`v`）选择 tag 或 value

常见的用法之一是 `%n-%v`，用于输出包名和版本的组合形式。

### pkg query -e {#pkg-query-e}

按指定的查询条件筛选软件包。以下字段可用于条件表达式右侧（不能用于左侧）：

- `%n`：包名（字符串型）
- `%o`：包的 origin（字符串型）
- `%p`：包的 prefix（字符串型）
- `%m`：包的维护者（邮箱，字符串型）
- `%c`：包的注释（字符串型）
- `%e`：包的描述（字符串型）
- `%w`：包的网址（字符串型）
- `%s`：包的大小（字节单位，数值型）
- `%a`：包的自动安装标志（数值型）
- `%q`：包的架构（操作系统、版本、CPU 架构，字符串型）
- `%k`：包的锁定标志（数值型）
- `%M`：包的消息（字符串型）
- `%t`：包的安装时间戳（数值型）
- `%i`：包的附加信息（字符串型）
- `%#C`：表示某类项目的数量（`C` 可为 `d`/`r`/`C`/`F`/`O`/`D`/`L`/`U`/`G`/`B`/`b`/`A`，说明略）

可使用的运算符如下：

- `||`：逻辑“或”，用于连接两个判断条件
- `&&`：逻辑“与”，用于连接两个判断条件
- `~`：用于匹配 glob 模式，例如 `%var ~ 模式`，判断是否匹配
- `!~`：用于判断是否不匹配 glob 模式
- `>` / `>=`：用于数值比较，大于或大于等于
- `<` / `<=`：用于数值比较，小于或小于等于
- `=` / `==`：判断是否等于（数字或字符串）
- `!=`：判断是否不等于（数字或字符串）
- `=~`：忽略大小写，判断是否等于（数字或字符串）
- `!=~`：忽略大小写，判断是否不等于（数字或字符串）

### pkg rquery \[R] {#pkg-rquery-r}

作用于远程元数据的 `pkg query`。这里不再说明，请参阅 `pkg query`。

### pkg annotate \[L] {#pkg-annotate-l}

这是给软件包添加、修改或删除“注释信息标签”的命令（译注：原文标题误作 “pkg anotate”）。
这些注释信息可通过 `pkg info -A` 查看。至于注释标签的具体含义与使用方式，此处不做特别说明。

### pkg shell \[L] {#pkg-shell-l}

用于直接访问管理软件包元数据的数据库（即 SQLite3）的命令。
基本上只能用来执行类似 `pkg shell VACUUM` 这样的操作。
如果你只是想利用查询功能，用 `pkg query` 就已经绰绰有余了，这个命令实用性很低。


## 便利的别名命令 {#便利的别名命令}

### 与自动安装标志相关 {#与自动安装标志相关}

以下别名会查看自动安装标志，返回标志为 0 的包，即显式指定安装的包：

- `pkg prime-list` \[L]
- `pkg prime-origins` \[L]
- `pkg noauto` \[L]



### pkg leaf \[L] {#pkg-leaf-l}

显示所有“叶子”软件包，即依赖树末端的包。
若某个软件包出现在这里但不出现在 `pkg noauto` 中，它就会成为 `pkg autoremove` 的对象。


### pkg list \[L] {#pkg-list-l}

显示指定软件包所安装的文件路径列表。


## 语法糖 {#语法糖}

以下是等价的命令别名，任选其一执行即可。
你甚至可以用 `pkg vanish`（消失）这种中二感满满的词来自定义别名，只要你愿意。
系统默认提供了一些比较稳妥的别名。

- `pkg remove` 等价于 `pkg delete`


## 不用去管的 pkg 命令 {#不用去管的-pkg-命令}

这些命令大多供内部使用，或由其他工具调用（比如把别的包管理系统的软件包信息注册到 FreeBSD 的 pkg 系统中）。
一般用户不需要关心：

- `pkg stats`：显示统计信息
- `pkg clean`：清理包缓存
- `pkg config`：查看 `/usr/local/etc/pkg.conf` 中的设置（大小写不敏感）
- `pkg create`：创建软件包。虽然在 Ports 构建过程中常用，但很少单独使用
- `pkg fetch`：下载包。`pkg install` 实际上等价于 `pkg fetch` 加上 `pkg add`
- `pkg register`：将包注册进本地数据库。纯粹是内部用途
- `pkg repo`：创建包仓库目录（catalog）。这方面只能参考 `pkg-repository(5)`，自己试着创建仓库
- `pkg shlib`：显示软件包所提供的共享库以及依赖这些库的其他包，主要用于安全审计
- `pkg ssh`：完全用于内部，不适合人类用户使用，省略
- `pkg triggers`：执行延迟触发器。连“是谁延迟的？”都一并属于内部使用，所以省略

## 查询（pkg-query） {#查询-pkg-query}

### 想查出依赖于某个包，且是“显式安装”的所有软件包 {#想查出依赖于某个包-且是-显式安装-的所有软件包}

以 Python 3.11 为例，说明如何列出“依赖 Python 3.11 且是用户明确指定安装”的所有软件包。

首先执行 `pkg info -r python311`（按包名指定），列出依赖 Python 3.11 的软件包。
也可以用 `pkg query '%ro' python311` 按 origin 列出。
此外，还可以不用包名，而用 `lang/python311` 这样的 origin 来指定。

接着，查看所取得的包名（或 origin）的自动安装标志，列出清单。示例如下：

```
pkg query -e "%a = 0" "%n" $(pkg info -r python311)
  或者
pkg query -e "%a = 0" "%n" $(pkg query '%ro' python311)
```

由于似乎无法用一条查询就直接得出结果，因此也可以借助 `pkg shell` 来查，如下所示也并非查不出来。仅供参考。数据库结构有可能发生变化，所以将来可能会失效。

```
pkg shell -cmd "SELECT p.name FROM deps AS d INNER JOIN packages AS p ON package_id = p.id WHERE d.origin = 'lang/python311' AND p.automatic = 0" < /dev/null
```



## 常见问题及解答 {#常见问题及解答}

### Q． 什么是 origin？ {#q-什么是-origin}

A．Origin 的事先记作 TODO，哪天有兴致再写。

### Q．pkg 命令本身是一个软件包吗？ {#q-pkg-命令本身是一个软件包吗}

A． 是的，`pkg` 命令本身就是一个包。

### Q． 那 `/usr/sbin/pkg` 是什么？ {#q-那-usr-sbin-pkg-是什么}

A． 那是一个引导程序（bootstrap），只负责安装真正的 pkg 包。
之后实际执行的是 pkg 包里的 `/usr/local/bin/pkg-static`。

### Q． 那它不属于基本系统吗？ {#q-那它不属于基本系统吗}

A．因为过去被旧软件包系统坑得太惨，才变成现在这种形式。
以前 pkg 命令不进化，就什么都干不了（即使新版本已经发布，也还是被强迫使用旧功能）。

### Q．pkg 命令和 pkg-static 命令有什么区别？ {#q-pkg-命令和-pkg-static-命令有什么区别}

A． 功能完全一样。`pkg-static` 主要用在某些棘手操作（比如要删掉 pkg 本身）时。
平时用 `pkg` 就够了；`pkg-static` 只是为了在某些内部处理中更安全。

### Q． 如何删除通过 `pkg update` 获取的仓库信息？ {#q-如何删除通过-pkg-update-获取的仓库信息}

A． 我也很感兴趣，目前还在调查中。

### Q． 用 `pkg query` 过滤总是不太顺利啊。比如说，想列出“最后安装的包”怎么办？ {#q-用-pkg-query-过滤总是不太顺利啊。比如说-想列出-最后安装的包-怎么办}

A． 这种时候就用 `pkg shell` 努力一下吧。先不说“来写 SQL 吧！”，正如你苦恼的那样，`pkg query` 确实没有输出排序和汇总功能。
另一种办法是把 `pkg query` 的输出用管道交给其他工具，比如 `sort`、`awk`、`head`、`tail` 等组合使用。

### Q． 你真的全都记得住？ {#q-你真的全都记得住}

A． 常用的当然记得住。原以为我也就记了三五个而已，没想到写着写着就十几个浮现脑海。说明这些的确值得记。
虽然有些细节的语义可能模糊了，但那种情况就查下手册吧。
总之，平时不常用的，忘了也无妨。

顺便说一下，`pkg query` 和 `pkg shell` 我以前没什么机会用到，这次为了做细致的调查才顺手补上。虽然 `pkg shell` 基本只是看结果而已。

### Q．pkg update / upgrade / updating 总是傻傻分不清楚 {#q-pkg-update-upgrade-updating-总是傻傻分不清楚}

A． 很遗憾，这是必须记下来的。
其他包管理器有时 `update` 和 `upgrade` 是同一个东西，但在 FreeBSD 上……很遗憾（信息在此中断了）。

### Q．WITH\_PKGNG 和 pkg2ng 是什么？ {#q-with-pkgng-和-pkg2ng-是什么}

A． 这是非常古老（比 10.0-RELEASE 还早）的事情，完全可以无视。
它们只具备历史意义，现在的设置和运维里已经毫无价值。

---

## 小吐槽 {#小吐槽}

刚列完这些“大家应该都知道吧”的命令，立马陷入绝望：平时常用到底是指哪些……？
但如果不写这些，又感觉内容不完整，简直是地狱。
结果还在翻 man 手册时发现了个 bug（[pkg-query(8): duplicate %#b](https://github.com/freebsd/pkg/issues/2213)），orz。

## 参考文献 {#参考文献}

- [FreeBSD pkg](https://github.com/freebsd/pkg)
- [pkg(8)](https://man.freebsd.org/cgi/man.cgi?pkg)
- [pkg update(8)](https://man.freebsd.org/cgi/man.cgi?pkg-update)
- [pkg install(8)](https://man.freebsd.org/cgi/man.cgi?pkg-install)
- [pkg add(8)](https://man.freebsd.org/cgi/man.cgi?pkg-add)
- [pkg delete(8)](https://man.freebsd.org/cgi/man.cgi?pkg-delete)
- [pkg version(8)](https://man.freebsd.org/cgi/man.cgi?pkg-version)
- [pkg upgrade(8)](https://man.freebsd.org/cgi/man.cgi?pkg-upgrade)
- [pkg info(8)](https://man.freebsd.org/cgi/man.cgi?pkg-info)
- [pkg lock(8)](https://man.freebsd.org/cgi/man.cgi?pkg-lock)
- [pkg unlock(8)](https://man.freebsd.org/cgi/man.cgi?pkg-unlock)
- [pkg-search(8)](https://man.freebsd.org/cgi/man.cgi?pkg-search)
- [pkg-which(8)](https://man.freebsd.org/cgi/man.cgi?pkg-which)
- [pkg-audit(8)](https://man.freebsd.org/cgi/man.cgi?pkg-audit)
- [pkg-check(8)](https://man.freebsd.org/cgi/man.cgi?pkg-check)
- [pkg-autoremove(8)](https://man.freebsd.org/cgi/man.cgi?pkg-autoremove)
- [pkg-updating(8)](https://man.freebsd.org/cgi/man.cgi?pkg-updating)
- [pkg-set(8)](https://man.freebsd.org/cgi/man.cgi?pkg-set)
- [pkg-alias(8)](https://man.freebsd.org/cgi/man.cgi?pkg-alias)
- [pkg-query(8)](https://man.freebsd.org/cgi/man.cgi?pkg-query)
- [pkg-rquery(8)](https://man.freebsd.org/cgi/man.cgi?pkg-rquery)
- [pkg-anotate(8)](https://man.freebsd.org/cgi/man.cgi?pkg-anotate)
- [pkg-shell(8)](https://man.freebsd.org/cgi/man.cgi?pkg-shell)
- [pkg-stats(8)](https://man.freebsd.org/cgi/man.cgi?pkg-stats)
- [pkg-clean(8)](https://man.freebsd.org/cgi/man.cgi?pkg-clean)
- [pkg-config(8)](https://man.freebsd.org/cgi/man.cgi?pkg-config)
- [pkg-create(8)](https://man.freebsd.org/cgi/man.cgi?pkg-create)
- [pkg-fetch(8)](https://man.freebsd.org/cgi/man.cgi?pkg-fetch)
- [pkg-register(8)](https://man.freebsd.org/cgi/man.cgi?pkg-register)
- [pkg-repo(8)](https://man.freebsd.org/cgi/man.cgi?pkg-repo)
- [pkg-shlib(8)](https://man.freebsd.org/cgi/man.cgi?pkg-shlib)
- [pkg-ssh(8)](https://man.freebsd.org/cgi/man.cgi?pkg-ssh)
- [pkg-triggers(8)](https://man.freebsd.org/cgi/man.cgi?pkg-triggers)
- [pkg-repository(5)](https://man.freebsd.org/cgi/man.cgi?pkg-repository)
- [FreeBSD Ports Flavors](https://www.slideshare.net/YuichiroNaito/freebsd-ports-flavors)
- [FreeBSD Porter's Handbook - 7. Flavors](https://docs.freebsd.org/en/books/porters-handbook/flavors/)
- [FreeBSD Porter's Handbook - 5.2.2. Versions, DISTVERSION or PORTVERSION](https://docs.freebsd.org/en/books/porters-handbook/makefiles/#makefile-versions)
- [FreeBSD Porter's Handbook - 13. pkg-\* files](https://docs.freebsd.org/ja/books/porters-handbook/pkg-files/)
- [FreeBSD pkg コマンドチート](https://qiita.com/taku39@github/items/c29a47d5ac07492d4857)
- [【FreeBSD】pkg で 普段使 うサブコマンド 達](https://hacolab.hatenablog.com/entry/2020/02/16/170000)
- [pkg](https://kaworu.jpn.org/freebsd/pkg)
- [FreeBSD – パッケージソフトのインストールと 削除、アップデートのやり 方](https://blog.it-see.net/it-dokata/freebsd/pkg/)
- [パッケージコマンド 早見表](https://freebsd.seirios.org/doku.php?id=ports:pkg_yum_apt)
- [アプリケーションをインストールする (前編): packages](https://retrotecture.jp/freebsd/app1_packages.html)
- [FreeBSD 13.0 RELEASE - ports・pkg - pkg](https://freebsd.sing.ne.jp/fbsd/1300/03/03.html)
  
