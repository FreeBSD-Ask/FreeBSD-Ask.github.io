+++
title = "编辑日志"
template = "page.html"
weight = 2
date = 2026-12-15T21:51:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/edit/main/CHANGELOG.md"
nav_key = "netbsd-faq/CHANGELOG.md"
edit_path = "CHANGELOG.md"
updated = "2026-12-15T21:51:44+08:00"
prev = { title = "NetBSD 文档：其他常见问题与操作指南", path = "@/netbsd-faq/_index.md" }
next = { title = "目录", path = "@/netbsd-faq/mu-lu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "编辑日志\n编辑日志 本文件记录翻译进度、同步的上游 CVS 修订与源文缺陷处理。任何影响正文的改动都在此登记。 2026 12 15 初始全译 建立项目结构：正文 8 章 27 节，附录 A 共 4 节，按 FreeBSD Ask 手册项目的目录约定组织。 正文源文： ，CVS 修订 1.52（2025 07 31 08:08:28），756 行，31 560 字节。 附录源文： ，CVS 修订 1.1（2007 06 09 11:33:52），113 行，4614 字节。 附录示例文件 、 、 原样归档于 ，哈希与上游一致。 三审三校逐句全量完成。 源文现状与处理 位置 情况 处理 1.2 图形加速信息只列到 NetBSD 10.0 与 Gen12 照译，未按新版本补写 3.2 故障排查示例停留在 NetBSD 9.x 照译，未改写版本号 附录 A 页面自 2007 年后未更新，仍以 printcap/lpd 与旧版 Samba 为例 照译，字段说明依原文，未替换为 CUPS 等新方案 待办 上游发布新修订后按 AGENTS.md 的“同步更新方法”同步。\n编辑日志\n2026-12-15\n初始全译\n源文现状与处理\n待办\nNetBSD 文档：其他常见问题与操作指南\n编辑日志\n目录\n1.1.受支持设备列表\n1.2.图形加速\n1.3.配置 WiFi\n1.4.虚拟机\n2.1.添加用户\n2.2.选择 shell\n2.3.向 PATH 添加内容\n2.4.为所有用户设置\n3.1.NetBSD 上的软件包管理\n3.2.使用 pkgin 安装二进制软件包\n3.3.进阶：获取 pkgsrc 并从源码构建软件包\n4.1.管理服务\n4.2.开机启动服务\n4.3.运行周期性任务\n5.1.可用的文本编辑器\n5.2.修改 /etc/motd\n6.1.查看磁盘设备名"
+++
# 编辑日志 {#编辑日志}

本文件记录翻译进度、同步的上游 CVS 修订与源文缺陷处理。任何影响正文的改动都在此登记。

## 2026-12-15 {#_2026-12-15}

### 初始全译 {#初始全译}

- 建立项目结构：正文 8 章 27 节，附录 A 共 4 节，按 FreeBSD-Ask 手册项目的目录约定组织。
- 正文源文：`htdocs/docs/misc/index.xml`，CVS 修订 1.52（2025-07-31 08:08:28），756 行，31 560 字节。
- 附录源文：`htdocs/docs/misc/smbprint/index.xml`，CVS 修订 1.1（2007-06-09 11:33:52），113 行，4614 字节。
- 附录示例文件 `smbprint`、`printcap`、`config` 原样归档于 `fu-lu-a.-yuan-cheng-smb-da-yin/shi-li/`，哈希与上游一致。
- 三审三校逐句全量完成。

### 源文现状与处理 {#源文现状与处理}

| 位置 | 情况 | 处理 |
|:---:|:---:|:---:|
| 1.2 | 图形加速信息只列到 NetBSD 10.0 与 Gen12 | 照译，未按新版本补写 |
| 3.2 | 故障排查示例停留在 NetBSD 9.x | 照译，未改写版本号 |
| 附录 A | 页面自 2007 年后未更新，仍以 printcap/lpd 与旧版 Samba 为例 | 照译，字段说明依原文，未替换为 CUPS 等新方案 |

## 待办 {#待办}

- 上游发布新修订后按 AGENTS.md 的“同步更新方法”同步。
