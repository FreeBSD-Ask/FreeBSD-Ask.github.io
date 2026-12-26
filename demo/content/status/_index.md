+++
title = "FreeBSD 状态报告"
sort_by = "weight"
template = "index.html"
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Status-Report-CN/edit/main/README.md"
edit_path = "README.md"
updated = "2026-12-24T10:58:57+08:00"
next = { title = "编辑日志", path = "@/status/CHANGELOG.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 状态报告\nFreeBSD 状态报告 本项目经过校对与审阅。 状态报告原文： 作者：参见具体状态报告页面，全文翻译自 FreeBSD 项目 本文档部署地址： 上游原文许可证： 只要明确标注来源并给予相应署名，就可全文转载或部分转载这些状态报告。 FreeBSD 中文社区译制。本翻译项目遵循 BSD 2 Clause 许可证。 译者说明 底稿与依据 ：译文以 中的上游参考为唯一依据（2021 年起为 ADOC，2020 年及以前为 XML；2020 年第四季度为官网 HTML 快照），逐句对照复核；快照由 采集或从官网获取，不纳入版本控制。全书共 104 篇译文。 质量流程 ：每篇均按 AGENTS.md 的 S0–S6 流程对照原文全量校订，经三审三校六轮并递归至零发现；结构与对象门禁、术语与文本指标由 tools/ 下的脚本复核。 文件命名 ：中文文件名由上游 slug 推导，如 对应 。对应关系登记在 tools/slug map.yml，可用 校验。 术语 ：正文指 FreeBSD Port 时一律写 Port（首字母大写）；Jail、bhyve、pkgbase、Ports Collection 等保留英文。完整规则见 AGENTS.md 与 tools/glossary.yml。 元信息 ：每篇开头的“原文 / 版本 / 最后作者”三项取自上游页面页脚，链接与日期不随译文改写。 结构 \nFreeBSD 状态报告\n译者说明\n页面说明\nFreeBSD 状态报告\n编辑日志\n目录\nFreeBSD 2026 年第三季度状态报告\nFreeBSD 2026 年第二季度状态报告\nFreeBSD 2026 年第一季度状态报告\nFreeBSD 2025 年第四季度状态报告\nFreeBSD 2025 年第三季度状态报告\nFreeBSD 2025 年第二季度状态报告\nFreeBSD 2025 年第一季度状态报告\nFreeBSD 2024 年第四季度状态报告\nFreeBSD 2024 年第三季度状态报告\nFreeBSD 2024 年第二季度状态报告\nFreeBSD 2024 年第一季度状态报告\nFreeBSD 2023 年第四季度状态报告\nFreeBSD 2023 年第三季度状态报告\nFreeBSD 2023 年第二季度状态报告\nFreeBSD 2023 年第一季度状态报告\nFreeBSD 2022 年第四季度状态报告\nFreeBSD 2022 年第三季度状态报告"
+++
# FreeBSD 状态报告 {#freebsd-状态报告}

本项目经过校对与审阅。

- 状态报告原文：<https://www.freebsd.org/status/>
- 作者：参见具体状态报告页面，全文翻译自 FreeBSD 项目
- 本文档部署地址：<https://book.bsdcn.org>

上游原文许可证：**只要明确标注来源并给予相应署名，就可全文转载或部分转载这些状态报告。**

FreeBSD 中文社区译制。本翻译项目遵循 [BSD 2-Clause 许可证](LICENSE)。

## 译者说明 {#译者说明}

- **底稿与依据**：译文以 `en/` 中的上游参考为唯一依据（2021 年起为 ADOC，2020 年及以前为 XML；2020 年第四季度为官网 HTML 快照），逐句对照复核；快照由 `script/collect_en.py` 采集或从官网获取，不纳入版本控制。全书共 104 篇译文。
- **质量流程**：每篇均按 [AGENTS.md](@/status/AGENTS.md) 的 S0–S6 流程对照原文全量校订，经三审三校六轮并递归至零发现；结构与对象门禁、术语与文本指标由 [tools/](tools) 下的脚本复核。
- **文件命名**：中文文件名由上游 slug 推导，如 `report-2026-07-2026-09` 对应 `2026/2026-Q3.md`。对应关系登记在 [tools/slug-map.yml](tools/slug-map.yml)，可用 `python tools/gen_slug_map.py --check` 校验。
- **术语**：正文指 FreeBSD Port 时一律写 Port（首字母大写）；Jail、bhyve、pkgbase、Ports Collection 等保留英文。完整规则见 [AGENTS.md](@/status/AGENTS.md) 与 [tools/glossary.yml](tools/glossary.yml)。
- **元信息**：每篇开头的“原文 / 版本 / 最后作者”三项取自上游页面页脚，链接与日期不随译文改写。
- **结构**：报告统一包含 `## 引言`、`## FreeBSD 团队报告`、`## 项目` 分组；标题由 `SUMMARY.md` 经 CI 同步，请勿直接改译文的 H1。
- **反馈**：发现误译、漏译或失效链接，请提 Issue 或 PR，并注明报告期次与段落。

## 页面说明 {#页面说明}

FreeBSD 开发模式的优势之一，在于其专注于集中化的设计与实现——操作系统由中央代码库统一维护，并通过集中管理的邮件列表进行讨论。这种模式能高度协调系统各组件的开发者，确保覆盖架构到代码风格等各方面的各项策略在整个系统中得以强制执行。然而随着 FreeBSD 开发社区的壮大，邮件列表流量与代码库修改频次与日俱增，即使是最专注的开发者也难以全面掌握代码库中的所有动态。

FreeBSD 状态报告机制正是为解决这一问题而设立，它为开发者提供了向社区通报其工作进展的渠道，无论这些开发基于中央代码库还是独立进行。每个项目及子项目都会附一段摘要说明，阐述自上次报告以来的进展。若属新项目或未提交过历史报告的项目，则会在状态信息前附加简短描述。

项目组会定期编写并发布特别状态报告，开发者峰会报告便是其中之一。开发者峰会为开发者提供面对面探讨项目相关议题的交流平台，所有有志为 FreeBSD 项目作出重大贡献的人士均可参与，这类峰会极具参与价值。

---

若你有意提交状态报告，或想了解状态报告的发布流程，请参阅 FreeBSD 项目的 [状态报告流程说明](https://docs.freebsd.org/en/articles/freebsd-status-report-process/)。
