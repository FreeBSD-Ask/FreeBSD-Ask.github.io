+++
title = "编辑日志"
template = "page.html"
weight = 2
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/CHANGELOG.md"
nav_key = "dragonflybsd/CHANGELOG"
edit_path = "CHANGELOG.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFlyBSD 中文文档", path = "@/dragonflybsd/_index.md" }
next = { title = "译者说明", path = "@/dragonflybsd/yi-zhe-shuo-ming.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "编辑日志\n编辑日志 { 编辑日志} 记录翻译进度、上游同步、校对与格式修复。日期使用 。 2026 12 16 { 2026 12 16} 项目启动 { 项目启动} 建立仓库骨架： 、 、 、 、 、 。 确定翻译范围：FAQ、General documentation、Handbook、DPorts usage、DPorts contributions、Code Bounties、Programming Projects、Research Projects。 上游源： ，初始版本钉 。 建立 （Rust， ），实现基线转换、图片清单与校验。 同步 107 个页面至 ；19 张图片下载至 。 记录上游路径缺陷：11 个 General documentation 页面与 2 个 Handbook 补充页位于 嵌套路径，中文输出归并到逻辑路径； 为死链。 记录图片缺失： 的 、 、 在上游为 404，中文页以译者注说明，不引用远程图片。 翻译完成 { 翻译完成} 全部 107 页翻译完成：FAQ 1 页、General documentation 83 页、Handbook 18 页、DPorts usage 1 页、DPorts contributions 1 页、Code Bounties 1 页、Programming Projects 1 页、Research Projects 1 页\n编辑日志 {#编辑日志}\n2026-12-16 {#_2026-12-16}\n项目启动 {#项目启动}\n翻译完成 {#翻译完成}\n待办 {#待办}\nCI {#ci}\n单 H1 规范化 {#单-h1-规范化}\n复核与补遗 {#复核与补遗}\n全局三校 {#全局三校}\n上游复核 {#上游复核}\n围栏化与 CI 调整 {#围栏化与-ci-调整}\n2026-12-17 {#_2026-12-17}\n全项目现代汉语复核 {#全项目现代汉语复核}\nCI 修复 {#ci-修复}\n英文源不再入库 {#英文源不再入库}\n术语调整：谷歌编程之夏 {#术语调整-谷歌编程之夏}\n2026-12-18 {#_2026-12-18}\n逐句双语深度校对 {#逐句双语深度校对}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 编辑日志 {#编辑日志}

记录翻译进度、上游同步、校对与格式修复。日期使用 `YYYY-MM-DD`。

## 2026-12-16 {#_2026-12-16}

### 项目启动 {#项目启动}

- 建立仓库骨架：`README.md`、`AGENTS.md`、`CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`COPYRIGHT`、`yi-zhe-shuo-ming.md`。
- 确定翻译范围：FAQ、General documentation、Handbook、DPorts usage、DPorts contributions、Code Bounties、Programming Projects、Research Projects。
- 上游源：`ikiwiki.git`，初始版本钉 `748c2b83e090bda601409f55e1e0e834c62e17c0`。
- 建立 `tools/sync-dfly-docs`（Rust，`#![forbid(unsafe_code)]`），实现基线转换、图片清单与校验。
- 同步 107 个页面至 `en/`；19 张图片下载至 `assets/`。
- 记录上游路径缺陷：11 个 General documentation 页面与 2 个 Handbook 补充页位于 `docs/docs/...` 嵌套路径，中文输出归并到逻辑路径；`handbook/mta` 为死链。
- 记录图片缺失：`VirtualKernelPeek` 的 `dbsd-vm.png`、`vaddr.png`、`vpte.png` 在上游为 404，中文页以译者注说明，不引用远程图片。

### 翻译完成 {#翻译完成}

- 全部 107 页翻译完成：FAQ 1 页、General documentation 83 页、Handbook 18 页、DPorts usage 1 页、DPorts contributions 1 页、Code Bounties 1 页、Programming Projects 1 页、Research Projects 1 页。
- 生成 `SUMMARY.md` 与 `mu-lu.md`，覆盖全部页面。
- `sync-dfly-docs check` 通过：0 断链、0 远程图片、0 直角引号、0 裸 HTML、SUMMARY 全覆盖。
- 修正 `howto_reinstall_hammer` 与 `HowToFromcvs` 的 H1；修正 `howtonewkerneldeveloper` 的站内绝对链接。
- 已知源文缺陷保留并标注：`handbook/mta` 死链、`VirtualKernelPeek` 三张缺失图、`Code_Bounties` 的 Paypal 页面缺失、上游 `docs/docs` 嵌套路径。

### 待办 {#待办}

- 逐句双语深度校对与术语统一（持续进行）。

### CI {#ci}

- 新增 `.github/workflows/mulu.yml`（SUMMARY → mu-lu）、`file-name-check.yml`（目录引用存在性）、`markdown-lint2.yml`（markdownlint）。
- 新增 `.github/.markdownlint.json`，按中文文档与上游格式关闭 MD001/014/026/030/034/036/046 等规则；`markdown-lint2.yml` 显式指定该配置，本地检查 115 个文件、0 问题。

### 单 H1 规范化 {#单-h1-规范化}

- 明确每页有且仅有一个 H1（页面标题，与 `SUMMARY.md` 一致）；不拆页，保持一页一 slug。
- 扩展 `sync-dfly-docs`：新增 `normalize` 子命令，把第二个及后续 H1 子树整体降一级，保留相对层级；`check` 增加唯一 H1 与 H1/SUMMARY 一致性校验，并补 4 个单元测试。
- 对 23 页执行标题降级，共调整 255 个标题；`GlossaryOfTerms` 由 20 个 H1 变为 1 个 H1 + 19 个 H2。
- 启用 markdownlint MD025；`sync-dfly-docs check` 与 markdownlint 均零问题。

### 复核与补遗 {#复核与补遗}

- `user/Comparison_with_Linux.md` 补译此前遗漏的“众多包过滤软件包”、SIGINFO、内核调试器、无二进制 blob、gcc 集成与 CCVER 切换、相对于 Linux 的劣势、设备表与命令表；gcc 输出按原文恢复为逐行代码块。
- `handbook/Booting.md` 恢复内核交接段落中第二处 `init(8)` 链接。
- 恢复 33 处被误降级的原文 H1：`Code_Bounties`、`GlossaryOfTerms`、`HowToUseUHIDD`、`HowToSetUpIpw2200`、`howtoslide`、`howtomovevmwaredisk`、`howtorecoverdataonhammerfs`、`HowToDebugVKernels`；页首 H1 仍为页面标题。
- `howtos/HowToSetupATFTPServer.md` 中游离的 `# pkill -HUP inetd` 纳入代码块，避免渲染为一级标题；`newhandbook/serial_communications.md` 补回原文“第 18 章”标题。
- `developer/alexh_todo.md` 自行添加的 IRC 小节标题改为译者注，保持原文结构。
- 核对全部页面：H1 数与原文一致或仅多出页标题，二至四级标题数与原文一致；`StandardsConformanceProject` 的表格分组标题属已说明的 GFM 适配例外。
- 修复渲染失真的代码块：`HowToSetupATFTPServer`、`HowToFilteringBridge`、`howto_reinstall_hammer`、`Configuration`、`serial_communications`、`HowToKde`、`luxh`、`HowToFirefoxandFlashplayer`、`how_to_get_to_the_desktop`、`HowToBuildKernelFromLiveCD` 等页中的命令与配置恢复为代码块，`#` 提示符不再被解析为标题。
- 清理正文中用作引号的 ASCII 单引号：技术标记改为行内代码，普通称谓改用“”；代码内字面量保持原样。
- 移除失效的页内脚注锚点与 `#index` 锚点，站内链接改指本地页面；处理规则记入 `yi-zhe-shuo-ming.md`。
- 移除 `.gitignore` 中误加的 `/en` 忽略规则，确保 `en/` 英文源归档与 `en/SOURCE.md` 随仓库发布。
- 复核标题、链接、图片、列表、数字与版本号、长英文残留及 CJK 空格；`sync-dfly-docs check` 与 markdownlint 均为零问题。

### 全局三校 {#全局三校}

- 按 `.work/proofread3/progress.tsv` 逐页逐段遍历全部 107 页，完成第三轮全量校对；期间补译与修正的内容按页记录如下。
- `handbook/Configuration.md`：修复 `fdisk(8)`、`gpt(8)`、`swapcache(8)` 等被拆散的链接与 `?command#...&sectionN` 形式的失效 URL；恢复 `syslog.conf`、`newsyslog.conf`、`crontab`、`/etc/hosts`、`rc.conf` 等被空行与缩进破坏的代码块；补齐三处缺失的 GFM 表头；删除失效脚注表与上游编辑注释；把章节交叉引用改为语义化链接或描述；翻译代码块内英文注释；更正 `dc1`→`em1`、`kern.maxfile`→`kern.maxfiles` 两处源文笔误并加译者注；整理 mbuf 容量算式。
- `handbook/Security.md`：修复 22 处 `?command#...&sectionN` 失效手册链接；解码代码块中的 `&lt;`/`&gt;` 实体；清理 IPFW 语法行中被转义方括号与三连星号造成的 Markdown 失真；把 IPsec 内核配置注释译为中文；修正“——次性”错字与失效脚注标记；把章节引用改为本地内核配置页链接；整理缺失图片占位与译者注。
- `newhandbook/serial_communications.md`：修复 8 处同型手册 URL；把“第 18 章/第 18.5.x 节”等引用改为语义化链接或上下文描述；恢复被转义方括号与星号破坏的 `tip` 语法；翻译 `gettytab`、`/etc/rc.serial` 等代码块内英文注释；修正 `ttyd0` 示例中的标记残留。
- 统一命令行提示符：全仓库普通用户提示符由 `%` 改为 `$`，root 提示符保持 `#`；移除 `hammer cleanup` 前的 `sudo`，改由 root 提示符表达权限。
- `README.md` 目录树代码块由禁止的 `text` 围栏改为 `sh`。
- 复跑 `sync-dfly-docs check`（0 问题）与 CI 同版本 markdownlint（0 错误）。

### 上游复核 {#上游复核}

- 复核上游 `ikiwiki.git`：HEAD 为 `d0b0e77dc8eb05208fb1f3149c065cd79ee860c9`，较 `748c2b8` 仅涉及 `HowToManageThisSite`、`sandbox`、`local.css`、`favicon.ico` 与 `robots.txt`，均不在 107 页翻译范围，页面正文无变化。
- 版本钉更新至 `d0b0e77dc8eb05208fb1f3149c065cd79ee860c9`，同步记录写入 `en/SOURCE.md`。
- 按“保留原文并加注”规则回退 `Configuration` 的 `dc1`、`kern.maxfile` 与 mbuf 算式三处更正，原文写法保留，译者注给出正确值。

### 围栏化与 CI 调整 {#围栏化与-ci-调整}

- 启动全仓库代码块围栏化与代码注释翻译，按页推进，进度记录在 `.work/fencepass/progress.tsv`。
- 新增 `.github/workflows/md-padding.yml`：使用 `huacnlee/autocorrect-action`（固定 SHA）与 `md-padding@1.10.0` 双重检查 CJK 空格与 Markdown 格式。
- 不新增外链检查工作流；站内链接与图片继续由 `sync-dfly-docs check` 校验，外部链接保持上游原样。
- 更新 `AGENTS.md`：非代码清单转 GFM 列表；源文错误保留原文并加注。

## 2026-12-17 {#_2026-12-17}

### 全项目现代汉语复核 {#全项目现代汉语复核}

- 按“现代汉语标准 + 去欧化”对全部 107 页逐段通读复核，分 10 组并行推进，进度记录在 `.work/eurostyle/progress.tsv`（已全部 done）。
- 修订范围：无施事“被”字句与被动堆叠、“对于……”式状语、“进行 + 名词”、“通过……来/以……”、“使得……能够”、长定语套叠、名词化滥用、“性/化/度”堆砌、语序生硬与超长句拆分；术语、事实、警告与限制条件保持不变。
- 共修改 66 个文件；`sync-dfly-docs check` 与 CI 同版本 markdownlint（115 文件）均为 0 问题。
- 复核中修复 3 处越界改动：`developer/GoogleSoCStudent.md` 多余空行（回退）、`howtos/swapcache.md` 警告改回规范提示块、`user/DragonFlyOnLaptops.md` 与 `developer/GEMdrmKMS.md` 回正偏离原意的措辞。
- `handbook/Users.md` 按英文源恢复 `adduser`、`rmuser`、`chpass`、`passwd`、`pw` 示例块中的逐行空行，保持代码块输出原样。

### CI 修复 {#ci-修复}

- 新增 `.autocorrectrc` 固定项目规则：引号与全角标点两侧不留空格、中文行文保留全角标点、连接号两侧不加空格、不改写代码块。
- 按 AutoCorrect 报告清理 38 个文件中的引号空格，并补修 5 处残留（括号内 URL 空格、闭引号后空格等）。
- 移除 `md-padding` 检查步骤：该工具会改写 URL 查询串（`?view=revision` → `?view = revision`）、缩进代码块内容（`bt=bugtracker` → `bt = bugtracker`），并给强调与链接强加空格，不适合作为硬门禁。
- `md-padding.yml` 更名为 `cjk-check.yml`，保留 AutoCorrect 检查；同步更新 `AGENTS.md` 的 CI 表。

### 英文源不再入库 {#英文源不再入库}

- 按项目决定，`en/` 英文源归档不再随仓库分发：从版本库删除 107 个 `.mdwn` 与 `SOURCE.md`，并在 `.gitignore` 增加 `/en/`。
- 同步信息与哈希在删除前复制到本地 `.work/source-record/SOURCE.md`（不入库）；校对改用 `.work/baseline/` 的 107 页英文基线。
- `README.md`、`AGENTS.md`、`CONTRIBUTING.md`、`yi-zhe-shuo-ming.md` 中的 `en/` 引用同步改为本地基线说明。

### 术语调整：谷歌编程之夏 {#术语调整-谷歌编程之夏}

- 全仓库统一把 Google Summer of Code、GSoC 及裸 SoC/Summer of Code 译为“谷歌编程之夏”，页面正文、`SUMMARY.md`、`mu-lu.md` 与 `documentation/index.md` 一并更新。
- 年份采用中文前置写法，如“2008 年谷歌编程之夏”；各页 H1 与 `SUMMARY.md` 条目保持一致。
- 页面 slug、文件名与链接路径保持不变；`developer/AMD64GSoC.md` 等链接文本改为对应页面标题。
- 更新 `yi-zhe-shuo-ming.md` 术语表：GSoC 与全称均译“谷歌编程之夏”。
- `README.md` 删除“致谢”一节。
- `sync-dfly-docs check`：0 问题。

## 2026-12-18 {#_2026-12-18}

### 逐句双语深度校对 {#逐句双语深度校对}

- 按 `.work/baseline/` 的 107 页英文基线，分 10 组逐段逐句核对全部中文页；只修正错误，不做风格润色。
- 共修正约 90 处，涉及 49 个文件；`sync-dfly-docs check` 与 CI 同版本 markdownlint 均为 0 问题。
- 主要修正类型：漏译与截断、修饰关系与指代错误、增译、数量与版本号失真、术语不一致、逻辑关系反转、代码块内容被误译。
- 典型修正：
  - `developer/DragonFly_BSD_License.md`：`ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE` 由“与源自本软件的使用或其他交易有关”改正为“因使用本软件而以任何方式产生”，删除原文没有的“其他交易”，两段 BSD 许可同步修正。
  - `handbook/index.md`：实测 `https://www.dragonflybsd.org/handbook/mta/` 返回 200，`docs/handbook/mta` 返回 404，恢复第 11 项链接并更正译者注。
  - `developer/AMD64GSoC.md`：补回 `with human intelligence` 与 `escape to prompt`（按 Esc 转到提示符）。
  - `developer/NetMP.md`：补回 `except Jonathan Stuart` 的例外关系。
  - `developer/Code_Bounties.md`：修正付款时限“不少于 72 小时内”的自相矛盾表述。
  - `handbook/UnixBasics.md`、`handbook/ConfigureKernel.md`、`handbook/introduction.md`、`handbook/vkernel.md` 等：修正主语、数量级、注释状态与漏译。
  - `howtos/HowToPF6and4.md`、`howtos/howto_reinstall_hammer.md`：恢复被译成中文说明的注释掉的 pf 规则与 fdisk 原始提示语。
  - `howtos/nvmm.md`：恢复上游笔误链接 `test/nvmm/deomo`，并加译者注说明正确路径。
- 对源文自身错误按既定规则保留原文并加注：IPsec 入站“加密它”、`chroot(8)` 被称作系统调用、`gpt label` 漏设备参数、`EDITOR` 路径与 8 EB 换算、Mesa 驱动名、`cu115200` 速率、EAP-TTLS 首句等。
- `README.md` 将“逐句双语深度校对”标记为完成。
