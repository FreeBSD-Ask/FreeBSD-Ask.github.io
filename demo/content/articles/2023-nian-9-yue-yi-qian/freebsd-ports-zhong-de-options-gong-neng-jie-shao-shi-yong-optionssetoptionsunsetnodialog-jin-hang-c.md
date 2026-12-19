+++
title = "FreeBSD Ports 中的 OPTIONS 功能介绍——使用 OPTIONS_SET/OPTIONS_UNSET/NO_DIALOG 进行操作和实践"
template = "page.html"
weight = 116
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/freebsd-ports-zhong-de-options-gong-neng-jie-shao-shi-yong-optionssetoptionsunsetnodialog-jin-hang-c.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/freebsd-ports-zhong-de-options-gong-neng-jie-shao-shi-yong-optionssetoptionsunsetnodialog-jin-hang-c"
edit_path = "2023-nian-9-yue-yi-qian/freebsd-ports-zhong-de-options-gong-neng-jie-shao-shi-yong-optionssetoptionsunsetnodialog-jin-hang-c.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "JENNY 日常使用的系统：FreeBSD 13.2", path = "@/articles/2023-nian-9-yue-yi-qian/jennys-daily-drivers_freebsd-13.2.md" }
next = { title = "FreeBSD Bhyve 上的 PCI 直通", path = "@/articles/2023-nian-9-yue-yi-qian/freebsd-bhyvedepci-passthrough.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 40, 42, 59, 142, 257]
critical_text = "FreeBSD Ports 中的 OPTIONS 功能介绍——使用 OPTIONS_SET/OPTIONS_UNSET/NO_DIALOG 进行操作和实践\nFreeBSD Ports 中的 OPTIONS 功能介绍——使用 OPTIONS SET/OPTIONS UNSET/NO DIALOG 进行操作和实践 { freebsd ports 中的 options 功能介绍——使用 options set options unset no dialog 进行操作和实践} 原文：FreeBSD Ports Collection における OPTIONS 機能 の 紹介 OPTIONS SET/OPTIONS UNSET/NO DIALOG の 活用 と 実践 作者：重村法克 2021 04 04 开始 { 开始} 到了 2020 年，还会有人问一句“还在编译吗？”，可见如今的 FreeBSD 中，不只是基础系统，第三方应用使用（安装）二进制包也已经相当普遍。事实上，如果只是简单配置后使用，我认为现成的二进制包已经多到用不完。不过就我而言，由于使用时要深度自定义，二进制包并不能让我满意，于是试着整理了这套 FreeBSD Ports 的自定义方法。 至于 Ports（FreeBSD Ports）是什么，请参阅参考文献。抱歉。 适用环境 { 适用环境} 截至 2020 年，这套机制已经推出五年多，当前仍受支持的 FreeBSD 环境都可以使用。大致按版本 10 及以后来考虑即可。 OPTIONS 机制 { options 机制} 引入 OPT\nFreeBSD Ports 中的 OPTIONS 功能介绍——使用 OPTIONS_SET/OPTIONS_UNSET/NO_DIALOG 进行操作和实践 {#freebsd-ports-中的-options-功能介绍——使用-options-set-options-unset-no-dialog-进行操作和实践}\n开始 {#开始}\n适用环境 {#适用环境}\nOPTIONS 机制 {#options-机制}\nOPTIONS 机制是什么 {#options-机制是什么}\n用对话框选择 {#用对话框选择}\n全局设置 {#全局设置}\n全局的 Port 单独设置 {#全局的-port-单独设置}\n在 bsd.options.mk 中的默认设置 {#在-bsd-options-mk-中的默认设置}\nOPTIONS 的优先级 {#options-的优先级}\n不需要自定义 {#不需要自定义}\nports-mgmt/portconf {#ports-mgmt-portconf}\n与 OPTIONS 的区别 {#与-options-的区别}\n常见问题及解答 {#常见问题及解答}\nQ. 从 Ports 编译出来的东西和二进制包不能共用吗？ {#q-从-ports-编译出来的东西和二进制包不能共用吗}\nQ. 自定义过的 Port 和二进制包不能共用吗？ {#q-自定义过的-port-和二进制包不能共用吗}\nQ. 开启与关闭、`SET` 与 `UNSET`，总觉得中间像是跳了一步！ {#q-开启与关闭、set-与-unset-总觉得中间像是跳了一步}\n参考文献 {#参考文献}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD Ports 中的 OPTIONS 功能介绍——使用 OPTIONS_SET/OPTIONS_UNSET/NO_DIALOG 进行操作和实践 {#freebsd-ports-中的-options-功能介绍——使用-options-set-options-unset-no-dialog-进行操作和实践}

- 原文：[FreeBSD Ports Collection における OPTIONS 機能 の 紹介 - OPTIONS_SET/OPTIONS_UNSET/NO_DIALOG の 活用 と 実践 -](https://qiita.com/nanorkyo/items/a0068cafcf9112ebbb7b)
- 作者：重村法克
- 2021-04-04

## 开始 {#开始}

到了 2020 年，还会有人问一句“还在编译吗？”，可见如今的 FreeBSD 中，不只是基础系统，第三方应用使用（安装）二进制包也已经相当普遍。事实上，如果只是简单配置后使用，我认为现成的二进制包已经多到用不完。不过就我而言，由于使用时要深度自定义，二进制包并不能让我满意，于是试着整理了这套 FreeBSD Ports 的自定义方法。

至于 Ports（FreeBSD Ports）是什么，请参阅参考文献。抱歉。

### 适用环境 {#适用环境}

截至 2020 年，这套机制已经推出五年多，当前仍受支持的 FreeBSD 环境都可以使用。大致按版本 10 及以后来考虑即可。

## OPTIONS 机制 {#options-机制}

引入 OPTIONS（`/usr/ports/Mk/bsd.options.mk`）机制 [1] 之后，用 Ports 编译第三方应用时的自定义方式就统一了。

OPTIONS 引入前后，Makefile 的写法发生了变化；OPTIONS 之前的机制（几乎）已经不复存在 [2]。

严格说来，它还在，有些场合也有人用，不过多半用于极特殊的黑客式自定义，所以这次我就发动“无视”技能，跳过这部分。

### OPTIONS 机制是什么 {#options-机制是什么}

OPTIONS 是一套机制，用来控制每个 Port 中可自定义选项的开关。它提供以下几项功能：

- 定义可自定义的选项（选项名称）
- 解释这些选项的功能（说明）
- 默认情况下哪些开启、哪些关闭（默认值）
- 就行为（如声明依赖关系、安装方法等）提供辅助

Port 维护者把这些内容写进 Makefile，用户只要选择开启或关闭，就能完成自定义。

### 用对话框选择 {#用对话框选择}

编译时会弹出对话框，可以交互式地取舍这些自定义项。具体可用以下命令设置 [3][4]：

**命令执行示例**

```sh,label=sh
make config
make config-recursive
make showconfig
make showconfig-recursive
make rmconfig
make rmconfig-recursive
```

尤其要注意：对话框中的设置一旦确认，之后只有显式执行 `make config`，或者有新选项加入时，对话框才会再次出现。想恢复默认设置，执行 `make rmconfig` 就能删掉对话框里设置的内容。

### 全局设置 {#全局设置}

在 `/etc/make.conf` 里写入配置，就能全局定义自定义内容（开启或关闭）。不需要 X11，或者想用 LZ4 作压缩算法，凡是希望所有 Port 统一设置的情况，都可以这样配置。

**/etc/make.conf 配置示例**

```ini,label=ini
OPTIONS_SET+=   LZ4 LZO LZO2 LZMA ZLIB ZSTD BROTLI
OPTIONS_UNSET+= X11 CUPS GDBM TEST DEBUG TESTS
```

### 全局的 Port 单独设置 {#全局的-port-单独设置}

在 `/etc/make.conf` 中，还可以按 Port 分别定义自定义设置。比如文档一般还是想装上，可为了装文档连 TeX 都开始装了，这种时候我想宁愿放弃安装文档。遇到这种情况，就用 `${OPTIONS_NAME}_SET` 或 `${OPTIONS_NAME}_UNSET` 来定义。

**/etc/make.conf 配置示例**

```ini,label=ini
emulators_open-vm-tools_UNSET= DOCS FUSE LIBNOTIFY
```

`${OPTIONS_NAME}` 是各 Port 执行 `make -VOPTIONS_NAME` 后得到的字符串。如上面的示例所示，似乎有些变量名会包含 `-` 或 `+`，不过在 Makefile 里好像没问题。

另外，OPTIONS 刚引入时用的是 `UNIQUENAME` 而不是 `OPTIONS_NAME`；后来因为与其他机制冲突，改成了 `OPTIONS_NAME`。

### 在 bsd.options.mk 中的默认设置 {#在-bsd-options-mk-中的默认设置}

在 `bsd.options.mk` 中，以下设置不受 Port 默认配置影响，一律启用：

- `DOCS`
- `NLS`
- `EXAMPLES`
- `IPV6`

对话框选项里有 `DOCS`，Port 的默认设置里却没有，实际却仍然开启，原因就在这里。

## OPTIONS 的优先级 {#options-的优先级}

1. `/etc/make.conf` （`${OPTIONS_NAME}_SET_FORCE` ／ `${OPTIONS_NAME}_UNSET_FORCE`）
2. `/etc/make.conf` （`OPTIONS_SET_FORCE` ／ `OPTIONS_UNSET_FORCE`）
3. `make config`
4. `/etc/make.conf` （`${OPTIONS_NAME}_SET` ／ `${OPTIONS_NAME}_UNSET`）
5. `/etc/make.conf` （`OPTIONS_SET` ／ `OPTIONS_UNSET`）
6. `make WITH="选项1 选项2..." WITHOUT="选项1 选项2..."` 指定的情况^[5](https://qiita.com/nanorkyo/items/a0068cafcf9112ebbb7b#fn-%E5%82%99%E8%80%83%EF%BC%95)^
7. `bsd.options.mk`
8. `Makefile` ／ `Makefile.local`

另外，`_SET` 处理完之后才会处理 `_UNSET`，所以优先级是 `_UNSET` > `_SET`，也就是 `_UNSET` 的效果更强。

## 不需要自定义 {#不需要自定义}

也就是说，包管理系统编译时应该没做自定义，处理时应该也不会弹出对话框！[6]

实际上确实有这样的选项。只要在 `/etc/make.conf` 里写上下面这行，编译所有 Port 时都不会弹出对话框（也就等于不做自定义）：

**/etc/make.conf 配置示例**

```ini,label=ini
NO_DIALOG= yes
```

实际上，这只是跳过了对话框，处理时仍会沿用之前 `make config` 的结果，以及前面说过的 `OPTIONS_SET`/`OPTIONS_UNSET` 等设置。所以这并不等于完全默认，不过我想可以看出，这样就能实现与二进制包兼容的用法。

## ports-mgmt/portconf {#ports-mgmt-portconf}

[portconf](https://www.freshports.org/ports-mgmt/portconf/) 是一个工具，可以在配置文件 `/usr/local/etc/ports.conf` 里记录各 Port 的自定义设置。

安装时，它会往 `/etc/make.conf` 里加一个钩子，并按 `/usr/local/etc/ports.conf` → `/usr/local/libexec/portconf` → `/etc/make.conf` 的顺序联动，让这些设置仿佛从一开始就写在配置文件里。因此，不能把钩子从 `/etc/make.conf` 中删掉。

它做的事，是把配置文件里的 Port 目录名与当前目录作比较（用通配符匹配），匹配上了就取用对应的内容。

比如下面的例子：在 `/usr/ports/databases/sqlite3` 目录里执行 `/usr/local/libexec/portconf`，应该就能看到 `|NO_DIALOG=yes` 显示出来。

**/usr/local/etc/ports.conf 配置示例**

```ini,label=ini
databases/sqlite3: NO_DIALOG=yes
lang/perl5.*:      NO_DIALOG=yes
```

像本例中的 SQLite3，虽然可以相当细致地自定义，但后来也可能加入破坏二进制兼容性的自定义（这种情况下默认是关闭的），所以这类 Port 最好别乱改。

### 与 OPTIONS 的区别 {#与-options-的区别}

用 OPTIONS 时，可以针对每个 Port（`${OPTIONS_NAME}`）分别指定 `OPTIONS_SET`/`OPTIONS_UNSET`，也就是 `${OPTIONS_NAME}_SET`/`${OPTIONS_NAME}_UNSET` 这样的变量。但像 `NO_DIALOG` 这种全局名称，无法按 Port 单独设置，这时就该用 portconf。

当然，也可以不用 `${OPTIONS_NAME}_SET`/`${OPTIONS_NAME}_UNSET`，而是在 `ports.conf` 里写 `OPTIONS_SET`/`OPTIONS_UNSET`；但如果在没装 portconf 的环境里构建，影响会很大，所以在影响不大的地方用 portconf，才是聪明的用法。

理解了上面这些之后，其他指定方法只要执行 `pkg info -D portconf`，读懂内容应该就能写出来。

## 常见问题及解答 {#常见问题及解答}

### Q. 从 Ports 编译出来的东西和二进制包不能共用吗？ {#q-从-ports-编译出来的东西和二进制包不能共用吗}

所有 Port 都带 `NO_DIALOG` 且没有自定义时就可以。如果你觉得包更新得慢，想干脆从 Ports 编译，那就请别做自定义。

### Q. 自定义过的 Port 和二进制包不能共用吗？ {#q-自定义过的-port-和二进制包不能共用吗}

基本上不行。如果限定用法，也许有办法做到，但需要反复试错；而且试错出来的结果，将来也没有任何保证。做了自定义之后，某个功能开或关，都可能让本该有的功能不见了，或者想要的功能没了。这类问题有时从 Port 的依赖关系里看不出来，要等安装之后（运行时）才会发现（也就是没有二进制兼容性）。这类改动（自定义）的影响，有时比版本升级还大。

说得有点吓人了，不过我想：中间件（尤其是库）类的 Port，功能“没有”不要紧；应用类的 Port，功能“有”就能正常工作。

### Q. 开启与关闭、`SET` 与 `UNSET`，总觉得中间像是跳了一步！ {#q-开启与关闭、set-与-unset-总觉得中间像是跳了一步}

A. 没问题，你的理解没错。本来该好好解释，但我累了，先睡了。

# 参考文献 {#参考文献}

- [[FreeBSD-Ports-Announce] Configuring options in make.conf](https://lists.freebsd.org/pipermail/freebsd-ports-announce/2013-June/000062.html)
- アプリケーションのインストール - packages と ports [【日本語版】](https://www.freebsd.org/doc/ja_JP.eucJP/books/handbook/ports.html) [【英語版】](https://www.freebsd.org/doc/handbook/ports.html)^[7](https://qiita.com/nanorkyo/items/a0068cafcf9112ebbb7b#fn-%E5%82%99%E8%80%83%EF%BC%97)^
- Ports Collection の 利用 [【日本語版】](https://www.freebsd.org/doc/ja_JP.eucJP/books/handbook/ports-using.html) [【英語版】](https://www.freebsd.org/doc/handbook/ports-using.html)^[7](https://qiita.com/nanorkyo/items/a0068cafcf9112ebbb7b#fn-%E5%82%99%E8%80%83%EF%BC%97)^
- [bsd.port.mk](https://github.com/freebsd/freebsd-ports/blob/master/Mk/bsd.port.mk)
- [bsd.port.options.mk](https://github.com/freebsd/freebsd-ports/blob/master/Mk/bsd.port.options.mk)
- [portconf](https://www.freshports.org/ports-mgmt/portconf/)

---

1. **2012 年 05 月以降**：当然，机制引入后并非所有 Port 都立刻支持，但到现在已经过去 8 年多了。

2. **`WITHOUT_X11` 等主要的自定义设置已经不复存在**：准确地说，那是错误的用法。

3. **`config`，`showconfig`，`rmconfig` 的功能**：`config` 用来设置，`showconfig` 用来查看当前设置，`rmconfig` 用来删除设置。

4. **`-recursive` 选项**：这个选项会递归地处理所有依赖关系。

5. **`WITH` 和 `WITHOUT` 选项的作用**：用 `WITH` 指定的选项会 `SET`，用 `WITHOUT` 指定的选项会 `UNSET`。

6. **关于包构建系统的运作方式**：我简单查了一下，没找到它是如何运作的资料；这只是根据所用工具和“哪顾得上自定义”的猜测，作出的个人且不负责任的断定。

7. **关于日文版和英文版的差异**：日文版的记述较旧，请在阅读英文版时把它当作参考。尤其是 `pkgng` 的记述，请完全忽略（pkgng 问世后已经过去很久了）。


