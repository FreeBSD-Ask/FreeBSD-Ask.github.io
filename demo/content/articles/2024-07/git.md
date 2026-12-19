+++
title = "portsnap 被淘汰了，本应由 git 代替，但结果我发现自己用的是 got"
template = "page.html"
weight = 72
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/git.md"
nav_key = "articles/2024-07/git"
edit_path = "2024-07/git.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "FreeBSD pkg 命令概述", path = "@/articles/2024-07/freebsd-pkg-ming-ling-gai-shu.md" }
next = { title = "ccache 在构建 FreeBSD 的 buildworld 时的效率", path = "@/articles/2024-07/ccache.md" }
font_preload = [5, 6, 7, 8, 9, 11, 13, 27, 28, 29, 30, 59, 139, 156, 257]
critical_text = "portsnap 被淘汰了，本应由 git 代替，但结果我发现自己用的是 got\nportsnap 被淘汰了，本应由 git 代替，但结果我发现自己用的是 got { portsnap 被淘汰了 本应由 git 代替 但结果我发现自己用的是 got} 原文：追放 された portsnap、変 わりに git が 入 ってくはずだったのに、気 がつけば got がいる 作者：重村法克 2023 12 02 前言 { 前言} 本文介绍了 Got，这是源自 OpenBSD 项目的 Git 替代工具。 这是一种所谓的 命令替代品，但如果你对 命令的用法及其许可证完全没有疑问，那就 完全没必要 用这个工具。毕竟开发方就是 OpenBSD 项目，它的使用场景也很独特。 据说 Got 的目标是与 Git 裸仓库兼容 [1]。对裸仓库的操作是兼容的，但在所谓的工作树（包括索引）层面则不兼容。工作流中需要按用途区分命令。 开头我写得比较泛，不过说白了：最近 FreeBSD 移除了 命令，官方提示说“请改用 Git”[2]。本文面向的就是那些觉得“为了替代 portsnap 而引入 Git 实在有点……”的人。 Got 的目标就是实现 OpenBSD 开发所用的工作流，因此代码量极少，依赖也几乎没有。说它“轻量紧凑”一点也不过分，甚至到了同义反复的程度。不过运行起来是否轻快……这一点暂且不予置评。 另外，它要求用户适应独特的使用方式，所以如果你打算“用得很 Git”，那还是别用 G\nportsnap 被淘汰了，本应由 git 代替，但结果我发现自己用的是 got {#portsnap-被淘汰了-本应由-git-代替-但结果我发现自己用的是-got}\n前言 {#前言}\n试着安装一下 {#试着安装一下}\n首先试试 clone {#首先试试-clone}\n克隆示例 {#克隆示例}\n支持的协议（schema） {#支持的协议-schema}\n不支持的协议（schema） {#不支持的协议-schema}\n克隆时间的测量 {#克隆时间的测量}\n使用 `git clone` 时的输出信息 {#使用-git-clone-时的输出信息}\n使用 `got clone` 时的输出信息 {#使用-got-clone-时的输出信息}\n`git clone` 和 `got clone` 的执行时间对比 {#git-clone-和-got-clone-的执行时间对比}\n克隆时的选项指定对容量的影响 {#克隆时的选项指定对容量的影响}\n工作树更新 {#工作树更新}\n附加的 `tog` 命令 {#附加的-tog-命令}\n信息展示 {#信息展示}\n常见问题及其解答 {#常见问题及其解答}\n问：`https` 协议不能使用吗？ {#问-https-协议不能使用吗}\n问：`got update`、`got merge`、`got rebase`、`got integrate` 有什么区别？ {#问-got-update、got-merge、got-rebase、got-integrate-有什么区别}\n问：`got clone ... /usr/ports/.git`，不就能造出和 `git clone` 完全一样的状态吗？ {#问-got-clone-usr-ports-git-不就能造出和-git-clone-完全一样的状态吗}\n问：`/usr/ports/.git` 是怎么回事？ {#问-usr-ports-git-是怎么回事}\n问：运行 `git status` 后看到惊人的结果 {#问-运行-git-status-后看到惊人的结果}\n问：有没有别名功能？ {#问-有没有别名功能}\n问：既然它已经能这样正常工作，放进基本系统里不也挺好吗？ {#问-既然它已经能这样正常工作-放进基本系统里不也挺好吗}\n参考文献 {#参考文献}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# portsnap 被淘汰了，本应由 git 代替，但结果我发现自己用的是 got {#portsnap-被淘汰了-本应由-git-代替-但结果我发现自己用的是-got}

