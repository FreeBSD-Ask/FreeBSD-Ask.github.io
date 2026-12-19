+++
title = "译者说明"
template = "page.html"
weight = 2
date = 2026-12-19T05:04:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-guide/edit/main/yi-zhe-shuo-ming.md"
nav_key = "netbsd-guide/yi-zhe-shuo-ming"
edit_path = "yi-zhe-shuo-ming.md"
updated = "2026-12-19T05:04:21+08:00"
prev = { title = "NetBSD 指南", path = "@/netbsd-guide/_index.md" }
next = { title = "编辑日志", path = "@/netbsd-guide/CHANGELOG.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "译者说明\n译者说明 { 译者说明} 译本定位 { 译本定位} 本书是 The NetBSD Guide 的非官方中文译本，面向熟悉 Unix 的开发者、系统管理员与高级用户。译文以英文 CVS 源为唯一基准，不参考未经核实的既有中文译本。 术语翻译对照表 { 术语翻译对照表} 本表是全书术语的唯一依据。新增术语先登记后使用；同一概念同一译名；命令、路径、代码、缩写与专有子系统名保留英文。 英语 译名 说明 account 账户 不用“帐号” ACPI ACPI 保留英文 acronym 首字母缩写 adapter 适配器 address 地址 alias 别名 application 应用程序 argument 参数 命令行参数 authentication 认证 authorization 授权 backup 备份 backup host 备用主机 CARP 语境 base system 基本系统 不用“基础系统” binary package 二进制软件包 Bluetooth 蓝牙 boot 引导 不用“启动”指代 boot boot block 引导块 boot loader 引导加载程序 boot sector 引导扇区 bridge 网桥 build 构建 编译与链接的整体过程 CARP CARP 保留英文 CCD CCD 保留英文 CGD CGD 保留英文 checksum 校验\n译者说明 {#译者说明}\n译本定位 {#译本定位}\n术语翻译对照表 {#术语翻译对照表}\n排版与用语约定 {#排版与用语约定}\nNetBSD 指南\n译者说明\n编辑日志\n目录\n本指南的目的\n第一部分：关于 NetBSD\n第 1 章 NetBSD 是什么？\n1.1. NetBSD 的历史\n1.2. NetBSD 的特性\n1.3. 支持的平台\n1.4. NetBSD 的目标用户\n1.5. NetBSD 的应用程序\n1.6. 如何获取 NetBSD\n第二部分：系统安装及相关问题\n第 2 章 安装 NetBSD：前期考虑与准备\n2.1. 前期考虑\n2.2. 安装准备\n2.3. 检查清单\n第 3 章 安装示例\n3.1. 简介"
+++
# 译者说明 {#译者说明}

## 译本定位 {#译本定位}

本书是 The NetBSD Guide 的非官方中文译本，面向熟悉 Unix 的开发者、系统管理员与高级用户。译文以英文 CVS 源为唯一基准，不参考未经核实的既有中文译本。

## 术语翻译对照表 {#术语翻译对照表}

本表是全书术语的唯一依据。新增术语先登记后使用；同一概念同一译名；命令、路径、代码、缩写与专有子系统名保留英文。

| 英语 | 译名 | 说明 |
| :---: | :---: | :---: |
| account | 账户 | 不用“帐号” |
| ACPI | ACPI | 保留英文 |
| acronym | 首字母缩写 | |
| adapter | 适配器 | |
| address | 地址 | |
| alias | 别名 | |
| application | 应用程序 | |
| argument | 参数 | 命令行参数 |
| authentication | 认证 | |
| authorization | 授权 | |
| backup | 备份 | |
| backup host | 备用主机 | CARP 语境 |
| base system | 基本系统 | 不用“基础系统” |
| binary package | 二进制软件包 | |
| Bluetooth | 蓝牙 | |
| boot | 引导 | 不用“启动”指代 boot |
| boot block | 引导块 | |
| boot loader | 引导加载程序 | |
| boot sector | 引导扇区 | |
| bridge | 网桥 | |
| build | 构建 | 编译与链接的整体过程 |
| CARP | CARP | 保留英文 |
| CCD | CCD | 保留英文 |
| CGD | CGD | 保留英文 |
| checksum | 校验和 | |
| command | 命令 | |
| compile | 编译 | |
| configuration | 配置 | |
| configuration file | 配置文件 | |
| console | 控制台 | |
| controller | 控制器 | |
| cross-compile | 交叉编译 | |
| CVS | 并发版本系统 | 保留英文，首现注中文 |
| daemon | 守护进程 | |
| debug | 调试 | |
| desktop | 桌面 | |
| device | 设备 | |
| device driver | 设备驱动程序 | |
| device node | 设备节点 | |
| DHCP | DHCP | 保留英文 |
| diff | 差异 | |
| directory | 目录 | |
| disklabel | disklabel | 保留英文；首现可注“磁盘标签” |
| distribution sets | 发行套件 | |
| DNS | DNS | 保留英文；中文说明用“域名系统” |
| authoritative | 权威 | DNS 语境 |
| driver | 驱动程序 | |
| forwarder | 转发器 | DNS 语境 |
| iterative query | 迭代查询 | DNS 语境 |
| name server | 名称服务器 | |
| recursive query | 递归查询 | DNS 语境 |
| referral | 委派 | DNS 语境；与 delegation 同义 |
| resource record | 资源记录 | DNS 语境，首现可注 RR |
| root name server | 根名称服务器 | DNS 语境 |
| zone | 区 | DNS 语境，不用“区域” |
| emulator | 模拟器 | |
| encryption | 加密 | |
| environment variable | 环境变量 | |
| file | 文件 | |
| file system | 文件系统 | |
| fingerprint | 指纹 | |
| firewall | 防火墙 | |
| firmware | 固件 | |
| floppy | 软盘 | |
| font | 字体 | |
| frame | 帧 | |
| gateway | 网关 | |
| GPT | GPT | 保留英文 |
| group | 组 | 用户组 |
| guest | 客户机 | 虚拟化语境 |
| hard link | 硬链接 | |
| hash | 哈希 | |
| host | 主机 | 虚拟化语境 |
| hostname | 主机名 | |
| hypervisor | 虚拟机监控程序 | |
| inetd | inetd | 保留英文 |
| inode | 索引节点 | |
| install | 安装 | |
| installation media | 安装介质 | |
| interface | 接口 | |
| interrupt | 中断 | |
| Intel HD Audio | Intel HD Audio | 保留英文 |
| journaling | 日志式 | |
| kernel | 内核 | |
| kernel module | 内核模块 | |
| key | 密钥 | |
| keyboard | 键盘 | |
| link | 链接 | |
| live image | 预装镜像 | 首次出现写作“预装（live）镜像” |
| login | 登录 | |
| logout | 注销 | |
| LFS | 日志式文件系统 | |
| LVM | LVM | 保留英文 |
| LV | LV | 逻辑卷，保留英文 |
| PE | PE | 物理盘区，保留英文 |
| PV | PV | 物理卷，保留英文 |
| PAM | PAM | 保留英文 |
| PAM module | PAM 模块 | |
| policy | 策略 | PAM 语境 |
| token | 令牌 | PAM 语境 |
| VG | VG | 卷组，保留英文 |
| MAC address | MAC 地址 | |
| manual page | 手册页 | |
| master host | 主用主机 | CARP 语境 |
| MBR | MBR | 保留英文 |
| merge | 合并 | |
| mixer | 混音器 | |
| mount | 挂载 | |
| mouse | 鼠标 | |
| NAT | NAT | 保留英文 |
| netmask | 网络掩码 | |
| network | 网络 | |
| NFS | NFS | 保留英文 |
| NPF | NPF | 保留英文 |
| operating system | 操作系统 | |
| option | 选项 | |
| package | 软件包 | |
| packet | 数据包 | |
| parameter | 参数 | |
| partition | 分区 | |
| passphrase | 通行短语 | |
| password | 密码 | |
| patch | 补丁 | |
| permission | 权限 | |
| pkgsrc | pkgsrc | 保留英文 |
| platform | 平台 | |
| port | 端口 | 网络端口；BSD port 语境另注 |
| power management | 电源管理 | |
| PPP | PPP | 保留英文 |
| PPPoE | PPPoE | 保留英文 |
| printer | 打印机 | |
| prompt | 提示符 | |
| protocol | 协议 | |
| quota | 配额 | |
| RAID | RAID | 保留英文 |
| rc.d | rc.d | 保留英文 |
| release | 发行版 | |
| removable media | 可移动介质 | |
| repository | 存储库 | 不用“仓库” |
| resolution | 分辨率 | |
| root | root | 保留英文；超级用户语境 |
| router | 路由器 | |
| script | 脚本 | |
| SCSI | SCSI | 保留英文 |
| serial console | 串行控制台 | |
| service | 服务 | |
| shell | shell | 保留英文 |
| scrollback | 向上滚动 | 控制台历史回看 |
| signature | 签名 | |
| snapshot | 快照 | |
| socket | 套接字 | |
| source | 源码 | |
| source tree | 源码树 | |
| spool area | 邮件暂存区 | 邮件语境；打印语境用“后台打印” |
| spooler | 后台打印程序 | |
| subnet | 子网 | |
| subnet mask | 子网掩码 | 与 netmask 的“网络掩码”区分 |
| superuser | 超级用户 | |
| suspend | 挂起 | |
| swap | 交换空间 | |
| symbolic link | 符号链接 | |
| sysctl | sysctl | 保留英文 |
| sysinst | sysinst | 保留英文 |
| terminal | 终端 | |
| terminal emulator | 终端模拟器 | |
| toolchain | 工具链 | |
| tunnel | 隧道 | |
| unmount | 卸载 | 文件系统语境 |
| upgrade | 升级 | |
| userland | 用户空间 | |
| variable | 变量 | |
| virtual machine | 虚拟机 | |
| virtual memory | 虚拟内存 | |
| virtualization | 虚拟化 | |
| VLAN | VLAN | 保留英文 |
| window manager | 窗口管理器 | |
| wireless | 无线 | |
| wscons | wscons | 保留英文 |
| X Window System | X 窗口系统 | 首现保留英文全称 |

## 排版与用语约定 {#排版与用语约定}

- 第二人称用“你”，不用“您”。
- 中文弯引号 “”，禁止直角引号与英文直引号。
- 中文与英文、数字之间加半角空格。
- 命令、路径、配置项、代码用反引号。
- 手册页首次出现写为链接 `[foo(8)](https://man.netbsd.org/foo.8)`，同文件后续只写 `foo(8)`。
- 源文错误、歧义与文化背景以脚注式译者注标注。
