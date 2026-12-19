+++
title = "8.6 使用 DVD 安装软件"
template = "page.html"
weight = 48
date = 2026-06-27T19:49:49+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-8-zhang-ruan-jian-guan-li/di-8.6-jie-shi-yong-dvd-an-zhuang-ruan-jian.md"
nav_key = "book/di-8-zhang-ruan-jian-guan-li/di-8.6-jie-shi-yong-dvd-an-zhuang-ruan-jian"
edit_path = "di-8-zhang-ruan-jian-guan-li/di-8.6-jie-shi-yong-dvd-an-zhuang-ruan-jian.md"
updated = "2026-06-27T19:49:49+08:00"
prev = { title = "8.5 Ports 构建调优", path = "@/book/di-8-zhang-ruan-jian-guan-li/di-8.5-jie-ports-gou-jian-diao-you.md" }
next = { title = "8.7 FreeBSD 镜像站现状", path = "@/book/di-8-zhang-ruan-jian-guan-li/di-8.7-jie-freebsd-jing-xiang-zhan-xian-zhuang.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "8.6 使用 DVD 安装软件\n8.6 使用 DVD 安装软件 { 8 6 使用 dvd 安装软件} 8.6.1 挂载 DVD { 挂载 dvd} 使用 DVD 安装软件前，首先需将 DVD 挂载到系统。挂载方式有两种，分别适用于本地 ISO 文件和物理 DVD 设备。 要挂载现有的文件系统镜像，请使用 为 ISO 文件的指定名称和空闲的单元编号。随后，引用该单元编号将其挂载到现有的挂载点。挂载后，ISO 文件中的文件将显示在挂载点中。 此示例将 FreeBSD 14.2 RELEASE amd64 dvd1.iso 附加到内存设备 /dev/md0 ，随后将该内存设备挂载到 /dist ： 8.6.1.1 直接挂载本地 ISO { 直接挂载本地 iso} 注意， 用于挂载 ISO 格式。 8.6.1.2 直接使用 DVD 设备（如通过虚拟机直接挂载的 ISO 镜像） { 直接使用 dvd 设备 如通过虚拟机直接挂载的 iso 镜像} 观察 ISO 镜像的挂载情况： 可以看到存在 ，大小符合预期。 8.6.1.3 故障排除与未竟事宜 { 故障排除与未竟事宜} 因为 中的路径是固定值，无法修改，所以如果将目录 /dist 改为其他路径，则使用环境变量的方法无效。 8.6.2 使用环境变量直接安装 DVD 软件 { 使用环境变量直接安装 dvd 软件} 让 pkg 使用指定的软件仓库路径安装 Xorg： 要列出 DV\n8.6 使用 DVD 安装软件 {#_8-6-使用-dvd-安装软件}\n8.6.1 挂载 DVD {#挂载-dvd}\n8.6.1.1 直接挂载本地 ISO {#直接挂载本地-iso}\nmdconfig -f /home/ykla/FreeBSD-14.2-RELEASE-amd64-dvd1.iso  # 请替换为实际 ISO 路径，可使用 pwd 查看当前路径\nmkdir -p /dist  # 创建挂载路径，必须是此路径\nmount -t cd9660 /dev/md0 /dist # 不能直接挂载 ISO，会报错 block device required\n8.6.1.2 直接使用 DVD 设备（如通过虚拟机直接挂载的 ISO 镜像） {#直接使用-dvd-设备-如通过虚拟机直接挂载的-iso-镜像}\ngpart show  # 显示系统中所有磁盘分区表信息\nmkdir -p /dist # 创建挂载点\nmount -t cd9660 /dev/cd0 /dist # 挂载 ISO\nls /dist/ # 查看挂载情况\n8.6.1.3 故障排除与未竟事宜 {#故障排除与未竟事宜}\n8.6.2 使用环境变量直接安装 DVD 软件 {#使用环境变量直接安装-dvd-软件}\nenv REPOS_DIR=/dist/packages/repos pkg install xorg\nenv REPOS_DIR=/dist/packages/repos pkg rquery \"%n\"\n8.6.3 更换软件源为 DVD {#更换软件源为-dvd}\n8.6.3.1 创建 DVD 软件源 {#创建-dvd-软件源}\ncp /dist/packages/repos/FreeBSD_install_cdrom.conf /etc/pkg/\n8.6.3.2 测试安装 {#测试安装}\npkg install xorg\n8.6.4 弹出 DVD 并释放资源 {#弹出-dvd-并释放资源}\numount /dist\nmdconfig -d -u 0\n8.6.5 参考文献 {#参考文献}\n8.6.6 课后习题 {#课后习题}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 8.6 使用 DVD 安装软件 {#_8-6-使用-dvd-安装软件}

## 8.6.1 挂载 DVD {#挂载-dvd}

使用 DVD 安装软件前，首先需将 DVD 挂载到系统。挂载方式有两种，分别适用于本地 ISO 文件和物理 DVD 设备。

要挂载现有的文件系统镜像，请使用 `mdconfig` 为 ISO 文件的指定名称和空闲的单元编号。随后，引用该单元编号将其挂载到现有的挂载点。挂载后，ISO 文件中的文件将显示在挂载点中。

```sh,label=sh
DVD 安装软件流程

  ISO 文件
      │
      │ mdconfig
      ▼
  /dev/md0
      │
      │ mount -t cd9660
      ▼
  /dist（挂载点）
      │
      │ pkg install
      ▼
  软件安装完成（离线）
```

此示例将 **FreeBSD-14.2-RELEASE-amd64-dvd1.iso** 附加到内存设备 **/dev/md0**，随后将该内存设备挂载到 **/dist**：

### 8.6.1.1 直接挂载本地 ISO {#直接挂载本地-iso}

```sh,label=sh
# mdconfig -f /home/ykla/FreeBSD-14.2-RELEASE-amd64-dvd1.iso  # 请替换为实际 ISO 路径，可使用 pwd 查看当前路径
md0
# mkdir -p /dist  # 创建挂载路径，必须是此路径
# mount -t cd9660 /dev/md0 /dist # 不能直接挂载 ISO，会报错 block device required
```

注意，`-t cd9660` 用于挂载 ISO 格式。

### 8.6.1.2 直接使用 DVD 设备（如通过虚拟机直接挂载的 ISO 镜像） {#直接使用-dvd-设备-如通过虚拟机直接挂载的-iso-镜像}

观察 ISO 镜像的挂载情况：

```sh,label=sh
# gpart show  # 显示系统中所有磁盘分区表信息

……省略无用磁盘……

=>      9  2356635  cd0  MBR  (4.5G)
        9  2356635       - free -  (4.5G)
```

可以看到存在 `cd0`，大小符合预期。

```sh,label=sh
# mkdir -p /dist # 创建挂载点
# mount -t cd9660 /dev/cd0 /dist # 挂载 ISO
# ls /dist/ # 查看挂载情况
.cshrc		bin		lib		net		root		var
.profile	boot		libexec		packages	sbin
.rr_moved	dev		media		proc		tmp
COPYRIGHT	etc		mnt		rescue		usr
```

### 8.6.1.3 故障排除与未竟事宜 {#故障排除与未竟事宜}

因为 `packages/repos/FreeBSD_install_cdrom.conf` 中的路径是固定值，无法修改，所以如果将目录 **/dist** 改为其他路径，则使用环境变量的方法无效。

## 8.6.2 使用环境变量直接安装 DVD 软件 {#使用环境变量直接安装-dvd-软件}

让 pkg 使用指定的软件仓库路径安装 Xorg：

```sh,label=sh
# env REPOS_DIR=/dist/packages/repos pkg install xorg
Updating FreeBSD_install_cdrom repository catalogue...
FreeBSD_install_cdrom repository is up to date.
All repositories are up to date.
Checking integrity... done (0 conflicting)
The following 1 package(s) will be affected (of 0 checked):

New packages to be INSTALLED:
	xorg: 7.7_3

Number of packages to be installed: 1

Proceed with this action? [y/N]:
```

要列出 DVD 中的可用软件：

```sh,label=sh
# env REPOS_DIR=/dist/packages/repos pkg rquery "%n"
```

## 8.6.3 更换软件源为 DVD {#更换软件源为-dvd}

### 8.6.3.1 创建 DVD 软件源 {#创建-dvd-软件源}

将 `FreeBSD_install_cdrom.conf` 复制到 **/etc/pkg/** 目录下：

```sh,label=sh
# cp /dist/packages/repos/FreeBSD_install_cdrom.conf /etc/pkg/
```

### 8.6.3.2 测试安装 {#测试安装}

安装 Xorg 图形系统：

```sh,label=sh
# pkg install xorg
Updating FreeBSD_install_cdrom repository catalogue...
FreeBSD_install_cdrom repository is up to date.
All repositories are up to date.
Checking integrity... done (0 conflicting)
The following 1 package(s) will be affected (of 0 checked):

New packages to be INSTALLED:
	xorg: 7.7_3

Number of packages to be installed: 1

Proceed with this action? [y/N]:
```

## 8.6.4 弹出 DVD 并释放资源 {#弹出-dvd-并释放资源}

当不再使用内存磁盘时，应将其资源释放回系统。首先，卸载文件系统，随后使用 `mdconfig` 从系统中分离磁盘并释放其资源。继续此示例：

```sh,label=sh
# umount /dist
# mdconfig -d -u 0
```

要确定是否仍有内存磁盘附加到系统，请输入 `mdconfig -l` 命令。

## 8.6.5 参考文献 {#参考文献}

- FreeBSD Project. HOWTO: Install binary package without internet access[EB/OL]. [2026-03-25]. <https://forums.freebsd.org/threads/howto-install-binary-package-without-internet-acces.60723/>. 无网络环境下通过 DVD 安装二进制包的方法。
- FreeBSD Project. pkg(8) -- package manager[EB/OL]. [2026-04-17]. <https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8>. FreeBSD 包管理器手册页。

## 8.6.6 课后习题 {#课后习题}

1. 阅读 `bsdconfig` 的源代码，定位 `No pkg(8) database found!` 错误的原因，并尝试修复该问题使其能够正常利用 DVD 安装软件。

2. 分析 DVD 安装方式中路径被硬编码为 **/dist** 的设计，重构这一机制使其支持自定义路径。

3. 修改 pkg 的仓库配置机制，使其支持从本地文件系统的任意目录作为软件源，并验证其在离线环境中的可用性。
