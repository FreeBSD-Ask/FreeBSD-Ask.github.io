+++
title = "DragonFly BSD 源代码完整历史"
template = "page.html"
weight = 23
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/dfly_source_full_history.md"
nav_key = "dragonflybsd/developer/dfly_source_full_history"
edit_path = "developer/dfly_source_full_history.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "掌握 DragonFly git 存储库", path = "@/dragonflybsd/developer/TypicalGitUsage.md" }
next = { title = "调试 DragonFly 内核", path = "@/dragonflybsd/user/DebugKernelCrashDumps.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly BSD 源代码完整历史\nDragonFly BSD 源代码完整历史 { dragonfly bsd 源代码完整历史} 作者：Aaron LI 当前的 DragonFly BSD Git 存储库只包含 2003 年分叉以来的代码历史，没有分叉前的 FreeBSD 历史。为获得完整代码历史，我把 FreeBSD 直到 DragonFly BSD 分叉提交的代码历史摘取到独立 Git 存储库，然后嫁接到官方 DragonFly BSD 代码存储库（详情见下文）。我已把嫁接后的历史推送到我的 DragonFly BSD 存储库（@leaf、@github），方便他人使用。 获取嫁接后的历史 { 获取嫁接后的历史} 要在你的 DragonFly BSD 存储库中获得嫁接历史： $ git remote add aly $ git fetch aly 'refs/replace/ :refs/replace/ ' 完成！ 如果偏好 leaf 服务器上的存储库，请使用： $ git remote add aly git://leaf.dragonflybsd.org/ aly/dragonfly.git 这把 DragonFly BSD 源代码历史向前延伸了约 5 万个来自 FreeBSD 的提交，直到 FreeBSD 源代码的起点。 这里采用的方法是 git replace。DragonFly BSD 的首个提交由来\nDragonFly BSD 源代码完整历史 {#dragonfly-bsd-源代码完整历史}\n获取嫁接后的历史 {#获取嫁接后的历史}\n嫁接历史是如何创建的 {#嫁接历史是如何创建的}\n创建历史存储库 {#创建历史存储库}\n在 DragonFly BSD 存储库中嫁接历史 {#在-dragonfly-bsd-存储库中嫁接历史}\n参考 {#参考}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly BSD 源代码完整历史 {#dragonfly-bsd-源代码完整历史}

作者：Aaron LI

当前的 DragonFly BSD [Git 存储库](https://gitweb.dragonflybsd.org/dragonfly.git)只包含 2003 年分叉以来的代码历史，没有分叉前的 FreeBSD 历史。为获得完整代码历史，我把 FreeBSD 直到 DragonFly BSD 分叉提交的代码历史摘取到独立 Git 存储库，然后嫁接到官方 DragonFly BSD 代码存储库（详情见下文）。我已把嫁接后的历史推送到我的 DragonFly BSD 存储库（[@leaf](https://gitweb.dragonflybsd.org/~aly/dragonfly.git)、[@github](https://github.com/liweitianux/dragonflybsd)），方便他人使用。

## 获取嫁接后的历史 {#获取嫁接后的历史}

要在你的 DragonFly BSD 存储库中获得嫁接历史：

    $ git remote add aly https://github.com/liweitianux/dragonflybsd.git
    $ git fetch aly 'refs/replace/*:refs/replace/*'

完成！![:-)](../../assets/smileys/smile.png)

如果偏好 leaf 服务器上的存储库，请使用：

    $ git remote add aly git://leaf.dragonflybsd.org/~aly/dragonfly.git

这把 DragonFly BSD 源代码历史向前延伸了约 5 万个来自 FreeBSD 的提交，直到 FreeBSD 源代码的起点。

这里采用的方法是 [git-replace](https://git-scm.com/docs/git-replace)。DragonFly BSD 的[首个提交](https://gitweb.dragonflybsd.org/dragonfly.git/commit/984263bcb83ad82313113c6ac840d99124d8f90c)由来自 FreeBSD 源代码存储库的历史提交*替换*。实际上，首个提交并未真正改动，只是 Git 以不同方式解释它。DragonFly BSD 存储库中的所有提交保持完整，即哈希不变。可以把嫁接历史视为一个独立分支，并照常使用存储库。

要使用嫁接历史，例如：

    $ git log --oneline | wc -l
    99974  # 截至 2020-03-02；没有嫁接历史时是 40943

    $ git blame README
    3d0f88f7d545 (Sascha Wildner         2011-03-24 14:29:32 +0100  1) This is the top level of the DragonFly source directory.
    3d0f88f7d545 (Sascha Wildner         2011-03-24 14:29:32 +0100  2) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000  3) For copyright information, please see the file COPYRIGHT in this
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000  4) directory (additional copyright information also exists for some
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000  5) sources in this tree - please see the specific source directories for
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000  6) more information).
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000  7) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000  8) The Makefile in this directory supports a number of targets for
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000  9) building components (or all) of the DragonFly source tree, the most
    587429e4dfba (Sascha Wildner         2005-09-25 04:49:39 +0000 10) commonly used being ``buildworld'' and ``installworld'', which rebuild
    587429e4dfba (Sascha Wildner         2005-09-25 04:49:39 +0000 11) and install everything in the DragonFly system from the source tree
    587429e4dfba (Sascha Wildner         2005-09-25 04:49:39 +0000 12) except the kernel, the kernel-modules and the contents of /etc.  The
    98065e287e91 (alex                   2000-08-05 13:25:20 +0000 13) ``buildkernel'' and ``installkernel'' targets build and install
    98065e287e91 (alex                   2000-08-05 13:25:20 +0000 14) the kernel and the modules (see below).  Please see the top of
    98065e287e91 (alex                   2000-08-05 13:25:20 +0000 15) the Makefile in this directory for more information on the
    98065e287e91 (alex                   2000-08-05 13:25:20 +0000 16) standard build targets and compile-time flags.
    98065e287e91 (alex                   2000-08-05 13:25:20 +0000 17) 
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000 18) Building a kernel is a somewhat involved process.  Documentation
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000 19) for it can be found at:
    a754a615a853 (Matthias Schmidt       2009-02-13 19:33:57 +0100 20)    http://www.dragonflybsd.org/docs/handbook/
    16e9ff28733d (Sascha Wildner         2011-03-24 14:21:32 +0100 21) Also see the build(7) and config(8) man pages.
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000 22) 
    98065e287e91 (alex                   2000-08-05 13:25:20 +0000 23) Note: If you want to build and install the kernel with the
    acd838729503 (bmah                   2002-04-26 16:01:35 +0000 24) ``buildkernel'' and ``installkernel'' targets, you might need to build
    587429e4dfba (Sascha Wildner         2005-09-25 04:49:39 +0000 25) world before.  More information is available in the DragonFly handbook.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 26) 
    6dfa5e2f7c6d (Aaron LI               2018-06-01 12:47:58 +0800 27) The kernel configuration files reside in the sys/config sub-directory.
    6dfa5e2f7c6d (Aaron LI               2018-06-01 12:47:58 +0800 28) The X86_64_GENERIC is the default x86_64 kernel configuration used in
    6dfa5e2f7c6d (Aaron LI               2018-06-01 12:47:58 +0800 29) release builds.  The VKERNEL64 is the default 64 bit vkernel(7) kernel
    6dfa5e2f7c6d (Aaron LI               2018-06-01 12:47:58 +0800 30) configuration file.  The file LINT64 contains entries for all possible
    6dfa5e2f7c6d (Aaron LI               2018-06-01 12:47:58 +0800 31) devices, not just those commonly used, and is meant more as a general
    6dfa5e2f7c6d (Aaron LI               2018-06-01 12:47:58 +0800 32) reference than an actual kernel configuration file (a kernel built
    6dfa5e2f7c6d (Aaron LI               2018-06-01 12:47:58 +0800 33) from it wouldn't even run).  Also see the config(8) man page.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 34) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 35) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 36) Source Roadmap:
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 37) ---------------
    acd838729503 (bmah                   2002-04-26 16:01:35 +0000 38) bin      System/user commands.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 39) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 40) contrib      Packages contributed by 3rd parties.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 41) 
    98065e287e91 (alex                   2000-08-05 13:25:20 +0000 42) crypto       Cryptography stuff (see crypto/README).
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 43) 
    b224b70ed7e3 (Aaron LI               2018-06-01 12:46:21 +0800 44) doc      Documentation for DragonFly BSD.
    b224b70ed7e3 (Aaron LI               2018-06-01 12:46:21 +0800 45) 
    acd838729503 (bmah                   2002-04-26 16:01:35 +0000 46) etc      Template files for /etc.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 47) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 48) games        Amusements.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 49) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 50) gnu      Various commands and libraries under the GNU Public License.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 51)      Please see gnu/COPYING* for more information.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 52) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 53) include      System include files.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 54) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 55) lib      System libraries.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 56) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 57) libexec      System daemons.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 58) 
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000 59) nrelease Framework for building the ``live'' CD image.
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000 60) 
    e79a303f7db7 (Aaron LI               2018-06-02 13:31:45 +0800 61) initrd       Build system for statically linked /rescue utilities and
    e79a303f7db7 (Aaron LI               2018-06-02 13:31:45 +0800 62)      initial ramdisk creation.
    e79a303f7db7 (Aaron LI               2018-06-02 13:31:45 +0800 63) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 64) sbin     System commands.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 65) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 66) share        Shared resources.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 67) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 68) sys      Kernel sources.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 69) 
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000 70) test     System tests.
    b515e798ee9d (Jeroen Ruigrok/asmodai 2004-01-31 08:52:16 +0000 71) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 72) tools        Utilities for regression testing and miscellaneous tasks.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 73) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 74) usr.bin      User commands.
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 75) 
    01876569b244 (jkh                    1997-01-01 14:06:29 +0000 76) usr.sbin System administration commands.

