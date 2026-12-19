+++
title = "FreeBSD Periodic 系统简介"
template = "page.html"
weight = 39
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/Periodic.md"
nav_key = "articles/2025-01/Periodic"
edit_path = "2025-01/Periodic.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "Mark Johnston 的 BSDCan 2025 旅行报告", path = "@/articles/2025-01/Mark.md" }
next = { title = "如何安装和配置 Galene 视频会议服务器", path = "@/articles/2025-01/Video-Meeting.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD Periodic 系统简介\nFreeBSD Periodic 系统简介 { freebsd periodic 系统简介} 原文：An Introduction to FreeBSD’s Periodic System 2025 年 7 月 8 日 作者：Benedict Reuschling FreeBSD 的 periodic 实用程序是一个内置系统，用于以 shell 脚本的形式安排和运行定期（每日、每周、每月）维护任务。这些任务包括系统健康检查、安全审计和清理工作。借助 periodic 的模块化结构，自定义任务也能集成到现有框架中。 本文将介绍如何使用系统提供的 periodic 脚本，以及如何集成我们自己的脚本。 periodic 脚本的位置 { periodic 脚本的位置} 以下目录包含计划通过 periodic 系统运行的脚本： 、 、 ：应在特定周期运行的脚本（例如每周一次）。 ：与安全相关的检查，例如已启用的防火墙或登录失败情况。 、 ：第三方脚本，通常来自 Ports 或包，也按时间运行。例如，轮转 nginx 日志文件或备份 pkg 文件。 ：来自第三方的安全检查脚本，例如运行 的脚本。 调度本身通过 中的以下三行实现： 要配置 periodic 系统本身以及应运行的脚本，FreeBSD 提供了单独的配置文件 。默认情况下，该文件是空的，甚至根本不存在。 目录提供了一个带有详细注释的示\nFreeBSD Periodic 系统简介 {#freebsd-periodic-系统简介}\nperiodic 脚本的位置 {#periodic-脚本的位置}\n添加自定义 periodic 脚本 {#添加自定义-periodic-脚本}\n总结 {#总结}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD Periodic 系统简介 {#freebsd-periodic-系统简介}

- 原文：[An Introduction to FreeBSD’s Periodic System](https://freebsdfoundation.org/blog/an-introduction-to-freebsds-periodic-system/)
- 2025 年 7 月 8 日
- 作者：Benedict Reuschling

FreeBSD 的 periodic 实用程序是一个内置系统，用于以 shell 脚本的形式安排和运行定期（每日、每周、每月）维护任务。这些任务包括系统健康检查、安全审计和清理工作。借助 periodic 的模块化结构，自定义任务也能集成到现有框架中。

本文将介绍如何使用系统提供的 periodic 脚本，以及如何集成我们自己的脚本。

## periodic 脚本的位置 {#periodic-脚本的位置}

以下目录包含计划通过 periodic 系统运行的脚本：

- `/etc/periodic/daily`、`/etc/periodic/weekly`、`/etc/periodic/monthly`：应在特定周期运行的脚本（例如每周一次）。
- `/etc/periodic/security`：与安全相关的检查，例如已启用的防火墙或登录失败情况。
- `/usr/local/etc/periodic/daily`、`/usr/local/etc/periodic/weekly`：第三方脚本，通常来自 Ports 或包，也按时间运行。例如，轮转 nginx 日志文件或备份 pkg 文件。
- `/usr/local/etc/periodic/security`：来自第三方的安全检查脚本，例如运行 `pkg audit` 的脚本。

调度本身通过 `/etc/crontab` 中的以下三行实现：

```
1       3       *       *       *       root    periodic daily
15      4       *       *       6       root    periodic weekly
30      5       1       *       *       root    periodic monthly
```

要配置 periodic 系统本身以及应运行的脚本，FreeBSD 提供了单独的配置文件 `/etc/periodic.conf`。默认情况下，该文件是空的，甚至根本不存在。`/etc/defaults/` 目录提供了一个带有详细注释的示例文件。更多信息可参考手册页 [periodic.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=periodic.conf)。

例如，要启用对 `/etc/passwd` 和 `/etc/group` 文件的每日备份（对应脚本 `/etc/periodic/200.backup-passwd`），在 `/etc/periodic.conf` 中添加如下行：

```ini,label=ini
daily_backup_passwd_enable="YES"
```

不需要提供前缀数字（示例中为 `200`）。同一类别（这里为 daily）中有多个脚本被调用时，这个数字决定它们的运行顺序。在这个文件中逐行列出所有需要运行的脚本。

这些脚本执行时，产生的输出会以邮件形式发送给系统管理员账号（root）。若要将输出重定向到 `/var/log` 中的文件，可分别为 `daily`、`weekly` 和 `monthly` 脚本添加以下行：

```ini,label=ini
daily_output=/var/log/daily.log
weekly_output=/var/log/weekly.log
monthly_output=/var/log/monthly.log
```

文件名可以任意选择，只要不与已有日志文件重名即可。这样一来，这些日志文件变得过大时就会轮转。`/etc/newsyslog.conf` 中的相应条目会负责上述三个文件的轮转。

## 添加自定义 periodic 脚本 {#添加自定义-periodic-脚本}

下面的自定义脚本检查系统中是否有 ZFS 池的容量达到 80%。一旦达到阈值，它就会输出一条警告，给出超过阈值的当前容量数值及对应的池名称：

```sh,label=sh
#!/bin/sh

if [ -r /etc/defaults/periodic.conf ]
then
  . /etc/defaults/periodic.conf
  source_periodic_confs
fi

: ${zfs_pool_usage_enable:="YES"}
: ${zfs_pool_usage_threshold:=80}

[ "$zfs_pool_usage_enable" = "YES" ] || exit 0

echo ""
echo "Checking ZFS pool usage (threshold: ${zfs_pool_usage_threshold}%)..."

zpool list -H -o name,capacity | while read -r pool usage; do
    percent=${usage%%%}  # 移除 '%' 符号
    if [ "${percent}" -ge "${zfs_pool_usage_threshold}" ]; then
        echo "WARNING: ZFS pool '${pool}' is ${percent}% full!"
    else
        echo "OK: ZFS pool '${pool}' is below capacity threshold (${percent}%)."
    fi
done

exit 0
```

接下来提权，把脚本设为可执行：

```sh,label=sh
chmod +x /etc/periodic/daily/405.zfs_pool_usage
```

在全局配置文件 `/etc/periodic.conf` 中启用该脚本，并将阈值降低到 75%：

```ini,label=ini
daily_show_success="YES"
zfs_pool_usage_enable="YES"
zfs_pool_usage_threshold="75"
```

如果没有 `zfs_pool_usage_threshold` 这一行，脚本会使用内置默认值 80%。`daily_show_success` 用于在日志文件中查看脚本输出。如果在测试中将其设为 `NO`，你将看不到任何日志输出，而手动执行脚本则一切正常——这会让人大伤脑筋。

要测试脚本，以 root 权限运行：

```sh,label=sh
periodic daily
```

该命令会遍历每个 daily 脚本以确定哪些需要运行（因为我们在配置中要求它这样做）。这可能需要一段时间。完成后，你会在 `/var/log/daily.log` 文件末尾看到新的输出行。

以下是我某台机器上的示例输出：

```sh,label=sh
Checking ZFS pool usage (threshold: 75%)...
OK: ZFS pool 'data' is below capacity threshold (6%).
OK: ZFS pool 'zroot' is below capacity threshold (27%).
```

编写自定义脚本的建议：

- 确保脚本运行时间不过长
- 使用正确的退出码（成功为 0，失败为非零）
- 减少输出内容，仅保留必要信息，避免日志过快增长
- 脚本以非交互方式运行，不要等待用户输入或执行需要交互的命令
- 添加错误处理以捕获异常情况并提示，不要让脚本静默失败
- 通过手动调用和 periodic 调用分别测试脚本

## 总结 {#总结}

掌握这些技巧后，你可以向系统添加各种有用的任务。查看上文列出的目录，了解已有功能，避免重复造轮子。此外，安装 Port 软件包时，不妨看看 `/usr/local/etc/periodic` 下有没有它提供的 periodic 脚本。这些脚本的存在自有道理，能很好地融入你现有的定时任务。
