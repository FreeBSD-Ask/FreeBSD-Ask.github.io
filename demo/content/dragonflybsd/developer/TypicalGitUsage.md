+++
title = "掌握 DragonFly git 存储库"
template = "page.html"
weight = 22
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/TypicalGitUsage.md"
nav_key = "dragonflybsd/developer/TypicalGitUsage"
edit_path = "developer/TypicalGitUsage.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "锁定与同步", path = "@/dragonflybsd/developer/Locking_and_Synchronization.md" }
next = { title = "DragonFly BSD 源代码完整历史", path = "@/dragonflybsd/developer/dfly_source_full_history.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "掌握 DragonFly git 存储库\n掌握 DragonFly git 存储库 { 掌握 dragonfly git 存储库} 克隆存储库 { 克隆存储库} 查看下载页面了解如何克隆 DragonFly 存储库。 注意 ：请使用 git 镜像以减少主服务器的带宽。 准备补丁 { 准备补丁} 如果你（作为非开发者）对 DragonFly 源代码做了一些更改，并希望把它们纳入主存储库，请把补丁发送到 。为此，你需要把自己和所用电子邮件地址注册到 缺陷/问题跟踪器；否则跟踪器会静默丢弃你的贡献。 Git 帮助你创建开发者易于处理的补丁。 示例 { 示例} 注意： 本例中的更改完全无用，仅用于演示！ 首先编辑要更改的文件： vim README 然后用 检查更改： git diff diff git a/README b/README index 495a262..6a95d1f 100644 a/README +++ b/README @@ 59,7 +59,7 @@ lib System libraries libexec System daemons. nrelease Framework for building the live CD image. +nrelease Framework for building the live CD image. sbin System commands. 如果对更改满意，就提交\n掌握 DragonFly git 存储库 {#掌握-dragonfly-git-存储库}\n克隆存储库 {#克隆存储库}\n准备补丁 {#准备补丁}\n示例 {#示例}\n使用分支 {#使用分支}\n向上游推送工作 {#向上游推送工作}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 掌握 DragonFly git 存储库 {#掌握-dragonfly-git-存储库}

## 克隆存储库 {#克隆存储库}

查看[下载](https://www.dragonflybsd.org/download/)页面了解如何克隆 DragonFly 存储库。***注意***：请使用 git 镜像以减少主服务器的带宽。

## 准备补丁 {#准备补丁}

如果你（作为非开发者）对 DragonFly 源代码做了一些更改，并希望把它们纳入主存储库，请把补丁发送到 `submit@lists.dragonflybsd.org`。为此，你需要把自己和所用电子邮件地址注册到 <http://bugs.dragonflybsd.org/> 缺陷/问题跟踪器；否则跟踪器会静默丢弃你的贡献。

Git 帮助你创建开发者易于处理的补丁。

### 示例 {#示例}

**注意：** 本例中的更改完全无用，仅用于演示！

首先编辑要更改的文件：

    > vim README

然后用 `git diff` 检查更改：

    > git diff
    diff --git a/README b/README
    index 495a262..6a95d1f 100644
    --- a/README
    +++ b/README
    @@ -59,7 +59,7 @@ lib           System libraries

     libexec                System daemons.

    -nrelease       Framework for building the ***live*** CD image.
    +nrelease       Framework for building the ***live CD*** image.

     sbin           System commands.

如果对更改满意，就提交它们。**注意：** 提交消息的第一行应简短描述你的更改。在一个换行后添加更多细节。

    > git commit -a
    ".git/COMMIT_EDITMSG" 10L, 342C written                                                                              
    Created commit cbb871b: Change parentheses
     1 files changed, 1 insertions(+), 1 deletions(-)

现在可以用 `git format-patch` 生成补丁文件。该文件已准备好提交到 submit@。`git format-patch` 会为每个提交生成一个文件。

    > git format-patch origin/master
    0001-Change-parentheses.patch
    > cat 0001-Change-parentheses.patch
    From cbb871b4588c695f000bc701b4f3c16a0a518991 Mon Sep 17 00:00:00 2001
    From: Matthias Schmidt <matthiasdragonflybsd.org>
    Date: Tue, 2 Dec 2008 09:54:47 +0100
    Subject: [PATCH] Change parentheses


    ---
     README |    2 +-
     1 files changed, 1 insertions(+), 1 deletions(-)


    diff --git a/README b/README
    index 495a262..6a95d1f 100644
    --- a/README
    +++ b/README
    @@ -59,7 +59,7 @@ lib           System libraries.

     libexec                System daemons.

    -nrelease       Framework for building the ***live*** CD image.
    +nrelease       Framework for building the ***live CD*** image.     

     sbin           System commands.
    -- 
    1.6.0.2

把生成的文件附加到邮件并提交。写几行说明你的意图以及为什么做这些更改……

## 使用分支 {#使用分支}

**不**建议直接在 **master** 分支工作，也许除了一行式更改。git 中的分支非常廉价，因此保持 **master** 分支纯净，始终在不同本地分支上工作。

假设你想做简单更改。只需创建临时分支、做更改并提交。

    > git checkout -b work      # 你现在在 work 分支
    > vim what/ever.c
    > git commit -a

现在可以切回 **master**，把 **work** 分支的更改合并进来并推送：

    > git checkout master      # 你现在在 master 分支
    > git merge work           # 现在 master 有了你的更改

之后，你可以（如果还要继续开发，也可以不）删除 **work** 分支：

    > git branch -d work

对于更复杂的更改，你可能想创建更长寿的分支。例如：

    > git checkout -b myfeature

可以在 **myfeature** 分支工作，直到功能就绪。可以随意提交。如果工作持续较长时间，你会希望不时与上游 **master** 合并。建议使用 git rebase，这样合并点不会出现在 crater 的仓库历史中（它们实际上没有增加多少信息）。为此：

    > git checkout master
    > git pull
    > git checkout myfeature
    > git rebase master

## 向上游推送工作 {#向上游推送工作}

当你判断代码可以纳入主线时，可以把它合并到本地 **master** 分支并推送：

    > git checkout master
    > git merge myfeature
    > git push crater

因为该命令不会推送任何不在远程存储库中的分支。