是的，你可以看到 2003 年之前所做的详细更改。另见 [README blame 示例 @leaf](https://gitweb.dragonflybsd.org/~aly/dragonfly.git/blame/HEAD:/README)。

## 嫁接历史是如何创建的 {#嫁接历史是如何创建的}

DragonFly BSD 在以下提交处从 FreeBSD 分叉：

> 分支：RELENG_4（stable/4）\
> 日期：2003 年 6 月 15 日 2:22 AM\
> 作者：hmp\
> 日志：MFC: rev. 1.31\
> URL：[SVN r116367](https://reviews.freebsd.org/rS116367)、[Git @86ba855](https://github.com/freebsd/freebsd/commit/86ba85564483a18c890a5ca9a1ab2579d65439fe)

**注意**：

1.  DragonFly BSD Git 存储库由 CVS 转换而来，但转换并不完美。例如，许多文件重命名/移动没有被正确跟踪。

2.  CVS 关键字 `$FreeBSD$` 在 FreeBSD Git 存储库中没有展开。

因此，首个提交处的 DragonFly BSD 源代码**并非**分叉提交处 FreeBSD 代码的精确副本。所以需要一个额外的**嫁接提交**来连接两端。

### 创建历史存储库 {#创建历史存储库}

    $ git clone --branch stable/4 -- https://github.com/freebsd/freebsd freebsd4
    $ cd freebsd4
    $ git reset --hard 86ba855  # 分叉提交

    $ git init --bare ../dragonflybsd-history.git
    $ git push ../dragonflybsd-history.git stable/4:master
    $ cd ..
    $ git clone dragonflybsd-history.git

    $ git clone https://github.com/DragonFlyBSD/DragonFlyBSD dragonflybsd
    $ cd dragonflybsd
    $ first_commit=$(git rev-list --reverse --max-parents=0 HEAD | head -n 1)
    $ git checkout ${first_commit}

    $ cd ../dragonflybsd-history
    $ rm -rf *
    $ cp -a ../dragonflybsd/* .
    $ git config diff.renameLimit 99999
    $ git add .
    $ git commit  # 创建嫁接提交

另见我的[嫁接提交](https://github.com/liweitianux/dragonflybsd/commit/468d3773fe9182a55cd1a1eadee66c8420e6fa10)。

### 在 DragonFly BSD 存储库中嫁接历史 {#在-dragonfly-bsd-存储库中嫁接历史}

    $ cd ../dragonflybsd
    $ git remote add history ../dragonflybsd-history/.git
    $ git fetch history
    $ graft_commit=$(git rev-parse --verify history/master)
    $ first_commit=$(git rev-list --reverse --max-parents=0 HEAD | head -n 1)
    $ git replace ${first_commit} ${graft_commit}

### 参考 {#参考}

- [git-replace](https://git-scm.com/docs/git-replace)
- [Collating repositories or grafting earlier history with Git](https://blog.developer.atlassian.com/grafting-earlier-history-with-git/)
- [How to prepend the past to a git repository?](https://stackoverflow.com/a/3148117)
