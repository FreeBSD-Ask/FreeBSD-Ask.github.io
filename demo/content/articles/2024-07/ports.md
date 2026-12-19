+++
title = "FreeBSD ports 开发技术研究"
template = "page.html"
weight = 70
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/ports.md"
nav_key = "articles/2024-07/ports"
edit_path = "2024-07/ports.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "ZFS 池破坏实验", path = "@/articles/2024-07/zfs-po-huai.md" }
next = { title = "FreeBSD pkg 命令概述", path = "@/articles/2024-07/freebsd-pkg-ming-ling-gai-shu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 40, 59, 257]
critical_text = "FreeBSD ports 开发技术研究\nFreeBSD ports 开发技术研究 { freebsd ports 开发技术研究} 原文：FreeBSD ports を 作 る 際 の 調査 ノウハウ 作者：重村法克 2024 01 07 介绍 { 介绍} 创建 Ports 时，照着模板和手册操作，难免遇到不合常规模式的情况，或者行为特殊的场合：该怎么追踪、该怎么正确插入操作，往往让人犯难。 例如，从 Ports 安装（ ）时，通常会按以下顺序执行： 此外，给各个目标加上 或 前缀（如 、 ），就能在目标执行前后插入想做的操作。甚至可以用 前缀覆盖默认行为，连 Ports 原本的处理方式也能控制。这些顺序和控制关系如下： 在某些情况下，可能需要禁用某个目标（例如 、 、 ，分别使 、 、 失效），或显式启用某个目标（例如 、 ，使 生效）。每个 Ports 的情况都千差万别。 实际上，更细的地方还有各种各样的钩子。要全部列出来实在痛苦，所以这里先记几个调查要点。 目标阶段 { 目标阶段} 如前所述，常见的目标包括： 除此之外，还有几个应该了解的目标： / / / / / 在 Ports 构建过程中，执行的一系列目标由 变量定义。这个变量在 中定义，并不预期会被覆盖。在任意一个 Ports 目录中运行 ，可以看到类似 的内容。 基于上述变量的内容，每个阶段都会通过 变量详细设置顺序，依赖关系则由 定义。特别是以 结尾的变量，\nFreeBSD ports 开发技术研究 {#freebsd-ports-开发技术研究}\n介绍 {#介绍}\n目标阶段 {#目标阶段}\n用 make 命令调试 {#用-make-命令调试}\n常见问题与解答 {#常见问题与解答}\nQ. 为什么这篇文章写得有点杂乱？ {#q-为什么这篇文章写得有点杂乱}\nQ. 那么你最终解决了吗？ {#q-那么你最终解决了吗}\n参考文献 {#参考文献}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD ports 开发技术研究 {#freebsd-ports-开发技术研究}

- 原文：[FreeBSD ports を 作 る 際 の 調査 ノウハウ](https://qiita.com/nanorkyo/items/bc1860f624823501e197)
- 作者：重村法克
- 2024-01-07

## 介绍 {#介绍}

创建 Ports 时，照着模板和手册操作，难免遇到不合常规模式的情况，或者行为特殊的场合：该怎么追踪、该怎么正确插入操作，往往让人犯难。

例如，从 Ports 安装（`make install`）时，通常会按以下顺序执行：

```sh,label=sh
make fetch
make extract
make patch
make build
make install
```

此外，给各个目标加上 `pre-` 或 `post-` 前缀（如 `pre-fetch`、`post-patch`），就能在目标执行前后插入想做的操作。甚至可以用 `do-` 前缀覆盖默认行为，连 Ports 原本的处理方式也能控制。这些顺序和控制关系如下：

```sh,label=sh
make fetch
 +- make pre-fetch
 +- make do-fetch
 +- make post-fetch
make extract
 +- make pre-extract
 +- make do-extract
 +- make post-extract
make patch
 +- make pre-patch
 +- make do-patch
 +- make post-patch
make configure
 +- make pre-configure
 +- make do-configure
 +- make post-configure
make build
 +- make pre-build
 +- make do-build
 +- make post-fetch
make install
 +- make pre-install
 +- make do-install
 +- make post-install
```

在某些情况下，可能需要禁用某个目标（例如 `NO_BUILD`、`NO_INSTALL`、`NO_TEST`，分别使 `make build`、`make install`、`make test` 失效），或显式启用某个目标（例如 `HAS_CONFIGURE`、`GNU_CONFIGURE`，使 `make configure` 生效）。每个 Ports 的情况都千差万别。

实际上，更细的地方还有各种各样的钩子。要全部列出来实在痛苦，所以这里先记几个调查要点。

## 目标阶段 {#目标阶段}

如前所述，常见的目标包括：

- `all`
- `fetch`
- `extract`
- `patch`
- `configure`
- `build`
- `install`

除此之外，还有几个应该了解的目标：

- `config` / `showconfig` / `rmconfig`
- `package` / `repackage`
- `test`
- `clean`
- `deinstall` / `reinstall`
- `makesum` / `makepatch`

在 Ports 构建过程中，执行的一系列目标由 `_TARGETS_STAGES` 变量定义。这个变量在 `bsd.port.mk` 中定义，并不预期会被覆盖。在任意一个 Ports 目录中运行 `make -V_TARGETS_STAGES`，可以看到类似 `SANITY PKG FETCH EXTRACT PATCH CONFIGURE BUILD INSTALL TEST PACKAGE STAGE` 的内容。

基于上述变量的内容，每个阶段都会通过 `_阶段名_SEQ` 变量详细设置顺序，依赖关系则由 `_阶段名_DEP` 定义。特别是以 `_SEQ` 结尾的变量，定义的是“优先级：目标”，即使后来又追加目标，也会按顺序执行。

例如，在 Go 语言应用程序中，特有的 Go 获取操作 `go mod download` 会在以下阶段执行：

```sh,label=sh
make -V_FETCH_SEQ
make -V_FETCH_REAL_SEQ
```

如果要在极其特殊的时机插入操作，就得顺着这个流程来安排。

## 用 make 命令调试 {#用-make-命令调试}

在 Ports 中，为了提供各种简化的写法，表面上看确实简单了不少。但代价是内部实现变得极其复杂。先前提到的目标阶段，你也许能大致理解，但要查清实际发生了什么、为什么会失败，却非常困难。这时，`make` 命令的调试选项（`-dX`，其中 `X` 是针对特定功能的选项）就派上了用场。

特别是 `-dl` 选项，它会显示被 `@` 隐藏的命令执行过程，包括 `bsd.port.mk` 等 Makefile 中的命令。

```sh,label=sh
make -dl
```

或者用 `make -de`，它只显示执行失败的命令。构建失败时，若想知道是哪条命令失败，可以先看 `make -de`，再用 `make -dl` 看整体流程，这样就更容易把握问题所在。

此外，`make -dx` 会让调用的 shell 带上 `-x` 选项，从而显示 shell 脚本中实际执行的内容。当然，由于每次调用命令都会输出，有时与 `make -dl` 难以区分。

## 常见问题与解答 {#常见问题与解答}

### Q. 为什么这篇文章写得有点杂乱？ {#q-为什么这篇文章写得有点杂乱}

A. 都是 Maven，不对，是 Gradle 的错！它们像 Go 一样疯狂预取（prefetch），这一点我退一百步还能忍；但它们不好好缓存，我一边琢磨“到底该怎么办”，一边查了个遍。

### Q. 那么你最终解决了吗？ {#q-那么你最终解决了吗}

A. 详情请见网站！

## 参考文献 {#参考文献}

- [Mk/bsd.port.mk](https://cgit.freebsd.org/ports/tree/Mk/bsd.port.mk)
- [make(1)](https://man.freebsd.org/cgi/man.cgi?make%281%29)
- [FreeBSD port 日语开发者手册](https://docs.freebsd.org/ja/books/porters-handbook/)
- [FreeBSD Port 开发者手册](https://docs.freebsd.org/en/books/porters-handbook/)
- [Ports 的 Makefile 模板](https://cgit.freebsd.org/ports/tree/Templates/Makefile)
