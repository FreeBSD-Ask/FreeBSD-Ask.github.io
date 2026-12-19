+++
title = "用户与基本账户管理"
template = "page.html"
weight = 92
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/Users.md"
nav_key = "dragonflybsd/handbook/Users"
edit_path = "handbook/Users.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "UNIX 基础", path = "@/dragonflybsd/handbook/UnixBasics.md" }
next = { title = "DragonFly BSD 快速入门", path = "@/dragonflybsd/handbook/environmentquickstart.md" }
font_preload = [5, 6, 7, 9, 10, 13, 27, 28, 29, 30, 31, 257]
critical_text = "用户与基本账户管理\n用户与基本账户管理 { 用户与基本账户管理} 译者注： 原文 示例输出写作 ，按 实际格式应为 ；相关章节引用已改为语义化描述。 概要 { 概要} Unix 是多用户、多任务系统。因此，许多用户同时登录到一台计算机、各自运行许多不同任务，完全是可能的，也很常见。虽然只有一个用户能实际坐在计算机前使用与之相连的显示器、键盘与鼠标，但其他人可以通过网络登录来完成工作。 阅读本章后，你将了解： 如何添加用户账户。 如何删除用户账户。 如何更改账户细节，例如用户的全名或偏好的 shell。 如何按账户设置限制，以控制账户与账户组可访问的内存、CPU 时间等资源。 如何使用组来简化账户管理。 简介 { 简介} 用户与账户管理在 DragonFly 系统中至关重要。 DragonFly 系统上的每个账户都带有一组用于标识该账户的信息。 用户名：在 提示符下输入的用户名。用户名在整台计算机上必须唯一。创建有效用户名有许多规则，见 passwd(5)；通常应使用八个或更少字符、全部小写的用户名。 密码：每个账户都有关联密码。密码可以为空，此时访问系统不需要密码。这通常是非常糟糕的做法；每个账户都应有密码。 用户 ID（UID）：UID 是一个数字，传统上从 0 到 65535，用于在系统中唯一标识用户。DragonFly 内部使用 UID 标识用户——任何允许指定用户名的 DragonFly 命令\n用户与基本账户管理 {#用户与基本账户管理}\n概要 {#概要}\n简介 {#简介}\n修改账户 {#修改账户}\nadduser {#adduser}\nadduser -v\n```\nrmuser {#rmuser}\nrmuser jru\n```\nchpass {#chpass}\npasswd {#passwd}\npasswd jru\npw {#pw}\n备注 {#备注}\n限制用户 {#限制用户}\n个性化用户 {#个性化用户}\n组 {#组}\npw groupadd teamtwo\npw groupshow teamtwo\npw groupmod teamtwo -M jru\npw groupshow teamtwo\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 用户与基本账户管理 {#用户与基本账户管理}

> **译者注：** 原文 `id` 示例输出写作 `uid#1001(jru) gid1001(jru)`，按 `id(1)` 实际格式应为 `uid=1001(jru) gid=1001(jru)`；相关章节引用已改为语义化描述。

## 概要 {#概要}

Unix 是多用户、多任务系统。因此，许多用户同时登录到一台计算机、各自运行许多不同任务，完全是可能的，也很常见。虽然只有一个用户能实际坐在计算机前使用与之相连的显示器、键盘与鼠标，但其他人可以通过网络登录来完成工作。

阅读本章后，你将了解：

- 如何添加用户账户。

- 如何删除用户账户。

- 如何更改账户细节，例如用户的全名或偏好的 shell。

- 如何按账户设置限制，以控制账户与账户组可访问的内存、CPU 时间等资源。

- 如何使用组来简化账户管理。

## 简介 {#简介}

用户与账户管理在 DragonFly 系统中至关重要。

DragonFly 系统上的每个账户都带有一组用于标识该账户的信息。

