+++
title = "在个人计算机上实现 UFS 日志功能"
template = "page.html"
weight = 23
date = 2026-12-15T22:15:03+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/zai-tai-ji-shang-shi-xian-ufs-ri-zhi-gong-neng.md"
nav_key = "project-articles/zai-tai-ji-shang-shi-xian-ufs-ri-zhi-gong-neng"
edit_path = "zai-tai-ji-shang-shi-xian-ufs-ri-zhi-gong-neng.md"
updated = "2026-12-15T22:15:03+08:00"
prev = { title = "如何从 FreeBSD-questions 邮件列表中获得最佳结果", path = "@/project-articles/ru-he-cong-freebsdquestions-you-jian-lie-biao-zhong-huo-de-zui-jia-jie-guo.md" }
next = { title = "对 FreeBSD 中 IPsec 功能的独立验证", path = "@/project-articles/dui-freebsd-zhong-ipsec-gong-neng-de-du-li-yan-zheng.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "在个人计算机上实现 UFS 日志功能\n在个人计算机上实现 UFS 日志功能 { 在个人计算机上实现 ufs 日志功能} 原文：Implementing UFS Journaling on a Desktop PC 摘要 { 摘要} 日志文件系统借助日志记录文件系统的更新，在系统崩溃或断电时保持一致性。文件因改动尚未写入而丢失的情况仍可能发生，但日志功能大幅降低了非正常关机导致文件系统损坏的风险，并显著缩短恢复时间。FreeBSD 使用的 UFS 文件系统并未把日志作为磁盘上的固有特性实现，但 FreeBSD 通过文件系统层面的机制（带日志的软更新）以及 GEOM 框架（ ）提供日志支持。本文介绍可用的 UFS 日志机制，并说明它们在现代 FreeBSD 系统上的适用场合。 本文内容已针对 FreeBSD 13 至 15 审阅并更新。 1. 引言 { 1 引言} 专业服务器通常有较好的防护，可免受意外关机影响；而普通台式机则完全受制于断电、误操作的重启以及其他与用户相关的意外，它们会造成非正常关机，并把文件系统留在不一致状态。传统做法是运行 ，在大型文件系统上这可能耗时相当长。少数情况下，文件系统损坏会严重到需要人工介入，且可能丢失数据。 FreeBSD 为 UFS 文件系统提供两种不同的日志机制： 带日志的软更新 GEOM 日志（ ） 两者工作在系统的不同层次，性能与语义特性也各不相同。 重要 对大多数现代 FreeB\n在个人计算机上实现 UFS 日志功能 {#在个人计算机上实现-ufs-日志功能}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 理解 FreeBSD 中的日志功能 {#_2-理解-freebsd-中的日志功能}\n2.1. 带日志的软更新（推荐） {#_2-1-带日志的软更新-推荐}\n2.2. GEOM 日志（`gjournal`） {#_2-2-geom-日志-gjournal}\n3. 选择合适的日志方式 {#_3-选择合适的日志方式}\n4. 使用带日志的软更新 {#_4-使用带日志的软更新}\n4.1. 概述 {#_4-1-概述}\n4.2. 在已有文件系统上启用日志 {#_4-2-在已有文件系统上启用日志}\numount /usr\ntunefs -n enable -j enable /dev/ada0p2\nmount /usr\n4.3. 日志的存储与大小 {#_4-3-日志的存储与大小}\ntunefs -S 64000000 /dev/ada0p2\n4.4. 检查带日志的软更新 {#_4-4-检查带日志的软更新}\ntunefs -p /dev/ada0p2 | grep -i journal\ndumpfs /dev/ada0p2 | grep -i journal\n4.5. 文件系统检查与维护 {#_4-5-文件系统检查与维护}\n5. 使用 GEOM 日志（进阶） {#_5-使用-geom-日志-进阶}\n5.1. 概述 {#_5-1-概述}\n5.2. 安装 FreeBSD 期间的步骤 {#_5-2-安装-freebsd-期间的步骤}\n5.2.1. 为日志预留空间 {#_5-2-1-为日志预留空间}\n5.2.2. 分区策略 {#_5-2-2-分区策略}\n5.2.3. 日志容量的考量 {#_5-2-3-日志容量的考量}\n5.2.4. 完成安装 {#_5-2-4-完成安装}\n5.2.5. 安装后的首次启动 {#_5-2-5-安装后的首次启动}\n5.3. 配置日志 {#_5-3-配置日志}\n5.3.1. 在已有文件系统上启用 GEOM 日志 {#_5-3-1-在已有文件系统上启用-geom-日志}\nshutdown now\numount /usr /var\ngjournal load\ngjournal label ada0p3 ada0p5\ngjournal label ada0p2 ada0p4\ntunefs -J enable -n disable -j disable /dev/ada0p3.journal\ntunefs -J enable -n disable -j disable /dev/ada0p2.journal\nmount -o async /dev/ada0p2.journal /var\nrm /var/.sujournal\nmount -o async /dev/ada0p3.journal /usr\nrm /usr/.sujournal\nshutdown -r now\ndmesg | grep GEOM_JOURNAL\n5.3.2. 在新建分区上启用 GEOM 日志 {#_5-3-2-在新建分区上启用-geom-日志}\ngjournal label /dev/ada1p1\ngjournal label -s 2G /dev/ada1p1\nnewfs -J /dev/ada1p1.journal\ntunefs -n disable -j disable /dev/ada1p1.journal\nmount /dev/ada1p1.journal /data\n5.3.2.1. 使用说明 {#_5-3-2-1-使用说明}\n5.4. 把日志功能编入自定义内核 {#_5-4-把日志功能编入自定义内核}\n5.5. 检查 GEOM 日志 {#_5-5-检查-geom-日志}\ngjournal list\ngjournal status\ngeom -t\ndumpfs /dev/ada0p2.journal | grep -i journal\n6. 日志功能故障排查 {#_6-日志功能故障排查}\n6.1. 磁盘活动频繁时出现内核恐慌，这与 GEOM 日志有关吗？ {#_6-1-磁盘活动频繁时出现内核恐慌-这与-geom-日志有关吗}\n6.2. 配置时出了差错，现在无法正常启动，还能补救吗？ {#_6-2-配置时出了差错-现在无法正常启动-还能补救吗}\ncat /boot/loader.conf\ngjournal load\nmount -a\nexit\n6.3. 能否撤销日志功能，回到使用软更新的普通文件系统？ {#_6-3-能否撤销日志功能-回到使用软更新的普通文件系统}\nshutdown now\numount /usr /var\ngjournal sync\ngjournal stop ada0p2.journal\ngjournal stop ada0p3.journal\ngjournal unload\nshutdown -r now\ngjournal clear ada0p2\ngjournal clear ada0p3\ngjournal clear ada0p4\ngjournal clear ada0p5\ntunefs -J disable -n enable -j enable ada0p2\ntunefs -J disable -n enable -j enable ada0p3\nmount -o rw /dev/ada0p2 /var\nmount -o rw /dev/ada0p3 /usr\n6.4. 如何临时在不启用 GEOM 日志的情况下启动？ {#_6-4-如何临时在不启用-geom-日志的情况下启动}\n6.5. GEOM 日志创建之后还能调整容量吗？ {#_6-5-geom-日志创建之后还能调整容量吗}\n6.6. 非正常关机或断电之后会发生什么？ {#_6-6-非正常关机或断电之后会发生什么}\n6.7. GEOM 日志与 fsck 如何相互作用？ {#_6-7-geom-日志与-fsck-如何相互作用}\n6.8. 为何在单用户模式下 `gjournal clear` 仍报“Operation not permitted”？ {#_6-8-为何在单用户模式下-gjournal-clear-仍报-operation-not-permitted}\n6.9. GEOM 日志能否用于根文件系统？ {#_6-9-geom-日志能否用于根文件系统}\n6.10. 使用 GEOM 日志对性能有何影响？ {#_6-10-使用-geom-日志对性能有何影响}\n6.11. GEOM 日志能否与其他 GEOM 类一起使用？ {#_6-11-geom-日志能否与其他-geom-类一起使用}\n6.12. GEOM 日志与软更新能同时启用吗？ {#_6-12-geom-日志与软更新能同时启用吗}\n6.13. 软更新与带日志的软更新有何区别？ {#_6-13-软更新与带日志的软更新有何区别}\n7. 延伸阅读 {#_7-延伸阅读}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 在个人计算机上实现 UFS 日志功能 {#在个人计算机上实现-ufs-日志功能}

- 原文：[Implementing UFS Journaling on a Desktop PC](https://docs.freebsd.org/en/articles/gjournal-desktop/)

## 摘要 {#摘要}

日志文件系统借助日志记录文件系统的更新，在系统崩溃或断电时保持一致性。文件因改动尚未写入而丢失的情况仍可能发生，但日志功能大幅降低了非正常关机导致文件系统损坏的风险，并显著缩短恢复时间。FreeBSD 使用的 UFS 文件系统并未把日志作为磁盘上的固有特性实现，但 FreeBSD 通过文件系统层面的机制（带日志的软更新）以及 GEOM 框架（`gjournal`）提供日志支持。本文介绍可用的 UFS 日志机制，并说明它们在现代 FreeBSD 系统上的适用场合。

*本文内容已针对 FreeBSD 13 至 15 审阅并更新。*

## 1. 引言 {#_1-引言}

专业服务器通常有较好的防护，可免受意外关机影响；而普通台式机则完全受制于断电、误操作的重启以及其他与用户相关的意外，它们会造成非正常关机，并把文件系统留在不一致状态。传统做法是运行 `fsck`，在大型文件系统上这可能耗时相当长。少数情况下，文件系统损坏会严重到需要人工介入，且可能丢失数据。

FreeBSD 为 UFS 文件系统提供两种不同的日志机制：

- 带日志的软更新
- GEOM 日志（`gjournal`）

两者工作在系统的不同层次，性能与语义特性也各不相同。

> **重要**
>
>对大多数现代 FreeBSD 系统，包括台式机与通用服务器，推荐方案都是**带日志的软更新**。
>
>GEOM 日志是遗留且专用的机制，仅在确实需要其特有语义时使用。

本文解释这两种机制、它们的差异以及现代环境下的正确用法。

阅读本文，你将了解：

- FreeBSD 中 UFS 文件系统可用的日志机制，以及它们的区别。
- 何时使用文件系统层面的软更新日志，何时可考虑 GEOM 日志。
- 如何在已有的 UFS 文件系统上启用或停用软更新日志。
- 如何在新分区或已有分区上配置 GEOM 日志，包括所需的内核支持与日志容量的考量。
- 挂载已启用日志的文件系统需要哪些配置改动，以及日志功能如何影响系统行为。
- 如何诊断并解决 UFS 日志相关的常见问题。

阅读本文之前，你应当：

- 了解 UNIX® 与 FreeBSD 的基本概念。
- 熟悉用 bsdinstall 安装 FreeBSD 的流程。
- 具备磁盘分区与文件系统的基本知识，包括 gpart(8)、newfs(8)、mount(8) 等工具。

> **警告**
>
>本文部分操作涉及修改文件系统或磁盘配置，可能需要卸载文件系统或改动磁盘上的元数据。在生产系统上执行这类操作之前，请确保所有重要数据都有可靠的**备份**。
>
>启用文件系统层面的软更新日志通常安全，且不需要重新分区。而配置 GEOM 日志涉及底层磁盘操作，只应由完全理解其影响的有经验管理员尝试。

## 2. 理解 FreeBSD 中的日志功能 {#_2-理解-freebsd-中的日志功能}

### 2.1. 带日志的软更新（推荐） {#_2-1-带日志的软更新-推荐}

软更新是 FreeBSD 中默认的 UFS 一致性机制。与日志结合后，它在文件系统内部提供**元数据日志**。

带日志的软更新有以下优点：

- 崩溃恢复极快（通常只需数秒）
- 保留 `sync(2)` 与 `fsync(2)` 的正常语义
- 不需要额外分区或 GEOM 层
- 配置与维护简单

`tunefs(8)` 手册页中的说明：

> 启用日志后，`fsck_ffs(8)` 在崩溃后清理文件系统的耗时，可从数分钟乃至数小时缩短到数秒。

该机制适用于几乎所有基于 UFS 的系统，是默认推荐。

### 2.2. GEOM 日志（`gjournal`） {#_2-2-geom-日志-gjournal}

GEOM 日志工作在块层，位于文件系统之下。它记录所有块写入，**既包括元数据，也包括文件数据**。

GEOM 日志的主要特征：

- 以 GEOM 类（`geom_journal`）实现
- 记录全部块 I/O，而不只是元数据
- 需要 UFS 通过 `-J` 标志显式配合
- 会停用软更新
- 改变 `sync(2)` 与 `fsync(2)` 的语义

> **警告**
>
>在 GEOM 日志文件系统上，`sync(2)` 与 `fsync(2)` 不保证数据已提交到稳定存储。要确保持久化，必须使用 `gjournal sync`。

由于上述差异，GEOM 日志不推荐用于通用台式机或服务器。

## 3. 选择合适的日志方式 {#_3-选择合适的日志方式}

下表汇总了推荐的用法：

| 使用场景 | 推荐机制 |
| -------- | -------- |
| 台式机或笔记本系统 | 带日志的软更新 |
| 通用服务器 | 带日志的软更新 |
| 遗留 UFS 系统 | 带日志的软更新 |
| 与文件系统无关的日志需求 | GEOM 日志 |
| 专用的块级日志需求 | GEOM 日志 |

## 4. 使用带日志的软更新 {#_4-使用带日志的软更新}

带日志的软更新为 UFS 提供文件系统层面的日志。该机制在维护文件系统一致性的同时，保留软更新的分配与写入排序优化。与 GEOM 日志不同，它不需要独立的日志设备或分区。

### 4.1. 概述 {#_4-1-概述}

带日志的软更新把文件系统元数据的改动记录在文件系统内部的一份日志里，该日志以隐藏文件 **.sujournal** 的形式存放在文件系统根目录。发生崩溃或断电时，尚未完成的元数据操作会从日志中重放，使文件系统无需完整的一致性检查即可快速挂载。

这种日志只作用于文件系统元数据，文件数据的完整性仍由应用负责。

### 4.2. 在已有文件系统上启用日志 {#_4-2-在已有文件系统上启用日志}

改动日志设置之前，文件系统必须处于卸载状态或只读挂载状态。

```sh,label=sh
# umount /usr
# tunefs -n enable -j enable /dev/ada0p2
# mount /usr
```

此外无需其他配置，可使用标准的挂载选项。

### 4.3. 日志的存储与大小 {#_4-3-日志的存储与大小}

启用日志时会自动选取默认的日志容量。多数情况下默认容量已经够用，无需调整。

如有必要，可用 `tunefs(8)` 的 `-S` 选项显式指定以字节计的日志容量：

```sh,label=sh
# tunefs -S 64000000 /dev/ada0p2
```

日志容量极少需要调优，只有元数据更新极为频繁的文件系统才值得考虑。

### 4.4. 检查带日志的软更新 {#_4-4-检查带日志的软更新}

使用软更新的 UFS 文件系统，其日志状态可用 `tunefs(8)` 或 `dumpfs(8)` 核实。

要显示当前的文件系统设置，执行：

```sh,label=sh
# tunefs -p /dev/ada0p2 | grep -i journal
tunefs: soft updates journaling: (-j)   enabled
tunefs: gjournal: (-J)                  disabled
```

在输出中留意以下指标：

- 软更新已启用
- 软更新日志已启用

也可以用 `dumpfs(8)` 查看文件系统超级块：

```sh,label=sh
# dumpfs /dev/ada0p2 | grep -i journal
flags   soft-updates+journal
```

这些命令都是只读的，不会改动文件系统状态。

### 4.5. 文件系统检查与维护 {#_4-5-文件系统检查与维护}

日志大幅缩短崩溃后的恢复时间，但并未取消定期完整检查的必要性。

- 日志保证一致性，不保证正确性
- 介质错误无法由日志修复
- 仍应安排定期 `fsck`
- 可在活跃文件系统上使用后台 `fsck`

## 5. 使用 GEOM 日志（进阶） {#_5-使用-geom-日志-进阶}

> **警告**
>
>本节面向理解块级日志含义、并清楚同步语义已被改变的高级用户。

### 5.1. 概述 {#_5-1-概述}

该功能通过把 **geom_journal.ko** 模块加载进内核（或编入自定义内核），再用 `gjournal` 命令配置文件系统来启用。一般来说，你会希望为 **/usr** 这类大型文件系统启用日志，但如后文所述，需要预留一些空闲磁盘空间。

GEOM 日志由 `geom_journal` 内核模块实现，用 `gjournal(8)` 工具配置。它在文件系统层之下提供块级日志，并要求 UFS 显式配合。

使用 GEOM 日志时，需要一部分磁盘空间来存放日志本身。存放文件系统数据的提供者称为**数据提供者**，存放日志的提供者称为**日志提供者**。

为已有的（非空）文件系统启用日志时，数据提供者与日志提供者必须是分开的。为新建的空文件系统启用日志时，可以用单个提供者同时存放数据与日志信息。两种情况下，`gjournal(8)` 都把数据提供者与日志提供者组合成一个新的带日志的提供者，再由文件系统挂载。例如：

- `/usr` 文件系统位于 `/dev/ada0p2`，且已存有数据。
- 另行划出一个分区 `/dev/ada0p4` 存放日志。
- 配置 GEOM 日志后，生成新的提供者 `/dev/ada0p2.journal`。该带日志的提供者以 `/dev/ada0p2` 为数据提供者、`/dev/ada0p4` 为日志提供者组合而成，后续所有文件系统操作都通过它进行。

日志所需的磁盘空间主要取决于文件系统的写入负载，而不取决于数据提供者的大小。存在持续写入或突发写入的系统需要更大的日志，以避免频繁切换日志或写入被限流。

`gjournal(8)` 手册页的说明：

- 日志默认容量为 1 GB。
- 推荐的日志最小容量为已安装物理内存的两倍。
- 日志容量应依据预期写入负载选择，而不是依据文件系统大小。

日志容量不足时，重负载写入下可能出现性能下降或被迫切换日志。

关于日志功能的更多信息，请阅读 [gjournal(8)](https://man.freebsd.org/cgi/man.cgi?query=gjournal&sektion=8&format=html) 手册页。

### 5.2. 安装 FreeBSD 期间的步骤 {#_5-2-安装-freebsd-期间的步骤}

本节介绍为准备使用 GEOM 日志的系统所做的可选安装期准备。目标是为稍后关联到 `/usr` 与 `/var` 文件系统的日志提供者预留磁盘空间。

#### 5.2.1. 为日志预留空间 {#_5-2-1-为日志预留空间}

在只有一块磁盘的典型系统上，操作系统、已安装的软件与用户数据都位于同一设备。FreeBSD 安装程序的默认自动分区会把大部分可用空间分给 `/usr`，`/var` 与其他挂载点则较小。

默认情况下，安装程序会把全部可用磁盘空间分配给文件系统，不留未用空间。若计划为已有的（非空）文件系统启用 GEOM 日志，就必须额外预留磁盘空间来存放日志提供者。每个要启用日志的文件系统都需要自己的日志提供者。

由于 `/usr` 通常占用磁盘的最大部分，稍微缩减它来腾出日志提供者的空间，通常最实际。

在本例中，`/usr` 与 `/var` 都计划启用 GEOM 日志。

#### 5.2.2. 分区策略 {#_5-2-2-分区策略}

安装时使用安装程序提供的手动分区模式。为 `/` 创建任意受支持的文件系统类型，为 `/usr` 与 `/var` 创建标准的 UFS 分区，但缩减 `/usr` 的容量，在磁盘末端留出足够的未分配空间。

在剩余的未分配空间中，再创建两个仅用作日志提供者的分区：

- 一个分区用于 `/usr` 的日志
- 一个分区用于 `/var` 的日志

这些分区不得分配挂载点，也不得用作交换空间。安装完成之前它们保持闲置，直到用 `gjournal(8)` 显式关联到对应的数据提供者。

典型的布局可能如下：

| 提供者 | 用途 | 说明 |
| ------ | ---- | ---- |
| /dev/ada0p2 | /var | UFS 文件系统（数据提供者） |
| /dev/ada0p3 | /usr | UFS 文件系统（数据提供者） |
| /dev/ada0p4 | /var 的日志 | 未格式化、未使用的分区 |
| /dev/ada0p5 | /usr 的日志 | 未格式化、未使用的分区 |

具体的设备名会随磁盘布局与分区方案而变化。强烈建议在安装期间记录提供者名称，配置日志时要用到。

#### 5.2.3. 日志容量的考量 {#_5-2-3-日志容量的考量}

日志容量取决于预期的写入负载，而非文件系统大小。对通用系统而言，1~2 GB 的日志通常够用；存在持续写入或突发写入的系统可能需要更大的日志。

安装时应保守地分配日志空间，因为事后调整分区容量可能需要额外的停机时间。

#### 5.2.4. 完成安装 {#_5-2-4-完成安装}

预留好所需分区后，按常规流程完成 FreeBSD 安装。建议把第三方软件的安装与额外的系统配置推迟到 GEOM 日志配置完毕之后。

此时系统仍以标准 UFS 文件系统启动，预留的日志分区在显式启用日志之前保持闲置。

#### 5.2.5. 安装后的首次启动 {#_5-2-5-安装后的首次启动}

首次启动成功后，无需立即改动配置。应先确认系统能正常启动并运行，再继续后续操作。

确认基本系统可用之后，接下来的步骤是：

- 加载或启用 GEOM 日志支持
- 把日志提供者关联到对应的数据提供者
- 修改 `/etc/fstab` 以挂载带日志的设备

这些步骤见下一节。

### 5.3. 配置日志 {#_5-3-配置日志}

#### 5.3.1. 在已有文件系统上启用 GEOM 日志 {#_5-3-1-在已有文件系统上启用-geom-日志}

本节介绍如何使用安装期间准备的分区，为 `/usr` 与 `/var` 文件系统启用 GEOM 日志。

所需日志提供者预留完毕即可配置 GEOM 日志。由于待启用日志的文件系统不得处于挂载状态，系统必须切换到单用户模式。

以 `root` 登录后执行：

```sh,label=sh
# shutdown now
```

按 `Enter` 键取得 root shell，然后卸载将要启用日志的文件系统。本例中为 `/usr` 与 `/var`：

```sh,label=sh
# umount /usr /var
```

加载 GEOM 日志内核模块：

```sh,label=sh
# gjournal load
```

接着把每个数据提供者与对应的日志提供者关联起来。用你记录的信息确定哪个分区用作哪个日志。

本例中：

- `/usr` 位于 `/dev/ada0p3`，其日志提供者为 `/dev/ada0p5`
- `/var` 位于 `/dev/ada0p2`，其日志提供者为 `/dev/ada0p4`

用 `gjournal(8)` 创建带日志的提供者：

```sh,label=sh
# gjournal label ada0p3 ada0p5
GEOM_JOURNAL: Journal 2948326772: ada0p5 contains journal.
GEOM_JOURNAL: Journal 2948326772: ada0p3 contains data.
GEOM_JOURNAL: Journal ada0p3 clean.

# gjournal label ada0p2 ada0p4
GEOM_JOURNAL: Journal 3193218002: ada0p4 contains journal.
GEOM_JOURNAL: Journal 3193218002: ada0p2 contains data.
GEOM_JOURNAL: Journal ada0p2 clean.
```

> **注意**
>
>若 `gjournal` 报告提供者的最后一个扇区正在使用，命令会失败。对刚创建或尚未使用的分区，可以加 `-f` 标志强制初始化后重试：
>
>```sh
># gjournal label -f /dev/ada0p2 /dev/ada0p4
>```

标记完成后，产生两个新的带日志的提供者：

- `/dev/ada0p3.journal` 对应 `/usr`
- `/dev/ada0p2.journal` 对应 `/var`

挂载文件系统时，将用这些设备替代原来的数据提供者。

不过挂载之前，必须先为它们设置日志标志并清除软更新标志：

```sh,label=sh
# tunefs -J enable -n disable -j disable /dev/ada0p3.journal
tunefs: soft updates journaling cleared but soft updates still set
tunefs: remove .sujournal to reclaim space
tunefs: gjournal set
tunefs: soft updates cleared

# tunefs -J enable -n disable -j disable /dev/ada0p2.journal
tunefs: soft updates journaling cleared but soft updates still set
tunefs: remove .sujournal to reclaim space
tunefs: gjournal set
tunefs: soft updates cleared
```

现在把新设备分别手动挂载到原位置，验证工作是否正常（注意此时可以使用 `async` 挂载选项），并删除 **.sujournal** 以回收空间：

```sh,label=sh
# mount -o async /dev/ada0p2.journal /var
# rm /var/.sujournal
# mount -o async /dev/ada0p3.journal /usr
# rm /usr/.sujournal
```

编辑 **/etc/fstab**，更新 **/usr** 与 **/var** 的条目：

```ini,label=ini
/dev/ada0p3.journal    /usr    ufs     rw,async      2       2
/dev/ada0p2.journal    /var    ufs     rw,async      2       2
```

> **警告**
>
>务必确认上述条目正确，否则重启后将无法正常启动！

最后编辑 **/boot/loader.conf**，加入下面一行，使 [gjournal(8)](https://man.freebsd.org/cgi/man.cgi?query=gjournal&sektion=8&format=html) 模块在每次启动时加载：

```ini,label=ini
geom_journal_load="YES"
```

恭喜！系统现已启用日志。你可以输入 `exit` 返回多用户模式，也可以重启以验证配置（推荐）。

```sh,label=sh
# shutdown -r now
```

启动过程中会看到类似下面的消息：

```sh,label=sh
# dmesg | grep GEOM_JOURNAL
GEOM_JOURNAL: Journal 2948326772: ada0p4 contains journal.
GEOM_JOURNAL: Journal 3193218002: ada0p5 contains journal.
GEOM_JOURNAL: Journal 2948326772: ada0p2 contains data.
GEOM_JOURNAL: Journal ada0p2 clean.
GEOM_JOURNAL: Journal 3193218002: ada0p3 contains data.
GEOM_JOURNAL: Journal ada0p3 clean.
```

非正常关机之后，消息会略有不同，例如：

```sh,label=sh
GEOM_JOURNAL: Journal ada0p2 consistent.
```

这通常表示 [gjournal(8)](https://man.freebsd.org/cgi/man.cgi?query=gjournal&sektion=8&format=html) 利用日志提供者中的信息把文件系统恢复到了一致状态。

#### 5.3.2. 在新建分区上启用 GEOM 日志 {#_5-3-2-在新建分区上启用-geom-日志}

为已经存有数据的文件系统启用 GEOM 日志时，需要上述流程。而为新建的空分区启用日志时，过程更简单，因为数据提供者与日志提供者可以位于同一分区之内。

这种做法通常用于新磁盘，或尚未用文件系统格式化的新分区。

对已存有数据的分区而言上述流程是必需的，而为一个空分区启用日志则要简单一些，因为数据提供者与日志提供者可以存放在同一分区。例如，假设新装了一块磁盘并创建了新分区 **/dev/ada1p1**，创建日志只需：

```sh,label=sh
# gjournal label /dev/ada1p1
```

日志容量默认为 1 GB，可用 `-s` 选项调整。取值可以按字节给出，也可以附加 `K`、`M`、`G` 分别表示千字节、兆字节、吉字节。注意 `gjournal` 不允许创建小得不合适的日志。

例如，要创建 2 GB 的日志，可执行：

```sh,label=sh
# gjournal label -s 2G /dev/ada1p1
```

随后即可在新分区上初始化 UFS 文件系统：对 `.journal` 设备用 `newfs(8)` 启用日志，再用 `tunefs(8)` 停用软更新：

```sh,label=sh
# newfs -J /dev/ada1p1.journal
# tunefs -n disable -j disable /dev/ada1p1.journal
```

文件系统创建完成后即可正常挂载。例如挂载到 `/data`：

```sh,label=sh
# mount /dev/ada1p1.journal /data
```

要让文件系统在启动时自动挂载，在 **/etc/fstab** 中加入一条记录：

```ini,label=ini
/dev/ada1p1.journal    /data   ufs     rw,async      2       2
```

##### 5.3.2.1. 使用说明 {#_5-3-2-1-使用说明}

用单个提供者同时存放数据与日志时：

- 标记之前分区必须是空的
- 日志空间从该分区内部划出
- 文件系统的可用容量会因日志占用的空间而减少

### 5.4. 把日志功能编入自定义内核 {#_5-4-把日志功能编入自定义内核}

如果不想以模块方式加载 `geom_journal`，可以把它的功能直接编入内核。编辑自定义内核配置文件，确保包含下面两行：

```ini,label=ini
options UFS_GJOURNAL

options GEOM_JOURNAL
```

其中 `UFS_GJOURNAL` 已包含于 GENERIC，`GEOM_JOURNAL` 需要你自行添加。

随后按 [FreeBSD 手册中的说明](https://docs.freebsd.org/en/books/handbook/kernelconfig/)重新编译并安装内核。

若此前使用过 **/boot/loader.conf** 中的加载条目，别忘了把相关条目删除。

### 5.5. 检查 GEOM 日志 {#_5-5-检查-geom-日志}

查看活跃的 GEOM 提供者即可核实 GEOM 日志的状态。

要列出所有活跃的 GEOM 日志设备，执行：

```sh,label=sh
# gjournal list
```

或查看日志状态摘要：

```sh,label=sh
# gjournal status
```

带日志的文件系统以 `.journal` 结尾的设备名标识。这些提供者的存在说明 GEOM 日志正在生效。

要获取 GEOM 设备堆叠的更多信息，可执行：

```sh,label=sh
# geom -t
```

也可以用 `dumpfs(8)` 查看文件系统超级块：

```sh,label=sh
# dumpfs /dev/ada0p2.journal | grep -i journal
flags   gjournal
```

## 6. 日志功能故障排查 {#_6-日志功能故障排查}

本节讨论与日志功能相关的常见问题。

### 6.1. 磁盘活动频繁时出现内核恐慌，这与 GEOM 日志有关吗？ {#_6-1-磁盘活动频繁时出现内核恐慌-这与-geom-日志有关吗}

在现代 FreeBSD 系统上，单纯由日志容量不足引起的 GEOM 内核恐慌很罕见。

在持续或突发重负载写入下，日志容量不足通常只会导致写入限流，或在日志刷入数据提供者期间出现短暂的 I/O 停滞。只有在异常情况下才可能发生内核恐慌，通常是叠加了 I/O 错误、资源耗尽等其他问题，继续运行会危及文件系统完整性时。

若在重负载写入期间观察到内核恐慌，建议增大受影响文件系统的日志提供者容量。

### 6.2. 配置时出了差错，现在无法正常启动，还能补救吗？ {#_6-2-配置时出了差错-现在无法正常启动-还能补救吗}

要么是 **/boot/loader.conf** 中的条目遗漏或拼错，要么是 **/etc/fstab** 中存在错误。这两类问题通常都好解决。系统启动过程中，当引导停住并提示进入单用户模式时（例如挂载失败或 `fsck` 报错之后），按 `Enter` 键进入默认的单用户 shell，然后排查问题根源：

```sh,label=sh
# cat /boot/loader.conf
```

确认存在下面这一行且拼写正确：

```ini,label=ini
geom_journal_load="YES"
```

若 `geom_journal_load` 条目缺失或拼错，带日志的设备永远不会被创建。此时手动加载模块、挂载所有分区，然后继续多用户启动：

```sh,label=sh
# gjournal load

GEOM_JOURNAL: Journal 2948326772: ada0p4 contains journal.
GEOM_JOURNAL: Journal 3193218002: ada0p5 contains journal.
GEOM_JOURNAL: Journal 2948326772: ada0p2 contains data.
GEOM_JOURNAL: Journal ada0p2 clean.
GEOM_JOURNAL: Journal 3193218002: ada0p3 contains data.
GEOM_JOURNAL: Journal ada0p3 clean.

# mount -a
# exit
(boot continues)
```

反之，若该条目正确，就检查 **/etc/fstab**，多半能找到拼错或缺失的条目。这种情况需要手动挂载其余分区，再继续多用户启动。

### 6.3. 能否撤销日志功能，回到使用软更新的普通文件系统？ {#_6-3-能否撤销日志功能-回到使用软更新的普通文件系统}

当然可以。按下面的流程反向执行上述改动即可。此前为日志提供者创建的分区，之后可以另作他用。

以 `root` 登录并切换到单用户模式：

```sh,label=sh
# shutdown now
```

卸载带日志的分区：

```sh,label=sh
# umount /usr /var
```

同步日志：

```sh,label=sh
# gjournal sync
```

停止日志提供者：

```sh,label=sh
# gjournal stop ada0p2.journal
# gjournal stop ada0p3.journal
```

下一步应在卸载 `gjournal` 内核模块后执行。若以下命令失败：

```sh,label=sh
# gjournal unload
```

请确认 **/boot/loader.conf** 中存在下面这一行且拼写正确：

```ini,label=ini
geom_journal_load="NO"
```

在不加载 `gjournal` 内核模块的情况下重启计算机：

```sh,label=sh
# shutdown -r now
```

再次进入单用户模式，清除所有涉及的设备上的日志元数据：

```sh,label=sh
# gjournal clear ada0p2
# gjournal clear ada0p3
# gjournal clear ada0p4
# gjournal clear ada0p5
```

清除文件系统的日志标志，恢复软更新标志：

```sh,label=sh
# tunefs -J disable -n enable -j enable ada0p2
tunefs: soft updates journaling set
tunefs: gjournal cleared
tunefs: soft updates set

# tunefs -J disable -n enable -j enable ada0p3
tunefs: soft updates journaling set
tunefs: gjournal cleared
tunefs: soft updates set
```

手动重新挂载原来的设备：

```sh,label=sh
# mount -o rw /dev/ada0p2 /var
# mount -o rw /dev/ada0p3 /usr
```

编辑 **/etc/fstab**，恢复原状：

```ini,label=ini
/dev/ada0p2     /usr            ufs     rw      2       2
/dev/ada0p3     /var            ufs     rw      2       2
```

最后编辑 **/boot/loader.conf**，删除加载 `geom_journal` 模块的条目（若其他分区仍需要 gjournal，则改为保留），然后重启。

### 6.4. 如何临时在不启用 GEOM 日志的情况下启动？ {#_6-4-如何临时在不启用-geom-日志的情况下启动}

要绕过 GEOM 日志启动系统，可阻止日志模块在启动时加载。

在 **/boot/loader.conf** 中注释掉或删除下面这一行，然后重启：

```ini,label=ini
geom_journal_load="YES"
```

在不启用 GEOM 日志的情况下启动之后，带日志的设备（`*.journal`）不会被创建。此时必须用原来的（未启用日志的）提供者挂载文件系统，或在需要恢复、维护时手动挂载。

该方法不会改动磁盘上的日志元数据，可以安全地用于排查问题。

### 6.5. GEOM 日志创建之后还能调整容量吗？ {#_6-5-geom-日志创建之后还能调整容量吗}

不能。GEOM 日志创建之后无法就地调整容量。

日志容量在标记日志时即已固定。要改变日志容量，必须撤销 GEOM 日志，再用所需容量的新日志提供者重新配置。对存有数据的文件系统，这需要卸载文件系统，并用合适容量的提供者按前文所述重建日志。

由于调整容量意味着重新初始化日志配置，规划日志容量时应保守一些，以应对写入峰值。

### 6.6. 非正常关机或断电之后会发生什么？ {#_6-6-非正常关机或断电之后会发生什么}

非正常关机或断电之后，GEOM 日志与带日志的软更新会在下一次启动时重放未完成的日志记录，把文件系统恢复到一致状态。

若日志重放成功完成，文件系统正常挂载，无需完整的文件系统检查。日志重放通常只需几秒钟，耗时取决于近期的写入量，而与文件系统大小无关。

少数情况下仍可能需要完整的文件系统检查，例如检测到下层存储错误，或日志本身不一致时。

### 6.7. GEOM 日志与 fsck 如何相互作用？ {#_6-7-geom-日志与-fsck-如何相互作用}

GEOM 日志与带日志的软更新作用于 `fsck_ffs(8)` 的方式不同，这反映了二者在 FreeBSD 存储栈中不同的集成层次。

对 GEOM 日志而言，崩溃恢复由 GEOM 框架自身完成。系统启动时，`geom_journal` 类会在提供者被 GEOM 探测（taste）的过程中识别日志元数据并重放未完成的日志记录，这一切发生在带日志的设备暴露给系统更高层之前。若日志重放成功完成，文件系统回到一致状态，UFS 超级块被更新为无需文件系统检查。之后启动过程中调用 `fsck_ffs(8)` 时，它从超级块读到该状态，跳过文件系统检查。

对带日志的软更新而言，恢复由 `fsck_ffs(8)` 自身发起。在启动时的文件系统检查阶段，`fsck_ffs(8)` 检测到文件系统支持带日志的软更新，于是调用日志重放逻辑。若日志重放报告文件系统一致，`fsck_ffs(8)` 提前结束，不做完整检查；若日志重放无法成功完成，则执行传统的文件系统检查。

可见启动时的恢复路径取决于所用日志机制，下面的启动顺序示意说明了这一点：

```
固件 / 引导加载器
        |
        v
内核初始化
        |
        v
GEOM 框架（提供者探测）
        |
        +--> GEOM 日志（gjournal）
        |       - 在此重放日志
        |       - 恢复文件系统一致性
        |       - 更新超级块
        |
        v
文件系统检查阶段（fsck_ffs）
        |
        +--> 带日志的 Soft Updates
        |       - 由 fsck 发起日志重放
        |       - 若一致则 fsck 提前退出
        |
        v
挂载文件系统
        |
        v
系统正常运行
```

在日志重放无法完成、检测到下层存储错误，或执行定期的手动、计划文件系统检查时，仍会用到 `fsck_ffs(8)`。GEOM 日志缩短崩溃后的恢复时间，但并未完全取代 `fsck_ffs(8)`。

### 6.8. 为何在单用户模式下 `gjournal clear` 仍报“Operation not permitted”？ {#_6-8-为何在单用户模式下-gjournal-clear-仍报-operation-not-permitted}

在 GEOM 中，同一底层存储可能同时以多个提供者名称暴露。例如某个分区既以其磁盘名称（如 `vtbd0p7`）可见，又以其 GPT 标签（如 `/dev/gpt/labelname`）可见。这些是不同的 GEOM 提供者，指向同一块物理存储。

对其中一个提供者名称执行 `gjournal stop` 或 `gjournal clear` 时，GEOM 框架可能在探测过程中立刻通过另一个提供者名称重新识别到日志元数据。结果是日志被自动重新挂接，清除元数据的操作因“Operation not permitted”而失败。

技术上可以通过禁用 GEOM 探测或阻止生成替代提供者名称来抑制这一行为，但强烈不建议这样做。这类改动可能影响其他依赖正常提供者发现的 GEOM 类和系统组件。

因此，推荐且安全的做法是在删除日志元数据之前，按前文所述完全卸载 `geom_journal` 模块。模块卸载后不会发生探测，日志无法被重新挂接，`gjournal clear` 即可顺利完成。

### 6.9. GEOM 日志能否用于根文件系统？ {#_6-9-geom-日志能否用于根文件系统}

可以。GEOM 日志可用于根文件系统，但配置系统时需要格外小心。

`geom_journal` 模块必须在启动早期加载，使带日志的根设备在挂载根文件系统之前就绪。配置失误可能导致系统无法正常启动，因此这种部署一般只推荐给完全理解启动顺序与恢复流程的有经验用户。

正因如此，GEOM 日志更常用于 `/usr`、`/var` 这类非根文件系统。

### 6.10. 使用 GEOM 日志对性能有何影响？ {#_6-10-使用-geom-日志对性能有何影响}

GEOM 日志会带来额外的写入 I/O，因为所有写操作都要先记入日志，再提交到数据提供者。相比未启用日志的文件系统，写入延迟增大，整体写入放大也更明显。

读性能通常不受影响。性能影响在写入密集的负载上最明显，程度取决于日志容量、日志所在位置以及底层存储的速度。为日志提供者使用容量充足的日志与快速的存储，可以把性能损失降到最低。

### 6.11. GEOM 日志能否与其他 GEOM 类一起使用？ {#_6-11-geom-日志能否与其他-geom-类一起使用}

可以。GEOM 日志可以与其他 GEOM 类堆叠使用。

组合使用时，GEOM 日志通常位于 `gmirror(8)`、`graid3(8)` 等其他 GEOM 类创建的提供者之上。堆叠顺序很重要，应遵循相关 GEOM 类文档给出的分层要求。

GEOM 日志在堆叠的各提供者之上维护文件系统一致性，但不替代其他 GEOM 类提供的冗余与错误检测。

### 6.12. GEOM 日志与软更新能同时启用吗？ {#_6-12-geom-日志与软更新能同时启用吗}

不能。同一文件系统上不得同时启用 GEOM 日志与软更新。

GEOM 日志要求独占写入顺序与一致性保证的控制权。若在启用 GEOM 日志的同时启用软更新，文件系统的行为可能不可预测，数据完整性也无法保证。

使用 GEOM 日志时，必须如本文前述在受影响的文件系统上停用软更新。

### 6.13. 软更新与带日志的软更新有何区别？ {#_6-13-软更新与带日志的软更新有何区别}

软更新与带日志的软更新都以维护文件系统一致性为目标，但二者机制不同，系统崩溃后的表现也不同。

*软更新*通过在内存中谨慎安排元数据写入的顺序来保证一致性，只把安全状态写入磁盘。若发生崩溃，尚未写入的元数据改动直接丢失，文件系统处于一致但可能较旧的状态。不过资源计数可能暂时不准确，需要运行一次完整的 `fsck_ffs(8)` 来回收未使用的块与 inode。

*带日志的软更新*在*软更新*基础上增加了一份存放在文件系统内部的元数据日志。元数据改动先记入日志，非正常关机后在下一次启动时自动重放。由此文件系统可以快速恢复到一致状态，通常无需完整的 `fsck_ffs(8)`。

简言之，*软更新*在没有日志的情况下提供一致性，而*带日志的软更新*以额外的磁盘空间与轻微的性能开销为代价，换来了崩溃后的快速自动恢复。

## 7. 延伸阅读 {#_7-延伸阅读}

日志是 FreeBSD 较新的特性，文档尚不完善。不过下列资料可能有帮助：

- FreeBSD 手册现已收录[关于日志的章节](https://docs.freebsd.org/en/books/handbook/geom/#geom-gjournal)。
- [这个帖子](https://lists.freebsd.org/pipermail/freebsd-current/2006-June/064043.html)（FreeBSD-CURRENT 邮件列表，作者是 [gjournal(8)](https://man.freebsd.org/cgi/man.cgi?query=gjournal&sektion=8&format=html) 的开发者 Paweł Jakub Dawidek <pjd@FreeBSD.org>）。
- [这个帖子](https://lists.freebsd.org/pipermail/freebsd-questions/2008-April/173501.html)（FreeBSD general questions 邮件列表，作者 Ivan Voras <ivoras@FreeBSD.org>）。
- YouTube 视频 [Journaled Soft-Updates, Dr. Kirk McKusick, BSDCan 2010](https://www.youtube.com/watch?v=_NuhRkiInvA)。
- YouTube 视频 [GEOM - in Infrastructure We Trust, Pawel Jakub Dawidek, AsiaBSDCon 2008](https://www.youtube.com/watch?v=xMpmOezBJZo)。
- [gjournal(8)](https://man.freebsd.org/cgi/man.cgi?query=gjournal&sektion=8&format=html)、[geom(8)](https://man.freebsd.org/cgi/man.cgi?query=geom&sektion=8&format=html)、[tunefs(8)](https://man.freebsd.org/cgi/man.cgi?query=tunefs&sektion=8&format=html) 的手册页。
