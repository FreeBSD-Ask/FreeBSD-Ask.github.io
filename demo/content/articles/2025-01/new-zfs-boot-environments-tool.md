+++
title = "新型 ZFS 启动环境工具"
template = "page.html"
weight = 18
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/new-zfs-boot-environments-tool.md"
nav_key = "articles/2025-01/new-zfs-boot-environments-tool"
edit_path = "2025-01/new-zfs-boot-environments-tool.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "在 FreeBSD 上以 lsblk(8) 风格列出块设备", path = "@/articles/2025-01/list-block-devices-on-freebsd-lsblk8-style.md" }
next = { title = "FreeBSD 企业级 1 PB 存储", path = "@/articles/2025-01/freebsd-enterprise-1-pb-storage.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "新型 ZFS 启动环境工具\n新型 ZFS 启动环境工具 { 新型 zfs 启动环境工具} New ZFS Boot Environments Tool 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 2018/08/24 大约一个月前，我有幸在 PBUG 做了一场关于 ZFS 启动环境 的演讲。演讲最后，我提到了 FreeBSD 上管理 ZFS 启动环境 的工具发展史。 Pawel Jakub Dawidek 也参加了 PBUG 3，他建议我尝试把 beadm 纳入 FreeBSD 基本系统。很多 beadm 用户也反复问过我：为什么 FreeBSD 基本系统里没有 beadm ？于是在 PBUG 3 结束后，我照这个想法做了：提交了一个新的 PR——Bug 230323 – Idea/Feature Request – include beadm in the base。令我惊喜的是，他们居然把新工具 bectl 内置到了 FreeBSD 基本系统！于是 ZFS 启动环境 工具家族又多了一员—— bectl 。 当然，我仍会维护并更新 beadm ，它仍可从 FreeBSD Ports 的 sysutils/beadm 获取。这个工具用 POSIX /bin/sh 编写，调试快，改动也方便。简而言之（TLDR）： bectl 就是用 C 语言实现的 beadm 。它刚并入 FreeBSD 基本系统，这意味着它会成为\n新型 ZFS 启动环境工具 {#新型-zfs-启动环境工具}\n对比 {#对比}\npwd\nls /\nexit\n更新 1 {#更新-1}\n更新 2 {#更新-2}\nalias beadm=bectl\nalias beadm bectl\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 新型 ZFS 启动环境工具 {#新型-zfs-启动环境工具}

- [New ZFS Boot Environments Tool](https://vermaden.wordpress.com/2018/08/24/new-zfs-boot-environments-tool/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 2018/08/24

大约一个月前，我有幸在 [**PBUG**](https://vermaden.wordpress.com/2018/07/30/zfs-boot-environments-at-pbug/) 做了一场关于 **ZFS 启动环境** 的演讲。演讲最后，我提到了 FreeBSD 上管理 **ZFS 启动环境** 的工具发展史。

![zfs-boot-environments-history.png](https://vermaden.wordpress.com/wp-content/uploads/2018/08/zfs-boot-environments-history.png?w=960)

Pawel Jakub Dawidek 也参加了 PBUG #3，他建议我尝试把 **beadm** 纳入 FreeBSD 基本系统。很多 **beadm** 用户也反复问过我：为什么 FreeBSD 基本系统里没有 **beadm**？于是在 PBUG #3 结束后，我照这个想法做了：提交了一个新的 PR——[Bug 230323 – Idea/Feature Request – include beadm in the base](https://bugs.freebsd.org/bugzilla/show_bug.cgi?id=230323)。令我惊喜的是，他们居然把新工具 **bectl** 内置到了 FreeBSD 基本系统！于是 **ZFS 启动环境** 工具家族又多了一员——**bectl**。

当然，我仍会维护并更新 **beadm**，它仍可从 FreeBSD Ports 的 [sysutils/beadm](https://freshports.org/sysutils/beadm) 获取。这个工具用 POSIX **/bin/sh** 编写，调试快，改动也方便。简而言之（TLDR）：**bectl** 就是用 C 语言实现的 **beadm**。它刚并入 FreeBSD 基本系统，这意味着它会成为 FreeBSD 12.0-RELEASE 的一部分。目前 12.0-ALPHA2 镜像里已经有 **bectl** 了。

## 对比 {#对比}

新的 **bectl** 还处在非常早期的阶段，目前（还）不能完全替代 **beadm**。下面简单对比一下 **bectl** 和 **beadm** 的用法说明。

```sh,label=sh
root@fbsd12:~ # beadm
usage:
  beadm activate 
  beadm create [-e nonActiveBe | -e beName@snapshot] 
  beadm create 
  beadm destroy [-F] 
  beadm list [-a] [-s] [-D] [-H]
  beadm rename  
  beadm mount  [mountpoint]
  beadm { umount | unmount } [-f] 
  beadm version
```

……再看新的 **bectl**。

```sh,label=sh
root@fbsd12:~ # bectl
missing command
usage:  bectl ( -h | -? | subcommand [args...] )
        bectl activate [-t] beName
        bectl create [-e nonActiveBe | -e beName@snapshot] beName
        bectl create beName@snapshot
        bectl destroy [-F] beName | beName@snapshot⟩
        bectl export sourceBe
        bectl import targetBe
        bectl jail [ -o key=value | -u key ]... bootenv
        bectl list [-a] [-D] [-H] [-s]
        bectl mount beName [mountpoint]
        bectl rename origBeName newBeName
        bectl { ujail | unjail } ⟨jailID | jailName | bootenv)
        bectl { umount | unmount } [-f] beName
```

例如，**bectl** 目前无法重命名正在使用（已挂载）的启动环境，而 **beadm** 可以。

```sh,label=sh
root@fbsd12:~ # bectl rename safe new
boot environment is already mounted
failed to rename bootenv safe to new
```

作为变通，可以用 **zfs rename -u ...** 命令重命名挂载在 **/** 上的 ZFS 数据集（**beadm** 底层做的正是这件事）。

```sh,label=sh
root@fbsd12:~ # bectl list
BE      Active Mountpoint Space Created
safe    NR     /          188K  2018-08-18 02:32
default -      -          427M  2018-08-18 02:26

root@fbsd12:~ # zfs list | grep safe
zroot/ROOT/safe      108K  6.85G   427M  /

root@fbsd12:~ # zfs rename -u zroot/ROOT/safe zroot/ROOT/new
```

之后它就会像平常一样以新名称出现在 **bectl** 中，如下所示：

```sh,label=sh
root@fbsd12:~ # bectl list
BE      Active Mountpoint Space Created
new     NR     /          188K  2018-08-18 02:32
default -      -          427M  2018-08-18 02:26
```

相比 **beadm**，**bectl** 一个很棒的新功能是：能在指定的启动环境里动态创建 FreeBSD Jail。

下面是 **bectl** 创建 FreeBSD Jail 的实际操作演示。

```sh,label=sh
root@fbsd12:~ # bectl list
BE      Active Mountpoint Space Created
new     NR     /          188K  2018-08-18 02:32
default -      -          427M  2018-08-18 02:26

root@fbsd12:~ # bectl jail default
# pwd
/
# ls /
.cshrc          bin             entropy         libexec         net             root            usr
.profile        boot            etc             media           proc            sbin            var
COPYRIGHT       dev             lib             mnt             rescue          tmp             zroot
# exit
root@fbsd12:~ # jls
   JID  IP Address      Hostname                      Path
     1                  default                       /tmp/be_mount.OnRc

root@fbsd12:~ # mount | grep default
zroot/ROOT/default on /tmp/be_mount.OnRc (zfs, local, noatime, nfsv4acls)

root@fbsd12:~ # bectl unjail default

root@fbsd12:~ # jls
   JID  IP Address      Hostname                      Path
```

如果你要从 **beadm** 转到 **bectl**，就得更加小心，因为 **bectl** 不会问你是否确认 :🙂:

例如，**beadm** 在销毁启动环境前会先问你是否确认，而 **bectl** 直接删除，屏幕上一点提示都没有。

```sh,label=sh
root@fbsd12:~ # bectl list
BE      Active Mountpoint Space Created
new     NR     /          188K  2018-08-18 02:32
default -      -          427M  2018-08-18 02:26

root@fbsd12:~ # beadm destroy safe
Are you sure you want to destroy 'safe'?
This action cannot be undone (y/[n]): n

root@fbsd12:~ # bectl destroy safe

root@fbsd12:~ # bectl list
BE      Active Mountpoint Space Created
new     NR     /          188K  2018-08-18 02:32
```

**bectl** 缺少的功能之一是 *Ansible* 插件支持。**beadm** 有 *Ansible* 插件；如果你要用这个配置管理工具，用 **bectl** 时就得退回**原生** *Ansible* 模块 :🙂:

好消息是 **beadm** 和 **bectl** 能在同一台主机上共存，不必二选一。日常任务（或 *Ansible* 模块）仍可用 **beadm**，而 **jail**/**unjail** 之类的功能则交给 **bectl**。

我认为 **bectl** 会逐步补齐所需的功能；把这样的工具纳入 FreeBSD 基本系统，无疑是件受欢迎的好事。

## 更新 1 {#更新-1}

[New ZFS Boot Environments Tool](https://vermaden.wordpress.com/2018/08/24/new-zfs-boot-environments-tool/) 一文被收录在 [BSD Now 262 – OpenBSD Surfacing](https://www.jupiterbroadcasting.com/127006/openbsd-surfacing-bsd-now-262/) 一期节目中。

感谢提及！

## 更新 2 {#更新-2}

终于，我有时间在更新的 FreeBSD-12.0-ALPHA6 里再次测试 **bectl**，看看有没有改进。

现在不带参数调用 **bectl**，它不会再提示缺少命令。

现在可以用 **bectl** 重命名当前正在使用的启动环境。

最后我注意到：退出 **bectl jail** 创建的 Jail 之后，它不会保持启用（运行）状态。这看似只是表面问题，却很重要。

最后，最简单的迁移办法就是建一个别名：

```sh,label=sh
# alias beadm=bectl
```

……或者用于 (T)CSH shell：

```sh,label=sh
# alias beadm bectl
```
