+++
title = "2023 年全球开放大会报告"
template = "page.html"
weight = 83
date = 2026-12-16T23:59:58Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-12-yue/all-things-open-2023-conference-report.md"
nav_key = "articles/2023-nian-12-yue/all-things-open-2023-conference-report"
edit_path = "2023-nian-12-yue/all-things-open-2023-conference-report.md"
updated = "2026-12-16T23:59:58Z"
prev = { title = "FreeBSD 基金会宣布通过 SSDF 认证", path = "@/articles/2023-nian-12-yue/freebsd-foundation-announces-ssdf-attestation.md" }
next = { title = "FreeBSD v14：恪守类 Unix 操作系统传统，提升安全性与性能", path = "@/articles/2023-nian-12-yue/freebsd-keeps-unix-like-os-alive-boosts-security-and-performance-with-v14.md" }
font_preload = [5, 6, 7, 8, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "2023 年全球开放大会报告\n2023 年全球开放大会报告 { 2023 年全球开放大会报告} 原文链接： 作者：Drew Gurkowski 译者：Canvis Me & ChatGPT 2023 年 11 月 14 日 上个月，我到北卡罗来纳州罗利参加了 2023 年的 All Things Open 大会。虽然基金会过去也派人在展台值守，但这是我第一次亲自到场参加。我在会议前一天飞抵罗利，在布置基金会展台之前还有时间逛了逛这座城市。这一天最后，我尝了平生第一顿北卡罗来纳烤肉，果然没有让我失望！ 会议第一天一早开始，基金会合作与研究总监 Greg Wallace 带着一台由 Ampere 为展台捐赠的 Ampere 2U 服务器到场。可惜我们在安装时遇到了问题，但即便如此，这台服务器还是吸引了许多与会者，大家纷纷讨论 FreeBSD 与 Ampere 是多么出色的组合。 FreeBSD 展台最终人气还不错，我很高兴见到了北卡罗来纳地区的 FreeBSD 社区成员，以及不少想进一步了解该项目的当地学生。我最喜欢 ATO 这类大会的一点，是这里培育了非常多元化的开源社区。这让我们有机会与经验丰富的 FreeBSD 用户交流，听他们兴致勃勃地讲自己与 FreeBSD 的渊源，也能认识准备第一次安装 FreeBSD 的新开发者和新用户。我们发出了大量 FreeBSD 周边，我也终于见到了几位此前只在网上交流过的社区\n2023 年全球开放大会报告 {#_2023-年全球开放大会报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 2023 年全球开放大会报告 {#_2023-年全球开放大会报告}

- 原文链接：<https://freebsdfoundation.org/blog/all-things-open-2023-conference-report/>
- 作者：Drew Gurkowski
- 译者：Canvis-Me & ChatGPT

2023 年 11 月 14 日

上个月，我到北卡罗来纳州罗利参加了 2023 年的 All Things Open 大会。虽然基金会过去也派人在展台值守，但这是我第一次亲自到场参加。我在会议前一天飞抵罗利，在布置基金会展台之前还有时间逛了逛这座城市。这一天最后，我尝了平生第一顿北卡罗来纳烤肉，果然没有让我失望！

会议第一天一早开始，基金会合作与研究总监 Greg Wallace 带着一台由 [Ampere](https://amperecomputing.com/) 为展台捐赠的 Ampere 2U 服务器到场。可惜我们在安装时遇到了问题，但即便如此，这台服务器还是吸引了许多与会者，大家纷纷讨论 FreeBSD 与 Ampere 是多么出色的组合。

![image](https://github.com/Canvis-Me/Translated-articles/assets/55122738/8c63cfd0-2dff-4467-bffc-26ab6e97eea1)


FreeBSD 展台最终人气还不错，我很高兴见到了北卡罗来纳地区的 FreeBSD 社区成员，以及不少想进一步了解该项目的当地学生。我最喜欢 ATO 这类大会的一点，是这里培育了非常多元化的开源社区。这让我们有机会与经验丰富的 FreeBSD 用户交流，听他们兴致勃勃地讲自己与 FreeBSD 的渊源，也能认识准备第一次安装 FreeBSD 的新开发者和新用户。我们发出了大量 FreeBSD 周边，我也终于见到了几位此前只在网上交流过的社区成员本人。

第二天，我有了更多时间逛逛其他展台。注册人数超过 4300，会场里人头攒动，大家都是来庆祝和倡导开源的。虽然没有专门的 BSD 分会场，Greg Wallace 还是参加了开源倡议组织的开源与公共政策专题讨论，[你可以在这里观看](https://www.youtube.com/watch?v=zKZvBWfvCmY)。这场讨论引出了不少精彩交流，话题是更广泛的开源软件社区如何携手为公共政策提供参考。我们撤展台时，又和几位与会者即兴聊起了 BSD 许可证的优势和开源的未来，一直聊到会议结束之后。

第一次参加 All Things Open，我非常享受，也很高兴有机会与 FreeBSD 用户和更广泛的开源社区谈论 FreeBSD。期待 2024 年的 All Things Open！
