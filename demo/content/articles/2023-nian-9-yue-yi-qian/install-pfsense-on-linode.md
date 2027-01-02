+++
title = "在 Linode 上安装 pfSense"
template = "page.html"
weight = 98
date = 2026-12-17T07:59:41+08:00
updated = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/install-pfsense-on-linode.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/install-pfsense-on-linode.md"
edit_path = "2023-nian-9-yue-yi-qian/install-pfsense-on-linode.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "聚集在开放领域工作的公益和慈善基金会", path = "@/articles/2023-nian-9-yue-yi-qian/convening-public-benefit-and-charitable-foundations-working-in-open-domains.md" }
next = { title = "将 FreeBSD 上的 Ansible 主机和客户机都安装在 Jail 中", path = "@/articles/2023-nian-9-yue-yi-qian/install_ansible_host_and_guests_on_freebsd_all_in_jails.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 在 Linode 上安装 pfSense {#在-linode-上安装-pfsense}

- 原文链接：<https://github.com/possnfiffer/bsd-pw/blob/gh-pages/docs/Install_pfSense_on_Linode.md>
- 作者：Roller Angel
- 译者：罗胜 (superluosheng)
- 校对整理：ykla【】部分为 ykla 注解。

【Linode】一个 VPS 提供商

【pfSense】一个基于 FreeBSD 的开源防火墙/路由器

使用 <https://manager.linode.com/> 上的旧界面，在你的首选数据中心创建 Linode。新界面怎么操作，我也不确定。就本教程而言，我们建议关闭 Lassie，以免看门狗在你没有输入时尝试重启 Linode。在 Linode 管理器“设置”选项卡的“关机看门狗”（Shutdown Watchdog）下可以禁用 Lassie。

创建两个磁盘镜像，都应为 RAW 格式。

```
第一个是 1024MB 大小的镜像，标记为 Installer。
第二个使用 Linode 的剩余空间。标记为 pfSense。
```

用以下设置创建两个配置文件（profile）。每个配置文件里，都要禁用“文件系统/引导助手”（Filesystem/Boot Helpers）下的所有选项。

Installer 配置文件：

```
Label: Installer
Kernel: Direct Disk
/dev/sda: pfSense disk image.
/dev/sdb: Installer disk image.
root / boot device: Standard /dev/sdb
```

Boot 配置文件：

```
Label: pfSense
Kernel: Direct Disk
/dev/sda: pfSense disk image.
root / boot device: Standard /dev/sda
```

把安装盘挂载到 `/dev/sda`，启动进入救援模式（Rescue Mode），然后在 Linode 管理器的“远程访问”选项卡中通过 SSH 用 Lish 访问你的 Linode。

```
curl -O -k https://nyifiles.pfsense.org/mirror/downloads/pfSense-CE-memstick-2.4.4-RELEASE-amd64.img.gz
gunzip -c pfSense-CE-memstick-2.4.4-RELEASE-amd64.img.gz | dd of=/dev/sda bs=512k
```

命令完成后，重启进入 Installer 配置文件。

转到 Linode 管理器中的“远程访问”选项卡。用 Glish 访问你的 Linode，开始安装。注意，必须使用 Glish 才能完成 pfSense 的安装。

## 安装 pfSense {#安装-pfsense}

---

Install（安装）——Continue（继续）——ZFS——Stripe of da0（da0 条带）——Proceed with installation（继续安装）

最后确认修改时选 Yes：

```
vi /boot/loader.conf
```

添加以下配置：

```
boot_multicons="YES"
boot_serial="YES"
comconsole_speed="115200"
console="comconsole,vidconsole"
```

退出 Glish，回到 Linode 管理器，重启进入 pfSense 配置文件。

打开 lish：在“VLAN 设置”处回答 n；把 vtnet0 设为广域网（WAN）；其余一路回车，直到看到“启动完成”（Bootup complete）。关闭该列表，打开 Glish，在控制台输入 13 更新一下，再输入 Y 确认。
——本文仍在完善中。
