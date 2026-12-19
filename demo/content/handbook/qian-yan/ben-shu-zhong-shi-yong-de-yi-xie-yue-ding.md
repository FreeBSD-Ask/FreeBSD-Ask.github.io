+++
title = "本书中使用的一些约定"
template = "page.html"
weight = 13
date = 2026-12-18T11:31:28+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Handbook/edit/main/qian-yan/ben-shu-zhong-shi-yong-de-yi-xie-yue-ding.md"
nav_key = "handbook/qian-yan/ben-shu-zhong-shi-yong-de-yi-xie-yue-ding"
edit_path = "qian-yan/ben-shu-zhong-shi-yong-de-yi-xie-yue-ding.md"
updated = "2026-12-18T11:31:28+08:00"
prev = { title = "本书的组织结构", path = "@/handbook/qian-yan/ben-shu-de-zu-zhi-jie-gou.md" }
next = { title = "致谢", path = "@/handbook/qian-yan/zhi-xie.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "本书中使用的一些约定\n本书中使用的一些约定 { 本书中使用的一些约定} 为了提供一致且易读的文本，全书遵循了一些惯例。 排版约定 { 排版约定} 斜体 ：用于文件名、URL、强调的文字以及技术术语的首次出现。 ：用于错误消息、命令、环境变量、Port 名称、主机名、用户名、组名、设备名、变量和代码片段。 粗体 ：用于应用程序、命令和按键。 用户输入 { 用户输入} 按键以 粗体 显示，以便与其他文字区分。需要同时按下的组合键，按键之间用 表示，例如： Ctrl + Alt + Del 意思是用户应同时按下 Ctrl 、 Alt 和 Del 键。 需要依次按下的键用逗号分隔，例如： Ctrl + X ， Ctrl + S 意思是用户应先同时按下 Ctrl 和 X ，然后再同时按下 Ctrl 和 S 。 示例 { 示例} 以 开头的示例表示 MS DOS® 命令。除非另有说明，这些命令可以在现代 Microsoft® Windows® 环境的“命令提示符”窗口中执行。 以 开头的示例表示必须在 FreeBSD 中以超级用户身份调用的命令。请以 登录后输入该命令，或以普通账户登录后用 su(1) 获取超级用户权限。 以 开头的示例表示应从普通用户账户调用的命令。除非另有说明，设置环境变量和其他 shell 命令使用 C shell 语法。\n本书中使用的一些约定 {#本书中使用的一些约定}\n排版约定 {#排版约定}\n用户输入 {#用户输入}\n示例 {#示例}\ndd if=kern.flp of=/dev/fd0\nFreeBSD 中文手册\n编辑日志\n译者说明\nFreeBSD 中文手册\n目录\n概述\n致读者\n第四版\n第三版\n第二版（2004）\n第一版（2001）\n本书的组织结构\n本书中使用的一些约定\n致谢\n第一部分：快速开始\n1.1.概述\n1.2.欢迎来到 FreeBSD！\n1.3.关于 FreeBSD 项目\n2.1.概述\n2.2.最低硬件要求"
+++
# 本书中使用的一些约定 {#本书中使用的一些约定}

为了提供一致且易读的文本，全书遵循了一些惯例。

## 排版约定 {#排版约定}

*斜体*：用于文件名、URL、强调的文字以及技术术语的首次出现。

`等宽字体`：用于错误消息、命令、环境变量、Port 名称、主机名、用户名、组名、设备名、变量和代码片段。

**粗体**：用于应用程序、命令和按键。

## 用户输入 {#用户输入}

按键以**粗体**显示，以便与其他文字区分。需要同时按下的组合键，按键之间用 `+` 表示，例如：

**Ctrl**+**Alt**+**Del**

意思是用户应同时按下 **Ctrl**、**Alt** 和 **Del** 键。

需要依次按下的键用逗号分隔，例如：

**Ctrl**+**X**，**Ctrl**+**S**

意思是用户应先同时按下 **Ctrl** 和 **X**，然后再同时按下 **Ctrl** 和 **S**。

## 示例 {#示例}

以 `C:\>` 开头的示例表示 MS-DOS® 命令。除非另有说明，这些命令可以在现代 Microsoft® Windows® 环境的“命令提示符”窗口中执行。

```sh,label=sh
C:\> tools\fdimage floppies\kern.flp A:
```

以 `#` 开头的示例表示必须在 FreeBSD 中以超级用户身份调用的命令。请以 `root` 登录后输入该命令，或以普通账户登录后用 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 获取超级用户权限。

```sh,label=sh
# dd if=kern.flp of=/dev/fd0
```

以 `%` 开头的示例表示应从普通用户账户调用的命令。除非另有说明，设置环境变量和其他 shell 命令使用 C-shell 语法。

```sh,label=sh
% top
```
