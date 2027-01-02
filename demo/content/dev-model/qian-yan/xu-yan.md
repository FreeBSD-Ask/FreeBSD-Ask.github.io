+++
title = "前言"
template = "page.html"
weight = 6
date = 2026-12-17T01:37:45+08:00
updated = 2026-12-17T01:37:45+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dev-model/edit/main/qian-yan/xu-yan.md"
nav_key = "dev-model/qian-yan/xu-yan.md"
edit_path = "qian-yan/xu-yan.md"
updated = "2026-12-17T01:37:45+08:00"
prev = { title = "目录", path = "@/dev-model/mu-lu.md" }
next = { title = "概述", path = "@/dev-model/di-1-zhang-gai-shu/1.-gai-shu.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# 前言 {#前言}

到目前为止，FreeBSD 项目已经发布了不少技术说明，讲述如何完成各部分工作，但随着项目成员不断增加，仍需要一份项目模型，用来概括项目是如何组织起来的。^[这与布鲁克斯定律（Brooks' law）如出一辙：往一个已经延期的项目里再加一个人，只会让它更晚，因为沟通需求会增加。项目模型正是用来降低沟通需求的工具。]本文提供这样一份项目模型，并将其捐赠给 FreeBSD 文档项目，让它随着项目一起演进，从而在任何时候都能反映项目的运作方式。本文基于 [Saers, 2003](@/dev-model/fu-lu-a-can-kao-wen-xian/a.2.-saers-2003.md)。

我要感谢以下各位，他们花时间为我解释我不清楚的地方，并校读了本文档。

* Andrey A. Chernov [ache@freebsd.org](mailto:ache@freebsd.org)
* Bruce A. Mah [bmah@freebsd.org](mailto:bmah@freebsd.org)
* Dag-Erling Smørgrav [des@freebsd.org](mailto:des@freebsd.org)
* Giorgos Keramidas [keramida@freebsd.org](mailto:keramida@freebsd.org)
* Ingvil Hovig [ingvil.hovig@skatteetaten.no](mailto:ingvil.hovig@skatteetaten.no)
* Jesper Holck [jeh.inf@cbs.dk](mailto:jeh.inf@cbs.dk)
* John Baldwin [jhb@freebsd.org](mailto:jhb@freebsd.org)
* John Polstra [jdp@freebsd.org](mailto:jdp@freebsd.org)
* Kirk McKusick [mckusick@freebsd.org](mailto:mckusick@freebsd.org)
* Mark Linimon [linimon@freebsd.org](mailto:linimon@freebsd.org)
* Marleen Devos
* Niels Jørgenssen [nielsj@ruc.dk](mailto:nielsj@ruc.dk)
* Nik Clayton [nik@freebsd.org](mailto:nik@freebsd.org)
* Poul-Henning Kamp [phk@freebsd.org](mailto:phk@freebsd.org)
* Simon L. Nielsen [simon@freebsd.org](mailto:simon@freebsd.org)
