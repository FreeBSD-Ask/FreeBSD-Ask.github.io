+++
title = "FreeBSD 项目模型：开发模式"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dev-model/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-17T01:37:45+08:00"
next = { title = "编辑日志", path = "@/dev-model/CHANGELOG.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 项目模型：开发模式\nFreeBSD 项目模型：开发模式 { freebsd 项目模型 开发模式} 《A project model for the FreeBSD Project》的中文翻译。 本书是 FreeBSD 官方文档《A project model for the FreeBSD Project》（dev model）的中文翻译项目，基于 GitBook 格式。 英文原版： 翻译基准： freebsd doc 存储库 ，提交 （2026 10 30） 项目状态 { 项目状态} ✅ 前言、第 1～8 章、附录 A 参考文献初译完成（2026 12 11） ✅ 全书逐节对照复核完成：结构、脚注、图、表、数字与术语一致（2026 12 11） ⏳ 待独立审阅与社区反馈 快速开始 { 快速开始} 目录结构 { 目录结构} 贡献指南 { 贡献指南} 翻译规范 { 翻译规范} 1. 术语一致性 ：参考 术语翻译对照表 2. CJK 空格 ：中英文、中文与数字之间必须加半角空格 3. 引号 ：使用中文弯引号“”，禁止直角引号「」 4. 第二人称 ：使用“你”，不使用“您” 5. Port 与 hat ： 首字母大写，集合写作 ； 译为“角色” 标题管理 { 标题管理} 重要： 章节标题必须通过 修改，直接编辑 文件的 会被 CI 覆盖。 提交流程 { 提交流程} 1. Fork 本仓库 2. 创建特性分支\nFreeBSD 项目模型：开发模式 {#freebsd-项目模型-开发模式}\n项目状态 {#项目状态}\n快速开始 {#快速开始}\n目录结构 {#目录结构}\n贡献指南 {#贡献指南}\n翻译规范 {#翻译规范}\n标题管理 {#标题管理}\n提交流程 {#提交流程}\n校对工作流程 {#校对工作流程}\n相关链接 {#相关链接}\n许可证 {#许可证}\n致谢 {#致谢}\nFreeBSD 项目模型：开发模式\n编辑日志\n译者说明\n术语翻译对照表\n目录\n前言\n1. 概述\n2.1. 活动\n2.2. 流程\n2.3. 角色（hat）\n2.4. 结果\n2.5. FreeBSD\n3. 组织结构\n4.1. 开发模式\n4.2. 发布分支\n4.3. 模型小结\n5.1. 通用角色\n5.2. 官方角色\n5.3. 依赖流程的角色\n6.1. 新增和移除提交者"
+++
# FreeBSD 项目模型：开发模式 {#freebsd-项目模型-开发模式}

《A project model for the FreeBSD Project》的中文翻译。

[![翻译进度](https://img.shields.io/badge/翻译进度-初译完成-brightgreen)](@/dev-model/CHANGELOG.md)

本书是 FreeBSD 官方文档《A project model for the FreeBSD Project》（dev-model）的中文翻译项目，基于 GitBook 格式。

- **英文原版：** <https://docs.freebsd.org/en/books/dev-model/>
- **翻译基准：** freebsd-doc 存储库 `documentation/content/en/books/dev-model/_index.adoc`，提交 `77fe336049ad7d15ba6bc48d1f43533d04da373d`（2026-10-30）

## 项目状态 {#项目状态}

- ✅ 前言、第 1～8 章、附录 A 参考文献初译完成（2026-12-11）
- ✅ 全书逐节对照复核完成：结构、脚注、图、表、数字与术语一致（2026-12-11）
- ⏳ 待独立审阅与社区反馈

## 快速开始 {#快速开始}

### 目录结构 {#目录结构}

```sh,label=sh
dev-model/
├── SUMMARY.md             # 全书目录结构（GitBook 数据源）
├── mu-lu.md               # 由 SUMMARY.md 自动生成的目录
├── CHANGELOG.md           # 编辑日志和翻译进度
├── yi-zhe-shuo-ming.md    # 译者说明
├── shu-yu-biao.md         # 术语翻译对照表
├── README.md              # 本文件
├── qian-yan/              # 前言
├── di-1-zhang-*/          # 第 1 章 概述
├── di-2-zhang-*/          # 第 2 章 定义
├── ...
├── di-8-zhang-*/          # 第 8 章 子项目
├── fu-lu-a-can-kao-wen-xian/  # 附录 A 参考文献
└── en/                    # 英文原版归档（本地对照，已被 .gitignore 排除）
```

## 贡献指南 {#贡献指南}

### 翻译规范 {#翻译规范}

1. **术语一致性**：参考 [术语翻译对照表](@/dev-model/shu-yu-biao.md)
2. **CJK 空格**：中英文、中文与数字之间必须加半角空格
3. **引号**：使用中文弯引号“”，禁止直角引号「」
4. **第二人称**：使用“你”，不使用“您”
5. **Port 与 hat**：`Port` 首字母大写，集合写作 `Ports`；`hat` 译为“角色”

### 标题管理 {#标题管理}

**重要：** 章节标题必须通过 `SUMMARY.md` 修改，直接编辑 `.md` 文件的 `# 标题` 会被 CI 覆盖。

### 提交流程 {#提交流程}

1. Fork 本仓库
2. 创建特性分支：`git checkout -b fix/chapter-X-translation`
3. 提交修改：`git commit -m "fix: 修正第 X 章翻译错误"`
4. 推送分支：`git push origin fix/chapter-X-translation`
5. 创建 Pull Request

### 校对工作流程 {#校对工作流程}

1. 打开 [英文原版](https://docs.freebsd.org/en/books/dev-model/) 对照阅读
2. 逐句检查翻译，重点关注：事实性错误、漏译、表达生硬、版本过时
3. 修改后提交 PR，描述中列出修改原因

## 相关链接 {#相关链接}

- **官方原址：** <https://docs.freebsd.org/en/books/dev-model/>
- **编辑日志：** [CHANGELOG.md](@/dev-model/CHANGELOG.md)
- **译者说明：** [yi-zhe-shuo-ming.md](@/dev-model/yi-zhe-shuo-ming.md)
- **术语对照：** [shu-yu-biao.md](@/dev-model/shu-yu-biao.md)

## 许可证 {#许可证}

本书原文版权归 Niklas Saers 所有（2002—2005），按 BSD 2-Clause 许可条款发布，全文见 [LICENSE](LICENSE)。本项目的中文翻译同样以 BSD 2-Clause 许可发布。

## 致谢 {#致谢}

感谢所有为本项目贡献翻译和校对工作的社区成员，以及原文作者 Niklas Saers。
