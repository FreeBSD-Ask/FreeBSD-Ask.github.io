+++
title = "EuroBSDCon 2022 旅行报告：Patrick McEvoy"
template = "page.html"
weight = 128
date = 2026-12-17T05:15:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2000-2023/Patrick.md"
nav_key = "articles/2000-2023/Patrick"
edit_path = "2000-2023/Patrick.md"
updated = "2026-12-17T05:15:28+08:00"
prev = { title = "FOSDEM 2023 会议报告", path = "@/articles/2000-2023/FOSDEM-2023.md" }
next = { title = "EuroBSDCon 2022 旅行报告：Muhammad Moinur Rahman", path = "@/articles/2000-2023/Muhammad-2022.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "EuroBSDCon 2022 旅行报告：Patrick McEvoy\nEuroBSDCon 2022 旅行报告：Patrick McEvoy { eurobsdcon 2022 旅行报告 patrick mcevoy} EuroBSDCon 2022 Trip Report: Patrick McEvoy 2022 年 12 月 7 日 Patrick McEvoy 我前往维也纳参加 EuroBSDcon 的旅程，始于 2022 年 7 月。当时我开始向委员会成员打听会议地点的细节，并在另一名直播团队成员的帮助下四处物色租赁设备。会议场地的信息很少，但我没有放弃：先是在邮件列表上提问，又在网上顺藤摸瓜，最终联系上了维也纳技术大学的人。我非常期待再次与大家面对面相聚，这番努力非常值得。 开发峰会：租赁设备与直播服务搭建 { 开发峰会 租赁设备与直播服务搭建} 抵达当天，我在酒店大堂遇到了几位会议演讲者，放下行李，就奔向之前一直远程联系的租赁设备公司代表。我们一起核对了设备清单，查看了设备布局，还用 Blackmagic Windows 客户端调整直播单元。我一边用 BM 客户端，一边研究技术细节，学会通过修改 XML 文件来添加自己的直播服务器，随后开始为使用租来的设备做准备。 在维也纳的第一个整天，我继续研究 BlackMagic 软件，敲定了租赁设备清单（整整三页单倍行距！），还做了其他准备工作。我制作了“等待音乐”预直播视频，配上《蓝色多瑙河》的\nEuroBSDCon 2022 旅行报告：Patrick McEvoy {#eurobsdcon-2022-旅行报告-patrick-mcevoy}\n开发峰会：租赁设备与直播服务搭建 {#开发峰会-租赁设备与直播服务搭建}\nFreeBSD / NetBSD 峰会：第二天直播 {#freebsd-netbsd-峰会-第二天直播}\n主会场准备 {#主会场准备}\n主会场直播 {#主会场直播}\n致谢 {#致谢}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# EuroBSDCon 2022 旅行报告：Patrick McEvoy {#eurobsdcon-2022-旅行报告-patrick-mcevoy}

- [EuroBSDCon 2022 Trip Report: Patrick McEvoy](https://freebsdfoundation.org/blog/eurobsdcon-2022-trip-report-patrick-mcevoy/)
- 2022 年 12 月 7 日
- Patrick McEvoy

我前往维也纳参加 EuroBSDcon 的旅程，始于 2022 年 7 月。当时我开始向委员会成员打听会议地点的细节，并在另一名直播团队成员的帮助下四处物色租赁设备。会议场地的信息很少，但我没有放弃：先是在邮件列表上提问，又在网上顺藤摸瓜，最终联系上了维也纳技术大学的人。我非常期待再次与大家面对面相聚，这番努力非常值得。

## 开发峰会：租赁设备与直播服务搭建 {#开发峰会-租赁设备与直播服务搭建}

抵达当天，我在酒店大堂遇到了几位会议演讲者，放下行李，就奔向之前一直远程联系的租赁设备公司代表。我们一起核对了设备清单，查看了设备布局，还用 Blackmagic Windows 客户端调整直播单元。我一边用 BM 客户端，一边研究技术细节，学会通过修改 XML 文件来添加自己的直播服务器，随后开始为使用租来的设备做准备。

在维也纳的第一个整天，我继续研究 BlackMagic 软件，敲定了租赁设备清单（整整三页单倍行距！），还做了其他准备工作。我制作了“等待音乐”预直播视频，配上《蓝色多瑙河》的优美演奏，又调了调 ScaleEngine 的设置，为第二天的首次直播做准备。在这些较小的开发室里，用租来的设备有些大材小用，于是我改用自己那套“背包直播系统”——这些年直播 NYC\*Bug 会议，我一点点攒下了这些设备。那时我还不知道，这些 HDMI 转接器和笔记本电脑会成为 EuroBSDcon 直播与录制系统的核心。

## FreeBSD / NetBSD 峰会：第二天直播 {#freebsd-netbsd-峰会-第二天直播}

我用自己带来的设备直播了 FreeBSD 开发峰会和 NetBSD 峰会。我喜欢借这些峰会测试直播链路和直播服务器的整体表现。一切运行良好，我很高兴能为 FreeBSD 和 NetBSD 峰会的社区贡献做直播。

## 主会场准备 {#主会场准备}

周五晚上直播完 FreeBSD 和 NetBSD 峰会活动后，我拿到了各演讲场地的房间分配信息。随后，我和 EuroBSDcon 委员会成员把两车租赁设备运进大学，开始为演讲厅搭建三套租赁直播系统。那晚，我身边堆满设备箱，却碰上两件意想不到的糟心事。其一，直播团队唯一的另一名成员打电话通知我，他 **不会** 来维也纳帮忙搭建或直播会议；其二，我们通过 WiFi 连接的认证门户（**译者注：即需要登录验证的强制门户**），同时也是整个会议演讲区以太网连接的入口。这样一来，我之前为用 BlackMagic 设备直播所做的准备全都白费了。按现有方案，我一个字都直播不了。我得在 12 小时内想出办法，让这些设备走另一条路直播出去；而最后一刻的取消意味着我只能一个人干——至少我当时是这么想的。

我妻子总能给我最好的建议，这次也不例外。她的建议简单而有效：“这里是社区，去求助吧。”

我知道 BlackMagic 直播设备可以通过 OBS 当作摄像头使用，于是选了这条最省事的路。唯一的问题是，这个方案一共需要三台 Windows 笔记本，而我只有两台！我向 Kristof 提了个大胆的请求：“我需要一台 Windows 笔记本做直播，今晚就要。”果然，dch 靠得住。他发来消息说：“我正在给笔记本做最后一次备份，你可以直接把它清空！”他打电话安排送机器过来，听到那熟悉的新西兰（Kiwi）口音，我从没这么高兴过。那台 FreeBSD 笔记本，加上一只可靠的 Ventoy U 盘和 Win10.iso，我就有办法了！（感谢 Kristof、dch 和 ventoy.net）

我打开 Threema，留意着会前热烈的闲聊，我提的每个请求都有人回应。帮忙把设备搬进各个房间？搞定！缺的零碎设备？有人提供了！怕我累垮，吃的也送来了！社区成员齐心协力帮我脱困，我感激不尽。有位演讲者甚至离开社交活动，带着朋友和女友前来帮忙；我得以高兴地告诉他，他帮忙搬的这些设备，12 小时后就要用来直播他的演讲。他们帮我在各个演讲室布置硬件和线缆，我则守着全新的 Windows 安装，再把三套可用的直播录制系统拼起来：本地录制和 ScaleEngine.com 远程直播两边都跑通。整个系统是我用随身带来的设备、租赁设备以及借来的零件东拼西凑起来的。第一间直播室确认能推流后，我就知道没问题了。还有几个小意外，比如有几台摄像机的界面是德语，这也很“自然”（natürlich），但最终系统还是跑起来了，到凌晨 3:30 左右，三个房间都已为第二天早上准备就绪。

我赶回酒店，预约了早上 7 点的叫醒服务，给 board@ 发了封更新邮件，倒头就睡。小睡片刻，却非常解乏，再吃过酒店早餐，我又继续干活。

## 主会场直播 {#主会场直播}

我向大学的设施人员询问时，他们说会议期间会有 AV 工程师（**译者注：音视频工程师**）在现场，为第一会场（track 1）大厅的直播系统提供 XLR 音频信号。但这事并没有落实，我们只好临时到处找备用音频源。最后，John Baldwin 和 Manuel Wiesinger 给了我们一条 RCA 音频线（**译者注：莲花头**），非常感谢他们。Michael Dexter 在准备他那场内容丰富的演讲之余，还组织志愿者协助操作直播站；我想借此感谢他和几位志愿者：Roller Angel、Michael David Ketchen，以及大名鼎鼎的 OpenBSD.Amsterdam 的 Micha Peters。大家都猜得到 Micha 为什么主动要求帮忙 OpenBSD 的讲座吧！

在以前的报告中，许多人都写过维也纳市政厅那场丰盛的晚宴。大家一起步行过去，我听到会议成员们熟悉的声音，而这些声音过去两年里只在 Zoom 里听过，感觉特别好。

会议第二天过得有些恍惚，忙完所有搭建工作后，转眼就到了闭幕环节，还宣布了明年的举办地：葡萄牙！开始收拾东西时，我听到有人叫我的名字，抬头一看，是大名鼎鼎的 #RUNBSD 的 @FiLis，身后还跟着一群人，问我哪些东西要装进设备箱。我周五忙了一整晚才搭好的设备，不到一小时就装箱完毕。满满三页的设备，第二天早晨顺利还给了租赁公司，多亏 dch 和 EuroBSDcon 委员会；随后我便动身去赶回家的航班。

## 致谢 {#致谢}

- 自愿提供并送达披萨：Paul de Weerd
- 深夜送达胶带：Yan Ka Chiu
- 借出更好摄像头用于直播，志愿者协调：Michael Dexter
- 在赶火车前的最后一小时将设备装入箱：@FiLis 及朋友们
- 维也纳当地知识与深夜紧急胶带跑腿：Albert Dengg
- ScaleEngine 设置与直播建议及 IRC 上的吐槽伙伴：Andrew Fengler
