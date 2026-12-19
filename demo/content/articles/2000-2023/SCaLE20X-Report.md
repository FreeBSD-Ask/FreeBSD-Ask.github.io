+++
title = "第 20 届南加州 Linux 博览会（SCaLE）会议报告"
template = "page.html"
weight = 126
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/SCaLE20X-Report.md"
nav_key = "articles/2000-2023/SCaLE20X-Report"
edit_path = "2000-2023/SCaLE20X-Report.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "FreeBSD 基金会欢迎新成员加入", path = "@/articles/2000-2023/ff-Members.md" }
next = { title = "FOSDEM 2023 会议报告", path = "@/articles/2000-2023/FOSDEM-2023.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 20 届南加州 Linux 博览会（SCaLE）会议报告\n第 20 届南加州 Linux 博览会（SCaLE）会议报告 { 第 20 届南加州 linux 博览会 scale 会议报告} SCaLE20X Conference Report 2023 年 4 月 25 日 一个月前，我有机会去加利福尼亚州帕萨迪纳，参加第 20 届南加州 Linux 博览会（SCaLE20X），和开源社区的朋友们相聚。这是我第二次参加 SCaLE，也是第一次赶上在帕萨迪纳原会址举办的那一届。 会议第一天，我协助 Roller Angel 办了一整天的 FreeBSD 工作坊。当天的目标是帮参与者在虚拟机或云设备上安装 FreeBSD，安装并运行桌面环境，设置基本 jail，创建本地 Ports 仓库等。大体上一切顺利，只碰上一个小问题：我们用的云服务商 Vultr 无法处理信用卡支付，只好紧急为部分参与者另找服务商。工作坊来的人很多，参与者既有 FreeBSD 新手，也有想在新机器上装 FreeBSD 的老手。如果你想自己跟着做一遍，Roller Angel 已经把工作坊内容以文本文件形式发到网上，可在此处查看。 我也去了大会展览区，大部分时间都在 FreeBSD 展台值班。参加这类活动时，和开源社区成员聊天始终是我最喜欢的部分；我们还带了大量 FreeBSD 周边现场发放。我最近在做一份内容庞大的 FreeBSD 时间线，因此对不少参会者格外感兴趣：他们\n第 20 届南加州 Linux 博览会（SCaLE）会议报告 {#第-20-届南加州-linux-博览会-scale-会议报告}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 第 20 届南加州 Linux 博览会（SCaLE）会议报告 {#第-20-届南加州-linux-博览会-scale-会议报告}

- [SCaLE20X Conference Report](https://freebsdfoundation.org/blog/scale20x-conference-report/)
- 2023 年 4 月 25 日

<img width="1024" height="821" alt="image" src="https://github.com/user-attachments/assets/dd672bc0-a968-4cc0-b385-c45d59aebb77" />


一个月前，我有机会去加利福尼亚州帕萨迪纳，参加第 20 届南加州 Linux 博览会（SCaLE20X），和开源社区的朋友们相聚。这是我第二次参加 SCaLE，也是第一次赶上在帕萨迪纳原会址举办的那一届。

会议第一天，我协助 Roller Angel 办了一整天的 FreeBSD 工作坊。当天的目标是帮参与者在虚拟机或云设备上安装 FreeBSD，安装并运行桌面环境，设置基本 jail，创建本地 Ports 仓库等。大体上一切顺利，只碰上一个小问题：我们用的云服务商 Vultr 无法处理信用卡支付，只好紧急为部分参与者另找服务商。工作坊来的人很多，参与者既有 FreeBSD 新手，也有想在新机器上装 FreeBSD 的老手。如果你想自己跟着做一遍，Roller Angel 已经把工作坊内容以文本文件形式发到网上，[可在此处查看](https://github.com/possnfiffer/bsd-pw/blob/gh-pages/docs/Intro_to_FreeBSD_Workshop.md)。

我也去了大会展览区，大部分时间都在 FreeBSD 展台值班。参加这类活动时，和开源社区成员聊天始终是我最喜欢的部分；我们还带了大量 FreeBSD 周边现场发放。我最近在做一份内容庞大的 FreeBSD 时间线，因此对不少参会者格外感兴趣：他们从 Unix 类操作系统诞生之初就在使用它。在展台聊得最开心的一次，是一位 FreeBSD 用户给我们讲的故事：他小时候拆开父母的电脑，装上了 FreeBSD。父母看到电脑那副样子，开机时又迎面看到那个陌生的“daemon”（**译者注：指 BSD 小恶魔吉祥物**），惊恐不已，于是将他禁足，不许他再用 FreeBSD。幸运的是，他至今仍在使用 FreeBSD（虽然我没问他父母现在对此怎么看）。

我认为 SCaLE 这次又是一次成功的推广，鼓励更多人使用 FreeBSD 并为它做贡献。工作坊依然是亮点，每年都能看到更多参与者。我期待第 21 届南加州 Linux 博览会，也希望遇到更多 FreeBSD 社区的成员！
