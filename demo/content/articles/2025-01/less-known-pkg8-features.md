+++
title = "不为人知的 pkg(8) 功能"
template = "page.html"
weight = 22
date = 2026-12-18T03:36:43Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/less-known-pkg8-features.md"
nav_key = "articles/2025-01/less-known-pkg8-features"
edit_path = "2025-01/less-known-pkg8-features.md"
updated = "2026-12-18T03:36:43Z"
prev = { title = "修复 FreeBSD 上的依赖", path = "@/articles/2025-01/fix-broken-dependency-on-freebsd.md" }
next = { title = "服务之力：FreeBSD 电源管理", path = "@/articles/2025-01/the-power-to-serve-freebsd-power-management.md" }
font_preload = [5, 6, 7, 8, 9, 12, 13, 27, 28, 29, 30, 257]
critical_text = "不为人知的 pkg(8) 功能\n不为人知的 pkg(8) 功能 { 不为人知的 pkg 8 功能} 原文：Less Known pkg(8) Features 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 2019/01 很多人多次要求我写一篇关于 pkg(8) 的文章。它是 FreeBSD 目前使用的现代软件包管理器，有时也叫 PKGng 。 本文就尝试介绍一些不太为人所知的 pkg(8) 功能。 大约八年前， pkg(8) 还没问世，我写过一篇帖子：HOWTO: Keeping FreeBSD’s Base System and Packages Up to Date。后来这篇文章还刊载在 BSD Magazine 2012/01 期（ Issue 30 ）。 2011 年那会儿，要让软件包保持最新，比现在稍微麻烦一些。当时你只能用 FreeBSD 的 STABLE 分支，因为 RELEASE 分支的软件包从不更新——如今的 OpenBSD 也是这样。STABLE 分支的软件包每两周构建一次，在当时已经够用。 当然，你也可以用 portmaster 从 FreeBSD Ports 编译全部软件包，但那会耗掉大量时间。当时 FreeBSD 上的主要软件包工具是 pkg add / pkg delete / pkg info ，而 bsdadminscripts 软件包里的 pkg upgrade 脚本对升级很有帮助。\n不为人知的 pkg(8) 功能 {#不为人知的-pkg-8-功能}\n较旧的 FreeBSD 版本 {#较旧的-freebsd-版本}\n数据库 {#数据库}\nfind /var/db/pkg\npkg shell\n```\nfile /var/db/pkg/*\nsqlite3 /var/db/pkg/local.sqlite\n```\n锁定/解锁 {#锁定-解锁}\npkg lock -l\npkg delete exfat-utils\n```\npkg unlock exfat-utils\npkg lock -y exfat-utils\nprovides 功能 {#provides-功能}\npkg search provides\npkg install pkg-provides\ncat << __EOF__ >> /usr/local/etc/pkg.conf\npkg provides\npkg provides bin/pldd\npkg provides -u\npkg provides bin/pldd\npkg install /compat/linux/usr/bin/pldd\npkg upgrade\nfile /var/db/pkg/* /var/db/pkg/*/* | sort -n\ndu -csm /var/db/pkg/*\ndu -csmA /var/db/pkg/*\nWhich {#which}\npkg which /boot/modules/drm.ko\npkg which /boot/kernel/drm.ko\n双管齐下，乐趣加倍 {#双管齐下-乐趣加倍}\nwhich firefox\npkg which `which firefox`\nperiodic 定期任务 {#periodic-定期任务}\npkg install parallel\nps ax | grep pkg\nfind /etc/periodic /usr/local/etc/periodic -name \\*pkg\\*\nfind /etc/periodic /usr/local/etc/periodic -name \\*pkg\\* | xargs grep -m 1 -E -o \"[a-z_]+_enable\" \nps ax | grep pkg\npkg install parallel\n```\n统计信息 {#统计信息}\npkg stats\npkg size | head\nman pkg-size\nalias pkg-size='pkg info -as | sort -k 2 -h | tail -20 | column -t'\nwhich pkg-size\npkg-size\n简写 {#简写}\npkg autor\npkg upg\npkg inf\n元数据 {#元数据}\npkg update -f\n修复损坏的依赖 {#修复损坏的依赖}\nportmaster --check-depends\npkg info | grep libxul\npkg info -qoa | grep libxul\npkg shell\nsqlite3 -column /var/db/pkg/local.sqlite \"select * from deps;\" | grep libxul\nsqlite3 /var/db/pkg/local.sqlite \"update deps set origin='www/libxul' where name='libxul';\"\nsqlite3 /var/db/pkg/local.sqlite \"update deps set version='10.0.12' where name='libxul';\"\npkg shell\nportmaster --check-depends\n```\n更新（UPDATING） {#更新-updating}\nless /usr/ports/UPDATING\npkg updating -d 20190101\n使用 ZFS 启动环境进行稳健升级 {#使用-zfs-启动环境进行稳健升级}\nbeadm create safepoint\nbeadm list\npkg upgrade\n查询 {#查询}\npkg info -r sqlite3\npkg query -e '%n = sqlite3' %ro\npkg query \"%t %n-%v\" \\\npkg query -e \"%a != 1\" \"%n\" | tail\n罗塞塔石碑 {#罗塞塔石碑}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 不为人知的 pkg(8) 功能 {#不为人知的-pkg-8-功能}

