+++
title = "升级"
template = "page.html"
weight = 94
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/Upgrading.md"
nav_key = "dragonflybsd/handbook/Upgrading"
edit_path = "handbook/Upgrading.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "DragonFly BSD 快速入门", path = "@/dragonflybsd/handbook/environmentquickstart.md" }
next = { title = "配置 DragonFly 内核", path = "@/dragonflybsd/handbook/ConfigureKernel.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "升级\n升级 { 升级} 更新系统 { 更新系统} 支持的方法 { 支持的方法} 升级 DragonFly BSD 唯一 受支持 的方法是从源代码构建。受支持的升级过程包括从 上一个发行版 升级到 最新发行版 。 获取源代码 { 获取源代码} 中有一个 Makefile，可以简化获取源码树的工作；需要以 root 运行： 这会把源码树检出（下载）到 ，并切换到 master 分支。对于稳定分支，需要用以下命令检出（记得把 DragonFly RELEASE X X 替换为所需发行版对应的分支名）。 要查看可用的远程分支： 系统的前沿（开发主干）版本是“master”。 构建与升级过程 { 构建与升级过程} 构建过程需要一些时间，以构建所有用户态程序与 DragonFly BSD 内核。构建完成后，其余步骤通常很快。此过程不会更改 中的任何配置文件。更多细节见 build(7) 手册页。 如果计算机无法启动新内核，你始终可以在 loader 菜单中选择“Boot DragonFly using kernel.old”，从而加载旧内核而不是新内核。 并非必需，但通常是个好主意（这里戴上我的系统管理员帽子），只是为了确保在任何 译者注： 原文该句在此处截断，译文保留截断状态。 重启之后，如果你构建的是相对于当前发行版的重大版本变更，可能需要完整升级软件包，方法如下。通常最好之后再重启一次，并确认\n升级 {#升级}\n更新系统 {#更新系统}\n支持的方法 {#支持的方法}\n获取源代码 {#获取源代码}\ncd /usr\nmake src-create\ncd /usr/src\ngit pull\ngit branch -r\n构建与升级过程 {#构建与升级过程}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 升级 {#升级}

## 更新系统 {#更新系统}

### 支持的方法 {#支持的方法}

升级 DragonFly BSD 唯一**受支持**的方法是从源代码构建。受支持的升级过程包括从*上一个发行版*升级到*最新发行版*。

### 获取源代码 {#获取源代码}

`/usr` 中有一个 Makefile，可以简化获取源码树的工作；需要以 root 运行：

```sh,label=sh
# cd /usr
# make src-create
[...]
```

这会把源码树检出（下载）到 `/usr/src`，并切换到 master 分支。对于稳定分支，需要用以下命令检出（记得把 *DragonFly_RELEASE_X_X* 替换为所需发行版对应的分支名）。

```sh,label=sh
$ cd /usr/src
$ git checkout DragonFly_RELEASE_X_X
```

要查看可用的远程分支：

```sh,label=sh
# cd /usr/src
# git pull
# git branch -r
```

系统的前沿（开发主干）版本是“master”。

### 构建与升级过程 {#构建与升级过程}

构建过程需要一些时间，以构建所有用户态程序与 DragonFly BSD 内核。构建完成后，其余步骤通常很快。此过程不会更改 `/etc` 中的任何配置文件。更多细节见 [build(7)](https://leaf.dragonflybsd.org/cgi/web-man?command=build&section=7) 手册页。

```sh,label=sh
$ cd /usr/src
$ make build-all
$ make install-all
$ sync
$ reboot
```

如果计算机无法启动新内核，你始终可以在 loader 菜单中选择“Boot DragonFly using kernel.old”，从而加载旧内核而不是新内核。`sync` 并非必需，但通常是个好主意（这里戴上我的系统管理员帽子），只是为了确保在任何

> **译者注：** 原文该句在此处截断，译文保留截断状态。

重启之后，如果你构建的是相对于当前发行版的重大版本变更，可能需要完整升级软件包，方法如下。通常最好之后再重启一次，并确认一切按预期工作。做重大版本变更时，`pkg upgrade` 操作可能需要下载所有软件包，因此这取决于你的网络速度。

```sh,label=sh
$ pkg upgrade -f
$ sync
$ reboot
```

更多升级说明可在源码树的 `/usr/src/UPDATING` 中找到，也可以[在线查看](http://gitweb.dragonflybsd.org/dragonfly.git/blob_plain/master:/UPDATING)。
