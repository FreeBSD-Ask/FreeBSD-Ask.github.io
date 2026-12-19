+++
title = "如何恢复 HAMMER 文件系统上的数据"
template = "page.html"
weight = 69
date = 2026-12-17T12:10:27+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/howtorecoverdataonhammerfs.md"
nav_key = "dragonflybsd/howtos/howtorecoverdataonhammerfs"
edit_path = "howtos/howtorecoverdataonhammerfs.md"
updated = "2026-12-17T12:10:27+08:00"
prev = { title = "HAMMER PFS 从属镜像", path = "@/dragonflybsd/howtos/hammer-pfs-slave-mirroring.md" }
next = { title = "HAMMER 文件系统时间滑块工具", path = "@/dragonflybsd/howtos/howtoslide.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何恢复 HAMMER 文件系统上的数据\n如何恢复 HAMMER 文件系统上的数据 { 如何恢复 hammer 文件系统上的数据} 简介 { 简介} 本文演示如何在 HAMMER 文件系统上恢复数据（文件与目录），同时介绍如何调整历史保留设置。 获取文件的历史记录 { 获取文件的历史记录} 要获取文件的全部历史记录，我们使用 hammer 工具的 history 命令，并把文件名作为参数。 echo \"Hello\" test hammer history test test 0000000110d66ec3 clean { 0000000110d6e970 04 Jan 2011 15:36:38 } echo \"world\" test hammer history test test 0000000110d66ec3 clean { 0000000110d6e970 04 Jan 2011 15:36:38 0000000110d6e9d0 04 Jan 2011 15:37:09 } echo \"some more data\" test hammer history test test 0000000110d66ec3 clean { 0000000110d6e970 04 Jan 2011 15:36:38 0000000110d6e9d0 04 Jan 2011 15:37:09 0000000110d6ea10 \n如何恢复 HAMMER 文件系统上的数据 {#如何恢复-hammer-文件系统上的数据}\n简介 {#简介}\n获取文件的历史记录 {#获取文件的历史记录}\n恢复文件 {#恢复文件}\n恢复目录 {#恢复目录}\n调整历史保留 {#调整历史保留}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何恢复 HAMMER 文件系统上的数据 {#如何恢复-hammer-文件系统上的数据}

## 简介 {#简介}

本文演示如何在 HAMMER 文件系统上恢复数据（文件与目录），同时介绍如何调整历史保留设置。

## 获取文件的历史记录 {#获取文件的历史记录}

要获取文件的全部历史记录，我们使用 hammer 工具的 **history** 命令，并把文件名作为参数。

    # echo "Hello" > test
    # hammer history test
    test    0000000110d66ec3 clean {
       0000000110d6e970 04-Jan-2011 15:36:38
    }

    # echo "world" >> test
    # hammer history test   
    test    0000000110d66ec3 clean {
       0000000110d6e970 04-Jan-2011 15:36:38
       0000000110d6e9d0 04-Jan-2011 15:37:09
    }

    # echo "some more data" >> test
    # hammer history test
    test    0000000110d66ec3 clean {
       0000000110d6e970 04-Jan-2011 15:36:38
       0000000110d6e9d0 04-Jan-2011 15:37:09
       0000000110d6ea10 04-Jan-2011 15:37:40
    }

你可能想知道这些奇怪的十六进制数字究竟是什么：

       0000000110d6e970
       0000000110d6e9d0
       0000000110d6ea10

它们是事务 ID。事务 ID 是 HAMMER 文件系统用来引用历史文件或目录数据的 64 位十六进制数；要把文件恢复到先前版本，就得用到它。

## 恢复文件 {#恢复文件}

要把文件恢复到先前版本，我们使用 **undo** 工具。例如，我们来把测试文件恢复到上一节创建的先前版本。

    # hammer history test
    test    0000000110d66ec3 clean { 
       0000000110d6e970 04-Jan-2011 15:36:38
       0000000110d6e9d0 04-Jan-2011 15:37:09
       0000000110d6ea10 04-Jan-2011 15:37:40
    }

获取引用该事务 ID 的数据，放入 test.old：

    # undo -o test.old -t 0x0000000110d6e9d0 test
    # cat test.old
    Hello
    world
    # cat test
    Hello
    world
    some more data

也可以指定 `d` 标志，得到 diff 输出：

    # undo -d -o test.diff -t 0x0000000110d6e9d0 test
    # cat test.diff
    --- test@@0x000000110d6e9d0   2010-01-04 15:36:31 -0600
    +++ test       2011-01-04 15:37:32 -0600
    @@ -1,2 +1,3 @@
     Hello
     world
    +some more data

## 恢复目录 {#恢复目录}

要把目录恢复到先前版本，我们使用 **cpdup** 命令与特殊的 HAMMER 表示法 `@@`。

首先需要获取目录的历史记录，这一步同样使用 *undo* 工具。

    # undo -ai test
    test: ITERATE ENTIRE HISTORY
           0x00000001126152b0 04-Jan-2011 21:08:22
           0x0000000112615330 04-Jan-2011 21:08:42
    # ls test
    testfile1 testfile2

如你所见，我已经在 test 目录中创建了两个文件。现在恢复 test 目录的先前版本。

    # cpdup test@@0x00000001126152b0 testold
    # ls testold
    testfile1

可以使用 `@@` 表示法访问文件或目录的先前版本。例如：

    dirname/filename@@0x_64bit tid

不过，访问历史通常还是靠快照。

## 调整历史保留 {#调整历史保留}

如果不修剪或整理碎片，HAMMER 会高效地用历史填满硬盘。要清理并释放空间，可以使用 *hammer cleanup* 命令，它会重新分块、修剪、再平衡等。DragonFly 默认每晚由 [periodic(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=periodic&section=8) 运行它。

hammer cleanup 会逐个访问文件系统的配置文件，必要时创建这些文件。

配置文件格式（**hammer viconfig** filesystem）：

       snapshots  <period> <retention-time> [any]
       prune      <period> <max-runtime>
       rebalance  <period> <max-runtime>
       dedup      <period> <max-runtime>
       reblock    <period> <max-runtime>
       recopy     <period> <max-runtime>

默认值：

       snapshots  1d 60d
       prune      1d 5m
       rebalance  1d 5m
       dedup      1d 5m
       reblock    1d 5m
       recopy     30d 10m

如果距上次清理还不到设定的周期，就什么也不做。

按默认配置，每天创建快照并保留 60 天；快照位于 /var/hammer/\<pfs\>/snapshots。其他操作（prune、rebalance、dedup、reblock、recopy）的第二个参数，是该操作可耗用的最长时间。

例如 dedup 1d 30m 表示每天对 HAMMER 文件系统去重一次，最多 30 分钟。

重新分块会重排所有元素，整理文件系统碎片，同时释放可复用的空间。每月还会执行一次 recopy。

完整细节见 HAMMER(8)。