- 原文：[Less Known pkg(8) Features](https://vermaden.wordpress.com/2019/01/17/less-known-pkg8-features/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 2019/01


很多人多次要求我写一篇关于 **pkg(8)** 的文章。它是 FreeBSD 目前使用的现代软件包管理器，有时也叫 *PKGng*。

本文就尝试介绍一些不太为人所知的 **pkg(8)** 功能。

大约八年前，**pkg(8)** 还没问世，我写过一篇帖子：[HOWTO: Keeping FreeBSD’s Base System and Packages Up-to-Date](https://forums.freebsd.org/threads/howto-keeping-freebsds-base-system-and-packages-up-to-date.26140/)。后来这篇文章还刊载在 **BSD Magazine 2012/01** 期（*Issue 30*）。

![bsd-magazine-2012-01](https://vermaden.wordpress.com/wp-content/uploads/2019/01/bsd-magazine-2012-01.jpg?w=960)

2011 年那会儿，要让软件包保持最新，比现在稍微麻烦一些。当时你只能用 FreeBSD 的 STABLE 分支，因为 RELEASE 分支的软件包从不更新——如今的 OpenBSD 也是这样。STABLE 分支的软件包每两周构建一次，在当时已经够用。

当然，你也可以用 **portmaster** 从 FreeBSD Ports 编译全部软件包，但那会耗掉大量时间。当时 FreeBSD 上的主要软件包工具是 **pkg_add**/**pkg_delete**/**pkg_info**，而 **bsdadminscripts** 软件包里的 **pkg_upgrade** 脚本对升级很有帮助。它会从 STABLE 分支的 FTP 服务器取回最新的软件包，并更新已安装的软件包。要检查软件包的安全问题，还得另装一个第三方工具 **portaudit**。

如今我们有了功能完备的 **pkg(8)**，用 **pkg upgrade** 就能更新已安装的软件包。有了 **pkg audit**，第三方工具 **portaudit** 也不再需要。甚至还有 **pkg autoremove**，可以自动删除不再需要的依赖。

[《FreeBSD 手册》](https://freebsd.org/handbook) 已经写得很好，其中 [4.4. 使用 pkg 管理二进制软件包](https://www.freebsd.org/doc/en_US.ISO8859-1/books/handbook/pkgng-intro.html) 一章讲过的内容，我尽量不再重复。

## 较旧的 FreeBSD 版本 {#较旧的-freebsd-版本}

在 FreeBSD 10 之前，想用新的 **pkg(8)** 工具取代旧的 **pkg_*** 工具，需要在 **/etc/make.conf** 里写上 **WITH_PKGNG=yes**。

目前受支持的 FreeBSD RELEASE 只有刚发布的 12.0 和更稳定、打磨得更完善的 11.2，所以使用 **pkg(8)** 框架时，已经不需要再往 **/etc/make.conf** 里加任何内容。

## 数据库 {#数据库}

**pkg(8)** 的数据库（实际上是一个 SQLite 数据库）存放在 **/var/db/pkg** 目录下。

下面是 **pkg(8)** 完成引导（bootstrap）后 **/var/db/pkg** 目录的内容。

```sh,label=sh
# find /var/db/pkg
/var/db/pkg
/var/db/pkg/FreeBSD.meta
/var/db/pkg/vuln.xml
/var/db/pkg/local.sqlite
/var/db/pkg/repo-FreeBSD.sqlite
```

最重要的文件是 **/var/db/pkg/local.sqlite**，它记录着已安装的软件包及其文件。输入 **pkg shell** 后，你就能通过 SQLite 解释器连上这个数据库。

```sh,label=sh
# pkg shell
-- Loading resources from /home/vermaden/.sqliterc
SQLite version 3.15.2 2016-11-28 19:13:37
Enter ".help" for usage hints.
> .q
#
```

如果出于某种原因，你发现 **pkg(8)** 工具不能工作或已经损坏，可以用 **sqlite3** 软件包里的 **sqlite3** 命令连上它。不要用 **sqlite** 软件包，因为其中是 SQLite 2.x，与 **pkg(8)** 所用的 3.x 不向前兼容。

```sh,label=sh
# file /var/db/pkg/*
/var/db/pkg/FreeBSD.meta:        ASCII text
/var/db/pkg/local.sqlite:        SQLite 3.x database, user version 34, last written using SQLite version 3015002
/var/db/pkg/repo-FreeBSD.sqlite: SQLite 3.x database, user version 2014, last written using SQLite version 3015002
/var/db/pkg/vuln.xml:            XML 1.0 document, UTF-8 Unicode text, with very long lines

# sqlite3 /var/db/pkg/local.sqlite
-- Loading resources from /home/vermaden/.sqliterc
SQLite version 3.26.0 2018-12-01 12:34:55
Enter ".help" for usage hints.
> .q
#
```

## 锁定/解锁 {#锁定-解锁}

在 **pkg(8)** 里，可以用 **pkg lock** 锁定指定的软件包，此后 **pkg upgrade**、**pkg delete**（甚至 **pkg autoremove**）都不会动它们。用 **-l** 选项可以列出已锁定的软件包，如下所示。

```sh,label=sh
# pkg lock -l
Currently locked packages:
conky-1.9.0_6
exfat-utils-1.2.8
ffmpeg-4.1_1,1
fusefs-exfat-1.2.8
lame-3.100_2

# pkg delete exfat-utils
Checking integrity... done (0 conflicting)
The following package(s) are locked and may not be removed:

        exfat-utils

1 packages requested for removal: 1 locked, 0 missing
# 
```

如你所见，已锁定的 **exfat-utils** 无法用 **pkg delete** 删除，得先用 **pkg unlock** 解锁。解锁可以交互进行，也可以加上 **-y** 选项非交互完成，如下所示。

```sh,label=sh
# pkg unlock exfat-utils
exfat-utils-1.2.8: unlock this package? [y/N]: y
Unlocking exfat-utils-1.2.8

# pkg lock -y exfat-utils
Locking exfat-utils-1.2.8
```

那么，为什么要锁定软件包呢？

根据我的经验，锁定特定软件包的原因可能有以下几种：

- 你把 Ports 和软件包混着用。
- 某个 Port 没有对应的软件包。
- 官方软件包的默认编译选项和你自己编的不一样。
- 你就是想继续用旧版本的软件包。

实际上，我之所以用锁定/解锁机制，是因为上述情况我全占了。

我既用 Ports，也用软件包（在 FreeBSD 圈子里这通常不提倡），因为我用的一些软件因授权问题没有现成的软件包，比如所有涉及 Microsoft exFAT 文件系统的工具（**exfat-utils**/**fusefs-exfat**）和 MP3 相关的东西（**lame**）。让我更惊讶的是，OpenBSD 提供 **lame** 软件包已经好多年了，FreeBSD 团队却仍然忌惮专利问题。

我还得自己构建 **ffmpeg** 软件包——只是为了加上 **lame** 支持，但毕竟是自制的。最后一个一直锁着的是 Conky。它在 1.9 版本上一直很好用，可开发者在 1.10 版本（现在连 1.11 都有了）把它搞坏了。比方说，在桌面上点右键，Openbox 菜单出不来——换句话说，Conky 不再把鼠标事件传给管理桌面的窗口管理器了。

于是我用了另一个 Ports 工具 **portdowngrade**，把 1.9 版本的文件取回 Ports 树，编译出 1.9 的 **conky** 软件包，然后永久锁定。

你可能已经知道，我平时更喜欢用 **dzen2** 显示屏幕信息，但偶尔也会用 **conky** 做一个“FreeBSD Dashboard”，需要时按 [Scroll Lock] 键启用。

## provides 功能 {#provides-功能}

如果你也用过 RHEL/Fedora（或只是 **yum** 用户），大概会在 FreeBSD 的 **pkg(8)** 里怀念“provides”功能。它为什么有用？因为有了“provides”数据库，你可以直接按某个二进制文件或文件的确切名称来安装软件包。比如输入 **yum install /sbin/ifconfig** 就能装 **net-tools**，因为“provides”数据库里有这条信息。

如果我告诉你，用 **pkg(8)** 也能做到类似的事呢？

[pkg-provides](https://github.com/rosorio/pkg-provides) 插件让你直接用 **pkg(8)** 查询某个文件由哪个软件包提供。

它甚至有现成的软件包 **pkg-provides**。下面演示如何安装和配置。先安装 **pkg-provides**。


```sh,label=sh
# pkg search provides
pkg-provides-0.5.0             Pkg plugin for querying which package provides a particular file

# pkg install pkg-provides
Updating FreeBSD repository catalogue...
FreeBSD repository is up to date.
All repositories are up to date.
The following 1 package(s) will be affected (of 0 checked):

New packages to be INSTALLED:
        pkg-provides: 0.5.0 [FreeBSD]

Number of packages to be installed: 1

10 KiB to be downloaded.

Proceed with this action? [y/N]: y
[1/1] Fetching pkg-provides-0.5.0.txz: 100%   10 KiB   9.8kB/s    00:01    
Checking integrity... done (0 conflicting)
[1/1] Installing pkg-provides-0.5.0...
[1/1] Extracting pkg-provides-0.5.0: 100%
Message from pkg-provides-0.5.0:

======================= pkg plugin activation ========================
  In order to use the pkg-provides plugin you need to enable plugins in pkg.
  To do this, uncomment the following lines in /usr/local/etc/pkg.conf file
  and add pkg-provides to the supported plugin list

  PKG_PLUGINS_DIR = "/usr/local/lib/pkg/";
  PKG_ENABLE_PLUGINS = true;
  PLUGINS [ provides ];

  After that run `pkg plugins' to see the plugins handled by pkg`.

  To update the provides database run `pkg provides -u`

  ====================================================================
```


然后配置 **/usr/local/etc/pkg.conf** 文件。

```sh,label=sh
# cat << __EOF__ >> /usr/local/etc/pkg.conf
PKG_PLUGINS_DIR = "/usr/local/lib/pkg/";
PKG_ENABLE_PLUGINS = true;
PLUGINS [ provides ];
__EOF__
```

现在你多了一个新命令 **pkg provides**，如下所示。

```sh,label=sh
# pkg provides
usage: pkg provides [-uf] pattern

A plugin for querying which package provides a particular file

# pkg provides bin/pldd
Provides database not found, please update first.
```

可以用 **-u** 选项更新“provides”数据库。

```sh,label=sh
# pkg provides -u
Fetching provides database: 100%   29 MiB 700.9kB/s    00:43    
Extracting database....success
```

**pkg provides** 插件的用法示例

```sh,label=sh
# pkg provides bin/pldd
Name    : ptools2-0.5
Desc    : Toolset based on Solaris ptools functionality
Repo    : FreeBSD
Filename: /usr/local/bin/pldd

Name    : linux_base-c7-7.4.1708_6
Desc    : Base set of packages needed in Linux mode (Linux CentOS 7.4.1708)
Repo    : FreeBSD
Filename: /compat/linux/usr/bin/pldd

# pkg install /compat/linux/usr/bin/pldd
Updating FreeBSD repository catalogue...
FreeBSD repository is up to date.
All repositories are up to date.
pkg: No packages available to install matching '/compat/linux/usr/bin/pldd' have been found in the repositories
```

例如，虽然输入 **pkg install /compat/linux/usr/bin/pldd** 并不能装上 **linux_base-c7** 软件包，但可以查到哪个软件包包含这个文件。

下次执行 **pkg upgrade** 时，你也会看到 provides 数据库被刷新。

```sh,label=sh
# pkg upgrade
Updating FreeBSD repository catalogue...
Fetching meta.txz: 100%    944 B   0.9kB/s    00:01    
Fetching packagesite.txz: 100%    6 MiB 376.5kB/s    00:18    
Processing entries: 100%
Fetching provides database: 100%   29 MiB 386.3kB/s    01:18    
Extracting database....success
FreeBSD repository update completed. 32542 packages processed.
All repositories are up to date.
Checking integrity... done (0 conflicting)
(...)
```

**pkg provides** 数据库在 **/var/db/pkg** 目录下会占相当可观的空间。

```sh,label=sh
# file /var/db/pkg/* /var/db/pkg/*/* | sort -n
/var/db/pkg/FreeBSD.meta: ASCII text
/var/db/pkg/local.sqlite: SQLite 3.x database, user version 34, last written using SQLite version 3015002
/var/db/pkg/provides: directory
/var/db/pkg/provides/provides.db: ASCII text
/var/db/pkg/repo-FreeBSD.sqlite: SQLite 3.x database, user version 2014, last written using SQLite version 3015002
/var/db/pkg/vuln.xml: XML 1.0 document, UTF-8 Unicode text, with very long lines
```

如果用了 ZFS 压缩（比如 LZ4），它占的空间就没那么大，如下所示。

```sh,label=sh
# du -csm /var/db/pkg/*
1       /var/db/pkg/FreeBSD.meta
32      /var/db/pkg/local.sqlite
72      /var/db/pkg/provides
33      /var/db/pkg/repo-FreeBSD.sqlite
2       /var/db/pkg/vuln.xml
138     total
```


……但如果用的是 UFS，这个将近 600 MB 的数据库可能会让你有点吃惊 :🙂:

```sh,label=sh
# du -csmA /var/db/pkg/*
1       /var/db/pkg/FreeBSD.meta
68      /var/db/pkg/local.sqlite
571     /var/db/pkg/provides
52      /var/db/pkg/repo-FreeBSD.sqlite
6       /var/db/pkg/vuln.xml
694     total
```

## Which {#which}

**pkg provides** 提供的是尚未安装的软件包中文件的信息，而 **pkg which** 则是经典 UNIX **which** 命令在 **pkg(8)** 中的对应物。它显示某个文件属于哪个软件包（或者根本不属于任何软件包）。

```sh,label=sh
# pkg which /boot/modules/drm.ko
/boot/modules/drm.ko was installed by package drm-fbsd11.2-kmod-4.11g20181210

# pkg which /boot/kernel/drm.ko
/boot/kernel/drm.ko was not found in the database
```

### 双管齐下，乐趣加倍 {#双管齐下-乐趣加倍}

有时把两个 **which** 一起用，能更快得到想要的答案。

```sh,label=sh
# which firefox
/usr/local/bin/firefox

# pkg which `which firefox`
/usr/local/bin/firefox was installed by package firefox-64.0.2,1
```

## periodic 定期任务 {#periodic-定期任务}

有时你会看到下面这种情况。

```sh,label=sh
# pkg install parallel
Updating FreeBSD repository catalogue...
FreeBSD repository is up to date.
All repositories are up to date.
pkg: Cannot get an advisory lock on a database, it is locked by another process
```

……可你并没有运行别的 **pkg(8)** 实例，这是怎么回事？看看 **ps(1)** 的输出吧。

```sh,label=sh
# ps ax | grep pkg
 8540  -  S        0:00.00 /bin/sh - /usr/local/etc/periodic/daily/411.pkg-backup
 8551  -  S        0:00.00 /usr/local/sbin/pkg shell .dump
 8555  -  D        0:01.08 /usr/local/sbin/pkg shell .dump
```

原来是 FreeBSD 的 **periodic** 脚本在工作。

想知道是哪些脚本，可以看这里。

```sh,label=sh
# find /etc/periodic /usr/local/etc/periodic -name \*pkg\*
/usr/local/etc/periodic/daily/490.status-pkg-changes
/usr/local/etc/periodic/daily/411.pkg-backup
/usr/local/etc/periodic/security/460.pkg-checksum
/usr/local/etc/periodic/security/410.pkg-audit
/usr/local/etc/periodic/weekly/400.status-pkg
```

如果你觉得这些任务中有不必要的，可以在 **/etc/periodic.conf** 里用下面这些值把它们关掉。

```sh,label=sh
# find /etc/periodic /usr/local/etc/periodic -name \*pkg\* | xargs grep -m 1 -E -o "[a-z_]+_enable" 
/usr/local/etc/periodic/daily/490.status-pkg-changes:daily_status_pkgng_changes_enable
/usr/local/etc/periodic/daily/411.pkg-backup:daily_backup_pkgng_enable
/usr/local/etc/periodic/security/460.pkg-checksum:security_status_pkgchecksum_enable
/usr/local/etc/periodic/security/410.pkg-audit:security_status_pkgaudit_enable
/usr/local/etc/periodic/weekly/400.status-pkg:weekly_status_pkgng_enable
```

例如，要禁止执行 **/usr/local/etc/periodic/daily/490.status-pkg-changes**，需要在 **/etc/periodic.conf** 中添加 **daily_status_pkgng_changes_enable=yes**（译注：原文如此；要禁用该任务，此处应设为 no）。

然后再检查一次 **ps(1)** 输出。

```sh,label=sh
# ps ax | grep pkg
 8574  0  S+       0:00.00 grep --color pkg
```

**periodic** 任务已经结束，现在可以像平常一样安装软件包了。

```sh,label=sh
# pkg install parallel
Updating FreeBSD repository catalogue...
FreeBSD repository is up to date.
All repositories are up to date.
The following 1 package(s) will be affected (of 0 checked):

New packages to be INSTALLED:
        parallel: 20171222

Number of packages to be installed: 1

The process will require 3 MiB more space.
1 MiB to be downloaded.

Proceed with this action? [y/N]: n
#
```


## 统计信息 {#统计信息}

**pkg stats** 能给出已安装软件包的一些统计信息，但想找出哪个软件包最占空间，它就不太有用了。

```sh,label=sh
# pkg stats
Local package database:
        Installed packages: 1081
        Disk space occupied: 9 GiB

Remote package database(s):
        Number of repositories: 1
        Packages available: 32518
        Unique packages: 32518
        Total size of packages: 78 GiB
```

还有 **pkg size** 命令，它只显示软件包占用的空间，不显示包名……没多大用处。

```sh,label=sh
# pkg size | head
10.5MiB
2.06MiB
27.4MiB
2.59MiB
5.17MiB
515KiB
23.2MiB
609KiB
587KiB
127KiB
```

而且 **pkg size** 根本没有手册页。

```sh,label=sh
# man pkg-size
No manual entry for pkg-size
```

你可以用 **pkg info -as**，但它既不排序，又用 KiB/MiB/GiB 等不同单位显示占用空间，很不方便……好在 **sort** 命令的 **-h** 选项能帮上忙。

用下面的别名可以按占用空间给软件包排序。我把输出限制为最大的 20 个，你可以按需要修改。

```sh,label=sh
# alias pkg-size='pkg info -as | sort -k 2 -h | tail -20 | column -t'
# which pkg-size
pkg-size: aliased to pkg info -as | sort -k 2 -h | tail -20 | column -t
# pkg-size
python27-2.7.15          68.2MiB
gtk3-3.22.30_4           68.8MiB
opencollada-1.6.68_1     75.8MiB
py27-ansible-2.7.5       88.6MiB
argyllcms-1.9.2_4        92.4MiB
webkit2-gtk3-2.22.5      92.9MiB
gimp-app-2.10.8_1,1      95.4MiB
python36-3.6.8           104MiB
samba47-4.7.12           145MiB
openjdk8-8.192.26_3      162MiB
boost-libs-1.69.0        163MiB
thunderbird-60.4.0_1     167MiB
firefox-64.0.2,1         174MiB
binutils-2.30_7,1        195MiB
linux_base-c6-6.10       197MiB
gcc6-6.5.0_3             241MiB
chromium-71.0.3578.98_2  251MiB
libreoffice-6.0.7_4      353MiB
virtualbox-ose-5.2.22_2  375MiB
llvm60-6.0.1_5           818MiB
```

## 简写 {#简写}

**pkg(8)** 工具的参数也支持简写。例如不必输入完整的 **pkg autoremove**，只写 **pkg autor** 就能执行。

下面是简写的例子。

```sh,label=sh
# pkg autor
# pkg upg
# pkg inf
```

## 元数据 {#元数据}

![vermaden\_2019-01-16\_21-32-07.png](https://vermaden.wordpress.com/wp-content/uploads/2019/01/vermaden_2019-01-16_21-32-07.png?w=960)

**pkg(8)** 的许多问题都是元数据数据库过旧引起的。遇到任何 **pkg(8)** 问题，首先应像下面这样强制刷新数据库。

```sh,label=sh
# pkg update -f
Updating FreeBSD repository catalogue...
Fetching meta.txz: 100%    944 B   0.9kB/s    00:01    
Fetching packagesite.txz: 100%    6 MiB 352.9kB/s    00:19    
Processing entries: 100%
Fetching provides database: 100%   28 MiB 658.3kB/s    00:44    
Extracting database....success
FreeBSD repository update completed. 31778 packages processed.
All repositories are up to date.
```

顺带一提，这个过程也会刷新“provides”数据库。

## 修复损坏的依赖 {#修复损坏的依赖}

有一阵子，一个涉及有漏洞的 **www/libxul19** 软件包的缺失依赖，把我折磨了好一段时间。

我甚至一度绝望到准备用 **portmaster** 把所有东西重新编译一遍。

我从 **portmaster --check-depends** 命令入手，但在它问是否修复时选了“**n**”，因为那会不必要地降级大量软件包。

```sh,label=sh
# portmaster --check-depends
(...)
Checking dependencies: evince
graphics/evince has a missing dependency: www/libxul19
(...)

>>> Missing package dependencies were detected.
>>> Found 1 issue(s) in total with your package database.

The following packages will be installed:

        Downgrading perl: 5.14.2_3 -> 5.14.2_2
        Downgrading glib: 2.34.3 -> 2.28.8_5
        Downgrading gio-fam-backend: 2.34.3 -> 2.28.8_1
        Downgrading libffi: 3.0.12 -> 3.0.11
        Downgrading gobject-introspection: 1.34.2 -> 0.10.8_3
        Downgrading atk: 2.6.0 -> 2.0.1
        Downgrading gdk-pixbuf2: 2.26.5 -> 2.23.5_3
        Downgrading pango: 1.30.1 -> 1.28.4_1
        Downgrading gtk-update-icon-cache: 2.24.17 -> 2.24.6_1
        Downgrading dbus: 1.6.8 -> 1.4.14_4
        Downgrading gtk: 2.24.17 -> 2.24.6_2
        Downgrading dbus-glib: 0.100.1 -> 0.94
        Installing libxul: 1.9.2.28_1

The installation will require 66 MB more space

38 MB to be downloaded

>>> Try to fix the missing dependencies [y/N]: n
>>> Summary of actions performed:

www/libxul19 dependency failed to be fixed

>>> There are still missing dependencies.
>>> You are advised to try fixing them manually.

>>> Also make sure to check 'pkg updating' for known issues.
```

来看看 **pkg(8)** 显示我们装了哪些软件包。

```sh,label=sh
# pkg info | grep libxul
libxul-10.0.12                 Mozilla runtime package that can be used to bootstrap XUL+XPCOM apps

# pkg info -qoa | grep libxul
www/libxul
```

问题在于我们装的是 **www/libxul**，而不是 **www/libxul19**，所以 **portmaster**（还有别的工具）才会报错。

在引入 **pkg(8)** 之前，只要用 **grep -r** 搜整个 **/var/db/pkg** 目录及其“文件数据库”就行，很容易；现在软件包数据库放在 SQLite 里，事情就复杂多了。用 **pkg shell** 命令可以连上这个数据库。看看能找到什么。

```sh,label=sh
# pkg shell
SQLite version 3.7.13 2012-06-11 02:05:22
Enter ".help" for instructions
Enter SQL statements terminated with a ";"
sqlite> .databases
seq  name             file
---  ---------------  ----------------------------------------------------------
0    main             /var/db/pkg/local.sqlite
sqlite> .tables
categories       licenses         pkg_directories  scripts
deps             mtree            pkg_groups       shlibs
directories      options          pkg_licenses     users
files            packages         pkg_shlibs
groups           pkg_categories   pkg_users
sqlite> .header on
sqlite> .mode column
sqlite> pragma table_info(deps);
cid         name        type        notnull     dflt_value  pk
----------  ----------  ----------  ----------  ----------  ----------
0           origin      TEXT        1                       1
1           name        TEXT        1                       0
2           version     TEXT        1                       0
3           package_id  INTEGER     0                       1
sqlite> .quit
```

现在我们知道，“**deps**” 表大概就是我们要找的东西 ;)。

**pkg shell** 在浏览 SQLite 方面相当有限，所以我直接用 **sqlite3** 命令。所谓有限，是指你不能直接输入 **pkg shell "select * from deps;"** 这样的查询，得先启动 **pkg shell**，再输入语句。

```sh,label=sh
# sqlite3 -column /var/db/pkg/local.sqlite "select * from deps;" | grep libxul
www/libxul19   libxul      1.9.2.28_1  104
```

第二列是 **name**，不妨用它试试。

```sh,label=sh
sqlite3 -header -column /var/db/pkg/local.sqlite "select * from deps where name='libxul';"
origin        name        version     package_id
------------  ----------  ----------  ----------
www/libxul19  libxul      1.9.2.28_1  104
```

现在“有问题”的依赖条目已经找到，稍微改一下，让它与实际安装的软件包状态一致。

```sh,label=sh
# sqlite3 /var/db/pkg/local.sqlite "update deps set origin='www/libxul' where name='libxul';"
# sqlite3 /var/db/pkg/local.sqlite "update deps set version='10.0.12' where name='libxul';"
```

当然，你也可以用“官方”办法，通过 **pkg shell** 命令来操作。

```sh,label=sh
# pkg shell
SQLite version 3.7.13 2012-06-11 02:05:22
Enter ".help" for instructions
Enter SQL statements terminated with a ";"
sqlite> update deps set origin='www/libxul' where name='libxul';
sqlite> update deps set version='10.0.12' where name='libxul';
sqlite> .header on
sqlite> .mode column
sqlite> select * from deps where name='libxul';
origin      name        version     package_id
----------  ----------  ----------  ----------
www/libxul  libxul      10.0.12     104
sqlite> .quit
```

现在 **portmaster** 满意了，不再抱怨缺少依赖。

```sh,label=sh
# portmaster --check-depends
(...)
Checking dependencies: zenity
Checking dependencies: zip
Checking dependencies: zsh
#
```

太棒了！问题解决了 :😉:

……可 **pkg(8)** 早就自带一个能完成同样工作的工具 :🙂:

它叫 **pkg set**，**man pkg-set** 里最有用的两个选项是：


```sh,label=sh
  -n oldname:newname, --change-name oldname:newname
       Change the package name of a given dependency from oldname to newname.
       将指定依赖项的包名从 `oldname` 修改为 `newname`。

(...)

  -o oldorigin:neworigin, --change-origin oldorigin:neworigin
       Change the port origin of a given dependency from oldorigin to neworigin.
       This corresponds to the port directory that the package originated from.
       Typically, this is only needed for upgrading a library or package that
       has MOVED or when the default version of a major port dependency changes.
       (DEPRECATED) Usually this will be explained in /usr/ports/UPDATING.
       Also see pkg-updating(8) and EXAMPLES.
       将指定依赖项的 Port 来源从 oldorigin 修改为 neworigin。
       这对应于该包最初来源的 Port 目录。通常，仅在升级已被 MOVED 的库或包，或者主要 Port 依赖的默认版本发生变化时才需要使用此功能。（已弃用）通常相关说明会在 /usr/ports/UPDATING 中给出。
       另请参见 pkg-updating(8) 和示例。
```


在我们的例子里，可以用 **pkg set -o www/libxul19:www/libxul** 命令。

不确定它能否同样解决问题，因为我还更新了数据库里的版本。

## 更新（UPDATING） {#更新-updating}

如果执行 **pkg upgrade** 时遇到问题，你也应该看看最新版的 **/usr/ports/UPDATING** 文件——比如用 **portsnap fetch update** 更新 Ports 树之后就能拿到。

该文件记录 Ports 中的重要变更（软件包由 Ports 构建而来，所以包的变更也涵盖在内）。

```sh,label=sh
# less /usr/ports/UPDATING

(...)
20180518:
  AFFECTS: users of sysutils/ansible*
  AUTHOR: lifanov@FreeBSD.org

  Ansible ports are now flavored. Package names for Ansible changed
  to include python version. Poudriere and package users don't need
  to do anything.

  To rename an installed package to match the new naming scheme,
  for example, for ansible24, run:

   # pkg set -n ansible24:py27-ansible24

(...)

20180214:
  AFFECTS: users of lang/ruby23
  AUTHOR: swills@FreeBSD.org

  The default ruby version has been updated from 2.3 to 2.4.

  If you compile your own ports you may keep 2.3 as the default version by
  adding the following lines to your /etc/make.conf file:

  #
  # Keep ruby 2.3 as default version
  #
  DEFAULT_VERSIONS+=ruby=2.3

  If you wish to update to the new default version, you need to first stop any
  software that uses ruby. Then, you will need to follow these steps, depending
  upon how you manage your system.

  If you use pkgng, simply upgrade:
  # pkg upgrade

  If you use portmaster, install new ruby, then rebuild all ports that depend
  on ruby:
  # portmaster -o lang/ruby24 lang/ruby23
  # portmaster -R -r ruby-2.4

  If you use portupgrade, install new ruby, then rebuild all ports that depend
  on ruby:

  # pkg delete -f ruby portupgrade
  # make -C /usr/ports/ports-mgmt/portupgrade install clean
  # pkg set -o lang/ruby23:lang/ruby24
  # portupgrade -x ruby-2.4.\* -fr lang/ruby24

(...)
```

**pkg(8)** 框架也提供了对应的工具：**pkg updating** 命令。细节见 **man pkg-updating**。最常见的用法是带 **-d** 参数指定日期，如下所示。

```sh,label=sh
# pkg updating -d 20190101
20190103:
  AFFECTS: users of multimedia/vlc*
  AUTHOR: riggs@FreeBSD.org

  The multimedia/vlc port has been upgraded to 3.0.5, the latest upstream
  release. Subsequently, multimedia/vlc-qt4 and multimedia/vlc3 have been
  retired and removed from the ports tree. Users who previously used
  multimedia/vlc3 might want to switch to multimedia/vlc with the following
  commands:

  # pkg install multimedia/vlc
    or
  # portmaster -o multimedia/vlc multimedia/vlc3
    or
  # portupgrade -o multimedia/vlc multimedia/vlc3
```

你也可以在 [https://www.freshports.org/UPDATING](https://www.freshports.org/UPDATING) 在线查看 **UPDATING**。

## 使用 ZFS 启动环境进行稳健升级 {#使用-zfs-启动环境进行稳健升级}

无论 **pkg upgrade** 出什么问题，都想确保系统照常工作，那就用 *ZFS 启动环境*。不久前我在[波兰 PBUG](https://vermaden.wordpress.com/2018/07/30/zfs-boot-environments-at-pbug/) 和[荷兰 NLUUG](https://vermaden.wordpress.com/2018/11/15/zfs-boot-environments-reloaded-at-nluug-autumn-conference-2018/) 介绍过它的功能，最新的 PDF 演示文稿仍可从 [https://is.gd/BECTL](https://is.gd/BECTL) 下载。

用 **beadm** 命令的操作流程如下。

```sh,label=sh
# beadm create safepoint
Created successfully

# beadm list
BE           Active Mountpoint  Space Created
11.2-RELEASE NR     /            5.7G 2018-12-01 13:09
safepoint    -      -          316.0K 2019-01-16 23:03

# pkg upgrade
```

这样，即使出了任何问题，你仍有一个名为 **safepoint**、可用的完整系统启动环境。

只需重启并（在 FreeBSD loader 中）选择它，就能回到正常工作的系统，就像坐时间机器回到过去一样。

## 查询 {#查询}

也可以用 **pkg query** 命令查找需要的信息。

例如，要“模拟” **pkg info -r pkg-name** 参数（列出依赖 **pkg-name** 的软件包），可以这样写 **pkg query** 命令：

```sh,label=sh
# pkg info -r sqlite3
sqlite3-3.26.0:
        colord-gtk-0.1.26
        py27-sqlite3-2.7.15_7
        freeciv-2.5.10
        colord-1.3.5
        libsoup-2.62.3
        libsoup-gnome-2.62.3
        subversion-1.11.0_1
        nss-3.41_1
        webkit-gtk2-2.4.11_19
        filezilla-3.36.0_1
        epiphany-3.28.5_1
        darktable-2.4.4_3
        aria2-1.34.0_1
        webkit2-gtk3-2.22.5
        qt5-webkit-5.212.0.a2_17
        qt5-sqldrivers-sqlite3-5.12.0
        hugin-2018.0.0_6
        pidgin-2.13.0
        thunderbird-60.4.0_1
        midori-0.7.0
        firefox-64.0.2,1

# pkg query -e '%n = sqlite3' %ro
graphics/colord-gtk
databases/py-sqlite3
games/freeciv
graphics/colord
devel/libsoup
devel/libsoup-gnome
devel/subversion
security/nss
www/webkit-gtk2
ftp/filezilla
www/epiphany
graphics/darktable
www/aria2
www/webkit2-gtk3
www/qt5-webkit
databases/qt5-sqldrivers-sqlite3
graphics/hugin
net-im/pidgin
mail/thunderbird
www/midori
www/firefox
```

想知道每个软件包最初安装的时间，可以用下面这招。

```sh,label=sh
# pkg query "%t %n-%v" \
    | sort -n \
    | while read timestamp pkgname
      do
        echo "$(date -r $timestamp) $pkgname"
      done | ( head; echo; tail )
Fri Jul  7 14:17:29 CEST 2017 libpciaccess-0.13.5
Fri Jul  7 14:17:35 CEST 2017 libedit-3.1.20170329_2,1
Fri Jul  7 14:18:09 CEST 2017 font-util-1.3.1
Fri Jul  7 14:18:10 CEST 2017 xcb-util-0.4.0_2,1
Fri Jul  7 15:26:56 CEST 2017 xcb-util-renderutil-0.3.9_1
Fri Jul  7 15:26:57 CEST 2017 dejavu-2.37
Fri Jul  7 15:27:00 CEST 2017 font-misc-meltho-1.0.3_3
Fri Jul  7 15:27:02 CEST 2017 font-misc-ethiopic-1.0.3_3
Fri Jul  7 15:27:06 CEST 2017 font-bh-ttf-1.0.3_3
Fri Jul  7 15:27:08 CEST 2017 tpm-emulator-0.7.4_2

Sun Jan 13 20:48:01 CET 2019 firefox-64.0.2,1
Sun Jan 13 20:48:01 CET 2019 htop-2.2.0_1
Wed Jan 16 23:08:21 CET 2019 vlc-3.0.6,4
Wed Jan 16 23:08:21 CET 2019 xdg-utils-1.1.3
Wed Jan 16 23:08:25 CET 2019 phonon-qt4-4.10.2
Wed Jan 16 23:08:25 CET 2019 physfs-3.0.1
Wed Jan 16 23:08:25 CET 2019 py27-pyasn1-0.4.5
Wed Jan 16 23:08:26 CET 2019 chromium-71.0.3578.98_2
Wed Jan 16 23:08:26 CET 2019 moreutils-0.63
Wed Jan 16 23:08:26 CET 2019 p5-URI-1.76
```

你也可以列出那些不会被 **pkg autoremove** 删除的软件包，因为它们是直接安装的。

```sh,label=sh
# pkg query -e "%a != 1" "%n" | tail
xmp
xorg
xprintidle
xterm
xxkb
youtube_dl
zenity
zfs-stats
zip
zsh
```

## 罗塞塔石碑 {#罗塞塔石碑}

[FreeBSD Wiki](https://wiki.freebsd.org/PkgPrimer) 页面上也有一些表格，但信息不全。

于是我复制了表格，补上缺失的数据。

下面是旧 **pkg_*** 工具与现在的 **pkg(8)** 框架的对照表（已更新）：

| 功能                | 旧 **pkg_*** 工具                                            | 新 **pkg(8)** 工具                                                                                |
| :----------------- | :--------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| 列出已安装的包           | pkg_info                                                  | pkg info                                                                                       |
| 获取包的基本信息          | pkg_info pkgname-pkgversion                               | pkg info pkgname <br> pkg info category/name <br> pkg info pkgname-pkgversion                  |
| 获取包的详细信息          | N/A                                                       | pkg info -f pkgname <br> pkg info -f category/name <br> pkg info -f pkgname-pkgversion         |
| 列出已安装包中的所有文件      | pkg_info -L pkgname-pkgversion                            | pkg info -l pkgname <br> pkg info -l category/name <br> pkg info -l pkgname-pkgversion         |
| 查找哪个包提供某个文件       | pkg_info -W /path/to/my/file                              | pkg which /path/to/my/file                                                                     |
| 安装本地包             | pkg_add ./localpkg.tbz                                    | pkg add ./localpkg.txz                                                                         |
| 安装远程包             | pkg_add -r mypackage                                      | pkg install mypackage <br> pkg install category/name <br> pkg install pkgname-pkgversion       |
| 搜索远程包             | ls /usr/ports/* | grep mypackage                          | pkg search mypackage <br> pkg search category/name <br> pkg search pkgname-pkgversion          |
| 搜索远程包的详细信息        | make search name=mypackage <br> make search key=mypackage | pkg search -f mypackage <br> pkg search -f category/name <br> pkg search -f pkgname-pkgversion |
| 已安装包的反向依赖         | pkg_info -R pkgname-pkgversion                            | pkg info -r mypackage <br> pkg info -r category/name <br> pkg info -r pkgname-pkgversion       |
| 已安装包的依赖           | pkg_info -r pkgname-pkgversion                            | pkg info -d mypackage <br> pkg info -d category/name <br> pkg info -d pkgname-pkgversion       |
| 删除作为依赖安装的未使用包     | N/A                                                       | pkg autoremove                                                                                 |
| 二进制升级已安装包         | pkg_upgrade (FreeBSD Ports)                               | pkg upgrade                                                                                    |
| 创建远程仓库            | N/A                                                       | pkg repo /directory/with/packages                                                              |
| 操作 jail 中的包       | N/A                                                       | pkg -j                                                                                         |
| 操作 chroot 中的包     | pkg_add -C                                                | pkg -c                                                                                         |
| 使用正则表达式获取已安装包信息   | pkg_info -x                                               | pkg info -x                                                                                    |
| 使用扩展正则表达式获取已安装包信息 | pkg_info -X                                               | pkg info -X                                                                                    |
| 使用通配符获取已安装包信息     | pkg_info                                                  | pkg info -g                                                                                    |
| 检查已知漏洞            | portaudit (FreeBSD Ports)                                 | pkg audit                                                                                      |
| 过期包               | pkg_version -l <                                          | pkg version -l <                                                                               |
| 过期包（安装信息详细）       | pkg_version -Il <                                         | pkg version -Il <                                                                              |
| 与远程仓库对比的过期包       | N/A                                                       | pkg upgrade -n                                                                                 |
| 已安装包统计信息          | N/A                                                       | pkg stat                                                                                       |
| 检查缺失依赖（并修复）       | N/A                                                       | pkg check -d                                                                                   |
| 包来源               | pkg_info -o                                               | pkg info -o                                                                                    |

如果你还知道别的有用的 **pkg(8)** 命令，也请告诉我 🙂






















































