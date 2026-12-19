+++
title = "FreeBSD 上的 ZFS 日志压缩"
template = "page.html"
weight = 49
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/zfs-log.md"
nav_key = "articles/2025-01/zfs-log"
edit_path = "2025-01/zfs-log.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "FreeBSD 并没有死，别听信那些夸张的说法", path = "@/articles/2025-01/report.md" }
next = { title = "为 FreeBSD 发声：FOSDEM 2025 参会报告", path = "@/articles/2025-01/fosd.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 166, 257]
critical_text = "FreeBSD 上的 ZFS 日志压缩\nFreeBSD 上的 ZFS 日志压缩 { freebsd 上的 zfs 日志压缩} 原文：ZFS Log Compression on FreeBSD 2025 4 16 系统日志是重要的信息来源，记录着系统运行期间发生的事件。FreeBSD 默认的日志系统名为 syslog，它按主题把日志写成 下的不同文件。最常见的事件，以及那些不属于任何其他类别的事件，都写入 。 日志轮转 { 日志轮转} 随着时间推移，日志不断增长，由守护进程 负责轮转。轮转时， 会新建一个日志文件，重命名旧文件并顺便压缩，以节省空间。默认的命名规则是按文件的新旧程度加一个数字（或把数字增大）。例如，当前的日志文件会加上扩展名 ，旧的 文件则重命名为 。超过 的日志文件会当作最旧的日志删除。有两个配置文件控制日志的大小上限、日志总数、其他轮转规则以及一般的日志记录方式： 和 。 ZFS 数据压缩 { zfs 数据压缩} OpenZFS 提供了一些强大而高效的压缩算法，可以实时压缩数据集中的数据。每当系统写入日志文件时，ZFS 先在主内存中压缩，再写入底层存储。再次读取文件时，ZFS 会透明地解压所请求的数据，以未压缩的形式交给应用程序。由于所有压缩步骤都由文件系统自动完成，这在压缩率和便捷性两方面都带来了巨大好处。传统的 syslog 压缩仍然是对文件先压缩、再解压。要访问旧日志文件的内容时，用户得先用 之\nFreeBSD 上的 ZFS 日志压缩 {#freebsd-上的-zfs-日志压缩}\n日志轮转 {#日志轮转}\nZFS 数据压缩 {#zfs-数据压缩}\n配置 `newsyslog` {#配置-newsyslog}\n修改 syslog 的轮转命名方案 {#修改-syslog-的轮转命名方案}\nRotate log files every hour, if necessary.\nRotate log files every hour, if necessary.\n应用更改 {#应用更改}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 上的 ZFS 日志压缩 {#freebsd-上的-zfs-日志压缩}

- 原文：[ZFS Log Compression on FreeBSD](https://freebsdfoundation.org/blog/zfs-log-compression-on-freebsd/)
- 2025-4-16

系统日志是重要的信息来源，记录着系统运行期间发生的事件。FreeBSD 默认的日志系统名为 syslog，它按主题把日志写成 `/var/log/` 下的不同文件。最常见的事件，以及那些不属于任何其他类别的事件，都写入 `/var/log/messages`。

## 日志轮转 {#日志轮转}

随着时间推移，日志不断增长，由守护进程 `newsyslog` 负责轮转。轮转时，`newsyslog` 会新建一个日志文件，重命名旧文件并顺便压缩，以节省空间。默认的命名规则是按文件的新旧程度加一个数字（或把数字增大）。例如，当前的日志文件会加上扩展名 `.1`，旧的 `.1` 文件则重命名为 `.2`。超过 `.7` 的日志文件会当作最旧的日志删除。有两个配置文件控制日志的大小上限、日志总数、其他轮转规则以及一般的日志记录方式：`/etc/newsyslog.conf` 和 `syslog.conf`。

## ZFS 数据压缩 {#zfs-数据压缩}

OpenZFS 提供了一些强大而高效的压缩算法，可以实时压缩数据集中的数据。每当系统写入日志文件时，ZFS 先在主内存中压缩，再写入底层存储。再次读取文件时，ZFS 会透明地解压所请求的数据，以未压缩的形式交给应用程序。由于所有压缩步骤都由文件系统自动完成，这在压缩率和便捷性两方面都带来了巨大好处。传统的 syslog 压缩仍然是对文件先压缩、再解压。要访问旧日志文件的内容时，用户得先用 `bzcat` 之类的程序解压或查看。ZFS 还能提供更高的压缩率，这也是让 ZFS 一并接管 syslog 压缩的合理理由。

## 配置 `newsyslog` {#配置-newsyslog}

根文件系统位于 ZFS 上时，`/var/log` 单独位于一个数据集。运行以下命令查看当前使用的压缩算法：

```sh,label=sh
zfs get compression zroot/var/log
```

这里沿用 FreeBSD 安装器默认的存储池名称（`zroot`）。如果 `zpool list -Ho name` 返回的名称不同，请相应修改示例中的名称。如果输出为 `off`，就把它设为 [`zfsprops`](https://man.freebsd.org/cgi/man.cgi?query=zfsprops) 手册页中列出的某种可用压缩算法。`lz4` 或 `zstd` 都是不错的起点：

```sh,label=sh
zfs set compression=zstd zroot/var/log
```

请注意，ZFS 只压缩新写入的数据，不会压缩数据集中已有的文件。接下来我们改几处配置，禁用 newsyslog 自带的压缩。FreeBSD 在 [`newsyslog.conf(5)`](https://man.freebsd.org/cgi/man.cgi?query=newsyslog.conf) 中说明了 `/etc/newsyslog.conf` 各字段的含义。配置文件最后一列（标志位）指定轮转日志时要应用的压缩算法。既然我们想让 ZFS 负责压缩，就把相关日志条目这一列中的 `J` 标志删掉。修改完成后，保存并退出 `newsyslog.conf`。

## 修改 syslog 的轮转命名方案 {#修改-syslog-的轮转命名方案}

这一步不是必须的，但能让你一眼看出某份轮转日志对应的时间段。前面说过，旧日志文件的扩展名会从 `.1` 递增到 `.7`。想找某个特定日期的旧日志，可能得把这些旧文件逐个打开，十分麻烦。直接把轮转日期放进文件名不是更方便吗？例如，`messages.20240914T210000` 表示 `messages` 文件最后一次轮转是在 2024 年 9 月 14 日 21:00:00。当然，这种格式是可配置的，具体说明见 `newsyslog` 的 `-t` 参数。

编辑 `/etc/crontab`，就能把这种命名方式用到每个新创建的日志文件上。找到下面这样上方带注释的行：

```ini,label=ini
# Rotate log files every hour, if necessary.
0       *       *       *       *       root    newsyslog
```

修改为如下内容：

```ini,label=ini
# Rotate log files every hour, if necessary.
0       *       *       *       *       root    newsyslog -t DEFAULT
```

保存并退出。

## 应用更改 {#应用更改}

要让这些更改生效，请重启 `newsyslog` 和 `syslog` 两个守护进程：

```sh,label=sh
service newsyslog restart
service syslogd restart
```

（译注：原文此处第一条命令写作 `newslog`，应为 `newsyslog`。）

现在，`/var/log` 中的日志文件对 ZFS 来说都是未压缩的。日志轮转照常进行，但旧日志不再由 `newsyslog` 压缩。要查看 ZFS 压缩省下了多少空间，可运行以下命令：

```sh,label=sh
zfs get refcompressratio zroot/var/log
```

下面是某个几周前进行了此更改的系统输出结果：

```sh,label=sh
NAME           PROPERTY          VALUE     SOURCE
zroot/var/log  refcompressratio  40.60x    -
```

这意味着日志文件只有原始未压缩大小的 1/40。ZFS 还通过属性提供未压缩前的原始大小信息：

```sh,label=sh
zfs get used,logicalreferenced zroot/var/log
NAME           PROPERTY           VALUE   SOURCE
zroot/var/log  used               2.28M   -
zroot/var/log  logicalreferenced  91.0M   -
```

改动虽小，节省的空间却相当可观。今后轮转出的新日志文件也会采用新的命名方案。想进一步了解 FreeBSD 的日志系统，可阅读手册中的 [《配置系统日志》](https://docs.freebsd.org/en/books/handbook/config/#configtuning-syslog) 一章。

改动虽小且不多，我们还是为你准备了一个 Ansible playbook，把整套操作自动化 😊 [点击这里查看](https://github.com/FreeBSDFoundation/blog/tree/main/zfs-log-compression-on-freebsd)。
