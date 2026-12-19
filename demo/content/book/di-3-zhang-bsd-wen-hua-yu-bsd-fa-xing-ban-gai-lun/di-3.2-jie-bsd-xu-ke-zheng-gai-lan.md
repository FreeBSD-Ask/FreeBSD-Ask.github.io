+++
title = "3.2 BSD 许可证概览"
template = "page.html"
weight = 21
date = 2026-06-25T16:49:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.2-jie-bsd-xu-ke-zheng-gai-lan.md"
nav_key = "book/di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.2-jie-bsd-xu-ke-zheng-gai-lan"
edit_path = "di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.2-jie-bsd-xu-ke-zheng-gai-lan.md"
updated = "2026-06-25T16:49:09+08:00"
prev = { title = "3.1 乔治·贝克莱与 BSD 文化传统", path = "@/book/di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.1-jie-qiao-zhi-bei-ke-lai-yu-bsd-wen-hua-chuan-tong.md" }
next = { title = "3.3 NetBSD 概论", path = "@/book/di-3-zhang-bsd-wen-hua-yu-bsd-fa-xing-ban-gai-lun/di-3.3-jie-netbsd-gai-lun.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "3.2 BSD 许可证概览\n3.2 BSD 许可证概览 { 3 2 bsd 许可证概览} BSD 许可证是自由软件许可证中的重要类别，其使用条款较为宽松。本文列出主要的 BSD 许可证，包括 OSI（开放源代码促进会）认可的许可证，以及具有历史意义但未被 OSI 认可的 BSD 4 Clause。更多 BSD 许可证信息可参见 OSI。 下文列出的所有 BSD 许可证均属非 copyleft（著佐权）许可证，即不强制要求修改后的衍生版本仍需作为自由软件发布。 BSD 许可证条款编号用于表示附加义务和限制条件的复杂度。0BSD 限制最少，BSD 4 Clause 限制最多。 3.2.1 BSD 零条款许可证（Zero Clause BSD，0BSD） { bsd 零条款许可证 zero clause bsd 0bsd} BSD 零条款许可证是 BSD 许可证系列中限制最少的一种。该许可证虽然以“BSD”命名，实际上并非源自传统 BSD 家族。 此许可证为 ISC 许可证的变体。ISC 许可证源自 Internet Software Consortium（后更名为 Internet Systems Consortium），属简洁型宽松许可证；0BSD 则近似于公共领域许可证。 全文如下： 非官方译文： 3.2.2 BSD 一条款许可证（The 1 Clause BSD License，BSD 1 Clause） \n3.2 BSD 许可证概览 {#_3-2-bsd-许可证概览}\n3.2.1 BSD 零条款许可证（Zero-Clause BSD，0BSD） {#bsd-零条款许可证-zero-clause-bsd-0bsd}\n3.2.2 BSD 一条款许可证（The 1-Clause BSD License，BSD-1-Clause） {#bsd-一条款许可证-the-1-clause-bsd-license-bsd-1-clause}\n3.2.3 BSD 两条款许可证（The 2-Clause BSD License，BSD-2-Clause） {#bsd-两条款许可证-the-2-clause-bsd-license-bsd-2-clause}\n3.2.4 BSD 三条款许可证（The 3-Clause BSD License，BSD-3-Clause） {#bsd-三条款许可证-the-3-clause-bsd-license-bsd-3-clause}\n3.2.5 BSD 四条款许可证（BSD 4-Clause “Original” or “Old” License，BSD-4-Clause） {#bsd-四条款许可证-bsd-4-clause-original-or-old-license-bsd-4-clause}\n3.2.6 参考文献 {#参考文献}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 3.2 BSD 许可证概览 {#_3-2-bsd-许可证概览}

BSD 许可证是自由软件许可证中的重要类别，其使用条款较为宽松。本文列出主要的 BSD 许可证，包括 OSI（开放源代码促进会）认可的许可证，以及具有历史意义但未被 OSI 认可的 BSD-4-Clause。更多 BSD 许可证信息可参见 OSI。

下文列出的所有 BSD 许可证均属非 copyleft（著佐权）许可证，即不强制要求修改后的衍生版本仍需作为自由软件发布。

BSD 许可证条款编号用于表示附加义务和限制条件的复杂度。0BSD 限制最少，BSD-4-Clause 限制最多。

```sh,label=sh
BSD 许可证限制程度递增

0BSD（零条款）
  │  无任何限制
  ↓
BSD-1-Clause（一条款）
  │  + 版权声明
  ↓
BSD-2-Clause（两条款，FreeBSD 优先选用）
  │  + 二进制再发布声明
  ↓
BSD-3-Clause（三条款）
  │  + 禁止背书
  ↓
BSD-4-Clause（四条款，原始版，未获 OSI 认可）
     + 广告条款
```

## 3.2.1 BSD 零条款许可证（Zero-Clause BSD，0BSD） {#bsd-零条款许可证-zero-clause-bsd-0bsd}

BSD 零条款许可证是 BSD 许可证系列中限制最少的一种。该许可证虽然以“BSD”命名，实际上并非源自传统 BSD 家族。

此许可证为 ISC 许可证的变体。ISC 许可证源自 Internet Software Consortium（后更名为 Internet Systems Consortium），属简洁型宽松许可证；0BSD 则近似于公共领域许可证。

全文如下：

```text,label=text
Zero-Clause BSD
=============

Permission to use, copy, modify, and/or distribute this software for
any purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL
WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES
OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE
FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY
DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN
AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT
OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

非官方译文：

```text,label=text
BSD 零条款许可证

特此授予任何人出于任何目的使用、复制、修改和/或分发本软件的权限，无论是否收取费用。

本软件按“原样”提供，作者不对本软件作出任何保证，包括所有对适销性和适用性的暗示保证。在任何情况下，作者均不对因使用、数据或利润的损失所造成的任何特殊、直接、间接或后果性损害，或任何形式的损害承担责任，无论该损害是在合同诉讼、过失或其他侵权行为中引起，或由使用或执行本软件所引起。
```

## 3.2.2 BSD 一条款许可证（The 1-Clause BSD License，BSD-1-Clause） {#bsd-一条款许可证-the-1-clause-bsd-license-bsd-1-clause}

BSD 一条款许可证在零条款的基础上增加了版权声明的要求。

全文如下：

```text,label=text
Copyright (c) [年份]
[组织名称] [All rights reserved].

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
THIS SOFTWARE IS PROVIDED BY [Name of Organization] "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL [Name of Organization] BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

非官方译文：

```text,label=text
版权所有 (c) [年份]

[组织名称] 保留所有权利。

在满足以下条件的前提下，允许在源代码和二进制形式中重新分发和使用本软件，无论是否经过修改：

源代码的再发布必须保留上述版权声明、本条件列表以及以下免责声明。
本软件由 [组织名称] 按“原样”提供，不作任何明示或暗示的保证，包括但不限于对适销性和特定用途适用性的暗示保证。在任何情况下，[组织名称] 均不对因使用本软件而引起的任何直接、间接、附带、特殊、惩罚性或后果性损害（包括但不限于采购替代商品或服务、使用、数据或利润的损失，或业务中断）承担责任，无论责任主张基于合同、严格责任或侵权行为（包括过失或其他），即使已被告知可能发生此类损害。
```

## 3.2.3 BSD 两条款许可证（The 2-Clause BSD License，BSD-2-Clause） {#bsd-两条款许可证-the-2-clause-bsd-license-bsd-2-clause}

BSD 两条款许可证应用较为广泛，即 FreeBSD 许可证，亦称简化版 BSD 许可证，为 FreeBSD 项目优先选用。该许可证删除了原始 BSD 许可证（BSD-4-Clause）中的广告条款与背书条款，仅要求在源代码和二进制再发布中保留版权声明、条件列表及免责声明。广告条款原本要求在所有提及本软件功能或用途的广告材料中注明使用了原作者开发的软件，因其实际使用不便，现已移除。

全文如下：

```text,label=text
Copyright <年份> <版权持有者>

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

非官方译文：

```text,label=text
版权所有 <年份> <版权持有者>

在满足以下条件的前提下，允许在源代码和二进制形式中重新分发和使用本软件，无论是否经过修改：

1. 源代码的再发布必须保留上述版权声明、本条件列表以及以下免责声明。

2. 二进制形式的再发布必须在随附的文档和/或其他材料中复制上述版权声明、本条件列表以及以下免责声明。

本软件由版权持有者和贡献者按“原样”提供，不作任何明示或暗示的保证，包括但不限于对适销性和特定用途适用性的暗示保证。在任何情况下，版权持有者或贡献者均不对因使用本软件而引起的任何直接、间接、附带、特殊、惩罚性或后果性损害（包括但不限于采购替代商品或服务、使用、数据或利润的损失，或业务中断）承担责任，无论责任主张基于合同、严格责任或侵权行为（包括过失或其他），即使已被告知可能发生此类损害。
```

## 3.2.4 BSD 三条款许可证（The 3-Clause BSD License，BSD-3-Clause） {#bsd-三条款许可证-the-3-clause-bsd-license-bsd-3-clause}

BSD 三条款许可证在两条款的基础上增加了对使用作者名义推广的限制。BSD 三条款许可证亦称为新 BSD 许可证或修改版 BSD 许可证。此许可证删除了原始 BSD 许可证（即 BSD-4-Clause）中的广告条款，并额外限制以作者名义推广衍生产品。

全文如下：

```text,label=text
Copyright <年份> <版权持有者>

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

非官方译文：

```text,label=text
版权所有 <年份> <版权持有者>

在满足以下条件的前提下，允许在源代码和二进制形式中重新分发和使用本软件，无论是否经过修改：

1. 源代码的再发布必须保留上述版权声明、本条件列表以及以下免责声明。

2. 二进制形式的再发布必须在随附的文档和/或其他材料中复制上述版权声明、本条件列表以及以下免责声明。

3. 未经事先书面许可，不得使用版权持有者或其贡献者的姓名为源自本软件的产品背书或推广。

本软件由版权持有者和贡献者按“原样”提供，不作任何明示或暗示的保证，包括但不限于对适销性和特定用途适用性的暗示保证。在任何情况下，版权持有者或贡献者均不对因使用本软件而引起的任何直接、间接、附带、特殊、惩罚性或后果性损害（包括但不限于采购替代商品或服务、使用、数据或利润的损失，或业务中断）承担责任，无论责任主张基于合同、严格责任或侵权行为（包括过失或其他），即使已被告知可能发生此类损害。
```

## 3.2.5 BSD 四条款许可证（BSD 4-Clause “Original” or “Old” License，BSD-4-Clause） {#bsd-四条款许可证-bsd-4-clause-original-or-old-license-bsd-4-clause}

BSD 四条款许可证是 BSD 许可证的原始版本，具有较多限制条件。BSD 四条款许可证即原始的 BSD 许可证，目前未获 OSI 认可。此许可证带有广告条款，要求在所有提及本软件功能或用途的广告材料中声明使用了原作者的产品（参见下文第 3 条）。

全文如下：

```text,label=text
Copyright (c) <年份> <持有者>. All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
3. All advertising materials mentioning features or use of this software must display the following acknowledgement:
This product includes software developed by the organization.
4. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.
THIS SOFTWARE IS PROVIDED BY COPYRIGHT HOLDER "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL COPYRIGHT HOLDER BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

非官方译文：

```text,label=text
版权所有 <年份> <所有者>。保留所有权利。

在满足以下条件的前提下，允许在源代码和二进制形式中重新分发和使用本软件，无论是否经过修改：

1. 源代码的再发布必须保留上述版权声明、本条件列表以及以下免责声明。
2. 二进制形式的再发布必须在随附的文档和/或其他材料中复制上述版权声明、本条件列表以及以下免责声明。
3. 所有提及本软件功能或用途的广告材料中必须包含以下致谢声明：本产品包含由该组织开发的软件。
4. 未经事先书面许可，不得使用版权持有者或其贡献者的姓名为源自本软件的产品背书或推广。

本软件由版权持有者按“原样”提供，不作任何明示或暗示的保证，包括但不限于对适销性和特定用途适用性的暗示保证。在任何情况下，版权持有者均不对因使用本软件而引起的任何直接、间接、附带、特殊、惩罚性或后果性损害（包括但不限于采购替代商品或服务、使用、数据或利润的损失，或业务中断）承担责任，无论责任主张基于合同、严格责任或侵权行为（包括过失或其他），即使已被告知可能发生此类损害。
```

## 3.2.6 参考文献 {#参考文献}

- Open Source Initiative. OSI Approved Licenses[EB/OL]. [2026-04-17]. <https://opensource.org/licenses>. OSI 是开源软件许可证的官方认证机构，提供最权威的许可证审批与分类信息。更多 BSD 许可证信息参见 <https://opensource.org/licenses?ls=BSD>。

- SPDX. SPDX License List[EB/OL]. [2026-03-25]. <https://spdx.org/licenses/>. SPDX 提供标准化的许可证标识列表。

- FSF. BSD 许可证的问题[EB/OL]. [2026-03-25]. <https://www.gnu.org/licenses/bsd.zh-cn.html>. 更多关于 BSD 许可证与 copyleft 范式比较的讨论参见此处。
