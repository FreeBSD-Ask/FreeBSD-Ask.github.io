+++
title = "镜像 FreeBSD"
template = "page.html"
weight = 29
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/jing-xiang-freebsd.md"
nav_key = "project-articles/jing-xiang-freebsd"
edit_path = "jing-xiang-freebsd.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "旧版 FreeBSD 发布工程", path = "@/project-articles/jiu-gongcheng.md" }
next = { title = "可插拔认证模块（PAM）", path = "@/project-articles/ke-cha-ba-ren-zheng-mo-kuai-pam.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "镜像 FreeBSD\n镜像 FreeBSD { 镜像 freebsd} 原文：Mirroring FreeBSD 摘要 { 摘要} 本文是镜像 FreeBSD 网站、FTP 服务器等资源的综合指南，面向镜像站管理员。文章仍在撰写之中。 注意 我们目前不接受新的社区镜像。 1. 联系信息 { 1 联系信息} 镜像系统协调员可通过电子邮件联系：mirror admin@FreeBSD.org。此外还设有 FreeBSD 镜像站点邮件列表。 2. FreeBSD 镜像的要求 { 2 freebsd 镜像的要求} 2.1. 磁盘空间 { 2 1 磁盘空间} 磁盘空间是最重要的要求之一。取决于你想要镜像的发行版本、架构与完整程度，可能消耗大量磁盘空间。还要记住， 官方 镜像大概必须保持完整。网页则应始终完整镜像。另请注意，此处给出的数字反映的是当前状态（12.0 RELEASE/11.3 RELEASE 时）。后续的开发与发布只会增加所需容量。此外，务必预留一些（约 10 20%）额外空间，以防万一。以下为近似数字： 完整的 FTP 发行集：1.4 TB CTM 增量：10 GB 网页：1 GB 当前 FTP 发行集的磁盘占用情况见 ftp://ftp.FreeBSD.org/pub/FreeBSD/dir.sizes。 2.2. 网络连接与带宽 { 2 2 网络连接与带宽} 当然，你需要接入互联网。所需带宽取决\n镜像 FreeBSD {#镜像-freebsd}\n摘要 {#摘要}\n1. 联系信息 {#_1-联系信息}\n2. FreeBSD 镜像的要求 {#_2-freebsd-镜像的要求}\n2.1. 磁盘空间 {#_2-1-磁盘空间}\n2.2. 网络连接与带宽 {#_2-2-网络连接与带宽}\n2.3. 系统要求、CPU、RAM {#_2-3-系统要求、cpu、ram}\n2.4. 需要提供的服务 {#_2-4-需要提供的服务}\n2.4.1. FTP（FTP 文件集必需） {#_2-4-1-ftp-ftp-文件集必需}\n2.4.2. Rsync（FTP 文件集可选） {#_2-4-2-rsync-ftp-文件集可选}\n2.4.3. HTTP（网页必需，FTP 文件集可选） {#_2-4-3-http-网页必需-ftp-文件集可选}\n3. 如何镜像 FreeBSD {#_3-如何镜像-freebsd}\n3.1. 镜像 FTP 站点 {#_3-1-镜像-ftp-站点}\n3.2. 镜像 WWW 页面 {#_3-2-镜像-www-页面}\n3.3. 镜像软件包 {#_3-3-镜像软件包}\n3.4. 我应该多久镜像一次？ {#_3-4-我应该多久镜像一次}\n4. 从哪里镜像 {#_4-从哪里镜像}\n4.1. 关于组织方式的几点说明 {#_4-1-关于组织方式的几点说明}\n4.2. 那么，我到底该从哪里获取这些内容？ {#_4-2-那么-我到底该从哪里获取这些内容}\n4.2.1. 我只想从某个地方镜像 {#_4-2-1-我只想从某个地方镜像}\n4.2.2. 我是官方镜像，哪个站点适合我？ {#_4-2-2-我是官方镜像-哪个站点适合我}\n4.2.3. 我想访问主站 {#_4-2-3-我想访问主站}\n4.2.3.1. ftp-master.FreeBSD.org {#_4-2-3-1-ftp-master-freebsd-org}\n5. 官方镜像 {#_5-官方镜像}\n5.1. 官方（Tier-1）镜像的特殊要求 {#_5-1-官方-tier-1-镜像的特殊要求}\n5.2. 那么如何成为官方镜像？ {#_5-2-那么如何成为官方镜像}\n6. 镜像站点的一些统计数据 {#_6-镜像站点的一些统计数据}\n6.1. FTP 站点统计数据 {#_6-1-ftp-站点统计数据}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 镜像 FreeBSD {#镜像-freebsd}

- 原文：[Mirroring FreeBSD](https://docs.freebsd.org/en/articles/hubs/)

## 摘要 {#摘要}

本文是镜像 FreeBSD 网站、FTP 服务器等资源的综合指南，面向镜像站管理员。文章仍在撰写之中。

> **注意**
>
> 我们目前不接受新的社区镜像。

## 1. 联系信息 {#_1-联系信息}

镜像系统协调员可通过电子邮件联系：[mirror-admin@FreeBSD.org](mailto:mirror-admin@FreeBSD.org)。此外还设有 [FreeBSD 镜像站点邮件列表](https://lists.freebsd.org/subscription/freebsd-hubs)。

## 2. FreeBSD 镜像的要求 {#_2-freebsd-镜像的要求}

### 2.1. 磁盘空间 {#_2-1-磁盘空间}

磁盘空间是最重要的要求之一。取决于你想要镜像的发行版本、架构与完整程度，可能消耗大量磁盘空间。还要记住，*官方*镜像大概必须保持完整。网页则应始终完整镜像。另请注意，此处给出的数字反映的是当前状态（12.0-RELEASE/11.3-RELEASE 时）。后续的开发与发布只会增加所需容量。此外，务必预留一些（约 10-20%）额外空间，以防万一。以下为近似数字：

- 完整的 FTP 发行集：1.4 TB
- CTM 增量：10 GB
- 网页：1 GB

当前 FTP 发行集的磁盘占用情况见 [ftp://ftp.FreeBSD.org/pub/FreeBSD/dir.sizes](ftp://ftp.FreeBSD.org/pub/FreeBSD/dir.sizes)。

### 2.2. 网络连接与带宽 {#_2-2-网络连接与带宽}

当然，你需要接入互联网。所需带宽取决于你打算如何使用镜像。如果只是想为本站点或内网镜像 FreeBSD 的某些部分供本地使用，所需带宽会远小于把文件公开提供的情形。如果打算成为官方镜像，所需带宽还会更高。此处只能给出粗略估算：

- 本地站点，不对外提供访问：基本没有最低要求，但低于 2 Mbps 可能使同步过慢。
- 非官方公开站点：34 Mbps 大概是个不错的起点。
- 官方站点：建议 100 Mbps 以上，且主机应尽可能靠近边界路由器接入。

### 2.3. 系统要求、CPU、RAM {#_2-3-系统要求、cpu、ram}

这取决于预计的客户端数量，而该数量由服务器的策略决定。它还会受你想要提供的服务类型影响。单纯的 FTP 或 HTTP 服务或许不需要大量资源。若提供 rsync 就要当心，rsync 被视为内存消耗大户，会对 CPU 与内存需求产生很大影响。以下只是示例，仅给出非常粗略的参考。

对于访问量中等且提供 rsync 的站点，可以考虑一颗主流的 800 MHz 到 1 GHz 的 CPU，以及至少 512 MB 内存。这大概是*官方*站点所需的最低配置。

对于访问频繁的站点，你肯定需要更多内存（可把 2 GB 作为不错的起点），可能还需要更多 CPU，这也意味着你可能得选择 SMP 系统。

你还应考虑快速的磁盘子系统。对 SVN 仓库的操作需要快速的磁盘子系统（强烈建议使用 RAID）。自带缓存的 SCSI 控制器也能提升速度，因为这些服务大多会对磁盘进行大量小改动。

### 2.4. 需要提供的服务 {#_2-4-需要提供的服务}

每个镜像站都必须提供一组核心服务。除这些必需服务之外，还有一些可选服务供服务器管理员选择提供。本节说明你可以提供哪些服务，以及如何实施。

#### 2.4.1. FTP（FTP 文件集必需） {#_2-4-1-ftp-ftp-文件集必需}

这是最基本的服务之一，每个对外提供公共 FTP 发行集的镜像站都必须提供。FTP 访问必须是匿名的，且不允许设置上传与下载的比率（这本来就是个荒唐的做法）。不需要提供上传能力（对 FreeBSD 文件空间也*绝不*允许开放上传）。此外，FreeBSD 存档应位于路径 **/pub/FreeBSD** 下。

可用于搭建匿名 FTP 的软件很多（按字母顺序排列）：

- `/usr/libexec/ftpd`：FreeBSD 自带的 ftpd 即可使用。务必阅读 [ftpd(8)](https://man.freebsd.org/cgi/man.cgi?query=ftpd&sektion=8&format=html)。
- [ftp/ncftpd](https://cgit.freebsd.org/ports/tree/ftp/ncftpd/)：商业软件包，教育用途免费。
- [ftp/oftpd](https://cgit.freebsd.org/ports/tree/ftp/oftpd/)：以安全为主要设计目标的 ftpd。
- [ftp/proftpd](https://cgit.freebsd.org/ports/tree/ftp/proftpd/)：模块化且非常灵活的 ftpd。
- [ftp/pure-ftpd](https://cgit.freebsd.org/ports/tree/ftp/pure-ftpd/)：另一款以安全为考量的 ftpd。
- [ftp/twoftpd](https://cgit.freebsd.org/ports/tree/ftp/twoftpd/)：同上。
- [ftp/vsftpd](https://cgit.freebsd.org/ports/tree/ftp/vsftpd/)：以“非常安全”著称的 ftpd。

FreeBSD 的 `ftpd`、`proftpd`，或许还有 `ncftpd`，属于最常用的几款 FTP 服务器。其余几款在镜像站中用户不多。需要考虑的一点是，你可能需要灵活限制并发连接数，从而限制网络带宽与系统资源的消耗。

#### 2.4.2. Rsync（FTP 文件集可选） {#_2-4-2-rsync-ftp-文件集可选}

人们常提供 rsync 以访问 FreeBSD 的 FTP 区域内容，这样其他镜像站可以把你的系统当作源。该协议在许多方面与 FTP 不同。它更节省带宽，因为文件发生变化时只传输文件之间的差异，而非整个文件。rsync 的每个实例确实需要相当多的内存，具体大小取决于所同步模块的规模，即目录与文件的数量。rsync 可用 `rsh` 与 `ssh`（现为默认）作为传输方式，也可用自有协议进行独立访问（这是公共 rsync 服务器的首选方式）。可以施加认证、连接数限制及其他限制。目前只有一款软件包可用：

- [net/rsync](https://cgit.freebsd.org/ports/tree/net/rsync/)

#### 2.4.3. HTTP（网页必需，FTP 文件集可选） {#_2-4-3-http-网页必需-ftp-文件集可选}

如果你想提供 FreeBSD 网页，就需要安装 Web 服务器。你也可以选择通过 HTTP 提供 FTP 文件集。Web 服务器软件由镜像管理员自行选定。以下是几种最流行的选择：

- [www/apache24](https://cgit.freebsd.org/ports/tree/www/apache24/)：Apache 仍是互联网上部署最广泛的 Web 服务器之一，FreeBSD 项目也大量使用它。
- [www/boa](https://cgit.freebsd.org/ports/tree/www/boa/)：Boa 是一款单任务 HTTP 服务器。与传统 Web 服务器不同，它不会为每个到来的连接 fork，也不会为处理多个连接而 fork 出自身的多个副本。不过，对纯静态内容它应当能提供相当出色的性能。
- [www/cherokee](https://cgit.freebsd.org/ports/tree/www/cherokee/)：Cherokee 是一款速度很快、灵活且易于配置的 Web 服务器。它支持当下广泛使用的技术：FastCGI、SCGI、PHP、CGI、SSL/TLS 加密连接、虚拟主机、用户认证、动态编码与负载均衡。它还能生成与 Apache 兼容的日志文件。
- [www/lighttpd](https://cgit.freebsd.org/ports/tree/www/lighttpd/)：lighttpd 是一款安全、快速、合规且非常灵活的 Web 服务器，已针对高性能环境优化。与其他 Web 服务器相比，它的内存占用很低，并且会留意 CPU 负载。
- [www/nginx](https://cgit.freebsd.org/ports/tree/www/nginx/)：nginx 是一款高性能边缘 Web 服务器，内存占用低，并具备构建现代高效 Web 基础设施的关键特性。这些特性包括 HTTP 服务器、HTTP 与邮件反向代理、缓存、负载均衡、压缩、请求限流、连接复用与重用、SSL 卸载以及 HTTP 媒体流。
- [www/thttpd](https://cgit.freebsd.org/ports/tree/www/thttpd/)：如果要提供大量静态内容，你可能会发现使用 thttpd 这类程序比其他方案更高效。它还针对 FreeBSD 上的优异性能做了优化。

## 3. 如何镜像 FreeBSD {#_3-如何镜像-freebsd}

好了，你现在了解了各项要求以及如何提供服务，但还不知道如何取得内容。:-) 本节说明如何实际镜像 FreeBSD 的各个部分、该用什么工具，以及从哪里镜像。

### 3.1. 镜像 FTP 站点 {#_3-1-镜像-ftp-站点}

FTP 区域是需要镜像的数据中最大的一块。它包括网络安装所需的*发行集*、实际上是检出源码树快照的*分支*、用于把安装发行版写入 CD-ROM 的*ISO 镜像*、一个活动文件系统，以及 Ports 树的快照。这些内容自然涵盖了多种 FreeBSD 版本与多种架构。

镜像 FTP 区域的最佳方式是 rsync。你可以安装 Port [net/rsync](https://cgit.freebsd.org/ports/tree/net/rsync/)，然后用 rsync 与上游主机同步。前文“Rsync（FTP 文件集可选）”一节介绍过 rsync。由于 rsync 访问并非必需，你中意的上游站点未必允许。你可能得四处找一找，才能找到允许 rsync 访问的站点。

> **注意**
>
> 由于 rsync 客户端数量会显著影响服务器，多数管理员会为自己的服务器设定限制。作为镜像站，你应向所要同步的站点维护者询问其政策，或许还可为你的主机申请例外（毕竟你是镜像站）。

镜像 FreeBSD 的命令行大致如下：

```sh,label=sh
% rsync -vaHz --delete rsync://ftp4.de.FreeBSD.org/FreeBSD/ /pub/FreeBSD/
```

关于 rsync 可用的各种选项，请查阅 rsync 文档，该文档也可在 [https://rsync.samba.org/](https://rsync.samba.org/) 找到。如果你同步的是整个模块（而非子目录），要注意模块目录（此处为“FreeBSD”）不会被创建，因此不能省略目标目录。此外，你也许想搭一套脚本框架，通过 [cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html) 调用这类命令。

### 3.2. 镜像 WWW 页面 {#_3-2-镜像-www-页面}

> **警告**
>
> 自 2021-01-25 文档迁移至 Hugo/Asciidoctor 以来，用 rsync 镜像网站已不再可行。

目前正在研究借助[官方基础设施](https://docs.freebsd.org/en/books/handbook/mirrors/)实现网站镜像。

对于以前的网站镜像，如今实现网站镜像的办法是：用网站将要托管的目标地址在本地构建网站。

```sh,label=sh
% cd website && env HUGO_baseURL="https://www.XX.freebsd.org/" make
```

关于构建工具的更多细节，见 [FreeBSD Documentation Project Primer for New Contributors 的“概述”一节](https://docs.freebsd.org/en/books/fdp-primer/overview/#overview-quick-start)。

> **注意**
>
> 注意，网站已拆分为 www.FreeBSD.org 与 docs.FreeBSD.org，两者之间有链接；此外，目前 `HUGO_baseURL` 变量无法覆盖所有链接，因此不鼓励镜像网站。

### 3.3. 镜像软件包 {#_3-3-镜像软件包}

由于对带宽、存储与管理的需求极高，FreeBSD 项目已决定不允许公开镜像软件包。对于机器众多的站点，为 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 进程运行一个缓存 HTTP 代理可能更有利。另一种做法是运行类似下面的命令，抓取特定软件包及其依赖：

```sh,label=sh
% pkg fetch -d -o /usr/local/mirror vim
```

抓到这些包之后，必须运行下面的命令生成仓库元数据：

```sh,label=sh
% pkg repo /usr/local/mirror
```

包抓取完毕、仓库元数据生成之后，再通过 HTTP 向客户端机器提供这些包。更多信息见 [pkg(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg&sektion=8&format=html) 手册页，尤其是 [pkg-repo(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-repo&sektion=8&format=html) 页面。

### 3.4. 我应该多久镜像一次？ {#_3-4-我应该多久镜像一次}

每个镜像站至少应每天更新一次。肯定需要一个带锁、可防止多个实例同时运行的脚本，由 [cron(8)](https://man.freebsd.org/cgi/man.cgi?query=cron&sektion=8&format=html) 调度执行。由于几乎每位管理员都有自己的做法，无法给出具体步骤。大致可以这样：

1. 把运行镜像程序的命令写进脚本。建议使用纯 `/bin/sh` 脚本。
2. 加上输出重定向，把诊断信息记入文件。
3. 测试脚本能否正常工作，并检查日志。
4. 用 [crontab(1)](https://man.freebsd.org/cgi/man.cgi?query=crontab&sektion=1&format=html) 把脚本加入相应用户的 [crontab(5)](https://man.freebsd.org/cgi/man.cgi?query=crontab&sektion=5&format=html)。该用户应与运行 FTP 守护进程的用户不同，这样当 FTP 区域内的文件权限不是所有人可读时，匿名 FTP 就无法访问这些文件。这一步用于“暂存”发行版——确保所有官方镜像站在发布日都具备全部必要的发行文件。

以下是一些推荐的频率：

- FTP 文件集：每日
- WWW 页面：每日

## 4. 从哪里镜像 {#_4-从哪里镜像}

这个问题很重要，所以本节会花些篇幅解释背景。我们会反复强调：在任何情况下都不应从 `ftp.FreeBSD.org` 镜像。

### 4.1. 关于组织方式的几点说明 {#_4-1-关于组织方式的几点说明}

镜像按国家组织。所有官方镜像都有形如 `ftpN.CC.FreeBSD.org` 的 DNS 条目。*CC*（即国家代码）是该镜像所在国家的*顶级域名*（TLD）。*N* 是一个数字，表示该主机在该国是第 *N* 个镜像（`wwwN.CC.FreeBSD.org` 等也是如此）。有些镜像没有 *CC* 部分。这些镜像站连接质量很好，能承载大量并发用户。`ftp.FreeBSD.org` 实际上是两台机器，一台目前在丹麦，另一台在美国。它*不是*主站，绝不应作为镜像源。大量在线文档把“交互式”用户引向 `ftp.FreeBSD.org`，因此自动镜像系统应另找一台机器作为镜像源。

此外还存在镜像的层级结构，用*层级*（tier）来描述。主站不被提及，但可以称为 *Tier-0*。从这些站点镜像的镜像站可视为 *Tier-1*，从 *Tier-1* 镜像站再次镜像的则是 *Tier-2*，依此类推。鼓励官方站点处于较低层级，但层级越低，要求就越高，具体见前文“FreeBSD 镜像的要求”一节。此外，对低层级镜像站的访问可能受限，对主站的访问则必定受限。层级结构并不体现在 DNS 中，除主站外通常也没有任何文档记载。不过，编号较小（如 1-4）的官方镜像通常是 *Tier-1*（这只是一点粗略提示，并无定规）。

### 4.2. 那么，我到底该从哪里获取这些内容？ {#_4-2-那么-我到底该从哪里获取这些内容}

在任何情况下都不应从 `ftp.FreeBSD.org` 镜像。简短的回答是：从在互联网意义上离你最近、或能给你最快访问速度的站点镜像。

#### 4.2.1. 我只想从某个地方镜像 {#_4-2-1-我只想从某个地方镜像}

如果你没有特别的打算或要求，前文“那么，我到底该从哪里获取这些内容？”一节的结论同样适用。也就是说：

1. 考察哪些站点提供最快的访问（跳数、往返时间），并提供你打算使用的服务（如 rsync）。
2. 联系选定站点的管理员，说明你的请求，并询问其条款与政策。
3. 按上文所述配置你的镜像。

#### 4.2.2. 我是官方镜像，哪个站点适合我？ {#_4-2-2-我是官方镜像-哪个站点适合我}

总体而言，前文“我只想从某个地方镜像”一节的说明仍然适用。当然，你也许会更看重上游应处于较低层级这一点。关于*官方*镜像还有一些其他考虑，见后文“官方镜像”一节。

#### 4.2.3. 我想访问主站 {#_4-2-3-我想访问主站}

如果你有充分的理由与前提条件，可能会想要并取得访问某个主站的权限。对这些站点的访问通常受限，并有专门的访问政策。如果你已经是*官方*镜像，这无疑有助于获得访问权限。在其他情况下，请先确认你的国家确实还需要另一个镜像。如果该国已有三个或更多镜像，请先询问“区域管理员”（[hostmaster@CC.FreeBSD.org](mailto:hostmaster@CC.FreeBSD.org)）或 [FreeBSD 镜像站点邮件列表](https://lists.freebsd.org/subscription/freebsd-hubs)。

当初帮你成为*官方*镜像的人，应当也帮你取得了合适上游主机的访问权限，无论是某个主站还是合适的 Tier-1 站点。如果没有，你可以发邮件到 [mirror-admin@FreeBSD.org](mailto:mirror-admin@FreeBSD.org) 请求协助。

FTP 文件集只有一个主站。

##### 4.2.3.1. ftp-master.FreeBSD.org {#_4-2-3-1-ftp-master-freebsd-org}

这是 FTP 文件集的主站。

`ftp-master.FreeBSD.org` 除 FTP 外还提供 rsync 访问。详见前文“镜像 FTP 站点”一节。

此外，也鼓励镜像站允许他人用 rsync 访问 FTP 内容，因为这些站点属于 **Tier-1** 镜像。

## 5. 官方镜像 {#_5-官方镜像}

官方镜像是指：

- a) 拥有 `FreeBSD.org` 的 DNS 条目（通常是 CNAME）。
- b) 在 FreeBSD 文档（如手册）中被列为官方镜像。

官方镜像的界定标准大致如此。官方镜像不一定是 **Tier-1** 镜像，不过你大概找不到并非官方的 **Tier-1** 镜像。

### 5.1. 官方（Tier-1）镜像的特殊要求 {#_5-1-官方-tier-1-镜像的特殊要求}

很难对所有官方镜像统一规定要求，因为项目在这方面多少有些宽容。比较容易说明的是*官方 Tier-1 镜像*必须满足哪些要求。其他官方镜像可以把这些要求视为一个**应当**遵守的准则。

Tier-1 镜像必须：

- 承载完整的文件集
- 允许其他镜像站访问
- 提供 FTP 与 rsync 访问

此外，管理员应订阅 [FreeBSD 镜像站点邮件列表](https://lists.freebsd.org/subscription/freebsd-hubs)。订阅方法详见[此链接](https://docs.freebsd.org/en/books/handbook/eresources/#eresources-mail)。

> **重要**
>
> 对镜像站管理员，尤其是 Tier-1 镜像站管理员来说，查看[发布计划](https://www.FreeBSD.org/releng/)以了解下一个 FreeBSD 版本，是*非常*重要的。之所以重要，是因为它能告诉你下一个发行版的预定发布时间，从而让你有时间为此后的大流量高峰做准备。
>
> 同样重要的是，镜像站管理员应尽量让镜像保持最新（对 Tier-1 镜像更是如此）。如果 Mirror1 一段时间不更新，低层级镜像就会开始从 Mirror1 镜像旧数据，从而形成恶性循环……让你的镜像保持最新！

### 5.2. 那么如何成为官方镜像？ {#_5-2-那么如何成为官方镜像}

请联系集群管理员，联系方式见 [https://www.FreeBSD.org/administration/#t-clusteradm](https://www.FreeBSD.org/administration/#t-clusteradm)。

## 6. 镜像站点的一些统计数据 {#_6-镜像站点的一些统计数据}

以下是你常用镜像站的统计页面链接（也就是仅有的那些愿意提供统计数据的站点）。

### 6.1. FTP 站点统计数据 {#_6-1-ftp-站点统计数据}

- ftp.is.FreeBSD.org - [hostmaster@is.FreeBSD.org](mailto:hostmaster@is.FreeBSD.org) - [（带宽）](https://www.rhnet.is/status/draupnir/draupnir.html) [（FTP 进程）](http://www.rhnet.is/status/ftp/ftp-notendur.html) [（HTTP 进程）](http://www.rhnet.is/status/ftp/http-notendur.html)
- ftp2.ru.FreeBSD.org - [mirror@macomnet.ru](mailto:mirror@macomnet.ru) - [（带宽）](https://mirror.macomnet.net/mrtg/mirror.macomnet.net_195.128.64.25.html) [（HTTP 和 FTP 用户）](https://mirror.macomnet.net/mrtg/mirror.macomnet.net_proc.html)
