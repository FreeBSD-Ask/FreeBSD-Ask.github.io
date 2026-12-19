+++
title = "DragonFlyBSD 中文文档"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-18T01:26:09+08:00"
next = { title = "编辑日志", path = "@/dragonflybsd/CHANGELOG.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "DragonFlyBSD 中文文档\nDragonFlyBSD 中文文档 { dragonflybsd 中文文档} 面向 DragonFlyBSD 用户与开发者的社区维基中文翻译，基于 GitBook 格式。 DragonFlyBSD 社区维基（Community Wiki）8 个文档分区的简体中文翻译项目。英文原文来自 DragonFlyBSD 的 ikiwiki 存储库，译文按上游路径与 slug 一一对应，图片全部本地化。 项目状态 { 项目状态} [x] 同步上游 8 个分区（FAQ、General documentation、Handbook、DPorts usage、DPorts contributions、Code Bounties、Programming Projects、Research Projects） [x] 英文源同步与本地基线（源文不入库） [x] 中文翻译（107 页全部完成） [x] 自动检查（ ：0 断链、0 远程图片、0 直角引号、0 裸 HTML；markdownlint：0 问题） [x] 逐句双语深度校对（107 页完成） 上游与版本 { 上游与版本} 上游仓库： 上游页面： 版本钉： 英文源：不随仓库分发；校对使用本地 ，必要时按版本钉回取上游 目录结构 { 目录结构} 翻译规范 { 翻译规范} 术语以 yi zhe shuo ming.md 为准； 保持首字母大写，集合/复\nDragonFlyBSD 中文文档 {#dragonflybsd-中文文档}\n项目状态 {#项目状态}\n上游与版本 {#上游与版本}\n目录结构 {#目录结构}\n翻译规范 {#翻译规范}\n贡献 {#贡献}\n许可 {#许可}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# DragonFlyBSD 中文文档 {#dragonflybsd-中文文档}

面向 DragonFlyBSD 用户与开发者的社区维基中文翻译，基于 GitBook 格式。

DragonFlyBSD 社区维基（Community Wiki）8 个文档分区的简体中文翻译项目。英文原文来自 DragonFlyBSD 的 ikiwiki 存储库，译文按上游路径与 slug 一一对应，图片全部本地化。

## 项目状态 {#项目状态}

- [x] 同步上游 8 个分区（FAQ、General documentation、Handbook、DPorts usage、DPorts contributions、Code Bounties、Programming Projects、Research Projects）
- [x] 英文源同步与本地基线（源文不入库）
- [x] 中文翻译（107 页全部完成）
- [x] 自动检查（`sync-dfly-docs check`：0 断链、0 远程图片、0 直角引号、0 裸 HTML；markdownlint：0 问题）
- [x] 逐句双语深度校对（107 页完成）

## 上游与版本 {#上游与版本}

- 上游仓库：<https://gitweb.dragonflybsd.org/?p=ikiwiki.git>
- 上游页面：<https://www.dragonflybsd.org/docs/>
- 版本钉：`d0b0e77dc8eb05208fb1f3149c065cd79ee860c9`
- 英文源：不随仓库分发；校对使用本地 `.work/baseline/`，必要时按版本钉回取上游

## 目录结构 {#目录结构}

```sh,label=sh
dragonflybsd-Documentation/
├── SUMMARY.md              # GitBook 目录（唯一数据源）
├── mu-lu.md                # 目录副本
├── yi-zhe-shuo-ming.md     # 术语与译者说明
├── CHANGELOG.md            # 编辑日志
├── AGENTS.md               # 代理与协作者工作指南
├── assets/                 # 中文页使用的本地图片
├── tools/sync-dfly-docs/   # Rust 同步/转换/校验工具
├── faq/                    # FAQ
├── documentation/          # General documentation 入口
├── handbook/               # Handbook
├── newhandbook/            # Handbook 补充页（无线、串行通信）
├── howtos/                 # DPorts usage、DPorts contributions 与 How-To
├── developer/              # 开发、项目、赏金、研究
├── user/                   # 用户文档
├── supportedhardware.md    # 支持的硬件
├── how_to_get_to_the_desktop.md
├── dports/TODO.md          # DPorts 待办
└── real_time_backup_server_for_microsoft_windows__44___linux__44___bsd_and_mac_os_x_clients.md
```

## 翻译规范 {#翻译规范}

- 术语以 [yi-zhe-shuo-ming.md](@/dragonflybsd/yi-zhe-shuo-ming.md) 为准；`Port` 保持首字母大写，集合/复数写作 `Ports`。
- 第二人称用“你”；引号用“”，不用「」；中英文之间加半角空格。
- 代码、命令、版本号、URL、IP 不改动；中文页图片全部本地化。
- 禁止 HTML；表格使用 Markdown。
- 详细规则见 [AGENTS.md](@/dragonflybsd/AGENTS.md)。

## 贡献 {#贡献}

欢迎提交 issue 或 PR 修正翻译、术语与链接。提交前请：

1. 对照 `.work/baseline/` 中的英文基线核对；
2. 更新 `CHANGELOG.md`；
3. 运行 `tools/sync-dfly-docs check`，确保零断链、零远程图片、零直角引号。

## 许可 {#许可}

- 上游文档版权归 The DragonFly Project，按 DragonFly BSD License 使用；详见 [COPYRIGHT](COPYRIGHT)。
- 中文翻译部分按 BSD-2-Clause 许可发布；详见 [LICENSE](LICENSE)。
