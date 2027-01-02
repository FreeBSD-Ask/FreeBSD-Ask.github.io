+++
title = "A.1.镜像站"
template = "page.html"
weight = 300
slug = "a-1--jing-xiang-zhan"
date = 2026-12-18T11:31:28+08:00
updated = 2026-12-18T11:31:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Handbook/edit/main/fu-lu-a-huo-qu-freebsd/a.1.-jing-xiang-zhan.md"
nav_key = "handbook/fu-lu-a-huo-qu-freebsd/a.1.-jing-xiang-zhan.md"
edit_path = "fu-lu-a-huo-qu-freebsd/a.1.-jing-xiang-zhan.md"
updated = "2026-12-18T11:31:28+08:00"
prev = { title = "第五部分：附录", path = "@/handbook/di-wu-bu-fen-fu-lu.md" }
next = { title = "A.2.使用 Git", path = "@/handbook/fu-lu-a-huo-qu-freebsd/a.2.-shi-yong-git.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# A.1.镜像站 {#a-1-镜像站}

FreeBSD 项目的官方镜像站由项目集群管理员运维的多台机器组成，并通过 GeoDNS 将用户导向最近的可用镜像站。目前的站点分布在澳大利亚、巴西、法国、日本（两个站点）、马来西亚、南非、瑞典、台湾、美国（加利福尼亚州两个站点、伊利诺伊州两个站点，以及新泽西州和华盛顿州）。

官方镜像服务：

| 服务名称 | 协议 | 更多信息 |
| -------- | ---- | -------- |
| **cgit.FreeBSD.org** | [https](https://cgit.FreeBSD.org/) | FreeBSD Git 存储库的 Web 界面。 |
| **docs.FreeBSD.org** | [https](https://docs.FreeBSD.org/) | FreeBSD 文档门户。 |
| **download.FreeBSD.org** | [https](https://download.FreeBSD.org/) [ftp](#) | 内容与 `ftp.FreeBSD.org` 相同，`ftp` 是旧名称；推荐使用 `download.FreeBSD.org`。 |
| **git.FreeBSD.org** | 可通过 `https` 和 `ssh` 使用 git | 更多详情见[使用 Git](@/handbook/fu-lu-a-huo-qu-freebsd/a.2.-shi-yong-git.md)一节。 |
| **pkg.FreeBSD.org** | [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 通过 `http` 和 `https` | [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 程序使用的 FreeBSD 官方软件包存储库。 |
| **vuxml.FreeBSD.org** / [**www.VuXML.org**](https://www.vuxml.org/) | [https](https://www.vuxml.org/) | FreeBSD 项目 VuXML 网页。`pkg audit` 从此服务获取漏洞列表。 |
| [**www.FreeBSD.org**](https://www.FreeBSD.org/) | [https](https://www.FreeBSD.org/) | FreeBSD 网站。 |

所有官方镜像站均支持 IPv4 和 IPv6。

<http://ftp-archive.FreeBSD.org> 不在 GeoDNS 基础设施内，仅托管于单一地点（美国）。

项目正在寻找新的站点；有意赞助者请联系集群管理员团队了解更多信息。

**download.FreeBSD.org** 和 **pkg.FreeBSD.org** 通过 [Fastly](https://www.fastly.com) CDN 提供服务，为 FreeBSD 镜像和软件包提供加速、缓存与全球带宽分发。

社区及其他公司维护的镜像列表：

| 区域 | 主机名 | 协议 |
| ---- | ------ | ---- |
| 澳大利亚 | ftp.au.FreeBSD.org | [http](http://ftp.au.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.au.FreeBSD.org/pub/FreeBSD) [rsync](#) [rsync_v6](#) |
| | ftp3.au.FreeBSD.org | [http](http://ftp3.au.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| 阿塞拜疆 | ftp1.az.FreeBSD.org | [http](http://ftp1.az.FreeBSD.org/pub/FreeBSD) [rsync](#) |
| 巴西 | ftp2.br.FreeBSD.org | [http](http://ftp2.br.FreeBSD.org/FreeBSD) [rsync](#) [rsync_v6](#) |
| | ftp3.br.FreeBSD.org | [http](http://ftp3.br.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| 保加利亚 | ftp.bg.FreeBSD.org | [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| 捷克 | ftp.cz.FreeBSD.org | [http](http://ftp.cz.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.cz.FreeBSD.org/pub/FreeBSD) [rsync](#) [rsync_v6](#) |
| 丹麦 | ftp.dk.FreeBSD.org | [http](http://ftp.dk.FreeBSD.org/FreeBSD/) [http_v6](http://ftp.dk.FreeBSD.org/FreeBSD/) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| 芬兰 | ftp.fi.FreeBSD.org | [ftp](#) |
| 法国 | ftp.fr.FreeBSD.org | [http](http://ftp.fr.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.fr.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp3.fr.FreeBSD.org | [ftp](#) |
| | ftp6.fr.FreeBSD.org | [http](http://ftp6.fr.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| 德国 | ftp.de.FreeBSD.org | [http](http://ftp.de.FreeBSD.org/FreeBSD) [http_v6](http://ftp.de.FreeBSD.org/FreeBSD) [https](https://ftp.de.FreeBSD.org/FreeBSD) [https_v6](https://ftp.de.FreeBSD.org/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp1.de.FreeBSD.org | [http](http://ftp1.de.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp1.de.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp2.de.FreeBSD.org | [http](http://ftp2.de.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp2.de.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp5.de.FreeBSD.org | [ftp](#) [ftp_v6](#) |
| | ftp7.de.FreeBSD.org | [http](http://ftp7.de.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp7.de.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) |
| 希腊 | ftp.gr.FreeBSD.org | [http](http://ftp.gr.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.gr.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) |
| | ftp2.gr.FreeBSD.org | [http](http://ftp2.gr.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp2.gr.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) |
| 日本 | ftp.jp.FreeBSD.org | [http](http://ftp.jp.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.jp.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp2.jp.FreeBSD.org | [ftp](#) [rsync](#) [rsync_v6](#) |
| | ftp3.jp.FreeBSD.org | [http](http://ftp3.jp.FreeBSD.org/pub/FreeBSD) [rsync](#) |
| | ftp4.jp.FreeBSD.org | [ftp](#) |
| | ftp6.jp.FreeBSD.org | [http](http://ftp6.jp.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp6.jp.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| 哈萨克斯坦 | mirror.ps.kz | [http](http://mirror.ps.kz/freebsd) [ftp](#) |
| | mirror.neolabs.kz | [http](http://mirror.neolabs.kz/freebsd) [ftp](#) |
| 韩国 | ftp.kr.FreeBSD.org | [http](http://ftp.kr.FreeBSD.org/pub/FreeBSD) [https](https://ftp.kr.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| | ftp2.kr.FreeBSD.org | [rsync](#) |
| 拉脱维亚 | ftp.lv.FreeBSD.org | [http](http://ftp.lv.FreeBSD.org/freebsd) [ftp](#) |
| 荷兰 | ftp.nl.FreeBSD.org | [http](http://ftp.nl.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.nl.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp2.nl.FreeBSD.org | [http](http://ftp2.nl.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| | mirror.nl.altushost.com | [https](https://mirror.nl.altushost.com/FreeBSD) |
| 新西兰 | ftp.nz.FreeBSD.org | [http](http://ftp.nz.FreeBSD.org/pub/FreeBSD) [ftp](#) |
| 挪威 | ftp.no.FreeBSD.org | [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| 波兰 | ftp.pl.FreeBSD.org | [http](http://ftp.pl.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.pl.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) [rsync_v6](#) |
| 俄罗斯 | ftp.ru.FreeBSD.org | [http](http://ftp.ru.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.ru.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp2.ru.FreeBSD.org | [https](https://ftp2.ru.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| 斯洛文尼亚 | ftp.si.FreeBSD.org | [http](http://ftp.si.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.si.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) |
| 南非 | ftp2.za.FreeBSD.org | [http](http://ftp2.za.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp2.za.FreeBSD.org/pub/FreeBSD) [ftp_v6](#) |
| | ftp4.za.FreeBSD.org | [http](http://ftp4.za.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| 瑞典 | ftp.se.FreeBSD.org | [http](http://ftp.se.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.se.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | mirror.se.altushost.com | [https](https://mirror.se.altushost.com/FreeBSD) |
| 台湾 | ftp4.tw.FreeBSD.org | [https](https://ftp4.tw.FreeBSD.org/pub/FreeBSD) [ftp](#) [rsync](#) |
| | ftp5.tw.FreeBSD.org | [http](http://ftp5.tw.FreeBSD.org/pub/FreeBSD) [ftp](#) |
| 乌克兰 | ftp.ua.FreeBSD.org | [http](http://ftp.ua.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| 英国 | ftp.uk.FreeBSD.org | [http](http://ftp.uk.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp.uk.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp2.uk.FreeBSD.org | [http](http://ftp2.uk.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp2.uk.FreeBSD.org/pub/FreeBSD) [https](https://ftp2.uk.FreeBSD.org/pub/FreeBSD) [https_v6](https://ftp2.uk.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) |
| 美国 | ftp11.FreeBSD.org | [http](http://ftp11.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp11.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) [rsync](#) [rsync_v6](#) |
| | ftp14.FreeBSD.org | [ftp](#) [rsync](#)（原官方一级镜像） |
| | ftp5.FreeBSD.org | [http](http://ftp5.FreeBSD.org/pub/FreeBSD) [http_v6](http://ftp5.FreeBSD.org/pub/FreeBSD) [ftp](#) [ftp_v6](#) |

社区镜像支持的协议列表最后更新于 2022-01-31，不保证是最新的。
