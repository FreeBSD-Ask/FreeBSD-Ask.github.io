+++
title = "FreeBSD 对闰秒的支持"
template = "page.html"
weight = 20
date = 2026-12-15T20:58:02+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/freebsd-dui-run-miao-de-zhi-chi.md"
nav_key = "project-articles/freebsd-dui-run-miao-de-zhi-chi"
edit_path = "freebsd-dui-run-miao-de-zhi-chi.md"
updated = "2026-12-15T20:58:02+08:00"
prev = { title = "FreeBSD 状态报告流程", path = "@/project-articles/freebsd-zhuang-tai-bao-gao-liu-cheng.md" }
next = { title = "FreeBSD 邮件列表常见问题", path = "@/project-articles/freebsd-you-jian-lie-biao-chang-jian-wen-ti.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "FreeBSD 对闰秒的支持\nFreeBSD 对闰秒的支持 { freebsd 对闰秒的支持} 原文：FreeBSD Support for Leap Seconds 摘要 { 摘要} 本文简要介绍 FreeBSD 处理闰秒的方式。 1. 介绍 { 1 介绍} 闰秒 是在一年中的特定时刻对 UTC 所作的 1 秒调整，用以使原子时标与地球自转的变化保持同步。本文介绍 FreeBSD 与闰秒的交互方式。 截至本文写作时，下一次闰秒出现在 2015 年 6 月 30 日 23:59:60 UTC。闰秒发生时，北美、南美与亚太地区正值工作日。 闰秒由 IERS 在 C 公报中发布。 闰秒的标准行为见 RFC 7164，另见 time2posix(3)。 2. FreeBSD 的默认闰秒处理 { 2 freebsd 的默认闰秒处理} 处理闰秒最简单的办法，是采用 FreeBSD 默认的 POSIX 时间规则，并配合 NTP 使用。当 ntpd(8) 正在运行，且系统时间与能正确处理闰秒的上游 NTP 服务器同步时，闰秒会使系统时间自动重复当天的最后一秒，此外无需任何调整。 若上游 NTP 服务器处理闰秒有误，ntpd(8) 会在出错的上游服务器察觉并自行校正之后，把时间步进 1 秒。 未使用 NTP 时，闰秒过后需手动调整系统时钟。 3. 注意事项 { 3 注意事项} 闰秒在全球同一时刻插入：UTC 午夜。对日本而言是\nFreeBSD 对闰秒的支持 {#freebsd-对闰秒的支持}\n摘要 {#摘要}\n1. 介绍 {#_1-介绍}\n2. FreeBSD 的默认闰秒处理 {#_2-freebsd-的默认闰秒处理}\n3. 注意事项 {#_3-注意事项}\n4. 测试 {#_4-测试}\n5. 结论 {#_5-结论}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# FreeBSD 对闰秒的支持 {#freebsd-对闰秒的支持}

- 原文：[FreeBSD Support for Leap Seconds](https://docs.freebsd.org/en/articles/leap-seconds/)

## 摘要 {#摘要}

本文简要介绍 FreeBSD 处理闰秒的方式。

## 1. 介绍 {#_1-介绍}

*闰秒*是在一年中的特定时刻对 UTC 所作的 1 秒调整，用以使原子时标与地球自转的变化保持同步。本文介绍 FreeBSD 与闰秒的交互方式。

截至本文写作时，下一次闰秒出现在 2015 年 6 月 30 日 23:59:60 UTC。闰秒发生时，北美、南美与亚太地区正值工作日。

闰秒由 [IERS](https://www.iers.org/IERS/EN/Home/home_node.html) 在 [C 公报](https://datacenter.iers.org/data/latestVersion/16_BULLETIN_C16.txt)中发布。

闰秒的标准行为见 [RFC 7164](https://datatracker.ietf.org/doc/html/rfc7164#section-3)，另见 [time2posix(3)](https://man.freebsd.org/cgi/man.cgi?query=time2posix&sektion=3&format=html)。

## 2. FreeBSD 的默认闰秒处理 {#_2-freebsd-的默认闰秒处理}

处理闰秒最简单的办法，是采用 FreeBSD 默认的 POSIX 时间规则，并配合 [NTP](https://docs.freebsd.org/en/books/handbook/#network-ntp) 使用。当 [ntpd(8)](https://man.freebsd.org/cgi/man.cgi?query=ntpd&sektion=8&format=html) 正在运行，且系统时间与能正确处理闰秒的上游 NTP 服务器同步时，闰秒会使系统时间自动重复当天的最后一秒，此外无需任何调整。

若上游 NTP 服务器处理闰秒有误，[ntpd(8)](https://man.freebsd.org/cgi/man.cgi?query=ntpd&sektion=8&format=html) 会在出错的上游服务器察觉并自行校正之后，把时间步进 1 秒。

未使用 NTP 时，闰秒过后需手动调整系统时钟。

## 3. 注意事项 {#_3-注意事项}

闰秒在全球同一时刻插入：UTC 午夜。对日本而言是上午中段，对太平洋地区是正午，对美洲是傍晚，对欧洲则是夜间。

我们认为并预期，只要 NTP 服务正确且稳定，FreeBSD 在这次闰秒期间会按设计正常工作，与以往几次相同。

但需要提醒：几乎没有应用曾向内核查询闰秒信息。依我们的经验，闰秒按设计实质上是对闰秒前一秒的重放，这一点出乎多数应用开发者的意料。

其他操作系统与其他计算机未必像 FreeBSD 这样处理闰秒；没有正确、稳定 NTP 服务的系统则完全无从得知闰秒。

计算机因闰秒而崩溃并非没有先例；经验表明，相当一部分公共 NTP 服务器可能错误地处理并通告闰秒。

请尽力确保闰秒不引发严重后果。

## 4. 测试 {#_4-测试}

可以测试系统是否会采用闰秒。受 NTP 自身特性所限，该测试只在闰秒前 24 小时以内可能有效。部分主要参考时钟源仅在闰秒前 1 小时才发布通告。查询 NTP 守护进程：

```sh,label=sh
% ntpq -c 'rv 0 leap'
```

输出包含 `leap_add_sec` 表示系统正确支持闰秒。在闰秒前 24 小时之外，或闰秒过后，输出显示 `leap_none`。

## 5. 结论 {#_5-结论}

实践中，闰秒通常不会在 FreeBSD 上造成问题。希望本文有助于你了解可能出现的情况，并让闰秒事件进行得更顺利。
