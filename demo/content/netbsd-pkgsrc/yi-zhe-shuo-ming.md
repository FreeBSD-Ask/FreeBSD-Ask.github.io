+++
title = "译者说明与术语表"
template = "page.html"
weight = 3
date = 2026-12-17T14:40:16+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/yi-zhe-shuo-ming.md"
nav_key = "netbsd-pkgsrc/yi-zhe-shuo-ming"
edit_path = "yi-zhe-shuo-ming.md"
updated = "2026-12-17T14:40:16+08:00"
prev = { title = "编辑日志", path = "@/netbsd-pkgsrc/CHANGELOG.md" }
next = { title = "目录", path = "@/netbsd-pkgsrc/mu-lu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "译者说明与术语表\n译者说明与术语表 { 译者说明与术语表} 本文件是《pkgsrc 指南》中文译本的术语依据与译例说明。凡与本表冲突的译法，以本表为准；本表未收的词，按“专名保留、通用词中译”的总则处理，并回填到本表。 总则 { 总则} 1. 专名保留英文 ：pkgsrc 生态的工具名、变量名、文件名、目录名、包名、变量取值与阶段名一律保留英文原形，不做音译，不加引号。 2. 通用词译中文 ：可独立成词的普通名词与动词译中文，例如 package → 软件包、dependency → 依赖项、checksum → 校验和。 3. 同一概念同一译名 ：同一英文词在同一语境只有一个译名；语境不同而必须分译的，在表中分行登记并注明语境。 4. 首次出现加注 ：中文读者不熟悉的保留词，首次出现时用括号补一句解释，之后不再重复。 5. 改动须全篇一致 ：术语改动先改本表，再逐处判断上下文修改，禁止全局查找替换。 核心术语 { 核心术语} 英文 译名 说明 pkgsrc pkgsrc 不译，不加“包管理系统”后缀 package 软件包 binary package 二进制软件包 source package 源码软件包 package collection 软件包集合 package management 软件包管理 package manager 软件包管理器 meta package 元软件包 depen\n译者说明与术语表 {#译者说明与术语表}\n总则 {#总则}\n核心术语 {#核心术语}\n不译清单（原样保留） {#不译清单-原样保留}\n译名易错点 {#译名易错点}\n标点与空格 {#标点与空格}\n人名与机构 {#人名与机构}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 译者说明与术语表 {#译者说明与术语表}

本文件是《pkgsrc 指南》中文译本的术语依据与译例说明。凡与本表冲突的译法，以本表为准；本表未收的词，按“专名保留、通用词中译”的总则处理，并回填到本表。

## 总则 {#总则}

1. **专名保留英文**：pkgsrc 生态的工具名、变量名、文件名、目录名、包名、变量取值与阶段名一律保留英文原形，不做音译，不加引号。
2. **通用词译中文**：可独立成词的普通名词与动词译中文，例如 package → 软件包、dependency → 依赖项、checksum → 校验和。
3. **同一概念同一译名**：同一英文词在同一语境只有一个译名；语境不同而必须分译的，在表中分行登记并注明语境。
4. **首次出现加注**：中文读者不熟悉的保留词，首次出现时用括号补一句解释，之后不再重复。
5. **改动须全篇一致**：术语改动先改本表，再逐处判断上下文修改，禁止全局查找替换。

## 核心术语 {#核心术语}

| 英文 | 译名 | 说明 |
| :--- | :--- | :--- |
| pkgsrc | pkgsrc | 不译，不加“包管理系统”后缀 |
| package | 软件包 | |
| binary package | 二进制软件包 | |
| source package | 源码软件包 | |
| package collection | 软件包集合 | |
| package management | 软件包管理 | |
| package manager | 软件包管理器 | |
| meta package | 元软件包 | |
| dependency | 依赖项 | |
| build dependency | 构建依赖 | |
| runtime dependency | 运行时依赖 | |
| tool dependency | 工具依赖 | |
| installed package | 已安装软件包 | |
| available package | 可用软件包 | |
| package name | 软件包名 | |
| package version | 软件包版本 | |
| package revision | 软件包修订 | 指 PKGREVISION |
| port | 移植版 | 指 NetBSD 的移植版；不译“端口” |
| porting | 移植 | |
| distribution file / distfile | distfile | 保留英文，首次出现可注“原始分发文件” |
| distinfo | distinfo | 保留英文 |
| checksum | 校验和 | |
| checksum mismatch | 校验和不符 | |
| tarball | tarball | 保留英文 |
| fetch | fetch | 阶段名保留：fetch 阶段；动词可用“获取” |
| extract | extract | 阶段名保留：extract 阶段；动词可用“解压” |
| patch | 补丁 | 阶段名保留：patch 阶段 |
| configure | configure | 阶段名保留：configure 阶段；动词可用“配置” |
| build | 构建 | 阶段名保留：build 阶段 |
| install | 安装 | 阶段名保留：install 阶段 |
| package phase | package 阶段 | 保留阶段名 |
| test phase | test 阶段 | 保留阶段名 |
| wrapper | wrapper | 保留英文 |
| buildlink / buildlink3 | buildlink / buildlink3 | 保留英文 |
| PLIST | PLIST | 保留英文，不写 plist |
| pkginstall | pkginstall | 保留英文 |
| options framework | 选项框架 | |
| bulk build | 批量构建 | |
| pbulk | pbulk | 保留英文 |
| bob | bob | 保留英文 |
| bulk build report | 批量构建报告 | |
| bootstrap | 引导 | 首次出现可注“bootstrap”；命令与目录名保留英文 |
| prefix | 前缀 | |
| installation prefix | 安装前缀 | |
| work directory | 工作目录 | |
| workarea | 工作区 | |
| category | 分类 | pkgsrc 顶层目录 |
| pkgsrc tree | pkgsrc 树 | |
| repository | 仓库 | CVS repository → CVS 仓库 |
| mirror | 镜像 | |
| stable branch | 稳定分支 | |
| quarterly branch | 季度分支 | 如 pkgsrc-2026Q2，本身保留英文 |
| release | 发行版 | NetBSD 版本号中的 RELEASE 保留英文 |
| maintainer | 维护者 | |
| commit | 提交 | |
| commit message | 提交信息 | |
| working copy | 工作副本 | |
| merge conflict | 合并冲突 | |
| regression test | 回归测试 | |
| infrastructure | 基础设施 | |
| variable | 变量 | |
| environment variable | 环境变量 | |
| make variable | make 变量 | 指 make(1) 层面的变量 |
| target | 目标 | make 目标 |
| make target | make 目标 | |
| command | 命令 | |
| command line | 命令行 | |
| option | 选项 | |
| shell | shell | 不译“壳”“外壳” |
| startup script | 启动脚本 | |
| rc.d script | rc.d 脚本 | |
| manual page / man page | 手册页 | |
| info file | info 文件 | |
| desktop file | desktop 文件 | |
| configuration file | 配置文件 | |
| symlink | 符号链接 | |
| path | 路径 | |
| directory | 目录 | |
| file name | 文件名 | |
| file system | 文件系统 | |
| user | 用户 | |
| group | 组 | |
| root | root | 不译“根用户” |
| privilege | 权限 | |
| permission | 权限 | |
| vulnerability | 漏洞 | |
| security advisory | 安全公告 | |
| audit | 审计 | |
| hardening | 加固 | |
| mechanisms | 机制 | |
| sanity check | 合理性检查 | 不用“健全性检查” |
| caveat | 注意事项 | |
| platform | 平台 | |
| operating system | 操作系统 | |
| native | 原生 | |
| emulation | 模拟 | |
| cross-compilation | 交叉编译 | |
| header file | 头文件 | |
| shared library | 共享库 | |
| static library | 静态库 | |
| symbol | 符号 | |
| global | 全局 | |
| local | 本地 | |
| default | 默认 | |
| override | 覆盖 | |
| template | 模板 | |
| fragment | 片段 | Makefile fragment → Makefile 片段 |
| interface | 接口 | |
| hook | 钩子 | |
| sandbox | 沙箱 | |
| chroot | chroot | 保留英文 |

## 不译清单（原样保留） {#不译清单-原样保留}

以下名称在译文中始终保留英文原形，不音译、不意译、不加引号：

- 系统与项目名：pkgsrc、NetBSD、GNOME、X.org、CVS、GitHub
- 工具与命令：pkgin、pkg_add、pkg_delete、pkg_info、pkg_admin、pkg_create、pkglint、bmake、pbulk、pkg-config、libtool、meson、ninja、autoconf、automake
- 文件与目录名：Makefile、distinfo、PLIST、buildlink3.mk、builtin.mk、bsd.options.mk、bsd.prefs.mk、bsd.pkg.mk、mk.conf、work、files、patches
- 变量与变量取值：LOCALBASE、VARBASE、X11BASE、PKG_DBDIR、PKG_SYSCONFDIR、WRKSRC、WRKDIR、DISTDIR、DESTDIR、PREFIX、PKGREVISION、PKGNAME、DISTNAME、CFLAGS、LDFLAGS、CPPFLAGS、PKG_OPTIONS、PKGSRC_USE_SSP 等全部大写标识符
- 阶段名：fetch、checksum、extract、patch、tools、wrapper、configure、build、test、install、package
- 硬件与安全缩写：PIE、RELRO、SSP、FORTIFY、ABI、API、MIME、TeX、SGML、XML、HTTPS、FTP

## 译名易错点 {#译名易错点}

| 英文 | 正确 | 错误 | 原因 |
| :--- | :--- | :--- | :--- |
| port | 移植版 | 端口、港口 | 指 NetBSD 移植版；仅网络语境才译“端口” |
| shell | shell | 壳、外壳 | 项目惯例 |
| copy | 复制 | 拷贝 | 项目惯例 |
| package | 软件包 | 包、软件包文件 | 统一用“软件包” |
| path | 路径 | 通路 | |
| fetch | 获取 | 抓取、拉取 | 阶段名仍保留 fetch |
| build | 构建 | 编译 | 构建包含编译在内的全过程 |
| compile | 编译 | 构建 | |
| install | 安装 | 装 | |
| deinstall | 卸载 | 反安装 | |
| user input | 用户输入 | 用户键入 | |
| prompt | 提示符 | 提示 | 指 shell prompt |
| root shell prompt | root 提示符 | 根提示符 | 提示符为 `#` |

## 标点与空格 {#标点与空格}

- 中文正文使用全角标点；引号用“”与‘’，不使用直角引号，不使用英文直引号。
- 中文与英文、中文与数字之间加一个半角空格，例如“pkgsrc 2026Q2 版本”“共 142 节”。
- 全角标点前后不加空格。
- 省略号用“……”，破折号用“——”。
- 代码、命令、变量、选项、文件名中的标点按原文保留，不做全角化。

## 人名与机构 {#人名与机构}

- 人名保留英文原名，不音译；首次出现可加中文名注，若上游未给出则不补。
- 机构名保留英文原名；The NetBSD Foundation 统一写作 The NetBSD Foundation。
- 书名与文档名用《》；本指南自身统一写作《pkgsrc 指南》。
