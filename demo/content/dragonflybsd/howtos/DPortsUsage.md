+++
title = "DPorts 与 pkg(8)"
template = "page.html"
weight = 106
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/DPortsUsage.md"
nav_key = "dragonflybsd/howtos/DPortsUsage"
edit_path = "howtos/DPortsUsage.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "串行通信", path = "@/dragonflybsd/newhandbook/serial_communications.md" }
next = { title = "DPorts 贡献指南", path = "@/dragonflybsd/howtos/DPortsContributions.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DPorts 与 pkg(8)\nDPorts 与 pkg(8) { dports 与 pkg 8} DPorts 是 DragonFly 自有的第三方软件构建系统。它基于 FreeBSD 的 Ports 集合。Ports 与 DPorts 之间的差异被有意保持在最低限度：这既让两个操作系统的共同用户保持熟悉感，也便于利用 FreeBSD 贡献者在 Ports 上投入的大量工作。DPorts 可以并且确实包含 DragonFly 独有的 Port，因此它是一个真正原生的系统。 名为“pkg”的 pkg(8) 工具是一个现代且快速的二进制软件包管理器。它最初为 FreeBSD 开发，但 PC BSD 率先将其用于生产环境，DragonFly 随后跟进。FreeBSD 此后移除了旧工具，因此 pkg(8) 也成为 FreeBSD 唯一使用的包管理器。 pkg(8) 不能替代 与 这类 Port 管理工具。 与 既能从二进制软件包安装第三方软件，也能从 DPorts 安装；而 pkg(8) 只能安装二进制软件包。另一方面，很多人只用 pkg(8) ，从不安装可选的 portupgrade 或 portmaster 工具。 pkg(8) 入门 { pkg 8 入门} DragonFly 的每日快照与发行版（从 3.4 开始）已预装 pkg(8) 。但从更早版本升级而来的系统不会有它。如果系统中因任何原因缺少“pkg”程序，\nDPorts 与 pkg(8) {#dports-与-pkg-8}\npkg(8) 入门 {#pkg-8-入门}\n配置 pkg(8) {#配置-pkg-8}\npkg(8) 基本操作 {#pkg-8-基本操作}\n使用 pkg(8) 获取已安装软件包的信息 {#使用-pkg-8-获取已安装软件包的信息}\n使用 pkg(8) 安装与删除软件包 {#使用-pkg-8-安装与删除软件包}\n使用 pkg(8) 升级已安装的软件包 {#使用-pkg-8-升级已安装的软件包}\n使用 pkg(8) 审计已安装的软件包 {#使用-pkg-8-审计已安装的软件包}\npkg(8) 高级操作 {#pkg-8-高级操作}\n使用 pkg(8) 自动删除叶子依赖 {#使用-pkg-8-自动删除叶子依赖}\n备份 pkg(8) 软件包数据库 {#备份-pkg-8-软件包数据库}\n删除陈旧的 pkg(8) 软件包 {#删除陈旧的-pkg-8-软件包}\n修改 pkg(8) 软件包元数据 {#修改-pkg-8-软件包元数据}\n万无一失（无冲突）的升级方法 {#万无一失-无冲突-的升级方法}\n方法说明 {#方法说明}\n第 1 步：获取主要软件包列表 {#第-1-步-获取主要软件包列表}\n第 2 步：检查并编辑主要软件包列表 {#第-2-步-检查并编辑主要软件包列表}\n第 3 步：清空所有软件包 {#第-3-步-清空所有软件包}\n第 4 步：升级存储库目录 {#第-4-步-升级存储库目录}\n第 5 步：清理软件包缓存 {#第-5-步-清理软件包缓存}\n第 6 步：重新安装主要软件包 {#第-6-步-重新安装主要软件包}\n如何为将来创建 *prime-list* 别名 {#如何为将来创建-prime-list-别名}\n从源码构建 DPorts {#从源码构建-dports}\n安装 DPorts 树 {#安装-dports-树}\n最后几点 {#最后几点}\n延伸阅读 {#延伸阅读}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DPorts 与 pkg(8) {#dports-与-pkg-8}

DPorts 是 DragonFly 自有的第三方软件构建系统。它基于 FreeBSD 的 Ports 集合。Ports 与 DPorts 之间的差异被有意保持在最低限度：这既让两个操作系统的共同用户保持熟悉感，也便于利用 FreeBSD 贡献者在 Ports 上投入的大量工作。DPorts 可以并且确实包含 DragonFly 独有的 Port，因此它是一个真正原生的系统。

名为“pkg”的 **pkg(8)** 工具是一个现代且快速的二进制软件包管理器。它最初为 FreeBSD 开发，但 PC-BSD 率先将其用于生产环境，DragonFly 随后跟进。FreeBSD 此后移除了旧工具，因此 **pkg(8)** 也成为 FreeBSD 唯一使用的包管理器。

**pkg(8)** 不能替代 `ports-mgmt/portmaster` 与 `ports-mgmt/portupgrade` 这类 Port 管理工具。`ports-mgmt/portmaster` 与 `ports-mgmt/portupgrade` 既能从二进制软件包安装第三方软件，也能从 DPorts 安装；而 **pkg(8)** 只能安装二进制软件包。另一方面，很多人只用 **pkg(8)**，从不安装可选的 portupgrade 或 portmaster 工具。

## pkg(8) 入门 {#pkg-8-入门}

DragonFly 的每日快照与发行版（从 3.4 开始）已预装 **pkg(8)**。但从更早版本升级而来的系统不会有它。如果系统中因任何原因缺少“pkg”程序，可以快速引导安装，无需从源码构建，甚至无需安装 DPorts：

    # cd /usr
    # make pkg-bootstrap
    # rehash
    # pkg-static install -y pkg
    # rehash

在安装或重新安装 **pkg(8)** 软件包后，你可能需要打开并查看配置文件，以便自定义，例如选择不同的镜像。

## 配置 pkg(8) {#配置-pkg-8}

**pkg(8)** 程序的配置文件位于 `/usr/local/etc/pkg.conf`（默认安装通常已经够用，无需修改）。它使用单独的位置存放存储库配置，即 `/usr/local/etc/pkg/repos/` 目录。

对于全新安装，`/usr/local/etc/pkg/repos/df-latest.conf.sample` 会被复制为 `/usr/local/etc/pkg/repos/df-latest.conf`，使 **pkg(8)** 开箱即用。以 `.sample` 扩展名结尾的文件会被忽略；**pkg(8)** 只读取以 `.conf` 结尾的文件，也就是它找到的所有这类文件。

默认使用位于加利福尼亚的 **Avalon**，它同时也是主存储库。Avalon 会最先获得新软件包，并且这些软件包会作为一个集合一起更新。其他存储库是镜像，视用户所在位置可能快得多，但在两次集合更新之间，镜像会混合新旧软件包。

最简单的情况是直接使用 **AUTO** 存储库（另见[镜像](https://www.dragonflybsd.org/mirrors/)页面）：

    AUTO: {
        url             : https://pkg.dragonflybsd.org/pkg/${ABI}/LATEST
        mirror_type     : HTTP
        enabled         : yes
    }

    Avalon: {
        [...]
        enabled         : no
    }

（默认的 **Avalon** 存储库可以选择禁用。）

提供的 `df-latest.conf` 可能并非最新。其中可能列出已失效的存储库，也可能存在未列为选项的活跃镜像。你可以按需编辑或新增存储库配置文件。

可以使用多个存储库。常见的用例是：有人构建了特定的软件包（例如使用 **dsynth(8)**），这些软件包应当比官方软件包具有更高优先级。换言之，只要某个软件包已在本地构建，**pkg(8)** 就会安装本地版本，只有本地不存在的软件包才使用外部存储库安装。

在上述情况下，应创建一个自定义存储库配置文件，其中包含 `priority` 字段，例如 `priority: 10`。数值越大，优先级越高。未指定时，优先级为 0。

`pkg -vv` 的最后一段输出会列出所有启用的存储库及其优先级值。

使用前，请查阅手册页（`man pkg`），然后尝试以下示例：

    # pkg search editors
    # pkg install vim

## pkg(8) 基本操作 {#pkg-8-基本操作}

**pkg(8)** 的用法信息可在 pkg(8) 手册页中查看，也可以直接运行不带参数的 `pkg`。

每个 **pkg(8)** 命令参数都有对应的手册页。例如，要阅读 `pkg install` 的手册页，可运行：

    # pkg help install
    # man pkg-install

## 使用 pkg(8) 获取已安装软件包的信息 {#使用-pkg-8-获取已安装软件包的信息}

运行 `pkg info` 可查看系统中已安装的软件包。与 pkg_info(1) 类似，它会列出所有软件包的版本与描述。要查看特定软件包的信息，可运行：

    # pkg info packagename

例如，要查看系统中安装的 **pkg(8)** 版本，可运行：

    # pkg info pkg
    pkg-1.0.12                   New generation package manager

## 使用 pkg(8) 安装与删除软件包 {#使用-pkg-8-安装与删除软件包}

一般来说，大多数 DragonFly 用户会这样安装二进制软件包：

    # pkg install <packagename>

例如，要安装 curl：

    # pkg install curl

    Updating repository catalogue
    Repository catalogue is up-to-date, no need to fetch fresh copy
    The following packages will be installed:

        Installing ca_root_nss: 3.13.5
        Installing curl: 7.24.0

    The installation will require 4 MB more space

    1 MB to be downloaded

    Proceed with installing packages [y/N]: y
    ca_root_nss-3.13.5.txz           100%    255KB   255.1KB/s  255.1KB/s   00:00
    curl-7.24.0.txz                  100%   1108KB     1.1MB/s    1.1MB/s   00:00
    Checking integrity... done
    Installing ca_root_nss-3.13.5... done
    Installing curl-7.24.0... done

新安装的软件包以及作为依赖安装的附加软件包，都可以在已安装软件包列表中看到：

    # pkg info
    ca_root_nss-3.13.5    The root certificate bundle from the Mozilla Project
    curl-7.24.0           Non-interactive tool to get files from FTP, GOPHER, HTTP(S) servers
    pkg-1.0.12            New generation package manager

不再需要的软件包可以用 `pkg delete` 删除。例如，如果最终发现并不需要 curl：

    # pkg delete curl
    The following packages will be deleted:

        curl-7.24.0_1

    The deletion will free 3 MB

    Proceed with deleting packages [y/N]: y
    Deleting curl-7.24.0_1... done

## 使用 pkg(8) 升级已安装的软件包 {#使用-pkg-8-升级已安装的软件包}

可以用 `pkg version` 查找过时的软件包。如果本地不存在 Ports 树，pkg-version(8) 会使用远程存储库目录；否则会使用本地 Ports 树来识别软件包版本。

软件包可以用 **pkg(8)** 升级到新版本。假设 curl 发布了新版本，本地软件包可以升级到该版本：

    # pkg upgrade
    Updating repository catalogue
    repo.txz            100%    297KB   296.5KB/s   296.5KB/s   00:00
    The following packages will be upgraded:

    Upgrading curl: 7.24.0 -> 7.24.0_1

    1 MB to be downloaded

    Proceed with upgrading packages [y/N]: y
    curl-7.24.0_1.txz   100%    1108KB  1.1MB/s       1.1MB/s   00:00
    Checking integrity... done
    Upgrading curl from 7.24.0 to 7.24.0_1... done

## 使用 pkg(8) 审计已安装的软件包 {#使用-pkg-8-审计已安装的软件包}

偶尔会在 DPorts 中的软件里发现安全漏洞。**pkg(8)** 内置了审计功能。要审计系统中安装的软件，可运行：

    # pkg audit -F

## pkg(8) 高级操作 {#pkg-8-高级操作}

### 使用 pkg(8) 自动删除叶子依赖 {#使用-pkg-8-自动删除叶子依赖}

删除某个软件包可能会留下不再需要的依赖，例如上例中的 `security/ca_root_nss`。这类软件包仍然处于安装状态，但已经没有任何软件包依赖它们。作为依赖安装且不再需要的软件包，可以被自动检测并删除：

    # pkg autoremove
    Packages to be autoremoved:
        ca_root_nss-3.13.5

    The autoremoval will free 723 kB

    Proceed with autoremoval of packages [y/N]: y
    Deinstalling ca_root_nss-3.13.5... done

### 备份 pkg(8) 软件包数据库 {#备份-pkg-8-软件包数据库}

**pkg(8)** 自带软件包数据库备份机制。要手动备份软件包数据库内容，可运行：

    # pkg backup -d <pkg.db>

**pkg(8)** 还带一个 periodic(8) 脚本；如果在 periodic.conf(5) 中将 `daily_backup_pkgng_enable` 设为 `YES`，它每天会自动备份软件包数据库。若要阻止 `pkg_install` periodic 脚本同时备份软件包数据库，请在 periodic.conf(5) 中将 `daily_backup_pkgdb_enable` 设为 `NO`。

要恢复此前软件包数据库备份的内容，可运行：

    # pkg backup -r </path/to/pkg.db>

### 删除陈旧的 pkg(8) 软件包 {#删除陈旧的-pkg-8-软件包}

默认情况下，**pkg(8)** 会把二进制软件包存放在缓存目录中，该目录由 pkg.conf(5) 中的 `PKG_CACHEDIR` 定义。使用 pkg upgrade 升级软件包时，被升级软件包的旧版本不会自动删除。

要删除过时的二进制软件包，可运行：

    # pkg clean

### 修改 pkg(8) 软件包元数据 {#修改-pkg-8-软件包元数据}

**pkg(8)** 有几个内置命令用于更新软件包来源。

**注意：** 以前建议使用 `-o` 选项，例如 `-o <category/oldport>:<category/newport>`，但该选项已被弃用，并将在未来移除。

**注意：** `--change-name`（`-n`）选项需要提供软件包名称。通常可以根据 Port 名称直观判断，但并非总是如此。要获得确定名称，可使用以下命令：

    # make -V PKGBASE -C /usr/dports/<category>/<portname>

例如，如果 `lang/php5` 原本是 5.3 版，但因纳入 5.4 版而更名为 `lang/php53`，则可以更新软件包数据库来处理这一变化。对于 **pkg(8)**，语法为：

    # pkg set -n <oldname>:<newname>

例如，要更改上例中的软件包来源，可运行：

    # pkg set -n php5:php53

再举一例，要将 `lang/ruby20` 更新为 `lang/ruby21`（当前默认版本），可运行：

    # pkg set -n ruby20:ruby

最后一个例子：要将 libglut 共享库的来源从 `graphics/libglut` 改为 `graphics/freeglut`，可运行：

    # pkg set -n libglut:freeglut

**注意：** 更改软件包来源时，大多数情况下需要重新安装依赖于该来源已变更软件包的软件包。要强制重新安装依赖包，可运行：

    # pkg install -Rf graphics/freeglut

## 万无一失（无冲突）的升级方法 {#万无一失-无冲突-的升级方法}

不少人在默认版本发生变化时，升级二进制软件包会遇到问题（例如 PHP 默认版本从 5.4 变为 5.6，或 PostgreSQL 默认版本从 9.0 变为 9.2）。通常在 `/usr/dports/UPDATING` 中有升级提示，但这种沟通方式存在问题：

1. 你必须安装并保持 `/usr/dports` 为最新，这在一定程度上违背了使用二进制软件包的初衷。
2. 通常只有在遭遇失败后，人们才会去那里查找。
3. 主动阅读 `/usr/dports/UPDATING`（或许通过 [DragonFly 的 Gitweb](http://gitweb.dragonflybsd.org/dports.git/blob/HEAD:/UPDATING)）是最佳做法，但说实话，没人会这么做。

此外，随着时间推移，管理员会安装软件包进行评估，或之后不再需要它们，但常常忘记删除软件包及其依赖。这些多余的软件包仍会被不必要地升级。

### 方法说明 {#方法说明}

以下方法可保证无冲突、完整的更新，同时允许手动清理不需要的软件包。

#### 第 1 步：获取主要软件包列表 {#第-1-步-获取主要软件包列表}

对于 **pkg(8)** 1.5.1 或更高版本，预装的 pkg.conf 已定义 `prime-list` 别名，因此可以运行：

    > pkg prime-list > ~/prime.list

如果使用的是较旧版本的软件包，或者已有的 pkg.conf 未被覆盖，可以用与该别名等效的命令：

    > pkg query -e "%a = 0" "%n" > ~/prime.list

文件 `~/prime.list` 包含手动安装的软件包列表。例如，如果管理员只要求安装 Libreoffice 一个软件包，**pkg(8)** 可能会拉入 200 个依赖，但 `~/prime.list` 只会包含一个软件包名。

#### 第 2 步：检查并编辑主要软件包列表 {#第-2-步-检查并编辑主要软件包列表}

使用你喜欢的编辑器打开 `~/prime.list`，它列出了手动安装的软件包。如果其中有不再需要的软件包，直接删除包含它的那一行。

#### 第 3 步：清空所有软件包 {#第-3-步-清空所有软件包}

现在需要从系统中移除除 pkg 本身之外的所有软件包。

    > pkg delete -ay

如果使用 HTTPS 镜像，可能会遇到类似下面的错误：

    > Certificate verification failed for /C=US/O=Let's Encrypt/CN=Let's
    > Encrypt Authority X3
    > 34371318292:error:14007086:SSL routines:CONNECT_CR_CERT:certificate verify
    > failed:/usr/src/lib/libressl/../../crypto/libressl/ssl/ssl_clnt.c:1121:

要绕过该问题，只需在 `/usr/local/etc/pkg.conf` 中添加以下内容：

    > PKG_ENV {
    > SSL_NO_VERIFY_PEER=1
    > }

升级完成后，别忘了删除或注释掉这些内容。

#### 第 4 步：升级存储库目录 {#第-4-步-升级存储库目录}

这里真正要做的是更新存储库目录；如果存在更新版本的 **pkg(8)**，也可以顺便升级它。

    > pkg upgrade

如果 **pkg(8)** 请求在系统上更新自身，请回答 yes。

#### 第 5 步：清理软件包缓存 {#第-5-步-清理软件包缓存}

为避免任何陈旧软件包被重新安装，需要从缓存中删除过时的软件包。

    > pkg clean -y

#### 第 6 步：重新安装主要软件包 {#第-6-步-重新安装主要软件包}

现在重新安装系统上真正需要的软件包，并让 **pkg(8)** 拉入所需依赖，而不必担心冲突。

    > pkg install `cat ~/prime.list`

对 **pkg(8)** 提出的任何确认，均回答同意。

### 如何为将来创建 *prime-list* 别名 {#如何为将来创建-prime-list-别名}

与其费劲记住那个难打的查询，不如把该命令定义为别名。注意，自 2015 年 4 月 22 日左右起，全新安装已不需要这样做（对于 **pkg(8)** 1.5.1 及更高版本，该别名已预定义）。要定义别名，可创建或追加 `/usr/local/etc/pkg.conf` 文件，内容如下：

    ALIAS : {
      prime-list: query -e "%a = 0" "%n",
    }

如果已定义 `ALIAS`，只需把 `prime-list` 这一行加入列表。你可以查看 `/usr/local/etc/pkg.conf.sample` 了解其他别名建议；里面有几个有用的别名。

## 从源码构建 DPorts {#从源码构建-dports}

普通用户可能不会从源码构建软件包。不过，这很容易，即使系统中已预装软件包也可以这样做。常见的从源码构建理由包括：

- Port 是新的，尚无预编译二进制包可用
- 预编译二进制包使用默认选项，而用户需要以不同选项构建的软件包
- 测试 FreeBSD Port，以便修补并提交到 DPorts
- 用户就是偏好从源码构建

### 安装 DPorts 树 {#安装-dports-树}

DragonFly 3.4 或更高版本是从源码构建 DPorts 的最低版本要求。

系统可能已经安装了 pkgsrc 二进制包，因为新系统自带引导安装。必须重命名 `/usr/pkg` 目录，以免构建 DPorts 时意外用到现有的 pkgsrc 二进制工具与库，导致构建失败。要安装 DPorts 树，可运行：

    # cd /usr
    # make dports-create-shallow

如果 `/usr/pkg` 目录已被重命名，`git` 将不再位于搜索路径中。一种选择是下载 DPorts 的压缩包并解压。为此，可运行：

    # cd /usr
    # make dports-download

对于后续更新，通过 `git` 拉取增量变更最快，因此建议把静态树转换为 git 存储库：

    # cd /usr/dports/devel/git
    # make install
    # cd /usr
    # rm -rf /usr/dports
    # make dports-create-shallow

该 git 存储库托管在 [DragonFly 的 GitHub 账户](https://github.com/DragonFlyBSD/DPorts/#readme)上。

### 最后几点 {#最后几点}

从源码构建与 Ports、pkgsrc 类似：进入相应程序的目录并运行 `make`。`make install` 安装软件，`make clean` 清理工作文件，依此类推。如果想立即设置 Port 的所有选项及其依赖的选项，而不是在构建过程中设置，可使用 `make config-recursive`。

要采用所有默认构建选项并避免弹出对话框，可在命令行或 make.conf 文件中设置 `NO_DIALOG=yes`。

如果只想为一个软件包设置选项，并接受其所有依赖的默认选项，可在需要非默认选项的软件包中运行 `make config`，然后运行 `make NO_DIALOG=yes`。注意，只有在你希望以非默认选项集从源码构建，或尚无预编译二进制软件包可用时，才需要这样做。

### 延伸阅读 {#延伸阅读}

- 如何贡献，或修复/新增损坏的 Port：[https://www.dragonflybsd.org/docs/howtos/DPortsContributions/](@/dragonflybsd/howtos/DPortsContributions.md)
