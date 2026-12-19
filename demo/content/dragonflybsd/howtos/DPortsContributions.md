+++
title = "DPorts 贡献指南"
template = "page.html"
weight = 107
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/DPortsContributions.md"
nav_key = "dragonflybsd/howtos/DPortsContributions"
edit_path = "howtos/DPortsContributions.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DPorts 与 pkg(8)", path = "@/dragonflybsd/howtos/DPortsUsage.md" }
next = { title = "代码赏金", path = "@/dragonflybsd/developer/Code_Bounties.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DPorts 贡献指南\nDPorts 贡献指南 { dports 贡献指南} 太长不看：如何判断某个 Port 是否会在下一个发行分支中可用 { 太长不看 如何判断某个 port 是否会在下一个发行分支中可用} 查看 DeltaPorts git 存储库，看看该 Port 的 STATUS 文件报告了什么。 它通常形如： \\ \\ 如果“Last success”行报告的版本与“Last attempt”相同，就表示它会被构建。 DPorts 详情 { dports 详情} 为了理解 FreeBSD Ports、DeltaPorts 与 DPorts 如何组织在一起，需要先做一些解释。 存储库 { 存储库} FreeBSD Ports：这是 FreeBSD Ports 集合的 git 存储库，由 SVN 存储库生成。 DeltaPorts：这是一个叠加层；用正确的脚本将其应用到 FreeBSD Ports 集合之上，就会生成 DPorts 集合。 DPorts：这是 DragonFly BSD 的 Ports 集合，只是 FreeBSD Ports 的修改版本。 每次与 FreeBSD Ports 同步的步骤 { 每次与 freebsd ports 同步的步骤} 1. 每月 15 日前后，会在本地克隆的 FreeBSD Ports 存储库中创建一个月度分支。该分支作为 FreeBSD Ports 与 DPo\nDPorts 贡献指南 {#dports-贡献指南}\n太长不看：如何判断某个 Port 是否会在下一个发行分支中可用 {#太长不看-如何判断某个-port-是否会在下一个发行分支中可用}\nDPorts 详情 {#dports-详情}\n存储库 {#存储库}\n每次与 FreeBSD Ports 同步的步骤 {#每次与-freebsd-ports-同步的步骤}\n如何提供帮助 {#如何提供帮助}\n测试 DPorts 并报告缺陷 {#测试-dports-并报告缺陷}\n保持文档最新 {#保持文档最新}\n在缺陷跟踪器上 {#在缺陷跟踪器上}\n整理工单 {#整理工单}\n在 GitHub 上 {#在-github-上}\n测试 DeltaPorts PR {#测试-deltaports-pr}\n检查开放的 PR {#检查开放的-pr}\n自行修复 DPorts 构建失败 {#自行修复-dports-构建失败}\n找出在下一个工作分支中无法正常构建的 Port {#找出在下一个工作分支中无法正常构建的-port}\n找出在当前已发行分支中无法正常构建的 Port {#找出在当前已发行分支中无法正常构建的-port}\n设置环境 {#设置环境}\n检查最新失败 {#检查最新失败}\n修复 Port 构建失败 {#修复-port-构建失败}\n提交你的工作 {#提交你的工作}\n布局 {#布局}\nMakefile.DragonFly {#makefile-dragonfly}\ndiffs/\\*.diff {#diffs-diff}\ndiffs/TOREMOVE {#diffs-toremove}\ndragonfly/ {#dragonfly}\n如何提交 {#如何提交}\nchroot 的本地存储库 {#chroot-的本地存储库}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DPorts 贡献指南 {#dports-贡献指南}

## 太长不看：如何判断某个 Port 是否会在下一个发行分支中可用 {#太长不看-如何判断某个-port-是否会在下一个发行分支中可用}

查看 [DeltaPorts git 存储库](https://github.com/DragonFlyBSD/DeltaPorts)，看看该 Port 的 STATUS 文件报告了什么。

它通常形如：

`PORT`\
`Last attempt: X_Z,1`\
`Last success: X_Y,1`

如果“Last success”行报告的版本与“Last attempt”相同，就表示它会被构建。

## DPorts 详情 {#dports-详情}

为了理解 FreeBSD Ports、DeltaPorts 与 DPorts 如何组织在一起，需要先做一些解释。

## 存储库 {#存储库}

- [FreeBSD Ports](https://cgit.freebsd.org/ports/)：这是 FreeBSD Ports 集合的 git 存储库，由 SVN 存储库生成。
- [DeltaPorts](https://github.com/DragonFlyBSD/DeltaPorts)：这是一个叠加层；用正确的脚本将其应用到 FreeBSD Ports 集合之上，就会生成 DPorts 集合。
- [DPorts](https://github.com/DragonFlyBSD/DPorts)：这是 DragonFly BSD 的 Ports 集合，只是 FreeBSD Ports 的修改版本。

## 每次与 FreeBSD Ports 同步的步骤 {#每次与-freebsd-ports-同步的步骤}

1. 每月 15 日前后，会在本地克隆的 FreeBSD Ports 存储库中创建一个月度分支。该分支作为 FreeBSD Ports 与 DPorts 之间同步的基础。
2. 对每个 FreeBSD Ports 中的 Port 应用转换脚本，生成一棵临时的 DPorts 树（称为 potential tree）。
3. 在[分阶段构建机](https://ironman.dragonflybsd.org/dports/logs/Report)上对 potential tree 进行完整构建。每个构建成功的软件包都会进入 `ports/staged` 分支，并在 DeltaPorts 主分支中留下构建结果记录（每个 Port 目录下的 STATUS 文件）。
4. 构建完成后，对当前失败情况做一次快照，见[失败快照](https://ironman.dragonflybsd.org/dports/snap-failures/)，然后开始修复 Port 构建问题。

## 如何提供帮助 {#如何提供帮助}

### 测试 DPorts 并报告缺陷 {#测试-dports-并报告缺陷}

最简单的做法是自己试用这些 Port，并报告任何问题：可以提交 [GitHub issue](https://github.com/DragonFlyBSD/DPorts/issues)，也可以通过我们的[缺陷跟踪器](https://bugs.dragonflybsd.org/)报告，其中有专门的 DPorts 分类。

### 保持文档最新 {#保持文档最新}

我们处理 DPorts 的方式会随时间演变，因此文档需要维护，而这需要时间。如果发现内容过时，欢迎提出修改建议。

这适用于本页与 [DPorts 使用](@/dragonflybsd/howtos/DPortsUsage.md)，也适用于 [DPorts(7) 手册页](https://man.dragonflybsd.org/?command=dports&section=ANY)。

### 在缺陷跟踪器上 {#在缺陷跟踪器上}

#### 整理工单 {#整理工单}

检查未关闭的工单并尝试回答，会很有帮助。

### 在 GitHub 上 {#在-github-上}

#### 测试 DeltaPorts PR {#测试-deltaports-pr}

有时人们会发现某个已构建的 Port 行为异常，于是在 GitHub 上提交 PR 来修复。你可以查看该 PR 想做什么，尝试复现最初的问题，并在 PR 中评论它是否按预期工作。

#### 检查开放的 PR {#检查开放的-pr}

有时 PR 可能提交不当、发错存储库，或在我们遵循 FreeBSD Ports 节奏的情况下仍试图更新某个 Port 的版本等。因此，检查哪些 PR 处于开放状态并加以筛选，对 DPorts 维护者很有帮助。

### 自行修复 DPorts 构建失败 {#自行修复-dports-构建失败}

这时就需要你介入并帮助我们。

#### 找出在下一个工作分支中无法正常构建的 Port {#找出在下一个工作分支中无法正常构建的-port}

你可以在 [ironman](https://ironman.dragonflybsd.org/dports/logs/Report) 上查看当前 DPorts staged 分支的构建进度，并查找“failed”或“skipped”。“ignored”的 Port 要么完全不适用于我们（例如我们不支持的架构），要么因为需要大量移植而无人处理。

#### 找出在当前已发行分支中无法正常构建的 Port {#找出在当前已发行分支中无法正常构建的-port}

你可以查看 [thor](https://thor.dragonflybsd.org/dports/)（基于最新 master 构建）与 [loki](https://loki.dragonflybsd.org/dports/)（基于我们最新的发行版本构建），并查找“failed”或“skipped”。“ignored”的 Port 要么完全不适用于我们（例如我们不支持的架构），要么因为需要大量移植而无人处理。

##### 设置环境 {#设置环境}

本指南中的基础目录为 `/build/chroot`。

在 `/build/chroot` 中创建一个原始 chroot 安装，即来自未经修改的 DragonFly BSD 源码树。如果需要为 RELEASE 构建，则使用 release 分支。

    # export BASEDIR=/build/chroot
    # cd /usr/src
    # make buildworld
    # make installworld DESTDIR=$BASEDIR
    # cd etc && make distribution DESTDIR=$BASEDIR

克隆 FreeBSD Ports、DeltaPorts 与 DPorts 的存储库。除非更新等操作，否则不应修改这三个存储库。

    # git clone https://github.com/freebsd/freebsd-ports.git $BASEDIR/root/s/freebsd-ports
    # git clone https://github.com/DragonFlyBSD/DPorts.git $BASEDIR/root/s/DPorts
    # git clone https://github.com/DragonFlyBSD/DeltaPorts.git $BASEDIR/root/s/DeltaPorts

将 `/etc/resolv.conf` 复制到 `$BASEDIR/etc`，以便 chroot 能访问互联网。还要把 `/etc/ssl/cert.pem` 复制到 `$BASEDIR/etc`，以免在 chroot 中安装软件包时遇到问题。然后在 chroot 中安装 git：

    # pkg -r $BASEDIR install git

在 `$BASEDIR/usr/dports` 中克隆 DPorts 存储库，并切换到 staged 分支。Port 修复将在这里进行：

    # chroot $BASEDIR
    # cd /usr && make dports-create
    # cd dports
    # git checkout -b staged origin/staged

在 chroot 中安装你喜欢的编辑器与其他工具。只有第一次需要运行 `make pkg-bootstrap`。

    # chroot $BASEDIR
    # cd /usr && make pkg-bootstrap
    # pkg install -y vim
    # pkg install -y genpatch

根据你的计算机参数（CPU、内存、磁盘）与需求设置 dsynth。

为了协助处理 DPorts，必须将 dsynth 设置为使用 OpenSSL 而非 LibreSSL。作为参考，以下是 sting.dragonflybsd.org 上使用的配置。

    DPORTS_BUILDER=         yes
    DISABLE_LICENSES=       yes
    DEFAULT_VERSIONS=       ssl=openssl
    FORCE_PACKAGE=          yes
    DEVELOPER=              yes

将调整后的 DPorts 配置保存到 `$BASEDIR/usr/local/etc/dports.conf`，同步脚本会使用它。示例内容：

    FPORTS=/build/chroot/root/s/freebsd-ports
    MERGED=/tmp/dports
    DPORTS=/build/chroot/root/s/DPorts
    DELTA=/build/chroot/root/s/DeltaPorts
    POTENTIAL=/build/chroot/root/s/potential
    INDEX=${FPORTS}/INDEX-3
    COMQUEUE=/tmp/crondports

创建脚本 `$BASEDIR/root/bin/getdport.sh`：

    #!/bin/sh

    . /usr/local/etc/dports.conf

    if [ -z "$1" ]; then
            echo category/port to handle
            exit 1
    fi

    [ -d /root/s/freebsd-ports/$1 ] || (echo $1 does not exist in ports && exit 1)
    ${DELTA}/scripts/generator/sync1.sh $1
    [ -d /usr/dports/$1 ] && rm -fr /usr/dports/$1
    cp -r ${POTENTIAL}/$1 /usr/dports/$1
    cd /usr/dports/$1

##### 检查最新失败 {#检查最新失败}

最新失败可以在这里查看：

    https://ironman.dragonflybsd.org/dports/snap-failures/Report/

通常你会按 Skip 对报告数据排序。Skip 表示因该 Port 而在构建期间被跳过的 Port 数量。

##### 修复 Port 构建失败 {#修复-port-构建失败}

请注意，这里的所有命令都是在 chroot 内运行的。

确保 `FPORTS` 处于当前同步的提交。查看此文档中的时间戳与 commitid：<https://github.com/DragonFlyBSD/DeltaPorts/blob/master/docs/synclog.json>

本指南选取 `www/node12`，它当前显示有 7 个跳过。所有操作都在 chroot 内进行。如果你有足够的内存与交换空间，可以在 chroot 内把 tmpfs 挂载到 `/usr/obj`。

    # chroot $BASEDIR tcsh
    # mount_tmpfs tmpfs /usr/obj
    # /root/bin/getdport.sh www/node12
    # cd /usr/dports/www/node12

此时你可能想验证 getport.sh 脚本所做的更改是否正确，例如运行 `git diff .`；你应该能看到更改，但仅在 FreeBSD Ports 版本与 dports/staged 版本不同时才会出现。

`www/node12` 在 patch 阶段失败。以下是失败文本，你需要先在本地复现到这一步。

    # make -DBATCH -DDEVELOPER patch
    [...]
    ===>  Patching for node12-12.18.0
    ===>  Applying ports patches for node12-12.18.0 from /xports/www/node12/files
    ===>  Applying dragonfly patches for node12-12.18.0 from /xports/www/node12/dragonfly
    2 out of 2 hunks failed--saving rejects to deps/uv/src/unix/udp.c.rej
    ===>  FAILED Applying dragonfly patch-deps_uv_src_unix_udp.c
    ===> FAILED to apply cleanly dragonfly patch(es)  patch-deps_uv_src_unix_udp.c
    *** Error code 1

    Stop.
    make[1]: stopped in /xports/www/node12
    *** Error code 1

    Stop.
    make: stopped in /xports/www/node12

源码目录由 make 变量 `WRKSRC` 指定，可以很容易地打印出来：

    # make -V WRKSRC
    /usr/obj/dports/www/node12/node-v12.18.0

在工作源码目录中，你通常会找到 patch 阶段失败所生成的 `.rej` 文件：

    # cd /usr/obj/dports/www/node12/node-v12.18.0
    sting-chroot# find . -iname "*.rej"
    ./deps/uv/src/unix/udp.c.rej

修复补丁并重新生成。在本例中，将其移动到 `dragonfly` 目录，覆盖之前应用失败的补丁：

    # $EDITOR deps/uv/src/unix/udp.c
    # genpatch deps/uv/src/unix/udp.c
    generated patch-deps_uv_src_unix_udp.c
    # mv patch-deps_uv_src_unix_udp.c /usr/dports/www/node12/dragonfly/

现在 patch 阶段应能成功完成：

    # make -DBATCH -DDEVELOPER clean
    ===>  Cleaning for node12-12.18.0
    # make -DBATCH -DDEVELOPER patch
    [...]
    ===>  Patching for node12-12.18.0
    ===>  Applying ports patches for node12-12.18.0 from /usr/dports/www/node12/files
    ===>  Applying dragonfly patches for node12-12.18.0 from /usr/dports/www/node12/dragonfly

很可能还会出现更多问题，你需要不断添加修复，直到该 Port 能完整构建并打包：

    # make -DBATCH -DDEVELOPER package |& tee /tmp/node12.log
    [...]
    ===>  Building package for node12-12.18.0

确保它通过 `dsynth test www/node12`，这可能需要一段时间。

    # dsynth test www/node12
    Processing 1 ports
    100.00%

    Total 2
    Resolving dependencies...done
    Total Returned 54
    Scanning 1345 packages
    100.00%

    Total 1345
    all done
    Check Template: Good
    [000] START   www/node12                          idep=137 depi=00/00 dep=0.23G
    [000] SUCCESS www/node12                                               00:07:23

    Initial queue size: 1
        packages built: 1
               ignored: 0
               skipped: 0
                failed: 0
               missing: 0

    Duration: 00:07:23

现在它应该可以提交了。

##### 提交你的工作 {#提交你的工作}

###### 布局 {#布局}

下面列出 PR 中可能需要包含的关键元素。DeltaPorts 存储库中已有许多示例，你所需的大多数做法都可以从中获得。

###### Makefile.DragonFly {#makefile-dragonfly}

每次 Port 构建时都会评估该文件。应尽可能把内容放在这里，例如变量覆盖或修改、sed 命令等。

###### diffs/\*.diff {#diffs-diff}

一种直接修补 Port 目录内文件的方式。例如，`diffs/Makefile.diff` 会应用到该 Port 的 Makefile。

###### diffs/TOREMOVE {#diffs-toremove}

该文件包含要从 Port 中删除的文件，每行一个。

###### dragonfly/ {#dragonfly}

该目录存放 DragonFly 专用的补丁。规则与 FreeBSD 文件相同，即每个文件只有一个补丁，等等。

###### 如何提交 {#如何提交}

在这里创建带有相应更改的 PR：<https://github.com/DragonFlyBSD/DeltaPorts/pulls>

##### chroot 的本地存储库 {#chroot-的本地存储库}

有些软件包会有相当多的依赖，而你将要频繁使用 dsynth 构建，因此最好在 chroot 中保留一个本地二进制存储库。这样就能快速安装特定构建所需的软件包。你可以在 pkg 存储库配置中把该存储库添加为本地存储库。

    # fgrep -i packages= /etc/dsynth/dsynth.ini
    Directory_packages= /build/dsynth/live_packages
    # cat /usr/local/etc/pkg/repos/00_synth.conf
    # 自动生成。

    Synth: {
      url      : file:///build/dsynth/live_packages
      priority : 0,
      enabled  : yes,
    }
