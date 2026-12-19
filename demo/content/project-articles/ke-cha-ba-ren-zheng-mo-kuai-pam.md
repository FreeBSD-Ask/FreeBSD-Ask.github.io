+++
title = "可插拔认证模块（PAM）"
template = "page.html"
weight = 30
date = 2026-12-15T22:08:18+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/ke-cha-ba-ren-zheng-mo-kuai-pam.md"
nav_key = "project-articles/ke-cha-ba-ren-zheng-mo-kuai-pam"
edit_path = "ke-cha-ba-ren-zheng-mo-kuai-pam.md"
updated = "2026-12-15T22:08:18+08:00"
prev = { title = "镜像 FreeBSD", path = "@/project-articles/jing-xiang-freebsd.md" }
next = { title = "Port 导师指南", path = "@/project-articles/port-dao-shi-zhi-nan.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "可插拔认证模块（PAM）\n可插拔认证模块（PAM） { 可插拔认证模块 pam} 原文：Pluggable Authentication Modules 摘要 { 摘要} 本文介绍可插拔认证模块（PAM）库的基本原理与机制，说明如何配置 PAM、如何把 PAM 集成到应用程序中，以及如何编写 PAM 模块。 1. 引言 { 1 引言} 可插拔认证模块（PAM）库是一套面向认证相关服务的通用 API。系统管理员只需安装新的 PAM 模块，就能添加新的认证方法；只需编辑配置文件，就能修改认证策略。 PAM 由 Sun Microsystems 的 Vipin Samar 与 Charlie Lai 于 1995 年定义并开发，此后变化不大。1997 年，Open Group 发布了 X/Open 单点登录（XSSO）初步规范，该规范对 PAM API 作了标准化，并为单点（更确切地说，集成）登录增加了扩展。截至本文撰写时，该规范尚未被采纳为标准。 本文主要讨论使用 OpenPAM 的 FreeBSD 5.x，但其内容同样适用于使用 Linux PAM 的 FreeBSD 4.x，以及 Linux、Solaris™ 等其他操作系统。 2. 术语与约定 { 2 术语与约定} 2.1. 定义 { 2 1 定义} 围绕 PAM 的术语相当混乱。Samar 与 Lai 的原始论文和 XSSO 规范都没有尝试为 PAM 涉\n可插拔认证模块（PAM） {#可插拔认证模块-pam}\n摘要 {#摘要}\n1. 引言 {#_1-引言}\n2. 术语与约定 {#_2-术语与约定}\n2.1. 定义 {#_2-1-定义}\n2.2. 使用示例 {#_2-2-使用示例}\n2.2.1. 客户端与服务器为同一实体 {#_2-2-1-客户端与服务器为同一实体}\nwhoami\n2.2.2. 客户端与服务器相互分离 {#_2-2-2-客户端与服务器相互分离}\n2.2.3. 示例策略 {#_2-2-3-示例策略}\n3. PAM 基本要素 {#_3-pam-基本要素}\n3.1. 功能组与原语 {#_3-1-功能组与原语}\n3.2. 模块 {#_3-2-模块}\n3.2.1. 模块命名 {#_3-2-1-模块命名}\n3.2.2. 模块版本 {#_3-2-2-模块版本}\n3.3. 链与策略 {#_3-3-链与策略}\n3.4. 事务 {#_3-4-事务}\n4. PAM 配置 {#_4-pam-配置}\n4.1. PAM 策略文件 {#_4-1-pam-策略文件}\n4.1.1. **/etc/pam.conf** {#_4-1-1-etc-pam-conf}\n4.1.2. **/etc/pam.d** {#_4-1-2-etc-pam-d}\ncd /etc/pam.d\nln -s su sudo\n4.1.3. 策略搜索顺序 {#_4-1-3-策略搜索顺序}\n4.2. 配置行的构成 {#_4-2-配置行的构成}\n4.3. 策略 {#_4-3-策略}\n5. FreeBSD PAM 模块 {#_5-freebsd-pam-模块}\n5.1. [pam_deny(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_deny&sektion=8&format=html) {#_5-1-pam-deny-8}\n5.2. [pam_echo(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_echo&sektion=8&format=html) {#_5-2-pam-echo-8}\n5.3. [pam_exec(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_exec&sektion=8&format=html) {#_5-3-pam-exec-8}\n5.4. [pam_ftpusers(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ftpusers&sektion=8&format=html) {#_5-4-pam-ftpusers-8}\n5.5. [pam_group(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_group&sektion=8&format=html) {#_5-5-pam-group-8}\n5.6. [pam_guest(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_guest&sektion=8&format=html) {#_5-6-pam-guest-8}\n5.7. [pam_krb5(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_krb5&sektion=8&format=html) {#_5-7-pam-krb5-8}\n5.8. [pam_ksu(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ksu&sektion=8&format=html) {#_5-8-pam-ksu-8}\n5.9. [pam_lastlog(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_lastlog&sektion=8&format=html) {#_5-9-pam-lastlog-8}\n5.10. [pam_login_access(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_login_access&sektion=8&format=html) {#_5-10-pam-login-access-8}\n5.11. [pam_nologin(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_nologin&sektion=8&format=html) {#_5-11-pam-nologin-8}\n5.12. [pam_passwdqc(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_passwdqc&sektion=8&format=html) {#_5-12-pam-passwdqc-8}\n5.13. [pam_permit(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_permit&sektion=8&format=html) {#_5-13-pam-permit-8}\n5.14. [pam_radius(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_radius&sektion=8&format=html) {#_5-14-pam-radius-8}\n5.15. [pam_rhosts(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_rhosts&sektion=8&format=html) {#_5-15-pam-rhosts-8}\n5.16. [pam_rootok(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_rootok&sektion=8&format=html) {#_5-16-pam-rootok-8}\n5.17. [pam_securetty(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_securetty&sektion=8&format=html) {#_5-17-pam-securetty-8}\n5.18. [pam_self(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_self&sektion=8&format=html) {#_5-18-pam-self-8}\n5.19. [pam_ssh(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ssh&sektion=8&format=html) {#_5-19-pam-ssh-8}\n5.20. [pam_tacplus(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_tacplus&sektion=8&format=html) {#_5-20-pam-tacplus-8}\n5.21. [pam_unix(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_unix&sektion=8&format=html) {#_5-21-pam-unix-8}\n6. PAM 应用程序编程 {#_6-pam-应用程序编程}\n7. PAM 模块编程 {#_7-pam-模块编程}\n附录 A：示例 PAM 应用程序 {#附录-a-示例-pam-应用程序}\n附录 B：示例 PAM 模块 {#附录-b-示例-pam-模块}\n附录 C：示例 PAM 对话函数 {#附录-c-示例-pam-对话函数}\n进一步阅读 {#进一步阅读}\n论文 {#论文}\n用户手册 {#用户手册}\n相关网页 {#相关网页}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 可插拔认证模块（PAM） {#可插拔认证模块-pam}

- 原文：[Pluggable Authentication Modules](https://docs.freebsd.org/en/articles/pam/)

## 摘要 {#摘要}

本文介绍可插拔认证模块（PAM）库的基本原理与机制，说明如何配置 PAM、如何把 PAM 集成到应用程序中，以及如何编写 PAM 模块。

## 1. 引言 {#_1-引言}

可插拔认证模块（PAM）库是一套面向认证相关服务的通用 API。系统管理员只需安装新的 PAM 模块，就能添加新的认证方法；只需编辑配置文件，就能修改认证策略。

PAM 由 Sun Microsystems 的 Vipin Samar 与 Charlie Lai 于 1995 年定义并开发，此后变化不大。1997 年，Open Group 发布了 X/Open 单点登录（XSSO）初步规范，该规范对 PAM API 作了标准化，并为单点（更确切地说，集成）登录增加了扩展。截至本文撰写时，该规范尚未被采纳为标准。

本文主要讨论使用 OpenPAM 的 FreeBSD 5.x，但其内容同样适用于使用 Linux-PAM 的 FreeBSD 4.x，以及 Linux、Solaris™ 等其他操作系统。

## 2. 术语与约定 {#_2-术语与约定}

### 2.1. 定义 {#_2-1-定义}

围绕 PAM 的术语相当混乱。Samar 与 Lai 的原始论文和 XSSO 规范都没有尝试为 PAM 涉及的各类行为主体与实体正式下定义，而它们确实使用（却未加定义）的术语有时具有误导性且含义模糊。首次尝试建立一致且无歧义术语体系的，是 Andrew G. Morgan（Linux-PAM 的作者）于 1999 年撰写的一篇白皮书。Morgan 的术语选择是巨大的进步，但在本文作者看来仍远非完美。下文为 PAM 涉及的所有行为主体与实体给出精确、明确的定义，其思路深受 Morgan 启发。

- **account（账户）**：申请者向仲裁者索取的一组凭证。
- **applicant（申请者）**：请求认证的用户或实体。
- **arbitrator（仲裁者）**：拥有验证申请者凭证所需特权，并有权批准或拒绝请求的用户或实体。
- **chain（链）**：为响应 PAM 请求而依次调用的一串模块。链中包含调用模块的顺序、传给模块的参数，以及如何解释模块返回结果的信息。
- **client（客户端）**：代表申请者发起认证请求，并从申请者处获取所需认证信息的应用程序。
- **facility（功能组）**：PAM 提供的四类基本功能之一，即认证、账户管理、会话管理与认证令牌更新。
- **module（模块）**：实现某一特定认证功能组的一个或多个相关函数的集合，打包为一个（通常可动态加载的）二进制文件，并以单个名称标识。
- **policy（策略）**：描述如何处理某一服务的 PAM 请求的完整配置语句集。策略通常由四条链组成，每个功能组一条，不过有些服务并不使用全部四个功能组。
- **server（服务器）**：代表仲裁者与客户端交互、取回认证信息、验证申请者凭证并批准或拒绝请求的应用程序。
- **service（服务）**：提供相似或相关功能、需要相似认证方式的一类服务器。PAM 策略按服务定义，因此所有声明同一服务名的服务器都受同一策略约束。
- **session（会话）**：服务器向申请者提供服务的上下文。PAM 四个功能组之一的会话管理，专门负责建立与拆除这一上下文。
- **token（令牌）**：与账户关联的一段信息，例如密码或口令，申请者必须提供它来证明身份。
- **transaction（事务）**：同一申请者对同一服务器的同一实例发出的一串请求，从认证与会话建立开始，到会话拆除结束。

### 2.2. 使用示例 {#_2-2-使用示例}

本节的几个简单示例意在说明上文若干术语的含义。

#### 2.2.1. 客户端与服务器为同一实体 {#_2-2-1-客户端与服务器为同一实体}

下面这个简单的例子展示了 `alice` 用 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 切换到 `root`。

```sh,label=sh
% whoami
alice

% ls -l `which su`
-r-sr-xr-x  1 root  wheel  10744 Dec  6 19:06 /usr/bin/su

% su -
Password: xi3kiune
# whoami
root
```

- 申请者是 `alice`。
- 账户是 `root`。
- [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 进程同时充当客户端与服务器。
- 认证令牌是 `xi3kiune`。
- 仲裁者是 `root`，这也是 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 以 setuid `root` 运行的原因。

#### 2.2.2. 客户端与服务器相互分离 {#_2-2-2-客户端与服务器相互分离}

下面的例子展示了 `eve` 尝试向 `login.example.com` 发起 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 连接，请求以 `bob` 身份登录，并且登录成功。Bob 本该选个更好的密码！

```sh,label=sh
% whoami
eve

% ssh bob@login.example.com
bob@login.example.com's password:
% god
Last login: Thu Oct 11 09:52:57 2001 from 192.168.0.1
Copyright (c) 1980, 1983, 1986, 1988, 1990, 1991, 1993, 1994
	The Regents of the University of California.  All rights reserved.
FreeBSD 4.4-STABLE (LOGIN) 4: Tue Nov 27 18:10:34 PST 2001

Welcome to FreeBSD!
%

```

- 申请者是 `eve`。
- 客户端是 Eve 的 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 进程。
- 服务器是 `login.example.com` 上的 [sshd(8)](https://man.freebsd.org/cgi/man.cgi?query=sshd&sektion=8&format=html) 进程。
- 账户是 `bob`。
- 认证令牌是 `god`。
- 仲裁者是 `root`，尽管本例没有体现这一点。

#### 2.2.3. 示例策略 {#_2-2-3-示例策略}

以下是 FreeBSD 为 `sshd` 提供的默认策略：

```ini,label=ini
sshd	auth		required	pam_nologin.so	no_warn
sshd	auth		required	pam_unix.so	no_warn try_first_pass
sshd	account		required	pam_login_access.so
sshd	account		required	pam_unix.so
sshd	session		required	pam_lastlog.so	no_fail
sshd	password	required	pam_permit.so
```

- 该策略适用于 `sshd` 服务（并不一定只限于 [sshd(8)](https://man.freebsd.org/cgi/man.cgi?query=sshd&sektion=8&format=html) 服务器）。
- `auth`、`account`、`session` 与 `password` 是功能组。
- `pam_nologin.so`、`pam_unix.so`、`pam_login_access.so`、`pam_lastlog.so` 与 `pam_permit.so` 是模块。从这个例子可以清楚看出，`pam_unix.so` 至少提供两个功能组（认证与账户管理）。

## 3. PAM 基本要素 {#_3-pam-基本要素}

### 3.1. 功能组与原语 {#_3-1-功能组与原语}

PAM API 提供六种不同的认证原语，分属四个功能组，分述如下。

**`auth`**

*认证。* 该功能组负责认证申请者并建立账户凭证。它提供两个原语：

- [pam_authenticate(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_authenticate&sektion=3&format=html) 认证申请者，通常是请求认证令牌，并将其与数据库中存储的值或从认证服务器取得的值比较。
- [pam_setcred(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_setcred&sektion=3&format=html) 建立账户凭证，例如用户 ID、组成员关系与资源限制。

**`account`**

*账户管理。* 该功能组处理与认证无关的账户可用性问题，例如依据时段或服务器负载限制访问。它提供一个原语：

- [pam_acct_mgmt(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_acct_mgmt&sektion=3&format=html) 验证所请求的账户可用。

**`session`**

*会话管理。* 该功能组处理与会话建立和拆除相关的任务，例如登录记账。它提供两个原语：

- [pam_open_session(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_open_session&sektion=3&format=html) 执行与会话建立相关的任务：在 `utmp` 与 `wtmp` 数据库中添加记录，启动 SSH 代理等。
- [pam_close_session(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_close_session&sektion=3&format=html) 执行与会话拆除相关的任务：在 `utmp` 与 `wtmp` 数据库中添加记录，停止 SSH 代理等。

**`password`**

*密码管理。* 该功能组用于更改与账户关联的认证令牌，原因可能是令牌已经过期，也可能是用户希望更改它。它提供一个原语：

- [pam_chauthtok(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_chauthtok&sektion=3&format=html) 更改认证令牌，并可选地检查令牌是否足够难以猜测、是否曾被使用过等。

### 3.2. 模块 {#_3-2-模块}

模块是 PAM 中极为核心的概念；毕竟它就是“PAM”里的“M”。PAM 模块是一段自包含的程序代码，针对某一种机制实现一个或多个功能组中的原语；例如，认证功能组可用的机制包括 UNIX® 密码数据库、NIS、LDAP 与 Radius。

#### 3.2.1. 模块命名 {#_3-2-1-模块命名}

FreeBSD 把每种机制实现为一个单独的模块，命名为 `pam_mechanism.so`（例如 UNIX® 机制对应 `pam_unix.so`）。其他实现有时为不同功能组分别提供模块，并在模块名中同时包含功能组名与机制名。举一个例子，Solaris™ 有一个 `pam_dial_auth.so.1` 模块，常用于认证拨号用户。

#### 3.2.2. 模块版本 {#_3-2-2-模块版本}

FreeBSD 最早的 PAM 实现基于 Linux-PAM，没有为 PAM 模块使用版本号。这常常给旧版应用程序带来问题：它们可能链接到较旧版本的系统库，而系统没有办法加载所需模块的匹配版本。

OpenPAM 则不同，它查找与 PAM 库版本号相同（当前为 2）的模块，只有在无法加载带版本号的模块时才回退到不带版本号的模块。这样既能为旧版应用程序保留旧版模块，又能让新的（或新构建的）应用程序利用最新的模块。

Solaris™ 的 PAM 模块虽然通常带版本号，但并非真正的版本化，因为该编号是模块名的一部分，必须写进配置。

### 3.3. 链与策略 {#_3-3-链与策略}

服务器发起 PAM 事务时，PAM 库会尝试为 [pam_start(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_start&sektion=3&format=html) 调用中指定的服务加载策略。策略规定认证请求应如何处理，并定义在配置文件中。这是 PAM 的另一个核心概念：管理员只要编辑一个文本文件，就能调整系统的安全策略（取该词的广义）。

策略由四条链组成，每个 PAM 功能组一条。每条链都是一串配置语句，每条语句指定要调用的模块、传给该模块的若干（可选）参数，以及描述如何解释模块返回码的控制标志。

要理解 PAM 配置文件，必须先理解控制标志。控制标志共有五种：

**`binding`**

如果模块成功，且链中此前的模块均未失败，链立即终止，请求得到批准。如果模块失败，链的其余部分仍会执行，但请求最终被拒绝。

该控制标志由 Sun 在 Solaris™ 9（SunOS™ 5.9）中引入，OpenPAM 也支持它。

**`required`**

如果模块成功，链的其余部分继续执行，除非另有模块失败，请求得到批准。如果模块失败，链的其余部分同样会执行，但请求最终被拒绝。

**`requisite`**

如果模块成功，链的其余部分继续执行，除非另有模块失败，请求得到批准。如果模块失败，链立即终止，请求被拒绝。

**`sufficient`**

如果模块成功，且链中此前的模块均未失败，链立即终止，请求得到批准。如果模块失败，该模块被忽略，链的其余部分继续执行。

该标志的语义可能有些含混，尤其是把它用在一条链的最后一个模块时。如果实现支持，建议改用 `binding` 控制标志。

**`optional`**

模块会被执行，但结果被忽略。如果链中所有模块都标记为 `optional`，则所有请求一律获得批准。

服务器调用六种 PAM 原语之一时，PAM 会取出该原语所属功能组的链，按链中列出的顺序调用链里的每个模块，直到抵达链尾，或判定无需继续处理（可能因为某个 `binding` 或 `sufficient` 模块成功，也可能因为某个 `requisite` 模块失败）。当且仅当至少调用过一个模块，且所有非 `optional` 模块都成功时，请求才得到批准。

请注意，同一模块在同一链中列出多次虽然不很常见，却是可能的。例如，一个在目录服务器中查询用户名与密码的模块，可以带着不同的参数被多次调用，分别指定要联系的目录服务器。PAM 把同一链中同一模块的不同出现视为彼此独立、互不相关的模块。

### 3.4. 事务 {#_3-4-事务}

典型的 PAM 事务生命周期如下。请注意，其中任何一步失败，服务器都应向客户端报告合适的错误消息并中止事务。

1. 如有必要，服务器通过与 PAM 无关的机制获得仲裁者凭证——最常见的情形是它由 `root` 启动，或者自身以 setuid `root` 运行。
2. 服务器调用 [pam_start(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_start&sektion=3&format=html) 初始化 PAM 库，指定自身的服务名与目标账户，并注册合适的对话函数。
3. 服务器取得与事务相关的各种信息（例如申请者的用户名和客户端所在主机的名称），并用 [pam_set_item(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_set_item&sektion=3&format=html) 将其提交给 PAM。
4. 服务器调用 [pam_authenticate(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_authenticate&sektion=3&format=html) 认证申请者。
5. 服务器调用 [pam_acct_mgmt(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_acct_mgmt&sektion=3&format=html) 验证所请求的账户可用且有效。如果密码正确但已经过期，[pam_acct_mgmt(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_acct_mgmt&sektion=3&format=html) 会返回 `PAM_NEW_AUTHTOK_REQD` 而不是 `PAM_SUCCESS`。
6. 如果上一步返回 `PAM_NEW_AUTHTOK_REQD`，服务器随即调用 [pam_chauthtok(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_chauthtok&sektion=3&format=html)，强制客户端更改所请求账户的认证令牌。
7. 申请者此时已通过正确的认证，服务器调用 [pam_setcred(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_setcred&sektion=3&format=html) 建立所请求账户的凭证。它能做到这一点，是因为它代表仲裁者行事，并持有仲裁者的凭证。
8. 凭证正确建立之后，服务器调用 [pam_open_session(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_open_session&sektion=3&format=html) 建立会话。
9. 服务器随后提供客户端所请求的服务，例如为申请者提供一个 shell。
10. 服务客户端完毕后，服务器调用 [pam_close_session(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_close_session&sektion=3&format=html) 拆除会话。
11. 最后，服务器调用 [pam_end(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_end&sektion=3&format=html) 通知 PAM 库它已完成，可以释放在事务过程中分配的资源。

## 4. PAM 配置 {#_4-pam-配置}

### 4.1. PAM 策略文件 {#_4-1-pam-策略文件}

#### 4.1.1. **/etc/pam.conf** {#_4-1-1-etc-pam-conf}

传统的 PAM 策略文件是 **/etc/pam.conf**。该文件包含你系统上的全部 PAM 策略。文件的每一行描述链中的一步，如下所示：

```ini,label=ini
login   auth    required        pam_nologin.so  no_warn
```

字段依次为：服务名、功能组名、控制标志、模块名与模块参数。任何额外的字段都被解释为额外的模块参数。

每个服务与功能组的组合都会构建独立的链，因此同一服务与功能组内各行的出现顺序有意义，而各个服务与功能组的列出顺序没有意义。原始 PAM 论文中的示例按功能组对配置行分组，Solaris™ 自带的 **pam.conf** 仍然如此，而 FreeBSD 自带的配置按服务对配置行分组。两种做法都可以，也同样合理。

#### 4.1.2. **/etc/pam.d** {#_4-1-2-etc-pam-d}

OpenPAM 与 Linux-PAM 支持另一种配置机制，这也是 FreeBSD 首选的机制。在这种方案中，每个策略都放在一个独立文件里，文件名即该策略适用的服务名。这些文件存放在 **/etc/pam.d/** 目录下。

这些按服务划分的策略文件只有四个字段，而 **pam.conf** 有五个：服务名字段被省略。因此，与上一节 **pam.conf** 的示例行不同，**/etc/pam.d/login** 中的行应写成：

```ini,label=ini
auth    required        pam_nologin.so  no_warn
```

由于语法简化，可以把多个服务名链接到同一个策略文件，从而让多个服务共用同一策略。例如，要让 `su` 与 `sudo` 服务共用同一策略，可以这样做：

```sh,label=sh
# cd /etc/pam.d
# ln -s su sudo
```

之所以可行，是因为服务名由文件名决定，而不是在策略文件中指定，所以同一个文件可以供多个名称不同的服务使用。

由于每个服务的策略都存放在单独的文件中，**pam.d** 机制也让为第三方软件包安装额外策略变得非常容易。

#### 4.1.3. 策略搜索顺序 {#_4-1-3-策略搜索顺序}

如上文所述，PAM 策略可能出现在若干位置。如果同一服务的策略同时存在于多处，会发生什么？

必须理解，PAM 的配置体系以链为核心。

### 4.2. 配置行的构成 {#_4-2-配置行的构成}

如“PAM 策略文件”一节所述，**/etc/pam.conf** 中的每一行由四个或更多字段构成：服务名、功能组名、控制标志、模块名，以及零个或多个模块参数。

服务名一般（虽不总是）是该语句所适用应用程序的名字。如果不确定，请查阅相应应用程序的文档，确认它使用哪个服务名。

请注意，如果你使用 **/etc/pam.d/** 而不是 **/etc/pam.conf**，服务名由策略文件的文件名给出，并从实际的配置行中省略，此时配置行以功能组名开头。

功能组是“功能组与原语”一节所述的四个功能组关键字之一。

同样，控制标志是“链与策略”一节所述的四个关键字之一，描述如何解释模块的返回码。Linux-PAM 支持一种替代语法，允许你为每种可能的返回码指定相应动作，但应避免使用，因为它不符合标准，而且与 Linux-PAM 分派服务调用的方式紧密绑定（这种方式与 Solaris™ 和 OpenPAM 的做法差别很大）。不出所料，OpenPAM 不支持这种语法。

### 4.3. 策略 {#_4-3-策略}

要正确配置 PAM，必须理解策略是如何解释的。

应用程序调用 [pam_start(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_start&sektion=3&format=html) 时，PAM 库加载指定服务的策略，并构建四条模块链（每个功能组一条）。如果其中一条或多条链为空，则用 `other` 服务策略中对应的链替换。

应用程序随后调用六个 PAM 原语之一时，PAM 库取出相应功能组的链，按配置中列出的顺序调用链中每个模块的相应服务函数。每次调用服务函数之后，模块类型与该服务函数返回的错误码决定下一步做什么。除下文讨论的少数例外，下表适用：

**PAM 链执行摘要**

|                        | `PAM_SUCCESS`     | `PAM_IGNORE` | 其他                |
| ---------------------- | ----------------- | ------------ | ------------------- |
| `binding`              | `if (!fail) break;` | -          | `fail = true;`      |
| `required`             | -                 | -            | `fail = true;`      |
| `requisite`            | -                 | -            | `fail = true; break;` |
| `sufficient`           | `if (!fail) break;` | -          | -                   |
| `optional`             | -                 | -            | -                   |

如果在链结束时、或在遇到“break”时 `fail` 为真，分派器返回第一个失败的模块所返回的错误码。否则返回 `PAM_SUCCESS`。

第一个值得注意的例外是，错误码 `PAM_NEW_AUTHTOK_REQD` 被当作成功处理，只是如果没有任何模块失败，并且至少有一个模块返回 `PAM_NEW_AUTHTOK_REQD`，分派器将返回 `PAM_NEW_AUTHTOK_REQD`。

第二个例外是，[pam_setcred(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_setcred&sektion=3&format=html) 把 `binding` 与 `sufficient` 模块当作 `required` 对待。

第三个也是最后一个例外是，[pam_chauthtok(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_chauthtok&sektion=3&format=html) 会把整条链运行两次（一次做初步检查，一次实际设置密码），在初步阶段它把 `binding` 与 `sufficient` 模块当作 `required` 对待。

## 5. FreeBSD PAM 模块 {#_5-freebsd-pam-模块}

### 5.1. [pam_deny(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_deny&sektion=8&format=html) {#_5-1-pam-deny-8}

[pam_deny(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_deny&sektion=8&format=html) 模块是最简单的模块之一，它对任何请求都返回 `PAM_AUTH_ERR`。它可以用来快速禁用某项服务（把它加到每条链的顶部），也可以用来终止由 `sufficient` 模块构成的链。

### 5.2. [pam_echo(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_echo&sektion=8&format=html) {#_5-2-pam-echo-8}

[pam_echo(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_echo&sektion=8&format=html) 模块只是把自己的参数作为 `PAM_TEXT_INFO` 消息传给对话函数。它主要用于调试，但也可以在开始认证过程之前显示“未经授权的访问将被起诉”之类的消息。

### 5.3. [pam_exec(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_exec&sektion=8&format=html) {#_5-3-pam-exec-8}

[pam_exec(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_exec&sektion=8&format=html) 模块把第一个参数当作要执行的程序名，其余参数作为命令行参数传给该程序。一种可能的用法是在登录时运行程序，挂载用户的主目录。

### 5.4. [pam_ftpusers(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ftpusers&sektion=8&format=html) {#_5-4-pam-ftpusers-8}

[pam_ftpusers(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ftpusers&sektion=8&format=html) 模块

### 5.5. [pam_group(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_group&sektion=8&format=html) {#_5-5-pam-group-8}

[pam_group(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_group&sektion=8&format=html) 模块根据申请者是否属于某个特定文件组（对 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 通常是 `wheel`）来决定接受或拒绝。它主要用于维持 BSD [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 的传统行为，但也有许多其他用途，例如把某些用户组排除在特定服务之外。

### 5.6. [pam_guest(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_guest&sektion=8&format=html) {#_5-6-pam-guest-8}

[pam_guest(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_guest&sektion=8&format=html) 模块允许以固定登录名进行访客登录。可以对密码施加各种要求，但默认行为是只要登录名属于访客账户，任何密码都放行。用 [pam_guest(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_guest&sektion=8&format=html) 模块实现匿名 FTP 登录很容易。

### 5.7. [pam_krb5(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_krb5&sektion=8&format=html) {#_5-7-pam-krb5-8}

[pam_krb5(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_krb5&sektion=8&format=html) 模块

### 5.8. [pam_ksu(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ksu&sektion=8&format=html) {#_5-8-pam-ksu-8}

[pam_ksu(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ksu&sektion=8&format=html) 模块

### 5.9. [pam_lastlog(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_lastlog&sektion=8&format=html) {#_5-9-pam-lastlog-8}

[pam_lastlog(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_lastlog&sektion=8&format=html) 模块

### 5.10. [pam_login_access(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_login_access&sektion=8&format=html) {#_5-10-pam-login-access-8}

[pam_login_access(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_login_access&sektion=8&format=html) 模块提供了账户管理原语的一种实现，强制执行 [login.access(5)](https://man.freebsd.org/cgi/man.cgi?query=login.access&sektion=5&format=html) 表中指定的登录限制。

### 5.11. [pam_nologin(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_nologin&sektion=8&format=html) {#_5-11-pam-nologin-8}

[pam_nologin(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_nologin&sektion=8&format=html) 模块在 **/var/run/nologin** 存在时拒绝非 root 用户登录。该文件通常由 [shutdown(8)](https://man.freebsd.org/cgi/man.cgi?query=shutdown&sektion=8&format=html) 在距离预定关机时间不足五分钟时创建。

### 5.12. [pam_passwdqc(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_passwdqc&sektion=8&format=html) {#_5-12-pam-passwdqc-8}

[pam_passwdqc(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_passwdqc&sektion=8&format=html) 模块

### 5.13. [pam_permit(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_permit&sektion=8&format=html) {#_5-13-pam-permit-8}

[pam_permit(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_permit&sektion=8&format=html) 模块是最简单的模块之一，它对任何请求都返回 `PAM_SUCCESS`。当某个服务的若干链本来会为空时，可以用它充当占位符。

### 5.14. [pam_radius(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_radius&sektion=8&format=html) {#_5-14-pam-radius-8}

[pam_radius(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_radius&sektion=8&format=html) 模块

### 5.15. [pam_rhosts(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_rhosts&sektion=8&format=html) {#_5-15-pam-rhosts-8}

[pam_rhosts(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_rhosts&sektion=8&format=html) 模块

### 5.16. [pam_rootok(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_rootok&sektion=8&format=html) {#_5-16-pam-rootok-8}

[pam_rootok(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_rootok&sektion=8&format=html) 模块当且仅当调用它的进程（假定由申请者运行）的真实用户 ID 为 0 时报告成功。这对 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 或 [passwd(1)](https://man.freebsd.org/cgi/man.cgi?query=passwd&sektion=1&format=html) 这类非网络服务很有用，`root` 本应能自动访问这些服务。

### 5.17. [pam_securetty(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_securetty&sektion=8&format=html) {#_5-17-pam-securetty-8}

[pam_securetty(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_securetty&sektion=8&format=html) 模块

### 5.18. [pam_self(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_self&sektion=8&format=html) {#_5-18-pam-self-8}

[pam_self(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_self&sektion=8&format=html) 模块当且仅当申请者的名字与目标账户的名字一致时报告成功。它对 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 这类非网络服务最为有用，因为在这类服务中可以轻松验证申请者的身份。

### 5.19. [pam_ssh(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ssh&sektion=8&format=html) {#_5-19-pam-ssh-8}

[pam_ssh(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_ssh&sektion=8&format=html) 模块同时提供认证服务与会话服务。认证服务使得在 **~/.ssh** 目录中拥有口令保护的 SSH 私钥的用户，可以通过输入口令完成认证。会话服务启动 [ssh-agent(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-agent&sektion=1&format=html)，并把认证阶段解密的密钥预载入其中。该特性对本地登录尤为有用，不论是在 X 中登录（使用 [xdm(8)](https://man.freebsd.org/cgi/man.cgi?query=xdm&sektion=8&format=html) 或其他支持 PAM 的 X 登录管理器）还是在控制台登录。

### 5.20. [pam_tacplus(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_tacplus&sektion=8&format=html) {#_5-20-pam-tacplus-8}

[pam_tacplus(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_tacplus&sektion=8&format=html) 模块

### 5.21. [pam_unix(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_unix&sektion=8&format=html) {#_5-21-pam-unix-8}

[pam_unix(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_unix&sektion=8&format=html) 模块实现传统的 UNIX® 密码认证，使用 [getpwnam(3)](https://man.freebsd.org/cgi/man.cgi?query=getpwnam&sektion=3&format=html) 取得目标账户的密码，并与申请者提供的密码比较。它还提供账户管理服务（强制账户与密码的到期时间）和密码更改服务。这大概是最有用的单个模块，因为绝大多数管理员都希望至少对某些服务保留传统行为。

## 6. PAM 应用程序编程 {#_6-pam-应用程序编程}

本节尚未编写。

## 7. PAM 模块编程 {#_7-pam-模块编程}

本节尚未编写。

## 附录 A：示例 PAM 应用程序 {#附录-a-示例-pam-应用程序}

以下是使用 PAM 的 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 最小实现。注意它使用了 OpenPAM 特有的 [openpam_ttyconv(3)](https://man.freebsd.org/cgi/man.cgi?query=openpam_ttyconv&sektion=3&format=html) 对话函数，该函数的原型声明在 **security/openpam.h** 中。如果你希望在采用不同 PAM 库的系统上构建这个应用程序，就必须自己提供对话函数。实现一个稳健的对话函数出乎意料地困难；“示例 PAM 对话函数”一节给出的版本是很好的起点，但不应在真实应用中使用。

```c,label=c
/*-
 * Copyright (c) 2002,2003 Networks Associates Technology, Inc.
 * All rights reserved.
 *
 * 本软件由 ThinkSec AS 与 Network Associates Laboratories（Network Associates, Inc.
 * 安全研究部）在 DARPA/SPAWAR 合同 N66001-01-C-8035（“CBOSS”）下为 FreeBSD 项目开发，
 * 属于 DARPA CHATS 研究计划的一部分。
 *
 * 允许在满足以下条件的前提下，以源代码或二进制形式再分发和使用本软件，无论是否修改：
 * 1. 源代码的再分发必须保留上述版权声明、本条件列表以及以下免责声明。
 * 2. 二进制形式的再分发必须在随附的文档和/或其他材料中复制上述版权声明、本条件列表
 *    以及以下免责声明。
 * 3. 未经事先书面许可，不得使用作者的名字认可或推广基于本软件的产品。
 *
 * 本软件由作者与贡献者“按原样”提供，不提供任何明示或暗示的担保，包括但不限于对适销性
 * 和特定用途适用性的暗示担保。在任何情况下，作者或贡献者均不对任何直接、间接、偶然、
 * 特殊、惩戒性或后果性损害（包括但不限于采购替代商品或服务；使用、数据或利润的损失；
 * 业务中断）承担责任，无论其成因如何，也无论基于何种责任理论，无论是合同责任、严格责任
 * 还是侵权（包括过失或其他），即使已被告知发生此类损害的可能性。
 *
 * $P4: //depot/projects/openpam/bin/su/su.c#10 $
 * $FreeBSD: head/en_US.ISO8859-1/articles/pam/su.c 38826 2012-05-17 19:12:14Z hrs $
 */

#include <sys/param.h>
#include <sys/wait.h>

#include <err.h>
#include <pwd.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <syslog.h>
#include <unistd.h>

#include <security/pam_appl.h>
#include <security/openpam.h>	/* 供 openpam_ttyconv() 使用 */

extern char **environ;

static pam_handle_t *pamh;
static struct pam_conv pamc;

static void
usage(void)
{

	fprintf(stderr, "Usage: su [login [args]]\n");
	exit(1);
}

int
main(int argc, char *argv[])
{
	char hostname[MAXHOSTNAMELEN];
	const char *user, *tty;
	char **args, **pam_envlist, **pam_env;
	struct passwd *pwd;
	int o, pam_err, status;
	pid_t pid;

	while ((o = getopt(argc, argv, "h")) != -1)
		switch (o) {
		case 'h':
		default:
			usage();
		}

	argc -= optind;
	argv += optind;

	if (argc > 0) {
		user = *argv;
		--argc;
		++argv;
	} else {
		user = "root";
	}

	/* 初始化 PAM */
	pamc.conv = &openpam_ttyconv;
	pam_start("su", user, &pamc, &pamh);

	/* 设置若干条目 */
	gethostname(hostname, sizeof(hostname));
	if ((pam_err = pam_set_item(pamh, PAM_RHOST, hostname)) != PAM_SUCCESS)
		goto pamerr;
	user = getlogin();
	if ((pam_err = pam_set_item(pamh, PAM_RUSER, user)) != PAM_SUCCESS)
		goto pamerr;
	tty = ttyname(STDERR_FILENO);
	if ((pam_err = pam_set_item(pamh, PAM_TTY, tty)) != PAM_SUCCESS)
		goto pamerr;

	/* 认证申请者 */
	if ((pam_err = pam_authenticate(pamh, 0)) != PAM_SUCCESS)
		goto pamerr;
	if ((pam_err = pam_acct_mgmt(pamh, 0)) == PAM_NEW_AUTHTOK_REQD)
		pam_err = pam_chauthtok(pamh, PAM_CHANGE_EXPIRED_AUTHTOK);
	if (pam_err != PAM_SUCCESS)
		goto pamerr;

	/* 建立所请求的凭证 */
	if ((pam_err = pam_setcred(pamh, PAM_ESTABLISH_CRED)) != PAM_SUCCESS)
		goto pamerr;

	/* 认证成功；打开会话 */
	if ((pam_err = pam_open_session(pamh, 0)) != PAM_SUCCESS)
		goto pamerr;

	/* 取得映射后的用户名；PAM 可能已将其更改 */
	pam_err = pam_get_item(pamh, PAM_USER, (const void **)&user);
	if (pam_err != PAM_SUCCESS || (pwd = getpwnam(user)) == NULL)
		goto pamerr;

	/* 导出 PAM 环境 */
	if ((pam_envlist = pam_getenvlist(pamh)) != NULL) {
		for (pam_env = pam_envlist; *pam_env != NULL; ++pam_env) {
			putenv(*pam_env);
			free(*pam_env);
		}
		free(pam_envlist);
	}

	/* 构建参数列表 */
	if ((args = calloc(argc + 2, sizeof *args)) == NULL) {
		warn("calloc()");
		goto err;
	}
	*args = pwd->pw_shell;
	memcpy(args + 1, argv, argc * sizeof *args);

	/* fork 并 exec */
	switch ((pid = fork())) {
	case -1:
		warn("fork()");
		goto err;
	case 0:
		/* 子进程：放弃特权并启动 shell */

		/* 设置 uid 与组 */
		if (initgroups(pwd->pw_name, pwd->pw_gid) == -1) {
			warn("initgroups()");
			_exit(1);
		}
		if (setgid(pwd->pw_gid) == -1) {
			warn("setgid()");
			_exit(1);
		}
		if (setuid(pwd->pw_uid) == -1) {
			warn("setuid()");
			_exit(1);
		}
		execve(*args, args, environ);
		warn("execve()");
		_exit(1);
	default:
		/* 父进程：等待子进程退出 */
		waitpid(pid, &status, 0);

		/* 关闭会话并释放 PAM 资源 */
		pam_err = pam_close_session(pamh, 0);
		pam_end(pamh, pam_err);

		exit(WEXITSTATUS(status));
	}

pamerr:
	fprintf(stderr, "Sorry\n");
err:
	pam_end(pamh, pam_err);
	exit(1);
}
```

## 附录 B：示例 PAM 模块 {#附录-b-示例-pam-模块}

以下是 [pam_unix(8)](https://man.freebsd.org/cgi/man.cgi?query=pam_unix&sektion=8&format=html) 的最小实现，只提供认证服务。它应当能在大多数 PAM 实现上构建并运行，但如果存在 OpenPAM 扩展，它也会加以利用：注意 [pam_get_authtok(3)](https://man.freebsd.org/cgi/man.cgi?query=pam_get_authtok&sektion=3&format=html) 的使用，这极大简化了向用户索取密码的过程。

```c,label=c
/*-
 * Copyright (c) 2002 Networks Associates Technology, Inc.
 * All rights reserved.
 *
 * 本软件由 ThinkSec AS 与 Network Associates Laboratories（Network Associates, Inc.
 * 安全研究部）在 DARPA/SPAWAR 合同 N66001-01-C-8035（“CBOSS”）下为 FreeBSD 项目开发，
 * 属于 DARPA CHATS 研究计划的一部分。
 *
 * 允许在满足以下条件的前提下，以源代码或二进制形式再分发和使用本软件，无论是否修改：
 * 1. 源代码的再分发必须保留上述版权声明、本条件列表以及以下免责声明。
 * 2. 二进制形式的再分发必须在随附的文档和/或其他材料中复制上述版权声明、本条件列表
 *    以及以下免责声明。
 * 3. 未经事先书面许可，不得使用作者的名字认可或推广基于本软件的产品。
 *
 * 本软件由作者与贡献者“按原样”提供，不提供任何明示或暗示的担保，包括但不限于对适销性
 * 和特定用途适用性的暗示担保。在任何情况下，作者或贡献者均不对任何直接、间接、偶然、
 * 特殊、惩戒性或后果性损害（包括但不限于采购替代商品或服务；使用、数据或利润的损失；
 * 业务中断）承担责任，无论其成因如何，也无论基于何种责任理论，无论是合同责任、严格责任
 * 还是侵权（包括过失或其他），即使已被告知发生此类损害的可能性。
 *
 * $P4: //depot/projects/openpam/modules/pam_unix/pam_unix.c#3 $
 * $FreeBSD: head/en_US.ISO8859-1/articles/pam/pam_unix.c 38826 2012-05-17 19:12:14Z hrs $
 */

#include <sys/param.h>

#include <pwd.h>
#include <stdlib.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

#include <security/pam_modules.h>
#include <security/pam_appl.h>

#ifndef _OPENPAM
static char password_prompt[] = "Password:";
#endif

#ifndef PAM_EXTERN
#define PAM_EXTERN
#endif

PAM_EXTERN int
pam_sm_authenticate(pam_handle_t *pamh, int flags,
	int argc, const char *argv[])
{
#ifndef _OPENPAM
	struct pam_conv *conv;
	struct pam_message msg;
	const struct pam_message *msgp;
	struct pam_response *resp;
#endif
	struct passwd *pwd;
	const char *user;
	char *crypt_password, *password;
	int pam_err, retry;

	/* 识别用户 */
	if ((pam_err = pam_get_user(pamh, &user, NULL)) != PAM_SUCCESS)
		return (pam_err);
	if ((pwd = getpwnam(user)) == NULL)
		return (PAM_USER_UNKNOWN);

	/* 取密码 */
#ifndef _OPENPAM
	pam_err = pam_get_item(pamh, PAM_CONV, (const void **)&conv);
	if (pam_err != PAM_SUCCESS)
		return (PAM_SYSTEM_ERR);
	msg.msg_style = PAM_PROMPT_ECHO_OFF;
	msg.msg = password_prompt;
	msgp = &msg;
#endif
	for (retry = 0; retry < 3; ++retry) {
#ifdef _OPENPAM
		pam_err = pam_get_authtok(pamh, PAM_AUTHTOK,
		    (const char **)&password, NULL);
#else
		resp = NULL;
		pam_err = (*conv->conv)(1, &msgp, &resp, conv->appdata_ptr);
		if (resp != NULL) {
			if (pam_err == PAM_SUCCESS)
				password = resp->resp;
			else
				free(resp->resp);
			free(resp);
		}
#endif
		if (pam_err == PAM_SUCCESS)
			break;
	}
	if (pam_err == PAM_CONV_ERR)
		return (pam_err);
	if (pam_err != PAM_SUCCESS)
		return (PAM_AUTH_ERR);

	/* 比较密码 */
	if ((!pwd->pw_passwd[0] && (flags & PAM_DISALLOW_NULL_AUTHTOK)) ||
	    (crypt_password = crypt(password, pwd->pw_passwd)) == NULL ||
	    strcmp(crypt_password, pwd->pw_passwd) != 0)
		pam_err = PAM_AUTH_ERR;
	else
		pam_err = PAM_SUCCESS;
#ifndef _OPENPAM
	free(password);
#endif
	return (pam_err);
}

PAM_EXTERN int
pam_sm_setcred(pam_handle_t *pamh, int flags,
	int argc, const char *argv[])
{

	return (PAM_SUCCESS);
}

PAM_EXTERN int
pam_sm_acct_mgmt(pam_handle_t *pamh, int flags,
	int argc, const char *argv[])
{

	return (PAM_SUCCESS);
}

PAM_EXTERN int
pam_sm_open_session(pam_handle_t *pamh, int flags,
	int argc, const char *argv[])
{

	return (PAM_SUCCESS);
}

PAM_EXTERN int
pam_sm_close_session(pam_handle_t *pamh, int flags,
	int argc, const char *argv[])
{

	return (PAM_SUCCESS);
}

PAM_EXTERN int
pam_sm_chauthtok(pam_handle_t *pamh, int flags,
	int argc, const char *argv[])
{

	return (PAM_SERVICE_ERR);
}

#ifdef PAM_MODULE_ENTRY
PAM_MODULE_ENTRY("pam_unix");
#endif
```

## 附录 C：示例 PAM 对话函数 {#附录-c-示例-pam-对话函数}

下面给出的对话函数是 OpenPAM [openpam_ttyconv(3)](https://man.freebsd.org/cgi/man.cgi?query=openpam_ttyconv&sektion=3&format=html) 的大幅简化版本。它功能完整，读者可借它了解对话函数应有的行为，但对真实场景而言过于简单。即使你不使用 OpenPAM，也不妨下载源代码，按需要改造 [openpam_ttyconv(3)](https://man.freebsd.org/cgi/man.cgi?query=openpam_ttyconv&sektion=3&format=html)；我们认为，面向 tty 的对话函数能做到这种程度已相当稳健。

```c,label=c
/*-
 * Copyright (c) 2002 Networks Associates Technology, Inc.
 * All rights reserved.
 *
 * 本软件由 ThinkSec AS 与 Network Associates Laboratories（Network Associates, Inc.
 * 安全研究部）在 DARPA/SPAWAR 合同 N66001-01-C-8035（“CBOSS”）下为 FreeBSD 项目开发，
 * 属于 DARPA CHATS 研究计划的一部分。
 *
 * 允许在满足以下条件的前提下，以源代码或二进制形式再分发和使用本软件，无论是否修改：
 * 1. 源代码的再分发必须保留上述版权声明、本条件列表以及以下免责声明。
 * 2. 二进制形式的再分发必须在随附的文档和/或其他材料中复制上述版权声明、本条件列表
 *    以及以下免责声明。
 * 3. 未经事先书面许可，不得使用作者的名字认可或推广基于本软件的产品。
 *
 * 本软件由作者与贡献者“按原样”提供，不提供任何明示或暗示的担保，包括但不限于对适销性
 * 和特定用途适用性的暗示担保。在任何情况下，作者或贡献者均不对任何直接、间接、偶然、
 * 特殊、惩戒性或后果性损害（包括但不限于采购替代商品或服务；使用、数据或利润的损失；
 * 业务中断）承担责任，无论其成因如何，也无论基于何种责任理论，无论是合同责任、严格责任
 * 还是侵权（包括过失或其他），即使已被告知发生此类损害的可能性。
 *
 * $FreeBSD: head/en_US.ISO8859-1/articles/pam/converse.c 38826 2012-05-17 19:12:14Z hrs $
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

#include <security/pam_appl.h>

int
converse(int n, const struct pam_message **msg,
	struct pam_response **resp, void *data)
{
	struct pam_response *aresp;
	char buf[PAM_MAX_RESP_SIZE];
	int i;

	data = data;
	if (n <= 0 || n > PAM_MAX_NUM_MSG)
		return (PAM_CONV_ERR);
	if ((aresp = calloc(n, sizeof *aresp)) == NULL)
		return (PAM_BUF_ERR);
	for (i = 0; i < n; ++i) {
		aresp[i].resp_retcode = 0;
		aresp[i].resp = NULL;
		switch (msg[i]->msg_style) {
		case PAM_PROMPT_ECHO_OFF:
			aresp[i].resp = strdup(getpass(msg[i]->msg));
			if (aresp[i].resp == NULL)
				goto fail;
			break;
		case PAM_PROMPT_ECHO_ON:
			fputs(msg[i]->msg, stderr);
			if (fgets(buf, sizeof buf, stdin) == NULL)
				goto fail;
			aresp[i].resp = strdup(buf);
			if (aresp[i].resp == NULL)
				goto fail;
			break;
		case PAM_ERROR_MSG:
			fputs(msg[i]->msg, stderr);
			if (strlen(msg[i]->msg) > 0 &&
			    msg[i]->msg[strlen(msg[i]->msg) - 1] != '\n')
				fputc('\n', stderr);
			break;
		case PAM_TEXT_INFO:
			fputs(msg[i]->msg, stdout);
			if (strlen(msg[i]->msg) > 0 &&
			    msg[i]->msg[strlen(msg[i]->msg) - 1] != '\n')
				fputc('\n', stdout);
			break;
		default:
			goto fail;
		}
	}
	*resp = aresp;
	return (PAM_SUCCESS);
 fail:
        for (i = 0; i < n; ++i) {
                if (aresp[i].resp != NULL) {
                        memset(aresp[i].resp, 0, strlen(aresp[i].resp));
                        free(aresp[i].resp);
                }
        }
        memset(aresp, 0, n * sizeof *aresp);
	*resp = NULL;
	return (PAM_CONV_ERR);
}
```

## 进一步阅读 {#进一步阅读}

### 论文 {#论文}

- Making Login Services Independent of Authentication Technologies，Vipin Samar，Charlie Lai，Sun Microsystems。

- *[X/Open Single Sign-on Preliminary Specification](https://pubs.opengroup.org/onlinepubs/8329799/toc.htm)*，The Open Group，1-85912-144-6，1997 年 6 月。

- *[Pluggable Authentication Modules](https://mirrors.kernel.org/pub/linux/libs/pam/pre/doc/draft-morgan-pam-07.txt)*，Andrew G. Morgan，1999-10-06。

### 用户手册 {#用户手册}

- *[PAM Administration](https://docs.oracle.com/cd/E26505_01/html/E27224/pam-1.html)*，Sun Microsystems。

### 相关网页 {#相关网页}

- *[OpenPAM 主页](https://www.openpam.org/)*，Dag-Erling Smørgrav，ThinkSec AS。

- *[Linux-PAM 主页](https://www.kernel.org/pub/linux/libs/pam/)*，Andrew Morgan。

- *Solaris PAM 主页*，Sun Microsystems。
