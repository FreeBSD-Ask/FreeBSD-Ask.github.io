+++
title = "FreeBSD 中文手册"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Handbook/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-18T11:31:28+08:00"
next = { title = "编辑日志", path = "@/handbook/CHANGELOG.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 中文手册\nFreeBSD 中文手册 { freebsd 中文手册} 面向 FreeBSD 用户，持续演进的全面资源。 FreeBSD 官方手册（FreeBSD Handbook）的中文翻译项目，基于 GitBook 格式，发布在 。 翻译基准为 FreeBSD 官方文档存储库（ ）的主分支，当前对应 git 版本 a6a84b2609acf7f9910ce82daca887b894810585，英文原版见 。 项目状态 { 项目状态} ✅ 第 1 35 章翻译完成 ✅ 全部章节校对完成（2026.7.2） ✅ 全书结构与术语回归复核完成（2026.12.11） ✅ 按 freebsd doc 最新英文基准全书逐章重译完成（2026.12.14） ✅ 全书逐句深度校对与格式统一完成（2026.12.15） ✅ 全书全局三校（第三轮逐句复核）完成（2026.12.17） 目前持续进行质量改进和英文原版同步。 快速开始 { 快速开始} 目录结构 { 目录结构} 贡献指南 { 贡献指南} 欢迎社区通过 PR 贡献力量！请遵循以下规范： 翻译规范 { 翻译规范} 1. 术语一致性 ：参考 术语翻译对照表 2. CJK 空格 ：中英文、中文与数字之间必须加半角空格 3. 命令行前缀 ： 表示 root 权限， 表示普通用户 4. 禁止 HTML ：本项目不支持任何 HTML 语法 5. 文件命名 ：使用\nFreeBSD 中文手册 {#freebsd-中文手册}\n项目状态 {#项目状态}\n快速开始 {#快速开始}\n目录结构 {#目录结构}\n贡献指南 {#贡献指南}\n翻译规范 {#翻译规范}\n标题管理 {#标题管理}\n提交流程 {#提交流程}\n校对工作流程 {#校对工作流程}\n相关链接 {#相关链接}\n许可证 {#许可证}\n致谢 {#致谢}\nFreeBSD 中文手册\n编辑日志\n译者说明\nFreeBSD 中文手册\n目录\n概述\n致读者\n第四版\n第三版\n第二版（2004）\n第一版（2001）\n本书的组织结构\n本书中使用的一些约定\n致谢\n第一部分：快速开始\n1.1.概述\n1.2.欢迎来到 FreeBSD！\n1.3.关于 FreeBSD 项目\n2.1.概述\n2.2.最低硬件要求"
+++
# FreeBSD 中文手册 {#freebsd-中文手册}

面向 FreeBSD 用户，持续演进的全面资源。

[![翻译进度](https://img.shields.io/badge/翻译进度-校对完成-brightgreen)](@/handbook/CHANGELOG.md)

FreeBSD 官方手册（FreeBSD Handbook）的中文翻译项目，基于 GitBook 格式，发布在 <https://handbook.bsdcn.org>。

翻译基准为 FreeBSD 官方文档存储库（<https://github.com/freebsd/freebsd-doc>）的主分支，当前对应 git 版本 a6a84b2609acf7f9910ce82daca887b894810585，英文原版见 <https://docs.freebsd.org/en/books/handbook/book/>。

## 项目状态 {#项目状态}

- ✅ 第 1-35 章翻译完成
- ✅ 全部章节校对完成（2026.7.2）
- ✅ 全书结构与术语回归复核完成（2026.12.11）
- ✅ 按 freebsd-doc 最新英文基准全书逐章重译完成（2026.12.14）
- ✅ 全书逐句深度校对与格式统一完成（2026.12.15）
- ✅ 全书全局三校（第三轮逐句复核）完成（2026.12.17）

目前持续进行质量改进和英文原版同步。

## 快速开始 {#快速开始}

### 目录结构 {#目录结构}

```sh,label=sh
Handbook/
├── SUMMARY.md          # 全书目录结构（GitBook 数据源）
├── CHANGELOG.md        # 编辑日志和翻译进度
├── yi-zhe-shuo-ming.md # 术语翻译对照表
├── qian-yan/           # 前言
├── di-1-zhang-*/       # 第 1 章
├── di-2-zhang-*/       # 第 2 章
├── ...
├── di-34-zhang-*/      # 第 34 章
└── fu-lu-*/            # 附录
```

## 贡献指南 {#贡献指南}

欢迎社区通过 PR 贡献力量！请遵循以下规范：

### 翻译规范 {#翻译规范}

1. **术语一致性**：参考 [术语翻译对照表](@/handbook/yi-zhe-shuo-ming.md)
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

1. 打开 [英文原版](https://docs.freebsd.org/en/books/handbook/) 对照阅读
2. 逐句检查翻译，重点关注：事实性错误、漏译、表达生硬、版本过时
3. 修改后提交 PR，描述中列出修改原因

## 相关链接 {#相关链接}

- **官方原址：** <https://docs.freebsd.org/en/books/handbook/>
- **中文发布：** <https://handbook.bsdcn.org>
- **编辑日志：** [CHANGELOG.md](@/handbook/CHANGELOG.md)
- **术语对照：** [yi-zhe-shuo-ming.md](@/handbook/yi-zhe-shuo-ming.md)

## 许可证 {#许可证}

```text,label=text
Copyright 1994-2026 The FreeBSD Project.

Redistribution and use in source (AsciiDoc) and 'compiled' forms (HTML, PDF,
EPUB and so forth) with or without modification, are permitted provided that
the following conditions are met:

1. Redistributions of source code (AsciiDoc) must retain the above copyright
   notice, this list of conditions and the following disclaimer as the first
   lines of this file unmodified.

2. Redistributions in compiled form (converted to PDF, EPUB and other formats)
   must reproduce the above copyright notice, this list of conditions and the
   following disclaimer in the documentation and/or other materials provided
   with the distribution.

THIS DOCUMENTATION IS PROVIDED BY THE FREEBSD DOCUMENTATION PROJECT "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE FREEBSD DOCUMENTATION PROJECT BE LIABLE FOR
ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON
ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
DOCUMENTATION, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

本项目遵循 [BSD 2-Clause 许可证](LICENSE)。

## 致谢 {#致谢}

感谢所有为本项目贡献翻译和校对工作的社区成员！
