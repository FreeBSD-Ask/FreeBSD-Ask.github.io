+++
title = "译者说明"
template = "page.html"
weight = 3
date = 2026-12-17T20:34:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/yi-zhe-shuo-ming.md"
nav_key = "dragonflybsd/yi-zhe-shuo-ming"
edit_path = "yi-zhe-shuo-ming.md"
updated = "2026-12-17T20:34:47+08:00"
prev = { title = "编辑日志", path = "@/dragonflybsd/CHANGELOG.md" }
next = { title = "常见问题（FAQ）", path = "@/dragonflybsd/faq/FAQ-English.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "译者说明\n译者说明 { 译者说明} 项目定位 { 项目定位} 本项目是 DragonFlyBSD 社区维基 8 个文档分区的简体中文翻译，面向 DragonFlyBSD 用户、系统管理员与内核/用户态开发者，供在线查阅与离线阅读。译文力求准确、可操作、术语一致，保留原文的技术细节、警告与限制条件。 源文与版本 { 源文与版本} 上游正文：ikiwiki 存储库 的 目录（ 文件） 上游仓库： 线上页面： 本版版本钉： 英文源：不随仓库分发；本地基线位于 ，保留原始链接与版权声明 同步与校验： （Rust， ） 翻译原则 { 翻译原则} 1. 以英文源为唯一依据，不以旧中文译文或机器译文作底稿。 2. 不漏段、不漏节、不漏注、不漏图、不漏链接；原文错误与死链用译者注说明，不静默改写。 3. 技术参数、命令、配置、版本号、用户名、URL、IP 一律不改。 4. 术语先登记后使用；同一概念同一译名。 5. 中文页的图片全部本地化到 ，不依赖远程图片。 6. 第二人称用“你”；语体为简洁的技术文档语体，避免机翻腔与欧化长句。 术语表 { 术语表} 英文 中文 说明 DragonFly BSD / DragonFly DragonFly BSD / DragonFly 不译 Ports Ports 集合/复数，保持英文 Port Port 单个软件，首字母大写 DPorts DPorts 不译 Del\n译者说明 {#译者说明}\n项目定位 {#项目定位}\n源文与版本 {#源文与版本}\n翻译原则 {#翻译原则}\n术语表 {#术语表}\n专名与格式 {#专名与格式}\n译者注使用 {#译者注使用}\nAI 使用披露 {#ai-使用披露}\n许可与署名 {#许可与署名}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 译者说明 {#译者说明}

## 项目定位 {#项目定位}

本项目是 DragonFlyBSD 社区维基 8 个文档分区的简体中文翻译，面向 DragonFlyBSD 用户、系统管理员与内核/用户态开发者，供在线查阅与离线阅读。译文力求准确、可操作、术语一致，保留原文的技术细节、警告与限制条件。

## 源文与版本 {#源文与版本}

- 上游正文：ikiwiki 存储库 `ikiwiki.git` 的 `docs/` 目录（`.mdwn` 文件）
- 上游仓库：<https://gitweb.dragonflybsd.org/?p=ikiwiki.git>
- 线上页面：<https://www.dragonflybsd.org/docs/>
- 本版版本钉：`d0b0e77dc8eb05208fb1f3149c065cd79ee860c9`
- 英文源：不随仓库分发；本地基线位于 `.work/baseline/`，保留原始链接与版权声明
- 同步与校验：`tools/sync-dfly-docs`（Rust，`#![forbid(unsafe_code)]`）

## 翻译原则 {#翻译原则}

1. 以英文源为唯一依据，不以旧中文译文或机器译文作底稿。
2. 不漏段、不漏节、不漏注、不漏图、不漏链接；原文错误与死链用译者注说明，不静默改写。
3. 技术参数、命令、配置、版本号、用户名、URL、IP 一律不改。
4. 术语先登记后使用；同一概念同一译名。
5. 中文页的图片全部本地化到 `assets/`，不依赖远程图片。
6. 第二人称用“你”；语体为简洁的技术文档语体，避免机翻腔与欧化长句。

## 术语表 {#术语表}

| 英文 | 中文 | 说明 |
| --- | --- | --- |
| DragonFly BSD / DragonFly | DragonFly BSD / DragonFly | 不译 |
| Ports | Ports | 集合/复数，保持英文 |
| Port | Port | 单个软件，首字母大写 |
| DPorts | DPorts | 不译 |
| DeltaPorts | DeltaPorts | 不译 |
| package | 软件包 | `pkg(8)` 保留 |
| repository | 存储库 | 不译作“仓库” |
| base system | 基本系统 | 不译作“基础系统” |
| release | 发行版 | 如 6.4-RELEASE |
| snapshot | 快照 | HAMMER 快照等 |
| jail | jail | 正文小写；标题可用 Jail；不译“监狱” |
| vkernel | vkernel | 不译 |
| virtual kernel | 虚拟内核 | 解释性文字可用 |
| HAMMER / HAMMER2 | HAMMER / HAMMER2 | 不译 |
| PFS | PFS | HAMMER 伪文件系统 |
| HAMMER PFS slave | HAMMER PFS 从属 | 镜像关系 |
| kernel | 内核 |  |
| userland | 用户态 |  |
| boot | 启动 |  |
| boot manager | 引导管理器 |  |
| boot loader | 引导加载器 |  |
| loader | loader | 特指 `/boot/loader` 时保留 |
| slice | 切片 | FreeBSD/DragonFly 分区术语 |
| partition | 分区 |  |
| disklabel | 磁盘标签 |  |
| swap | 交换空间 |  |
| swapcache | swapcache | 不译 |
| DMA | DMA | 不译 |
| MTA | MTA | 邮件传输代理 |
| NFS | NFS | 不译 |
| SMB | SMB | 不译 |
| pf | pf | 不译 |
| NAT | NAT | 不译 |
| RAID | RAID | 不译 |
| ACPI | ACPI | 不译 |
| SMP | SMP | 不译 |
| NVMM | NVMM | 不译 |
| KVM | KVM | 不译 |
| UHIDD | UHIDD | 不译 |
| KTR | KTR | 不译 |
| KMS | KMS | 不译 |
| DRM | DRM | 不译 |
| GEM | GEM | 不译 |
| devfs | devfs | 不译 |
| sysctl | sysctl | 不译 |
| shell | shell | 不译作“壳/外壳” |
| root | root | 不译 |
| GSoC | 谷歌编程之夏 | Google Summer of Code 的缩写 |
| Google Summer of Code | 谷歌编程之夏 | 一律译出，含 GSoC 与裸 SoC |
| code bounty | 代码赏金 |  |
| regression test | 回归测试 |  |
| checkpoint | 检查点 |  |
| standards conformance | 标准符合性 |  |
| network stack | 网络栈 |  |
| locking | 锁定 |  |
| synchronization | 同步 |  |
| scheduler | 调度器 |  |
| callout | callout | 内核机制，保留 |
| syscall | 系统调用 |  |
| libc | libc | 不译 |
| core dump | 核心转储 |  |
| crash dump | 崩溃转储 |  |
| kernel module | 内核模块 |  |
| device driver | 设备驱动程序 |  |
| live CD | Live CD |  |
| installer | 安装程序 |  |
| single-user mode | 单用户模式 |  |
| multi-user mode | 多用户模式 |  |
| wireless | 无线 |  |
| serial communications | 串行通信 |  |
| filtering bridge | 过滤网桥 |  |
| tunnel | 隧道 |  |
| firewall | 防火墙 |  |
| web browser | Web 浏览器 |  |
| desktop | 桌面 |  |
| laptop | 笔记本电脑 |  |
| power saving | 节能 |  |
| suspend/resume | 挂起/恢复 |  |
| backup | 备份 |  |
| restore | 恢复 |  |
| undelete | 撤销删除 |  |
| time slider | 时间滑块 | HAMMER 工具 |
| mirroring | 镜像 |  |
| TFTP | TFTP | 不译 |
| VMware | VMware | 不译 |
| VirtualBox | VirtualBox | 不译 |
| KVM guest | KVM 客户机 | 也可用“KVM 虚拟机” |
| glossary | 术语表 |  |
| contributed software | 贡献的软件 |  |
| comparison with Linux | 与 Linux 的比较 |  |

## 专名与格式 {#专名与格式}

- 人名、邮箱、IRC 昵称、Git 提交作者保持原文。
- 命令、选项、参数、变量、配置项使用行内代码；路径与 IP 在正文中用加粗。
- 提示块用 `>` 引用，关键词加粗，如 `> **注意：** …`。
- 引号用“”，不用「」与英文直引号。
- 中英文、中文与数字之间加半角空格。
- 代码块内命令与配置不改动；英文注释译为中文，保持缩进。
- 表格用 GFM 管道表；复杂表格可拆分为多张表，但不得保留 HTML。
- 每页有且仅有一个 H1（页面标题）；上游分节的一级标题统一降为 H2，其下级标题同步降级，保持相对层级。
- 上游个别页面残留无定义的脚注标记（如 `(1)`），译文保留标记文本并移除失效的页内锚点。

## 译者注使用 {#译者注使用}

仅在以下情况加译者注，并置于相关段落之后：

- 原文链接失效或页面已不存在；
- 原文图片缺失；
- 原文事实明显过时或自相矛盾；
- 术语有歧义，需说明取舍。

格式：`> **译者注：** …`

## AI 使用披露 {#ai-使用披露}

本译文在 AI 辅助下完成：由 AI 代理生成初稿，再经逐句双语对照、术语核对与自动检查。所有技术内容以英文源为准；发现错误请提交 issue 或 PR。

## 许可与署名 {#许可与署名}

- 上游文档版权归 The DragonFly Project 所有，按 DragonFly BSD License 使用与再分发；详见 `COPYRIGHT`。
- 中文翻译部分版权归 ykla 与本项目贡献者所有，按 BSD-2-Clause 许可发布；详见 `LICENSE`。
- 转载、再分发请保留 `COPYRIGHT`、`LICENSE` 与本说明。
