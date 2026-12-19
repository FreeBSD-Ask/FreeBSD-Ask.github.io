+++
title = "NetBSD 安装示例"
template = "page.html"
weight = 10
date = 2026-04-23T17:43:17+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/other-bsd/edit/main/fu-lu2/netbsd-an-zhuang-shi-li.md"
nav_key = "family/fu-lu2/netbsd-an-zhuang-shi-li"
edit_path = "fu-lu2/netbsd-an-zhuang-shi-li.md"
updated = "2026-04-23T17:43:17+08:00"
prev = { title = "NetBSD 项目概述", path = "@/family/fu-lu2/netbsd-xiang-mu-gai-shu.md" }
next = { title = "NetBSD 软件源与包管理器", path = "@/family/fu-lu2/netbsd-ruan-jian-yuan-yu-bao-guan-li-qi.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 150, 257]
critical_text = "NetBSD 安装示例\nNetBSD 安装示例 { netbsd 安装示例} 在概述 NetBSD 项目特性的基础上，本节以 NetBSD 10.1 版本为研究对象，系统介绍其在 x86 64 架构下的安装流程，包括系统配置及常见问题处理，为读者提供可复现的标准化安装实践指南。 下载 NetBSD { 下载 netbsd} NetBSD 官方提供了适用于不同硬件环境的安装镜像，用户可根据实际使用场景选择下载。常用下载链接如下： 光盘安装镜像（适用于虚拟光驱或物理光盘）： USB 安装镜像（适用于 U 盘启动）： 安装图解 { 安装图解} 以下示例演示了在 VMware Workstation Pro 17 虚拟化环境中使用 进行的 UEFI、GPT 分区表搭配 SATA 存储接口的安装过程，可参照以下步骤完成标准化安装。 警告 若在 VMware Workstation Pro 17 虚拟化环境中安装 ，需注意 NVMe 存储接口不受支持，可能导致系统卡住、无法卸载 DVD 或无法重启等问题。建议 CPU 核心数量不宜过多，经实验验证 4 个 CPU 核心可正常工作。 系统启动后，显示启动选择界面，按回车键启动系统。 按下回车键选择英文安装。 保持键盘布局为默认设置，然后按回车键。 选择安装到硬盘上，按回车键。 开始分区操作时，选择 并按回车键进入分区工具。 选择要安装 NetBSD 的硬盘。 选择使用 \nNetBSD 安装示例 {#netbsd-安装示例}\n下载 NetBSD {#下载-netbsd}\n安装图解 {#安装图解}\n故障排除与未竟事宜 {#故障排除与未竟事宜}\nBSD 家族导论\nOpenBSD 项目概述\nOpenBSD 系统安装\nOpenBSD 系统配置\nOpenBSD 包管理器\n桌面和其他软件\n在昉·星光 2 开发板（RISC-V）上安装 OpenBSD\n在树莓派上安装 OpenBSD\nNetBSD 项目概述\nNetBSD 安装示例\nNetBSD 软件源与包管理器\n桌面及中文软件配置\nDragonFly BSD 系统导论\nTwinCAT/BSD 系统导论\nFreeBSD 桌面发行版评述"
+++
# NetBSD 安装示例 {#netbsd-安装示例}

在概述 NetBSD 项目特性的基础上，本节以 NetBSD 10.1 版本为研究对象，系统介绍其在 x86_64 架构下的安装流程，包括系统配置及常见问题处理，为读者提供可复现的标准化安装实践指南。

## 下载 NetBSD {#下载-netbsd}

NetBSD 官方提供了适用于不同硬件环境的安装镜像，用户可根据实际使用场景选择下载。常用下载链接如下：

- 光盘安装镜像（适用于虚拟光驱或物理光盘）：[https://cdn.netbsd.org/pub/NetBSD/NetBSD-10.1/images/NetBSD-10.1-amd64.iso](https://cdn.netbsd.org/pub/NetBSD/NetBSD-10.1/images/NetBSD-10.1-amd64.iso)
- USB 安装镜像（适用于 U 盘启动）：[https://cdn.netbsd.org/pub/NetBSD/NetBSD-10.1/images/NetBSD-10.1-amd64-install.img.gz](https://cdn.netbsd.org/pub/NetBSD/NetBSD-10.1/images/NetBSD-10.1-amd64-install.img.gz)

## 安装图解 {#安装图解}

以下示例演示了在 VMware Workstation Pro 17 虚拟化环境中使用 `NetBSD-10.1-amd64.iso` 进行的 UEFI、GPT 分区表搭配 SATA 存储接口的安装过程，可参照以下步骤完成标准化安装。

> **警告**
>
> 若在 VMware Workstation Pro 17 虚拟化环境中安装 `NetBSD-10.1-amd64.iso`，需注意 NVMe 存储接口不受支持，可能导致系统卡住、无法卸载 DVD 或无法重启等问题。建议 CPU 核心数量不宜过多，经实验验证 4 个 CPU 核心可正常工作。

系统启动后，显示启动选择界面，按回车键启动系统。

![install NetBSD](../../assets/nb1.png)

按下回车键选择英文安装。

![install NetBSD](../../assets/nb2.png)

保持键盘布局为默认设置，然后按回车键。

![install NetBSD](../../assets/nb3.png)

选择安装到硬盘上，按回车键。

![install NetBSD](../../assets/nb4.png)

开始分区操作时，选择 `Yes` 并按回车键进入分区工具。

![install NetBSD](../../assets/nb5.png)

选择要安装 NetBSD 的硬盘。

![install NetBSD](../../assets/nb6.png)

选择使用 GPT 分区表。GPT 是现代 UEFI 启动方式的标准分区表格式，支持大于 2 TB 的磁盘和更多分区。

![install NetBSD](../../assets/nb7.png)

设置分区大小，按回车键。建议 EFI 分区设置为 200 MB-500 MB，根分区占用剩余空间。

![install NetBSD](../../assets/nb8.png)

确认分区大小设置，按回车键。

![install NetBSD](../../assets/nb9.png)

再次确认分区大小设置，按回车键。

![install NetBSD](../../assets/nb10.png)

确认写入分区信息到硬盘，选择 OK 后按回车键。此操作将清空磁盘数据，请确保已备份重要文件。

![install NetBSD](../../assets/nb11.png)

选择默认的完整安装（Full installation），然后按回车键。该选项将安装所有系统组件，适合大多数用户。

![install NetBSD](../../assets/nb12.png)

选择安装源，本示例选择 DVD，然后按回车键。

![install NetBSD](../../assets/nb13.png)

开始安装，等待安装完成。

![install NetBSD](../../assets/nb14.png)

按回车键继续。

![install NetBSD](../../assets/nb16.png)

设置 `root` 用户的密码。root 是系统管理员账户，拥有最高权限。

![install NetBSD](../../assets/nb17.png)

接下来将逐项进行系统配置。

> **警告**
>
> 以下界面显示的是默认设置，需根据实际情况进行修改，不建议直接使用默认值。

![install NetBSD](../../assets/nb17-2.png)

首先进行配置项 `a`：网络设置，选择要使用的网卡。

![install NetBSD](../../assets/nb18.png)

选择自动配置网络，通过 DHCP 自动获取 IP 地址。

![install NetBSD](../../assets/nb20.png)

确认网络自动配置设置。

![install NetBSD](../../assets/nb21.png)

输入系统主机名和 DNS 域名。主机名用于标识网络中的本机。

![install NetBSD](../../assets/nb22.png)

确认网络设置是否正确，然后选择 `Yes`。

![install NetBSD](../../assets/nb23.png)

确认网络配置，并将设置写入系统。

![install NetBSD](../../assets/nb24.png)

配置 `b` 时区，选择 `Asia`（亚洲）。

![install NetBSD](../../assets/nb25.png)

选择 `Asia/Shanghai`（北京时间）。

![install NetBSD](../../assets/nb26.png)

确认时区设置后，按回车键退出该界面（Exit）。

![install NetBSD](../../assets/nb27.png)

配置项 `e`：安装 `pkgin` 包管理器，直接按回车键继续。pkgin 是 NetBSD 的二进制包管理工具，能帮助用户轻松安装、更新和删除软件包。

![install NetBSD](../../assets/nb29.png)

开始安装。

![install NetBSD](../../assets/nb30.png)

安装完毕，按回车键退出界面。

![install NetBSD](../../assets/nb31.png)

配置项 `f`：安装 `pkgsrc` 包管理器，直接按回车键开始安装。pkgsrc 是 NetBSD 的源代码包管理框架。

![install NetBSD](../../assets/nb32.png)

等待安装完成。

![install NetBSD](../../assets/nb33.png)

配置项 `o`：添加普通用户。输入用户名后按回车键，再按回车键将用户加入 `wheel` 组。wheel 组成员可使用 sudo 或 su 提升权限。

![install NetBSD](../../assets/nb34.png)

选择普通用户的 Shell 类型。

![install NetBSD](../../assets/nb35.png)

为普通用户设置密码。

![install NetBSD](../../assets/nb36.png)

接下来配置各项系统服务参数：

- `g`：sshd 远程服务，用于安全远程登录
- `h`：打开时间同步，使用 NTP 协议同步系统时间
- `i`：开机校对时间，在启动时同步硬件时钟
- `j`：mDNS，用于局域网内设备发现
- `k`：xdm 图形界面，X 显示管理器
- `l`：磁盘加密模块，提供磁盘加密功能
- `m`：LVM（Logical Volume Manager，逻辑卷管理器），用于灵活管理磁盘空间
- `n`：软 RAID，提供软件磁盘阵列功能

请根据需要开启相应选项。

![install NetBSD](../../assets/nb37.png)

结束安装。

![install NetBSD](../../assets/nb38.png)

安装完成。

![install NetBSD](../../assets/nb38-1.png)

输入命令 `reboot` 重启系统。

![install NetBSD](../../assets/nb38-2.png)

系统启动成功。

![install NetBSD](../../assets/nb39.png)

系统启动成功后，会显示登录提示。输入用户名和密码登录系统：

![install NetBSD](../../assets/nb40.png)

登录后，若已选择安装图形界面，将显示初始 xdm 系统界面：

![install NetBSD](../../assets/nb41.png)

## 故障排除与未竟事宜 {#故障排除与未竟事宜}

在安装过程中可能会遇到一些问题，以下是相关的观察和说明。通过对照实验观察，使用 IDE 硬盘接口或较少的 CPU 核心配置时未出现类似问题，而当 CPU 核心数量设定为 16 时可能触发兼容性问题。建议在虚拟机设置中将 CPU 核心数量限制为 4 或 8 以确保稳定性。