- 用户名：在 `login:` 提示符下输入的用户名。用户名在整台计算机上必须唯一。创建有效用户名有许多规则，见 [passwd(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=passwd&section=5)；通常应使用八个或更少字符、全部小写的用户名。

- 密码：每个账户都有关联密码。密码可以为空，此时访问系统不需要密码。这通常是非常糟糕的做法；每个账户都应有密码。

- 用户 ID（UID）：UID 是一个数字，传统上从 0 到 65535，用于在系统中唯一标识用户。DragonFly 内部使用 UID 标识用户——任何允许指定用户名的 DragonFly 命令都会先把它转换为 UID 再处理。这意味着可以有多个不同用户名但相同 UID 的账户。

- 组 ID（GID）：GID 是一个数字，传统上从 0 到 65535，用于唯一标识用户所属的主组。组是一种根据用户 GID 而非 UID 来控制资源访问的机制。这可以显著减小某些配置文件的大小。一个用户也可以属于多个组。

- 登录类：登录类是组机制的扩展，在针对不同用户定制系统时提供额外灵活性。

- 密码更改时间：默认情况下，DragonFly 不强制用户定期更改密码。你可以按用户强制这一点，要求部分或所有用户在经过一定时间后更改密码。

- 账户过期时间：默认情况下，DragonFly 不会让账户过期。如果你创建的账户已知寿命有限，可以指定账户何时过期。过期时间过后，账户不能用于登录系统，但账户的目录与文件仍会保留。

- 用户全名：用户名在 DragonFly 中唯一标识账户，但不一定反映用户的真实姓名。此信息可以与账户关联。

- 主目录：主目录是用户登录系统后起始所在的目录的完整路径。常见约定是把所有用户主目录放在 */home/username* 下。用户会在其主目录中存放个人文件，以及在其中创建的任何目录。

- 用户 shell：shell 提供用户与系统交互的默认环境。shell 有许多不同种类，有经验的用户会有自己的偏好，这可以反映在账户设置中。

## 修改账户 {#修改账户}

UNIX® 环境中有各种不同命令可用于操作用户账户。下表总结最常见的命令，随后给出更详细的使用示例。

| 命令 | 摘要 |
| --- | --- |
| [adduser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=adduser&section=8) | 推荐的添加新用户命令行应用。 |
| [rmuser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rmuser&section=8) | 推荐的删除用户命令行应用。 |
| [chpass(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chpass&section=1) | 更改用户数据库信息的灵活工具。 |
| [passwd(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=passwd&section=1) | 更改用户密码的简单命令行工具。 |
| [pw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=pw&section=8) | 修改用户账户各个方面的强大而灵活的工具。 |

### adduser {#adduser}

[adduser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=adduser&section=8) 是一个添加新用户的简单程序。它会在系统 `passwd` 与 `group` 文件中创建条目，还会为新用户创建主目录，从 `/usr/share/skel` 复制默认配置文件（***点文件***），并可选地向新用户发送欢迎消息。

要创建初始配置文件，请使用 `adduser -s -config_create`。接下来配置 [adduser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=adduser&section=8) 默认值，并创建第一个用户账户，因为把 `root` 用于日常使用既邪恶又糟糕。

**示例 8-1. 配置 `adduser` 并添加用户**

```console,label=console
# adduser -v

Use option -silent if you don't want to see all warnings and questions.

Check /etc/shells

Check /etc/master.passwd

Check /etc/group

Enter your default shell: csh date no sh tcsh zsh [sh]: zsh

Your default shell is: zsh -> /usr/local/bin/zsh

Enter your default HOME partition: [/home]:

Copy dotfiles from: /usr/share/skel no [/usr/share/skel]:

Send message from file: /etc/adduser.message no

[/etc/adduser.message]: no

Do not send message

Use passwords (y/n) [y]: y


Write your changes to /etc/adduser.conf? (y/n) [n]: y


Ok, let's go.

Don't worry about mistakes. I will give you the chance later to correct any input.

Enter username [a-z0-9_-]: jru

Enter full name []: J. Random User

Enter shell csh date no sh tcsh zsh [zsh]:

Enter home directory (full path) [/home/jru]:

Uid [1001]:

Enter login class: default []:

Login group jru [jru]:

Login group is jru. Invite jru into other groups: guest no

[no]: wheel

Enter password []:

Enter password again []:


Name:     jru

Password: ****

Fullname: J. Random User

Uid:      1001

Gid:      1001 (jru)

Class:

Groups:   jru wheel

HOME:     /home/jru

Shell:    /usr/local/bin/zsh

OK? (y/n) [y]: y

Added user jru

Copy files from /usr/share/skel to /home/jru

Add another user? (y/n) [y]: n

Goodbye!

#
```

总之，我们把默认 shell 改为 **zsh**（pkgsrc® 中的另一个 shell），并关闭向新用户发送欢迎邮件。然后保存配置，为 `jru` 创建账户，并确保 `jru` 属于 `wheel` 组（这样她就能用 [su(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=su&section=1) 命令承担 `root` 角色）。

**注意：** 输入的密码不会回显，也不会显示星号。确保不要两次都输错密码。

**注意：** 从现在起直接使用不带参数的 [adduser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=adduser&section=8)，就不必再经历更改默认值的过程。如果程序要求更改默认值，请退出程序，并尝试 `-s` 选项。

### rmuser {#rmuser}

可以使用 [rmuser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rmuser&section=8) 从系统中彻底删除用户。[rmuser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rmuser&section=8) 执行以下步骤：

1.  删除用户的 [crontab(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=crontab&section=1) 条目（如果有）。

2.  删除属于该用户的任何 [at(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=at&section=1) 作业。

3.  终止该用户拥有的所有进程。

4.  从系统本地密码文件中删除该用户。

5.  删除用户的主目录（如果该目录属于该用户）。

6.  从 `/var/mail` 中删除属于该用户的来信文件。

7.  从 `/tmp` 等临时文件存储区删除该用户拥有的所有文件。

8.  最后，从 `/etc/group` 中所有包含该用户名的组里删除该用户名。

    **注意：** 如果某个组变为空且组名与用户名相同，则删除该组；这补充了 [adduser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=adduser&section=8) 创建的每用户唯一组。

[rmuser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=rmuser&section=8) 不能用于删除超级用户账户，因为这几乎总是意味着大规模破坏。

默认使用交互模式，它会尽量确保你知道自己在做什么。

**示例 8-2. `rmuser` 交互式删除账户**

```console,label=console
# rmuser jru

Matching password entry:

jru:*:1001:1001::0:0:J. Random User:/home/jru:/usr/local/bin/zsh

Is this the entry you wish to remove? y

Remove user's home directory (/home/jru)? y

Updating password file, updating databases, done.

Updating group file: trusted (removing group jru -- personal group is empty) done.

Removing user's incoming mail file /var/mail/jru: done.

Removing files belonging to jru from /tmp: done.

Removing files belonging to jru from /var/tmp: done.

Removing files belonging to jru from /var/tmp/vi.recover: done.

#
```

### chpass {#chpass}

[chpass(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chpass&section=1) 更改用户数据库信息，例如密码、shell 与个人信息。

只有系统管理员（作为超级用户）才能用 [chpass(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chpass&section=1) 更改其他用户的信息与密码。

当不带选项（除了可选用户名）调用时，[chpass(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chpass&section=1) 会显示一个包含用户信息的编辑器。用户退出编辑器后，系统会用新信息更新用户数据库。

***示例 8-3. 超级用户交互式使用 `chpass`***

```console,label=console
#Changing user database information for jru.

Login: jru

Password: *

Uid [#]: 1001

Gid [# or name]: 1001

Change [month day year]:

Expire [month day year]:

Class:

Home directory: /home/jru

Shell: /usr/local/bin/zsh

Full Name: J. Random User

Office Location:

Office Phone:

Home Phone:

Other information:
```

普通用户只能更改其中一小部分信息，而且只能更改自己的信息。

**示例 8-4. 普通用户交互式使用 chpass**

```console,label=console
#Changing user database information for jru.

Shell: /usr/local/bin/zsh

Full Name: J. Random User

Office Location:

Office Phone:

Home Phone:

Other information:
```

**注意：** [chfn(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chfn&section=1) 与 [chsh(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chsh&section=1) 只是 [chpass(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chpass&section=1) 的链接，[ypchpass(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ypchpass&section=1)、[ypchfn(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ypchfn&section=1) 与 [ypchsh(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ypchsh&section=1) 也是如此。NIS 支持是自动的，因此不必在命令前指定 `yp`。如果这让你困惑，不必担心，NIS 将在关于高级网络的章节中介绍。

### passwd {#passwd}

[passwd(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=passwd&section=1) 是用户更改自己密码，或超级用户更改他人密码的常用方式。

**注意：** 为防止意外或未经授权的更改，必须先输入原密码，才能设置新密码。

**示例 8-5. 更改你的密码**

```console,label=console
$ passwd

Changing local password for jru.

Old password:

New password:

Retype new password:

passwd: updating the database...

passwd: done
```

***示例 8-6. 以超级用户身份更改他人密码***

```console,label=console
# passwd jru

Changing local password for jru.

New password:

Retype new password:

passwd: updating the database...

passwd: done
```

**注意：** 与 [chpass(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=chpass&section=1) 一样，[yppasswd(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=yppasswd&section=1) 只是 [passwd(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=passwd&section=1) 的链接，因此 NIS 对两个命令都有效。

### pw {#pw}

[pw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=pw&section=8) 是一个用于创建、删除、修改与显示用户和组的命令行工具。它充当系统用户与组文件的前端。[pw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=pw&section=8) 有一套非常强大的命令行选项，适合在 shell 脚本中使用，但新用户可能会觉得它比这里介绍的其他命令更复杂。

#### 备注 {#备注}

**注意：** `-s` 使 [adduser(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=adduser&section=8) 默认安静运行。稍后当我们想更改默认值时会使用 `-v`。

## 限制用户 {#限制用户}

如果你有用户，可能已经想到限制他们的系统使用。DragonFly 提供多种方式让管理员限制个人可使用的系统资源量。这些限制分为两部分：磁盘配额与其他资源限制。

磁盘配额限制用户的磁盘使用量，还能让你无需每次重新计算就快速查看使用量。磁盘配额在其他章节中讨论。

其他资源限制包括限制用户可消耗的 CPU、内存及其他资源量。这些限制通过登录类定义，并在此讨论。

登录类在 `/etc/login.conf` 中定义。确切语义超出本节范围，但在 [login.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=login.conf&section=5) 手册页中有详细描述。可以简单地说，系统会把你分配到一个登录类（默认为 `default`），每个登录类都有一组与之关联的登录能力。登录能力是一个 `name=value` 对，其中 `name` 是众所周知的标识符，`value` 是任意字符串，根据名称进行相应处理。设置登录类与能力相当直接，[login.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=login.conf&section=5) 中也有描述。

资源限制与普通登录能力有两点不同。第一，每个限制都有软（当前）限制与硬限制。软限制可由用户或应用调整，但不得高于硬限制。硬限制可由用户降低，但永远不能提高。第二，大多数资源限制按进程适用于特定用户，而不是用户整体。但请注意，这些差异源于限制的具体处理方式，而非登录能力框架的实现方式（即它们***并非***登录能力的特例）。

因此，不再赘述，以下是最常用的资源限制（其余限制以及所有其他登录能力可在 [login.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=login.conf&section=5) 中找到）。

- `coredumpsize`：程序生成的核心文件大小限制，出于明显原因，从属于其他磁盘使用限制（例如 `filesize` 或磁盘配额）。不过，它常被用作控制磁盘空间消耗的较温和方法：用户自己不会生成核心文件，而且常常不删除它们，设置该限制可以在大型程序（例如 **emacs**）崩溃时避免磁盘空间耗尽。

- `cputime`：用户进程可消耗的最大 CPU 时间量。违规进程会被内核终止。

  **注意：** 这是对消耗的 CPU ***时间*** 的限制，而不是 [top(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=top&section=1) 与 [ps(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=ps&section=1) 某些字段中显示的 CPU 百分比。撰写本文时，对后者的限制无法实现，而且相当无用：例如，合法使用编译器很容易在某个时间段内占用几乎 100% 的 CPU。

- `filesize`：用户可拥有的文件最大大小。与磁盘配额不同，该限制针对单个文件，而不是用户拥有的所有文件集合。

- `maxproc`：用户可运行的最大进程数。这包括前台与后台进程。出于明显原因，该值不得大于 `kern.maxproc` [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 指定的系统限制。还要注意，设置得太小可能会妨碍用户生产力：多次登录或执行管道通常很有用。某些任务（例如编译大型程序）也会产生多个进程（例如 [make(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=make&section=1)、[cc(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=cc&section=1) 及其他中间预处理器）。

- `memorylocked`：进程可请求锁定到主内存的最大内存量（例如参见 [mlock(2)](https://leaf.dragonflybsd.org/cgi/web-man?command=mlock&section=2)）。某些系统关键程序（例如 [amd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=amd&section=8)）会锁定到主内存，以便在被换出时不会在系统困难时期加剧系统抖动。

- `memoryuse`：进程在任何给定时间可消耗的最大内存量。它包括核心内存与交换空间使用。这不是限制内存消耗的万能限制，但是一个好的起点。

- `openfiles`：进程可打开的最大文件数。在 DragonFly 中，文件也用于表示套接字与 IPC 通道；因此，注意不要设置得太低。系统级限制由 `kern.maxfiles` [sysctl(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=sysctl&section=8) 定义。

- `sbsize`：用户可消耗的网络内存（因而也是 mbuf）限制。它最初是对通过创建大量套接字进行旧式 DoS 攻击的回应，但通常可用于限制网络通信。

- `stacksize`：进程栈可增长到的最大大小。仅此一项不足以限制程序可使用的内存量；因此应与其他限制配合使用。

设置资源限制时还有几件事需要记住。以下是一些一般提示、建议与杂项评论。

- 由 `/etc/rc` 在系统启动时启动的进程会被归入 `daemon` 登录类。

- 尽管系统自带的 `/etc/login.conf` 为大多数限制提供了合理的值，但只有你（管理员）知道什么适合你的系统。设置得太高可能让系统更容易遭到滥用，设置得太低可能影响生产力。

- X Window 系统（X11）用户可能需要比其他用户更多的资源。X11 本身占用大量资源，而且鼓励用户同时运行更多程序。

- 记住，许多限制适用于单个进程，而不是用户整体。例如，把 `openfiles` 设为 50 意味着用户运行的每个进程最多可打开 50 个文件。因此，用户可打开的文件总量是 `openfiles` 的值乘以 `maxproc` 的值。这也适用于内存消耗。

关于资源限制以及登录类与能力的一般信息，请查阅相关手册页：[cap_mkdb(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=cap_mkdb&section=1)、[getrlimit(2)](https://leaf.dragonflybsd.org/cgi/web-man?command=getrlimit&section=2)、[login.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=login.conf&section=5)。

## 个性化用户 {#个性化用户}

本地化是由系统管理员或用户设置的环境，以适应不同语言、字符集、日期与时间标准等。这在[本章](https://www.dragonflybsd.org/docs/handbook/Users/l10n.html)中讨论。

## 组 {#组}

组就是若干用户的集合。组由组名与 GID（组 ID）标识。在 DragonFly（以及大多数其他类 UNIX® 系统）中，内核用来决定进程是否被允许做某事的两个因素是用户 ID 及其所属组列表。与用户 ID 不同，进程有一个与之关联的组列表。你可能会听到某些地方提到用户或进程的***组 ID***；大多数时候，这只是指列表中的第一个组。

组名到组 ID 的映射在 `/etc/group` 中。这是一个纯文本文件，包含四个冒号分隔的字段。第一个字段是组名，第二个是加密密码，第三个是组 ID，第四个是逗号分隔的成员列表。可以安全地手动编辑它（当然，前提是不要犯语法错误！）。更完整的语法描述请参见 [group(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=group&section=5) 手册页。

如果你不想手动编辑 `/etc/group`，可以使用 [pw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=pw&section=8) 命令添加与编辑组。例如，要添加名为 `teamtwo` 的组并确认它存在，可以使用：

**示例 8-7. 使用 pw(8) 添加组**

```console,label=console
# pw groupadd teamtwo

# pw groupshow teamtwo

teamtwo:*:1100:
```

上面的数字 `1100` 是组 `teamtwo` 的组 ID。现在 `teamtwo` 没有成员，因此相当无用。让我们邀请 `jru` 加入 `teamtwo` 组。

**示例 8-8. 使用 pw(8) 向组添加成员**

```console,label=console
# pw groupmod teamtwo -M jru

# pw groupshow teamtwo

teamtwo:*:1100:jru
```

`-M` 选项的参数是组成员用户的逗号分隔列表。如前所述，密码文件中也为每个用户包含一个组。后者（用户）由系统自动加入组列表；使用 `groupshow` 命令查询 [pw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=pw&section=8) 时，该用户不会显示为成员，但通过 [id(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=id&section=1) 或类似工具查询时会显示。换句话说，[pw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=pw&section=8) 只操作 `/etc/group` 文件；它永远不会尝试从 `/etc/passwd` 读取额外数据。

**示例 8-9. 使用 id(1) 确定组成员关系**

```console,label=console
$ id jru
uid#1001(jru) gid1001(jru) groups=1001(jru), 1100(teamtwo)
```

如你所见，`jru` 是组 `jru` 与 `teamtwo` 的成员。

[pw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=pw&section=8) 的更多信息请参见其手册页；`/etc/group` 格式的更多信息请查阅 [group(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=group&section=5) 手册页。
