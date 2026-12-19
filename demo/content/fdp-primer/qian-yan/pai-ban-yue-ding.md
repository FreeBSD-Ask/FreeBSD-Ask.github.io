+++
title = "排版约定"
template = "page.html"
weight = 8
date = 2026-12-17T04:19:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/qian-yan/pai-ban-yue-ding.md"
nav_key = "fdp-primer/qian-yan/pai-ban-yue-ding"
edit_path = "qian-yan/pai-ban-yue-ding.md"
updated = "2026-12-17T04:19:55+08:00"
prev = { title = "Shell 提示符", path = "@/fdp-primer/qian-yan/shell-ti-shi-fu.md" }
next = { title = "注释、技巧、重要信息、警告与示例", path = "@/fdp-primer/qian-yan/zhu-shi-ji-qiao-zhong-yao-xin-xi-jing-gao-yu-shi-li.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "排版约定\n排版约定 { 排版约定} 下表说明本书使用的排版约定。 含义 示例 命令的名称。 使用 列出所有文件。 文件的名称。 编辑 .login 。 屏幕上的计算机输出。 用户输入的内容，与屏幕上的计算机输出相对照。 ，随后输出 。 手册页引用。 使用 su(1) 切换用户身份。 用户和组的名称。 只有 才能这样做。 强调。 用户 必须 这样做。 需要由用户替换为实际内容的文字。 要在手册页中搜索关键词，请输入 。 环境变量。 被设置为用户的主目录。\n排版约定 {#排版约定}\nFreeBSD 文档项目新贡献者入门\n编辑日志\n译者说明\nFreeBSD 文档项目新贡献者入门\n目录\n概述\nShell 提示符\n排版约定\n注释、技巧、重要信息、警告与示例\n致谢\n1.1.文档在 FreeBSD 生态系统中的地位\n1.2.快速开始\n1.3.FreeBSD 文档集\n2.1.必备工具\n2.2.可选工具\n3.1.文档与手册页\n3.2.选择目录\n3.3.检出副本\n3.4.更新工作副本\n3.5.还原更改"
+++
# 排版约定 {#排版约定}

下表说明本书使用的排版约定。

| 含义 | 示例 |
| ---- | ---- |
| 命令的名称。 | 使用 `ls -l` 列出所有文件。 |
| 文件的名称。 | 编辑 **.login**。 |
| 屏幕上的计算机输出。 | `You have mail.` |
| 用户输入的内容，与屏幕上的计算机输出相对照。 | `% date +"The time is %H:%M"`，随后输出 `The time is 09:18`。 |
| 手册页引用。 | 使用 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 切换用户身份。 |
| 用户和组的名称。 | 只有 `root` 才能这样做。 |
| 强调。 | 用户*必须*这样做。 |
| 需要由用户替换为实际内容的文字。 | 要在手册页中搜索关键词，请输入 `man -k _keyword_`。 |
| 环境变量。 | `$HOME` 被设置为用户的主目录。 |
