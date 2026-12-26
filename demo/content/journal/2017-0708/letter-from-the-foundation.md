+++
title = "基金会致信"
template = "page.html"
weight = 486
date = 2026-12-19T05:46:23+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2017-0708/letter-from-the-foundation.md"
nav_key = "journal/2017-0708/letter-from-the-foundation.md"
edit_path = "2017-0708/letter-from-the-foundation.md"
updated = "2026-12-19T05:46:23+08:00"
prev = { title = "iohyve 入门", path = "@/journal/2017-0708/getting-started-with-iohyve.md" }
next = { title = "FreeBSD 新面孔", path = "@/journal/2017-0708/new-faces-of-freebsd.md" }
font_preload = [5, 6, 7, 8, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "基金会致信\n基金会致信 原文：Foundation Letter 欢迎来到 FreeBSD 期刊的夏末刊——至少从我所在的英国剑桥来看是夏末。下周就是 BSDCam，这是每年 8 月学生离校、教授们撒欢时举办的 FreeBSD 开发者峰会——撒欢的程度仅限教授们能撒到的范围。Summit 结束后我们会有更多内容分享，但现在先来看看本期为你准备了什么——你在海滩或任何阅读期刊的地方放松时可以读一读。 过去一两年，读到关于虚拟化和操作系统的内容，几乎不可能不遇到 Docker。任何新技术都会引来下一个理所当然的问题：“FreeBSD 呢？”Kurt Lidl 用一篇关于 Docker 与 FreeBSD 的概述来回答这个问题，不仅涵盖现状，也展望了 FreeBSD 与 Docker 的未来。 接下来，FreeBSD 期刊与 FreeBSD 基金会董事会成员 Benedict Reuschling 采访了 TrueOS 项目的 Joe Maloney，谈谈 TrueOS 最新发行版中部署的新 OpenRC 系统。 Pawel Jakub Dawidek 与 Milosz Kaniewski 讲述他们如何用 FreeBSD 分析网络流量，深入 TLS 加密流。许多人对 bhyve——FreeBSD 原生的管理程序——和 ZFS——这一泽字节文件系统——并不陌生。Trent Thompson 撰文介绍 \n基金会致信\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会致信 {#基金会致信}

- 原文：[Foundation Letter](https://freebsdfoundation.org/wp-content/uploads/2017/08/Letter-From-the-Foundation.pdf)

欢迎来到 FreeBSD 期刊的夏末刊——至少从我所在的英国剑桥来看是夏末。下周就是 BSDCam，这是每年 8 月学生离校、教授们撒欢时举办的 FreeBSD 开发者峰会——撒欢的程度仅限教授们能撒到的范围。Summit 结束后我们会有更多内容分享，但现在先来看看本期为你准备了什么——你在海滩或任何阅读期刊的地方放松时可以读一读。

过去一两年，读到关于虚拟化和操作系统的内容，几乎不可能不遇到 Docker。任何新技术都会引来下一个理所当然的问题：“FreeBSD 呢？”Kurt Lidl 用一篇关于 Docker 与 FreeBSD 的概述来回答这个问题，不仅涵盖现状，也展望了 FreeBSD 与 Docker 的未来。

接下来，FreeBSD 期刊与 FreeBSD 基金会董事会成员 Benedict Reuschling 采访了 TrueOS 项目的 Joe Maloney，谈谈 TrueOS 最新发行版中部署的新 OpenRC 系统。

Pawel Jakub Dawidek 与 Milosz Kaniewski 讲述他们如何用 FreeBSD 分析网络流量，深入 TLS 加密流。许多人对 bhyve——FreeBSD 原生的管理程序——和 ZFS——这一泽字节文件系统——并不陌生。Trent Thompson 撰文介绍 iohyve，它把这两项技术结合在一起，让你的系统部署工作更轻松。

本期还以三个专栏收尾：New Faces——Dru Lavigne 与两位新 Ports 提交者对谈；SVN 动态——Steven Kreuzer 带我们看看 FreeBSD 中所有崭新且闪亮的内容；以及 Roller Angel 撰写的 BSDCan 会议报告。想知道接下来 FreeBSD 还有哪些活动？Dru Lavigne 的活动日历会告诉你 FreeBSD 人在全球何处相聚。

---

**George Neville-Neil**

FreeBSD 基金会董事会主席
