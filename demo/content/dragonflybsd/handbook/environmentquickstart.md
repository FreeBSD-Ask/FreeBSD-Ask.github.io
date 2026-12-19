+++
title = "DragonFly BSD 快速入门"
template = "page.html"
weight = 93
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/environmentquickstart.md"
nav_key = "dragonflybsd/handbook/environmentquickstart"
edit_path = "handbook/environmentquickstart.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "用户与基本账户管理", path = "@/dragonflybsd/handbook/Users.md" }
next = { title = "升级", path = "@/dragonflybsd/handbook/Upgrading.md" }
font_preload = [5, 6, 7, 8, 9, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFly BSD 快速入门\nDragonFly BSD 快速入门 { dragonfly bsd 快速入门} 本文档介绍新安装系统中会看到的 DragonFly 环境。在你入门时，请特别注意文档所针对的 DragonFly 版本或级别。 一些 Unix 与 BSD 基础 { 一些 unix 与 bsd 基础} 如果你以前用过其他 Unix 变体，可能需要花些时间学习 DragonFly 与你熟悉的系统之间的差异。如果你从未用过任何 Unix 变体，只用过 Windows 或其他系统，请做好长期学习的准备。 如果你已经熟悉 Unix 文件系统，知道 文件夹是什么，知道如何用 、 或 编辑文件，知道如何使用 、 或 这类 shell，知道如何配置该 shell 或更改所用 shell，了解 与 或 如何工作，也知道 账户是什么，那么本页其余内容可能足以让你熟悉环境。 软件/程序与配置文件的位置 { 软件 程序与配置文件的位置} DragonFly 默认安装包含来自 DragonFly 项目自身的基本软件/程序，以及来自其他来源的附加软件。 基本系统二进制软件程序位于以下文件夹： /bin/ /sbin/ /usr/bin/ /usr/sbin/ 基本系统的配置文件位于 。第三方程序使用 。 安装软件有多种不同方式，使用哪种取决于你所拥有的 DragonFly BSD 版本。你可以从源代码编译，也可以使用二进制软件\nDragonFly BSD 快速入门 {#dragonfly-bsd-快速入门}\n一些 Unix 与 BSD 基础 {#一些-unix-与-bsd-基础}\n软件/程序与配置文件的位置 {#软件-程序与配置文件的位置}\n使用 HAMMER2 文件系统的新 DragonFly BSD 系统磁盘布局 {#使用-hammer2-文件系统的新-dragonfly-bsd-系统磁盘布局}\n使用较旧 HAMMER1 文件系统的新 DragonFly BSD 系统磁盘布局 {#使用较旧-hammer1-文件系统的新-dragonfly-bsd-系统磁盘布局}\nHAMMER2 PFS {#hammer2-pfs}\nHAMMER1 PFS（仅适用于 HAMMER1） {#hammer1-pfs-仅适用于-hammer1}\nOpenSSH {#openssh}\n使用 OpenSSH 的优势 {#使用-openssh-的优势}\nSSH 客户端 {#ssh-客户端}\n安全复制 {#安全复制}\n配置 {#配置}\n以 root 登录 {#以-root-登录}\n警告： {#警告}\nssh-keygen {#ssh-keygen}\nSSH 隧道 {#ssh-隧道}\n实用 SSH 隧道示例 {#实用-ssh-隧道示例}\n安全访问 POP3 服务器 {#安全访问-pop3-服务器}\n绕过严苛的防火墙 {#绕过严苛的防火墙}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFly BSD 快速入门 {#dragonfly-bsd-快速入门}

本文档介绍新安装系统中会看到的 DragonFly 环境。在你入门时，请特别注意文档所针对的 DragonFly 版本或级别。

## 一些 Unix 与 BSD 基础 {#一些-unix-与-bsd-基础}

如果你以前用过其他 Unix 变体，可能需要花些时间学习 DragonFly 与你熟悉的系统之间的差异。如果你从未用过任何 Unix 变体，只用过 Windows 或其他系统，请做好长期学习的准备。

如果你已经熟悉 Unix 文件系统，知道 `/etc` 文件夹是什么，知道如何用 `vi`、`vim` 或 `emacs` 编辑文件，知道如何使用 `tcsh`、`ksh` 或 `bash` 这类 shell，知道如何配置该 shell 或更改所用 shell，了解 `su` 与 `doas` 或 `sudo` 如何工作，也知道 `root` 账户是什么，那么本页其余内容可能足以让你熟悉环境。

## 软件/程序与配置文件的位置 {#软件-程序与配置文件的位置}

DragonFly 默认安装包含来自 DragonFly 项目自身的基本软件/程序，以及来自其他来源的附加软件。

基本系统二进制软件程序位于以下文件夹：

    /bin/
    /sbin/
    /usr/bin/
    /usr/sbin/

基本系统的配置文件位于 `/etc`。第三方程序使用 `/usr/local/etc`。

安装软件有多种不同方式，使用哪种取决于你所拥有的 DragonFly BSD 版本。你可以从源代码编译，也可以使用二进制软件包。

## 使用 HAMMER2 文件系统的新 DragonFly BSD 系统磁盘布局 {#使用-hammer2-文件系统的新-dragonfly-bsd-系统磁盘布局}

HAMMER2 现在是安装程序选择的默认文件系统。它不如 HAMMER 功能完整，因为没有自动快照与撤销功能，但 HAMMER2 比 HAMMER1 更健壮，并且支持可写快照，而 HAMMER1 只有只读快照。HAMMER2 也更容易管理。

如果在安装时选择 HAMMER2 文件系统，系统将具有以下磁盘配置：

    # df -h
    Filesystem                Size   Used  Avail Capacity  Mounted on
    /dev/serno/9VMBWDM1.s1d   288G    12G   276G     4%    /
    devfs                     1.0K   1.0K     0B   100%    /dev
    /dev/serno/9VMBWDM1.s1a     1G   500M   500M    50%    /boot
    /dev/serno/9VMBWDM1.s1e   100G     1M   100G     0%    /build
    /build/usr.obj               *      *      *      *    /usr/obj
    /build/usr.distfiles         *      *      *      *    /usr/distfiles
    /build/var.cache             *      *      *      *    /var/cache
    /build/var.crash             *      *      *      *    /var/crash
    tmpfs                       8G     0B     8G     0%    /tmp
    tmpfs                       8G     0B     8G     0%    /var/tmp
    procfs                    4.0K   4.0K     0B   100%    /proc

## 使用较旧 HAMMER1 文件系统的新 DragonFly BSD 系统磁盘布局 {#使用较旧-hammer1-文件系统的新-dragonfly-bsd-系统磁盘布局}

如果在安装时选择 HAMMER 文件系统，系统将具有以下磁盘配置：

    # df -h
    Filesystem                Size   Used  Avail Capacity  Mounted on
    ROOT                      288G    12G   276G     4%    /
    devfs                     1.0K   1.0K     0B   100%    /dev
    /dev/serno/9VMBWDM1.s1a     1G   500M   500M    50%    /boot
    BUILD                     100G     1M   100G     0%    /build
    /build/usr.obj               *      *      *      *    /usr/obj
    /build/usr.distfiles         *      *      *      *    /usr/distfiles
    /build/var.cache             *      *      *      *    /var/cache
    /build/var.crash             *      *      *      *    /var/crash
    tmpfs                       8G     0B     8G     0%    /tmp
    tmpfs                       8G     0B     8G     0%    /var/tmp
    procfs                    4.0K   4.0K     0B   100%    /proc

在本例中：

- `/dev/serno/9VMBWDM1` 是按序列号指定的硬盘，
- `/dev/serno/9VMBWDM1.s1` 是硬盘上的第一个切片。
- 路径到路径的挂载称为 NULL 挂载，它们只是把目录从一个位置别名到另一个位置。

磁盘标签如下。请注意，大小只是示例，每块驱动器都会不同，标签会相应填充。创建标签时，可以使用 `*` 让 disklabel 程序自动计算偏移与大小参数，因此你唯一需要指定的偏移/大小是 `a` 分区的 `0` 偏移。

    # disklabel /dev/serno/9VMBWDM1.s1

    # /dev/serno/9VMBWDM1.s1:
    #
    # Informational fields calculated from the above
    # All byte equivalent offsets must be aligned
    #
    # boot space:    1044992 bytes
    # data space:  312567643 blocks # 305241.84 MB (320069266944 bytes)
    #
    # NOTE: If the partition data base looks odd it may be
    #       physically aligned instead of slice-aligned
    #
    diskid: e67030af-d2af-11df-b588-01138fad54f5
    label:
    boot2 data base:      0x000000001000
    partitions data base: 0x000000100200
    partitions data stop: 0x004a85ad7000
    backup label:         0x004a85ad7000
    total size:           0x004a85ad8200    # 305242.84 MB
    alignment: 4096
    display block size: 1024        # for partition display only

    16 partitions:
    #          size     offset    fstype   fsuuid
      a:    1048576          0    4.2BSD    #    1024.000MB
      b:    8388608     786432      swap    #    8192.000MB
      d:  303392600    9175040   HAMMER2    #  296281.836MB
      e:          *          *   HAMMER2    #  blah blah ('e' 分区是可选的)
      a-stor_uuid: eb1c8aac-d2af-11df-b588-01138fad54f5
      b-stor_uuid: eb1c8aec-d2af-11df-b588-01138fad54f5
      d-stor_uuid: eb1c8b21-d2af-11df-b588-01138fad54f5

该切片有 3 或 4 个分区：

- `a`——用于 `/boot`
- `b`——用于交换空间
- `d`——用于 `/`，即标记为 ROOT 的 HAMMER 或 HAMMER2 文件系统
- `e`——用于 `/build`，即（通常）标记为 DATA 的 HAMMER 或 HAMMER2 文件系统

创建 HAMMER 文件系统时，必须给它一个标签。这里安装程序把它标记为“ROOT”，并挂载为：

    ROOT                      288G    12G   276G     4%    /

创建 HAMMER2 文件系统时，标签是可选的，会根据分区字母提供默认值：BOOT、ROOT、SWAP 或 DATA。

## HAMMER2 PFS {#hammer2-pfs}

在 HAMMER2 中，文件系统通常通过其默认标签挂载。该 PFS 与你可能创建的其他 PFS 没有区别。你可以创建额外的 PFS，也可以对现有 PFS 做快照并为快照指定新的 PFS 名称。在 HAMMER2 中，所有快照都必须独立挂载。此外，HAMMER2 快照是可写实体，可以像原始文件系统一样使用。

HAMMER2 不做自动历史、快照或撤销。必须用 `hammer2` 工具手动对文件系统做快照。

HAMMER2 PFS 布局示例见[使用扩展 HAMMER2 磁盘布局的手动安装](@/dragonflybsd/handbook/Installation.md)。

## HAMMER1 PFS（仅适用于 HAMMER1） {#hammer1-pfs-仅适用于-hammer1}

PFS 是 HAMMER 文件系统内部的伪文件系统。在其中创建 PFS 的 HAMMER 文件系统称为根文件系统。不要把“root”文件系统与标签“ROOT”混淆：标签可以是任何内容。安装程序把它标记为 ROOT，是因为它挂载在 `/`。

现在，在根 HAMMER 文件系统内部，从上面的 `df -h` 输出可以看到安装程序创建了 7 个 PFS。让我们看看它们在 `/etc/fstab` 中如何挂载：

    # cat /etc/fstab

    # Device                Mountpoint      FStype  Options         Dump    Pass#
    /dev/serno/9VMBWDM1.s1a         /boot           ufs     rw      1       1
    /dev/serno/9VMBWDM1.s1b         none            swap    sw      0       0
    /dev/serno/9VMBWDM1.s1d         /               hammer  rw      1       1
    /pfs/var                /var            null    rw              0       0
    /pfs/tmp                /tmp            null    rw              0       0
    /pfs/usr                /usr            null    rw              0       0
    /pfs/home               /home           null    rw              0       0
    /pfs/usr.obj    /usr/obj                null    rw              0       0
    /pfs/var.crash  /var/crash              null    rw              0       0
    /pfs/var.tmp    /var/tmp                null    rw              0       0
    proc                    /proc           procfs  rw              0       0

这些 PFS 使用 NULL 挂载，因为它们也是 HAMMER 文件系统。关于 NULL 挂载，可阅读 [mount_null(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=mount_null&section=8) 手册页。

无需像 LVM 卷组中的逻辑卷那样为 PFS 指定大小。根 HAMMER 文件系统中的所有可用空间都可供所有 PFS 使用；从上面的 `df -h` 输出可以看出，所有 PFS 与根 HAMMER 文件系统的可用空间相同。

如果查看 `/var`

    # cd /var/
    # ls
    account   backups   caps   cron    empty   log   msgs   run   spool   yp  at        
    cache     crash     db     games   lib     mail  preserve   rwho  tmp

你会找到上述目录。

如果查看某个 PFS（例如 `/usr`）的状态，会看到 `/var/hammer` 是默认快照目录。

    # hammer pfs-status /usr/
    /usr/   PFS #3 {
        sync-beg-tid=0x0000000000000001
        sync-end-tid=0x0000000117ac6270
        shared-uuid=f33e318e-d2af-11df-b588-01138fad54f5
        unique-uuid=f33e31cb-d2af-11df-b588-01138fad54f5
        label=""
        prune-min=00:00:00
        operating as a MASTER
        snapshots directory defaults to /var/hammer/<pfs>
    }

安装时，会看到 `/var` 中没有 `hammer` 目录。原因是从未做过快照。可以通过检查 `/usr` 可用的快照来验证：

    # hammer snapls /usr
    Snapshots on /usr       PFS #3
    Transaction ID          Timestamp               Note

系统每晚对 Hammer 文件系统做例行维护时，快照会自动出现。对于新卷，可以通过运行 `hammer cleanup` 立即做一次快照。除其他活动外，它会对文件系统做快照。

    # hammer cleanup
    cleanup /                    - HAMMER UPGRADE: Creating snapshots
            Creating snapshots in /var/hammer/root
     handle PFS #0 using /var/hammer/root
               snapshots - run
                   prune - run
               rebalance - run..
                 reblock - run....
                  recopy - run....
    cleanup /var                 - HAMMER UPGRADE: Creating snapshots
    [...]
    cleanup /tmp                 - HAMMER UPGRADE: Creating snapshots
    [...]
    cleanup /usr                 - HAMMER UPGRADE: Creating snapshots
    [...]
    cleanup /home                - HAMMER UPGRADE: Creating snapshots
    [...]
    cleanup /usr/obj             - HAMMER UPGRADE: Creating snapshots
    [...]
    cleanup /var/crash           - HAMMER UPGRADE: Creating snapshots
    [...]
    cleanup /var/tmp             - HAMMER UPGRADE: Creating snapshots
    [...]
    cleanup /var/isos            - HAMMER UPGRADE: Creating snapshots
    [...]

`/tmp`、`/usr/obj` 与 `/var/tmp` 没有做快照。这是因为这些 PFS 被标记为 `nohistory`。HAMMER 会跟踪 PFS 中所有文件的历史。自然，这会消耗磁盘空间，直到历史被修剪，此时可用磁盘空间会稳定下来。为防止上述 PFS 上的临时文件（例如目标文件、崩溃转储）消耗磁盘空间，这些 PFS 被标记为 `nohistory`。

执行夜间维护后，会在 `/var` 中发现一个名为 *hammer* 的新目录，包含以下子目录：

    # cd hammer/
    # ls -l
    total 0
    drwxr-xr-x  1 root  wheel  0 Oct 13 11:51 home
    drwxr-xr-x  1 root  wheel  0 Oct 13 11:42 root
    drwxr-xr-x  1 root  wheel  0 Oct 13 11:43 tmp
    drwxr-xr-x  1 root  wheel  0 Oct 13 11:51 usr
    drwxr-xr-x  1 root  wheel  0 Oct 13 11:54 var

查看 `/var/hammer/usr` 内部，会发现：

    # cd usr/
    # ls -l
    total 0
    drwxr-xr-x  1 root  wheel   0 Oct 13 11:54 obj
    lrwxr-xr-x  1 root  wheel  25 Oct 13 11:43 snap-20101013-1143 -> /usr/@@0x0000000117ac6cb0

有一个指向下面所示快照事务 ID 的符号链接。

    # hammer snapls /usr
    Snapshots on /usr       PFS #3
    Transaction ID          Timestamp               Note
    0x0000000117ac6cb0      2010-10-13 11:43:04 IST -
    #

关于快照、prune、rebalance、reblock、recopy 等，可阅读 [hammer(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=hammer&section=8)。尤其要查看“cleanup \[filesystem ...\]”标题下的内容。

关于 PFS 镜像，可以在[这里](http://www.dragonflybsd.org/docs/how_to_implement_hammer_pseudo_file_system__40___pfs___41___slave_mirroring_from_pfs_master/)了解更多。

要正确地把硬盘序列号映射到设备名，可以使用 `devattr` 命令。

    # udevd
    # devattr -d "ad*" -p serno
    Device ad4:
            serno = Z2AD9WN4
    Device ad4s1:
    Device ad4s1d:

    Device ad5:
            serno = 9VMRFDSY
    Device ad5s1:
    Device ad5s1d:

    Device ad3:
            serno = Z2AD9WLW
    Device ad3s1:
    Device ad3s1a:
    Device ad3s1b:
    Device ad3s1d:

如果你的磁盘是 `da`，请相应更改。

## OpenSSH {#openssh}

**OpenSSH** 是一组用于安全访问远程机器的网络连接工具。它可以直接替代 `rlogin`、`rsh`、`rcp` 与 `telnet`。此外，任何其他 TCP/IP 连接都可以通过 SSH 安全地隧道/转发。**OpenSSH** 会加密所有流量，有效消除窃听、连接劫持及其他网络层攻击。

**OpenSSH** 由 OpenBSD 项目维护，基于 SSH v1.2.12 并包含所有近期缺陷修复与更新。它兼容 SSH 协议 1 与 2。

### 使用 OpenSSH 的优势 {#使用-openssh-的优势}

通常，使用 telnet(1) 或 rlogin(1) 时，数据以明文、未加密形式在网络上发送。客户端与服务器之间的任何网络嗅探器都能窃取你的用户/密码信息或会话中传输的数据。**OpenSSH** 提供多种认证与加密方法，防止这种情况发生。

### SSH 客户端 {#ssh-客户端}

ssh(1) 工具的用法与 rlogin(1) 类似。此时，如果你尝试 ssh 到 DragonFly，会得到以下错误：

    $ ssh sgeorge@172.16.50.62
    The authenticity of host '172.16.50.62 (172.16.50.62)' can't be established.
    RSA key fingerprint is 46:77:28:c2:70:86:93:1a:23:32:5f:01:2c:80:de:de.
    Are you sure you want to continue connecting (yes/no)? yes
    Warning: Permanently added '172.16.50.62' (RSA) to the list of known hosts.
    Permission denied (publickey,password,keyboard-interactive).

这是因为默认 **/etc/ssh/sshd_config** 文件中的以下配置选项：

    # To disable tunneled clear text passwords, change to no here!
    PasswordAuthentication no

将其改为：

    PasswordAuthentication yes

并重新加载 **sshd** 配置：

    # /etc/rc.d/sshd reload
    Reloading sshd config files.

现在可以以普通用户登录 DragonFly 系统：

    $ ssh sgeorge@172.16.50.62
    sgeorge at 172.16.50.62's password:

登录会像使用 `rlogin` 或 `telnet` 创建会话时一样继续。SSH 利用密钥指纹系统在客户端连接时验证服务器真实性。仅在首次连接时提示用户输入 `yes`。以后的登录尝试都会与保存的指纹密钥核对。如果保存的指纹与后续登录时收到的指纹不同，SSH 客户端会提醒你。指纹保存在 **~/.ssh/known_hosts** 中，对于 SSH v2 指纹则为 **~/.ssh/known_hosts2**。

默认情况下，**OpenSSH** 服务器配置为同时接受 SSH v1 与 SSH v2 连接。不过客户端可以在两者之间选择。已知版本 2 比其前身更健壮、更安全。

可以分别用 `-1` 或 `-2` 参数强制 ssh(1) 命令使用 v1 或 v2 协议。

### 安全复制 {#安全复制}

scp(1) 命令的用法与 rcp(1) 类似；它把文件复制到远程机器或从远程机器复制，但采用安全的方式。

    #  scp user@example.com:/COPYRIGHT COPYRIGHT
    user@example.com's password: *******
    COPYRIGHT            100% |*****************************|  4735
    00:00
    #

传给 scp(1) 的参数与 cp(1) 类似，第一个参数是一个或多个文件，第二个是目标。由于文件是通过 SSH 在网络上获取的，一个或多个文件参数会采用 `user@host:<path_to_remote_file>` 形式。`user@` 部分是可选的。如果省略，默认使用你当前登录的用户名，除非另有配置。

### 配置 {#配置}

**OpenSSH** 守护进程与客户端的系统级配置文件都位于 **/etc/ssh** 目录中。

查看 **/etc/ssh**，会找到 SSH 主机密钥文件：

    $ ls /etc/ssh
    moduli                          ssh_host_ecdsa_key              ssh_host_rsa_key
    ssh_config                      ssh_host_ecdsa_key.pub          ssh_host_rsa_key.pub
    ssh_host_dsa_key                ssh_host_ed25519_key            sshd_config
    ssh_host_dsa_key.pub            ssh_host_ed25519_key.pub

**ssh_config** 配置客户端设置，**sshd_config** 配置守护进程。

此外，**sshd_program**（默认 **/usr/sbin/sshd**）与 **sshd_flags** 这两个 rc.conf(5) 选项可以提供更多层次的配置。

每个用户可以在 **~/.ssh/config** 中拥有个人配置文件。该文件可以配置各种客户端选项，也可以包含主机特定选项。使用以下配置文件，用户可以输入 **ssh shell**，等效于 **ssh -X user@shell.example.com**：

    Host shell
    Hostname shell.example.com
    Username user
    Protocol 2
    ForwardX11 yes

### 以 root 登录 {#以-root-登录}

如果尝试以 root 身份通过 SSH 登录，会得到以下错误。

    $ ssh root@172.16.50.62
    root at 172.16.50.62's password:
    Permission denied, please try again.

如果查看 DragonFly 系统的日志 **/var/log/auth.log**，会发现类似下面的一行：

    Oct 19 07:29:36 dfly-vmsrv sshd[17269]: Failed password for root from 172.16.2.0 port 56447 ssh2

即使输入了正确的 root 密码也是如此。

如果希望以 root 登录，请把 **/etc/ssh/sshd_config** 文件中的以下行：

    #PermitRootLogin prohibit-password

改为：

    PermitRootLogin yes

并重新加载 **sshd** 配置：

    # /etc/rc.d/sshd reload
    Reloading sshd config files.

现在可以以 root 登录：

    $ ssh root@172.16.50.62
    root at 172.16.50.62's password:
    Last login: Fri Jan 12 02:01:22 2018
    DragonFly v5.0.2-RELEASE (X86_64_GENERIC) #4: Sun Dec  3 17:42:25 EST 2017

    Welcome to DragonFly!

    #

现在在 **/var/log/auth.log** 中会发现类似下面的一行：

    Oct 19 07:30:32 dfly-vmsrv sshd[17894]: Accepted password for root from 172.16.2.0 port 56468 ssh2

#### 警告： {#警告}

不建议允许使用密码以 root 登录，尤其是当你的系统连接到互联网时，除非使用非常强的密码。你可能会成为[基于 SSH 密码的暴力破解攻击](http://en.wikipedia.org/wiki/Password_cracking)的受害者。如果遭遇此类攻击，可以在 **/var/log/auth.log** 文件中找到类似以下条目。

    Oct 18 18:54:54 cross sshd[9783]: Invalid user maryse from 218.248.26.6
    Oct 18 18:54:54 cross sshd[9781]: input_userauth_request: invalid user maryse
    Oct 18 18:54:54 cross sshd[9783]: Failed password for invalid user maryse from 218.248.26.6 port 34847 ssh2
    Oct 18 18:54:54 cross sshd[9781]: Received disconnect from 218.248.26.6: 11: Bye Bye
    Oct 18 18:54:55 cross sshd[27641]: Invalid user may from 218.248.26.6
    Oct 18 18:54:55 cross sshd[3450]: input_userauth_request: invalid user may
    Oct 18 18:54:55 cross sshd[27641]: Failed password for invalid user may from 218.248.26.6 port 34876 ssh2
    Oct 18 18:54:55 cross sshd[3450]: Received disconnect from 218.248.26.6: 11: Bye Bye
    Oct 18 18:54:56 cross sshd[8423]: Invalid user admin from 218.248.26.6
    Oct 18 18:54:56 cross sshd[3131]: input_userauth_request: invalid user admin
    Oct 18 18:54:56 cross sshd[8423]: Failed password for invalid user admin from 218.248.26.6 port 34905 ssh2
    Oct 18 18:54:56 cross sshd[3131]: Received disconnect from 218.248.26.6: 11: Bye Bye
    Oct 18 18:54:57 cross sshd[7373]: Invalid user admin from 218.248.26.6
    Oct 18 18:54:57 cross sshd[28059]: input_userauth_request: invalid user admin
    Oct 18 18:54:57 cross sshd[7373]: Failed password for invalid user admin from 218.248.26.6 port 34930 ssh2
    Oct 18 18:54:57 cross sshd[28059]: Received disconnect from 218.248.26.6: 11: Bye Bye
    Oct 18 18:54:58 cross sshd[12081]: Invalid user admin from 218.248.26.6
    Oct 18 18:54:58 cross sshd[22416]: input_userauth_request: invalid user admin
    Oct 18 18:54:58 cross sshd[12081]: Failed password for invalid user admin from 218.248.26.6 port 34958 ssh2
    Oct 18 18:54:58 cross sshd[22416]: Received disconnect from 218.248.26.6: 11: Bye Bye

### ssh-keygen {#ssh-keygen}

除了使用密码，还可以用 ssh-keygen(1) 生成 RSA 密钥来认证用户：

    $ ssh-keygen -t rsa1
    Initializing random number generator...
    Generating p:  .++ (distance 66)
    Generating q:  ..............................++ (distance 498)
    Computing the keys...
    Key generation complete.
    Enter file in which to save the key (/home/user/.ssh/identity):
    Enter passphrase:
    Enter the same passphrase again:
    Your identification has been saved in /home/user/.ssh/identity.
    ...

ssh-keygen(1) 会创建用于认证的公钥/私钥对。私钥存储在 `~/.ssh/identity`，公钥存储在 `~/.ssh/identity.pub`。公钥必须放入远程机器的 `~/.ssh/authorized_keys` 中，设置才能生效。

这样就能基于 RSA 认证而不是密码连接到远程机器。

**注意：** `-t rsa1` 选项会创建供 SSH 协议版本 1 使用的 RSA 密钥。如果要在 SSH 协议版本 2 中使用 RSA 密钥，必须使用 `ssh-keygen -t rsa` 命令。

如果在 ssh-keygen(1) 中使用口令，用户每次使用私钥时都会被提示输入密码。

也可以用 `ssh-keygen -t dsa` 命令创建用于同一目的的 SSH 协议版本 2 DSA 密钥。这会创建仅用于 SSH 协议版本 2 会话的公钥/私钥 DSA 密钥。公钥存储在 `~/.ssh/id_dsa.pub`，私钥在 `~/.ssh/id_dsa`。

DSA 公钥同样放入远程机器的 `~/.ssh/authorized_keys`。

ssh-agent(1) 与 ssh-add(1) 是用于管理多个带密码私钥的工具。

**警告：** 各种选项与文件可能因系统中的 **OpenSSH** 版本而异；为避免问题，应查阅 ssh-keygen(1) 手册页。

### SSH 隧道 {#ssh-隧道}

**OpenSSH** 能够创建隧道，把另一个协议封装在加密会话中。

以下命令告诉 ssh(1) 为 **telnet** 创建隧道：

    $ ssh -2 -N -f -L 5023:localhost:23 user@foo.example.com

`ssh` 命令使用以下选项：

- `-2`：强制 `ssh` 使用协议版本 2。（不要在与较旧的 SSH 服务器配合时使用）

- `-N`：表示不执行命令，仅建立隧道。如果省略，`ssh` 会启动普通会话。

- `-f`：强制 `ssh` 在后台运行。

- `-L`：按 `localport:remotehost:remoteport` 方式表示本地隧道。

- `user@foo.example.com`：远程 SSH 服务器。

SSH 隧道的工作原理是在 `localhost` 的指定端口上创建监听套接字，然后通过 SSH 连接把从本地主机/端口收到的任何连接转发到指定的远程主机与端口。

在示例中，`localhost` 的端口 `5023` 被转发到远程机器 `localhost` 的端口 `23`。由于 `23` 是 **telnet**，这会通过 SSH 隧道创建一个安全的 **telnet** 会话。

这可用于封装任意数量的不安全 TCP 协议，例如 SMTP、POP3、FTP 等。

**示例 10-1. 使用 SSH 为 SMTP 创建安全隧道**

    $ ssh -2 -N -f -L 5025:localhost:25 user@mailserver.example.com
    user@mailserver.example.com's password: *****
    $ telnet localhost 5025
    Trying 127.0.0.1...
    Connected to localhost.
    Escape character is '^]'.
    220 mailserver.example.com ESMTP

这可以与 ssh-keygen(1) 及附加用户账户配合，创建更无缝、省心的 SSH 隧道环境。密钥可以代替输入密码，隧道也可以由单独用户运行。

### 实用 SSH 隧道示例 {#实用-ssh-隧道示例}

#### 安全访问 POP3 服务器 {#安全访问-pop3-服务器}

在工作中，有一台接受外部连接的 SSH 服务器。同一办公网络中有一台运行 POP3 服务器的邮件服务器。你的家庭与办公室之间的网络或网络路径可能并不完全可信。因此，你需要以安全方式检查电子邮件。解决方案是创建到办公室 SSH 服务器的 SSH 连接，并隧道到邮件服务器：

    $ ssh -2 -N -f -L 2110:mail.example.com:110 user@ssh-server.example.com
    user@ssh-server.example.com's password: ******

隧道建立并运行后，可以把邮件客户端指向 `localhost` 的 2110 端口发送 POP3 请求。这里的连接会通过隧道安全转发到 `mail.example.com`。

#### 绕过严苛的防火墙 {#绕过严苛的防火墙}

一些网络管理员会施加极其严苛的防火墙规则，不仅过滤传入连接，也过滤传出连接。你可能只被允许在 22 与 80 端口上联系远程机器，用于 SSH 与网页浏览。

你可能希望访问另一项（也许与工作无关的）服务，例如用于流式播放音乐的 Ogg Vorbis 服务器。如果该 Ogg Vorbis 服务器在 22 或 80 以外的端口上流式传输，你将无法访问它。

解决方案是创建到防火墙外某台机器的 SSH 连接，并用它隧道到该 Ogg Vorbis 服务器。

    $ ssh -2 -N -f -L 8888:music.example.com:8000 user@unfirewalled-system.example.org
    user@unfirewalled-system.example.org's password: *******

现在可以把流媒体客户端指向 `localhost` 的 8888 端口，它会转发到 `music.example.com` 的 8000 端口，成功绕过防火墙。
