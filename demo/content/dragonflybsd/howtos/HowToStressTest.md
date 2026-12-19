+++
title = "如何进行压力测试"
template = "page.html"
weight = 64
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToStressTest.md"
nav_key = "dragonflybsd/howtos/HowToStressTest"
edit_path = "howtos/HowToStressTest.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "如何使用 UHIDD", path = "@/dragonflybsd/howtos/HowToUseUHIDD.md" }
next = { title = "如何开发内核模块", path = "@/dragonflybsd/howtos/HowTo_Develop_Kernel_Modules.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何进行压力测试\n如何进行压力测试 { 如何进行压力测试} 概述 { 概述} 有些人可能在 commits@ 上读过 Peter Holm 的压力测试套件。没错，Matt 和我曾用它发现几个缺陷。 为了获得更广泛的测试，我写了这份简短的压力测试套件指南。 获取源代码 { 获取源代码} 首先获取源代码，它位于： 或 以下是本指南使用的版本： SHA1 (stress2.tgz) = 844faff0b5372cdbcfbfbe66ac769df597c56599 最后修改：23 May 2006 14:31/18:30 那么获取它： fetch 解压到某处并应用此补丁： SHA1 (stress2dfly.patch.gz) = f0fd1b4290d2bdcfc45862b4279687afac9d2210 fetch cd stress2; zcat ../stress2dfly.patch.gz patch p1 但在开始编译之前，需要先设置 stress2/lib/resources.c 中的交换空间大小；打开编辑器并搜索“const int64 t sz = 524256;”。然后把 524256 替换为你的交换大小。 如何操作： swapinfo k Device 1K blocks Used Avail Capacity /dev/ad0s1b 637704 156 637548 0% \n如何进行压力测试 {#如何进行压力测试}\n概述 {#概述}\n获取源代码 {#获取源代码}\n设置环境并重启 {#设置环境并重启}\n重启后的环境设置 {#重启后的环境设置}\n如何运行压力测试 {#如何运行压力测试}\n提示 {#提示}\n致谢 {#致谢}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何进行压力测试 {#如何进行压力测试}

## 概述 {#概述}

有些人可能在 commits@ 上读过 Peter Holm 的压力测试套件。没错，Matt 和我曾用它发现几个缺陷。

为了获得更广泛的测试，我写了这份简短的压力测试套件指南。![:)](../../assets/smileys/smile.png)

## 获取源代码 {#获取源代码}

首先获取源代码，它位于：

http://holm.cc/stress/src/

或

http://people.freebsd.org/~pho/stress/src/

以下是本指南使用的版本：

SHA1 (stress2.tgz) = 844faff0b5372cdbcfbfbe66ac769df597c56599

最后修改：23-May-2006 14:31/18:30

那么获取它：

    # fetch http://www.holm.cc/stress/src/stress2.tgz

解压到某处并应用此补丁：

http://leaf.dragonflybsd.org/~cosmicdj/stress2dfly.patch.gz

SHA1 (stress2dfly.patch.gz) = f0fd1b4290d2bdcfc45862b4279687afac9d2210

    # fetch http://leaf.dragonflybsd.org/~cosmicdj/stress2dfly.patch.gz

    # cd stress2; zcat ../stress2dfly.patch.gz | patch -p1

但在开始编译之前，需要先设置 stress2/lib/resources.c 中的交换空间大小；打开编辑器并搜索“const int64_t sz = 524256;”。然后把 524256 替换为你的交换大小。

如何操作：

    # swapinfo -k

    Device 1K-blocks Used Avail Capacity

    /dev/ad0s1b 637704 156 637548 0%

    # echo "637704 / 4" | bc # 取 1K-blocks 并除以 4

    159426

把 lib/resources.c 中的（sz =）524256 替换为这个数字！

现在可以编译套件：

    # cd ../stress2

    # make

开始压测机器前最后一件事：编辑 default.cfg，把 BLASTHOST 改为运行 inetd 并启用 UDP discard 的机器 IP。如果没有这样的机器，可以设为 127.0.0.1 或本地网卡 IP，并使用 DragonFly 的 inetd，在 /etc/inetd.conf 中启用（取消注释）：

    discard dgram udp wait root internal

接下来呢？

## 设置环境并重启 {#设置环境并重启}

首先有几点要考虑。你想对机器做压力测试吗？机器可能 panic，fsck 需要相当长时间……上传 1GB 以上的崩溃转储也不好玩。所以我们要重启！

在 Beasty 启动菜单选择：

    6. Escape to loader prompt

在

    ok

提示符下，先把 DragonFly BSD 识别到的内存（即崩溃转储大小）限制为 256MB：

    ok set hw.physmem="256M"

    ok

然后启动进入单用户模式。

    ok boot -s

## 重启后的环境设置 {#重启后的环境设置}

第一件事是：

    $ fsck -p

然后把一些重要目录挂载为只读！

    $ mount -r /home # 压力测试套件在这里

    $ mount -r /usr # 可以省略，但有些命令会方便

    $ mount /tmp # 通常是 MFS，如果不是：mount_mfs -s 262144 swap /tmp

    $ mount /proc # 应该无害……

然后启动一些服务：

    $ /etc/rc.d/dumpon start # 别忘了在 rc.conf 中设置 dumpdev

    $ /etc/rc.d/swap1 start # 压力测试需要它

    $ /etc/rc.d/netif start

如果网络中某处没有启用 UDP discard 的“blasthost”，只需启动本地 inetd：

    $ inetd -R 0 -p /tmp/inetd.pid # -R 0 禁用速率限制，

        # UDP 压力测试需要

## 如何运行压力测试 {#如何运行压力测试}

引用 stress2/README：“不要以 root 运行测试。”

那么切换到普通用户：

    $ su -m ordinary_user

    # cd /home/ordinary_user/stress2

    # setenv INCARNATIONS 10

    # ./run.sh

如果需要一些详细输出：

    # setenv VERBOSE 4

    # ./run.sh

如果想运行所有测试：

    # ./run.sh all.cfg

就这样。如果压力测试触发 panic，你的文件系统是安全的，因为所有内容都以只读挂载。

## 提示 {#提示}

如果发生 panic，必须用相同的 hw.physmem 设置启动，否则 savecore 找不到崩溃转储！

## 致谢 {#致谢}

感谢 Peter Holm（http://www.holm.cc）提供压力测试。

感谢 Matt Dillon 以及所有参与 DragonFly BSD 的人。
