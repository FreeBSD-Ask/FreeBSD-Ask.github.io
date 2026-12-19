+++
title = "配置与调优"
template = "page.html"
weight = 96
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/Configuration.md"
nav_key = "dragonflybsd/handbook/Configuration"
edit_path = "handbook/Configuration.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "配置 DragonFly 内核", path = "@/dragonflybsd/handbook/ConfigureKernel.md" }
next = { title = "机器设置示例", path = "@/dragonflybsd/handbook/SpecificMachineConfig.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "配置与调优\n配置与调优 { 配置与调优} 最初由 Chern Lee 编写；基于 Mike Smith 的教程，以及 Matt Dillon 编写的 tuning(7)。 译者注： 原文在网卡示例中把 误写为 ，在虚拟主机示例中把 误写为 ，并把 误写为 ；译文保留原文写法，正确值分别见上下文。 概要 { 概要} DragonFly 较重要的方面之一是系统配置。正确的配置有助于避免麻烦，并确保系统在负载条件下平稳运行。本章将介绍 DragonFly 配置的许多内容，包括一些可用于调优 DragonFly 系统的参数。 阅读本章后，你将了解： 如何高效地使用文件系统与交换分区。 配置与 启动系统的基础知识。 如何配置并测试网卡。 如何在网络设备上配置虚拟主机。 如何使用 中的各种配置文件。 如何使用 变量调优 DragonFly。 如何调优磁盘性能并修改内核限制。 初始配置 { 初始配置} 分区布局 { 分区布局} 基本分区 { 基本分区} 通常，DragonFly 系统相关的所有分区都用 disklabel(8) 来配置。过去，/var 与 /usr 等主要子系统目录会放在各自分区中；但现代几乎一切都放在根文件系统上。 按惯例，分区配置如下：a：启动，b：交换，d：根；无论驱动器是用 fdisk(8) 还是 gpt(8) 格式化，disklabel 都放在驱动器的切片 1 中。对于传统引导，驱\n配置与调优 {#配置与调优}\n概要 {#概要}\n初始配置 {#初始配置}\n分区布局 {#分区布局}\n基本分区 {#基本分区}\n交换分区 {#交换分区}\n为什么要分区？ {#为什么要分区}\n核心配置 {#核心配置}\n应用配置 {#应用配置}\n启动服务 {#启动服务}\n配置 cron 工具 {#配置-cron-工具}\n安装 crontab {#安装-crontab}\n在 DragonFly 下使用 rc {#在-dragonfly-下使用-rc}\n使用 DragonFly 的 rcrun(8) {#使用-dragonfly-的-rcrun-8}\n备注 {#备注}\n设置网卡 {#设置网卡}\n找到正确的驱动 {#找到正确的驱动}\n配置网卡 {#配置网卡}\n测试与故障排查 {#测试与故障排查}\n测试以太网卡 {#测试以太网卡}\n故障排查 {#故障排查}\n虚拟主机 {#虚拟主机}\n配置文件 {#配置文件}\n/etc 布局 {#etc-布局}\n主机名 {#主机名}\n/etc/resolv.conf {#etc-resolv-conf}\n/etc/hosts {#etc-hosts}\n日志文件配置 {#日志文件配置}\nsyslog.conf {#syslog-conf}\nnewsyslog.conf {#newsyslog-conf}\nsysctl.conf {#sysctl-conf}\n使用 sysctl 调优 {#使用-sysctl-调优}\nsysctl(8) 只读值 {#sysctl-8-只读值}\n调优磁盘 {#调优磁盘}\nSysctl 变量 {#sysctl-变量}\n`vfs.write_behind` {#vfs-write-behind}\n`vfs.hirunningspace` {#vfs-hirunningspace}\n`vm.swap_idle_enabled` {#vm-swap-idle-enabled}\nkern.cam.da.0.trim_enabled {#kern-cam-da-0-trim-enabled}\ndev.ahci.0.0.link_pwr_mgmt {#dev-ahci-0-0-link-pwr-mgmt}\n调优内核限制 {#调优内核限制}\n文件/进程限制 {#文件-进程限制}\n`kern.maxfiles` {#kern-maxfiles}\n`kern.ipc.somaxconn` {#kern-ipc-somaxconn}\n网络限制 {#网络限制}\n`net.inet.ip.portrange.*` {#net-inet-ip-portrange}\nTCP 带宽延迟积 {#tcp-带宽延迟积}\n添加交换空间 {#添加交换空间}\n在新存储设备上交换 {#在新存储设备上交换}\n通过 NFS 交换 {#通过-nfs-交换}\n交换文件 {#交换文件}\n电源与资源管理 {#电源与资源管理}\n什么是 ACPI？ {#什么是-acpi}\n配置 ACPI {#配置-acpi}\n使用与调试 DragonFly ACPI {#使用与调试-dragonfly-acpi}\n提交调试信息 {#提交调试信息}\n背景 {#背景}\n常见问题 {#常见问题}\n挂起/恢复 {#挂起-恢复}\n系统挂起（临时或永久） {#系统挂起-临时或永久}\nPanic {#panic}\n挂起或关机后系统自行开机 {#挂起或关机后系统自行开机}\n其他问题 {#其他问题}\n获取 ACPI 调试输出 {#获取-acpi-调试输出}\n参考 {#参考}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 配置与调优 {#配置与调优}

***最初由 Chern Lee 编写；基于 Mike Smith 的教程，以及 Matt Dillon 编写的 [tuning(7)](https://leaf.dragonflybsd.org/cgi/web-man?command=tuning&section=7)。***

> **译者注：** 原文在网卡示例中把 `em1` 误写为 `dc1`，在虚拟主机示例中把 `10.1.1.1` 误写为 `10.0.1.1`，并把 `kern.maxfiles` 误写为 `kern.maxfile`；译文保留原文写法，正确值分别见上下文。

## 概要 {#概要}

DragonFly 较重要的方面之一是系统配置。正确的配置有助于避免麻烦，并确保系统在负载条件下平稳运行。本章将介绍 DragonFly 配置的许多内容，包括一些可用于调优 DragonFly 系统的参数。

阅读本章后，你将了解：

- 如何高效地使用文件系统与交换分区。

- `rc.conf` 配置与 `rc.d` 启动系统的基础知识。

- 如何配置并测试网卡。

- 如何在网络设备上配置虚拟主机。

- 如何使用 `/etc` 中的各种配置文件。

- 如何使用 `sysctl` 变量调优 DragonFly。

- 如何调优磁盘性能并修改内核限制。

## 初始配置 {#初始配置}

### 分区布局 {#分区布局}

#### 基本分区 {#基本分区}

通常，DragonFly 系统相关的所有分区都用 [disklabel(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=disklabel&section=8) 来配置。过去，/var 与 /usr 等主要子系统目录会放在各自分区中；但现代几乎一切都放在根文件系统上。

按惯例，分区配置如下：a：启动，b：交换，d：根；无论驱动器是用 [fdisk(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=fdisk&section=8) 还是 [gpt(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=gpt&section=8) 格式化，disklabel 都放在驱动器的切片 1 中。对于传统引导，驱动器用 [fdisk(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=fdisk&section=8) 格式化；对于 UEFI 引导，驱动器用 [gpt(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=gpt&section=8) 格式化，切片 0 包含 msdos GPT 文件系统。驱动器的初始格式化大多可以自动化，直到安装 disklabel 为止，参见相应手册页。

有时把希望备份的数据与不希望备份的数据分开很有用。按 DragonFly 的惯例，不希望备份的数据放在 e: build，挂载在 `/build`，其子目录 `var.crash`、`usr.obj`、`var.tmp`、`tmp` 等通过 `/etc/fstab` 以 nullfs 空挂载到常规位置 `/var/crash`、`/usr/obj`、`/var/tmp` 与 `/tmp`。记住，`/var/tmp` 与 `/tmp` 必须 chmod 设置粘滞位，即 1777。

按惯例，拥有 `/tmp` 与 `/var/tmp` 的常规做法是在 `/etc/fstab` 中把它们指定为 TMPFS 文件系统，而不是驱动器上的目录。至少 `/tmp` 如此。`/var/tmp` 理应稍微持久，但并非必须。

选择分区大小时，请牢记空间需求。一个分区空间耗尽而另一个几乎未使用会很麻烦。我们建议以下大小：

    a: 1g   4.2BSD (i.e. UFS)  /boot
    b: <approx-2x-system-ram>  swap
    d: * HAMMER or HAMMER2     root (/)

我们建议 1 GB 的启动分区、约 2 倍系统内存的交换分区（有一些注意事项，见下文），然后用剩余驱动器空间作为根分区。如果使用额外的 e: /build 惯例，我们建议不要在根分区或 `/build` 分区上吝啬，但更大的那个取决于你的意图。例如，如果你打算在系统上保留一个大项目，又不希望它位于 `/root`，可能会决定把 `/build` 用于该项目，而把 `/tmp`、`/var/tmp` 等留在根上。这完全取决于你。

#### 交换分区 {#交换分区}

经验法则是，交换分区应约为系统内存（RAM）的两倍。例如，如果机器有 4g（GB）内存，交换文件应约为 8g。内存较少的系统使用更多交换空间可能性能更好。不过，拥有大量内存的系统不一定需要 2 倍系统内存作为交换空间。我们建议至少 1 倍系统内存，以便在此类情况下崩溃转储能够工作。

如果存储空间严重受限，一定要指定少于建议值的交换空间，以便为普通文件系统留出空间。不过，在拥有大量内存的系统上使用极少量交换空间可能导致退化分页行为，因此不要把交换分区设得太小。

交换空间最好放在 SSD 等快速介质上。如果有多块 SSD，把交换空间分散到它们上会带来更高的分页性能。注意，交换空间通常线性分配，且往往不会大量使用。这实际上非常适合 SSD，因为所有未使用的空间可以在启动时通过 swap 设置的 fstab 行中的 `trim` 选项自动修剪。TRIM 有风险，而且必须同时通过 sysctl 启用才能生效。但由于交换空间往往用得很少，预先修剪其大部分空间意味着 SSD 可以把这些空间用作备用空间，改善磨损均衡。

如果预计不会大量使用交换空间，只交换到一个设备完全没问题。

DragonFly 可以支持大量交换空间，数百 GB 甚至更多（如果需要）。大量交换空间通常只在稍后介绍的 [swapcache(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=swapcache&section=8) 特性中使用。

#### 为什么要分区？ {#为什么要分区}

在现代系统上，磁盘用 GPT 切片格式化。GPT 可以为每个文件系统容纳独立切片，但编辑与显示并不方便；而 DragonFly disklabel 有某些优势：无论 disklabel 本身是否在其所在切片中对齐，它都会自动把分区对齐到物理 1MB 边界。

因此 DragonFly 的惯例是，如前所述把 DragonFly 相关分区放在切片 1 的 disklabel 中，而不分散到不同 GPT 切片。这使大家在维护系统时遵循同一套做法。

## 核心配置 {#核心配置}

系统配置信息的主要位置是 `/etc/rc.conf`。该文件包含大量配置信息，主要用于在系统启动时配置系统。其名称直接表明了这一点：它是 `rc*` 文件的配置信息。

管理员应在 `rc.conf` 文件中添加条目，以覆盖 `/etc/defaults/rc.conf` 中的默认设置。不应把默认文件逐字复制到 `/etc`——它包含默认值，而不是示例。所有系统特定更改都应在 `rc.conf` 文件本身中进行。

在集群应用中，可以采用多种策略把站点级配置与系统特定配置分开，以降低管理开销。推荐方法是将站点级配置放入另一个文件，例如 `/etc/rc.conf.site`，然后把这个文件包含进 `/etc/rc.conf`，后者只包含系统特定信息。

由于 `rc.conf` 由 [sh(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=sh&section=1) 读取，这很容易实现。例如：

- rc.conf：

      hostname="node15.example.com"
      network_interfaces="fxp0 lo0"
      ifconfig_fxp0="inet 10.1.1.1"

- rc.conf.site：

      defaultrouter="10.1.1.254"
      saver="daemon"
      blanktime="100"

然后可以用 `rsync` 或类似程序把 `rc.conf.site` 分发到每台系统，而 `rc.conf` 保持唯一。

使用 `make world` 升级系统不会覆盖 `rc.conf` 文件，因此系统配置信息不会丢失。

## 应用配置 {#应用配置}

通常，安装的应用有自己的配置文件及其语法等。重要的是把这些文件与基本系统分开，以便包管理工具容易定位与管理它们。

通常，这些文件安装在 `/usr/local/etc`。如果应用有大量配置文件，会创建一个子目录来存放它们。

通常，安装 Port 或软件包时也会安装示例配置文件。它们通常以 `.default` 后缀标识。如果应用尚无现有配置文件，会通过复制 `.default` 文件创建。

例如，考虑目录 `/usr/local/etc/apache24` 的内容：

    total 90

    -rw-r--r--  1 root  wheel  -   34K Jan 11 12:04 httpd.conf

    -rw-r--r--  1 root  wheel  -   13K Jan 11 12:02 magic

    -rw-r--r--  1 root  wheel  -   28K Jan 11 12:02 mime.types

    -rw-r--r--  1 root  wheel  -   11K Jan 11 12:02 ssl.conf

## 启动服务 {#启动服务}

一台系统承载多项服务很常见。这些服务可以以几种不同方式启动，各有优点。

从 Port 或软件包集合安装的软件通常会在 `/usr/local/etc/rc.d` 放置脚本，系统启动时以 `start` 参数调用，系统关闭时以 `stop` 参数调用。对于以 `root` 运行或期望以 `root` 启动的系统级服务，这是推荐的启动方式。这些脚本在安装软件包时注册，并在移除软件包时移除。RC 系统会自动搜索该目录，你可以像启用系统服务一样，从 `/etc/rc.conf` 在启动时启用已安装的软件包。

`/usr/local/etc/rc.d` 中的通用启动脚本类似：

    #!/bin/sh
    echo -n ' FooBar'
    case "$1" in
    start)
            /usr/local/bin/foobar
            ;;
    stop)
            kill -9 `cat /var/run/foobar.pid`
            ;;
    *)
            echo "Usage: `basename $0` {start|stop}" >&2
            exit 64
            ;;
    esac
    exit 0

如下所示，可以用 [chmod(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chmod&section=1) 使 shell 脚本可执行：

    # chmod 755 "FooBar.sh"

某些服务期望在合适端口收到连接时由 [inetd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=inetd&section=8) 调用。这对于邮件阅读器服务器（POP 与 IMAP 等）很常见。通过编辑 `/etc/inetd.conf` 文件启用这些服务。关于编辑该文件的细节，请参见 [inetd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=inetd&section=8)。

一些附加系统服务可能不受 `/etc/rc.conf` 中的开关覆盖。传统上，通过把调用它们的命令放入 `/etc/rc.local`（默认不存在）来启用。注意，`rc.local` 通常被视为最后手段；如果有更好的地方启动服务，就在那里做。

**注意：** ***不要***在 `/etc/rc.conf` 中放置任何命令。要启动守护进程或在启动时运行任何命令，请改为在 `/usr/local/etc/rc.d` 放置脚本，或视情况把特殊命令序列放入 `/etc/rc.local`。

也可以使用 [cron(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=cron&section=8) 守护进程启动系统服务。这种方法有许多优点，尤其是因为 [cron(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=cron&section=8) 以 `crontab` 所有者身份运行这些进程，服务可以由非 `root` 用户启动与维护。

这利用了 [cron(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=cron&section=8) 的一个特性：时间规范可以替换为 `@reboot`，使作业在系统启动后不久 [cron(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=cron&section=8) 启动时运行。

## 配置 cron 工具 {#配置-cron-工具}

**由 Tom Rhodes 贡献。**

DragonFly 中最有用的工具之一是 [cron(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=cron&section=8)。`cron` 工具在后台运行，不断检查 `/etc/crontab` 文件。`cron` 工具还会检查 `/var/cron/tabs` 目录，寻找新的 `crontab` 文件。这些 `crontab` 文件记录 `cron` 应在特定时间执行哪些任务的信息。

`cron` 工具使用两种不同类型的配置文件：系统 crontab 与用户 crontab。两种格式的唯一区别是第六个字段。在系统 crontab 中，第六个字段是命令运行所属用户的名称。这使系统 crontab 能以任何用户身份运行命令。在用户 crontab 中，第六个字段是要运行的命令，所有命令都以创建 crontab 的用户身份运行；这是一个重要的安全特性。

**注意：** 用户 crontab 允许个人用户安排任务，而无需 root 权限。用户 crontab 中的命令以拥有该 crontab 的用户的权限运行。

`root` 用户可以像任何其他用户一样拥有用户 crontab。这一点与 `/etc/crontab`（系统 crontab）不同。由于有系统 crontab，通常无需为 `root` 创建用户 crontab。

让我们看看 `/etc/crontab` 文件（系统 crontab）：

    # /etc/crontab - DragonFly 的 root 用户 crontab
    #
    #                                                                  (1)
    #
    SHELL=/bin/sh
    PATH=/etc:/bin:/sbin:/usr/bin:/usr/sbin                            (2)
    HOME=/var/log
    #
    #
    #minute hour    mday    month   wday    who command            (3)
    #
    #
    */5 *   *   *   *   root    /usr/libexec/atrun (4)

1.  与大多数 DragonFly 配置文件一样，`#` 字符表示注释。注释可以放在文件中，作为对执行某操作及其原因的提醒。注释不能与命令在同一行，否则会被解释为命令的一部分；它们必须另起一行。空行会被忽略。

2.  首先必须定义环境。等号（`=`）用于定义任何环境设置，如本例中用于 `SHELL`、`PATH` 与 `HOME` 选项。如果省略 shell 行，`cron` 将使用默认值 `sh`。如果省略 `PATH` 变量，不会使用默认值，文件位置需要是绝对路径。如果省略 `HOME`，`cron` 将使用调用用户的主目录。

3.  该行定义了总共七个字段。这里列出的是 `minute`、`hour`、`mday`、`month`、`wday`、`who` 与 `command`。这些几乎都不言自明。`minute` 是命令运行的分钟时间。`hour` 与 `minute` 选项类似，只是以小时计。`mday` 代表月中的日期。`month` 与 `hour`、`minute` 类似，指定月份。`wday` 选项代表星期几。所有这些字段必须是数值，并遵循 24 小时制。`who` 字段是特殊的，只存在于 `/etc/crontab` 文件中。该字段指定命令应以哪个用户运行。用户安装自己的 `crontab` 文件时不会有该选项。最后列出 `command` 选项。这是最后一个字段，因此自然应指定要执行的命令。

4.  最后一行定义上述讨论的值。注意这里有 `*/5`，后面跟着几个 `*` 字符。这些 `*` 字符表示***第一到最后***，可以解释为***每次***。因此，从该行看，`atrun` 命令显然由 `root` 每五分钟调用一次，无论当天是星期几或哪个月。关于 `atrun` 命令的更多信息，请参见 [atrun(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=atrun&section=8) 手册页。命令可以传入任意数量的标志；不过，跨多行的命令需要用反斜杠 `\` 续行字符断开。

这是每个 `crontab` 文件的基本设置，不过这个文件有一点不同。第六个字段（我们指定用户名的地方）只存在于系统 `/etc/crontab` 文件中。个人用户的 `crontab` 文件应省略该字段。

### 安装 crontab {#安装-crontab}

**重要：** 切勿使用此处描述的过程编辑/安装系统 crontab。只需使用你喜欢的编辑器：`cron` 工具会注意到文件已更改，并立即开始使用更新版本。如果使用 `crontab` 加载 `/etc/crontab` 文件，可能会因为系统 crontab 额外的用户字段而得到类似 `root: not found` 的错误。

要安装刚写好的用户 `crontab`，首先用你喜欢的编辑器以正确格式创建文件，然后使用 `crontab` 工具。最常见的用法是：

    $ crontab crontab-file

在本例中，`crontab-file` 是先前创建的 `crontab` 文件名。

还有一个选项可以列出已安装的 `crontab` 文件：只需把 `-l` 选项传给 `crontab` 并查看输出。

如果你希望从零开始创建自己的 crontab 文件、不使用模板，可以使用 `crontab -e` 选项。这会用空文件调用所选编辑器。保存文件后，`crontab` 命令会自动安装它。

如果之后想完全移除用户 `crontab`，请使用带 `-r` 选项的 `crontab`。

## 在 DragonFly 下使用 rc {#在-dragonfly-下使用-rc}

**由 Tom Rhodes 贡献。**

DragonFly 使用 NetBSD® `rc.d` 系统完成系统初始化。用户应注意到 `/etc/rc.d` 目录中列出的文件。其中许多文件用于基本服务，可以用 `start`、`stop` 与 `restart` 选项控制。例如，[sshd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sshd&section=8&manpath=OpenBSD+3.3) 可以用以下命令重启：

    # /etc/rc.d/sshd restart

其他服务的步骤类似。当然，服务通常按 [rc.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.conf&section=5) 中的指定自动启动。例如，在启动时启用网络地址转换守护进程，只需在 `/etc/rc.conf` 中添加以下行：

    natd_enable="YES"

如果已有 `natd_enable="NO"` 行，只需把 `NO` 改为 `YES`。如下所述，rc 脚本会在下次重启时自动加载任何其他依赖服务。

把服务加入自动启动/关闭的另一种方式，以 `natd` 为例，是输入：

    # rcenable natd

由于 `rc.d` 系统主要用于在系统启动/关闭时启动/停止服务，标准的 `start`、`stop` 与 `restart` 选项只有在设置了相应 `/etc/rc.conf` 变量时才会执行动作。例如，上面的 `sshd restart` 命令只有在 `/etc/rc.conf` 中 `sshd_enable` 设为 `YES` 时才有效。要无论 `/etc/rc.conf` 设置如何都 `start`、`stop` 或 `restart` 服务，命令应加上 ***force*** 前缀。例如，要无视当前 `/etc/rc.conf` 设置重启 `sshd`，请执行：

    # /etc/rc.d/sshd forcerestart

通过运行相应 `rc.d` 脚本并带 `rcvar` 选项，很容易检查服务是否在 `/etc/rc.conf` 中启用。因此，管理员可以通过运行以下命令检查 `sshd` 确实已在 `/etc/rc.conf` 中启用：

    # /etc/rc.d/sshd rcvar

    # sshd

    $sshd_enable=YES

**注意：** 第二行（`# sshd`）是 `rc.d` 脚本的输出，不是 `root` 提示符。

要确定服务是否正在运行，可以使用 `status` 选项。例如，要验证 `sshd` 确实已启动：

    # /etc/rc.d/sshd status

    sshd is running as pid 433.

也可以 `reload` 服务。这会尝试向单个服务发送信号，强制服务重新加载配置文件。大多数情况下这意味着向服务发送 `SIGHUP` 信号。

**rcNG** 结构既用于网络服务，也用于系统初始化。某些服务只在启动时运行；RCNG 系统负责触发它们。

许多系统服务依赖其他服务才能正常工作。例如，NIS 及其他基于 RPC 的服务可能在 `rpcbind`（端口映射器）服务启动之前无法启动。为解决该问题，依赖关系与其他元数据信息包含在每个启动脚本顶部的注释中。系统初始化时，使用 [rcorder(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rcorder&section=8) 程序解析这些注释，确定为满足依赖关系应按何顺序调用系统服务。每个启动文件顶部可以包含以下词：

- `PROVIDE`：指定该文件提供的服务。

- `REQUIRE`：列出该服务所需的服务。该文件将在指定服务***之后***运行。

- `BEFORE`：列出依赖该服务的服务。该文件将在指定服务***之前***运行。

- `KEYWORD`：当 [rcorder(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rcorder&section=8) 使用 `-k` 选项时，只使用匹配该关键字的 rc.d 文件。(1) 例如，使用 `-k shutdown` 时，只使用定义 `shutdown` 关键字的 `rc.d` 脚本。

  使用 `-s` 选项时，[rcorder(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rcorder&section=8) 会跳过任何定义相应关键字以跳过的 `rc.d` 脚本。例如，启动时会跳过定义 `nostart` 关键字的脚本。

通过这种方式，管理员可以轻松控制系统服务，而无需像某些其他 UNIX® 操作系统那样处理***运行级别***的麻烦。

关于 DragonFly `rc.d` 系统的更多信息，见 [rc(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc&section=8)、[rc.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.conf&section=5) 与 [rc.subr(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.subr&section=8) 手册页。

### 使用 DragonFly 的 rcrun(8) {#使用-dragonfly-的-rcrun-8}

除上述方法外，DragonFly 还支持 [rcrun(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rcrun&section=8) 控制 rc(8) 脚本。[rcrun(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rcrun&section=8) 提供若干控制 rc(8) 脚本的命令。***start***、***forcestart***、***faststart***、***stop***、***restart*** 与 ***rcvar*** 命令只是传给脚本。关于这些命令的更多信息，见 rc(8)。

其余命令是：

| 命令 | 说明 |
| --- | --- |
| **disable** | 把 rc.conf(5) 中相应的 `_enable` 变量设为 ***NO***，并运行 stop 命令。 |
| **enable** | 把 rc.conf(5) 中相应的 `_enable` 变量设为 ***YES***，并运行 start 命令。 |
| **list** | 显示指定脚本的状态。如果未指定参数，则显示所有脚本的状态。 |

要启用 [dntpd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dntpd&section=8) 服务，可以使用：

    # rcenable dntpd

要检查 [dntpd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dntpd&section=8) 是否正在运行，可以使用以下命令：

    # rclist dntpd

    rcng_dntpd=stopped

要启动 [dntpd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dntpd&section=8)：

    # rcstart dntpd

    Running /etc/rc.d/dntpd start

    Starting dntpd.

重启与停止同样工作：

    # rcrestart dntpd

    Stopping dntpd.

    Starting dntpd.

    # rcstop dntpd

    Stopping dntpd.

如果服务未在 `/etc/rc.conf` 中启用，但你仍希望它启动，请执行：

    # rcforce dntpd

    Running /etc/rc.d/dntpd forcestart

    Starting dntpd.

#### 备注 {#备注}

（1）以前这用于定义 *BSD 相关特性。

## 设置网卡 {#设置网卡}

**由 Marc Fonvieille 贡献。**

如今，想到计算机就离不开网络连接。添加并配置网卡是任何 DragonFly 管理员的常见任务。

### 找到正确的驱动 {#找到正确的驱动}

大多数常见网络芯片组默认已编译进内核，运行 `ifconfig` 命令时就会显示。如果网卡未显示，而芯片组受 DragonFly 支持，你可能需要用 `kldload if_<blah>` 加载相应驱动，并查看它是否出现。可以在启动时把 `<modulename>_load="YES"` 行放入 `/boot/loader.conf` 加载模块，例如 `if_emx_load="YES"`。可以这样查找可用驱动：`ls /boot/kernel/if*.ko`。

如果不确定哪个驱动正确，请阅读驱动手册页。手册页会提供更多信息，包括支持的硬件，甚至可能遇到的问题。

在本例中，我们看到系统上有两块使用 [em(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=em&section=4) 驱动的网卡。

### 配置网卡 {#配置网卡}

为网卡加载正确驱动后，需要配置网卡。与许多其他事情一样，网卡可能在安装时已经配置。

要显示系统上网络接口的配置，请输入：

    $ ifconfig

    em0: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
            inet 192.168.1.3 netmask 0xffffff00 broadcast 192.168.1.255
            ether 00:a0:cc:da:da:da
            media: Ethernet autoselect (100baseTX <full-duplex>)
            status: active
    em1: flags=8843<UP,BROADCAST,RUNNING,SIMPLEX,MULTICAST> mtu 1500
            inet 10.0.0.1 netmask 0xffffff00 broadcast 10.0.0.255
            ether 00:a0:cc:da:da:db
            media: Ethernet 10baseT/UTP
            status: no carrier
    lp0: flags=8810<POINTOPOINT,SIMPLEX,MULTICAST> mtu 1500
    lo0: flags=8049<UP,LOOPBACK,RUNNING,MULTICAST> mtu 16384
            inet 127.0.0.1 netmask 0xff000000
    tun0: flags=8010<POINTOPOINT,MULTICAST> mtu 1500

**注意：** 本例中省略了与 IPv6（`inet6` 等）相关的条目。

在本例中，显示了以下设备：

- `em0`：第一个以太网接口

- `em1`：第二个以太网接口

- `lp0`：并行端口接口

- `lo0`：回环设备

- `tun0`：由 **ppp** 使用的隧道设备

DragonFly 使用驱动名加上内核启动时检测到网卡的顺序来命名网卡，从零开始计数。例如，`sis2` 会是系统上使用 [sis(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=sis&section=4) 驱动的第三块网卡。

在本例中，`em0` 设备已启动并运行。关键指标是：

1.  `UP` 表示网卡已配置并就绪。

2.  网卡有互联网（`inet`）地址（本例中为 `192.168.1.3`）。

3.  它有有效子网掩码（`netmask`；`0xffffff00` 与 `255.255.255.0` 相同）。

4.  它有有效广播地址（本例中为 `192.168.1.255`）。

5.  网卡的 MAC 地址（`ether`）是 `00:a0:cc:da:da:da`。

6.  物理介质选择处于自动选择模式（`media: Ethernet autoselect (100baseTX <full-duplex>)`）。我们看到 `dc1` 被配置为以 `10baseT/UTP` 介质运行。关于驱动可用介质类型的更多信息，请参阅其手册页。

7.  链路状态（`status`）为 `active`，即检测到载波。对于 `dc1`，我们看到 `status: no carrier`。当以太网线未插入网卡时，这是正常的。

如果 [ifconfig(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ifconfig&section=8) 输出显示类似：

    em0: flags=8843<BROADCAST,SIMPLEX,MULTICAST> mtu 1500

                ether 00:a0:cc:da:da:da

则表明网卡尚未配置。

要配置网卡，需要 `root` 权限。可以以 root 身份用 [ifconfig(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ifconfig&section=8) 从命令行完成网卡配置。

    # ifconfig em0 inet 192.168.1.3 netmask 255.255.255.0

手动配置网卡的缺点是每次系统重启后都必须再做一次。`/etc/rc.conf` 文件是添加网卡配置的地方。

用你喜欢的编辑器打开 `/etc/rc.conf`。需要为系统上每块网卡添加一行，例如，在我们的情况中，添加了这些行：

    ifconfig_em0="inet 192.168.1.3 netmask 255.255.255.0"

    ifconfig_em1="inet 10.0.0.1 netmask 255.255.255.0 media 10baseT/UTP"

必须把 `em0`、`em1` 等替换为你的网卡对应设备，地址也替换为正确值。应阅读网卡驱动与 [ifconfig(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ifconfig&section=8) 手册页，了解允许选项的更多细节；也请阅读 [rc.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=rc.conf&section=5) 手册页，了解 `/etc/rc.conf` 语法。

如果在安装时配置了网络，可能已存在一些关于网卡的行。添加任何行之前，请再次检查 `/etc/rc.conf`。

你可能还需要编辑 `/etc/hosts` 文件，添加 LAN 中各种机器的名称与 IP 地址（如果尚未存在）。更多信息请参阅 [hosts(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=hosts&section=5) 与 `/usr/share/examples/etc/hosts`。不鼓励使用 `/etc/hosts`。相反，应在 `/etc/resolv.conf` 中指定 DNS 解析器（参见 /etc/resolv.conf 手册页）。

### 测试与故障排查 {#测试与故障排查}

在 `/etc/rc.conf` 中做出必要更改后，应重启系统。这将应用对接口的更改，并验证系统重启时没有配置错误。

系统重启后，应测试网络接口。

#### 测试以太网卡 {#测试以太网卡}

要验证以太网卡配置正确，必须尝试两件事。首先 ping 接口本身，然后 ping LAN 上的另一台机器。

首先测试本地接口：

    $ ping -c5 192.168.1.3

    PING 192.168.1.3 (192.168.1.3): 56 data bytes
    64 bytes from 192.168.1.3: icmp_seq#0 ttl64 time=0.082 ms
    64 bytes from 192.168.1.3: icmp_seq#1 ttl64 time=0.074 ms
    64 bytes from 192.168.1.3: icmp_seq#2 ttl64 time=0.076 ms
    64 bytes from 192.168.1.3: icmp_seq#3 ttl64 time=0.108 ms
    64 bytes from 192.168.1.3: icmp_seq#4 ttl64 time=0.076 ms
    --- 192.168.1.3 ping statistics ---
    5 packets transmitted, 5 packets received, 0% packet loss
    round-trip min/avg/max/stddev = 0.074/0.083/0.108/0.013 ms

现在 ping LAN 上的另一台机器：

    $ ping -c5 192.168.1.2

    PING 192.168.1.2 (192.168.1.2): 56 data bytes
    64 bytes from 192.168.1.2: icmp_seq#0 ttl64 time=0.726 ms
    64 bytes from 192.168.1.2: icmp_seq#1 ttl64 time=0.766 ms
    64 bytes from 192.168.1.2: icmp_seq#2 ttl64 time=0.700 ms
    64 bytes from 192.168.1.2: icmp_seq#3 ttl64 time=0.747 ms
    64 bytes from 192.168.1.2: icmp_seq#4 ttl64 time=0.704 ms
    --- 192.168.1.2 ping statistics ---
    5 packets transmitted, 5 packets received, 0% packet loss
    round-trip min/avg/max/stddev = 0.700/0.729/0.766/0.025 ms

如果已设置 `/etc/hosts` 文件，也可以使用机器名代替 `192.168.1.2`。

#### 故障排查 {#故障排查}

排查硬件与软件配置总是很痛苦，先检查简单问题可以省去不少麻烦。网线插好了吗？网络服务配置正确吗？防火墙配置正确吗？使用的网卡受 DragonFly 支持吗？发送缺陷报告前务必检查硬件说明。把 DragonFly 版本更新到最新的 PREVIEW 版本。检查邮件列表存档，或上网搜索。

如果网卡工作但性能很差，阅读 [tuning(7)](https://leaf.dragonflybsd.org/cgi/web-man?command=tuning&section=7) 手册页值得一试。也可以检查网络配置，错误的网络设置可能导致连接缓慢。在 DragonFly 下，网络接口普遍默认采用最高性能配置，但极端网络条件可能需要一些调优才能达到最佳结果。

一些用户会遇到一两次***设备超时***，这对某些网卡是正常的。如果持续出现或令人困扰，你可能想确保设备没有与另一个设备冲突。再次检查线缆连接。也许你只是需要换一块网卡。

有时用户会看到一些***`watchdog timeout`***错误。这里首先要检查网线。许多网卡需要支持总线主控的 PCI 插槽。在一些旧主板上，只有一个 PCI 插槽支持（通常是插槽 0）。检查网卡与主板文档，确定这是否可能是问题所在。

***`No route to host`***消息在系统无法把包路由到目的主机时出现。如果未指定默认路由，或网线被拔出，就可能出现该消息。检查 `netstat -rn` 的输出，确保有到达目标主机的有效路由。如果没有，请继续阅读网络路由相关文档。

***`ping: sendto: Permission denied`***错误消息通常由配置错误的防火墙引起。如果内核启用了 `ipfw` 但未定义任何规则，默认策略是拒绝所有流量，甚至包括 ping 请求！更多信息请参阅防火墙相关文档。

有时网卡性能很差或低于平均水平。在这些情况下，最好把介质选择模式从 `autoselect` 改为正确的介质选择。虽然这对大多数硬件有效，但可能无法为所有人解决该问题。再次检查所有网络设置，并阅读 [tuning(7)](https://leaf.dragonflybsd.org/cgi/web-man?command=tuning&section=7) 手册页。

## 虚拟主机 {#虚拟主机}

DragonFly 一个非常常见的用途是虚拟站点托管，即一台服务器在网络看来像多台服务器。这通过给单个接口分配多个网络地址实现。

一个给定网络接口有一个***真实***地址，并可以有任意数量的***别名***地址。这些别名通常通过在 `/etc/rc.conf` 中放置别名条目添加。

接口 `fxp0` 的别名条目类似：

    ifconfig_fxp0_alias0="inet xxx.xxx.xxx.xxx netmask xxx.xxx.xxx.xxx"

注意，别名条目必须以 `alias0` 开始并按顺序向上递增（例如 `_alias1`、`_alias2` 等）。配置过程会在第一个缺失的编号处停止。

别名网络掩码的计算很重要，但幸运的是相当简单。对于给定接口，必须有一个地址正确表示网络掩码。落入该网络范围内的其他任何地址都必须使用全 `1` 的网络掩码（表示为 `255.255.255.255` 或 `0xffffffff`）。

例如，假设 `fxp0` 接口连接到两个网络：网络 `10.1.1.0`，掩码 `255.255.255.0`；网络 `202.0.75.16`，掩码 `255.255.255.240`。我们希望系统出现在 `10.1.1.1` 到 `10.1.1.5` 以及 `202.0.75.17` 到 `202.0.75.20`。如上所述，只有给定网络范围中的第一个地址（本例中为 `10.0.1.1` 与 `202.0.75.17`）应使用真实网络掩码；其余所有地址（`10.1.1.2` 到 `10.1.1.5` 以及 `202.0.75.18` 到 `202.0.75.20`）必须配置为 `255.255.255.255` 的掩码。

以下条目为该安排正确配置适配器：

     ifconfig_fxp0="inet 10.1.1.1 netmask 255.255.255.0"
     ifconfig_fxp0_alias0="inet 10.1.1.2 netmask 255.255.255.255"
     ifconfig_fxp0_alias1="inet 10.1.1.3 netmask 255.255.255.255"
     ifconfig_fxp0_alias2="inet 10.1.1.4 netmask 255.255.255.255"
     ifconfig_fxp0_alias3="inet 10.1.1.5 netmask 255.255.255.255"
     ifconfig_fxp0_alias4="inet 202.0.75.17 netmask 255.255.255.240"
     ifconfig_fxp0_alias5="inet 202.0.75.18 netmask 255.255.255.255"
     ifconfig_fxp0_alias6="inet 202.0.75.19 netmask 255.255.255.255"
     ifconfig_fxp0_alias7="inet 202.0.75.20 netmask 255.255.255.255"

## 配置文件 {#配置文件}

### /etc 布局 {#etc-布局}

有许多存放配置信息的目录，包括：

| 目录 | 用途 |
| --- | --- |
| `/etc` | 通用系统配置信息；此处数据是系统特定的。 |
| `/etc/defaults` | 系统配置文件的默认版本。 |
| `/etc/mail` | 额外的 [sendmail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sendmail&section=8) 配置，以及其他 MTA 配置文件。 |
| `/etc/ppp` | 用户态与内核 PPP 程序的配置。 |
| `/etc/namedb` | [named(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=named&section=8) 数据的默认位置。通常 `named.conf` 与区域文件存储在这里。 |
| `/usr/local/etc` | 已安装应用的配置文件。可能包含按应用划分的子目录。 |
| `/usr/local/etc/rc.d` | 已安装应用的启动/停止脚本。 |
| `/var/db` | 自动生成的系统特定数据库文件，例如软件包数据库、locate 数据库等。 |

### 主机名 {#主机名}

#### /etc/resolv.conf {#etc-resolv-conf}

`/etc/resolv.conf` 规定 DragonFly 解析器如何访问互联网域名系统（DNS）。

`resolv.conf` 中最常见的条目是：

| 选项 | 说明 |
| --- | --- |
| `nameserver` | 解析器应查询的名称服务器 IP 地址。服务器按列出顺序查询，最多三个。 |
| `search` | 主机名查找的搜索列表。通常由本地主机名的域决定。 |
| `domain` | 本地域名。 |

典型的 `resolv.conf`：

    search example.com
    nameserver 147.11.1.11
    nameserver 147.11.100.30

**注意：** `search` 与 `domain` 选项只能使用其中一个。

如果使用 DHCP，[dhclient(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dhclient&section=8) 通常会用从 DHCP 服务器收到的信息重写 `resolv.conf`。

#### /etc/hosts {#etc-hosts}

`/etc/hosts` 是一个让人想起旧互联网的简单文本数据库。它与 DNS 和 NIS 配合，提供名称到 IP 地址的映射。通过 LAN 连接的本地计算机可以放在这里，以便简单命名，而不必设置 [named(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=named&section=8) 服务器。此外，`/etc/hosts` 可用于提供互联网名称的本地记录，减少对外部查询常用名称的需求。我们不建议使用该文件。对大多数用途而言，DNS 是更好的选择。

    #
    #
    # 主机数据库
    # 本文件应包含共享此文件的本地主机的地址与别名。
    # 如果存在域名服务或 NIS，可能根本不会查询此文件；
    # 解析顺序见 /etc/nsswitch.conf。
    #
    #
    ::1                     localhost localhost.my.domain myname.my.domain
    127.0.0.1               localhost localhost.my.domain myname.my.domain
    #
    # 虚构网络。
    #10.0.0.2               myname.my.domain myname
    #10.0.0.3               myfriend.my.domain myfriend
    #
    # 根据 RFC 1918，以下 IP 网络可用于永不连接互联网的专用网络：
    #
    #       10.0.0.0        -   10.255.255.255
    #       172.16.0.0      -   172.31.255.255
    #       192.168.0.0     -   192.168.255.255
    #
    # 如果要连接到互联网，需要真实正式分配的编号。请勿尝试
    # 自行编造网络编号，而应从网络提供商（如果有）或互联网注册机构
    #（ftp 到 rs.internic.net，目录 `/templates`）获取。
    #

`/etc/hosts` 采用简单格式：

    [Internet address] [official hostname] [alias1] [alias2] ...

例如：

    10.0.0.1 myRealHostname.example.com myRealHostname foobar1 foobar2

更多信息请查阅 [hosts(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=hosts&section=5)。

### 日志文件配置 {#日志文件配置}

#### syslog.conf {#syslog-conf}

`syslog.conf` 是 [syslogd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=syslogd&section=8) 程序的配置文件。它指定哪些类型的 `syslog` 消息记录到哪些特定日志文件。

    #
    #
    #       本文件中空格是有效的字段分隔符。但是，
    #       其他类 *nix 系统仍坚持使用制表符作为字段分隔符。
    #       如果你在系统之间共享此文件，
    #       这里可能只想使用制表符。
    #       参阅 syslog.conf(5) 手册页。
    *.err;kern.debug;auth.notice;mail.crit          /dev/console
    *.notice;kern.debug;lpr.info;mail.crit;news.err /var/log/messages
    security.*                                      /var/log/security
    mail.info                                       /var/log/maillog
    lpr.info                                        /var/log/lpd-errs
    cron.*                                          /var/log/cron
    *.err                                           root
    *.notice;news.err                               root
    *.alert                                         root
    *.emerg                                         *
    # 取消注释以把对 /dev/console 的所有写入记录到 /var/log/console.log
    #console.info                                   /var/log/console.log
    # 取消注释以把所有日志消息记录到 /var/log/all.log
    #*.*                                            /var/log/all.log
    # 取消注释以启用记录到名为 loghost 的远程日志主机
    #*.*                                            @loghost
    # 如果运行 inn，取消注释以下内容
    # news.crit                                     /var/log/news/news.crit
    # news.err                                      /var/log/news/news.err
    # news.notice                                   /var/log/news/news.notice
    !startslip
    *.*                                             /var/log/slip.log
    !ppp
    *.*                                             /var/log/ppp.log

更多信息请查阅 [syslog.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=syslog.conf&section=5) 手册页。

#### newsyslog.conf {#newsyslog-conf}

`newsyslog.conf` 是 [newsyslog(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=newsyslog&section=8) 的配置文件，该程序通常由 [cron(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=cron&section=8) 定期运行。[newsyslog(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=newsyslog&section=8) 确定日志文件何时需要归档或重排。`logfile` 变为 `logfile.0`，`logfile.0` 变为 `logfile.1`，依此类推。或者，日志文件可以用 [gzip(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=gzip&section=1) 格式归档，命名为 `logfile.0.gz`、`logfile.1.gz` 等。

`newsyslog.conf` 指定要管理哪些日志文件、保留多少以及何时处理它们。日志文件可以在达到一定大小或某个周期性时间/日期时重排和/或归档。

    # newsyslog 配置文件
    #
    #
    # filename          [owner:group]    mode count size when [ZB] [/pid_file] [sig_num]
    /var/log/cron                           600  3     100  *     Z
    /var/log/amd.log                        644  7     100  *     Z
    /var/log/kerberos.log                   644  7     100  *     Z
    /var/log/lpd-errs                       644  7     100  *     Z
    /var/log/maillog                        644  7     *    @T00  Z
    /var/log/sendmail.st                    644  10    *    168   B
    /var/log/messages                       644  5     100  *     Z
    /var/log/all.log                        600  7     *    @T00  Z
    /var/log/slip.log                       600  3     100  *     Z
    /var/log/ppp.log                        600  3     100  *     Z
    /var/log/security                       600  10    100  *     Z
    /var/log/wtmp                           644  3     *    @01T05 B
    /var/log/daily.log                      640  7     *    @T00  Z
    /var/log/weekly.log                     640  5     1    $W6D0 Z
    /var/log/monthly.log                    640  12    *    $M1D0 Z
    /var/log/console.log                    640  5     100  *     Z

更多信息请查阅 [newsyslog(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=newsyslog&section=8) 手册页。

### sysctl.conf {#sysctl-conf}

`sysctl.conf` 看起来很像 `rc.conf`。值以 `variable=value` 形式设置。指定值在系统进入多用户模式后设置。并非所有变量都能在此模式下设置。

一个示例 `sysctl.conf`，关闭致命信号退出的记录，并让 Linux 程序知道它们实际运行在 DragonFly 下：

    kern.logsigexit=0       # 不记录致命信号退出（例如信号 11）
    compat.linux.osname=DragonFly
    compat.linux.osrelease=4.3-STABLE

## 使用 sysctl 调优 {#使用-sysctl-调优}

[sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 是一个允许你更改运行中 DragonFly 系统的接口。它包括 TCP/IP 栈与虚拟内存系统的许多高级选项，经验丰富的系统管理员可以用它显著提高性能。通过 [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 可以读取与设置五百多个系统变量。

[sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 的核心功能有两个：读取与修改系统设置。

要查看所有可读变量：

    $ sysctl -a

要读取特定变量，例如 `kern.maxproc`：

    $ sysctl kern.maxproc
    kern.maxproc: 1044

要设置特定变量，使用直观的 `variable=value` 语法：

    # sysctl kern.maxfiles=5000
    kern.maxfiles: 2088 -< 5000

sysctl 变量的设置通常是字符串、数字或布尔值（布尔值为 `1` 表示是，`0` 表示否）。

如果希望每次机器启动时自动设置某些变量，请把它们加入 `/etc/sysctl.conf` 文件。更多信息见 [sysctl.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl.conf&section=5) 手册页与上文“sysctl.conf”。

### sysctl(8) 只读值 {#sysctl-8-只读值}

**由 Tom Rhodes 贡献。**

某些情况下可能需要修改只读 [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 值。虽然不建议，但有时也无法避免。

例如，在某些笔记本电脑型号上，[cardbus(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=cardbus&section=4) 设备不会探测内存范围，并失败报错类似：

    cbb0: Could not map register memory
    device_probe_and_attach: cbb0 attach returned 12

上述情况通常需要修改某些默认 [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 设置，而它们是只读的。为克服这些情况，用户可以把 [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) ***OID*** 放入本地 `/boot/loader.conf`。默认设置位于 `/boot/defaults/loader.conf` 文件。

修复上述问题需要用户在上述文件中设置 `hw.pci.allow_unsupported_io_range=1`。这样 [cardbus(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=cardbus&section=4) 就会正常工作。

## 调优磁盘 {#调优磁盘}

### Sysctl 变量 {#sysctl-变量}

#### `vfs.write_behind` {#vfs-write-behind}

`vfs.write_behind` sysctl 变量默认为 `1`（开启）。这告诉文件系统在收集到完整簇时发出介质写入，这通常发生在写入大型顺序文件时。这样做是为了避免在不利于 I/O 性能时用脏缓冲区饱和缓冲区缓存。不过，这可能导致进程停顿，在某些情况下你可能希望关闭它。

#### `vfs.hirunningspace` {#vfs-hirunningspace}

`vfs.hirunningspace` sysctl 变量决定系统范围内任意时刻可以向磁盘控制器排队多少未完成的写 I/O。默认值通常足够，但在有很多磁盘的机器上，你可能想把它提高到四到五***兆字节***。注意，设置得太高（超过缓冲区缓存的写阈值）可能导致极差的聚簇性能。不要随意把这个值设得很高！更高的写值可能增加同时发生的读取延迟。

还有各种其他缓冲区缓存与 VM 页缓存相关的 sysctl。我们不建议修改这些值。VM 系统在自动调优方面做得非常好。

#### `vm.swap_idle_enabled` {#vm-swap-idle-enabled}

`vm.swap_idle_enabled` sysctl 变量在大型多用户系统中很有用，那里有许多用户进入与离开系统，以及大量空闲进程。此类系统往往对空闲内存储备产生大量持续压力。开启该功能，并通过 `vm.swap_idle_threshold1` 与 `vm.swap_idle_threshold2` 调整换出滞后（以空闲秒计），可以比正常页出算法更快地降低空闲进程相关内存页的优先级。这有助于页出守护进程。除非需要，否则不要开启该选项，因为你所做的权衡本质上是更早而非更晚地预分页内存；因此会消耗更多交换空间与磁盘带宽。在小型系统中该选项效果可确定，但在已经进行中等分页的大型系统中，该选项让 VM 系统能轻松地把整个进程移入与移出内存。

只有在默认分页活动不足时才应使用该选项。

#### kern.cam.da.0.trim_enabled {#kern-cam-da-0-trim-enabled}

要让 AHCI 存储设备支持 TRIM 操作，必须通过相关 sysctl 启用 trim。

#### dev.ahci.0.0.link_pwr_mgmt {#dev-ahci-0-0-link-pwr-mgmt}

在笔记本电脑上，链路电源管理可以降低功耗，代价是从空闲恢复时反应较慢。它会显示在 dev.ahci sysctl 家族下。如果启用链路电源管理导致不稳定或死机，就不应启用该选项。

## 调优内核限制 {#调优内核限制}

### 文件/进程限制 {#文件-进程限制}

#### `kern.maxfiles` {#kern-maxfiles}

`kern.maxfiles` 可以根据系统需求提高或降低。该变量表示系统上文件描述符的最大数量。当文件描述符表满时，系统消息缓冲区中会反复出现***`file: table is full`***，可用 `dmesg` 命令查看。

每个打开的文件、套接字或 fifo 使用一个文件描述符。大型生产服务器可能很容易需要数千个文件描述符，取决于同时运行服务的种类与数量。

`kern.maxfile` 的默认值由可用系统内存决定，通常非常宽裕。

#### `kern.ipc.somaxconn` {#kern-ipc-somaxconn}

`kern.ipc.somaxconn` sysctl 变量限制接受新 TCP 连接的监听队列大小。默认值 `128` 对于在高负载 Web 服务器环境中健壮处理新连接通常太低。对于此类环境，建议把该值提高到 `1024` 或更高。服务守护进程本身可能限制监听队列大小（例如 [sendmail(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sendmail&section=8) 或 **Apache**），但其配置文件中通常有调整队列大小的指令。大型监听队列也能更好地避免拒绝服务（DoS）攻击。

### 网络限制 {#网络限制}

`kern.ipc.nmbclusters` 与 `kern.ipc.nmbjclusters` 可调参数（放在 `/boot/loader.conf`）可用于覆盖网络允许使用的普通簇与巨型簇默认数量。默认值通常基于系统内存，相当宽裕。

流量很大的服务器若 Mbuf 数量少，会妨碍 DragonFly 的能力。每个簇约代表 2 K 内存，因此值 1024 表示保留 2 MB 内核内存用于网络缓冲区。可以简单计算一下需要多少。如果 Web 服务器最多同时 1000 个连接，每个连接消耗 16 K 接收与 16 K 发送缓冲区，则需要约 32 MB 网络缓冲区来覆盖 Web 服务器。好的经验法则是乘以 2，即原文所写 2x32 MB / 2 KB # 64 MB / 2 kB 32768（按语义应为 2 × 32 MB = 64 MB，64 MB / 2 kB = 32768）。

在任何情况下都不应为此参数指定任意高的值，因为它可能导致启动时崩溃或耗尽系统内存。[netstat(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=netstat&section=1) 的 `-m` 选项可用于观察网络簇使用。`kern.ipc.nmbclusters` loader 可调参数应在启动时用于调整。

`kern.ipc.nmbufs` 指定网络的小 mbuf 数量，最常用于存储网络头与小包。默认值通常非常宽裕，无需覆盖。

#### `net.inet.ip.portrange.*` {#net-inet-ip-portrange}

`net.inet.ip.portrange.*` sysctl 变量控制自动绑定到 TCP 与 UDP 套接字的端口号范围。有三个范围：低范围、默认范围与高范围。大多数网络程序使用默认范围，由 `net.inet.ip.portrange.first` 与 `net.inet.ip.portrange.last` 控制，默认分别为 1024 与 5000。绑定端口范围用于传出连接，某些情况下可能把系统端口用完。这最常发生在运行高负载 Web 代理时。对于主要处理传入连接的服务器（例如普通 Web 服务器），或传出连接数量有限的服务器（例如邮件中继），端口范围不是问题。对于可能耗尽端口的情况，建议适度提高 `net.inet.ip.portrange.last`。`10000`、`20000` 或 `30000` 可能是合理的值。更改端口范围时还应考虑防火墙影响。某些防火墙可能阻止大范围端口（通常是低编号端口），并期望系统为传出连接使用较高端口范围——因此建议降低 `net.inet.ip.portrange.first`。

#### TCP 带宽延迟积 {#tcp-带宽延迟积}

TCP 带宽延迟积限制类似于 NetBSD 中的 TCP/Vegas。它默认启用，但可以通过把 `net.inet.tcp.inflight_enable` sysctl 变量设为 `0` 禁用。系统会尝试计算每个连接的带宽延迟积，并把排队到网络的数据量限制在维持最佳吞吐量所需的量。

如果你同时提供大量数据（例如媒体服务器），该特性很有用，尤其是当数据包受 WAN 限制时，特别是你还使用窗口缩放或配置了大的发送窗口。对于生产使用，更改 `net.inet.tcp.inflight_min` 可能有益。不过要注意，设置较高的最小值可能会视链路情况实际上禁用带宽限制。该限制特性减少中间路由与交换机包队列中积聚的数据量，也减少本地主机接口队列中积聚的数据量。排队包更少时，交互式连接（尤其是慢速调制解调器上）也能以更低的***往返时间***运行。不过，该特性只影响数据传输（上传/服务器端），对数据接收（下载）没有影响。

***不***建议调整 `net.inet.tcp.inflight_stab`。该参数默认为 50，表示在带宽延迟积窗口计算中增加 4 个最大包。额外窗口是稳定算法与改善对变化条件响应所必需的，但也可能导致慢速链路上 ping 时间更高（尽管仍远低于不使用 inflight 算法时）。在这种情况下，你可能希望尝试把该参数降低到 30、15、10 或 5；也可能必须降低 `net.inet.tcp.inflight_min`（例如降到 3500）才能获得预期效果。只应作为最后手段才降低这些参数。

## 添加交换空间 {#添加交换空间}

无论计划得多么好，有时系统运行不如预期。如果发现需要更多交换空间，添加起来很简单。另一种情况是系统有小 SSD 与大 HDD，此时使用 [swapcache(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=swapcache&section=8) 可能有用。

有三种增加交换空间的方法：分页到快速存储设备、通过 NFS 启用交换，以及在现有分区上创建交换文件。

### 在新存储设备上交换 {#在新存储设备上交换}

当然，添加交换空间的最佳方式是借此机会给系统添加 SSD 或 HDD。毕竟你总可以再用一个存储设备。如果能够这样做，请重新阅读上文“交换分区”中关于交换空间的讨论，了解如何最好地安排交换空间。按惯例，DragonFly 建议交换空间始终使用 disklabel 中的 `b` 分区，以避免事故。

### 通过 NFS 交换 {#通过-nfs-交换}

只有在没有本地存储可用于交换时才建议通过 NFS 交换。尽管 DragonFly 有出色的 NFS 实现，NFS 交换仍会受到可用网络带宽限制，并给 NFS 服务器增加额外负担。

通过 NFS 对文件交换可以简单地用 `swapon <filepath>` 完成。建议把该命令放入 `/etc/rc.local`。

DragonFly 只建议在实际存储设备上交换。DragonFly 不建议基于 NFS 的交换。如果确实使用基于 NFS 的交换，NFS 服务器上的交换文件可能需要特殊配置，以防止底层文件系统重新分配块（这可能破坏性能或填满驱动器）。在 UFS 上，预先清零交换文件。在 HAMMER2 上，使用 `hammer2` 命令禁用校验码并禁用文件压缩，以禁用正常的写时复制块重分配操作。

### 交换文件 {#交换文件}

DragonFly ***不***建议交换到文件。充其量可以用这种技术在 NFS 上交换到文件，但一般来说，在低内存情况下，分页到文件可能因文件系统自身执行分页操作所需资源而导致系统死锁。这不是个好主意。

你可以创建指定大小的文件用作交换文件。在下面的示例中，我们使用名为 `/usr/swap0` 的 64M 文件。当然可以用任何名称。在真实系统上，你会希望交换空间至少与机器物理内存相同，而且如前所述，由于死锁风险，我们***不***建议交换到文件。

**示例 6-1. 创建交换文件**

1.  确保内核配置包含 vnode 驱动。近期的 `GENERIC` 中***不***包含它。

         pseudo-device   vn 1   #Vnode 驱动（把文件变成设备）

2.  创建交换文件（`/usr/swap0`）：确保文件系统上有足够空间。预先清零文件。在 HAMMER2 上，还要禁用校验模式与压缩，以防写入时块重分配。以下序列适用于 HAMMER2。

         # echo -n > /usr/swap0
         # hammer2 setcheck none /usr/swap0
         # hammer2 setcomp none /usr/swap0
         # dd if=/dev/zero of=/usr/swap0 bs=1024k count=64

3.  为 `/usr/swap0` 设置适当权限：

         # chmod 0600 /usr/swap0

4.  在 `/etc/rc.conf` 中启用交换文件：

         swapfile="/usr/swap0"   # 如果需要辅助交换文件，设为其名称。

5.  重启机器，或立即启用交换文件，输入：

         # vnconfig -e /dev/vn0 /usr/swap0 swap

## 电源与资源管理 {#电源与资源管理}

**由 Hiten Pandya 与 Tom Rhodes 编写。**

高效利用硬件资源非常重要。在 ACPI 引入之前，操作系统管理系统功耗与热特性非常困难且不灵活。硬件由某种 BIOS 嵌入接口控制，例如***即插即用 BIOS（PNPBIOS）***或***高级电源管理（APM）***等。电源与资源管理是现代操作系统的关键组件之一。例如，你可能希望操作系统监控系统限制（并在系统温度意外升高时提醒你）。

本节全面介绍 ACPI，并在末尾给出进一步阅读的参考资料。请注意，ACPI 在 DragonFly 系统上作为默认内核模块可用。

### 什么是 ACPI？ {#什么是-acpi}

高级配置与电源接口（ACPI）是由厂商联盟编写的标准，为硬件资源与电源管理提供标准接口（名称由此而来）。它是***操作系统主导的配置与电源管理***的关键要素，让操作系统获得更多控制与灵活性。在 ACPI 引入之前，现代系统把当前即插即用接口（如 APM）的能力发挥到了极限。ACPI 是 APM（高级电源管理）的直接后继。在 DragonFly 中，ACPI 现在是必需的，APM 不再使用。

### 配置 ACPI {#配置-acpi}

`acpi.ko` 驱动现在始终编译进内核并默认存在。大多数系统没有它根本无法正常运行。

**注意：** ACPI 与 APM 不能共存，应分开使用。后加载的那个如果发现另一个正在运行，会终止。

最简单的形式是，可以用 [acpiconf(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpiconf&section=8)、`-s` 标志与 `1-5` 选项让系统进入睡眠模式。大多数用户只需要 `1`。选项 `5` 会执行软关机，与以下动作相同：

    # halt -p

其他选项也可用。查看 [acpiconf(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpiconf&section=8) 手册页了解更多信息。

## 使用与调试 DragonFly ACPI {#使用与调试-dragonfly-acpi}

**由 Nate Lawson 编写，Peter Schultz 与 Tom Rhodes 贡献。**

ACPI 提供了一种全新的方式来发现设备、管理功耗，以及为先前由 BIOS 管理的各种硬件提供标准化访问。ACPI 正在越来越多系统上正常工作，但某些主板 ***ACPI 机器语言***（AML）字节码中的缺陷、DragonFly 内核子系统的不完整，以及 Intel ACPI-CA 解释器中的缺陷仍不断出现。

本文档旨在帮助你协助 DragonFly ACPI 维护者识别所观察问题的根本原因，并调试与开发解决方案。感谢阅读，我们希望解决你系统的问题。

### 提交调试信息 {#提交调试信息}

**注意：** 提交问题之前，确保运行最新的 BIOS 版本，以及（如果可用）嵌入式控制器固件版本。

如果你想立即提交问题，请把以下信息发送到 [bugs](https://leaf.dragonflybsd.org/mailarchive/)：

- 有缺陷行为的描述，包括系统类型与型号，以及任何导致缺陷出现的因素。另外，如果缺陷对你来说是新的，请尽可能准确说明它何时开始出现。

- ***boot `-v`*** 之后的 dmesg 输出，包括你触发缺陷时产生的任何错误消息。

- 禁用 ACPI 后 ***boot `-v`*** 的 dmesg 输出（如果禁用有助于解决问题）。

- ***sysctl hw.acpi*** 的输出。这也是了解系统提供哪些特性的好方法。

- 你的 ***ACPI 源语言***（ASL）所在 URL。***不要***把 ASL 直接发送到列表，因为它可能非常大。通过运行以下命令生成 ASL 副本：

```sh,label=sh
  # acpidump -t -d > name-system.asl
```

  （把 `name` 替换为你的登录名，`system` 替换为厂商/型号。例如：`njl-FooCo6000.asl`）

### 背景 {#背景}

ACPI 存在于所有符合 ia32（x86）、ia64（Itanium）与 amd64（AMD）架构的现代计算机中。完整标准有许多特性，包括 CPU 性能管理、电源平面控制、热区、各种电池系统、嵌入式控制器与总线枚举。大多数系统只实现完整标准的一部分。例如，台式机通常只实现总线枚举部分，而笔记本电脑可能还有散热与电池管理支持。笔记本电脑还有挂起与恢复，以及相关的复杂性。

符合 ACPI 的系统有各种组件。BIOS 与芯片组厂商在内存中提供各种固定表（例如 FADT），指定 APIC 映射（用于 SMP）、配置寄存器与简单配置值。此外还提供字节码表（***差异化系统描述表***，DSDT），指定设备与方法的树状命名空间。

ACPI 驱动必须解析固定表、实现字节码解释器，并修改设备驱动与内核以接受 ACPI 子系统的信息。对于 DragonFly，Intel 提供了一个与 Linux 和 NetBSD® 共享的解释器（ACPI-CA）。ACPI-CA 源代码路径为 `src/sys/dev/acpica5`。最后，实现各种 ACPI 设备的驱动位于 `src/sys/dev/acpica5`。

### 常见问题 {#常见问题}

ACPI 要正常工作，所有部分都必须正常工作。以下是一些常见问题（按出现频率排序）以及可能的变通方法或修复。

#### 挂起/恢复 {#挂起-恢复}

ACPI 有三个挂起到内存（STR）状态 `S1`-`S3`，以及一个挂起到磁盘状态（`STD`）`S4`。`S5` 是***软关机***，是系统插电但未开机时的正常状态。`S4` 实际上可以两种方式实现。`S4BIOS` 是 BIOS 辅助的挂起到磁盘。`S4OS` 完全由操作系统实现。

首先检查 `sysctl` `hw.acpi` 中与挂起相关的项。以下是我的 Thinkpad 的结果：

    hw.acpi.supported_sleep_state: S3 S4 S5
    hw.acpi.s4bios: 0

这意味着我可以用 `acpiconf -s` 测试 `S3`、`S4OS` 与 `S5`。如果 `s4bios` 为 `1`，我将拥有 `S4BIOS` 支持而不是 `S4OS`。

测试挂起/恢复时，如果支持，从 `S1` 开始。这个状态最可能工作，因为它不需要太多驱动支持。没有人实现 `S2`，但如果你有，它与 `S1` 类似。接下来尝试 `S3`。这是最深的 STR 状态，需要大量驱动支持才能正确重新初始化硬件。如果恢复有问题，可以给 [bugs](https://leaf.dragonflybsd.org/mailarchive/) 列表发邮件，但不要期望问题很快解决，因为有许多驱动/硬件需要更多测试与工作。

为帮助隔离问题，从内核中移除尽可能多的驱动。如果有效，可以逐个加载驱动，直到再次失败，逐步缩小问题驱动的范围。通常 `nvidia.ko` 等二进制驱动、**X11** 显示驱动与 USB 问题最多，而以太网接口通常正常。如果驱动加载/卸载正常，可以把相应命令放入 `/etc/rc.suspend` 与 `/etc/rc.resume` 来自动化。那里有卸载与加载驱动的注释示例。如果恢复后显示异常，尝试把 `hw.acpi.reset_video` 设为 0。尝试为 `hw.acpi.sleep_delay` 设置更长或更短的值，看是否有帮助。

另一件可以尝试的事是加载带 ACPI 支持的近期 Linux 发行版，并在相同硬件上测试其挂起/恢复支持。如果在 Linux 上有效，很可能是 DragonFly 驱动问题，缩小问题驱动将有助于我们修复。注意 ACPI 维护者通常不维护其他驱动（例如声音、ATA 等），因此追踪驱动问题的工作最终可能应发布到 [bugs](https://leaf.dragonflybsd.org/mailarchive/) 列表，并邮件通知驱动维护者。如果你喜欢冒险，可以在问题驱动中放入一些调试 [printf(3)](https://leaf.dragonflybsd.org/cgi/web-man?command=printf&section=3)，以追踪其恢复函数卡在哪里。

最后，尝试禁用 ACPI 并启用 APM。如果 APM 下挂起/恢复有效，尤其是在旧硬件（2000 年以前）上，可能最好继续使用 APM。厂商花了一段时间才把 ACPI 支持做对，旧硬件更可能有 ACPI BIOS 问题。

#### 系统挂起（临时或永久） {#系统挂起-临时或永久}

大多数系统挂起由中断丢失或中断风暴引起。芯片组在 BIOS 启动前配置中断的方式、APIC（MADT）表的正确性以及***系统控制中断***（SCI）的路由等方面存在许多问题。

检查 `vmstat -i` 输出并查看 `acpi0` 所在行，即可区分中断风暴与中断丢失。如果计数器每秒增加超过几个，就有中断风暴。如果系统似乎挂起，尝试进入 DDB（控制台上 **Ctrl** + **Alt** + **Esc**），输入 `show interrupts`。

处理中断问题时，最好通过缺陷报告系统，或 irc.efnet.org 上的 #dragonflybsd 获取开发者帮助。

#### Panic {#panic}

ACPI 相关的 panic 相对罕见，是最高优先级修复对象。第一步是隔离重现 panic 的步骤（如果可能）并获取回溯。遵循启用 `options DDB` 与设置串行控制台（参见[串行通信](@/dragonflybsd/newhandbook/serial_communications.md)）或设置 [dump(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=dump&section=8) 分区的建议。可以在 DDB 中用 `tr` 获取回溯。如果必须手写回溯，至少确保获取回溯中最底五（5）行与最顶五（5）行。

然后，尝试禁用 ACPI 启动以隔离问题。如果有效，可以使用 `debug.acpi.disable` 的各种值隔离 ACPI 子系统。参见 [acpi(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpi&section=4) 手册页中的示例。

#### 挂起或关机后系统自行开机 {#挂起或关机后系统自行开机}

首先，尝试在 [loader.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=loader.conf&section=5) 中设置 `hw.acpi.disable_on_poweroff=0`。这阻止 ACPI 在关机过程中禁用各种事件。某些系统出于同样原因需要把该值设为 ***1***（默认值）。这通常能修复挂起或关机后系统自行开机的问题。

#### 其他问题 {#其他问题}

如果遇到 ACPI 的其他问题（与扩展坞配合、设备未检测到等），也请把描述邮件发送到邮件列表；不过其中一些问题可能与 ACPI 子系统未完成的部分有关，因此可能需要一段时间才能实现。请耐心，并准备测试我们可能发送的补丁。

### 获取 ACPI 调试输出 {#获取-acpi-调试输出}

ACPI 驱动有非常灵活的调试设施。它允许你指定一组子系统以及详细程度。希望调试的子系统指定为***层***，分为 ACPI-CA 组件（ACPI_ALL_COMPONENTS）与 ACPI 硬件支持（ACPI_ALL_DRIVERS）。调试输出的详细程度指定为***级别***，从 ACPI_LV_ERROR（只报告错误）到 ACPI_LV_VERBOSE（所有内容）。***级别***是位掩码，因此可以同时设置多个选项，以空格分隔。实践中，如果输出太长，刷新了控制台消息缓冲区，你会希望使用串行控制台记录输出。

默认不启用调试输出。要启用，把 `options ACPI_DEBUG` 加入内核配置并重新编译内核。可以把 `ACPI_DEBUG=1` 加入 `/etc/make.conf` 以全局启用。

把所需调试级别与层加入 `loader.conf`。此示例为所有 ACPI-CA 组件与所有 ACPI 硬件驱动（CPU、LID 等）启用调试消息。它只输出错误消息，即最低详细级别。

    debug.acpi.layer="ACPI_ALL_COMPONENTS ACPI_ALL_DRIVERS"
    debug.acpi.level="ACPI_LV_ERROR"

如果所需信息由特定事件触发（例如挂起然后恢复），可以省略对 `loader.conf` 的更改，而在启动并让系统准备好接受特定事件后，用 `sysctl` 指定层与级别。`sysctl` 的名称与 `loader.conf` 中的可调参数相同。

### 参考 {#参考}

关于 ACPI 的更多信息可在以下位置找到：

- [FreeBSD ACPI 邮件列表](http://lists.FreeBSD.org/mailman/listinfo/freebsd-acpi)（这是 FreeBSD 专用的；在此发布 DragonFly 问题可能得不到多少回答。）

- [ACPI 邮件列表存档（FreeBSD）](http://lists.freebsd.org/pipermail/freebsd-acpi/)

- [旧 ACPI 邮件列表存档（FreeBSD）](http://home.jp.FreeBSD.org/mail-list/acpi-jp/)

- [ACPI 2.0 规范](http://acpi.info/spec.htm)

- DragonFly 手册页：[acpidump(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpidump&section=8)、[acpiconf(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpiconf&section=8)、[acpidb(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=acpidb&section=8)

- [DSDT 调试资源](http://www.cpqlinux.com/acpi-howto.html#fix_broken_dsdt)。（以 Compaq 为例，但普遍有用。）
