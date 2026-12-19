+++
title = "如何在 FreeBSD 中指定 CPU 类型"
template = "page.html"
weight = 65
date = 2026-12-17T15:12:15+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2024-07/cpu.md"
nav_key = "articles/2024-07/cpu"
edit_path = "2024-07/cpu.md"
updated = "2026-12-17T15:12:15+08:00"
prev = { title = "配置自己的 VPN——基于 OpenBSD、Wireguard、IPv6 和广告拦截", path = "@/articles/2024-07/Make-Your-Own-VPN---Wireguard-Ipv6-and-Ad-Blocking-Included.md" }
next = { title = "使用 BIOS 引导和 UEFI 引导的 GPT 分区的区别和制作方法", path = "@/articles/2024-07/uefi.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 59, 257]
critical_text = "如何在 FreeBSD 中指定 CPU 类型\n如何在 FreeBSD 中指定 CPU 类型 { 如何在 freebsd 中指定 cpu 类型} FreeBSD での CPUTYPE の 指定方法 作者：重村法克 发布于 2021 年 03 月 11 日，最后更新于 2021 年 03 月 18 日 引言 { 引言} 查 的指定方法时 [1]，我忽然想到：说起来还真没见过相关的日文文档……于是下定决心，留下这份调查笔记。 这些指定基本上是不断追加的，所以我打算按操作系统版本逐一比较 [1] 的差异。先把已经查过的版本列在这里，供你参考。另外，大小写是有区分的。 如果你用的是最新的 CPU，而表中没有列出该型号，请指定最接近的一代 。大多数 CPU 都继承了旧架构的功能 [2]，所以应该不会生成太差的代码。 那么， 是什么呢？它是 中使用的变量，用来指定你正在使用的 CPU，这样编译时就能生成针对该 CPU 优化的代码。用软件包系统管理的人则与此无关 [3]。 注意事项 { 注意事项} 这里列出的内容，并不保证能针对旧的 CPU 架构编译。 特别是编译器从 GCC 4 换成 LLVM 时，原本能用的 可能已经不能用了。 本文从 10.0 RELEASE 查起，更早的版本不再调查。 其他架构怎么办……关系复杂，先后顺序也弄不清 [4]，不太好说明。 比如其他架构有的已经移除（如 IA64、SPARC64），有的新增（如 AARCH6\n如何在 FreeBSD 中指定 CPU 类型 {#如何在-freebsd-中指定-cpu-类型}\n引言 {#引言}\n注意事项 {#注意事项}\n`CPUTYPE`（amd64 环境及 i386 环境） {#cputype-amd64-环境及-i386-环境}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 如何在 FreeBSD 中指定 CPU 类型 {#如何在-freebsd-中指定-cpu-类型}

- [FreeBSD での CPUTYPE の 指定方法](https://qiita.com/nanorkyo/items/e0417d8c1388750cb72c)
- 作者：重村法克
- 发布于 2021 年 03 月 11 日，最后更新于 2021 年 03 月 18 日

## 引言 {#引言}

查 `CPUTYPE` 的指定方法时 [1]，我忽然想到：说起来还真没见过相关的日文文档……于是下定决心，留下这份调查笔记。

这些指定基本上是不断追加的，所以我打算按操作系统版本逐一比较 `bsd.cpu.mk` [1] 的差异。先把已经查过的版本列在这里，供你参考。另外，大小写是有区分的。

如果你用的是最新的 CPU，而表中没有列出该型号，请指定最接近的一代 `CPUTYPE`。大多数 CPU 都继承了旧架构的功能 [2]，所以应该不会生成太差的代码。

那么，`CPUTYPE` 是什么呢？它是 `/etc/make.conf` 中使用的变量，用来指定你正在使用的 CPU，这样编译时就能生成针对该 CPU 优化的代码。用软件包系统管理的人则与此无关 [3]。

## 注意事项 {#注意事项}

- 这里列出的内容，并不保证能针对旧的 CPU 架构编译。
- 特别是编译器从 GCC 4 换成 LLVM 时，原本能用的 `CPUTYPE` 可能已经不能用了。
- 本文从 10.0-RELEASE 查起，更早的版本不再调查。
- 其他架构怎么办……关系复杂，先后顺序也弄不清 [4]，不太好说明。
- 比如其他架构有的已经移除（如 IA64、SPARC64），有的新增（如 AARCH64、RISC-V），变化很多。

## `CPUTYPE`（amd64 环境及 i386 环境） {#cputype-amd64-环境及-i386-环境}

※已调查版本：13.0、12.2、12.1、12.0、11.4、11.3、11.2、11.1、11.0、10.4、10.3、10.2、10.1、10.0

- 尽量将较新的项目排在前面
- 想要区分 amd64/i386 通用的 CPU 与仅支持 i386 的 CPU
- 像“`Opteron` 支持 SSE3 的时候是哪代？”、“`Blue Lightning` 啊 `Cyrix` 啊 `NexGen` 啊，这些满满的回忆都去哪了！”……等等。

| 导入版本        | CPUTYPE（别名）                 | CPU 代号（架构名称）           | 备注                                  |
| ----------- | --------------------------- | ---------------------- | ----------------------------------- |
| 13.0        | `tigerlake`                 | Intel Tiger Lake       |                                     |
| 13.0        | `cooperlake`                | Intel Cooper Lake      |                                     |
| 13.0        | `cascadelake`               | Intel Cascade Lake     |                                     |
| 11.3 / 12.1 | `icelake-server`            | Intel Ice Lake-SP      |                                     |
| 11.3 / 12.1 | `icelake-client`            | Intel Ice Lake         |                                     |
| 11.2 / 12.1 | `cannonlake`                | Intel Cannon Lake      |                                     |
| 11.3 / 12.1 | `skylake-avx512`（`skx`）     | Intel Skylake          |                                     |
| 11.2        | `skylake-avx512`            | Intel Skylake          |                                     |
| 11.0        | `skylake`                   | Intel Skylake          |                                     |
| 11.0        | `broadwell`                 | Intel Broadwell        |                                     |
| 11.0        | `haswell`（`core-avx2`）      | Intel Haswell          |                                     |
| 11.0        | `ivybridge`（`core-avx-i`）   | Intel IvyBridge        |                                     |
| 11.0        | `sandybridge`（`corei7-avx`） | Intel SandyBridge      |                                     |
| 10.0        | `core-avx-i`                | Intel IvyBridge        |                                     |
| 10.0        | `corei7-avx`                | Intel SandyBridge      |                                     |
| 13.0        | `znver2`                    | AMD Zen2               |                                     |
| 11.2        | `znver1`                    | AMD Zen                |                                     |
| 11.0        | `bdver4`                    | AMD Excavator          |                                     |
| 10.1        | `bdver3`                    | AMD Steamroller        |                                     |
| 10.0        | `bdver2`                    | AMD Piledriver         |                                     |
| 10.0        | `bdver1`                    | AMD Bulldozer          |                                     |
| 13.0        | `btver2`                    | AMD Jaguar             |                                     |
| 10.0        | `btver1`                    | AMD Bobcat             |                                     |
| 11.3 / 12.1 | `tremont`                   | Intel Tremont          |                                     |
| 11.3 / 12.1 | `goldmont-plus`             | Intel Goldmont+        |                                     |
| 11.2        | `goldmont`                  | Intel Goldmont         |                                     |
| 11.0        | `silvermont`（`slm`）         | Intel Silvermont       |                                     |
| 10.1        | `slm`                       | Intel Silvermont       |                                     |
| 11.0        | `bonnell`（`atom`）           | Intel Bonnell          |                                     |
| 10.0        | `atom`                      | Intel Bonnell          |                                     |
| 11.2 / 12.1 | `knm`                       | Intel Knights Mill     |                                     |
| 11.0        | `knl`                       | Intel Knights Landing  |                                     |
| 10.0        | `penryn`                    | Intel Penryn           |                                     |
| 10.0        | `core2`                     | Intel Core2            |                                     |
| 10.0        | `westmere`                  | Intel Westmere         |                                     |
| 10.0        | `nehalem`（`corei7`）         | Intel Nehalem          |                                     |
| 10.0        | `yonah`                     | Intel Yonah            |                                     |
| 10.0        | `prescott`（`core`）          | Intel Prescott         | 原文表格作 “Intel Prescot”（译注）              |
| 10.0        | `nocona`（`prescott`）        | Intel Nocona           | 在 amd64 环境中，`prescott` 被视为 `nocona` |
| 10.0        | `pentium4`（`p4`）            | Intel Pentium 4        |                                     |
| 10.0        | `pentium4m`（`p4m`）          | Intel Pentium 4M       |                                     |
| 10.0        | `pentium3`（`p3`）            | Intel Pentium 3        |                                     |
| 10.0        | `pentium3m`（`p3m`）          | Intel Pentium 3M       |                                     |
| 10.0        | `pentium-m`（`p-m`）          | Intel Pentium M        |                                     |
| 10.0        | `pentium2`（`p2`）            | Intel Pentium 2        |                                     |
| 10.0        | `pentiumpro`（`i686`）        | Intel Pentium Pro      | FreeBSD 13/i386 的最低要求               |
| 10.0        | `pentium-mmx`（`i586/mmx`）   | Intel Pentium MMX      |                                     |
| 10.0        | `pentium`（`i586`）           | Intel Pentium          |                                     |
| 10.0        | `i486`                      | Intel i80486           |                                     |
| 10.0        | `i386`                      | Intel i80386           |                                     |
| 10.0        | `opteron-sse3`              | AMD Opteron            |                                     |
| 10.0        | `athlon64-sse3`             | AMD Athlon64           |                                     |
| 10.0        | `k8-sse3`                   | AMD K8                 |                                     |
| 10.0        | `opteron`                   | AMD Opteron            |                                     |
| 10.0        | `amdfam10`（`barcelona`）     | AMD K10                |                                     |
| 10.0        | `athlon64`                  | AMD Athlon64           |                                     |
| 10.0        | `athlon-fx`                 | AMD Athlon FX          |                                     |
| 10.0        | `athlon-mp`                 | AMD Athlon MP          |                                     |
| 10.0        | `athlon-xp`                 | AMD Athlon XP          |                                     |
| 10.0        | `athlon-4`                  | AMD Athlon 4           |                                     |
| 10.0        | `x86-64`                    | AMD Opteron            | FreeBSD/amd64 的最低要求                 |
| 10.0        | `k8`                        | AMD K8                 |                                     |
| 11.0        | `athlon`（`k7`）              | AMD Athlon             |                                     |
| 10.0        | `athlon`                    | AMD Athlon             |                                     |
| 10.0        | `athlon-tbird`              | AMD Athlon Thunderbird |                                     |
| 10.0        | `k7`                        | AMD K7                 |                                     |
| 10.0        | `k6`                        | AMD K6                 |                                     |
| 10.0        | `k6-2`                      | AMD K6-2               |                                     |
| 10.0        | `k6-3`                      | AMD K6-3               |                                     |
| 10.0        | `geode`                     | NSC Geode              |                                     |
| 10.0        | `k5`                        | AMD K5                 | 与 `pentium` 处理类似（不确定是否为别名）          |
| 10.0        | `crusoe`                    | Transmeta Crusoe       |                                     |
| 10.0        | `c7`                        | VIA C7                 | 与 `c3-m` 处理类似                       |
| 10.0        | `c3-2`                      | VIA C3-2               |                                     |
| 10.0        | `c3`                        | VIA C3                 |                                     |
| 10.0        | `winchip2`                  | Centaur WinChip 2      |                                     |
| 10.0        | `winchip2-c6`               | Centaur WinChip C6     |                                     |

1. `/usr/share/mk/bsd.cpu.mk`
2. 偶尔也有回归原点的架构。
3. 因为软件包是按包构建系统内指定的 CPUTYPE 编译的。
4. 指向上兼容与向下兼容的关系。
