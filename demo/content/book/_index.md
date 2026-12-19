+++
title = "FreeBSD 从入门到跑路"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-08T11:07:06+08:00"
next = { title = "编辑日志", path = "@/book/CHANGELOG.md" }
font_preload = [5, 6, 9, 10, 11, 13, 14, 27, 28, 29, 30, 32, 33, 34, 257]
critical_text = "FreeBSD 从入门到跑路\nFreeBSD 从入门到跑路 { freebsd 从入门到跑路} 🎉 欢迎来到 BSD（Berkeley Software Distribution, 伯克利软件发行版）的世界！！！ FreeBSD 项目赓续了 计算机系统研究小组（Computer Systems Research Group, CSRG） 的未竟事业。 FreeBSD 是一款真正自由（Liberty）的 操作系统 ，在这云谲波诡的世界中仍然坚守 BSD UNIX 哲学—— 恪守古老的法则，追寻真正的自由 。 内容提要 { 内容提要} 本书是一本关于 FreeBSD 操作系统的开源研究著作。 FreeBSD 项目即将归档（Archived） ，为了保护我们心爱的操作系统……我们能做的事情就是，写一本书！（化用 Love Live! School Idol Project[Z]. 日本: SUNRISE, 2013 01 06. 中的经典口号） “入门”本是一种快乐，“跑路”亦是一种豁达。“本乘兴而行，兴尽而反，何必 FreeBSD 邪！”（化用晋书·王羲之传附王徽之传[M]//房玄龄.晋书.北京:中华书局,1996） 注意 现在为你呈现的是第四版（开发版本），已有章节虽经审阅和修订，但仍非最终版本。开发版本的章节结构并不稳定， 不建议 将任何章、节添加为书签，可能很快便会失效。 关于 FreeBSD 中文社区 {\nFreeBSD 从入门到跑路 {#freebsd-从入门到跑路}\n内容提要 {#内容提要}\n关于 FreeBSD 中文社区 {#关于-freebsd-中文社区}\n电子文档 {#电子文档}\n部署地址 {#部署地址}\n意见反馈 {#意见反馈}\n目标与方向 {#目标与方向}\n捐赠 {#捐赠}\n贡献者 {#贡献者}\n授权协议与法律声明 {#授权协议与法律声明}\n项目历史 {#项目历史}\n统计信息 {#统计信息}\n⭐ 图 {#⭐-图}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# FreeBSD 从入门到跑路 {#freebsd-从入门到跑路}

![🎉 欢迎来到 BSD 的世界！](assets/web-logo.png)

🎉 欢迎来到 BSD（Berkeley Software Distribution, 伯克利软件发行版）的世界！！！

FreeBSD 项目赓续了 **计算机系统研究小组（Computer Systems Research Group, CSRG）** 的未竟事业。

FreeBSD 是一款真正自由（Liberty）的 **操作系统**，在这云谲波诡的世界中仍然坚守 BSD UNIX 哲学——**恪守古老的法则，追寻真正的自由**。

## 内容提要 {#内容提要}

本书是一本关于 FreeBSD 操作系统的开源研究著作。

