+++
title = "FreeBSD 发布工程"
template = "page.html"
weight = 18
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-fa-bu-gong-cheng.md"
nav_key = "project-articles/freebsd-fa-bu-gong-cheng"
edit_path = "freebsd-fa-bu-gong-cheng.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "面向 Linux® 用户的 FreeBSD 快速入门指南", path = "@/project-articles/mian-xiang-linux-yong-hu-de-freebsd-kuai-su-ru-men-zhi-nan.md" }
next = { title = "FreeBSD 状态报告流程", path = "@/project-articles/freebsd-zhuang-tai-bao-gao-liu-cheng.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "FreeBSD 发布工程\nFreeBSD 发布工程 { freebsd 发布工程} 原文：FreeBSD Release Engineering 摘要 { 摘要} 本文介绍 FreeBSD 项目的发布工程流程，涵盖发布周期时间表的安排、分支的创建、安装介质的构建与镜像发布，以及发布周期的收尾。 1. FreeBSD 发布工程流程简介 { 1 freebsd 发布工程流程简介} FreeBSD 的开发有非常明确的工作流程。一般来说，对 FreeBSD 基础系统的所有改动都提交到 分支，该分支对应源代码树的最顶端。 经过一段合理的测试期后，改动方可合并到 分支。合并到 分支的默认最短等待时间为三（3）天。 尽管通常要求从 合并前至少等待三天，但少数特殊情况可能需要立即合并，例如关键的安全修复，或直接阻碍发布构建流程的缺陷修复。 数月之后， 分支中的改动数量显著增加，此时便该发布下一个 FreeBSD 版本。这类发布历来称为“点”（point）发布。 在 分支的两次发布之间，大约每两（2）年，会直接从 切出一个发布版本。这类发布历来称为“点零”（dot zero）发布。 本文将介绍 FreeBSD 发布工程团队在“点零”发布与“点”发布中的工作流程与职责。 本文下列各节分别介绍： 一般信息与准备：发布周期开始前的一般信息与准备工作。 发布周期内的网站改动：发布周期内对网站所做的改动。 发布工程术语：本文通篇使用的\nFreeBSD 发布工程 {#freebsd-发布工程}\n摘要 {#摘要}\n1. FreeBSD 发布工程流程简介 {#_1-freebsd-发布工程流程简介}\n2. 一般信息与准备 {#_2-一般信息与准备}\n3. 发布工程术语 {#_3-发布工程术语}\n3.1. 代码冻结前的准备期 {#_3-1-代码冻结前的准备期}\n3.2. 代码冻结 {#_3-2-代码冻结}\n3.3. KBI/KPI 冻结 {#_3-3-kbi-kpi-冻结}\n4. 发布周期内的网站改动 {#_4-发布周期内的网站改动}\n4.1. 发布周期开始前的网站改动 {#_4-1-发布周期开始前的网站改动}\n4.2. `BETA` 或 `RC` 期间的网站改动 {#_4-2-beta-或-rc-期间的网站改动}\n4.3. `BETA`、`RC` 与最终 `RELEASE` 期间的 Ports 改动 {#_4-3-beta、rc-与最终-release-期间的-ports-改动}\n5. 从 `main` 发布 {#_5-从-main-发布}\n5.1. FreeBSD “`ALPHA`”构建 {#_5-1-freebsd-alpha-构建}\n5.2. 创建 `stable/13` 分支 {#_5-2-创建-stable-13-分支}\n6. 从 `stable/` 分支发布 {#_6-从-stable-分支发布}\n6.1. FreeBSD `stable` 分支的代码冻结前的准备期 {#_6-1-freebsd-stable-分支的代码冻结前的准备期}\n6.2. FreeBSD `BETA` 构建 {#_6-2-freebsd-beta-构建}\n6.3. 创建 `releng/13.0` 分支 {#_6-3-创建-releng-13-0-分支}\n7. 构建 FreeBSD 安装介质 {#_7-构建-freebsd-安装介质}\n7.1. 发布构建脚本 {#_7-1-发布构建脚本}\n/bin/sh /usr/src/release/release.sh\npowerpc/powerpc64 的 release.sh 配置\n/bin/sh /usr/src/release/release.sh -c $HOME/release.conf\n7.2. 构建 FreeBSD 发布版本 {#_7-2-构建-freebsd-发布版本}\n8. 将 FreeBSD 安装介质发布到项目镜像 {#_8-将-freebsd-安装介质发布到项目镜像}\n8.1. 暂存 FreeBSD 安装介质镜像 {#_8-1-暂存-freebsd-安装介质镜像}\n8.2. 发布 FreeBSD 安装介质 {#_8-2-发布-freebsd-安装介质}\n9. 收尾发布周期 {#_9-收尾发布周期}\n9.1. 发布后的勘误通知 {#_9-1-发布后的勘误通知}\n9.2. 交接到 FreeBSD 安全团队 {#_9-2-交接到-freebsd-安全团队}\n10. 发布生命周期终止 {#_10-发布生命周期终止}\n10.1. 生命周期终止的网站更新 {#_10-1-生命周期终止的网站更新}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 发布工程 {#freebsd-发布工程}

- 原文：[FreeBSD Release Engineering](https://docs.freebsd.org/en/articles/freebsd-releng/)

## 摘要 {#摘要}

本文介绍 FreeBSD 项目的发布工程流程，涵盖发布周期时间表的安排、分支的创建、安装介质的构建与镜像发布，以及发布周期的收尾。

## 1. FreeBSD 发布工程流程简介 {#_1-freebsd-发布工程流程简介}

FreeBSD 的开发有非常明确的工作流程。一般来说，对 FreeBSD 基础系统的所有改动都提交到 `main` 分支，该分支对应源代码树的最顶端。

经过一段合理的测试期后，改动方可合并到 `stable/` 分支。合并到 `stable/` 分支的默认最短等待时间为三（3）天。

尽管通常要求从 `main` 合并前至少等待三天，但少数特殊情况可能需要立即合并，例如关键的安全修复，或直接阻碍发布构建流程的缺陷修复。

数月之后，`stable/` 分支中的改动数量显著增加，此时便该发布下一个 FreeBSD 版本。这类发布历来称为“点”（point）发布。

在 `stable/` 分支的两次发布之间，大约每两（2）年，会直接从 `main` 切出一个发布版本。这类发布历来称为“点零”（dot-zero）发布。

本文将介绍 FreeBSD 发布工程团队在“点零”发布与“点”发布中的工作流程与职责。

本文下列各节分别介绍：

- 一般信息与准备：发布周期开始前的一般信息与准备工作。
- 发布周期内的网站改动：发布周期内对网站所做的改动。
- 发布工程术语：本文通篇使用的术语与一般信息，例如“代码冻结前的准备期”和“代码冻结”。
- 从 `main` 发布：“点零”发布的发布工程流程。
- 从 `stable/` 发布：“点”发布的发布工程流程。
- 构建 FreeBSD 安装介质：构建安装介质的具体流程。
- 将 FreeBSD 安装介质发布到项目镜像：发布安装介质的流程。
- 收尾发布周期：发布周期的收尾工作。

## 2. 一般信息与准备 {#_2-一般信息与准备}

约在发布周期开始前两个月，FreeBSD 发布工程团队确定发布时间表。时间表包含发布周期的各个里程碑节点，例如冻结日期、分支日期和构建日期。例如：

| 里程碑 | 预计日期 |
| --- | --- |
| `main` 进入代码冻结前的准备期 | 2016 年 5 月 27 日 |
| `main` 冻结 | 2016 年 6 月 10 日 |
| `main` KBI 冻结 | 2016 年 6 月 24 日 |
| `doc/` 树进入代码冻结前的准备期 [1] | 2016 年 6 月 24 日 |
| Ports 季度分支 [2] | 2016 年 7 月 1 日 |
| `stable/13` 分支 | 2016 年 7 月 8 日 |
| `doc/` 树打标签 [3] | 2016 年 7 月 8 日 |
| BETA1 构建开始 | 2016 年 7 月 8 日 |
| `main` 解冻 | 2016 年 7 月 9 日 |
| BETA2 构建开始 | 2016 年 7 月 15 日 |
| BETA3 构建开始 [*] | 2016 年 7 月 22 日 |
| `releng/13.0` 分支 | 2016 年 7 月 29 日 |
| RC1 构建开始 | 2016 年 7 月 29 日 |
| `stable/13` 解冻 | 2016 年 7 月 30 日 |
| RC2 构建开始 | 2016 年 8 月 5 日 |
| 最终 Ports 包构建 [4] | 2016 年 8 月 6 日 |
| Ports 发布标签 | 2016 年 8 月 12 日 |
| RC3 构建开始 [*] | 2016 年 8 月 12 日 |
| RELEASE 构建开始 | 2016 年 8 月 19 日 |
| RELEASE 公告 | 2016 年 9 月 2 日 |

> **注意**
>
>标记为 `[*]` 的项目表示“按需”进行。

1. `doc/` 树的代码冻结前的准备期由 FreeBSD 文档工程团队协调。
2. 所用 Ports 季度分支取决于最终 `RC` 构建的计划时间。新的季度分支在每季度的第一天创建，因此在考量发布周期各里程碑时应考虑这一因素。季度分支由 FreeBSD Ports 管理团队创建。
3. `doc/` 树的标签由 FreeBSD 文档工程团队创建。
4. 最终的 Ports 包构建由 FreeBSD Ports 管理团队在最终（或预期为最终的）`RC` 构建之后完成。

> **注意**
>
>如果发布版本是从既有的 `stable/` 分支创建的，可以省略 KBI 冻结日期，因为既有的 `stable/` 分支上 KBI 已被视为冻结。

编写发布周期时间表时，需要考虑若干因素，尤其是那些目标日期依赖既有里程碑（彼此存在依赖关系）的节点。例如，Ports 集合的发布标签来自最后一次 `RC` 时处于活跃状态的季度分支。这在一定程度上决定了使用哪个季度分支、发布标签何时可以进行，以及最终 `RELEASE` 构建使用 ports 树的哪个修订版本。

时间表取得初步共识后，FreeBSD 发布工程团队把它以电子邮件发给 FreeBSD 开发者。

较为常见的情况是，许多开发者会把自己正在进行的各项工作告知发布工程团队。有些情况下会请求延长在研工作的期限，另一些情况下则会请求对代码树的某个特定子集给予“一揽子批准”（blanket approval）。

收到这类请求时，务必把时间期限（哪怕是估算的）谈清楚。对于一揽子批准，应明确其有效期。例如，FreeBSD 开发者可能请求从代码冻结前的准备期开始到 `RC` 构建开始期间的一揽子批准。

> **注意**
>
>为跟踪一揽子批准，发布工程团队使用一个内部仓库持续记录这类请求，内容包括批准所覆盖的代码范围、批准人、批准失效时间以及批准理由。一个例子是：把 **release/doc/** 的一揽子批准授予发布工程团队全体成员，直到最终 `RC`，以便更新发布说明及其他与发布相关的文档。

> **注意**
>
>发布工程团队也用这个仓库跟踪发布周期内各次构建开始前收到的待批请求，发布工程师会通过电子邮件向 FreeBSD 开发者说明截止时间。

视所涉代码的具体情况以及该代码对 FreeBSD 整体的影响，发布工程团队可能批准也可能拒绝这类请求。

在研工作的延期同理。例如，新设备驱动的在研工作若与代码树其余部分相互隔离，可能获准延期；而新的调度器则可能不可行，尤其是这类剧烈改动在其他分支中尚不存在时。

时间表还会加入项目网站，位于 `doc/` 仓库的 **~/website/content/en/releases/13.0R/schedule.adoc**。该文件随发布周期推进持续更新。

> **注意**
>
>多数情况下，**schedule.adoc** 可以从上一个发布版本复制，再作相应更新。

除把 **schedule.adoc** 加入网站外，还会更新 **~/shared/releases.adoc**，在各子页面上添加指向时间表的链接，并让项目网站首页也能显示该链接。

**~/website/content/en/releng/_index.adoc** 中也会给出指向该时间表的链接。

约在计划中的“代码冻结前的准备期”开始前一个月，发布工程团队向 FreeBSD 开发者发送提醒邮件。

## 3. 发布工程术语 {#_3-发布工程术语}

本节介绍本文其余部分用到的一些术语。

### 3.1. 代码冻结前的准备期 {#_3-1-代码冻结前的准备期}

代码冻结前的准备期并非对代码树的硬性冻结，但发布工程团队要求把现有代码库中的缺陷修复置于新功能之上。

在代码冻结前的准备期，向该分支提交代码并不强制要求审批。

### 3.2. 代码冻结 {#_3-2-代码冻结}

代码冻结标志着一个时间点：此后向该分支的所有提交都必须获得发布工程团队的明确批准。

FreeBSD 的 Git 仓库设有若干钩子，在提交真正进入代码树之前执行完整性检查。其中一个钩子会判断向特定分支提交是否需要专门批准。

为强制实施发布工程团队的提交审批，发布工程团队必须批准对该分支的任何改动，此时提交日志中必须包含一行 `Approved by: re (login)`，其中“login”指批准人的登录 ID。

> **注意**
>
>代码冻结期间，FreeBSD 提交者应遵循[变更请求指南](https://wiki.freebsd.org/Releng/ChangeRequestGuidelines)。

### 3.3. KBI/KPI 冻结 {#_3-3-kbi-kpi-冻结}

KBI/KPI 的稳定性意味着：在两个都实现了同一函数的不同软件版本之间，对该函数的调用会得到相同的最终状态。调用方无论是进程、线程还是函数，都期望该函数以特定方式工作，否则该分支上的 KBI/KPI 稳定性即告破坏。

## 4. 发布周期内的网站改动 {#_4-发布周期内的网站改动}

本节介绍随着发布周期推进，网站应当进行的改动。

> **注意**
>
>本节提到的文件均相对于 `doc` 仓库的 `main` 分支。

### 4.1. 发布周期开始前的网站改动 {#_4-1-发布周期开始前的网站改动}

发布周期时间表可用后，需要更新下列文件，以启用 FreeBSD 项目网站上的各项功能：

| 待编辑的文件 | 需要改动的内容 |
| --- | --- |
| **~/shared/releases.adoc** | 把 `beta-upcoming` 从 `IGNORE` 改为 `INCLUDE` |
| **~/shared/releases.adoc** | 把 `beta-testing` 从 `IGNORE` 改为 `INCLUDE` |

### 4.2. `BETA` 或 `RC` 期间的网站改动 {#_4-2-beta-或-rc-期间的网站改动}

从 `PRERELEASE` 过渡到 `BETA` 时，需要更新下列文件，以启用下载页面上的“帮助测试”区块。所有文件均相对于 `doc` 仓库中的 **head/**：

| 待编辑的文件 | 需要改动的内容 |
| --- | --- |
| **~/shared/releases.adoc** | 把 `betarel-vers` 更新为 `BETA1` |
| **~/website/data/en/news/news.toml** | 添加一条宣布 `BETA` 的条目 |
| **~/website/static/security/advisory-template.txt** | 把新的 `BETA`、`RC` 或最终 `RELEASE` 加入模板 |
| **~/website/static/security/errata-template.txt** | 把新的 `BETA`、`RC` 或最终 `RELEASE` 加入模板 |

`releng/13.0` 分支创建之后，还需把各类与发布相关的文档加入 `doc/` 仓库。

> **注意**
>
>FreeBSD 12.x 及之后的版本，相关的发布文档存放于 **doc** 仓库中。

### 4.3. `BETA`、`RC` 与最终 `RELEASE` 期间的 Ports 改动 {#_4-3-beta、rc-与最终-release-期间的-ports-改动}

发布周期内的每次构建，包含 `base.txz`、`kernel.txz` 等各分发集 `SHA256` 的 `MANIFEST` 文件都会加入 Port [misc/freebsd-release-manifests](https://cgit.freebsd.org/ports/tree/misc/freebsd-release-manifests/)。这样，除 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html) 之外的工具，例如 [ports-mgmt/poudriere](https://cgit.freebsd.org/ports/tree/ports-mgmt/poudriere/)，便可借助一套校验机制安全地使用这些分发集。

## 5. 从 `main` 发布 {#_5-从-main-发布}

本节介绍从 `main` 分支进行 FreeBSD 发布周期的一般流程。

### 5.1. FreeBSD “`ALPHA`”构建 {#_5-1-freebsd-alpha-构建}

自 FreeBSD 10.0-RELEASE 周期起，引入了“`ALPHA`”构建的概念。与 `BETA`、`RC` 构建不同，`ALPHA` 构建不列入 FreeBSD 发布计划。

`ALPHA` 构建的用意在于：在创建 `stable/` 分支之前，提供由 FreeBSD 项目定期构建的版本。

FreeBSD `ALPHA` 快照应大约每周构建一次。

进行首次 `ALPHA` 构建时，需把 **sys/conf/newvers.sh** 中的 `BRANCH` 值从 `CURRENT` 改为 `ALPHA1`。后续每次 `ALPHA` 构建，把 `ALPHA` 后面的编号逐次加一。

构建 `ALPHA` 镜像的方法，见后文“构建 FreeBSD 安装介质”一节。

### 5.2. 创建 `stable/13` 分支 {#_5-2-创建-stable-13-分支}

创建 `stable/` 分支时，新的 `stable/` 分支和 `main` 分支都需要作若干改动。下列文件均相对于仓库根目录。要在 Git 中创建新的 `stable/13` 分支：

> **注意**
>
>确认你当前位于 `main` 分支。

```sh,label=sh
% git checkout -b stable/13
```

`stable/13` 分支创建后，进行下列编辑：

| 待编辑的文件 | 需要改动的内容 |
| --- | --- |
| **UPDATING** | 更新 FreeBSD 版本号，并删除关于 `WITNESS` 的说明 |
| **contrib/jemalloc/include/jemalloc/jemalloc_FreeBSD.h** | 启用 `MALLOC_PRODUCTION`（代码见下方） |
| **lib/clang/llvm.build.mk** | 取消对 `-DNDEBUG` 的注释 |
| **sys/\*/conf/GENERIC\*** | 移除调试支持 |
| **sys/\*/conf/MINIMAL** | 移除调试支持 |
| **release/release.conf.sample** | 更新 `SRCBRANCH` |
| **sys/\*/conf/GENERIC-NODEBUG** | 移除这些内核配置 |
| **sys/arm/conf/std.arm\*** | 移除调试选项 |
| **sys/conf/newvers.sh** | 把 `BRANCH` 值改为 `BETA1` |
| **share/mk/src.opts.mk** | 把 `REPRODUCIBLE_BUILD` 从 `__DEFAULT_NO_OPTIONS` 移到 `__DEFAULT_YES_OPTIONS` |
| **share/mk/src.opts.mk** | 把 `LLVM_ASSERTIONS` 从 `__DEFAULT_YES_OPTIONS` 移到 `__DEFAULT_NO_OPTIONS` |
| **libexec/rc/rc.conf** | 把 `dumpdev` 由 `AUTO` 设为 `NO`（希望默认启用的用户可自行配置） |
| **release/Makefile** | 删除 `debug.witness.trace` 条目 |

上表中 **contrib/jemalloc/include/jemalloc/jemalloc_FreeBSD.h** 需包含以下内容：

```c,label=c
#ifndef MALLOC_PRODUCTION
#define MALLOC_PRODUCTION
#endif
```

然后，在即将成为新主版本的 `main` 分支中：

| 待编辑的文件 | 需要改动的内容 |
| --- | --- |
| **UPDATING** | 更新 FreeBSD 版本号 |
| **sys/conf/newvers.sh** | 把 `BRANCH` 值改为 `CURRENT`，并递增 `REVISION` |
| **Makefile.inc1** | 更新 `TARGET_TRIPLE` 与 `MACHINE_TRIPLE` |
| **sys/sys/param.h** | 更新 `__FreeBSD_version` |
| **gnu/usr.bin/cc/cc_tools/freebsd-native.h** | 更新 `FBSD_MAJOR` 与 `FBSD_CC_VER` |
| **contrib/gcc/config.gcc** | 追加 `freebsdversion.h` 一节 |
| **lib/clang/llvm.build.mk** | 更新 `OS_VERSION` 的值 |
| **lib/clang/freebsd\_cc\_version.h** | 更新 `FREEBSD_CC_VERSION` |
| **lib/clang/include/lld/Common/Version.inc** | 更新 `LLD_REVISION_STRING` |
| **Makefile.libcompat** | 更新 `LIB32CPUFLAGS` |

## 6. 从 `stable/` 分支发布 {#_6-从-stable-分支发布}

本节介绍从既有的 `stable/` 分支进行 FreeBSD 发布周期的一般流程。

### 6.1. FreeBSD `stable` 分支的代码冻结前的准备期 {#_6-1-freebsd-stable-分支的代码冻结前的准备期}

为准备 `stable` 分支上的代码冻结，需要更新若干文件，以表明发布周期正式启动。这些文件均相对于 stable 分支的顶层目录：

| 待编辑的文件 | 需要改动的内容 |
| --- | --- |
| **sys/conf/newvers.sh** | 把 `BRANCH` 值改为 `PRERELEASE` |
| **Makefile.inc1** | 更新 `TARGET_TRIPLE` |
| **lib/clang/llvm.build.mk** | 更新 `OS_VERSION` |
| **Makefile.libcompat** | 更新 `LIB32CPUFLAGS` |

### 6.2. FreeBSD `BETA` 构建 {#_6-2-freebsd-beta-构建}

代码冻结前的准备期之后，发布周期的下一阶段是代码冻结。此时向 stable 分支的所有提交都必须获得发布工程团队的明确批准。这一点由负责仓库管理的 [gitadm@FreeBSD.org](mailto:gitadm@FreeBSD.org) 执行。

> **注意**
>
>发布周期内的提交审批有两大类例外。其一，发布工程师为推进发布周期的日常工作流而必须提交的改动；其二，发布周期内可能出现的安全修复。

代码冻结生效后，该分支的下一次构建标记为 `BETA1`。做法是把 **sys/conf/newvers.sh** 中的 `BRANCH` 值从 `PRERELEASE` 改为 `BETA1`。

完成这一步后即开始首批 `BETA` 构建。后续的 `BETA` 构建只需递增 `BETA` 构建编号，除 **sys/conf/newvers.sh** 外无需改动其他文件。

### 6.3. 创建 `releng/13.0` 分支 {#_6-3-创建-releng-13-0-分支}

当第一个 `RC`（Release Candidate，发布候选）构建准备开始时，创建 `releng/` 分支。这一过程包含多个步骤，必须按特定顺序执行，以避免诸如 `__FreeBSD_version` 取值重叠之类的异常。下列路径相对于仓库根目录。提交的顺序与改动内容如下：

> **注意**
>
>确认你当前位于 `stable/13` 分支。

```sh,label=sh
% git checkout -b releng/13.0
```

| 待编辑的文件 | 需要改动的内容 |
| --- | --- |
| **sys/conf/newvers.sh** | 把 `BETAX` 改为 `RC1` |
| **sys/sys/param.h** | 更新 `__FreeBSD_version` |
| **sys/conf/kern.opts.mk** | 把 `REPRODUCIBLE_BUILD` 从 `__DEFAULT_NO_OPTIONS` 移到 `__DEFAULT_YES_OPTIONS` |
| **etc/pkg/FreeBSD.conf** | 把默认包仓库位置由 `latest` 改为 `quarterly` |
| **release/pkg_repos/release-dvd.conf** | 把默认包仓库位置由 `latest` 改为 `quarterly` |
| **sys/conf/newvers.sh** | 把 `BETAX` 改为 `PRERELEASE` |
| **sys/sys/param.h** | 更新 `__FreeBSD_version` |

随后，[gitadm@FreeBSD.org](mailto:gitadm@FreeBSD.org) 为 releng 分支添加新的审批人，做法与 stable 分支相同。

```sh,label=sh
% git add .
% git commit
```

此时已存在两个新的 `__FreeBSD_version` 值，还需更新文档项目仓库中的 **~/documentation/content/en/books/porters-handbook/versions/chapter.adoc**。

首个 `RC` 构建完成并测试之后，`stable/` 分支即可由 [gitadm@FreeBSD.org](mailto:gitadm@FreeBSD.org) “解冻”。

首个 `RC` 发布之后，应向 FreeBSD Bugmeister 团队发邮件，要求把新的 FreeBSD `-RELEASE` 加入缺陷跟踪器下拉菜单中可选的 `versions` 列表。

## 7. 构建 FreeBSD 安装介质 {#_7-构建-freebsd-安装介质}

本节介绍生成 FreeBSD 开发快照与发布版本的一般流程。

### 7.1. 发布构建脚本 {#_7-1-发布构建脚本}

在 FreeBSD 9.0-RELEASE 之前，**src/release/Makefile** 经过更新以支持 [bsdinstall(8)](https://man.freebsd.org/cgi/man.cgi?query=bsdinstall&sektion=8&format=html)，并引入 **src/release/generate-release.sh** 脚本，作为自动调用 [release(7)](https://man.freebsd.org/cgi/man.cgi?query=release&sektion=7&format=html) 各目标的包装脚本。

在 FreeBSD 9.2-RELEASE 之前，引入 **src/release/release.sh**。该脚本大量沿用 **src/release/generate-release.sh**，并增加了指定配置文件以覆盖各项选项和环境变量的能力。配置文件的支持使每次调用都能指定单独的配置文件，从而可以交叉构建各架构的发布版本。

以下是用 **src/release/release.sh** 在 **/scratch** 中构建单个发布版本的简短示例：

```sh,label=sh
# /bin/sh /usr/src/release/release.sh
```

以下是用 **src/release/release.sh** 借助不同的目标目录构建单个交叉编译发布版本的简短示例。先创建一个自定义的 **release.conf**，内容为：

```ini,label=ini
# powerpc/powerpc64 的 release.sh 配置
CHROOTDIR="/scratch-powerpc64"
TARGET="powerpc"
TARGET_ARCH="powerpc64"
KERNEL="GENERIC64"
```

然后按如下方式调用 **src/release/release.sh**：

```sh,label=sh
# /bin/sh /usr/src/release/release.sh -c $HOME/release.conf
```

更多细节与示例用法，参见 [release(7)](https://man.freebsd.org/cgi/man.cgi?query=release&sektion=7&format=html) 与 **src/release/release.conf.sample**。

### 7.2. 构建 FreeBSD 发布版本 {#_7-2-构建-freebsd-发布版本}

发布周期内，每个架构的 **CHECKSUM.SHA512** 与 **CHECKSUM.SHA256** 副本会存入发布工程团队的内部仓库，同时也会附在各封公告邮件中。每个包含 **base.txz**、**kernel.txz** 等文件哈希的 **MANIFEST** 文件也会加入 Ports 集合中的 [misc/freebsd-release-manifests](https://cgit.freebsd.org/ports/tree/misc/freebsd-release-manifests/)。

为准备发布构建，需要更新若干文件：

| 待编辑的文件 | 需要改动的内容 |
| --- | --- |
| **sys/conf/newvers.sh** | 把 `BRANCH` 值改为 `RELEASE` |
| **UPDATING** | 添加预计的公告日期 |
| **lib/csu/common/crtbrand.S** | 把 `__FreeBSD_version` 替换为 **sys/sys/param.h** 中的值 |

构建出最终的 `RELEASE` 之后，用构建该 `RELEASE` 所用的修订版本把 `releng/13.0` 分支打上 `release/13.0.0` 标签。与创建 `stable/13` 和 `releng/13.0` 分支类似，这一步通过 `git tag` 完成。在仓库根目录执行：

> **注意**
>
>确认你当前位于 `releng/13.0` 分支。

```sh,label=sh
% git tag release/13.0.0
```

## 8. 将 FreeBSD 安装介质发布到项目镜像 {#_8-将-freebsd-安装介质发布到项目镜像}

本节介绍把 FreeBSD 开发快照与发布版本发布到项目镜像的流程。

### 8.1. 暂存 FreeBSD 安装介质镜像 {#_8-1-暂存-freebsd-安装介质镜像}

暂存 FreeBSD 快照与发布版本分两步进行：

- 创建与 `ftp-master` 上层次结构一致的目录结构

  若构建配置文件中定义了 `EVERYTHINGISFINE`（在上述构建脚本的情形下是 **main.conf**），构建完成后会在 [chroot(8)](https://man.freebsd.org/cgi/man.cgi?query=chroot&sektion=8&format=html) 环境中自动完成这一步，在 **${DESTDIR}/R/ftp-stage** 下按 `ftp-master` 上预期的路径结构创建目录。这等价于直接在 chroot 环境中执行：

```sh,label=sh
  # make -C /usr/src/release -f Makefile.mirrors EVERYTHINGISFINE=1 ftp-stage
```

  每个架构构建完成后，**thermite.sh** 会用 rsync 把构建出的 **${DESTDIR}/R/ftp-stage** 同步到构建主机上的 **/snap/ftp/snapshots** 或 **/snap/ftp/releases**。

- 在把文件移入 **pub/** 以开始向项目镜像传播之前，先把文件复制到 `ftp-master` 上的暂存目录

  所有构建完成后，`ftp-master` 会用 rsync 拉取 **/snap/ftp/snapshots**（发布版本则为 **/snap/ftp/releases**）到 **/archive/tmp/snapshots** 或 **/archive/tmp/releases**。

  > **注意**
  >
  >在 FreeBSD 项目基础设施的 `ftp-master` 上，这一步需要 `root` 级权限，因为必须以 `archive` 用户身份执行。

### 8.2. 发布 FreeBSD 安装介质 {#_8-2-发布-freebsd-安装介质}

镜像暂存到 **/archive/tmp/** 之后，即可通过移入 **/archive/pub/FreeBSD** 对外公开。为缩短传播时间，用 [pax(1)](https://man.freebsd.org/cgi/man.cgi?query=pax&sektion=1&format=html) 在 **/archive/tmp** 与 **/archive/pub/FreeBSD** 之间创建硬链接。

> **注意**
>
>要使这种做法有效，**/archive/tmp** 与 **/archive/pub** 必须位于同一个逻辑文件系统上。

不过有一个需要注意的限制：在 [pax(1)](https://man.freebsd.org/cgi/man.cgi?query=pax&sektion=1&format=html) 之后必须再用 rsync 修正 **pub/FreeBSD/snapshots/ISO-IMAGES** 中的符号链接，因为 [pax(1)](https://man.freebsd.org/cgi/man.cgi?query=pax&sektion=1&format=html) 会把这些符号链接替换为硬链接，从而延长传播时间。

> **注意**
>
>与暂存步骤相同，这一步需要 `root` 级权限，因为必须以 `archive` 用户身份执行。

以 `archive` 用户执行：

```sh,label=sh
% cd /archive/tmp/snapshots
% pax -r -w -l . /archive/pub/FreeBSD/snapshots
% /usr/local/bin/rsync -avH /archive/tmp/snapshots/* /archive/pub/FreeBSD/snapshots/
```

酌情把 *snapshots* 换成 *releases*。

## 9. 收尾发布周期 {#_9-收尾发布周期}

本节介绍发布后的常规任务。

### 9.1. 发布后的勘误通知 {#_9-1-发布后的勘误通知}

临近发布周期结束时，通常会有若干勘误通知（Errata Notice，EN）候选项，用于处理周期末期才发现的问题。发布之后，发布工程团队与 FreeBSD 安全团队会重新审视最终发布前未获批准的改动，并视改动范围决定是否发布 EN。

> **注意**
>
>EN 的实际发布流程由 FreeBSD 安全团队负责。

发布周期结束后申请勘误通知时，开发者应填写[勘误通知模板](https://www.freebsd.org/security/errata-template.txt)，特别是 `Background`、`Problem Description`、`Impact` 以及（如适用）`Workaround` 各节。

填好的勘误通知模板应连同针对 `releng/` 分支的补丁，或 `stable/` 分支上的修订列表，一并通过电子邮件发送。

若在发布后立即申请勘误通知，请求应同时发给发布工程团队和 FreeBSD 安全团队。按后文“交接到 FreeBSD 安全团队”一节的说明把 `releng/` 分支交接给安全团队之后，勘误通知请求应发给 FreeBSD 安全团队。

### 9.2. 交接到 FreeBSD 安全团队 {#_9-2-交接到-freebsd-安全团队}

发布后大约两周，发布工程师更新 Git 仓库，把 `releng/13.0` 分支的审批人由发布工程团队改为安全官。

## 10. 发布生命周期终止 {#_10-发布生命周期终止}

本节介绍发布版本到达生命周期终止（EoL，End-of-Life）时需要更新的网站相关文件。

### 10.1. 生命周期终止的网站更新 {#_10-1-生命周期终止的网站更新}

当某个发布版本到达生命周期终止时，应在网站上删除或更新对该版本的引用：

| 文件 | 需要改动的内容 |
| --- | --- |
| **~/website/themes/beastie/layouts/index.html** | 删除对 `u-relXXX-announce` 和 `u-relXXX-announce` 的引用。 |
| **~/website/content/en/releases/_index.adoc** | 把 `u-relXXX-*` 变量从受支持版本列表移到旧版本列表。 |
| **~/website/content/en/releng/_index.adoc** | 更新对应的 releng 分支，表明该分支不再受支持。 |
| **~/website/content/en/security/_index.adoc** | 从受支持分支列表中删除该分支。 |
| **~/website/content/en/security/unsupported.adoc** | 把该分支加入不受支持分支列表。 |
| **~/website/content/en/where.adoc** | 删除该发布版本的 URL。 |
| **~/website/themes/beastie/layouts/partials/sidenav.html** | 删除对 `u-relXXX-announce` 和 `u-relXXX-announce` 的引用。 |
| **~/website/static/security/advisory-template.txt** | 删除对该发布版本和 releng 分支的引用。 |
| **~/website/static/security/errata-template.txt** | 删除对该发布版本和 releng 分支的引用。 |
