+++
title = "如何运行更安全的浏览器"
template = "page.html"
weight = 103
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/RunSecureBrowser.md"
nav_key = "dragonflybsd/handbook/RunSecureBrowser"
edit_path = "handbook/RunSecureBrowser.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "Jails", path = "@/dragonflybsd/handbook/Jails.md" }
next = { title = "无线网络快速入门", path = "@/dragonflybsd/newhandbook/WirelessNetwork.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何运行更安全的浏览器\n如何运行更安全的浏览器 { 如何运行更安全的浏览器} 译者注： 原文第一段将组文件写作 ，实际路径为 ；译文保留原文写法。 在你可能安装的所有应用中，浏览器大概是最有用的，同时也是最容易暴露于第三方漏洞利用的。以下是一些简单但稍显复杂（如果你熟悉 BSD/Linux，就会觉得容易）的说明，教你如何让浏览器更安全一些。 我们 DragonFlyBSD 建议你在与主账户不同的账户下运行浏览器。为此可以创建一个或多个附加用户账户（我使用 、 与 ），这些账户的唯一用途就是运行浏览器。以 为例。你需要创建该账户，在其中设置 以接受来自主账户的 ssh，并把新账户加入 中的 组，以便访问 GPU 加速功能。此外，登录主账户时，你还需要把 文件复制到附加用户账户。完成这些设置后，就可以从主账户用类似下面的命令运行浏览器；也可以把该脚本编程为你喜欢的窗口管理器或桌面环境中的按钮，以便操作： ssh localhost l dfw1 n \"env DISPLAY=:0.0 chrome site per process\" 注意，除了创建独立账户外，我们还建议你在启动 Chrome/Chromium 时使用实验性的 选项。这会进一步把 Chrome/Chromium 标签页隔离到不同进程中，有助于缓解 Spectre JavaScript 攻击。多层安全防护、对一切保持不信任，几乎是唯一可行的办法。\n如何运行更安全的浏览器 {#如何运行更安全的浏览器}\n创建用户账户的步骤 {#创建用户账户的步骤}\n机器的额外安全措施 {#机器的额外安全措施}\n隔离账户的额外安全措施 {#隔离账户的额外安全措施}\nchrome 的 `--site-per-process` 选项 {#chrome-的-site-per-process-选项}\n便利与安全 {#便利与安全}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何运行更安全的浏览器 {#如何运行更安全的浏览器}

> **译者注：** 原文第一段将组文件写作 `/etc/groups`，实际路径为 `/etc/group`；译文保留原文写法。

在你可能安装的所有应用中，浏览器大概是最有用的，同时也是最容易暴露于第三方漏洞利用的。以下是一些简单但稍显复杂（如果你熟悉 BSD/Linux，就会觉得容易）的说明，教你如何让浏览器更安全一些。

我们 DragonFlyBSD 建议你在与主账户不同的账户下运行浏览器。为此可以创建一个或多个附加用户账户（我使用 `dfw1`、`dfw2` 与 `dfw3`），这些账户的唯一用途就是运行浏览器。以 **`dfw1`** 为例。你需要创建该账户，在其中设置 `.ssh/authorized_keys` 以接受来自主账户的 ssh，并把新账户加入 `/etc/groups` 中的 `video` 组，以便访问 GPU 加速功能。此外，登录主账户时，你还需要把 `.Xauthority` 文件复制到附加用户账户。完成这些设置后，就可以从主账户用类似下面的命令运行浏览器；也可以把该脚本编程为你喜欢的窗口管理器或桌面环境中的按钮，以便操作：

    ssh localhost -l dfw1 -n "env DISPLAY=:0.0 chrome --site-per-process"

注意，除了创建独立账户外，我们还建议你在启动 Chrome/Chromium 时使用实验性的 `--site-per-process` 选项。这会进一步把 Chrome/Chromium 标签页隔离到不同进程中，有助于缓解 [Spectre](https://spectreattack.com/) JavaScript 攻击。多层安全防护、对一切保持不信任，几乎是唯一可行的办法。

## 创建用户账户的步骤 {#创建用户账户的步骤}

1.  使用 `adduser` 创建账户。

```sh,label=sh
    root# adduser -G video
    Username: dfw1
    Full name: Dummy User1
    Uid (Leave empty for default):
    Login group [dfw1]:
    Login group is dfw1. Invite dfw1 into other groups? [video]:
    Login class [default]:
    Shell (sh csh tcsh zsh rzsh git-shell nologin) [sh]:
    Home directory [/home/dfw1]:
    Home directory permissions (Leave empty for default): 750
    Use password-based authentication? [yes]: no
    Lock out the account after creation? [no]:
    Username   : dfw1
    Password   :
    Full Name  : Dummy User1
    Uid        : 1006
    Class      :
    Groups     : dfw1 video
    Home       : /home/dfw1
    Home Mode  : 750
    Shell      : /bin/sh
    Locked     : no
    OK? (yes/no): yes
    adduser: INFO: Successfully added (dfw1) to the user database.
    Add another user? (yes/no): no
    Goodbye!
    root#
```

2.  授予主账户访问 `dfw1` 组的权限，以便从主账户访问下载内容等。

```sh,label=sh
    root# pw groupmod dfw1 -m mymainuser
```

3.  使该账户可从主账户通过 SSH 访问。

```sh,label=sh
    root# mkdir -m 700 ~dfw1/.ssh
    root# cp ~mymainuser/.ssh/id_rsa.pub ~dfw1/.ssh/authorized_keys
    root# chown -R dfw1 ~dfw1/.ssh
```

4.  创建一个 `go` 脚本；通常在启动 X 并登录主账户后运行一次。我通常把该脚本放在 `~/bin`。运行脚本以确认它可用，并安装初始的 `.Xauthority` 文件。

```sh,label=sh
    mymainuser% mkdir ~/bin
    mymainuser% cat > ~/bin/go << _EOF_
    #!/bin/csh
    #
    # 为运行更安全的浏览器准备 SSH 与 X11
    #
    ssh-add
    scp ~/.Xauthority dfw1@localhost:~
    _EOF_

    mymainuser% chmod a+x ~/bin/go
    mymainuser% rehash  # 如果使用 csh 或 tcsh
    mymainuser% go
```

5.  然后从主用户账户的 xterm 中测试：

```sh,label=sh
    mymainuser% ssh localhost -l dfw1 -n "DISPLAY=:0.0 notty chrome --site-per-process"
```

6.  进行你希望的其他浏览器设置。你可以从浏览器原先运行的位置剪切并粘贴书签与书签文件夹。

## 机器的额外安全措施 {#机器的额外安全措施}

1.  保护你的主账户，通常使用 `chmod 750 ~mymainuser`。

2.  保护你不希望 `~dfw1` 用户访问的其他目录或挂载点，确保关闭这些目录的全局权限。通过 `su` 进入该账户（`su - dfw1`）并尝试访问上述内容，再次确认 dfw1 用户无法访问你不希望它访问的东西。确保 dfw1 用户账户没有使用与其他账户共享的主组。

3.  你可以创建多个账户（例如 `dfw1`、`dfw2`、`dfw3`），使浏览器实例彼此隔离。例如，可以使用 `dfw1` 进行一般浏览，使用 `dfw2` 处理你信任的安全账户（例如 GMail 账户）。这些账户彼此隔离非常重要，因此不要共享同一个主组。*务必再次确认这些隔离账户不在 `wheel` 组中*。

4.  这些账户必须能访问 `video` 组，才能使用视频加速。切勿把该组设为账户的主组；而应把账户名加入 `/etc/group` 中的 video 组。这本身就是一个安全问题。*如果你确实不信任浏览器访问加速功能，就不要让该账户访问该组*。不过，浏览与视频会运行得更慢。

5.  X 服务器也是一个安全弱点。通过 `scp` 复制 `.Xauthority` 文件，你就是在给这些账户直接访问 X 服务器的权限。*如果你确实不信任浏览器直接访问 X，就不要在 `go` 脚本中把 `.Xauthority` 文件 `scp` 到该账户，而是使用 `-X` 选项通过 ssh 转发 X11 连接*。也就是 `ssh -X localhost -l dfw1 -n "chrome --site-per-process"`。这会显著拖慢浏览器会话。

    - 务必不要把 `.Xauthority` 复制到你不想信任其直接访问 X 的目标账户。删除早期测试可能留下的任何陈旧 `.Xauthority` 文件。

    - 如果你不想信任该账户使用加速 X，还要把目标账户从 `video` 组中移除。

6.  我通常会创建三个用于隔离的假账户。我用 `dfw1` 进行一般浏览，`dfw2` 进行安全浏览，`dfw3` 进行危险浏览。我会把 `.Xauthority` 文件（记住每次在工作站上启动 X 时都必须复制）复制到 `dfw1` 与 `dfw2`，但*不*复制到 `dfw3`。只有 `dfw1` 与 `dfw2` 拥有 `video` 组访问权限，而 `dfw3` 使用 `ssh -X`。

7.  某些 X 程序可能无法适应受限的 X 服务器访问，因此使用 `ssh -X` 或把账户移出 video 组的效果因人而异。

## 隔离账户的额外安全措施 {#隔离账户的额外安全措施}

- 每个账户都是独立的隔离实例，因此书签不会共享。你也不希望共享。为防止意外交叉污染，请确保每个实例中的书签标签只限于你希望从该实例访问的站点。例如，我在 `dfw1` 浏览器中有一个“Google”书签，但在 `dfw2` 浏览器中只有指向 GMail 的直接书签。我不希望从安全的 `dfw2` 实例意外发起普通 Google 搜索！

  *把电子邮件、银行及其他极其敏感的账户隔离到它们自己的安全实例中，并仅用该实例访问这些账户，这一点我再怎么强调也不为过。*

- 设置好目录结构后，你可以把隔离账户中浏览器无需写入的大多数主目录改为由主账户或 `root` 拥有。这有助于减少系统被攻陷时造成的损害。

- 不要盲目信任隔离账户中的内容。例如，如果你需要修改 `.ssh` 目录，请 `ssh`（或 `su`）进入隔离账户本身，以隔离账户所有者的身份操作，而不是以 `root` 身份操作，以免伪造的软链接造成损害。

- 在上述步骤中，隔离账户的**密码被禁用**（即 `*`）。事实上，DragonFlyBSD 默认不允许通过 SSH 进行明文密码登录；这使你可以为主账户设置密码以登录 X（例如使用 `xdm`），同时确保该密码不能从外部登录你的工作站。我们建议永远不要开放任何账户的外部密码访问。

- 主账户的 `.ssh/id_rsa*` 文件如果尚未受保护，应设为*受密码保护*。我在 `~/bin/go` 脚本开头放置的 `ssh-add` 命令，是为了让你在 X 会话中使用自己的密钥之前先获得访问权限。

- 如果怀疑遭到入侵，首先要断开工作站与互联网的连接，然后用 `killall` 向以 `dfw1`、`dfw2` 与 `dfw3` 运行的所有进程发送 STOP 信号（而不是 KILL 信号）。然后对任何看起来可疑的进程发送 STOP 信号。接着深入系统，更仔细地检查，直到你满意为止。

## chrome 的 `--site-per-process` 选项 {#chrome-的-site-per-process-选项}

我们现在推荐该选项，以帮助防御 Spectre JavaScript 攻击。该选项会把已打开标签页中的每个站点隔离到各自的用户进程。这是在账户隔离之外、用来把重要站点与一般浏览及社交媒体完全分开的额外措施。

## 便利与安全 {#便利与安全}

如果我想做到极致安全，我只会在一台不属于工作站的隔离物理机器上运行浏览器。但便利性是个大问题，说实话，大多数人希望在自己的主工作站上运行浏览器。上述建议会降低风险，但不会消除风险。