[~~FreeBSD 项目即将归档（Archived）~~，为了保护我们心爱的操作系统……我们能做的事情就是，写一本书！](https://www.bilibili.com/bangumi/media/md3068)（化用 Love Live! School Idol Project[Z]. 日本: SUNRISE, 2013-01-06. 中的经典口号）

“入门”本是一种快乐，“跑路”亦是一种豁达。“本乘兴而行，兴尽而反，何必 FreeBSD 邪！”（化用晋书·王羲之传附王徽之传[M]//房玄龄.晋书.北京:中华书局,1996）

> **注意**
>
> 现在为你呈现的是第四版（开发版本），已有章节虽经审阅和修订，但仍非最终版本。开发版本的章节结构并不稳定，**不建议**将任何章、节添加为书签，可能很快便会失效。

## 关于 FreeBSD 中文社区 {#关于-freebsd-中文社区}

![微信公众号](assets/wechatnew.png)

微信公众号：bsdcn2018

- FreeBSD 中文社区主要联系方式为 QQ 群：[787969044](https://qm.qq.com/q/cX5mpJ36gg)

![FreeBSD 中文社区 QQ 群](assets/2025-qq.png)

- 微信群：受微信平台限制，需先加入 QQ 群，再联系群主获取新鲜的入群二维码。
- Discord：<https://discord.gg/j7VhWrhp3e>（需代理，可通过网页端访问）
- Telegram 群组：[https://t.me/oh_my_BSD](https://t.me/oh_my_BSD)（需代理）

## 电子文档 {#电子文档}

本书提供 PDF 和 EPUB 两种格式的电子文档：

- PDF（适用于印刷及桌面端离线阅读）下载地址：<https://docs.bsdcn.org/bsdbook.pdf> ![PDF 文件状态](https://img.shields.io/website?url=https%3A%2F%2Fdocs.bsdcn.org%2Fbsdbook.pdf&up_message=%E6%96%87%E4%BB%B6%E5%8F%AF%E7%94%A8&down_message=%E6%96%87%E4%BB%B6%E4%B8%8D%E5%8F%AF%E7%94%A8&style=for-the-badge&label=%E6%96%87%E6%A1%A3%E7%8A%B6%E6%80%81)

- EPUB（适用于移动端离线阅读）下载地址：<https://docs.bsdcn.org/bsdbook.epub> ![EPUB 文件状态](https://img.shields.io/website?url=https%3A%2F%2Fdocs.bsdcn.org%2Fbsdbook.epub&up_message=%E6%96%87%E4%BB%B6%E5%8F%AF%E7%94%A8&down_message=%E6%96%87%E4%BB%B6%E4%B8%8D%E5%8F%AF%E7%94%A8&style=for-the-badge&label=%E6%96%87%E6%A1%A3%E7%8A%B6%E6%80%81)

电子文档内容与网页版实时同步，随 Git 提交更新，文件名保持不变。

移动端建议使用 [微信读书](https://play.google.com/store/apps/details?id=com.tencent.weread&hl=zh) 阅读 EPUB 文档，桌面端建议使用 [CAJViewer 9](https://cajviewer.cnki.net/download.html)。

电子书由 [safreya](https://github.com/safreya) 开发的 [GitBook PDF/EPUB 导出工具](https://github.com/FreeBSD-Ask/gitbook-pdf-export) 提供支持，该工具可将 GitBook 项目转换为 PDF 和 EPUB 格式的文档。

## 部署地址 {#部署地址}

本书通过三个子域名提供访问服务，各域名使用不同网站架构：

- <https://book.bsdcn.org>
- <https://docs.bsdcn.org>
- <https://doc.bsdcn.org>（境内访问速度较佳）

FreeBSD 中文社区未通过其他域名部署本书，唯一官方域名为 `bsdcn.org`。

## 意见反馈 {#意见反馈}

受编者水平所限，书中难免存在疏漏与错误。

如遇内容问题或网站技术问题，请发送邮件至 ykla [yklaxds@gmail.com](mailto:yklaxds@gmail.com)。关于内容问题，也可以通过 GitHub 提交 PR，入口位于桌面端网页当前页面的右下角或底部左下角。

FreeBSD 中文社区相关问题，请加入 QQ 群后联系群主。

请确保您遵循 [FreeBSD 中文社区行为规范（CoC）](https://docs.bsdcn.org/CODE_OF_CONDUCT)。

## 目标与方向 {#目标与方向}

在既有基础上逐步实现中文社区的《FreeBSD 操作系统设计与实现》。

## 捐赠 {#捐赠}

请优先考虑向 FreeBSD 基金会捐赠。

![捐赠 FreeBSD 基金会](assets/proud-donor.png)

[前往捐赠 FreeBSD 基金会](https://freebsdfoundation.org/donate-to-freebsd-foundation/)

支付方式支持：万事达品牌借记卡、VISA 信用卡（可通过 Amazon Pay 或 Google Pay）。

Microsoft Rewards 是微软必应搜索提供的积分计划。可通过 Microsoft Rewards 积分 [捐赠 FreeBSD 基金会](https://rewards.bing.com/redeem/000999036000?causeId=840-841545163&&PC=EMMX01)。同方式也可以 [捐赠 NetBSD 基金会](https://rewards.bing.com/redeem/000999036000?causeId=840-134134071&PC=EMMX01)。

## 贡献者 {#贡献者}

![贡献者](https://contrib.rocks/image?repo=FreeBSD-Ask/FreeBSD-Ask)

## 授权协议与法律声明 {#授权协议与法律声明}

本书部分内容参考、翻译或改写自 FreeBSD 文档项目，原著版权归属于 The FreeBSD Project。许可证如下：

```text,label=text
Copyright 1994-2026 The FreeBSD Project.

Redistribution and use in source (AsciiDoc) and 'compiled' forms (HTML, PDF,
EPUB and so forth) with or without modification, are permitted provided that
the following conditions are met:

1. Redistributions of source code (AsciiDoc) must retain the above copyright
   notice, this list of conditions and the following disclaimer as the first
   lines of this file unmodified.

2. Redistributions in compiled form (converted to PDF, EPUB and other formats)
   must reproduce the above copyright notice, this list of conditions and the
   following disclaimer in the documentation and/or other materials provided
   with the distribution.

THIS DOCUMENTATION IS PROVIDED BY THE FREEBSD DOCUMENTATION PROJECT "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE FREEBSD DOCUMENTATION PROJECT BE LIABLE FOR
ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
DOCUMENTATION, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

作为项目目标的一部分，我们将尽快完整重写此部分直接转引自手册的内容。

除特别注明外，本书中的文字、图表等内容依据 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 协议发布。您无需精确标注章节出处，仅标注项目主页即可。

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-orange.svg)](https://creativecommons.org/licenses/by/4.0/)

书中所有代码示例依据 [BSD 2 条款许可](https://opensource.org/license/bsd-2-clause) 发布。

[![License: BSD 2 Clause](https://img.shields.io/badge/License-BSD--2--Clause-EB0028.svg)](https://opensource.org/license/bsd-2-clause)

本作品引用的第三方商标、服务标志、商品外观及版权材料，其相关权利均由各自权利人持有。前述引用仅为说明、评论或教学之目的。

如认为本作品存在侵权情形，请通过电子邮件 ykla [yklaxds@gmail.com](mailto:yklaxds@gmail.com) 联系。

## 项目历史 {#项目历史}

《FreeBSD 从入门到跑路》始于 2021 年 3 月 14 日，其原型可追溯至 ykla 于 2020 年 12 月 31 日发表的文章《FreeBSD 艺术科学哲学导论》。

<!-- GA_STATS:START -->

## 统计信息 {#统计信息}

自 2022 年 6 月 1 日以降，本书的访问情况如下：

| 指标 | 统计数据 |
| ---- | -------- |
| 用户总数 | 106,270 位 |
| 会话数 | 162,582 次 |
| 浏览次数 | 759,088 次 |
| 平均会话时长 | 5 分 38 秒 |

<!-- GA_STATS:END -->

<!-- GA_BADGES:START -->

![总用户数](https://img.shields.io/badge/总用户数-106,270-green)
![会话数](https://img.shields.io/badge/会话数-162,582-orange)
![浏览次数](https://img.shields.io/badge/浏览次数-759,088-blue)
![平均会话时长](https://img.shields.io/badge/平均会话时长-5min38s-purple)

<!-- GA_BADGES:END -->

以上统计信息由 [Google Analytics](https://analytics.google.com/) 提供。

---

![GitHub 存储库状态图](https://repobeats.axiom.co/api/embed/0268f0741b1257dd58a7489442bd7829d2670313.svg "Repobeats analytics image")

以上图表由 [Repobeats analytics image](https://repobeats.axiom.co/) 提供。

---

<!-- CHINESE_CHAR_COUNT_START -->
文档总字数：97.38 万字；

统计时间：2026-12-03 00:04:36（北京时间）

与上周相比：+6169 字（+0.64%）

与上月相比：+6169 字（+0.64%）

<!-- CHINESE_CHAR_COUNT_END -->

## ⭐ 图 {#⭐-图}

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=FreeBSD-Ask/FreeBSD-Ask&type=date&theme=dark&legend=top-left&sealed_token=m4veCu3-50Wb7qK0-YeYJKjFj34xrgYZkPf5Ulj9xhD2JSvGokY40UGIvabwLZLyZcLpfUDO9Fofznig3228xRTTln79uKGwBIB-9imIqabfi3cmwINO0A" />
  <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=FreeBSD-Ask/FreeBSD-Ask&type=date&legend=top-left&sealed_token=m4veCu3-50Wb7qK0-YeYJKjFj34xrgYZkPf5Ulj9xhD2JSvGokY40UGIvabwLZLyZcLpfUDO9Fofznig3228xRTTln79uKGwBIB-9imIqabfi3cmwINO0A" />
  <img alt="⭐ 图" src="https://api.star-history.com/chart?repos=FreeBSD-Ask/FreeBSD-Ask&type=date&legend=top-left&sealed_token=m4veCu3-50Wb7qK0-YeYJKjFj34xrgYZkPf5Ulj9xhD2JSvGokY40UGIvabwLZLyZcLpfUDO9Fofznig3228xRTTln79uKGwBIB-9imIqabfi3cmwINO0A" />
</picture>

若本书对您有所帮助，欢迎为 [GitHub 项目存储库](https://github.com/FreeBSD-Ask/FreeBSD-Ask) 加星标 ⭐。
