+++
title = "zed(8)"
template = "page.html"
weight = 104
date = 2026-10-20T20:53:40+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zed.8.md"
nav_key = "openzfs/man/8/zed.8"
edit_path = "man/8/zed.8.md"
updated = "2026-10-20T20:53:40+08:00"
prev = { title = "zdb(8)", path = "@/openzfs/man/8/zdb.8.md" }
next = { title = "zfs(8)", path = "@/openzfs/man/8/zfs.8.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zed(8)\nzed(8) { zed 8} 名称 { 名称} — ZFS 事件守护进程 概述 { 概述} 说明 { 说明} （ZFS Event Daemon，ZFS 事件守护进程）监视由 ZFS 内核模块生成的事件。当提交一个 zevent（ZFS 事件）时， 会运行所有已针对相应 zevent 类启用的 ZEDLET（ZFS Event Daemon Linkage for Executable Tasks，可执行任务的 ZFS 事件守护进程链接）。 选项 { 选项} { h} 显示命令行选项摘要。 { l} 显示许可证信息。 { v} 显示版本信息。 { v 1} 详细模式。 { f} 尽可能强制守护进程运行，禁用安全检查，并不顾一切风险。不建议在生产环境中使用。 { f 1} 不转入后台（daemonize）：保持附着在控制终端上，并记录到标准 I/O 流。 { m} 锁定虚拟内存地址空间中当前与未来的所有页。当系统承受较大内存压力时，这有助于守护进程保持响应能力。 { i} 请求守护进程在内核模块未加载时保持空闲，而不是退出。内核模块（重新）加载后，事件处理会开始或恢复。在 Linux 上，守护进程运行期间无法卸载内核模块。 { z} 将守护进程的状态清零，从而让仍留在内核中的 zevent 得以重新处理。 { d zedletdir} 从指定目录读取已启用的 ZEDLET。 { p\nzed(8) {#zed-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n选项 {#选项}\n`-h` {#h}\n`-L` {#l}\n`-V` {#v}\n`-v` {#v-1}\n`-f` {#f}\n`-F` {#f-1}\n`-M` {#m}\n`-I` {#i}\n`-Z` {#z}\n`-d zedletdir` {#d-zedletdir}\n`-p pidfile` {#p-pidfile}\n`-P path` {#p-path}\n`-s statefile` {#s-statefile}\n`-j jobs` {#j-jobs}\n`-b buflen` {#b-buflen}\nzevents {#zevents}\n配置 {#配置}\nZEDLET {#zedlet}\n`ZEVENT_EID` {#zevent-eid}\n`ZEVENT_CLASS` {#zevent-class}\n`ZEVENT_SUBCLASS` {#zevent-subclass}\n`ZEVENT_TIME` {#zevent-time}\n`ZEVENT_TIME_SECS` {#zevent-time-secs}\n`ZEVENT_TIME_NSECS` {#zevent-time-nsecs}\n`ZEVENT_TIME_STRING` {#zevent-time-string}\n`ZED_PID` {#zed-pid}\n`ZED_ZEDLET_DIR` {#zed-zedlet-dir}\n`ZFS_ALIAS` {#zfs-alias}\n`ZFS_VERSION` {#zfs-version}\n`ZFS_RELEASE` {#zfs-release}\n同步 ZEDLET {#同步-zedlet}\n文件 {#文件}\n`@sysconfdir@/openzfs/zfs/zed.d` {#sysconfdir-zfs-zed-d}\n`@sysconfdir@/openzfs/zfs/zed.d/zed.rc` {#sysconfdir-zfs-zed-d-zed-rc}\n`@zfsexecdir@/openzfs/zed.d` {#zfsexecdir-zed-d}\n`@runstatedir@/openzfs/zed.pid` {#runstatedir-zed-pid}\n`@runstatedir@/openzfs/zed.state` {#runstatedir-zed-state}\n信号 {#信号}\n`SIGHUP` {#sighup}\n`SIGTERM`、`SIGINT` {#sigterm、sigint}\n参考文献 {#参考文献}\n注意 {#注意}\n缺陷 {#缺陷}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zed(8) {#zed-8}

## 名称 {#名称}

`zed` — ZFS 事件守护进程

## 概述 {#概述}

```sh,label=sh
zed [-fFhILMvVZ] [-d zedlet 目录] [-p pid 文件] [-P 路径] [-s 状态文件] [-j 任务数] [-b 缓冲区长度]
```

## 说明 {#说明}

`zed`（ZFS Event Daemon，ZFS 事件守护进程）监视由 ZFS 内核模块生成的事件。当提交一个 zevent（ZFS 事件）时，`zed` 会运行所有已针对相应 zevent 类启用的 ZEDLET（ZFS Event Daemon Linkage for Executable Tasks，可执行任务的 ZFS 事件守护进程链接）。

## 选项 {#选项}

### `-h` {#h}

显示命令行选项摘要。

### `-L` {#l}

显示许可证信息。

### `-V` {#v}

显示版本信息。

### `-v` {#v-1}

详细模式。

### `-f` {#f}

尽可能强制守护进程运行，禁用安全检查，并不顾一切风险。不建议在生产环境中使用。

### `-F` {#f-1}

不转入后台（daemonize）：保持附着在控制终端上，并记录到标准 I/O 流。

### `-M` {#m}

锁定虚拟内存地址空间中当前与未来的所有页。当系统承受较大内存压力时，这有助于守护进程保持响应能力。

### `-I` {#i}

请求守护进程在内核模块未加载时保持空闲，而不是退出。内核模块（重新）加载后，事件处理会开始或恢复。在 Linux 上，守护进程运行期间无法卸载内核模块。

### `-Z` {#z}

将守护进程的状态清零，从而让仍留在内核中的 zevent 得以重新处理。

### `-d zedletdir` {#d-zedletdir}

从指定目录读取已启用的 ZEDLET。

### `-p pidfile` {#p-pidfile}

将守护进程的进程 ID 写入指定文件。

### `-P path` {#p-path}

供 zedlet 使用的自定义 `$PATH`。通常 zedlet 运行在受限环境中，其中包含指向 ZFS 命令的硬编码路径（`$ZFS`、`$ZPOOL`、`$ZED` 等）以及硬编码的 `$PATH`。这样做是出于安全考虑。不过，ZFS 测试套件为其 ZFS 命令使用自定义 PATH，并通过 `-P` 将其传给 `zed`。简而言之，`-P` 只应由 ZFS 测试套件使用；绝不要在生产环境中使用它！

### `-s statefile` {#s-statefile}

将守护进程的状态写入指定文件。

### `-j jobs` {#j-jobs}

最多允许 `jobs` 个 ZEDLET 并发运行，新 ZEDLET 的执行会推迟到它们完成之后。（默认值: `16`）

### `-b buflen` {#b-buflen}

将内核事件缓冲区的增长上限限制为 `buflen` 个条目。当守护进程漏掉一个事件时，该缓冲区会增长，但会导致内核中无法回收的内存占用。值为 `0` 时移除该上限。（默认值: `1048576`）

## zevents {#zevents}

zevent 由一组 nvpair（名称/值对）构成。每个 zevent 都包含一个 EID（Event IDentifier，事件标识符），它在该 ZFS 内核模块加载期间唯一标识该事件；EID 是一个单调递增的整数，每次加载内核模块时都会重置为 1。每个 zevent 还包含一个类字符串，用于标识事件的类型。为简明起见，另定义了子类字符串，它省略了类字符串的前导部分。此外还有若干 nvpair 用于提供事件详情。

内核维护一份最近 zevent 的列表，可以使用 `zpool events -v` 命令查看（连同其关联的 nvpair 列表）。

## 配置 {#配置}

用于响应 zevent 而调用的 ZEDLET 位于 `enabled-zedlets` 目录（`zedletdir`）中。可以从 `installed-zedlets` 目录创建指向它们的符号链接，也可以将其复制过来；符号链接能随已安装的 ZEDLET 自动更新，而副本则保留本地修改。作为一种安全措施，由于更改所有者属于特权操作，ZEDLET 必须归 root 所有。它们必须对用户具有执行权限，但不得对组或其他用户具有写权限。以点开头的文件会被忽略。

ZEDLET 以其应响应调用的 zevent 类命名。具体来说，如果某个 zevent 的类字符串或子类字符串是 ZEDLET 文件名的前缀（且其后跟一个非字母字符），该 ZEDLET 就会针对此 zevent 被调用。作为特例，前缀 `all` 匹配所有 zevent。一个 zevent 可以调用多个 ZEDLET。

## ZEDLET {#zedlet}

ZEDLET 是由 `zed` 针对给定 zevent 调用的可执行文件。编写时应假定它们可能被并发调用，并且应使用适当的锁来访问任何共享资源。唯一的例外是“同步 zedlet”，本页后文会加以说明。ZEDLET 使用的公共变量可以存放在默认 rc 文件中，该文件由脚本 source 载入；这些变量应以 `ZED_` 为前缀。

zevent 的 nvpair 会以环境变量的形式传给 ZEDLET。每个 nvpair 名称按以下方式转换为环境变量：

1. 加上 `ZEVENT_` 前缀；
2. 转换为大写；
3. 每个非字母数字字符都转换为下划线。

另有一些环境变量用于以更方便的形式呈现某些 nvpair 值。以下是一份不完整的 zevent 环境变量列表：

### `ZEVENT_EID` {#zevent-eid}

事件标识符。

### `ZEVENT_CLASS` {#zevent-class}

zevent 类字符串。

### `ZEVENT_SUBCLASS` {#zevent-subclass}

zevent 子类字符串。

### `ZEVENT_TIME` {#zevent-time}

提交该 zevent 的时间，形式为自纪元以来的“秒 纳秒”。

### `ZEVENT_TIME_SECS` {#zevent-time-secs}

`ZEVENT_TIME` 的秒分量。

### `ZEVENT_TIME_NSECS` {#zevent-time-nsecs}

`ZEVENT_TIME` 的纳秒分量。

### `ZEVENT_TIME_STRING` {#zevent-time-string}

`ZEVENT_TIME` 的近似符合 RFC3339 的字符串。

此外还定义了以下 ZED 与 ZFS 变量：

### `ZED_PID` {#zed-pid}

守护进程的进程 ID。

### `ZED_ZEDLET_DIR` {#zed-zedlet-dir}

守护进程当前的 `enabled-zedlets` 目录。

### `ZFS_ALIAS` {#zfs-alias}

守护进程所属 ZFS 发行版的别名（`名称-版本-发布号`）字符串。

### `ZFS_VERSION` {#zfs-version}

守护进程所属的 ZFS 版本。

### `ZFS_RELEASE` {#zfs-release}

守护进程所属的 ZFS 发布号。

ZEDLET 可能需要调用其他 ZFS 命令。以下可执行文件的安装路径被定义为环境变量：`ZDB`、`ZED`、`ZFS`、`ZINJECT` 与 `ZPOOL`。这些变量可以在 rc 文件中覆盖。

## 同步 ZEDLET {#同步-zedlet}

`zed` 的正常行为是并行启动 zedlet，并忽略它们的完成顺序。这意味着 `zed` 可能在事件 ID 编号为 1 的 zedlet 尚未完成时，就已开始运行事件 ID 编号为 2 的 zedlet。大多数情况下这没有问题，而且在系统被数百个事件淹没时反而有帮助。

不过，有时你希望 zedlet 按事件 ID 顺序执行。同步 zedlet 正是为此而设。

在运行同步 zedlet 之前，`zed` 会等待此前启动的所有 zedlet 完成。同步 zedlet 保证是唯一正在运行的 zedlet。其他任何 zedlet 都不会与同步 zedlet 并行运行。用户应仅在确有需要时使用同步 zedlet，因为它们会降低并行度。

要使某个 zedlet 同步，只需在 zedlet 文件名中紧跟事件名之后加上 `-sync-`：

`EVENT_NAME-sync-ZEDLETNAME.sh`

例如，如果你需要一个同步的 statechange 脚本：

`statechange-sync-myzedlet.sh`

## 文件 {#文件}

### `@sysconfdir@/openzfs/zfs/zed.d` {#sysconfdir-zfs-zed-d}

已启用 ZEDLET 的默认目录。

### `@sysconfdir@/openzfs/zfs/zed.d/zed.rc` {#sysconfdir-zfs-zed-d-zed-rc}

ZEDLET 所用公共变量的默认 rc 文件。

### `@zfsexecdir@/openzfs/zed.d` {#zfsexecdir-zed-d}

已安装 ZEDLET 的默认目录。

### `@runstatedir@/openzfs/zed.pid` {#runstatedir-zed-pid}

包含守护进程进程 ID 的默认文件。

### `@runstatedir@/openzfs/zed.state` {#runstatedir-zed-state}

包含守护进程状态的默认文件。

## 信号 {#信号}

### `SIGHUP` {#sighup}

重新配置守护进程，并重新扫描目录以查找已启用的 ZEDLET。

### `SIGTERM`、`SIGINT` {#sigterm、sigint}

终止守护进程。

## 参考文献 {#参考文献}

zfs(8)、zpool(8)、zpool-events(8)

## 注意 {#注意}

`zed` 需要 root 权限。

不要招惹 `zed`。

## 缺陷 {#缺陷}

ZEDLET 无法向内核返回状态/状态信息。

尚未添加基于 gettext 的国际化支持。

2022 年 8 月 22 日
