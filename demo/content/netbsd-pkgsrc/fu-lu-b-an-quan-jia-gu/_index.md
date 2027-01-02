+++
title = "附录 B 安全加固"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-b-an-quan-jia-gu/index.md"
nav_key = "netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/_index.md"
edit_path = "fu-lu-b-an-quan-jia-gu/index.md"
updated = "2026-12-16T12:24:06+08:00"
prev = { title = "A.2.构建、安装与打包的步骤", path = "@/netbsd-pkgsrc/fu-lu-a-yi-ge-jian-dan-de-shi-li-ruan-jian-bao-bison/a.2.-gou-jian-an-zhuang-yu-da-bao-de-bu-zhou.md" }
next = { title = "B.1.机制", path = "@/netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.1.-ji-zhi.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
+++
# 附录 B 安全加固 {#附录-b-安全加固}

pkgsrc 中有多种机制可提高所生成系统的安全性。本页介绍这些机制，并提供检测与修复问题的提示。

这些机制可以在 **mk.conf** 中逐个启用，下面逐一介绍。

通常，某项特性刚启用时会导致某些程序无法构建或无法工作。这可能是程序中的潜在问题，也可能是其他原因。经过足够测试、确信用户遇到的问题会相当罕见之后，各项机制会默认启用。

对于每种机制，请参阅下文的“注意事项”部分，了解编译时和运行时可能出什么问题，以及如何发现和处理这些问题。
