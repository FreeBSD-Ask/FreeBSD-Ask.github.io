+++
title = "NetBSD 文档：其他常见问题与操作指南"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-15T21:51:44+08:00"
next = { title = "编辑日志", path = "@/netbsd-faq/CHANGELOG.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "NetBSD 文档：其他常见问题与操作指南\nNetBSD 文档：其他常见问题与操作指南 { netbsd 文档 其他常见问题与操作指南} 本项目是 NetBSD 官方文档《Other FAQs and HOWTOs》的中文翻译，面向使用 NetBSD 的中文读者，覆盖硬件支持、用户配置、第三方软件管理、系统服务、文件编辑、磁盘与文件系统、交换空间以及系统救援等主题。 英文原址： 英文源码：NetBSD CVS 模块 ，当前修订 （2025 07 31） 附录源码： ，修订 （2007 06 09） 本仓库： 项目状态 { 项目状态} 正文 8 章 27 节全译完成。 附录 A 全译完成，含 4 节与 3 个示例文件。 全部内容完成三审三校（逐句全量，2026 12 15）。 源文版本钉与哈希见 AGENTS.md 的“源文基准”一节。 内容概要 { 内容概要} 章节 节数 内容 第 1 章 硬件支持 4 受支持设备、图形加速、WiFi、虚拟机 第 2 章 用户配置 4 添加用户、选择 shell、PATH、全局设置 第 3 章 管理第三方软件 3 pkgsrc、pkgin、从源码构建 第 4 章 系统服务（守护进程） 3 rc.d、开机启动、周期性任务 第 5 章 在 NetBSD 下编辑文件 2 文本编辑器、/etc/motd 第 6 章 磁盘与文件系统 6 设备名、WAPBL、添加磁盘、迁移 /usr、只读转读写、fsc\nNetBSD 文档：其他常见问题与操作指南 {#netbsd-文档-其他常见问题与操作指南}\n项目状态 {#项目状态}\n内容概要 {#内容概要}\n目录结构 {#目录结构}\n更新与维护 {#更新与维护}\n贡献 {#贡献}\n许可证 {#许可证}\nNetBSD 文档：其他常见问题与操作指南\n编辑日志\n目录\n1.1.受支持设备列表\n1.2.图形加速\n1.3.配置 WiFi\n1.4.虚拟机\n2.1.添加用户\n2.2.选择 shell\n2.3.向 PATH 添加内容\n2.4.为所有用户设置\n3.1.NetBSD 上的软件包管理\n3.2.使用 pkgin 安装二进制软件包\n3.3.进阶：获取 pkgsrc 并从源码构建软件包\n4.1.管理服务\n4.2.开机启动服务\n4.3.运行周期性任务\n5.1.可用的文本编辑器\n5.2.修改 /etc/motd\n6.1.查看磁盘设备名"
+++
# NetBSD 文档：其他常见问题与操作指南 {#netbsd-文档-其他常见问题与操作指南}

本项目是 NetBSD 官方文档《Other FAQs and HOWTOs》的中文翻译，面向使用 NetBSD 的中文读者，覆盖硬件支持、用户配置、第三方软件管理、系统服务、文件编辑、磁盘与文件系统、交换空间以及系统救援等主题。

- 英文原址：<https://www.netbsd.org/docs/misc/index.html>
- 英文源码：NetBSD CVS `htdocs` 模块 `docs/misc/index.xml`，当前修订 `1.52`（2025-07-31）
- 附录源码：`docs/misc/smbprint/index.xml`，修订 `1.1`（2007-06-09）
- 本仓库：<https://github.com/FreeBSD-Ask/NetBSD-Documentation-Other-FAQs-and-HOWTOs>

## 项目状态 {#项目状态}

- 正文 8 章 27 节全译完成。
- 附录 A 全译完成，含 4 节与 3 个示例文件。
- 全部内容完成三审三校（逐句全量，2026-12-15）。
- 源文版本钉与哈希见 [AGENTS.md](@/netbsd-faq/AGENTS.md) 的“源文基准”一节。

## 内容概要 {#内容概要}

| 章节 | 节数 | 内容 |
|:---:|:---:|:---:|
| 第 1 章 硬件支持 | 4 | 受支持设备、图形加速、WiFi、虚拟机 |
| 第 2 章 用户配置 | 4 | 添加用户、选择 shell、PATH、全局设置 |
| 第 3 章 管理第三方软件 | 3 | pkgsrc、pkgin、从源码构建 |
| 第 4 章 系统服务（守护进程） | 3 | rc.d、开机启动、周期性任务 |
| 第 5 章 在 NetBSD 下编辑文件 | 2 | 文本编辑器、/etc/motd |
| 第 6 章 磁盘与文件系统 | 6 | 设备名、WAPBL、添加磁盘、迁移 /usr、只读转读写、fsck |
| 第 7 章 内存与交换空间配置 | 2 | 交换空间容量、动态添加交换空间 |
| 第 8 章 系统救援 | 3 | 单用户模式、切换到多用户、重建 /dev |
| 附录 A 从 NetBSD 打印到远程 SMB 打印机 | 4 | Samba 打印设置与示例文件 |

## 目录结构 {#目录结构}

```sh,label=sh
NetBSD-Documentation-Other-FAQs-and-HOWTOs/
├── SUMMARY.md                          # 目录数据源（GitBook）
├── README.md                           # 项目说明
├── AGENTS.md                           # 协作与维护约定
├── CHANGELOG.md                        # 编辑日志
├── COPYRIGHT                           # 上游版权声明
├── LICENSE                             # 译文许可证
├── di-1-zhang-ying-jian-zhi-chi/       # 第 1 章 硬件支持
├── di-2-zhang-yong-hu-pei-zhi/         # 第 2 章 用户配置
├── di-3-zhang-di-san-fang-ruan-jian-guan-li/  # 第 3 章 管理第三方软件
├── di-4-zhang-xi-tong-fu-wu/           # 第 4 章 系统服务
├── di-5-zhang-bian-ji-wen-jian/        # 第 5 章 编辑文件
├── di-6-zhang-ci-pan-yu-wen-jian-xi-tong/     # 第 6 章 磁盘与文件系统
├── di-7-zhang-nei-cun-yu-jiao-huan-kong-jian/ # 第 7 章 内存与交换空间
├── di-8-zhang-ying-ji-xi-tong/         # 第 8 章 系统救援
├── fu-lu-a.-yuan-cheng-smb-da-yin/     # 附录 A 远程 SMB 打印
│   └── shi-li/                         # smbprint、printcap、config 原样归档
├── en/                                 # 英文源文归档（XML 与示例文件）
└── script/                             # 取源、结构比对与校验脚本
```

## 更新与维护 {#更新与维护}

上游源码位于 NetBSD CVS，没有 Git 镜像。更新流程以 CVS 修订号为准，按 [AGENTS.md](@/netbsd-faq/AGENTS.md) 的“同步更新方法”执行：取回新源、更新版本钉、比对结构、只译变更段落、跑检查。

## 贡献 {#贡献}

欢迎提交 PR。修改前请阅读 [AGENTS.md](@/netbsd-faq/AGENTS.md)；章节标题只改 **SUMMARY.md**，直接编辑各文件首行 H1 会被 CI 覆盖。

## 许可证 {#许可证}

译文遵循 [BSD 2-Clause 许可证](LICENSE)。原文版权归 The NetBSD Foundation, Inc. 所有，按 BSD 2 条款许可证发布，详见 [COPYRIGHT](COPYRIGHT)。
