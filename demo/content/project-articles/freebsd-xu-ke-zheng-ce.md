+++
title = "FreeBSD 许可政策"
template = "page.html"
weight = 16
date = 2026-12-15T21:19:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-xu-ke-zheng-ce.md"
nav_key = "project-articles/freebsd-xu-ke-zheng-ce"
edit_path = "freebsd-xu-ke-zheng-ce.md"
updated = "2026-12-15T21:19:08+08:00"
prev = { title = "FreeBSD 和固态硬盘", path = "@/project-articles/freebsd-he-gu-tai-ying-pan.md" }
next = { title = "面向 Linux® 用户的 FreeBSD 快速入门指南", path = "@/project-articles/mian-xiang-linux-yong-hu-de-freebsd-kuai-su-ru-men-zhi-nan.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "FreeBSD 许可政策\nFreeBSD 许可政策 { freebsd 许可政策} 原文：FreeBSD Licensing Policy 摘要 { 摘要} 本文说明 FreeBSD 源代码仓库的许可证政策：新文件优先采用 BSD 2 Clause 并只做 SPDX 标记，非 BSD 许可证的软件须经核心团队批准并在树中隔离，单个文件的许可证又可按显式文本或 SPDX License Identifier 表达式两种方式确定。文中还给出 SPDX 表达式的解读方法与许可证文件的存放约定。 本政策适用于 FreeBSD 源代码仓库（src）。Ports 与文档仓库有各自的许可证指南。 1. 新文件的首选许可证 { 1 新文件的首选许可证} 本节余下部分旨在帮你上手。原则上，拿不准就问。听取建议远比修复源代码仓库轻松。FreeBSD 项目同时使用显式许可证（在每个文件中复现许可证原文）与分离式许可证（由文件中的标记指定许可证，如本文所述）。首选只做 SPDX 标记，即不复现完整的许可证文本。 FreeBSD 项目把以下文本作为首选许可证： 推荐的顺序是先写版权声明，再写 SPDX License Identifier，不过两种顺序都可接受。SPDX License Identifier 与许可证全文同时存在时，以全文为准，SPDX License Identifier 仅供参考。两者并存时，SPDX Licen\nFreeBSD 许可政策 {#freebsd-许可政策}\n摘要 {#摘要}\n1. 新文件的首选许可证 {#_1-新文件的首选许可证}\n2. 软件许可证政策 {#_2-软件许可证政策}\n2.1. 指导原则 {#_2-1-指导原则}\n2.2. 政策 {#_2-2-政策}\n2.2.1. 可接受的许可证 {#_2-2-1-可接受的许可证}\n3. 软件集合许可证 {#_3-软件集合许可证}\n4. 许可证文件的位置 {#_4-许可证文件的位置}\n5. 单个文件的许可证 {#_5-单个文件的许可证}\n5.1. 仅有版权与许可证 {#_5-1-仅有版权与许可证}\n5.2. 带 SPDX-License-Identifier 表达式的版权与许可证 {#_5-2-带-spdx-license-identifier-表达式的版权与许可证}\n5.3. 仅有版权与 SPDX-License-Identifier 表达式 {#_5-3-仅有版权与-spdx-license-identifier-表达式}\n5.4. 无版权声明也无许可证标记的文件 {#_5-4-无版权声明也无许可证标记的文件}\n5.5. SPDX-License-Identifier 表达式 {#_5-5-spdx-license-identifier-表达式}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 许可政策 {#freebsd-许可政策}

- 原文：[FreeBSD Licensing Policy](https://docs.freebsd.org/en/articles/license-guide/)

## 摘要 {#摘要}

本文说明 FreeBSD 源代码仓库的许可证政策：新文件优先采用 BSD-2-Clause 并只做 SPDX 标记，非 BSD 许可证的软件须经核心团队批准并在树中隔离，单个文件的许可证又可按显式文本或 SPDX-License-Identifier 表达式两种方式确定。文中还给出 SPDX 表达式的解读方法与许可证文件的存放约定。

本政策适用于 FreeBSD 源代码仓库（src）。Ports 与文档仓库有各自的许可证指南。

## 1. 新文件的首选许可证 {#_1-新文件的首选许可证}

本节余下部分旨在帮你上手。原则上，拿不准就问。听取建议远比修复源代码仓库轻松。FreeBSD 项目同时使用显式许可证（在每个文件中复现许可证原文）与分离式许可证（由文件中的标记指定许可证，如本文所述）。首选只做 SPDX 标记，即不复现完整的许可证文本。

FreeBSD 项目把以下文本作为首选许可证：

```c,label=c
/*
 * Copyright (c) [year] [your name]
 *
 * SPDX-License-Identifier: BSD-2-Clause
 */
```

推荐的顺序是先写版权声明，再写 SPDX-License-Identifier，不过两种顺序都可接受。SPDX-License-Identifier 与许可证全文同时存在时，以全文为准，SPDX-License-Identifier 仅供参考。两者并存时，SPDX-License-Identifier 往往排在版权与许可证文本之前。

FreeBSD 项目不允许在新代码中使用“广告条款”。由于 FreeBSD 项目贡献者众多，许多商业厂商很难遵守该条款。若树中的代码带有广告条款，请考虑改用不含该条款的许可证。对 FreeBSD 的新贡献应使用 BSD-2-Clause 许可证。

FreeBSD 项目不鼓励完全自创的许可证以及对标准许可证的改动。新许可证要进入主仓库，须经 [core@FreeBSD.org](mailto:core@FreeBSD.org) 批准。过去，非标准许可证带来的问题多于标准许可证。非标准许可证拟定不周，往往造成更多意外后果，因此不太可能获得 [core@FreeBSD.org](mailto:core@FreeBSD.org) 的批准。FreeBSD 项目正统一到由 SPDX 发布的 BSD-2-Clause 许可证。

此外，项目政策要求某些非 BSD 许可证下的代码必须放在仓库的特定区域。对某些许可证，编译必须附带条件，或默认禁用。例如，GENERIC 内核中静态部分的代码必须采用 BSD 或实质上相似的许可证。以 GPL、APSL、CDDL 等许可证授权的软件不得编译进静态 GENERIC 内核。不过，这些许可证下的代码可以用于预编译模块。

提请开发者注意：在开源领域，把“开放”做对与把“源代码”做对同样重要。知识产权处理不当会带来严重后果。如有任何疑问或顾虑，应立即提请 [core@FreeBSD.org](mailto:core@FreeBSD.org) 注意。

## 2. 软件许可证政策 {#_2-软件许可证政策}

以下各节详细说明项目的软件许可证政策。我们大体上期望开发者阅读、理解并运用本文档前面的各节，为自己的贡献套用合适的许可证。本文档其余部分详述这些政策的理念背景，以及政策本身的各项细节。一如既往，若下文表述令人困惑，或你在套用这些政策时需要帮助，请联系 [core@FreeBSD.org](mailto:core@FreeBSD.org)。

### 2.1. 指导原则 {#_2-1-指导原则}

FreeBSD 项目旨在打造一套完整的、以 BSD 许可证授权的操作系统，让系统使用者能够在不受限制、不承担额外许可证义务的前提下制作衍生产品。我们欢迎并高度赞赏在两条款 BSD 许可证下提交的修改与新增，也鼓励其他开源项目采用该许可证。采用 BSD 许可证是推广先进操作系统技术的关键，并且多次在重要场合对新技术的大范围使用起到决定性作用。

不过我们也承认，确实存在充分的理由，允许采用其他许可证的软件进入 FreeBSD 源代码树。

我们要求某些非 BSD 许可证下的软件在源代码树中小心隔离，使其无法污染仅含 BSD 的组件。这种谨慎的管理有助于厘清许可证关系，也便于制作仅含 BSD 的衍生产品。

除有特别例外，不得用许可证限制更严的软件替换现有的 BSD 许可组件。我们鼓励 FreeBSD 与第三方开发者另寻途径，让关键组件以 BSD 许可证重新授权、双重授权或重新实现。这样它们更容易被完整地纳入 FreeBSD 操作系统。

### 2.2. 政策 {#_2-2-政策}

- 下列 SPDX-License-Identifier 在本政策中视为 BSD 许可证：
  - BSD-1-Clause
  - BSD-2-Clause
  - BSD-2-Clause-first-lines
  - BSD-3-Clause
  - BSD-3-Clause-acpica
  - BSD-3-Clause-flex
  - BSD-3-Clause-LBNL
  - BSD-3-Clause-Open-MPI
  - BSD-3-Clause-Sun
  - BSD-4.3RENO
  - BSD-4.3TAHOE
  - BSD-Source-beginning-file
  - CMU-Mach
  - ISC
  - MIT
  - MIT-CMU
  - SSH-OpenSSH
  - Vixie-Cron
  - Zlib

- 导入 BSD 许可证与 BSD 类似许可证（定义见下文）之外的任何许可证授权的新软件，须事先获得 FreeBSD 核心团队批准。导入请求必须包含以下内容：
  - 新版本或补丁所含功能或缺陷修复的清单，并附证据表明我们的用户需要这些功能。PR 或邮件列表讨论的引用是理想的证据形式。
  - 这套流程适用于所有软件导入，而不只是需要核心团队审查的导入。仅仅存在新版本，并不构成把软件导入源代码的理由。
  - 可能受影响的 FreeBSD 分支清单。范围扩大须重新提出请求，并经 FreeBSD 核心团队批准。

- Apache 许可证 2.0（Apache-2.0）在某些情况下可以使用。导入以 Apache 许可证授权的新组件，或将现有组件的许可证变更为 Apache 许可证，须经核心团队批准。
  - 该许可证获准用于以下组件：
    - LLVM 工具链，以及运行时组件（带 LLVM 例外条款）。

- BSD+Patent 许可证（BSD-2-Clause-Patent）在某些情况下可以使用。导入以 BSD+Patent 许可证授权的新组件，或将现有组件的许可证变更为 BSD+Patent 许可证，须经核心团队批准。
  - 该许可证获准用于以下组件：
    - 与 UEFI 功能相关的 EDK2 衍生代码。

- 通用开发与分发许可证（CDDL-1.1）在某些情况下可以使用。导入以 CDDL 许可证授权的新组件，或将现有组件的许可证变更为 CDDL，须经核心团队批准。
  - 该许可证获准用于以下组件：
    - DTrace
    - ZFS 文件系统，包括内核支持与用户态工具。

- 最初，FreeBSD 树中的许多条目以 BSD-2-Clause-FreeBSD 标记。然而 SPDX 后来将该许可证作为变体废弃；多数带该标记的文件本应是 BSD-2-Clause，因为 SPDX 的许可证文本针对的是另一件事。明确禁止用该标识符添加新文件。

- FreeBSD 项目不鼓励完全自创的许可证以及对标准许可证的改动。

- 历史上，所有版权声明都含有“All Rights Reserved.”这一短语。为符合在美洲适用的 [1910 年布宜诺斯艾利斯公约](https://en.wikipedia.org/wiki/Buenos_Aires_Convention)，所有 BSD 版本都带有该短语。随着尼加拉瓜于 2000 年批准 [伯尔尼公约](https://en.wikipedia.org/wiki/Berne_Convention)，布宜诺斯艾利斯公约连同该短语一并过时。因此 FreeBSD 项目建议新代码省略该短语，并鼓励现有版权持有人将其删除。2018 年，项目更新模板，删去了该短语。

#### 2.2.1. 可接受的许可证 {#_2-2-1-可接受的许可证}

以下许可证在本政策范围内视为可接受的 BSD 类似许可证。任何偏离，或使用其他许可证，均须经 FreeBSD 核心团队批准：

- BSD 许可证的两条款版本

```c,label=c
/*
 * Copyright (c) [year] [your name]
 *
 * SPDX-License-Identifier: BSD-2-Clause
 */
```

- BSD 许可证的三条款版本

```c,label=c
/*
 * Copyright (c) [year] [your name]
 *
 * SPDX-License-Identifier: BSD-3-Clause
 */
```

- ISC 许可证

```c,label=c
/*
 * Copyright (c) [year] [copyright holder]
 *
 * SPDX-License-Identifier: ISC
 */
```

- MIT 许可证

```c,label=c
/*
 * Copyright (c) [year] [copyright holders]
 *
 * SPDX-License-Identifier: MIT
 */
```

## 3. 软件集合许可证 {#_3-软件集合许可证}

FreeBSD 项目将其软件集合按 BSD-2-Clause 许可证授权，具体见 **COPYRIGHT**。该许可证不取代各个文件自身的许可证，详见下文。没有显式许可证的文件按 BSD-2-Clause 许可证授权。

## 4. 许可证文件的位置 {#_4-许可证文件的位置}

为尽可能符合 [REUSE 软件](https://reuse.software/) 标准，所有许可证文件都存放在仓库的 **LICENSES/** 目录中。该顶层目录下有三个子目录。**LICENSES/text/** 子目录以分离形式存放 FreeBSD 软件集合允许使用的全部许可证文本，文件名由 SPDX-License-Identifier 名称加 .txt 构成。**LICENSES/exceptions/** 子目录存放 FreeBSD 软件集合中允许以分离形式使用的全部例外条款文本，文件名由例外标识符名称加 .txt 构成。**LICENSES/other/** 存放 SPDX-License-Identifier 表达式中引用、但本身不允许作为分离式许可证的文件，同样以分离形式保存。这类文件必须至少在 FreeBSD 软件集合中出现一次，并在引用它们的最后一个文件被删除时删除。没有合适 SPDX 匹配许可证的许可证必须放在 **LICENSES/other/** 中，文件名以 LicenseRef- 开头，后接唯一的 idstring。目前尚未识别出这类文件；若日后出现，其完整列表将列在此处。

FreeBSD 项目目前不使用 REUSE 软件标准中所述的 `DEP5` 文件。FreeBSD 项目尚未按该标准标记树中的全部文件，详见后文。由于该政策仍在演进，FreeBSD 项目尚未把这些文件纳入其仓库。

本节仍在编写中。

## 5. 单个文件的许可证 {#_5-单个文件的许可证}

FreeBSD 软件集合中的每个文件都有自己的版权与许可证，标记方式各不相同，本节逐一说明。

版权声明用于指明谁主张该文件的法律版权。这些声明由项目尽力提供。由于版权可依法转让，当前的版权持有人可能与文件中列出的不同。

许可证是贡献者与软件使用者之间的法律文书，在许可证所列条款与条件的约束下，授权使用者使用软件中受版权保护的部分。在 FreeBSD 软件集合中，许可证有两种表达方式。一种是文件内的显式许可证：许可授权在文件中写明时，即可依该许可证使用、复制和修改该文件。另一种是间接表达，许可证文本存放于别处。项目为此使用软件包数据交换（SPDX）许可证标识符，详见以下各小节。SPDX 许可证标识符由 Linux 基金会下属的 SPDX 工作组管理，业界的合作方、工具供应商与法务团队已就此达成一致。更多信息见 [https://spdx.org/](https://spdx.org/)，以及后文关于 FreeBSD 项目如何使用这些标识符的各小节。

对软件集合提交修复与增强、却未附明确许可证的实体，视为同意按被修改文件所适用的条款对这些改动进行授权。项目政策与业界惯例一致，只为集合中各文件的重要贡献者列出版权声明。

FreeBSD 软件集合中的文件分为四类：

1. 仅有显式版权声明与许可证的文件。
2. 既有显式版权声明与许可证，又有 SPDX-License-Identifier 标记的文件。
3. 只有版权声明与 SPDX-License-Identifier 标记，没有显式许可证的文件。
4. 既无版权声明也无许可证的文件。

### 5.1. 仅有版权与许可证 {#_5-1-仅有版权与许可证}

FreeBSD 软件集合中的许多文件同时含有版权声明与显式许可证。此类情况下，以文件所含的许可证为准。

### 5.2. 带 SPDX-License-Identifier 表达式的版权与许可证 {#_5-2-带-spdx-license-identifier-表达式的版权与许可证}

FreeBSD 软件集合中的部分文件同时含有版权声明、SPDX-License-Identifier 标记与显式许可证。显式许可证优先于 SPDX-License-Identifier 标记。SPDX-License-Identifier 标记是项目为概括许可证所做的尽力尝试，仅对自动化工具具有提示意义。表达式的解读方法见后文“SPDX-License-Identifier 表达式”一节。

### 5.3. 仅有版权与 SPDX-License-Identifier 表达式 {#_5-3-仅有版权与-spdx-license-identifier-表达式}

树中的部分文件采用分离式许可证。这些文件只有版权声明与 SPDX-License-Identifier 表达式，没有显式许可证。表达式的解读方法见后文“SPDX-License-Identifier 表达式”一节。注意：项目允许用于分离式许可证的表达式，只是那些供参考之用或由标准定义的表达式的一个子集。

只含 SPDX-License-Identifier 的文件，其许可证应照以下方式理解：

1. 以文件中的版权声明作为许可证的开头，涵盖全部版权持有人。
2. 对每个子表达式，从 **LICENSE/text/**`id`.txt 复制许可证文本；存在例外时，从 **src/share/license/exceptions/**`id`.txt 追加例外文本。SPDX-License-Identifier 表达式应按 SPDX 标准的规定理解。

其中 `id` 是 [SPDX 标识符](https://spdx.org/licenses/) 或 [许可证例外](https://spdx.org/licenses/exceptions-index.html) 中 `Identifier` 列的 SPDX 简短许可证标识符。若 **LICENSE/** 下没有对应文件，则该许可证或例外不能按本节作为分离式许可证使用。

阅读从文件中分离出来的许可证文本时，须考虑以下几点，分离式许可证才讲得通：

1. 凡提及版权声明之处，均指依据被许可文件构造的版权声明，而非许可证文本文件自身的版权声明。许多 SPDX 文件带有示例性版权声明，应理解为仅为示例。
2. 许可证文本中提及实体名称时，应理解为适用于该被许可文件版权声明中列出的全部版权持有人。例如 BSD-4-Clause 许可证含有“This product includes software developed by the organization”一语，其中的‘the organization’应替换为版权持有人。
3. SPDX 提供许可证的多个变体时，应理解为 **LICENSE/** 中的文件即所选许可证的确切版本。SPDX 标准旨在匹配许可证族，这些变体有助于匹配 SPDX 组织认为法律上等同的相似许可证。

对于文本略有出入的许可证，SPDX 有相应的匹配指南。这些指南在此处并不适用。贡献者若想采用 **LICENSE/** 中未逐字收录的 SPDX 许可证变体，不能使用分离式做法，必须显式写明许可证。

### 5.4. 无版权声明也无许可证标记的文件 {#_5-4-无版权声明也无许可证标记的文件}

有些文件无法添加合适的注释。此时可将许可证放在 **file.ext.license** 中。例如名为 **foo.jpg** 的文件，按 REUSE 软件规范，其许可证可放在 **foo.jpg.license** 中。

由项目创建、缺少版权声明的文件，理解为适用 **COPYRIGHT** 中的整体版权与许可。这类文件要么只是事实的陈述，不受版权法保护，要么内容过于琐碎，不必为显式许可证承担额外开销。

没有标记且含有超出琐碎程度的受版权保护材料的文件，或作者认为标记不当的文件，应提请 FreeBSD 核心团队注意。FreeBSD 项目的坚定政策是遵守一切适用的许可证。

未来，所有此类文件都会被显式标记，或遵循 REUSE 软件的 **.license** 约定。

### 5.5. SPDX-License-Identifier 表达式 {#_5-5-spdx-license-identifier-表达式}

“SPDX License expression”（SPDX 许可证表达式）在 FreeBSD 软件集合中有两种用途。其一，文件内既含明确的许可证声明，又含概括性的 SPDX-License-Identifier 表达式时，使用其完整形式，此时可动用这类表达式的全部能力。其二，用于标示某个文件的实际许可证时，采用上文所述的受限形式，此时项目只允许使用该表达式的一个子集。

`SPDX License sub-expression` 要么是 [SPDX 许可证列表](https://spdx.org/licenses/) 中的 SPDX 简短许可证标识符，要么在适用 [许可证例外](https://spdx.org/licenses/exceptions-index.html) 时，由两个 SPDX 简短许可证标识符以“WITH”连接而成。多个许可证同时适用时，表达式由关键字“AND”“OR”分隔各子表达式，并在外层以 `(` 和 `)` 括起。[表达式的完整规范](https://spdx.github.io/spdx-spec/appendix-IV-SPDX-license-expressions/) 列出全部细节，与本节的简化处理冲突时以其为准。

一些许可证标识符（如 [L]GPL）可选择仅适用该版本，也可选择适用该版本或任何更新版本。SPDX 定义后缀 `-or-later` 表示该版本或更新版本，`-only` 表示仅该特定版本。旧有不加后缀的约定，含义等同于新的 `-only` 后缀，但人们常把它误当成 `-or-later`。此外，添加 `+` 后缀原本也表示 `-or-later`。FreeBSD 中的新文件不应采用这两种旧约定；使用这些约定的旧文件应酌情转换。

```c,label=c
      // SPDX-License-Identifier: GPL-2.0-only
      // SPDX-License-Identifier: LGPL-2.1-or-later
```

需要许可证修饰符时，应使用 `WITH`。FreeBSD 项目中有不少来自 LLVM 的文件对 Apache 2.0 许可证附带例外：

```c,label=c
      // SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
```

[例外标记](https://spdx.org/licenses/exceptions-index.html) 由 SPDX 管理。许可证例外只能施加于例外条款所指定的某些许可证。

文件有多个许可证可选、并选定其中一个时，应使用 `OR`。例如一些 dtsi 文件以双重许可证提供：

```c,label=c
      // SPDX-License-Identifier: GPL-2.0 OR BSD-3-Clause
```

文件含多个许可证、且全部条款都适用于该文件的使用时，应使用 `AND`。例如代码由多个项目并入，各项目各有自己的许可证：

```c,label=c
      // SPDX-License-Identifier: BSD-2-Clause AND MIT
```
