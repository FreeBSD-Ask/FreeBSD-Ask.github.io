+++
title = "FreeBSD 文档项目新贡献者入门"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/fdp-primer/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-13T17:21:19+08:00"
next = { title = "编辑日志", path = "@/fdp-primer/CHANGELOG.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 文档项目新贡献者入门\nFreeBSD 文档项目新贡献者入门 { freebsd 文档项目新贡献者入门} 面向新贡献者的 FreeBSD 文档项目入门指南。 FreeBSD 官方《FreeBSD Documentation Project Primer for New Contributors》的中文翻译项目，同时提供 GitBook 与 GitHub 两种阅读方式。 翻译基准为 freebsd doc 的 分支，当前锁定提交 （2026 12 11）。英文原版见 。 项目状态 { 项目状态} ✅ 前言、第 1–15 章、附录 A 翻译完成 ✅ 目录与英文源逐节对应（85 个小节文件） ✅ Q A 严格流程：三轮逐句校对 + 一轮完整复查 ✅ 结构对账、markdownlint、内部链接检查通过 🔄 持续进行英文原版同步与质量改进 快速开始 { 快速开始} 目录结构 { 目录结构} 为英文 AsciiDoc 原版归档（已被 排除），仅用于本地对照，不入库。 贡献指南 { 贡献指南} 欢迎社区通过 PR 贡献力量！请遵循以下规范： 翻译规范 { 翻译规范} 1. 术语一致性 ：参考 术语翻译对照表 2. CJK 空格 ：中英文、中文与数字之间必须加半角空格 3. 命令行前缀 ： 表示 root 权限， 表示普通用户 4. 禁止 HTML ：本项目不支持任何 HTML 语法 5. 文件命名 ：使用拼音 sl\nFreeBSD 文档项目新贡献者入门 {#freebsd-文档项目新贡献者入门}\n项目状态 {#项目状态}\n快速开始 {#快速开始}\n目录结构 {#目录结构}\n贡献指南 {#贡献指南}\n翻译规范 {#翻译规范}\n标题管理 {#标题管理}\n提交流程 {#提交流程}\n校对工作流程 {#校对工作流程}\n相关链接 {#相关链接}\n许可证 {#许可证}\n致谢 {#致谢}\nFreeBSD 文档项目新贡献者入门\n编辑日志\n译者说明\nFreeBSD 文档项目新贡献者入门\n目录\n概述\nShell 提示符\n排版约定\n注释、技巧、重要信息、警告与示例\n致谢\n1.1.文档在 FreeBSD 生态系统中的地位\n1.2.快速开始\n1.3.FreeBSD 文档集\n2.1.必备工具\n2.2.可选工具\n3.1.文档与手册页\n3.2.选择目录\n3.3.检出副本\n3.4.更新工作副本\n3.5.还原更改"
+++
# FreeBSD 文档项目新贡献者入门 {#freebsd-文档项目新贡献者入门}

面向新贡献者的 FreeBSD 文档项目入门指南。

[![翻译进度](https://img.shields.io/badge/翻译进度-翻译与校对完成-brightgreen)](@/fdp-primer/CHANGELOG.md)

FreeBSD 官方《FreeBSD Documentation Project Primer for New Contributors》的中文翻译项目，同时提供 GitBook 与 GitHub 两种阅读方式。

翻译基准为 [freebsd-doc](https://github.com/freebsd/freebsd-doc) 的 `main` 分支，当前锁定提交 `04d4762a1c2d023e41c42e4be0807c764d5cbee1`（2026-12-11）。英文原版见 <https://docs.freebsd.org/en/books/fdp-primer/book/>。

## 项目状态 {#项目状态}

- ✅ 前言、第 1–15 章、附录 A 翻译完成
- ✅ 目录与英文源逐节对应（85 个小节文件）
- ✅ Q-A 严格流程：三轮逐句校对 + 一轮完整复查
- ✅ 结构对账、markdownlint、内部链接检查通过
- 🔄 持续进行英文原版同步与质量改进

## 快速开始 {#快速开始}

### 目录结构 {#目录结构}

```sh,label=sh
fdp-primer/
├── SUMMARY.md                    # 全书目录结构（GitBook 数据源）
├── CHANGELOG.md                  # 编辑日志和翻译进度
├── yi-zhe-shuo-ming.md           # 术语翻译对照表
├── qian-yan/                     # 前言
├── di-1-zhang-gai-shu/           # 第 1 章
├── di-2-zhang-gong-ju/           # 第 2 章
├── ...
├── di-15-zhang-ling-qing-can-yue/ # 第 15 章
├── fu-lu-a.-shi-li/              # 附录 A
└── images/books/fdp-primer/      # 本地化的图片资源
```

`en/` 为英文 AsciiDoc 原版归档（已被 `.gitignore` 排除），仅用于本地对照，不入库。

## 贡献指南 {#贡献指南}

欢迎社区通过 PR 贡献力量！请遵循以下规范：

### 翻译规范 {#翻译规范}

1. **术语一致性**：参考 [术语翻译对照表](@/fdp-primer/yi-zhe-shuo-ming.md)
2. **CJK 空格**：中英文、中文与数字之间必须加半角空格
3. **命令行前缀**：`#` 表示 root 权限，`$` 表示普通用户
4. **禁止 HTML**：本项目不支持任何 HTML 语法
5. **文件命名**：使用拼音 slug，禁止空格、中文字符或英文冒号
6. **Port 与 jail**：集合/复数写作 Ports，单个软件写作 Port（大写 P）；jail 保持英文，正文小写

### 标题管理 {#标题管理}

**重要：** 章节标题必须通过 `SUMMARY.md` 修改，直接编辑 `.md` 文件的 `# 标题` 会被 CI 覆盖。

### 提交流程 {#提交流程}

1. Fork 本仓库
2. 创建特性分支：`git checkout -b fix/chapter-X-translation`
3. 提交修改：`git commit -m "fix: 修正第 X 章翻译错误"`
4. 推送分支：`git push origin fix/chapter-X-translation`
5. 创建 Pull Request

### 校对工作流程 {#校对工作流程}

1. 打开[英文原版](https://docs.freebsd.org/en/books/fdp-primer/book/)对照阅读
2. 逐句检查翻译，重点关注：事实性错误、漏译、表达生硬、版本过时
3. 修改后提交 PR，描述中列出修改原因

## 相关链接 {#相关链接}

- **官方原址：** <https://docs.freebsd.org/en/books/fdp-primer/book/>
- **源存储库：** <https://github.com/freebsd/freebsd-doc>
- **编辑日志：** [CHANGELOG.md](@/fdp-primer/CHANGELOG.md)
- **术语对照：** [yi-zhe-shuo-ming.md](@/fdp-primer/yi-zhe-shuo-ming.md)

## 许可证 {#许可证}

译文项目遵循 [BSD 2-Clause 许可证](LICENSE)。原文版权归 The FreeBSD Documentation Project 所有，声明见 [COPYRIGHT](COPYRIGHT)。

## 致谢 {#致谢}

感谢 FreeBSD 文档项目以及所有为本项目贡献翻译和校对工作的社区成员。
