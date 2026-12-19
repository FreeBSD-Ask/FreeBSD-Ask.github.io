+++
title = "如何使用 Git 镜像 DragonFly"
template = "page.html"
weight = 86
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/How_to_mirror_DragonFly_with_Git.md"
nav_key = "dragonflybsd/howtos/How_to_mirror_DragonFly_with_Git"
edit_path = "howtos/How_to_mirror_DragonFly_with_Git.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "如何在 DragonFly 上搭建桌面", path = "@/dragonflybsd/how_to_get_to_the_desktop.md" }
next = { title = "面向 Microsoft Windows、Linux、BSD 与 Mac OS X 客户端的实时备份服务器", path = "@/dragonflybsd/real_time_backup_server_for_microsoft_windows__44___linux__44___bsd_and_mac_os_x_clients.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何使用 Git 镜像 DragonFly\n如何使用 Git 镜像 DragonFly { 如何使用 git 镜像 dragonfly} 本指南概述运行 DragonFlyBSD git 镜像的基础知识。你应对 git 有一定了解。 选择目录 { 选择目录} 我倾向于选择 ，其他常见位置包括 、 或 。位置不重要，找一个符合你偏好或操作系统建议的地方，但确保有若干 GB 空闲空间（截至 2009 年）。最好使用顶层 文件夹，这样可以在层级中镜像多个 DragonFly 子项目。这是运行 脚本的前提（稍后详述）。 这是我的配置： /srv/git /dragonfly.git /update repo.git /df webtool run supervise 如你所见， 没有“.git”扩展名，这是因为 update repo 脚本镜像 ，而我不想镜像 ，因为它没有 origin。 与 文件是由 创建的特殊文件。Daemon tools（以及许多类似工具）能让 git daemon 保持运行，但对运行 git 镜像并非必需。 克隆 DragonFly 源代码 { 克隆 dragonfly 源代码} 创建运行 git 镜像的 git 用户后（我使用 ，它随 Debian 下的 git 包提供），以该用户登录并执行检出。要查找合适的克隆源 git 服务器（ ），请查看镜像列表。该账户应是系统用户，不需要主目录或有效 shell。\n如何使用 Git 镜像 DragonFly {#如何使用-git-镜像-dragonfly}\n选择目录 {#选择目录}\n克隆 DragonFly 源代码 {#克隆-dragonfly-源代码}\n设置 update-repo 脚本 {#设置-update-repo-脚本}\n添加到 crontab {#添加到-crontab}\n启动 git-daemon {#启动-git-daemon}\nLinux 用户注意事项 {#linux-用户注意事项}\ncrontab 示例 {#crontab-示例}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何使用 Git 镜像 DragonFly {#如何使用-git-镜像-dragonfly}

本指南概述运行 DragonFlyBSD git 镜像的基础知识。你应对 git 有一定了解。

## 选择目录 {#选择目录}

我倾向于选择 `/srv/git`，其他常见位置包括 `/usr/local/git`、`/home/git` 或 `/var/lib/git`。位置不重要，找一个符合你偏好或操作系统建议的地方，但确保有若干 GB 空闲空间（截至 2009 年）。最好使用顶层 `git` 文件夹，这样可以在层级中镜像多个 DragonFly 子项目。这是运行 `update-repo` 脚本的前提（稍后详述）。

这是我的配置：

/srv/git
        /dragonfly.git
        /update-repo.git
        /df-webtool
        run
        supervise

如你所见，`df-webtool` 没有“.git”扩展名，这是因为 update-repo 脚本镜像 `/srv/git/*.git`，而我不想镜像 `df-webtool`，因为它没有 origin。`run` 与 `supervise` 文件是由 `daemon-tools` 创建的特殊文件。Daemon-tools（以及许多类似工具）能让 git-daemon 保持运行，但对运行 git 镜像并非必需。

## 克隆 DragonFly 源代码 {#克隆-dragonfly-源代码}

创建运行 git 镜像的 git 用户后（我使用 `gitlog`，它随 Debian 下的 git 包提供），以该用户登录并执行检出。要查找合适的克隆源 git 服务器（`$MASTER_GIT_SERVER`），请查看[镜像列表](https://www.dragonflybsd.org/mirrors/)。该账户应是系统用户，不需要主目录或有效 shell。

**注意：** 必须使用支持 `clone --mirror` 的 git 版本。

    # REPODIR=/srv/git
    # cd $REPODIR && git clone --mirror $MASTER_GIT_SERVER

确保以 git 用户身份执行。

## 设置 update-repo 脚本 {#设置-update-repo-脚本}

    # cd $REPODIR && git clone git://leaf.dragonflybsd.org/~corecode/update-repo.git

你可能想用 root 或其他用户运行，这样 git 用户就没有权限修改 update-repo 脚本。

以运行 git daemon 的用户运行：

    # repodir=/srv/git /srv/git/update-repo.git/update-git.sh

如果失败，需要诊断并修复问题后才能继续。可以随时向社区寻求帮助或建议。

## 添加到 crontab {#添加到-crontab}

每 20 分钟运行：

    0,20,40 * * * * repodir=/srv/git /srv/git/update-repo.git/update-git.sh

确保转发 git 用户的邮件，以便发现潜在问题。通常在 `/etc/aliases` 中完成。

## 启动 git-daemon {#启动-git-daemon}

包管理器应提供启动脚本，也可以使用 daemon-tools 之类的服务工具。以下是示例 run 文件：

    #!/bin/sh
    exec setuidgid gitlog git-daemon --export-all --verbose --base-path=/srv/git /srv/git

## Linux 用户注意事项 {#linux-用户注意事项}

update-repo 脚本使用 lockf(1)；我创建了一个也支持 Linux 的版本（使用 flock(1)）：`git://koan.bondconsult.net/update-repo.git`。

### crontab 示例 {#crontab-示例}

    0,20,40 * * * * repodir=/srv/git locktype=flock /srv/git/update-repo.git/update-git.sh
