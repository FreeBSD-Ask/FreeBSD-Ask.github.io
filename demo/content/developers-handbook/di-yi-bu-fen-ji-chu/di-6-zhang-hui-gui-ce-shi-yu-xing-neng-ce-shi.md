+++
title = "第 6 章 回归测试与性能测试"
template = "page.html"
weight = 10
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-yi-bu-fen-ji-chu/di-6-zhang-hui-gui-ce-shi-yu-xing-neng-ce-shi.md"
nav_key = "developers-handbook/di-yi-bu-fen-ji-chu/di-6-zhang-hui-gui-ce-shi-yu-xing-neng-ce-shi"
edit_path = "di-yi-bu-fen-ji-chu/di-6-zhang-hui-gui-ce-shi-yu-xing-neng-ce-shi.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 5 章 源代码树准则与规范", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-5-zhang-yuan-dai-ma-shu-zhun-ze-yu-gui-fan.md" }
next = { title = "第 7 章 套接字", path = "@/developers-handbook/di-er-bu-fen-jin-cheng-jian-tong-xin/di-7-zhang-socket.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 6 章 回归测试与性能测试\n第 6 章 回归测试与性能测试 { 第 6 章 回归测试与性能测试} 回归测试用于检验系统中的某个特定部分，以确认它按预期工作，并确保旧的 bug 不会被重新引入。 FreeBSD 的回归测试工具可以在 FreeBSD 源码树的 src/tools/regression 目录中找到。 6.1. 微基准测试检查清单 { 6 1 微基准测试检查清单} 本节包含在 FreeBSD 上或对 FreeBSD 本身进行规范微基准测试的一些提示。 以下建议不可能每一次都用上，但用得越多，基准测试识别细微差异的能力就越强。 禁用 APM 以及任何其他形式的时钟干预（ACPI？）。 在单用户模式下运行。例如，cron(8) 和其他守护进程只会带来噪声。sshd(8) 守护进程也可能造成问题。如果测试期间需要 ssh 访问，要么禁用 SSHv1 密钥重新生成，要么在测试期间杀掉父 守护进程。 不要运行 ntpd(8)。 如果会产生 syslog(3) 事件，就让 syslogd(8) 使用一个空的 /etc/syslogd.conf 运行；否则就不要运行它。 尽量减少磁盘 I/O，如果可能的话完全避免。 不要挂载不需要的文件系统。 如果可能，把 / 、 /usr 以及其他文件系统挂载为只读。这可以把 atime 更新（等等）从 I/O 图景中去掉。 每次运行之前，用 newfs(8) 重新初始化读写测\n第 6 章 回归测试与性能测试 {#第-6-章-回归测试与性能测试}\n6.1. 微基准测试检查清单 {#_6-1-微基准测试检查清单}\n6.2. FreeBSD 源码 Tinderbox {#_6-2-freebsd-源码-tinderbox}\n6.3. index.cgi 脚本 {#_6-3-index-cgi-脚本}\n6.4. 官方构建服务器 {#_6-4-官方构建服务器}\n6.5. 官方摘要站点 {#_6-5-官方摘要站点}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 6 章 回归测试与性能测试 {#第-6-章-回归测试与性能测试}

回归测试用于检验系统中的某个特定部分，以确认它按预期工作，并确保旧的 bug 不会被重新引入。

FreeBSD 的回归测试工具可以在 FreeBSD 源码树的 **src/tools/regression** 目录中找到。

## 6.1. 微基准测试检查清单 {#_6-1-微基准测试检查清单}

本节包含在 FreeBSD 上或对 FreeBSD 本身进行规范微基准测试的一些提示。

以下建议不可能每一次都用上，但用得越多，基准测试识别细微差异的能力就越强。

* 禁用 APM 以及任何其他形式的时钟干预（ACPI？）。
* 在单用户模式下运行。例如，[cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html) 和其他守护进程只会带来噪声。[sshd(8)](https://man.freebsd.org/cgi/man.cgi?query=sshd&sektion=8&format=html) 守护进程也可能造成问题。如果测试期间需要 ssh 访问，要么禁用 SSHv1 密钥重新生成，要么在测试期间杀掉父 `sshd` 守护进程。
* 不要运行 [ntpd(8)](https://man.freebsd.org/cgi/man.cgi?query=ntpd&sektion=8&format=html)。
* 如果会产生 [syslog(3)](https://man.freebsd.org/cgi/man.cgi?query=syslog&sektion=3&format=html) 事件，就让 [syslogd(8)](https://man.freebsd.org/cgi/man.cgi?query=syslogd&sektion=8&format=html) 使用一个空的 **/etc/syslogd.conf** 运行；否则就不要运行它。
* 尽量减少磁盘 I/O，如果可能的话完全避免。
* 不要挂载不需要的文件系统。
* 如果可能，把 **/**、**/usr** 以及其他文件系统挂载为只读。这可以把 atime 更新（等等）从 I/O 图景中去掉。
* 每次运行之前，用 [newfs(8)](https://man.freebsd.org/cgi/man.cgi?query=newfs&sektion=8&format=html) 重新初始化读写测试所用的文件系统，并从 [tar(1)](https://man.freebsd.org/cgi/man.cgi?query=tar&sektion=1&format=html) 或 [dump(8)](https://man.freebsd.org/cgi/man.cgi?query=dump&sektion=8&format=html) 文件向其中填充数据。在开始测试前卸载并重新挂载它。这样能得到一致的文件系统布局。对于 worldstone 测试，这适用于 **/usr/obj**（只需用 `newfs` 重新初始化并挂载即可）。想要 100% 的可复现性，就用 [dd(1)](https://man.freebsd.org/cgi/man.cgi?query=dd&sektion=1&format=html) 文件来填充文件系统（即：`dd if=myimage of=/dev/ad0s1h bs=1m`）。
* 使用由 malloc 支持或预加载的 [md(4)](https://man.freebsd.org/cgi/man.cgi?query=md&sektion=4&format=html) 分区。
* 在测试的各次迭代之间重启系统，这样可以获得更一致的状态。
* 从内核中移除所有非必需的设备驱动。例如，如果测试不需要 USB，就不要把 USB 放进内核。被附加的驱动往往有计时器在滴答作响。
* 取消配置未使用的硬件。如果磁盘不用于测试，就用 [atacontrol(8)](https://man.freebsd.org/cgi/man.cgi?query=atacontrol&sektion=8&format=html) 和 [camcontrol(8)](https://man.freebsd.org/cgi/man.cgi?query=camcontrol&sektion=8&format=html) 把它们分离。
* 除非正在测试网络，否则不要配置网络；或者等测试做完后，再把结果发送到另一台计算机。
* 禁用“Turbo 模式”，因为它们会让时钟频率明确地依赖环境。这意味着在 100% 完全相同的代码上进行的基准测试，其结果可能取决于一天中的时间、喝的是咖啡还是汽水，甚至办公室里还有多少人。

如果系统必须连接公共网络，要当心广播流量的峰值。尽管它几乎察觉不到，但仍会占用 CPU 周期。多播也有类似的注意事项。

* 把每个文件系统放在各自的磁盘上。这样可以把磁头寻道优化带来的抖动降到最低。
* 尽量减少向串口或 VGA 控制台的输出。把输出写进文件抖动更小。（串口控制台很容易成为瓶颈。）测试运行时不要碰键盘，哪怕按一下空格键或退格键也会体现在数字里。
* 确保测试时间足够长，但又不要过长。测试太短，时间戳会成为问题。测试太长，温度变化和漂移会影响计算机中石英晶体的频率。经验法则是：超过一分钟，少于一小时。
* 尽量让机器周围的温度保持稳定。这会影响石英晶体和磁盘驱动器算法。要得到真正稳定的时钟，可以考虑注入稳定时钟。例如，搞一个 OCXO + PLL，把输出注入时钟电路，而不要用主板晶振。更多信息请联系 Poul-Henning Kamp（[phk@FreeBSD.org](mailto:phk@FreeBSD.org)）。
* 测试至少运行 3 次，但对“修改前”和“修改后”的代码，最好各自运行 20 次以上。如有可能就交替进行（即：不要先跑 20 次“前”再跑 20 次“后”），这样可以发现环境效应。不要按 1:1 交替，而要按 3:3，这样可以发现交互效应。

  一种好的模式是：`bababa{bbbaaa}*`。
  这样在前 1+1 次运行之后就能得到提示（因此如果发现完全朝坏的方向发展，可以及时停止测试），在前 3+3 次之后得到标准差（能很好地判断是否值得长时间运行），再往后则得到趋势和交互方面的数据。
* 用 [ministat(1)](https://man.freebsd.org/cgi/man.cgi?query=ministat&sektion=1&format=html) 判断这些数字是否具有显著性。如果你已经忘记或从未学过标准差和 Student's T 分布，强烈推荐买一本《Cartoon guide to statistics》，ISBN: 0062731025。
* 不要使用后台 [fsck(8)](https://man.freebsd.org/cgi/man.cgi?query=fsck&sektion=8&format=html)，除非这次测试本身就是对后台 `fsck` 的基准测试。另外，除非基准测试是在启动后至少 60 秒加上 `fsck` 运行时间之后才启动的，否则请在 **/etc/rc.conf** 中禁用 `background_fsck`，因为启用后台 `fsck` 时，[rc(8)](https://man.freebsd.org/cgi/man.cgi?query=rc&sektion=8&format=html) 会在启动时醒来，检查是否有任何文件系统需要运行 `fsck`。同样，除非这次测试就是针对快照的，否则要确保周围没有残留的快照。
* 如果基准测试表现出异常的糟糕性能，检查一下是否有来自意外来源的大量中断之类的情况。据报道，某些版本的 ACPI 会“行为异常”，产生过多的中断。为了帮助诊断异常的测试结果，可以抓取几张 `vmstat -i` 的快照，看看有没有什么不寻常的地方。
* 务必留心内核和用户空间的优化参数，调试参数也一样。很容易让某些东西溜过去，事后才发现这次测试比较的并不是同一回事。
* 除非测试本身就是要对 `WITNESS` 和 `INVARIANTS` 内核选项进行基准测试，否则绝不要在这两个选项启用的情况下做基准测试。`WITNESS` 可能导致 400% 以上的性能下降。同样，用户空间 [malloc(3)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=3&format=html) 的参数在 -CURRENT 中的默认值与生产发行版中的不同。

## 6.2. FreeBSD 源码 Tinderbox {#_6-2-freebsd-源码-tinderbox}

源码 Tinderbox 由以下几部分组成：

* 一个构建脚本 **tinderbox**，它自动签出 FreeBSD 源码树的某个特定版本并构建它。
* 一个监控脚本 **tbmaster**，它监视各个 Tinderbox 实例，记录它们的输出，并发送失败通知邮件。
* 一个名为 **index.cgi** 的 CGI 脚本，它读取一组 tbmaster 日志，并呈现一份易于阅读的 HTML 摘要。
* 一组构建服务器，持续测试 FreeBSD 最重要的代码分支的顶端。
* 一个 Web 服务器，保存一整套 Tinderbox 日志，并显示最新的摘要。

这些脚本由 Dag-Erling Smørgrav（[des@FreeBSD.org](mailto:des@FreeBSD.org)）开发并维护，如今已从最初以 shell 脚本编写的形式改用 Perl 编写。所有脚本和配置文件都保存在 [/projects/tinderbox/](https://www.freebsd.org/cgi/cvsweb.cgi/projects/tinderbox/)。

关于现阶段 tinderbox 和 tbmaster 脚本的更多信息，请参阅它们各自的手册页：tinderbox(1) 和 tbmaster(1)。

## 6.3. index.cgi 脚本 {#_6-3-index-cgi-脚本}

**index.cgi** 脚本生成 Tinderbox 和 tbmaster 日志的 HTML 摘要。尽管如名字所示，它最初是用作 CGI 脚本的，但该脚本也可以从命令行或 [cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html) 作业中运行；在这种情况下，它会在脚本所在的目录中查找日志。它会自动检测所处的上下文，在作为 CGI 脚本运行时生成 HTTP 头。它符合 XHTML 标准，并使用 CSS 设置样式。

脚本在 `main()` 块中开始，首先试图确认自己正运行在官方的 Tinderbox 网站上。如果不是，就会生成一个指明它并非官方站点的页面，并提供一个指向官方站点的 URL。

接着，它扫描日志目录，获取有哪些配置、分支和架构存在日志文件的清单，以免把列表硬编码进脚本，落得出现空行或空列的下场。这一信息来自符合以下模式的日志文件名：

```sh,label=sh
tinderbox-$config-$branch-$arch-$machine.{brief,full}
```

官方 Tinderbox 构建服务器上所用的配置，按其构建的分支来命名。例如，`releng_8` 配置用于构建 `RELENG_8` 以及所有仍受支持的发行分支。

一旦整个启动过程都成功完成，就会为每个配置调用 `do_config()`。

`do_config()` 函数为一个 Tinderbox 配置生成 HTML。

它的工作方式是：先输出一行表头，然后遍历使用指定配置的每一次分支构建，按下面的方式为每一次输出一行结果：

* 对每个配置：
  * 对该架构下的每台机器：
    * 如果存在简略日志文件，则：
      * 调用 `success()` 判断构建的结果。
      * 输出修改大小。
      * 输出简略日志文件的大小，并附一个指向日志文件本身的链接。
      * 如果还存在完整日志文件，则：
        * 输出完整日志文件的大小，并附一个指向日志文件本身的链接。
    * 否则：
      * 不输出任何内容。

上面提到的 `success()` 函数会扫描简略日志文件，查找字符串 “tinderbox run completed”，以判断构建是否成功。

配置和分支按分支等级排序。等级的计算方式如下：

* `HEAD` 和 `CURRENT` 的等级为 9999。
* `RELENG_x` 的等级为 **xx**99。
* `RELENG_x_y` 的等级为 *xxyy*。

这意味着 `HEAD` 的等级总是最高，`RELENG` 分支按数字顺序排列，每个 `STABLE` 分支的等级都高于由它派生出的发行分支。例如，对 FreeBSD 8 来说，从高到低的顺序是：

* `RELENG_8`（分支等级 899）。
* `RELENG_8_3`（分支等级 803）。
* `RELENG_8_2`（分支等级 802）。
* `RELENG_8_1`（分支等级 801）。
* `RELENG_8_0`（分支等级 800）。

Tinderbox 为表格中每个单元格使用的颜色由 CSS 定义。构建成功以绿色文字显示；构建失败以红色文字显示。随着距相应构建的时间推移，颜色会逐渐褪去，每过半小时颜色就更接近灰色。

## 6.4. 官方构建服务器 {#_6-4-官方构建服务器}

官方 Tinderbox 构建服务器由 [Sentex Data Communications](https://www.sentex.ca) 托管，该公司也托管着 FreeBSD Netperf 集群。

目前共有三台构建服务器：

**freebsd-current.sentex.ca** 构建：

* `HEAD`，适用于 amd64、arm、i386、i386/pc98、ia64、mips、powerpc、powerpc64 和 sparc64。
* `RELENG_9` 以及受支持的 9.*X* 分支，适用于 amd64、arm、i386、i386/pc98、ia64、mips、powerpc、powerpc64 和 sparc64。

**freebsd-stable.sentex.ca** 构建：

* `RELENG_8` 以及受支持的 8.*X* 分支，适用于 amd64、i386、i386/pc98、ia64、mips、powerpc 和 sparc64。

**freebsd-legacy.sentex.ca** 构建：

* `RELENG_7` 以及受支持的 7.*X* 分支，适用于 amd64、i386、i386/pc98、ia64、powerpc 和 sparc64。

## 6.5. 官方摘要站点 {#_6-5-官方摘要站点}

来自官方构建服务器的摘要和日志可在 [https://tinderbox.FreeBSD.org](https://tinderbox.FreeBSD.org) 在线获取，它由 Dag-Erling Smørgrav（[des@FreeBSD.org](mailto:des@FreeBSD.org)）托管，设置方式如下：

* 一个 [cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html) 作业定时检查构建服务器，并用 [rsync(1)](https://man.freebsd.org/cgi/man.cgi?query=rsync&sektion=1&format=html) 下载任何新的日志文件。
* Apache 被设置为把 **index.cgi** 用作 `DirectoryIndex`。
