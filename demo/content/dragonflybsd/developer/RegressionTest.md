+++
title = "回归测试"
template = "page.html"
weight = 30
date = 2026-12-17T14:22:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/RegressionTest.md"
nav_key = "dragonflybsd/developer/RegressionTest"
edit_path = "developer/RegressionTest.md"
updated = "2026-12-17T14:22:24+08:00"
prev = { title = "使用新内核启动", path = "@/dragonflybsd/developer/NewkernelBoot.md" }
next = { title = "标准符合性项目", path = "@/dragonflybsd/developer/StandardsConformanceProject.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "回归测试\n回归测试 { 回归测试} TET { tet} 一个自动系统，用来检查反复出现的旧缺陷或尚未满足的标准符合性。 参见 FreeBSD 的 ，了解结构化方法的思路。 轻量级测试用例框架 { 轻量级测试用例框架} 在 2009 年谷歌编程之夏期间，我编写了一个轻量级测试用例框架以及约 300 个测试用例。存储库在这里： 如果有人想快速试用： $ git clone git://gitweb.dragonflybsd.org/ beket/pcca tests.git $ cd pcca tests $ cat README less 并确保满足宿主 OS 的要求 $ ./mktests.sh sbr 请告诉我你遇到的任何问题。\n回归测试 {#回归测试}\nTET {#tet}\n轻量级测试用例框架 {#轻量级测试用例框架}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 回归测试 {#回归测试}

## TET {#tet}

一个自动系统，用来检查反复出现的旧缺陷或尚未满足的标准符合性。

参见 FreeBSD 的 <http://wikitest.freebsd.org/TetIntegration>，了解结构化方法的思路。

## 轻量级测试用例框架 {#轻量级测试用例框架}

在 2009 年谷歌编程之夏期间，我编写了一个轻量级测试用例框架以及约 300 个测试用例。存储库在这里：

http://gitweb.dragonflybsd.org/~beket/pcca-tests.git

如果有人想快速试用：

    $ git clone git://gitweb.dragonflybsd.org/~beket/pcca-tests.git
    $ cd pcca-tests
    $ cat README | less      # 并确保满足宿主 OS 的要求
    $ ./mktests.sh -sbr

请告诉我你遇到的任何问题。
