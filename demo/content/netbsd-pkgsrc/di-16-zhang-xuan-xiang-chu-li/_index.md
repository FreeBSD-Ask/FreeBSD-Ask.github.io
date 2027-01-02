+++
title = "第 16 章 选项处理"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-16-zhang-xuan-xiang-chu-li/index.md"
nav_key = "netbsd-pkgsrc/di-16-zhang-xuan-xiang-chu-li/_index.md"
edit_path = "di-16-zhang-xuan-xiang-chu-li/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "15.3.代码片段", path = "@/netbsd-pkgsrc/di-15-zhang-bian-xie-makefile/15.3.-dai-ma-pian-duan.md" }
next = { title = "16.1.全局默认选项", path = "@/netbsd-pkgsrc/di-16-zhang-xuan-xiang-chu-li/16.1.-quan-ju-mo-ren-xuan-xiang.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 16 章 选项处理 {#第-16-章-选项处理}

许多软件包能够以支持不同特性集合的方式构建。**bsd.options.mk** 是 pkgsrc 中的框架，统一处理那些决定软件包不同构建方式的选项。用户既可以精确指定要把哪些选项集构建进某个软件包，也可以让一组全局默认选项生效。

人们可能想通过选项控制的行为大致有两类。一类是某个程序本来就会被构建，是否在其中启用某项特定功能，通常通过包含或不包含对另一个软件包的依赖来实现。另一类是某个额外程序是否随软件包一起构建。一般来说，为这类额外程序拆分成独立的软件包比使用选项更好，因为这样可以构建出二进制软件包，随后单独安装。例如，**foo** 软件包可能只有最小依赖（没有这些依赖，foo 就没有意义），而 **foo-gfoo** 软件包可能包含 GTK 前端程序 gfoo。这比给 foo 增加一个会引入 gfoo 的 gtk 选项更好：因为该选项若是默认值，二进制用户就无法在没有 gfoo 的情况下获得 foo；若它不是默认值，用户又无法获得 gfoo。采用拆分软件包后，用户可以在没有 GTK 的情况下安装 foo，之后再决定安装 gfoo（此时才引入 GTK）。对源码用户而言这也是优点，可避免重新构建。

依赖差异很大的插件通常应拆分，而不是做成选项。

维护拆分软件包往往工作量更大，尤其当上游软件包不支持这种拆分时。应在权衡用户对各部分的需求或反对的可能性、所引入依赖的规模以及工作量之后，决定拆分还是使用选项。

另一个考虑因素是许可证。非自由部分，或依赖非自由依赖的部分（尤其是插件），在可行时几乎总应拆分。
