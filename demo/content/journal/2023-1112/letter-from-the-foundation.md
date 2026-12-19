+++
title = "基金会来信"
template = "page.html"
weight = 127
date = 2026-07-12T07:38:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2023-1112/letter-from-the-foundation.md"
nav_key = "journal/2023-1112/letter-from-the-foundation"
edit_path = "2023-1112/letter-from-the-foundation.md"
updated = "2026-07-12T07:38:08+08:00"
prev = { title = "实用 Port：使用 Zabbix 监控主机", path = "@/journal/2024-0102/shi-yong-ruan-jian-shi-yong-zabbix-jian-kong-zhu-ji.md" }
next = { title = "活动日历", path = "@/journal/2023-1112/events-calendar.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 32, 257]
critical_text = "基金会来信\n基金会来信 { 基金会来信} 原文：Letter from the Foundation 作者： John Baldwin 欢迎阅读 9/10 月刊。我撰写这篇来信时，FreeBSD 正在为下一个大版本 14.0 做最后的收尾工作。敬请期待，11/12 月刊将介绍 14.0 的诸多激动人心的新功能。 与此同时，在等待 14.0 登上你身边的 CDN 服务器之际，本期提供了不少精彩内容供你阅读。 Tom Jones 继续撰写他名为 “回忆录” 的专栏。本期中，Tom 采访了 Warner Losh——他是长期 FreeBSD 贡献者，以烧坏笔记本电脑等轶事闻名。 Benedict Reuschling 为读者详细讲解了如何使用 poudriere(8) 构建本地软件包——从设置自定义选项到向多台客户端机器部署已签名的软件包仓库。此外，在软件包方面，Charlie Li 简要介绍了 Python 生态中打包扩展的历史，以及将 FreeBSD 的 Ports 树适配到最新版本的工作。 除了上述内容，Alonso Cárdenas 详细介绍了如何以 FreeBSD Jail 为基础，利用现有的开源工具 Wazuh 和 Caldera 搭建网络安全训练平台。 FreeBSD 社区的一大魅力，是在世界各地的活动中与成员相聚。本期包含一篇 CCCamp 2023 的旅行报告，11/12 月刊将重\n基金会来信 {#基金会来信}\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n读者来信\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 基金会来信 {#基金会来信}

- 原文：[Letter from the Foundation](https://freebsdfoundation.org/our-work/journal/browser-based-edition/freebsd-14-0/foundation-letter/)
- 作者：**John Baldwin**

欢迎阅读 9/10 月刊。我撰写这篇来信时，FreeBSD 正在为下一个大版本 14.0 做最后的收尾工作。敬请期待，11/12 月刊将介绍 14.0 的诸多激动人心的新功能。

与此同时，在等待 14.0 登上你身边的 CDN 服务器之际，本期提供了不少精彩内容供你阅读。

Tom Jones 继续撰写他名为 “回忆录” 的专栏。本期中，Tom 采访了 Warner Losh——他是长期 FreeBSD 贡献者，以烧坏笔记本电脑等轶事闻名。

Benedict Reuschling 为读者详细讲解了如何使用 **poudriere(8)** 构建本地软件包——从设置自定义选项到向多台客户端机器部署已签名的软件包仓库。此外，在软件包方面，Charlie Li 简要介绍了 Python 生态中打包扩展的历史，以及将 FreeBSD 的 Ports 树适配到最新版本的工作。

除了上述内容，Alonso Cárdenas 详细介绍了如何以 FreeBSD Jail 为基础，利用现有的开源工具 Wazuh 和 Caldera 搭建网络安全训练平台。

FreeBSD 社区的一大魅力，是在世界各地的活动中与成员相聚。本期包含一篇 CCCamp 2023 的旅行报告，11/12 月刊将重点介绍 EuroBSDCon 2023 的报告。

我们乐于倾听读者的声音，你的反馈对我们大有裨益。如果你对已发表的文章有意见、对未来文章主题有建议，或者有意为《期刊》撰稿，请发送邮件至 [info@freebsdjournal.com](mailto:info@freebsdjournal.com)。

**John Baldwin**
《FreeBSD 期刊》编辑委员会主席
