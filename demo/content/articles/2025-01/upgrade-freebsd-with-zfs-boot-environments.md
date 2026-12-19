+++
title = "使用 ZFS 启动环境更新 FreeBSD"
template = "page.html"
weight = 13
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/upgrade-freebsd-with-zfs-boot-environments.md"
nav_key = "articles/2025-01/upgrade-freebsd-with-zfs-boot-environments"
edit_path = "2025-01/upgrade-freebsd-with-zfs-boot-environments.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "ZFS 启动环境详解", path = "@/articles/2025-01/zfs-boot-environments-explained.md" }
next = { title = "Realtek RTL8188CUS – USB 802.11n 无线网卡评测", path = "@/articles/2025-01/realtek-usb-wifi-review.md" }
font_preload = [5, 6, 8, 9, 13, 15, 27, 28, 29, 30, 257]
critical_text = "使用 ZFS 启动环境更新 FreeBSD\n使用 ZFS 启动环境更新 FreeBSD { 使用 zfs 启动环境更新 freebsd} Upgrade FreeBSD with ZFS Boot Environments 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 发布时间：2021/02/23 我以强烈支持 ZFS 启动环境 而闻名……而这并非没有理由。支持的理由我已说过多次，大部分（也许是全部）都浓缩在我关于此事的演示里： FreeBSD 13.0 RELEASE 看起来非常有希望。在许多测试中，它的速度几乎是 12.2 RELEASE 的两倍。哎呀！ 详细测试见 phoronix.com。我已装有 12.2 RELEASE，想试试 13.0 BETA ，看看我关心的功能（比如正常工作的挂起/恢复）在新版本里是否真如宣传的那样好用。这正好是 ZFS Boot Environments 能完美胜任的任务。 下面的示例会新建一个 ZFS 启动环境 ，克隆当前的 12.2 RELEASE 系统，然后在该 BE 中升级到 13.0 BETA3……这样一来只需重启一次，而典型的 freebsd update(8) 升级流程要重启三次。 以下假设你已安装带 ZFS 的 FreeBSD 12.2 RELEASE（FreeBSD 默认的 ZFS 安装方式），且系统以 UEFI 或 UEFI+BIOS 模式安装。所需步骤如下。 这套流程里我\n使用 ZFS 启动环境更新 FreeBSD {#使用-zfs-启动环境更新-freebsd}\n更新 1 – 如果一切顺利 {#更新-1-–-如果一切顺利}\n更新 2 – 如果出现问题 {#更新-2-–-如果出现问题}\ndd if=FreeBSD-13.0-BETA3-amd64-memstick.img of=/dev/da0 bs=1M status=progress\n更新 3 – 使用新版本 beadm(8) 更快升级 {#更新-3-–-使用新版本-beadm-8-更快升级}\nfetch -o /usr/local/sbin/beadm https://raw.githubusercontent.com/vermaden/beadm\nbeadm create 13.1-RC6\nbeadm chroot 13.1-RC6\nbeadm activate 13.1-RC6\nreboot\nbeadm create 13.1-RC6\nbeadm chroot 13.1-RC6\nbeadm activate 13.1-RC6\nreboot\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 使用 ZFS 启动环境更新 FreeBSD {#使用-zfs-启动环境更新-freebsd}

