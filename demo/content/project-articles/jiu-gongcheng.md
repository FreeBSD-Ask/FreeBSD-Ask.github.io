+++
title = "旧版 FreeBSD 发布工程"
template = "page.html"
weight = 28
date = 2026-12-15T23:17:30+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/jiu-gongcheng.md"
nav_key = "project-articles/jiu-gongcheng"
edit_path = "jiu-gongcheng.md"
updated = "2026-12-15T23:17:30+08:00"
prev = { title = "FreeBSD 中的 Linux® 仿真", path = "@/project-articles/freebsd-zhong-de-linux-fang-zhen.md" }
next = { title = "镜像 FreeBSD", path = "@/project-articles/jing-xiang-freebsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "旧版 FreeBSD 发布工程\n旧版 FreeBSD 发布工程 { 旧版 freebsd 发布工程} 原文：Legacy FreeBSD Release Engineering 摘要 { 摘要} 注意 本文已过时，无法准确描述 FreeBSD 发布工程团队当前的发布流程。保留本文仅为存档。FreeBSD 发布工程团队当前使用的流程可参阅 FreeBSD 发布工程 一文。 本文介绍 FreeBSD 发布工程团队制作 FreeBSD 操作系统生产质量版本所采用的方法。文中详述官方 FreeBSD 发布所遵循的流程，并为有意制作定制 FreeBSD 版本（用于企业部署或商业产品化）的读者介绍可用的工具。 1. 介绍 { 1 介绍} FreeBSD 的开发过程非常开放。FreeBSD 由世界各地数千人的贡献汇聚而成。FreeBSD 项目向公众提供 Subversion 访问权限，使他人可以查看日志信息、开发分支之间的差异（补丁），以及正式源代码管理带来的其他效率提升。这对吸引更多有才华的开发者加入 FreeBSD 帮助极大。然而，我想每个人都会同意：如果把主仓库的写权限向互联网上的所有人开放，混乱很快就会显现。因此，只有约 300 名经过“挑选”的人拥有 Subversion 仓库的写权限。这些 FreeBSD 提交者 通常承担 FreeBSD 开发的主体工作。一个经选举产生的核心团队由开发者组成，为项目提供一定程度的指\n旧版 FreeBSD 发布工程 {#旧版-freebsd-发布工程}\n摘要 {#摘要}\n1. 介绍 {#_1-介绍}\n1.1. 本文介绍的内容 {#_1-1-本文介绍的内容}\n2. 发布流程 {#_2-发布流程}\n2.1. 代码审查 {#_2-1-代码审查}\n2.2. 最终发布清单 {#_2-2-最终发布清单}\n2.2.1. 创建发布分支 {#_2-2-1-创建发布分支}\nsvn log -v $FSVN/stable/9\nsvn cp $FSVN/stable/9@REVISION $FSVN/releng/9.2\nsvn co $FSVN/releng/9.2 src\n2.2.2. 更新版本号 {#_2-2-2-更新版本号}\n2.2.3. 创建发布标签 {#_2-2-3-创建发布标签}\nsvn cp $FSVN/releng/9.2 $FSVN/release/9.2.0\n3. 发布构建 {#_3-发布构建}\n3.1. 构建发布 {#_3-1-构建发布}\ncd /usr/src/release\nsh generate-release.sh release/9.2.0 /local3/release\n3.2. 贡献的软件（“ports”） {#_3-2-贡献的软件-ports}\n3.3. 发布 ISO {#_3-3-发布-iso}\n3.3.1. 光盘 1 {#_3-3-1-光盘-1}\n3.3.2. 光盘 2 {#_3-3-2-光盘-2}\n3.3.3. 多卷支持 {#_3-3-3-多卷支持}\n4. 分发 {#_4-分发}\n4.1. FTP 站点 {#_4-1-ftp-站点}\n4.2. 光盘复制 {#_4-2-光盘复制}\n5. 可扩展性 {#_5-可扩展性}\n5.1. 脚本化 `bsdinstall` {#_5-1-脚本化-bsdinstall}\n6. FreeBSD 4.4 的经验教训 {#_6-freebsd-4-4-的经验教训}\n7. 未来方向 {#_7-未来方向}\n8. 致谢 {#_8-致谢}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 旧版 FreeBSD 发布工程 {#旧版-freebsd-发布工程}

- 原文：[Legacy FreeBSD Release Engineering](https://docs.freebsd.org/en/articles/releng/)

## 摘要 {#摘要}

> **注意**
>
>本文已过时，无法准确描述 FreeBSD 发布工程团队当前的发布流程。保留本文仅为存档。FreeBSD 发布工程团队当前使用的流程可参阅 [FreeBSD 发布工程](https://docs.freebsd.org/en/articles/freebsd-releng/) 一文。

本文介绍 FreeBSD 发布工程团队制作 FreeBSD 操作系统生产质量版本所采用的方法。文中详述官方 FreeBSD 发布所遵循的流程，并为有意制作定制 FreeBSD 版本（用于企业部署或商业产品化）的读者介绍可用的工具。

## 1. 介绍 {#_1-介绍}

FreeBSD 的开发过程非常开放。FreeBSD 由世界各地数千人的贡献汇聚而成。FreeBSD 项目向公众提供 [Subversion](https://subversion.apache.org/) 访问权限，使他人可以查看日志信息、开发分支之间的差异（补丁），以及正式源代码管理带来的其他效率提升。这对吸引更多有才华的开发者加入 FreeBSD 帮助极大。然而，我想每个人都会同意：如果把主仓库的写权限向互联网上的所有人开放，混乱很快就会显现。因此，只有约 300 名经过“挑选”的人拥有 Subversion 仓库的写权限。这些 [FreeBSD 提交者](https://docs.freebsd.org/en/articles/contributors/#staff-committers) 通常承担 FreeBSD 开发的主体工作。一个经选举产生的[核心团队](https://www.freebsd.org/administration/#t-core)由开发者组成，为项目提供一定程度的指导。

`FreeBSD` 的开发节奏极快，主开发分支不适合公众日常使用。特别是，需要稳定化工作，把开发系统打磨成生产质量的发布版本。为解决这一矛盾，开发在多条并行的轨道上继续。主开发分支是 Subversion 树的 *HEAD*（也称 *trunk*），称为“FreeBSD-CURRENT”，简称 `-CURRENT`。

项目还维护一组更稳定的分支，称为“FreeBSD-STABLE”，简称 `-STABLE`。所有分支都存放在 FreeBSD 项目维护的主 Subversion 仓库中。FreeBSD-CURRENT 是 FreeBSD 开发的“最前沿”，所有新改动首先进入该系统。FreeBSD-STABLE 是主要版本所基于的开发分支。改动以不同的节奏进入该分支，并且通常假定这些改动已先进入 FreeBSD-CURRENT，并经用户社区充分测试。

分支名中的 *stable* 指项目承诺的应用二进制接口（ABI）稳定性。这意味着，在同一分支的较旧系统版本上编译的用户应用程序，可以在该分支的较新系统上运行。与以往的发布版本相比，ABI 稳定性已有大幅改善。在大多数情况下，来自较旧 *STABLE* 系统的二进制文件可以不加修改地在较新系统上运行，包括 *HEAD*，前提是不使用系统管理接口。

在两次发布之间的过渡期，FreeBSD 项目的构建机器每周自动构建快照，可从 `https:/download.FreeBSD.org/snapshots/` 下载。二进制发布快照广泛可得，用户社区又习惯用 Subversion 和 `make buildworld`（[重建世界](https://docs.freebsd.org/en/books/handbook/cutting-edge/#makeworld)）跟进 -STABLE 开发，这两点使 FreeBSD-STABLE 在主要发布前的质量保证活动启动之前就保持在非常可靠的状态。

除安装 ISO 快照外，每周还提供虚拟机镜像，供 VirtualBox、qemu 或其他流行仿真软件使用。虚拟机镜像可从 `https://download.FreeBSD.org/snapshots/VM-IMAGES/` 下载。

虚拟机镜像经 [xz(1)](https://man.freebsd.org/cgi/man.cgi?query=xz&sektion=1&format=html) 压缩后约 150MB，附加到虚拟机时包含一个 10GB 的稀疏文件系统。

在整个发布周期中，用户不断提交缺陷报告与功能请求。问题报告通过 <https://www.freebsd.org/support/bugreports/> 提供的网页界面录入 Bugzilla 数据库。

为服务最保守的用户，FreeBSD 4.3 引入了独立的发布分支。这些发布分支在最终版本发布前不久创建。发布之后，只有最关键的安全修复与新增内容会合并到发布分支。除通过 Subversion 更新源代码外，还提供二进制补丁包，用于让 *releng/X.Y* 分支上的系统保持最新。

### 1.1. 本文介绍的内容 {#_1-1-本文介绍的内容}

本文以下各节介绍：

- [发布流程](https://docs.freebsd.org/en/articles/releng/#release-proc)：发布工程流程中通向实际系统构建的各个阶段。
- [发布构建](https://docs.freebsd.org/en/articles/releng/#release-build)：实际的构建过程。
- [可扩展性](https://docs.freebsd.org/en/articles/releng/#extensibility)：第三方如何扩展基础发布。
- [FreeBSD 4.4 的经验教训](https://docs.freebsd.org/en/articles/releng/#lessons-learned)：通过发布 FreeBSD 4.4 学到的一些经验。
- [未来方向](https://docs.freebsd.org/en/articles/releng/#future)：开发的未来方向。

## 2. 发布流程 {#_2-发布流程}

FreeBSD 的新版本大约每四个月从 -STABLE 分支发布一次。发布流程在预定发布日期前 70 至 80 天逐步启动：发布工程师向开发邮件列表发信，提醒开发者距代码冻结只剩 15 天可用于集成新改动。这段时间里，许多开发者会进行所谓的“MFC 清扫”。

MFC 是“Merge From CURRENT”的缩写，指把经过测试的改动从 -CURRENT 开发分支合并到 -STABLE 分支的过程。项目政策要求任何改动都必须先应用到 trunk，并在 -CURRENT 用户完成充分的外部测试之后再合并到 -STABLE 分支（开发者应当在提交到 -CURRENT 之前充分测试这些改动，但一个人不可能穷尽通用操作系统的所有用法）。最短 MFC 期为 3 天，通常只用于琐碎或关键的缺陷修复。

### 2.1. 代码审查 {#_2-1-代码审查}

预定发布日期前 60 天，源代码仓库进入“代码冻结”。在此期间，对 -STABLE 分支的所有提交都必须获得发布工程团队（`re@FreeBSD.org`）的批准。该批准流程在技术上由预提交钩子（pre-commit hook）强制执行。此期间允许的改动包括：

- 缺陷修复。
- 文档更新。
- 任何类型的安全相关修复。
- 设备驱动的小幅改动，例如添加新的 Device ID。
- 来自厂商的驱动更新。
- 发布工程团队在权衡潜在风险后认为合理的其他改动。

代码冻结开始后不久，构建并发布一个 *BETA1* 镜像，用于广泛测试。冻结期间，每两周至少发布一个 beta 镜像或候选版本，直到最终发布就绪。在最终发布前的几天里，发布工程团队与安全官团队、文档维护者以及 Ports 维护者保持持续沟通，确保一次成功发布所需的各个组件都已就位。

当 BETA 镜像的质量足够令人满意、且不再计划大规模且可能带来风险的改动时，创建发布分支，并从发布分支构建*候选发布*（RC）镜像，而不再从 STABLE 分支构建 BETA 镜像。同时，STABLE 分支上的冻结解除，发布分支进入“硬代码冻结”：除非涉及严重的缺陷修复或安全问题，否则很难为系统的新改动给出理由。

### 2.2. 最终发布清单 {#_2-2-最终发布清单}

当多个 BETA 镜像已发布供广泛测试、所有重大问题都已解决时，就可以开始最终发布的“打磨”。

#### 2.2.1. 创建发布分支 {#_2-2-1-创建发布分支}

> **注意**
>
>以下所有示例中，`$FSVN` 指 FreeBSD Subversion 仓库的位置，即 `svn+ssh://svn.FreeBSD.org/base/`。

FreeBSD 各分支在 Subversion 中的布局见[提交者指南](https://docs.freebsd.org/en/articles/committers-guide/#subversion-primer-base-layout)。创建分支的第一步，是确定你要以 `stable/X` 源代码中的哪个修订版为分支起点。

```sh,label=sh
# svn log -v $FSVN/stable/9
```

下一步是创建*发布分支*：

```sh,label=sh
# svn cp $FSVN/stable/9@REVISION $FSVN/releng/9.2
```

该分支可以检出：

```sh,label=sh
# svn co $FSVN/releng/9.2 src
```

> **注意**
>
>创建 `releng` 分支和 `release` 标签的工作由[发布工程团队](https://www.freebsd.org/administration/#t-re)完成。

![FreeBSD 开发分支](../images/releng/branches-head.png)

![FreeBSD 3.x STABLE 分支](../images/releng/branches-releng3.png)

![FreeBSD 4.x STABLE 分支](../images/releng/branches-releng4.png)

![FreeBSD 5.x STABLE 分支](../images/releng/branches-releng5.png)

![FreeBSD 6.x STABLE 分支](../images/releng/branches-releng6.png)

![FreeBSD 7.x STABLE 分支](../images/releng/branches-releng7.png)

![FreeBSD 8.x STABLE 分支](../images/releng/branches-releng8.png)

![FreeBSD 9.x STABLE 分支](../images/releng/branches-releng9.png)

#### 2.2.2. 更新版本号 {#_2-2-2-更新版本号}

在最终版本可以打标签、构建并发布之前，需要修改以下文件，以反映正确的 FreeBSD 版本号：

- **doc/en_US.ISO8859-1/books/handbook/mirrors/chapter.xml**
- **doc/en_US.ISO8859-1/books/porters-handbook/book.xml**
- **doc/en_US.ISO8859-1/htdocs/cgi/ports.cgi**
- **ports/Tools/scripts/release/config**
- **doc/shared/xml/freebsd.ent**
- **src/Makefile.inc1**
- **src/UPDATING**
- **src/gnu/usr.bin/groff/tmac/mdoc.local**
- **src/release/Makefile**
- **src/release/doc/en_US.ISO8859-1/shared/xml/release.dsl**
- **src/release/doc/shared/examples/Makefile.relnotesng**
- **src/release/doc/shared/xml/release.ent**
- **src/sys/conf/newvers.sh**
- **src/sys/sys/param.h**
- **src/usr.sbin/pkg_install/add/main.c**
- **doc/en_US.ISO8859-1/htdocs/search/opensearch/man.xml**

发布说明和勘误文件也需要为新版本调整（在发布分支上），并适当截断（在 stable/current 分支上）：

- **src/release/doc/en_US.ISO8859-1/relnotes/common/new.xml**
- **src/release/doc/en_US.ISO8859-1/errata/article.xml**

应更新 Sysinstall，注明可用 Ports 的数量以及 [Ports 集合](https://ports.FreeBSD.org) 所需的磁盘空间。该信息目前保存在 **src/usr.sbin/bsdinstall/dist.c** 中。

发布构建完成后，还需要更新若干文件，向外界宣布这次发布。这些文件的路径相对于 `doc/` Subversion 树中的 `head/` 目录。

- **share/images/articles/releng/branches-relengX.pic**
- **head/shared/xml/release.ent**
- **en_US.ISO8859-1/htdocs/releases/\***
- **en_US.ISO8859-1/htdocs/releng/index.xml**
- **share/xml/news.xml**

另外，更新“BSD 家族树”文件：

- **src/shared/misc/bsd-family-tree**

#### 2.2.3. 创建发布标签 {#_2-2-3-创建发布标签}

当最终发布就绪时，以下命令会创建 `release/9.2.0` 标签。

```sh,label=sh
# svn cp $FSVN/releng/9.2 $FSVN/release/9.2.0
```

文档与 Ports 的管理者负责用 `tags/RELEASE_9_2_0` 标签为各自的树打标签。

用 Subversion 的 `svn cp` 命令创建*发布标签*时，这一操作标识出源代码在某一特定时刻的状态。通过创建标签，我们确保日后的发布构建者总能使用与创建 FreeBSD 项目官方发布时相同的源代码。

## 3. 发布构建 {#_3-发布构建}

任何拥有一台快速机器并能访问源代码仓库的人都能构建 FreeBSD“发布”。（这应当包括所有人，因为我们提供 Subversion 访问！详情见[手册中的 Subversion 部分](https://docs.freebsd.org/en/books/handbook/#svn)。）*唯一*的特殊要求是 [md(4)](https://man.freebsd.org/cgi/man.cgi?query=md&sektion=4&format=html) 设备必须可用。如果内核没有加载该设备，那么在创建引导介质阶段执行 [mdconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=mdconfig&sektion=8&format=html) 时，内核模块应当会自动加载。构建发布所需的所有工具都在 Subversion 仓库的 **src/release** 中。这些工具旨在提供一致的方式来构建 FreeBSD 发布。实际上，只需一条命令就能构建完整发布，包括创建可刻录到 CDROM 或 DVD 的 ISO 镜像，以及一个 FTP 安装目录。[release(7)](https://man.freebsd.org/cgi/man.cgi?query=release&sektion=7&format=html) 完整记录了用于构建发布的 `src/release/generate-release.sh` 脚本。`generate-release.sh` 是对 Makefile 目标 `make release` 的封装。

### 3.1. 构建发布 {#_3-1-构建发布}

[release(7)](https://man.freebsd.org/cgi/man.cgi?query=release&sektion=7&format=html) 记录了构建 FreeBSD 发布所需的确切命令。以下命令序列可以构建 9.2.0 发布：

```sh,label=sh
# cd /usr/src/release
# sh generate-release.sh release/9.2.0 /local3/release
```

运行这些命令后，所有准备好的发布文件位于 **/local3/release/R** 目录中。

发布的 **Makefile** 可以拆成几个独立的步骤。

- 在独立的目录层级中用 `make installworld` 创建一个经过净化的系统环境。
- 从 Subversion 检出一份干净的系统源代码、文档与 Ports 到发布构建层级中。
- 在 chroot 环境中填充 **/etc** 与 **/dev**。
- chroot 进入发布构建层级，使外部环境更难污染这次构建。
- 在 chroot 环境中执行 `make world`。
- 构建与 Kerberos 相关的二进制文件。
- 构建 **GENERIC** 内核。
- 创建一个暂存目录树，二进制发行包将在其中构建和打包。
- 构建并安装文档工具链，用于把文档源（SGML）转换为随发布一同提供的 HTML 与文本文档。
- 构建并安装文档本身（用户手册、教程、发布说明、硬件兼容性列表等）。
- 把二进制文件与源代码打包成分发用的 tarball。
- 创建 FTP 安装层级。
- *（可选）* 为 CDROM/DVD 介质创建 ISO 镜像。

有关发布构建基础设施的更多信息，见 [release(7)](https://man.freebsd.org/cgi/man.cgi?query=release&sektion=7&format=html)。

> **注意**
>
>从 **/etc/make.conf** 中删除任何站点特定的设置很重要。例如，分发在把 `CPUTYPE` 设为某个特定处理器的系统上构建的二进制文件并不明智。

### 3.2. 贡献的软件（“ports”） {#_3-2-贡献的软件-ports}

[FreeBSD Ports 集合](https://ports.FreeBSD.org) 收录了 37000 多个可用于 FreeBSD 的第三方软件包。Ports 管理团队（`portmgr@FreeBSD.org`）负责维护一棵一致的 Ports 树，用以创建随 FreeBSD 官方发布一同提供的二进制包。

### 3.3. 发布 ISO {#_3-3-发布-iso}

从 FreeBSD 4.4 开始，FreeBSD 项目决定发布过去在 *BSDi/Wind River Systems/FreeBSD Mall*“官方”CDROM 发行版中出售的全部四个 ISO 镜像。四张光盘中的每一张都必须包含一个 **README.TXT** 文件，说明光盘的内容；一个 **CDROM.INF** 文件，提供光盘的元数据，以便 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html) 校验并使用光盘内容；以及一个 **filename.txt** 文件，提供光盘的清单。这个*清单*可以用一条简单的命令生成：

```sh,label=sh
/stage/cdrom# find . -type f | sed -e 's/^\.\///' | sort > filename.txt
```

每张光盘的具体要求如下所述。

#### 3.3.1. 光盘 1 {#_3-3-1-光盘-1}

第一张光盘几乎完全由 `make release` 生成。对 **disc1** 目录唯一应当做的改动，是添加一个 **tools** 目录，以及尽可能多地添加流行的第三方软件包，只要光盘装得下。**tools** 目录中放的是让用户可以从其他操作系统制作安装软盘的软件。这张光盘应做成可引导的，使现代 PC 用户无需制作安装软盘。

如果要包含自定义的 FreeBSD 内核，则必须更新 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html) 和 [release(7)](https://man.freebsd.org/cgi/man.cgi?query=release&sektion=7&format=html)，加入安装说明。相关代码位于 **src/release** 与 **src/usr.sbin/bsdinstall**。具体来说，需要更新 **src/release/Makefile**，以及 **src/usr.sbin/bsdinstall** 下的 **dist.c**、**dist.h**、**menus.c**、**install.c** 和 **Makefile**。此外还可以选择更新 **bsdinstall.8**。

#### 3.3.2. 光盘 2 {#_3-3-2-光盘-2}

第二张光盘也大部分由 `make release` 生成。这张光盘包含一个“实时文件系统”，可在 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html) 中使用，用于排查 FreeBSD 安装中的问题。这张光盘应当可引导，并且还应包含 **CVSROOT** 目录中 CVS 仓库的压缩副本，以及 **commerce** 目录中的商业软件演示。

#### 3.3.3. 多卷支持 {#_3-3-3-多卷支持}

Sysinstall 支持多卷软件包安装。这要求每张光盘都有一个 **INDEX** 文件，列出整套所有卷上的全部软件包，并额外用一个字段标明某个软件包位于哪一卷。整套中的每个卷还必须在 **cdrom.inf** 文件中设置 `CD_VOLUME` 变量，以便 bsdinstall 分辨各卷。当用户试图安装不在当前光盘上的软件包时，bsdinstall 会提示用户插入相应的光盘。

## 4. 分发 {#_4-分发}

### 4.1. FTP 站点 {#_4-1-ftp-站点}

当发布经过充分测试并打包完成，就必须更新主 FTP 站点。FreeBSD 官方的公共 FTP 站点都是某台主服务器的镜像，该服务器只对其他 FTP 站点开放，称为 `ftp-master`。发布就绪后，必须在 `ftp-master` 上修改以下文件：

- **/pub/FreeBSD/releases/arch/X.Y-RELEASE/**：`make release` 输出的可安装 FTP 目录。
- **/pub/FreeBSD/ports/arch/packages-X.Y-release/**：本次发布的完整软件包构建产物。
- **/pub/FreeBSD/releases/arch/X.Y-RELEASE/tools**：指向 **../../../tools** 的符号链接。
- **/pub/FreeBSD/releases/arch/X.Y-RELEASE/packages**：指向 **../../../ports/arch/packages-X.Y-release** 的符号链接。
- **/pub/FreeBSD/releases/arch/ISO-IMAGES/X.Y/X.Y-RELEASE-arch-\*.iso**：ISO 镜像。其中的 `*` 代表 **disc1**、**disc2** 等。若有 **disc1**，且另有一张替代的首张安装光盘（例如不含图形系统的精简安装盘），则还可能有 **mini**。

有关 FreeBSD FTP 站点分发镜像架构的更多信息，请参阅[镜像 FreeBSD](https://docs.freebsd.org/en/articles/hubs/) 一文。

更新 `ftp-master` 之后，多数 Tier-1 FTP 站点拿到新软件可能需要数小时到两天，具体取决于是否同时加载了软件包集。发布工程师必须在对外宣布 FTP 站点上的新软件正式可用之前，与 `mirror-announce` 邮件列表协调。理想情况下，发布软件包集应至少在发布日前四天加载。发布文件应在计划发布时间前 24 至 48 小时加载，并关闭“其他”用户的文件权限。这样镜像站点可以下载，而公众无法从镜像站点下载。在发布文件上传时应向 `mirror-announce` 发信，说明发布已就位，并给出镜像站点可以开始开放访问的时间。务必在时间中带上时区，例如使用相对于 GMT 的时间。

### 4.2. 光盘复制 {#_4-2-光盘复制}

即将推出：向复制商提供 FreeBSD ISO 的建议，以及需要采取的质量保证措施。

## 5. 可扩展性 {#_5-可扩展性}

尽管 FreeBSD 构成一个完整的操作系统，但没有任何东西强迫你完全按照我们打包分发的方式使用它。我们努力把系统设计得尽可能可扩展，使其可以作为其他商业产品的基础平台。关于这一点，我们唯一的“规则”是：如果你要分发带有非平凡改动的 FreeBSD，我们鼓励你把自己的增强记录下来！FreeBSD 社区只能帮助支持由我们提供的软件的用户。我们当然鼓励在先进安装与管理工具等方面的创新，但不能指望我们回答相关问题。

### 5.1. 脚本化 `bsdinstall` {#_5-1-脚本化-bsdinstall}

FreeBSD 的系统安装与配置工具 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html) 可以编写脚本，为大型站点提供自动化安装。此功能可与 Intel® PXE（[使用 PXE 的无盘操作](https://docs.freebsd.org/en/books/handbook/advanced-networking/#network-diskless)）配合使用，从网络引导系统。

## 6. FreeBSD 4.4 的经验教训 {#_6-freebsd-4-4-的经验教训}

FreeBSD 4.4 的发布工程流程于 2001 年 8 月 1 日正式开始。此后，对 FreeBSD `RELENG_4` 分支的所有提交都必须获得发布工程团队（`re@FreeBSD.org`）的明确批准。x86 架构的首个候选版本于 8 月 16 日发布，之后又有 4 个候选版本，直至 9 月 18 日最终发布。在流程的最后一周，安全官深度参与，因为先前的候选版本中发现了若干安全问题。短短一个多月里，共有超过 *500* 封邮件发给了发布工程团队。

用户社区已明确表示，FreeBSD 发布的安全性与稳定性不应为任何自设的截止日期或目标发布日期而牺牲。FreeBSD 项目在其生命期内发展迅猛，对标准化发布工程流程的需求从未如此明显。随着 FreeBSD 被移植到新平台，这一点将变得更加重要。

## 7. 未来方向 {#_7-未来方向}

我们的发布工程活动必须随用户群的增长而扩展。为此，我们正努力记录制作 FreeBSD 发布所涉及的各项流程。

- 并行化：发布构建的某些部分实际上是“高度并行”的。大多数任务对 I/O 极为密集，因此在加快 `make release` 进程方面，多块高速磁盘驱动器比多个处理器更重要。如果在 [chroot(2)](https://man.freebsd.org/cgi/man.cgi?query=chroot&sektion=2&format=html) 环境中为不同层级使用不同的磁盘，那么在一块磁盘上执行 `make world` 的同时，可以在另一块磁盘上并发检出 **ports** 与 **doc** 树。使用 RAID 方案（硬件或软件）能显著缩短整体构建时间。
- 交叉构建发布：在 x86 硬件上构建 IA-64 或 Alpha 发布？`make TARGET=ia64 release`。
- 回归测试：我们需要更好的 FreeBSD 自动化正确性测试。
- 安装工具：我们的安装程序早已超出预期寿命。目前有多个项目在开发更先进的安装机制。libh 项目就是其中之一，目标是提供智能的新软件包框架与图形化安装程序。

## 8. 致谢 {#_8-致谢}

我要感谢 Jordan Hubbard 给我机会承担 FreeBSD 4.4 的部分发布工程职责，也感谢他多年来为造就今日的 FreeBSD 所做的一切。当然，这次发布离不开 Satoshi Asami、Steve Price、Bruce A. Mah、Nik Clayton、David O'Brien、Kris Kennaway、John Baldwin 以及 FreeBSD 开发社区其他成员在发布相关工作上所做的全部努力。我还要感谢 Rodney W. Grimes、Poul-Henning Kamp，以及在 FreeBSD 早期从事发布工程工具工作的其他人。本文受到 CSRG 的发布工程文档（Marshall Kirk McKusick、Michael J. Karels 与 Keith Bostic：[《4.3BSD 的发布工程》](https://docs.FreeBSD.org/44doc/papers/releng.html)）、NetBSD 项目的文档（[NetBSD 开发者文档：发布工程](https://www.netbsd.org/developers/releng/index.html)），以及 John Baldwin 提出的发布工程流程笔记（[John Baldwin 的 FreeBSD 发布工程提案](https://people.freebsd.org/~jhb/docs/releng.txt)）的影响。
