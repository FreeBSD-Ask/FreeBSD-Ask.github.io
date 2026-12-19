+++
title = "贡献指南"
template = "page.html"
weight = 0
date = 2026-12-17T20:34:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/CONTRIBUTING.md"
nav_key = "dragonflybsd/CONTRIBUTING"
edit_path = "CONTRIBUTING.md"
updated = "2026-12-17T20:34:47+08:00"
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "贡献指南\n贡献指南 { 贡献指南} 欢迎参与 DragonFlyBSD 社区维基中文翻译。提交前请阅读 AGENTS.md 与 yi zhe shuo ming.md。 基本要求 { 基本要求} 以 中的英文基线为唯一依据（必要时按版本钉回取上游），不复制旧中文译文或机器译文。 术语一致： 保持首字母大写，集合/复数写作 ； 、 、 等保持英文。 第二人称用“你”；引号用“”，不用「」；中英文之间加半角空格。 命令、配置、版本号、用户名、URL、IP 不改动；代码块只翻译注释。 禁止 HTML；表格使用 Markdown；中文页不得引用远程图片。 修改逐个手动完成，禁止批量替换正文。 提交步骤 { 提交步骤} 1. 读取对应 英文基线，必要时按版本钉回取上游原文件。 2. 逐句翻译并自校；链接使用相对路径，图片指向 。 3. 更新 。 4. 运行检查： 5. 提交 PR，说明修改页面与原因。 报告问题 { 报告问题} 原文错误、死链、图片缺失：附上上游 URL 与截图，添加译者注而非静默改写。 术语争议：先在 issue 中讨论，达成一致后更新 。\n贡献指南 {#贡献指南}\n基本要求 {#基本要求}\n提交步骤 {#提交步骤}\n报告问题 {#报告问题}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 贡献指南 {#贡献指南}

欢迎参与 DragonFlyBSD 社区维基中文翻译。提交前请阅读 [AGENTS.md](@/dragonflybsd/AGENTS.md) 与 [yi-zhe-shuo-ming.md](@/dragonflybsd/yi-zhe-shuo-ming.md)。

## 基本要求 {#基本要求}

- 以 `.work/baseline/` 中的英文基线为唯一依据（必要时按版本钉回取上游），不复制旧中文译文或机器译文。
- 术语一致：`Port` 保持首字母大写，集合/复数写作 `Ports`；`jail`、`vkernel`、`HAMMER` 等保持英文。
- 第二人称用“你”；引号用“”，不用「」；中英文之间加半角空格。
- 命令、配置、版本号、用户名、URL、IP 不改动；代码块只翻译注释。
- 禁止 HTML；表格使用 Markdown；中文页不得引用远程图片。
- 修改逐个手动完成，禁止批量替换正文。

## 提交步骤 {#提交步骤}

1. 读取对应 `.work/baseline/` 英文基线，必要时按版本钉回取上游原文件。
2. 逐句翻译并自校；链接使用相对路径，图片指向 `assets/`。
3. 更新 `CHANGELOG.md`。
4. 运行检查：

```sh,label=sh
   # 在仓库根目录
   tools/sync-dfly-docs/target/release/sync-dfly-docs.exe check --root .
```

5. 提交 PR，说明修改页面与原因。

## 报告问题 {#报告问题}

- 原文错误、死链、图片缺失：附上上游 URL 与截图，添加译者注而非静默改写。
- 术语争议：先在 issue 中讨论，达成一致后更新 `yi-zhe-shuo-ming.md`。
