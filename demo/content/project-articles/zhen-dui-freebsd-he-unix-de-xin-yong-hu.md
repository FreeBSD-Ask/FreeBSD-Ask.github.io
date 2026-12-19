+++
title = "面向 FreeBSD 和 UNIX® 的新用户的简介"
template = "page.html"
weight = 14
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/zhen-dui-freebsd-he-unix-de-xin-yong-hu.md"
nav_key = "project-articles/zhen-dui-freebsd-he-unix-de-xin-yong-hu"
edit_path = "zhen-dui-freebsd-he-unix-de-xin-yong-hu.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "字体与 FreeBSD", path = "@/project-articles/zi-ti-yu-freebsd.md" }
next = { title = "FreeBSD 和固态硬盘", path = "@/project-articles/freebsd-he-gu-tai-ying-pan.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "面向 FreeBSD 和 UNIX® 的新用户的简介\n面向 FreeBSD 和 UNIX® 的新用户的简介 { 面向 freebsd 和 unix® 的新用户的简介} 原文：For People New to Both FreeBSD and UNIX® 摘要 { 摘要} 这篇简介面向同时初次接触 FreeBSD 与 UNIX® 的读者，因此从最基础的操作用起，涵盖登录与关机、创建用户、浏览系统、获取帮助、编辑文本文件以及安装软件。 1. 登录与退出 { 1 登录与退出} 看到 提示符时，用安装过程中创建的用户登录，或者用 登录。（安装好的 FreeBSD 已经带有 账户；这个账户可以去任何地方、做任何事情，包括删除关键文件，所以要当心！）下文出现的 和 代表提示符（你看到的可能不一样）， 表示普通用户， 表示 。 要退出去（并重新看到 提示符），输入： 需要退出几层就重复几次。对了，命令后面要按 Enter ；还要记住 UNIX® 区分大小写——是 ，不是 。 要关机，输入： 要重启，输入： 或者 也可以按 Ctrl + Alt + Delete 重启。给它一点时间完成工作。在较新的 FreeBSD 版本中，这等同于 ，比按机箱上的复位按钮好得多得多。你总不想把系统重装一遍吧？ 2. 添加具有 root 权限的用户 { 2 添加具有 root 权限的用户} 如果安装系统时没有创建任何用户，因而现在以 登录，那么最好现在就新建一个用户\n面向 FreeBSD 和 UNIX® 的新用户的简介 {#面向-freebsd-和-unix®-的新用户的简介}\n摘要 {#摘要}\n1. 登录与退出 {#_1-登录与退出}\nexit\n/sbin/shutdown -h now\n/sbin/shutdown -r now\n/sbin/reboot\n2. 添加具有 root 权限的用户 {#_2-添加具有-root-权限的用户}\nadduser\n3. 四处看看 {#_3-四处看看}\n4. 获取帮助和信息 {#_4-获取帮助和信息}\nperiodic daily\nperiodic weekly\nperiodic monthly\n5. 编辑文本 {#_5-编辑文本}\ncp rc.conf rc.conf.orig\nmv rc.conf rc.conf.orig\ncp rc.conf.orig rc.conf\nmv rc.conf.orig rc.conf\nvi filename\n6. 其他有用的命令 {#_6-其他有用的命令}\n7. 下一步 {#_7-下一步}\ncp -R /cdrom/ports/comm/kermit /usr/local\nmake all install\n8. 你的工作环境 {#_8-你的工作环境}\n9. 其他 {#_9-其他}\n10. 欢迎提出意见 {#_10-欢迎提出意见}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 面向 FreeBSD 和 UNIX® 的新用户的简介 {#面向-freebsd-和-unix®-的新用户的简介}

- 原文：[For People New to Both FreeBSD and UNIX®](https://docs.freebsd.org/en/articles/new-users/)

## 摘要 {#摘要}

这篇简介面向同时初次接触 FreeBSD 与 UNIX® 的读者，因此从最基础的操作用起，涵盖登录与关机、创建用户、浏览系统、获取帮助、编辑文本文件以及安装软件。

## 1. 登录与退出 {#_1-登录与退出}

看到 `login:` 提示符时，用安装过程中创建的用户登录，或者用 `root` 登录。（安装好的 FreeBSD 已经带有 `root` 账户；这个账户可以去任何地方、做任何事情，包括删除关键文件，所以要当心！）下文出现的 `%` 和 `#` 代表提示符（你看到的可能不一样），`%` 表示普通用户，`#` 表示 `root`。

要退出去（并重新看到 `login:` 提示符），输入：

```sh,label=sh
# exit
```

需要退出几层就重复几次。对了，命令后面要按 <kbd>Enter</kbd>；还要记住 UNIX® 区分大小写——是 `exit`，不是 `EXIT`。

要关机，输入：

```sh,label=sh
# /sbin/shutdown -h now
```

要重启，输入：

```sh,label=sh
# /sbin/shutdown -r now
```

或者

```sh,label=sh
# /sbin/reboot
```

也可以按 <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Delete</kbd> 重启。给它一点时间完成工作。在较新的 FreeBSD 版本中，这等同于 `/sbin/reboot`，比按机箱上的复位按钮好得多得多。你总不想把系统重装一遍吧？

## 2. 添加具有 root 权限的用户 {#_2-添加具有-root-权限的用户}

如果安装系统时没有创建任何用户，因而现在以 `root` 登录，那么最好现在就新建一个用户：

```sh,label=sh
# adduser
```

第一次运行 `adduser` 时，它会问你是否保存一些默认值。如果它建议把 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 作为默认 shell，你可以改用 [csh(1)](https://man.freebsd.org/cgi/man.cgi?query=csh&sektion=1&format=html)。其余的按回车接受默认值即可。这些默认值保存在 **/etc/adduser.conf** 中，该文件可以编辑。

假设你创建一个用户 `jack`，全名为 *Jack Benimble*。如果安全是个问题（比如旁边有爱乱敲键盘的小孩），就给 `jack` 设个密码。当它问你是否把 `jack` 加入其他组时，输入 `wheel`：

```sh,label=sh
Login group is "jack". Invite jack into other groups: wheel
```

这样你就能以 `jack` 登录，再用 [su(1)](https://man.freebsd.org/cgi/man.cgi?query=su&sektion=1&format=html) 命令变成 `root`。以后就不会再因为直接以 `root` 登录而被数落了。

任何时候按 <kbd>Ctrl</kbd>+<kbd>C</kbd> 都能退出 `adduser`；结束前它会让你确认新用户，输入 <kbd>n</kbd> 表示不要。不妨再创建第二个用户，这样在编辑 `jack` 的登录文件时，万一出了问题，还有一个随时可用的备用账户。

创建完成后，用 `exit` 回到登录提示符，再以 `jack` 登录。一般来说，尽量以普通用户身份完成工作，因为普通用户没有 `root` 的权力，也就没有 `root` 的风险。

如果你已经创建了用户，并希望该用户能用 `su` 切换到 `root`，可以以 `root` 登录，编辑 **/etc/group**，把 `jack` 加到第一行（`wheel` 组）。不过得先练熟文本编辑器 [vi(1)](https://man.freebsd.org/cgi/man.cgi?query=vi&sektion=1&format=html)——或者改用较新 FreeBSD 版本自带的简单编辑器 [ee(1)](https://man.freebsd.org/cgi/man.cgi?query=ee&sektion=1&format=html)。

要删除用户，用 `rmuser`。

## 3. 四处看看 {#_3-四处看看}

以普通用户登录后，四处看看，试用几条能找到 FreeBSD 内部帮助与信息来源的命令。

下面列出几条常用命令及其作用：

- `id`：告诉你自己是谁！
- `pwd`：显示你所在的位置——当前工作目录。
- `ls`：列出当前目录中的文件。
- `ls -F`：列出当前目录中的文件，可执行文件后加 `*`，目录后加 `/`，符号链接后加 `@`。
- `ls -l`：以长格式列出文件——大小、日期、权限。
- `ls -a`：把隐藏的“点”文件与其他文件一并列出。如果你是 `root`，不加 `-a` 也能看到“点”文件。
- `cd`：切换目录。`cd ..` 返回上一层，注意 `cd` 后面有空格。`cd /usr/local` 进入该目录。`cd ~` 进入当前登录用户的主目录，例如 **/usr/home/jack**。试试 `cd /cdrom`，再用 `ls`，看看 CDROM 是否已挂载并能正常工作。
- `less filename`：查看文件（名为 *filename*）而不改动它。试试 `less /etc/fstab`。输入 `q` 退出。
- `cat filename`：在屏幕上显示 *filename*。如果文件太长，你只能看到末尾，可以按 <kbd>ScrollLock</kbd> 再用 <kbd>↑</kbd> 往回翻；手册页里同样可以用 <kbd>ScrollLock</kbd>。再按一次 <kbd>ScrollLock</kbd> 退出滚动。不妨对家目录里的点文件试试 `cat`——`cat .cshrc`、`cat .login`、`cat .profile`。

你会发现 `.cshrc` 中给若干 `ls` 命令设了别名（它们非常方便）。编辑 `.cshrc` 可以再定义别的别名。把这些别名放进系统级的 `csh` 配置文件 **/etc/csh.cshrc**，系统中的所有用户就都能用。

## 4. 获取帮助和信息 {#_4-获取帮助和信息}

下面是一些有用的求助途径。*text* 代表由你自行输入的内容，通常是命令或文件名。

- `apropos text`：列出 `whatis` 数据库中所有包含字符串 *text* 的条目。
- `man text`：查看 *text* 的手册页。这是 UNIX® 系统文档的主要来源。`man ls` 会告诉你 `ls` 的全部用法。按 <kbd>Enter</kbd> 向下翻阅，按 <kbd>Ctrl</kbd>+<kbd>B</kbd> 后退一页，按 <kbd>Ctrl</kbd>+<kbd>F</kbd> 前进一页，按 <kbd>q</kbd> 或 <kbd>Ctrl</kbd>+<kbd>C</kbd> 退出。
- `which text`：告诉你在用户的路径中哪里能找到命令 *text*。
- `locate text`：给出找到字符串 *text* 的所有路径。
- `whatis text`：说明命令 *text* 的作用，并给出手册页。输入 `whatis *` 会介绍当前目录下的所有二进制文件。
- `whereis text`：找到文件 *text*，并给出它的完整路径。

可以对一些常见而有用的命令试试 `whatis`，比如 `cat`、`more`、`grep`、`mv`、`find`、`tar`、`chmod`、`chown`、`date` 和 `script`。`more` 像 DOS 里那样一次读一页，例如 `ls -l | more` 或 `more filename`。`*` 用作通配符，例如 `ls w*` 会列出以 `w` 开头的文件。

有些命令是不是不太好使？[locate(1)](https://man.freebsd.org/cgi/man.cgi?query=locate&sektion=1&format=html) 和 [whatis(1)](https://man.freebsd.org/cgi/man.cgi?query=whatis&sektion=1&format=html) 都依赖一个每周重建的数据库。如果你的机器周末不会一直开着（并运行 FreeBSD），不妨隔一段时间手动跑一次每日、每周、每月维护命令。以 `root` 运行；眼下这个阶段，等一条跑完再跑下一条。

```sh,label=sh
# periodic daily
输出省略
# periodic weekly
输出省略
# periodic monthly
输出省略
```

如果等得不耐烦，可以按 <kbd>Alt</kbd>+<kbd>F2</kbd> 打开另一个*虚拟控制台*，重新登录。毕竟这是多用户、多任务的系统。不过这些命令运行时大概会不停往屏幕上刷消息，在提示符下输入 `clear` 即可清屏。它们跑完之后，不妨看看 **/var/mail/root** 和 **/var/log/messages**。

运行这类命令属于系统管理工作——作为 UNIX® 系统的唯一用户，你就是自己的系统管理员。几乎所有需要 `root` 才能做的事都是系统管理。即便是那些厚厚的 UNIX® 专著，对这类职责也讲得不够好，它们似乎把大量篇幅花在窗口管理器里拉菜单上。你可以从系统管理领域的两本名著中挑一本：Evi Nemeth 等人的 *UNIX System Administration Handbook*（Prentice-Hall，1995，ISBN 0-13-15051-7，红色封面的第二版），或 Æleen Frisch 的 *Essential System Administration*（O'Reilly & Associates，2002，ISBN 0-596-00343-9）。我用的是 Nemeth 那本。

## 5. 编辑文本 {#_5-编辑文本}

要配置系统，就得编辑文本文件。它们大多位于 **/etc** 目录；要改动这些文件，你得 `su` 到 `root`。你可以用简单的 `ee`，但从长远看，文本编辑器 `vi` 值得一学。如果装了系统源码，**/usr/src/contrib/nvi/docs/tutorial** 里有一份很好的 vi 教程。

编辑文件之前，最好先备份。假设你要编辑 **/etc/rc.conf**，可以用 `cd /etc` 进入 **/etc** 目录，然后执行：

```sh,label=sh
# cp rc.conf rc.conf.orig
```

这样会把 `rc.conf` 复制为 `rc.conf.orig`，之后你可以把 `rc.conf.orig` 复制回 `rc.conf`，恢复原样。更好的做法则是先移动（重命名），再复制回来：

```sh,label=sh
# mv rc.conf rc.conf.orig
# cp rc.conf.orig rc.conf
```

因为 `mv` 会保留文件原来的日期和所有者。现在可以编辑 `rc.conf` 了。若要取回原文件，先 `mv rc.conf rc.conf.myedit`（假定你想保留改过的版本），然后

```sh,label=sh
# mv rc.conf.orig rc.conf
```

把一切恢复原状。

要编辑文件，输入：

```sh,label=sh
# vi filename
```

用方向键在文本中移动。<kbd>Esc</kbd>（escape 键）让 `vi` 进入命令模式。以下是几条命令：

- `x`：删除光标所在的字符。
- `dd`：删除整行（即使它在屏幕上折行）。
- `i`：在光标处插入文本。
- `a`：在光标之后插入文本。

输入 `i` 或 `a` 之后就能录入文本。按 `Esc` 回到命令模式，在那里可以输入：

- `:w`：把改动写入磁盘并继续编辑。
- `:wq`：写入并退出。
- `:q!`：不保存改动直接退出。
- `/text`：把光标移到 *text*；再输入 `/` 并按 <kbd>Enter</kbd>（回车键），查找 *text* 出现的下一处。
- `G`：跳到文件末尾。
- `nG`：跳到文件中的第 *n* 行，*n* 是数字。
- <kbd>Ctrl</kbd>+<kbd>L</kbd>：重绘屏幕。
- <kbd>Ctrl</kbd>+<kbd>b</kbd> 与 <kbd>Ctrl</kbd>+<kbd>f</kbd>：前后翻一屏，与 `more`、`view` 中的用法相同。

在家目录里练一练 `vi`：用 `vi filename` 新建文件，增删文字，保存，再把它调出来。`vi` 会带来一些意外，因为它确实相当复杂，有时你会不小心敲下一条命令，做出你没料到的事。（有些人偏偏就喜欢 `vi`——它比 DOS 的 EDIT 强大，不妨了解一下 `:r`。）它找麻烦时，先按一两次 <kbd>Esc</kbd> 确认自己在命令模式，再从那里继续；常用 `:w` 保存；需要重新开始时用 `:q!` 退出（从上次 `:w` 的状态重来）。

现在你可以 `cd` 到 **/etc**，`su` 到 `root`，用 `vi` 编辑 **/etc/group**，把某个用户加进 `wheel`，让该用户拥有 root 权限。只需在该文件第一行末尾加上一个逗号和该用户的登录名，按 <kbd>Esc</kbd>，再用 `:wq` 写入磁盘并退出。立即生效。（你没在逗号后面加空格吧？）

## 6. 其他有用的命令 {#_6-其他有用的命令}

- `df`：显示文件空间与已挂载的系统。
- `ps aux`：显示正在运行的进程。`ps ax` 是范围更窄的写法。
- `rm filename`：删除 *filename*。
- `rm -R dir`：删除目录 *dir* 及其所有子目录——小心！
- `ls -R`：列出当前目录及所有子目录中的文件；在找到更好的查找办法之前，我用过一个变体 `ls -AFR > where.txt`，把 **/** 以及（另外）**/usr** 中的全部文件列成清单。
- `passwd`：修改用户密码（或 `root` 的密码）。
- `man hier`：UNIX® 文件系统的手册页。

要在 **/usr** 或其任一子目录中查找文件 *filename*，可以用 `find`：

```sh,label=sh
% find /usr -name "filename"
```

可以在 `"filename"` 里用 `*` 作通配符（整个模式应当加引号）。如果让 `find` 改在 **/** 下搜索而不是 **/usr**，它会在所有已挂载的文件系统中查找，包括 CDROM 和 DOS 分区。

讲解 UNIX® 命令与工具的出色著作有 Abrahams & Larson 的 *Unix for the Impatient*（第 2 版，Addison-Wesley，1996）。互联网上也有大量 UNIX® 资料。

## 7. 下一步 {#_7-下一步}

现在你该有了四处走动和编辑文件的工具，可以把一切跑起来了。FreeBSD 手册（大概就在你的硬盘上）和 [FreeBSD 的网站](https://www.FreeBSD.org/) 里有大量信息。CDROM 和网站上都有种类繁多的包与 Ports。手册会进一步说明如何用它们（如果有现成的包，用 `pkg add packagename` 安装，*packagename* 是包的文件名）。CDROM 在 **cdrom/packages/index**、**cdrom/packages/index.txt** 和 **cdrom/ports/index** 中列出了包与 Ports 的简要说明，更详细的说明在 **/cdrom/ports/\*/\*/pkg/DESCR**，其中的 `*` 分别代表程序类别与程序名的子目录。

如果你觉得手册里从 CDROM 安装 Ports 的部分太复杂（又是 `lndir` 又是别的），通常可以这样做：

找到你要的 Port，比如 `kermit`，CDROM 上会有它的目录。用下面的命令把这个子目录复制到 **/usr/local**（自行添加、希望所有用户都能用到的软件放在这里正合适）：

```sh,label=sh
# cp -R /cdrom/ports/comm/kermit /usr/local
```

这样应该会生成 **/usr/local/kermit** 子目录，里面包含 CDROM 上 `kermit` 子目录的全部文件。

接着用 `mkdir` 创建 **/usr/ports/distfiles**（如果它还不存在）。然后在 **/cdrom/ports/distfiles** 里看看有没有哪个文件名表明它正是你需要的 Port，把它复制到 **/usr/ports/distfiles**；在较新的版本里这一步可以跳过，FreeBSD 会替你完成。就 `kermit` 而言，并没有 distfile。

然后 `cd` 到 **/usr/local/kermit** 下含有 `Makefile` 的那个子目录，输入：

```sh,label=sh
# make all install
```

在此过程中，这个 Port 会通过 FTP 获取它在 CDROM 或 **/usr/ports/distfiles** 中找不到的压缩文件。如果你的网络还没配好，而 **/cdrom/ports/distfiles** 里也没有这个 Port 所需的文件，你就得用另一台机器取得该 distfile 并复制到 **/usr/ports/distfiles**。读一读 `Makefile`（用 `cat`、`more` 或 `view`），查明该去哪个主分发站点取文件、文件叫什么名字。（传输时用二进制模式！）然后回到 **/usr/local/kermit**，找到含 `Makefile` 的目录，输入 `make all install`。

## 8. 你的工作环境 {#_8-你的工作环境}

你的 shell 是工作环境中最重要的部分。你在命令行输入的命令由 shell 解释，shell 据此与操作系统的其余部分通信。你也可以编写 shell 脚本——一串无需人工干预即可运行的命令。

FreeBSD 自带两个 shell：`csh` 和 `sh`。`csh` 适合命令行操作，但脚本应当用 `sh`（或 `bash`）编写。输入 `echo $SHELL` 就知道自己在用哪个 shell。

`csh` 也还行，但 `tcsh` 不仅能做 `csh` 能做的一切，还多出许多功能。它可以用方向键调出命令并编辑，按 tab 键补全文件名（`csh` 用 <kbd>Esc</kbd>），还能用 `cd -` 回到上次所在的目录。用 `tcsh` 修改提示符也容易得多。它让日子轻松不少。

安装新 shell 分三步：

1. 像安装其他 Port 或包一样，把这个 shell 作为 Port 或包安装。
2. 用 `chsh` 把 shell 永久改为 `tcsh`，或者在提示符下直接输入 `tcsh`，不必重新登录即可换用。

> **注意**
>
>在早期的 FreeBSD 以及许多其他版本的 UNIX® 上，把 `root` 的 shell 改成 `sh` 或 `csh` 之外的东西可能有风险：系统把你置于单用户模式时，你可能没有可用的 shell。解决办法是用 `su -m` 变成 `root`，这样 `root` 就得到 `tcsh`，因为 shell 是环境的一部分。把下面这行作为别名加到 `.tcshrc` 中，就能让它长期生效：
>
>```sh
>alias su su -m
>```

`tcsh` 启动时会读取 **/etc/csh.cshrc** 和 **/etc/csh.login**，`csh` 也是如此。它还会读你家目录中的 `.login` 和 `.cshrc`，除非你提供了 `.tcshrc`。把 `.cshrc` 复制成 `.tcshrc` 即可。

装好 `tcsh` 之后，可以调整提示符。细节见 `tcsh` 的手册页；下面这行放进 `.tcshrc`，会告诉你已经输入了多少条命令、现在几点、你在哪个目录。它还会在普通用户时显示 `>`、在 `root` 时显示 `#`，不过这两种符号 `tcsh` 本来就会显示：

```sh,label=sh
set prompt = "%h %t %~ %# "
```

如果已有 `set prompt` 行，就把这行放在同一位置；没有的话，放在 `if($?prompt) then` 之下。把旧行注释掉，你随时可以改回去。空格和引号别漏。输入 `source .tcshrc` 可以让 `.tcshrc` 重新载入。

在提示符下输入 `env` 可以列出已设置的其他环境变量。输出会显示你的默认编辑器、分页程序和终端类型，可能还有其他许多项。如果你从远程位置登录，因终端能力不足而跑不了某个程序，`setenv TERM vt100` 会很有用。

## 9. 其他 {#_9-其他}

作为 `root`，你可以用 `/sbin/umount /cdrom` 卸载 CDROM，取出光盘，换一张进去，再用 `/sbin/mount_cd9660 /dev/cd0a /cdrom` 挂载它——前提是 `cd0a` 是你 CDROM 驱动器的设备名。最新的 FreeBSD 版本只须 `/sbin/mount /cdrom` 就能挂载 CDROM。

如果磁盘空间有限，用 live filesystem（FreeBSD 的第二张 CDROM）会很有帮助。live filesystem 里有什么，各版本不尽相同。你可以试着从 CDROM 上玩玩游戏。这需要用到 `lndir`（随 X Window 系统一起安装），由它告诉程序去哪里找所需的文件，因为这些文件在 **/cdrom** 里，而程序预期它们在 **/usr** 及其子目录中。读一读 `man lndir`。

## 10. 欢迎提出意见 {#_10-欢迎提出意见}

如果你用了这份指南，我很想知道哪些地方不清楚、你认为还应该补上什么，以及它是否有帮助。感谢纽约州立大学石溪分校计算机科学教授 Eugene W. Stark 和 John Fieber 提出的宝贵意见。

Annelise Anderson，[andrsn@andrsn.stanford.edu](mailto:andrsn@andrsn.stanford.edu)
