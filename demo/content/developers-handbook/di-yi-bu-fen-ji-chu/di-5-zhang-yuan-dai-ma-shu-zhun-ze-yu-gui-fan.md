+++
title = "第 5 章 源代码树准则与规范"
template = "page.html"
weight = 9
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-yi-bu-fen-ji-chu/di-5-zhang-yuan-dai-ma-shu-zhun-ze-yu-gui-fan.md"
nav_key = "developers-handbook/di-yi-bu-fen-ji-chu/di-5-zhang-yuan-dai-ma-shu-zhun-ze-yu-gui-fan"
edit_path = "di-yi-bu-fen-ji-chu/di-5-zhang-yuan-dai-ma-shu-zhun-ze-yu-gui-fan.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 4 章 本地化和国际化——L10N 和 I18N", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-4-zhang-ben-di-hua-he-guo-ji-hua-l10n-he-i18n.md" }
next = { title = "第 6 章 回归测试与性能测试", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-6-zhang-hui-gui-ce-shi-yu-xing-neng-ce-shi.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 5 章 源代码树准则与规范\n第 5 章 源代码树准则与规范 { 第 5 章 源代码树准则与规范} 本章记录了 FreeBSD 源码树中施行的各种准则与政策。 5.1. 编码风格指南 { 5 1 编码风格指南} 一致的编码风格极其重要，尤其在 FreeBSD 这样的大型项目中更是如此。代码应遵循 style(9) 和 style.Makefile(5) 中描述的 FreeBSD 编码风格。 5.2. Makefile 中的 { 5 2 makefile 中的 maintainer} 如果 FreeBSD src/ 发行版中的某一部分由某个人或某个群体维护，这会通过 src/MAINTAINERS 中的一条记录来告知。Ports Collection 中各个 Port 的维护者，则通过在该 Port 的 Makefile 中添加一行 向外界表明其维护者身份： 技巧 对于仓库的其他部分，或对没有列出维护者的部分，或当你不确定谁是当前活跃的维护者时，不妨看看源码树相关部分近期的提交历史。很多时候维护者并未被明确点名，但过去几年里一直在源码树某一部分积极工作的人，往往也乐于审阅改动。即使文档或源码本身没有特别提及，出于礼貌请人审阅一番，也是十分合理的做法。 维护者的职责如下： 维护者拥有并负责该部分代码。这意味着他或她要修复 bug、回应与该部分代码相关的问题报告，并且在引入软件的情况下，视需要跟踪新版本。 对已指定维\n第 5 章 源代码树准则与规范 {#第-5-章-源代码树准则与规范}\n5.1. 编码风格指南 {#_5-1-编码风格指南}\n5.2. Makefile 中的 `MAINTAINER` {#_5-2-makefile-中的-maintainer}\n5.3. 引入的软件（Contributed Software） {#_5-3-引入的软件-contributed-software}\n5.3.1. Vendor 导入 {#_5-3-1-vendor-导入}\n5.4. 受限文件（Encumbered Files） {#_5-4-受限文件-encumbered-files}\n5.5. 共享库 {#_5-5-共享库}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 5 章 源代码树准则与规范 {#第-5-章-源代码树准则与规范}

本章记录了 FreeBSD 源码树中施行的各种准则与政策。

## 5.1. 编码风格指南 {#_5-1-编码风格指南}

一致的编码风格极其重要，尤其在 FreeBSD 这样的大型项目中更是如此。代码应遵循 [style(9)](https://man.freebsd.org/cgi/man.cgi?query=style&sektion=9&format=html) 和 [style.Makefile(5)](https://man.freebsd.org/cgi/man.cgi?query=style.Makefile&sektion=5&format=html) 中描述的 FreeBSD 编码风格。

## 5.2. Makefile 中的 `MAINTAINER` {#_5-2-makefile-中的-maintainer}

如果 FreeBSD **src/** 发行版中的某一部分由某个人或某个群体维护，这会通过 **src/MAINTAINERS** 中的一条记录来告知。Ports Collection 中各个 Port 的维护者，则通过在该 Port 的 **Makefile** 中添加一行 `MAINTAINER` 向外界表明其维护者身份：

```make,label=make
MAINTAINER= email-addresses
```

>**技巧**
>
> 对于仓库的其他部分，或对没有列出维护者的部分，或当你不确定谁是当前活跃的维护者时，不妨看看源码树相关部分近期的提交历史。很多时候维护者并未被明确点名，但过去几年里一直在源码树某一部分积极工作的人，往往也乐于审阅改动。即使文档或源码本身没有特别提及，出于礼貌请人审阅一番，也是十分合理的做法。

维护者的职责如下：

* 维护者拥有并负责该部分代码。这意味着他或她要修复 bug、回应与该部分代码相关的问题报告，并且在引入软件的情况下，视需要跟踪新版本。
* 对已指定维护者的目录所作的改动，应在提交前送交维护者审阅。只有当维护者在相当长的时间内对多封邮件都不作回应时，才可以在未经维护者审阅的情况下提交。不过，建议你尽可能还是让其他人来审阅这些改动。
* 当然，未经同意就把某人或某个群体加为维护者是不可接受的。另一方面，维护者不必是 committer，也完全可以是一群人。

## 5.3. 引入的软件（Contributed Software） {#_5-3-引入的软件-contributed-software}

FreeBSD 发行版的某些部分，由在 FreeBSD 项目之外积极维护的软件构成。出于历史原因，我们称这类软件为*引入的软件*。例如 LLVM、[zlib(3)](https://man.freebsd.org/cgi/man.cgi?query=zlib&sektion=3&format=html) 和 [awk(1)](https://man.freebsd.org/cgi/man.cgi?query=awk&sektion=1&format=html)。

管理引入软件的公认流程，是创建一个 *vendor 分支*，在其中以干净（不加修改）的方式导入软件，并能以带版本的方式跟踪更新；随后再把 vendor 分支的内容应用到源码树中，可能附带本地改动。FreeBSD 专属的构建胶水代码保存在源码树中，而不放在 vendor 分支里。

视各自的需求与复杂程度，个别软件项目可以经维护者酌情决定而偏离这一流程。更新某个具体引入软件所需的确切步骤，应记录在名为 `FREEBSD-upgrade` 的文件中；例如 [libarchive 的 FREEBSD-upgrade 文件](https://cgit.freebsd.org/src/tree/contrib/libarchive/FREEBSD-upgrade)。

引入软件通常放在源码树的 **contrib/** 子目录下，也有一些例外。仅供内核使用的引入软件位于 **sys/contrib/** 之下。

>**注意**
>
> 由于这会增加日后导入新版本的难度，因此在仍在跟踪 vendor 分支的文件上，*强烈不鼓励* 做次要、琐碎和/或纯粹表面性的改动。

### 5.3.1. Vendor 导入 {#_5-3-1-vendor-导入}

管理引入软件与 vendor 分支的标准流程，在 [提交者指南（Committer's Guide）](https://docs.freebsd.org/en/articles/committers-guide/#vendor-import-git)中有详细说明。

## 5.4. 受限文件（Encumbered Files） {#_5-4-受限文件-encumbered-files}

有时可能确实需要在 FreeBSD 源码树中纳入受限文件。例如，某台设备在能工作之前需要加载一小段我们手里没有源代码的二进制代码，那么这个二进制文件就被称为受限文件。以下政策适用于把受限文件纳入 FreeBSD 源码树的情形。

1. 任何由系统 CPU 解释或执行、且并非源代码形式的文件，都属于受限文件。
2. 任何许可证比 BSD 或 GNU 更严格的文件，都属于受限文件。
3. 含有供硬件使用的可下载二进制数据的文件不属于受限文件，除非第 (1) 或 (2) 条适用于它。
4. 任何受限文件在加入仓库之前，都需要得到[核心团队](https://www.FreeBSD.org/administration/#t-core)的特别批准。
5. 受限文件放在 **src/contrib** 或 **src/sys/contrib** 中。
6. 整个模块应保持在一起。除非与非受限代码存在代码共享，否则拆分它没有意义。
7. 过去二进制文件通常经过 uuencode 编码，并命名为 **arch/filename.o.uu**。如今已无此必要，二进制文件可以保持原样加入仓库。
8. 内核文件：
   1. 应始终在 **conf/files.\*** 中被引用（以简化构建）。
   2. 应始终列入 **LINT**，但[核心团队](https://www.FreeBSD.org/administration/#t-core)会逐案决定它是否应被注释掉。当然，核心团队日后也可以改变主意。
   3. 它是否进入发行版，由 *Release Engineer* 决定。

9. 用户态文件：
   1. 代码是否应成为已安装的基础系统的一部分，由[核心团队](https://www.FreeBSD.org/administration/#t-core)决定。
   2. 它是否进入发行版，由 [Release Engineering](https://www.FreeBSD.org/administration/#t-re) 决定。

## 5.5. 共享库 {#_5-5-共享库}

如果你正在为一个原本不提供共享库支持的 Port 或其他软件添加共享库支持，那么版本号应遵循以下规则。一般而言，最终的版本号与软件的发行版本毫无关系。

对于 Port：

* 优先使用上游已经选定的版本号
* 如果上游提供了符号版本控制（symbol versioning），请确保我们使用他们的脚本

对于基础系统：

* 库版本从 1 开始
* 强烈建议为新库添加符号版本控制
* 如果存在不兼容的改动，应通过符号版本控制来处理，同时保持向后的 ABI 兼容性
* 如果做不到这一点，或者该库不使用符号版本控制，那就提升库的版本号
* 在考虑为采用符号版本控制的库提升版本号之前，务必先与 Release Engineering 团队商议，并说明为何这项改动如此重要，以至于应当被允许，尽管它会破坏 ABI

例如，新增函数以及不改变接口的 bug 修复没有问题，而删除函数、改变函数调用语法之类的改动，则要么应当提供向后兼容的符号，要么将迫使主版本号变更。

处理库的版本编号是作出改动的提交者的职责。

ELF 动态链接器会逐字匹配库名。一种流行的惯例是把库版本写成 `libexample.so.x.y` 的形式，其中 x 是主版本号，y 是次版本号。常见的做法是把库的 soname（ELF 的 `DT_SONAME` 标签）设为 `libexample.so.x`，并在安装最新次版本 y 的库时，创建符号链接 `libexample.so.x->libexample.so.x.y` 和 `libexample.so->libexample.so.x`。这样，由于在指定 `-lexample` 命令行选项时静态链接器会搜索 `libexample.so`，与 libexample 链接的目标就会获得对正确库的依赖。几乎所有流行的构建系统都会自动采用这一方案。
