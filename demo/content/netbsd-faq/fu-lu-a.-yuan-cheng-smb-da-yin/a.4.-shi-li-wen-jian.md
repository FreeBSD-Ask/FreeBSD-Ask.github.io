+++
title = "A.4.示例文件"
template = "page.html"
weight = 34
date = 2026-12-15T21:51:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/edit/main/fu-lu-a.-yuan-cheng-smb-da-yin/a.4.-shi-li-wen-jian.md"
nav_key = "netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.4.-shi-li-wen-jian"
edit_path = "fu-lu-a.-yuan-cheng-smb-da-yin/a.4.-shi-li-wen-jian.md"
updated = "2026-12-15T21:51:44+08:00"
prev = { title = "A.3.使用 Samba 设置远程打印", path = "@/netbsd-faq/fu-lu-a.-yuan-cheng-smb-da-yin/a.3.-shi-yong-samba-she-zhi-yuan-cheng-da-yin.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "A.4.示例文件\nA.4.示例文件 { a 4 示例文件} 源文档随附三个示例文件，原样归档于本仓库的 shi li/ 目录： 文件 用途 smbprint 供 printcap 调用的输入过滤器脚本，通过 smbclient 把打印任务送往 SMB 服务 printcap printcap 条目示例，含各字段说明 config 每台打印机的配置文件示例 printcap 条目 { printcap 条目} 示例条目同时定义了 “lp”、“lufer” 与 “hplj4” 三个名称，其中 “lp” 使其成为 lpd 的默认打印机： 各字段含义如下（每增加一台打印机，需改动 sd、if 与 af）： 字段 含义 最大文件大小，0 表示不限制。 抑制打印任务标题页（burst page）。 输出设备。实际输出全部由 smbprint 在记账脚本被调用时完成（记账脚本会收到输出副本），因此指向 /dev/null。 假脱机目录。须确保该目录存在；原作者将其设为 root:wheel、权限 755，工作正常，普通用户无需可写。 按 printcap(5) 的说法是“执行记账的文本过滤器”。此处借用该机制，用记账脚本把文件送往打印机（smbprint 调用 Samba 的 smbclient）。 记账文件。该字段另有用途：af 作为命令行参数传给 if（smbprint），脚本据此定位该打印机的配置文件，把 \nA.4.示例文件 {#a-4-示例文件}\nprintcap 条目 {#printcap-条目}\n配置文件 {#配置文件}\nsmbprint 脚本 {#smbprint-脚本}\nNetBSD 文档：其他常见问题与操作指南\n编辑日志\n目录\n1.1.受支持设备列表\n1.2.图形加速\n1.3.配置 WiFi\n1.4.虚拟机\n2.1.添加用户\n2.2.选择 shell\n2.3.向 PATH 添加内容\n2.4.为所有用户设置\n3.1.NetBSD 上的软件包管理\n3.2.使用 pkgin 安装二进制软件包\n3.3.进阶：获取 pkgsrc 并从源码构建软件包\n4.1.管理服务\n4.2.开机启动服务\n4.3.运行周期性任务\n5.1.可用的文本编辑器\n5.2.修改 /etc/motd\n6.1.查看磁盘设备名"
+++
# A.4.示例文件 {#a-4-示例文件}

源文档随附三个示例文件，原样归档于本仓库的 **shi-li/** 目录：

| 文件 | 用途 |
|:---:|:---:|
| [smbprint](https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/blob/main/fu-lu-a.-yuan-cheng-smb-da-yin/shi-li/smbprint) | 供 printcap 调用的输入过滤器脚本，通过 smbclient 把打印任务送往 SMB 服务 |
| [printcap](https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/blob/main/fu-lu-a.-yuan-cheng-smb-da-yin/shi-li/printcap) | printcap 条目示例，含各字段说明 |
| [config](https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/blob/main/fu-lu-a.-yuan-cheng-smb-da-yin/shi-li/config) | 每台打印机的配置文件示例 |

## printcap 条目 {#printcap-条目}

示例条目同时定义了 “lp”、“lufer” 与 “hplj4” 三个名称，其中 “lp” 使其成为 lpd 的默认打印机：

```ini,label=ini
lp|lufer|hplj4:\
        :mx#0:sh:lp=/dev/null:sd=/var/spool/lpd/lufer:\
        :af=/etc/lpd/lufer/acct:if=/usr/local/bin/smbprint:
```

各字段含义如下（每增加一台打印机，需改动 sd、if 与 af）：

| 字段 | 含义 |
|:---:|:---:|
| `mx#0` | 最大文件大小，0 表示不限制。 |
| `sh` | 抑制打印任务标题页（burst page）。 |
| `lp=/dev/null` | 输出设备。实际输出全部由 smbprint 在记账脚本被调用时完成（记账脚本会收到输出副本），因此指向 /dev/null。 |
| `sd=/var/spool/lpd/lufer` | 假脱机目录。须确保该目录存在；原作者将其设为 root:wheel、权限 755，工作正常，普通用户无需可写。 |
| `if=/usr/local/bin/smbprint` | 按 printcap(5) 的说法是“执行记账的文本过滤器”。此处借用该机制，用记账脚本把文件送往打印机（smbprint 调用 Samba 的 smbclient）。 |
| `af=/etc/lpd/lufer/acct` | 记账文件。该字段另有用途：af 作为命令行参数传给 if（smbprint），脚本据此定位该打印机的配置文件，把 “acct” 换成 “config”，即 **/etc/lpd/lufer/config**。 |

## 配置文件 {#配置文件}

配置文件为每台打印机指定 SMB 服务器、服务名、密码与 GhostScript 选项：

```ini,label=ini
server=lufer
service=hp
password=
device=ljet4
gs_options=-r300x300
```

| 字段 | 含义 |
|:---:|:---:|
| `server` | 连接打印机的机器的 SMB 名称。该名称交给 nmblookup 以查找机器 IP 地址，因此机器可以使用 DHCP。注意它必须位于同一子网，因为除非另有指示，nmblookup 只使用广播 WINS 包。 |
| `service` | 远程机器上的打印机服务名。 |
| `password` | 通常可为空，某些系统可能需要密码。 |
| `device` | 使用的 GhostScript 设备驱动。这假定输入为 PostScript。若省略 `device=`，或将其设为 “ps”，则不做转换（适用于打印机本身支持 PostScript，或需要直接发送纯 ASCII 文本的情形）。 |
| `gs_options` | 传给 GhostScript 的额外选项。原作者须强制 300x300 分辨率，因为 ljet4 驱动默认 600x600，而其 Laserjet 4L 只支持 300x300。 |

## smbprint 脚本 {#smbprint-脚本}

smbprint 是 printcap 的输入过滤器：它读取配置文件，按 `device` 决定是否调用 GhostScript 转换，再通过 smbclient 把结果发送到 `\\server\service`。脚本把会话日志写入 /tmp/smb-print.log，调试时可据此排查。

过滤器收到的最后一个参数是记账文件名，脚本从中取出目录名，再拼接 /config 得到配置文件路径。示例中的 “lufer” 是原作者连接打印机的 Windows PC 名称，实际使用时须替换。

归档的三个文件保留英文原注释，以便与上游逐字比对；本节的中文说明对应各字段含义。