- [Upgrade FreeBSD with ZFS Boot Environments](https://vermaden.wordpress.com/2021/02/23/upgrade-freebsd-with-zfs-boot-environments/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 发布时间：2021/02/23


我以强烈支持 **ZFS 启动环境** 而闻名……而这并非没有理由。支持的理由我已说过多次，大部分（也许是全部）都浓缩在我关于此事的演示里：[https://is.gd/BECTL](https://is.gd/BECTL)。即将发布的 FreeBSD 13.0-RELEASE 看起来非常有希望。在许多测试中，它的速度几乎是 12.2-RELEASE 的两倍。哎呀！
![](https://vermaden.wordpress.com/wp-content/uploads/2021/02/phoronix-mean.png?w=960)

详细测试见 [phoronix.com](https://www.phoronix.com/scan.php?page=article&item=freebsd-13-beta1)。我已装有 12.2-RELEASE，想试试 13.0-BETA*，看看我关心的功能（比如正常工作的挂起/恢复）在新版本里是否真如宣传的那样好用。这正好是 *ZFS Boot Environments* 能完美胜任的任务。

下面的示例会新建一个 **ZFS 启动环境**，克隆当前的 12.2-RELEASE 系统，然后在该 BE 中升级到 13.0-BETA3……这样一来只需重启一次，而典型的 **freebsd-update(8)** 升级流程要重启三次。

以下假设你已安装带 ZFS 的 FreeBSD 12.2-RELEASE（FreeBSD 默认的 ZFS 安装方式），且系统以 UEFI 或 UEFI+BIOS 模式安装。所需步骤如下。

```sh,label=sh
(host) # beadm create 13                        # 创建新的 '13' ZFS Boot Environment
       Created successfully
(host) # beadm mount 13 /var/tmp/BE-13          # 将新的 '13' BE 挂载到某个目录
       Mounted successfully on '/var/tmp/BE-13'
(host) # chroot /var/tmp/BE-13                  # 切换到该目录的 chroot(8) 环境
  (BE) # mount -t devfs devfs /dev              # 在该 BE 中挂载 devfs(8)
  (BE) # rm -rf /var/db/freebsd-update          # 删除任何旧补丁
  (BE) # mkdir /var/db/freebsd-update           # 为补丁创建新的目录
  (BE) # freebsd-update upgrade -r 13.0-BETA3   # 获取升级所需的补丁
  (BE) # freebsd-update install                 # 安装内核及内核模块
  (BE) # freebsd-update install                 # 安装用户空间程序/二进制文件/库
  (BE) # pkg upgrade                            # 使用 pkg(8) 升级所有软件包
  (BE) # freebsd-update install                 # 移除旧的库和文件
  (BE) # exit                                   # 退出 chroot(8) 环境
(host) # umount /var/tmp/BE-13/dev              # 卸载该 BE 中的 devfs(8)
(host) # beadm activate 13                      # 激活新的 '13' BE
       Activated successfully
```

这套流程里我用的是 [**sysutils/beadm**](https://github.com/vermaden/beadm)，你也可以改用 FreeBSD 基础系统自带的 **bectl(8)**。

另外还要更新新的 FreeBSD **loader(8)**，这种方式下它才会被更新。这一点多谢 [@JeffSipek](https://twitter.com/JeffSipek) 指点。

我的系统里，FreeBSD 装在 **ada1** 设备上。

```sh,label=sh
(host) # gpart show -p ada1 | grep efi                # 查找 UEFI msdosfs(5) 分区
               40     409600  ada1p1  efi  (200M)     # <-- 就是这一项
(host) # mount_msdosfs /dev/ada1p1 /mnt               # 将其挂载到 /mnt 下
(host) # find /mnt                                    # 显示其内容
       /mnt
       /mnt/efi
       /mnt/efi/boot
       /mnt/efi/boot/bootx64.efi                      # 更新 bootx64.efi 文件
(host) # cp /boot/boot1.efi /mnt/efi/boot/bootx64.efi # 从 /boot/boot1.efi 文件复制
(host) # umount /mnt                                  # 卸载 /mnt 文件系统
```

少数情况下你会挂不上 **efi** 分区，用 **fsck(8)** 也无济于事。

有用户遇到的典型错误如下：

```sh,label=sh
(host) # mount_msdosfs /dev/ada1p1 /mnt # 尝试挂载 EFI 分区时出错
       mount_msdosfs: /dev/ada1p1: Invalid argument

(host) # fsck_msdosfs -y /dev/ada1p1    # 尝试对该分区执行 fsck(8) 时出错
       ** /dev/ada1p1
       Invalid signature in boot block: 0b6a
```

遇到这个问题，先把当前的 **efi** 分区备份，例如备份到 **/BACKUP.ada1p1** 文件。


```sh,label=sh
(host) # dd < /dev/ada1p1 > /BACKUP.ada1p1 bs=1m
```

现在从头创建全新的 **efi** 分区。

```sh,label=sh
(host) # newfs_msdos -F 32 -c 1 /dev/ada0p1            # 创建新的 FAT32 分区
(host) # mount_msdosfs /dev/ada0p1 /mnt                # 挂载到 /mnt 下
(host) # mkdir -p /mnt/efi/boot                        # 创建所需目录
(host) # cp /boot/loader.efi /mnt/efi/boot/bootx64.efi # 从 /boot/loader.efi 复制文件
(host) # umount /mnt                                   # 卸载 /mnt 文件系统
```

现在你应该就有了“可用”的新 **efi** 分区。

最后，用 **reboot(8)** 进入新的 13.0-BETA3 系统。

```sh,label=sh
(host) # reboot
```

如果新的引导加载程序无法加载你的新 FreeBSD，也可以改把 **/boot/boot1.efi**（而非 **/boot/loader.efi**）复制到 **/mnt/efi/boot/bootx64.efi**。

请记住：如果从 **geli(8)** 加密系统启动，就必须用 **/boot/loader.efi**；换成 **/boot/boot1.efi** 将无法启动。

完成。

现在你应该能看到全新的 FreeBSD **loader(8)** 了：🙂

![](https://vermaden.wordpress.com/wp-content/uploads/2021/02/fancy-loader.png?w=960)

现在可以享受最新的 FreeBSD 13.0-BETA3 了。

同样的步骤也适用于即将发布的 FreeBSD 13.0-RC*（RC1/RC2/RC3）的更新；FreeBSD 13.0-RELEASE 最终希望于 2021 年 3 月发布。

## 更新 1 – 如果一切顺利 {#更新-1-–-如果一切顺利}

你现在拥有最先进的 FreeBSD 系统，运行速度应该比 12.2-RELEASE 更快；同时旧的 12.2-RELEASE Boot Environment 仍然保留，万一 13.0 出问题可以回退。

我的系统里看起来是这样：

```sh,label=sh
(host) # beadm list
       BE   Active Mountpoint Space Created
       12.2 -      -           6.5G 2021-02-12 10:15
       13   NR     /          18.8G 2021-02-13 11:32
```

**Space** 列有点容易误导，因为它会把快照占用的空间也计算在内。要看每个 Boot Environment 实际占用的空间，请加 **-D** 选项，这样各个 Boot Environment 的空间信息就分开显示了。

```sh,label=sh
(host) # beadm list -D
       BE   Active Mountpoint  Space Created
       12.2 -      -            9.8G 2021-02-12 10:15
       13   NR     /            9.6G 2021-02-13 11:32
```

我会暂时保留 12.2-RELEASE Boot Environment，也许会在 13.0-RELEASE 发布一个月左右后删除。不过，如果你已测试过所有需要的功能，发现 13.0 能满足需求（不亚于 12.2-RELEASE），就可以用下面的命令删除旧的 Boot Environment。

```sh,label=sh
(host) # beadm destroy 12.2
```

## 更新 2 – 如果出现问题 {#更新-2-–-如果出现问题}

一般来说，如果名为“**13**”的新 BE 无法启动（或启动时挂起），只要选择升级前用的旧 Boot Environment，也就是含 12.2-RELEASE 的那个即可。

这样你就可以回到升级前可正常工作的系统。

如果这样也不行（或者引导加载程序已损坏），就下载 [FreeBSD-13.0-BETA3-amd64-memstick.img](http://ftp.freebsd.org/pub/FreeBSD/releases/ISO-IMAGES/13.0/FreeBSD-13.0-BETA3-amd64-memstick.img) 镜像，用 **dd(8)** 写入 U 盘。

```sh,label=sh
# dd if=FreeBSD-13.0-BETA3-amd64-memstick.img of=/dev/da0 bs=1M status=progress
```

现在你有了 FreeBSD 13.0-BETA3 的 U 盘，可以从它启动并修复安装。启动后选择 **LiveCD**，在 **login:** 提示符下输入 **root**，按 **[ENTER]** 跳过密码。

接下来能做什么取决于具体的损坏情况，我无法一一预料各种错误和修复办法。如果升级过程中遇到问题，请用你方便的方式联系我，我们一起解决。

## 更新 3 – 使用新版本 beadm(8) 更快升级 {#更新-3-–-使用新版本-beadm-8-更快升级}

今天（2022/05/06）我发布了新版 **beadm(8)** 1.3.5，新增 **chroot(8)** 功能。它已提交到 FreeBSD Ports 树的 [263805](https://bugs.freebsd.org/bugzilla/show_bug.cgi?id=263805) PR，预计很快就能拿到软件包。

你也可以直接这样更新 **beadm(8)**：

```sh,label=sh
# fetch -o /usr/local/sbin/beadm https://raw.githubusercontent.com/vermaden/beadm
```

下面说更快的升级流程。具体命令取决于你用的 shell。

- **ZSH / CSH**

```sh,label=sh
# beadm create 13.1-RC6
# beadm chroot 13.1-RC6
BE # zsh || csh
BE # yes | freebsd-update upgrade -r 13.1-RC6
BE # 重复执行 3 次 freebsd-update install
BE # exit
# beadm activate 13.1-RC6
# reboot
```

- **SH / BASH / FISH / KSH**

```sh,label=sh
# beadm create 13.1-RC6
# beadm chroot 13.1-RC6
BE # sh || bash || fish || ksh
BE # yes | freebsd-update upgrade -r 13.1-RC6
BE # seq 3 | xargs -I- freebsd-update install
BE # exit
# beadm activate 13.1-RC6
# reboot
```

祝升级顺利 :🙂:
