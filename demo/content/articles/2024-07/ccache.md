+++
title = "ccache 在构建 FreeBSD 的 buildworld 时的效率"
template = "page.html"
weight = 73
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/ccache.md"
nav_key = "articles/2024-07/ccache"
edit_path = "2024-07/ccache.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "portsnap 被淘汰了，本应由 git 代替，但结果我发现自己用的是 got", path = "@/articles/2024-07/git.md" }
next = { title = "关于对 FreeBSD 发布计划和生命周期的修订", path = "@/articles/2024-07/release.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 40, 59, 135, 257]
critical_text = "ccache 在构建 FreeBSD 的 buildworld 时的效率\nccache 在构建 FreeBSD 的 buildworld 时的效率 { ccache 在构建 freebsd 的 buildworld 时的效率} 原文：ccache で FreeBSD を buildworld した 場合 の 効率 について 作者：重村法克 2022 11 16 引言 { 引言} 虽然谈 已经有些晚了，但它作为加速构建的工具非常有名。查了一下，能查到的只有旧信息。最近 FreeBSD 的指定方法有所变化，却找不到相关的新信息，所以这次我主要讲这一点，并说明实际效果。 ※设置方法与以往不同，现在控制起来非常简单。 测试环境 { 测试环境} FreeBSD 13.0 RELEASE p5 FreeBSD 12.2 RELEASE p11 这次不讨论 的安装过程（也没有什么特别步骤）。不过为了调查磁盘使用量，我事先执行了以下命令，免得出现缓存不生效的情况。结论是：如果只是构建 FreeBSD，默认的 5GB 容量完全没有问题。 扩展缓存容量（5GB → 32GB） 另外，“字节”的 SI 前缀以 $10^3$ 为基本单位，所以想按 $2^{10}$ 计算时，必须像 这样明确写出（即便如此，显示也不会改变）。只写数字、不指定单位时，则按 解释。 配置（/etc/src.conf） { 配置 etc src conf} /etc/src.conf 如果只是想用 跑 \nccache 在构建 FreeBSD 的 buildworld 时的效率 {#ccache-在构建-freebsd-的-buildworld-时的效率}\n引言 {#引言}\n测试环境 {#测试环境}\n配置（/etc/src.conf） {#配置-etc-src-conf}\n执行 make buildworld {#执行-make-buildworld}\n第一次执行结果 {#第一次执行结果}\n第二次执行结果 {#第二次执行结果}\n清空统计信息后的第三次执行结果 {#清空统计信息后的第三次执行结果}\n试着清理一下 {#试着清理一下}\nbuildkernel 的示例 {#buildkernel-的示例}\nbuildworld 的示例 {#buildworld-的示例}\n总结 {#总结}\nccache 的代表性命令与选项 {#ccache-的代表性命令与选项}\n常见问题及解答 {#常见问题及解答}\n问：能不能在 `/etc/make.conf` 中设置？ {#问-能不能在-etc-make-conf-中设置}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# ccache 在构建 FreeBSD 的 buildworld 时的效率 {#ccache-在构建-freebsd-的-buildworld-时的效率}

- 原文：[ccache で FreeBSD を buildworld した 場合 の 効率 について](https://qiita.com/nanorkyo/items/db1374b5c821dfe5113c)
- 作者：重村法克
- 2022-11-16

## 引言 {#引言}

虽然谈 `ccache` 已经有些晚了，但它作为加速构建的工具非常有名。查了一下，能查到的只有旧信息。最近 FreeBSD 的指定方法有所变化，却找不到相关的新信息，所以这次我主要讲这一点，并说明实际效果。

※设置方法与以往不同，现在控制起来非常简单。

### 测试环境 {#测试环境}

- FreeBSD 13.0-RELEASE-p5
- FreeBSD 12.2-RELEASE-p11

这次不讨论 `ccache` 的安装过程（也没有什么特别步骤）。不过为了调查磁盘使用量，我事先执行了以下命令，免得出现缓存不生效的情况。结论是：如果只是构建 FreeBSD，默认的 5GB 容量完全没有问题。

**扩展缓存容量（5GB → 32GB）**

```sh,label=sh
ccache -M 32G
```

另外，“字节”的 SI 前缀以 $10^3$ 为基本单位，所以想按 $2^{10}$ 计算时，必须像 `32Gi` 这样明确写出（即便如此，显示也不会改变）。只写数字、不指定单位时，则按 `G` 解释。

### 配置（/etc/src.conf） {#配置-etc-src-conf}

**/etc/src.conf**

```ini,label=ini
WITH_CCACHE_BUILD= yes
```

如果只是想用 `ccache` 跑 `buildworld`，做好上面的设置就够了。现在已经不必再设置环境变量 `CC="ccache cc"`（这一点很重要！）。

`buildworld` 或 `buildkernel` 时，组件是否需要、是否会被编译安装，这些开关在 [src.conf(5)](https://man.freebsd.org/src.conf/) 里基本都有说明；不过我自己还没核对有没有遗漏（选项实在太多……）。

## 执行 make buildworld {#执行-make-buildworld}

我在没有缓存的状态下执行了 `make buildworld`。为了分析缓存命中率等信息，构建结束后又运行 `ccache -s` 取了统计数据。

### 第一次执行结果 {#第一次执行结果}

结果如下：几乎所有文件都编译了一遍。这次因为 `ccache` 本身有开销，耗时比正常编译稍长。另外也有少量重新编译，但最多也不到 0.2%，可以忽略。

**第一次执行结果（从无缓存状态开始构建）**

```
cache directory                     /root/.ccache
primary config                      /root/.ccache/ccache.conf
secondary config      (readonly)    /usr/local/etc/ccache.conf
cache hit (direct)                     5
cache hit (preprocessed)              77
cache miss                         46123
cache hit rate                      0.18 %
called for link                      116
ccache internal error                  1
unsupported code directive             3
no input file                          1
cleanups performed                     0
files in cache                    137311
cache size                           2.7 MB
max cache size                      32.0 GB
```

另外，实际缓存使用量没有反映出来，有些结果因此不太可信。这一点后面再说明。

### 第二次执行结果 {#第二次执行结果}

收集完上述数据后，我又执行了一次 `buildworld`，结果如下。这一轮其实 100% 命中了缓存，统计数字却显示 50.09%，原因后文会说明。

**第二次执行结果（在已有缓存的状态下构建）**

```
cache directory                     /root/.ccache
primary config                      /root/.ccache/ccache.conf
secondary config      (readonly)    /usr/local/etc/ccache.conf
cache hit (direct)                 45050
cache hit (preprocessed)            1237
cache miss                         46123
cache hit rate                     50.09 %
called for link                      232
ccache internal error                  2
unsupported code directive             6
no input file                          2
cleanups performed                     0
files in cache                    137454
cache size                           2.7 MB
max cache size                      32.0 GB
```

### 清空统计信息后的第三次执行结果 {#清空统计信息后的第三次执行结果}

执行 `ccache -z` 清空统计信息后，我再次运行 `buildworld`，结果如下。第二轮没能看清的“100% 命中”，这次可以确认了。由于完全没有编译，`buildworld` 的执行时间大大缩短。

**清空统计信息后的第三次执行结果（在已有缓存的状态下构建）**

```sh,label=sh
cache directory                     /root/.ccache
primary config                      /root/.ccache/ccache.conf
secondary config      (readonly)    /usr/local/etc/ccache.conf
cache hit (direct)                 45186
cache hit (preprocessed)            1019
cache miss                             0
cache hit rate                    100.00 %
called for link                      116
ccache internal error                  1
unsupported code directive             3
no input file                          1
cleanups performed                     0
files in cache                    137578
cache size                           2.7 MB
max cache size                      32.0 GB
```

### 试着清理一下 {#试着清理一下}

关于缓存大小没有反映出来的问题，执行 `ccache -c` 后，统计数据就更新正确了。

**清理后正常化的统计信息**

```sh,label=sh
cache directory                     /root/.ccache
primary config                      /root/.ccache/ccache.conf
secondary config      (readonly)    /usr/local/etc/ccache.conf
cache hit (direct)                 45186
cache hit (preprocessed)            1019
cache miss                             0
cache hit rate                    100.00 %
called for link                      116
ccache internal error                  1
unsupported code directive             3
no input file                          1
cleanups performed                     0
files in cache                    137578
cache size                           4.5 GB
max cache size                      32.0 GB
```

如你所见，5GB 的缓存也勉强够用。

## buildkernel 的示例 {#buildkernel-的示例}

[karl](https://twitter.com/karl0204) 提供了以下环境下 `make buildkernel` 的测量结果，我整理成了表格。

- CPU： AMD Ryzen9 3900（3.10GHz／4.30GHz）
- 内存：32GB
- 存储：WesternDigital SN550（NVMe 连接）· ZFS 操作
- 构建目标：FreeBSD 14-CURRENT

| 构建步骤                    | 无 CCache 时间 | 有 CCache 时间 |
| ----------------------- | ----------- | ----------- |
| `make buildkernel`      | 1406 秒      | 837 秒       |
| `make -j4 buildkernel`  | 366 秒       | -           |
| `make -j8 buildkernel`  | 200 秒       | -           |
| `make -j12 buildkernel` | 155 秒       | 82 秒        |
| `make -j16 buildkernel` | 136 秒       | -           |
| `make -j20 buildkernel` | 123 秒       | -           |
| `make -j24 buildkernel` | 115 秒       | 55 秒        |

另外据他说明，CPU 资源并没有全部用满。

## buildworld 的示例 {#buildworld-的示例}

- CPU：Intel Pentium N4200（1.10GHz／2.50GHz·Apollo Lake·Goldmont 架构）
- 内存：16GB
- 存储：Transcend MTS400S（SATA 连接）· ZFS 操作
- 构建目标：12.2-RELEASE-p11

| 构建步骤※        | 构建时间    |
| ------------ | ------- |
| 无 CCache     | 22317 秒 |
| 有 CCache（一轮） | 25603 秒 |
| 有 CCache（二轮） | 3841 秒  |
| 有 CCache（三轮） | 3854 秒  |

※均指定了 `make -j5 buildworld`

## 总结 {#总结}

- 无论构建并行度（`-j` 选项）高低，100% 命中缓存都能把时间缩短数倍（构建时间只剩原来的几分之一）。
- 效果方面，几乎全由 C 语言构成的 `buildkernel` 约为两倍，包含 LLVM 这类重型构建的 `buildworld` 则约为六倍。
- 刚引入 ccache 时开销增加 14%，但作为换取第二次及以后提速效果的代价，这点开销可以忽略。
- 在开发等场景中，经常改一点就要重新构建，这时 ccache 的效果非常明显。
- 本次还表明，纯粹的重新构建可以做到 100% 不编译。执行 `make clean` 删除对象文件后，我也确认了这一点。
- 近年 FreeBSD 的开发环境（LLVM）构建越来越耗时，而 ccache 能大幅缩短它（无论时间还是内存占用），效果很大。
- 话虽如此，首次编译仍然需要内存，小内存环境下构建依旧吃力。

### ccache 的代表性命令与选项 {#ccache-的代表性命令与选项}

或许因为 ccache 本身比较简单，这方面的资料不多，下面简单整理一下常用命令与选项。

| 命令            | 含义                    | 备注             |
| ------------- | --------------------- | -------------- |
| `ccache -M n` | 设置缓存容量（未指定单位时默认为 `G`） | 指定最大缓存容量※      |
| `ccache -s`   | 显示统计信息                |                |
| `ccache -z`   | 清除统计信息                |                |
| `ccache -c`   | 清理缓存目录                | 清理操作不会删除已缓存的数据 |
| `ccache -C`   | 删除缓存                  |                |

※`n` 可指定的后缀包括：“`k`”、“`M`”、“`G`”、“`T`”、“`Ki`”、“`Mi`”、“`Gi`”、“`Ti`”。

## 常见问题及解答 {#常见问题及解答}

### 问：能不能在 `/etc/make.conf` 中设置？ {#问-能不能在-etc-make-conf-中设置}

答：`/etc/make.conf` 一定会被读取，所以实际上等同于在 `/etc/src.conf` 中设置。但如果在 FreeBSD 构建以外的场合引用了这个设置，行为就无法保证。不介意的话，写在 `/etc/make.conf` 里也没有问题。不过为了与同样读取 `make` 命令的其他构建区分开，建议还是写在 `/etc/src.conf` 中。