- 原文：[追放 された portsnap、変 わりに git が 入 ってくはずだったのに、気 がつけば got がいる](https://qiita.com/nanorkyo/items/f7d2d796b8303eb656f2)
- 作者：重村法克
- 2023-12-02

## 前言 {#前言}

本文介绍了 [Got](https://gameoftrees.org/)，这是源自 OpenBSD 项目的 [Git](https://git-scm.com/) 替代工具。
这是一种所谓的 `git` 命令替代品，但如果你对 `git` 命令的用法及其许可证完全没有疑问，那就 [完全没必要](https://gameoftrees.org/faq.html#pointless) 用这个工具。毕竟开发方就是 OpenBSD 项目，它的使用场景也很独特。

据说 Got 的目标是与 Git 裸仓库兼容 [1]。对裸仓库的操作是兼容的，但在所谓的工作树（包括索引）层面则不兼容。工作流中需要按用途区分命令。

开头我写得比较泛，不过说白了：最近 FreeBSD 移除了 `portsnap` 命令，官方提示说“请改用 Git”[2]。本文面向的就是那些觉得“为了替代 portsnap 而引入 Git 实在有点……”的人。

Got 的目标就是实现 OpenBSD 开发所用的工作流，因此代码量极少，依赖也几乎没有。说它“轻量紧凑”一点也不过分，甚至到了同义反复的程度。不过运行起来是否轻快……这一点暂且不予置评。
另外，它要求用户适应独特的使用方式，所以如果你打算“用得很 Git”，那还是别用 Got 为好。

下文的使用案例都以替代 `portsnap` 为目标。

## 试着安装一下 {#试着安装一下}

```sh,label=sh
$ pkg install got
```

这部分和安装 `git` 没什么不同。由于没有依赖项，因此不会安装其他包。

测试中使用的 Got 版本为 `0.93`。如果版本升级，文中内容可能会不适用。

## 首先试试 clone {#首先试试-clone}

`got clone` 和 `git clone` 的区别如下：

- 仅支持克隆裸仓库（相当于 `git clone --bare`）
- 无法指定 origin（可能因为裸仓库下 origin 没意义？）
- 可以指定分支，默认好像是单分支模式
- 不支持 shallow clone（浅克隆）
- 有镜像模式（无法向克隆的仓库提交）
- 支持的协议（schema）较少 ※[后述](https://qiita.com/nanorkyo/items/f7d2d796b8303eb656f2#%E5%AF%BE%E5%BF%9C%E3%81%97%E3%81%A6%E3%81%84%E3%82%8B%E3%82%B9%E3%82%AD%E3%83%BC%E3%83%9E)
- 总之就是很慢（Resolving deltas 不会多线程处理） [后述](https://qiita.com/nanorkyo/items/f7d2d796b8303eb656f2#gitclone%E3%81%A8gotclone%E3%81%AE%E5%AE%9F%E8%A1%8C%E6%99%82%E9%96%93)

## 克隆示例 {#克隆示例}

```sh,label=sh
$ git clone https://git.freebsd.org/ports.git /usr/ports
```

对应的 `got` 命令如下。需要一个目录来存放裸仓库。
另外这个操作非常慢（[后述](https://qiita.com/nanorkyo/items/f7d2d796b8303eb656f2#%E3%82%AF%E3%83%AD%E3%83%BC%E3%83%B3%E3%81%AB%E3%81%8B%E3%81%8B%E3%82%8B%E6%99%82%E9%96%93%E3%81%AE%E8%A8%88%E6%B8%AC)），如果条件允许，还是直接用 `git` 命令为好。

```sh,label=sh
$ got clone -am ssh://anongit@git.freebsd.org/ports.git /home/ports.git
$ got checkout /home/ports.git /usr/ports
```

## 支持的协议（schema） {#支持的协议-schema}

- `git://`
- `git+ssh://`（或者 `ssh://`）

## 不支持的协议（schema） {#不支持的协议-schema}

- `git+http://`（或者 `http://`）※ 错误（因为政策原因，未来不打算支持）
- `https://` ※ 尚未实现的错误（TODO）
- `ftp://` ※ 什么？（不确定是否被识别）
- `ftps://` ※ 什么？（不确定是否被识别）

## 克隆时间的测量 {#克隆时间的测量}

### 使用 `git clone` 时的输出信息 {#使用-git-clone-时的输出信息}

```sh,label=sh
$ git clone --bare --single-branch ssh://anongit@git.freebsd.org/ports.git
Cloning into bare repository 'ports.git'...
remote: Enumerating objects: 5942473, done.
remote: Counting objects: 100% (171767/171767), done.
remote: Compressing objects: 100% (16358/16358), done.
remote: Total 5942473 (delta 167421), reused 155423 (delta 155409), pack-reused 5770706
Receiving objects: 100% (5942473/5942473), 1.12 GiB | 11.01 MiB/s, done.
Resolving deltas: 100% (3577978/3577978), done.
```

### 使用 `got clone` 时的输出信息 {#使用-got-clone-时的输出信息}

```sh,label=sh
$ got clone ssh://anongit@git.freebsd.org/ports.git
Connecting to ssh://anongit@git.freebsd.org/ports.git
server: Enumerating objects: 5963414, done.
server: Counting objects: 100% (133228/133228), done.
server: Compressing objects: 100% (13237/13237), done.
server: Total 5963414 (delta 129757), reused 119991 (delta 119991), pack-reused 5830186
1157M fetched; indexing 100%; resolving deltas 100%
Fetched 0d39a9d41ecbf5cd111bcc9ae9f2cfcf7e30a616.pack
Created cloned repository 'ports.git'
```

### `git clone` 和 `got clone` 的执行时间对比 {#git-clone-和-got-clone-的执行时间对比}

```sh,label=sh
git clone --bare --single-branch ssh://anongit@git.freebsd.org/ports.git
511.72s user 40.21s system 163% cpu 5:36.76 total

got clone ssh://anongit@git.freebsd.org/ports.git
660.88s user 75.82s system 87% cpu 14:00.91 total
```

- 执行时间约为 5 分 37 秒对 14 分 1 秒，后者约为前者的 2.5 倍。
- 另外，Git 的 CPU 使用率更高，说明处理效率偏重 CPU（多线程处理的效果）。
- 相反，Got 的系统占用率更高，说明瓶颈往往在 I/O 上。

## 克隆时的选项指定对容量的影响 {#克隆时的选项指定对容量的影响}

| 命令    | 单分支模式\*     | 多分支模式\*     |
| ----- | ----------- | ----------- |
| `got` | 1,306,944KB | 1,326,872KB |
| `git` | 1,322,480KB | 1,350,344KB |

- 单分支：`git clone --single-branch` 或 `got clone`
- 多分支：`git clone` 或 `got clone -a`

这里顺便确认了选项不同带来的容量变化。`git` 和 `got` 之间的差异也不小，但为何会产生这种差异尚不明确，可能是某种开销造成的。

## 工作树更新 {#工作树更新}

```sh,label=sh
$ cd /usr/ports && git pull
```

与上述命令对应的 `got` 命令如下：

```sh,label=sh
$ cd /usr/ports && got fetch && got update
```

本例中大致就这么用。开发流程中需要怎么用，请参考 [命令对照表](https://gameoftrees.org/comparison.html) 等资料。

## 附加的 `tog` 命令 {#附加的-tog-命令}

`tog` 是一款基于 ncurses 的日志查看器。它列出一行行日志，选中某行按回车，就会显示详细日志和修改内容，非常方便。据说相当于 Git 第三方工具中的 `tig` 命令。

## 信息展示 {#信息展示}

`Got` 中用于管理仓库和工作树的命令不同。具体来说，分别是 `gotadmin` 和 `got`。

不过，看起来能放心用的子命令大概只有 `info`。它会根据仓库或工作树的状态显示不同信息。

```sh,label=sh
$ gotadmin info -r /home/ports.git
repository: /home/ports.git
remote "origin": ssh://anongit@git.freebsd.org/ports.git
pack files: 4
packed objects: 5963321
packed total size: 1318M
loose objects: 0
```

如果在通过 `git clone --bare` 克隆的目录内运行 `gotadmin info`，会看到 `remote` 行显示了更多的信息。

查看仓库目录下的文件后发现，它参照的似乎不是 `config` 里的 `remote "origin"`，而是 `got.conf` 中的 `remote "origin"` 设置。实际创建 `got.conf` 后，`remote` 行就显示出来了。

另外，在工作树上执行 `gotadmin info` 时，会显示仓库的状态。而执行 `got info` 则会显示工作树相关的信息。

```sh,label=sh
$ cd /usr/ports
$ gotadmin info
repository: /home/ports.git
remote "origin": ssh://anongit@git.freebsd.org/ports.git
pack files: 4
packed objects: 5963321
packed total size: 1318M
loose objects: 0
$ got info
work tree: /usr/ports
work tree base commit: 388fa384c1dab4774d4db755ec1089b57e6f9a97
work tree path prefix: /
work tree branch reference: refs/heads/main
work tree UUID: 0c2bbcf5-8a1d-11ee-8d56-9ca3ba01eed8
repository: /home/ports.git
```

## 常见问题及其解答 {#常见问题及其解答}

### 问：`https` 协议不能使用吗？ {#问-https-协议不能使用吗}

答：可能是因为没有依赖 `curl`。如果实现普通的 HTTP 通信，可能会遇到无法并行处理的问题……这是我个人的推测。而使用 `ssh://` 则更加稳妥，因为很多系统中已经安装了 `ssh` 命令【需要引用来源】。

### 问：`got update`、`got merge`、`got rebase`、`got integrate` 有什么区别？ {#问-got-update、got-merge、got-rebase、got-integrate-有什么区别}

答：尚未研究。估计与 Git 中的用法相同。

### 问：`got clone ... /usr/ports/.git`，不就能造出和 `git clone` 完全一样的状态吗？ {#问-got-clone-usr-ports-git-不就能造出和-git-clone-完全一样的状态吗}

答：经过验证，`got clone` 可以成功执行，但 `got checkout` 会失败。

```sh,label=sh
$ got clone -m ssh://anongit@git.freebsd.org/ports.git /usr/ports/.git
Connecting to ssh://anongit@git.freebsd.org/ports.git
   :
Created mirrored repository '/usr/ports/.git'
$ got checkout /usr/ports/.git /usr/ports/
got: work tree and repository paths may not overlap: /usr/ports/.git: bad path
```

### 问：`/usr/ports/.git` 是怎么回事？ {#问-usr-ports-git-是怎么回事}

答：实际上这是一个裸仓库的目录！在 `git clone` 后，运行 `gotadmin info`，结果非常令人吃惊……

### 问：运行 `git status` 后看到惊人的结果 {#问-运行-git-status-后看到惊人的结果}

答：关于 `.gitignore` 文件的处理，~~有一个 bug~~ 这是设计上的特性。本来 `.gitignore` 中指定的目录和文件是不应显示的。稍微查了一下，它也不是完全没有处理 `.gitignore`。所以这是 ~~一个 bug~~ 设计上的特性。

### 问：有没有别名功能？ {#问-有没有别名功能}

答：没有。这个功能确实很需要，真希望有人能实现它。

### 问：既然它已经能这样正常工作，放进基本系统里不也挺好吗？ {#问-既然它已经能这样正常工作-放进基本系统里不也挺好吗}

答：先好好用起来，然后写报告吧。目前还不能断言它的质量是否足以进入基本系统。至少在我接触过的范围内，它看起来还没达到那个水准。

## 参考文献 {#参考文献}

- [git](https://git-scm.com/)
- [got](https://gameoftrees.org/)
- [got、cvs、svn、git 的比较](https://gameoftrees.org/comparison.html)
- [常见问题与解答](https://gameoftrees.org/faq.html)
- [FOSDEM 2023 的演讲资料](https://www.openbsd.org/papers/fosdem2023-gotd.pdf)
- [EuroBSDcon 2019 的演讲资料](https://www.openbsd.org/papers/eurobsdcon2019-gameoftrees.pdf)
- [FreeBSD 的获取方法（使用 Git）](https://docs.freebsd.org/ja/books/handbook/mirrors/#git)

---

1. 摘自 [Game of Trees Goals](https://gameoftrees.org/goals.html)
2. [安装 Ports Collection](https://docs.freebsd.org/ja/books/handbook/ports/#ports-using-installation-methods)
