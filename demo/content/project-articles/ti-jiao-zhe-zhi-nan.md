+++
title = "提交者指南"
template = "page.html"
weight = 6
date = 2026-12-15T22:41:51+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/ti-jiao-zhe-zhi-nan.md"
nav_key = "project-articles/ti-jiao-zhe-zhi-nan"
edit_path = "ti-jiao-zhe-zhi-nan.md"
updated = "2026-12-15T22:41:51+08:00"
prev = { title = "参与 FreeBSD", path = "@/project-articles/wei-freebsd-zuo-gong-xian.md" }
next = { title = "构建 FreeBSD 基本系统软件包仓库", path = "@/project-articles/gou-jian-ni-zi-ji-de-freebsd-geng-xin-fu-wu-qi.md" }
font_preload = [5, 6, 7, 8, 9, 10, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "提交者指南\n提交者指南 { 提交者指南} 原文：Committer's Guide 摘要 { 摘要} 面向 FreeBSD 提交者的入门资料，涵盖权限类型、Git 用法、提交规范、许可证与协作流程。 1. 管理细节 { 1 管理细节} 项目 内容 登录方式 ssh(1)，仅支持协议 2 主 shell 主机 参考机器 、 （另见 FreeBSD 项目主机） SMTP 主机 （另见后文“SMTP 访问配置”一节） Git 仓库 Git 仓库 Git 仓库 内部邮件列表 developers（正式名称为 all developers）、doc developers、doc committers、ports developers、ports committers、src developers、src committers。（每个项目仓库都有自己的 developers 与 committers 邮件列表。这些列表的归档保存在 上的 /local/mail/repository name developers archive 与 /local/mail/repository name committers archive 中。） Core 团队月度报告 集群上的 /home/core/public/reports Ports 管理团队月度报告 集群上的 /home/portmgr/public/mon\n提交者指南 {#提交者指南}\n摘要 {#摘要}\n1. 管理细节 {#_1-管理细节}\n2. FreeBSD 的 OpenPGP 密钥 {#_2-freebsd-的-openpgp-密钥}\n2.1. 创建密钥 {#_2-1-创建密钥}\n3. FreeBSD 集群的 Kerberos 与 LDAP Web 密码 {#_3-freebsd-集群的-kerberos-与-ldap-web-密码}\n4. 提交权限类型 {#_4-提交权限类型}\n4.1. 在其他代码树中活动的策略 {#_4-1-在其他代码树中活动的策略}\n4.1.1. 一般准则 {#_4-1-1-一般准则}\n4.1.2. 非显而易见的改动 {#_4-1-2-非显而易见的改动}\n4.1.3. 获取额外的提交权限 {#_4-1-3-获取额外的提交权限}\n4.1.4. 文档的隐式（一揽子）批准 {#_4-1-4-文档的隐式-一揽子-批准}\n5. Git 入门 {#_5-git-入门}\n5.1. Git 基础 {#_5-1-git-基础}\n5.2. Git 简明入门 {#_5-2-git-简明入门}\n5.2.1. 适用范围 {#_5-2-1-适用范围}\n5.2.2. 开发者入门 {#_5-2-2-开发者入门}\n5.2.2.1. 日常使用 {#_5-2-2-1-日常使用}\n5.2.2.2. “admin”分支 {#_5-2-2-2-admin-分支}\n5.2.3. 与 FreeBSD src 树保持同步 {#_5-2-3-与-freebsd-src-树保持同步}\n5.2.3.1. 分支名 {#_5-2-3-1-分支名}\n5.2.3.2. 仓库 {#_5-2-3-2-仓库}\n5.2.3.3. 完整克隆 {#_5-2-3-3-完整克隆}\n5.2.3.4. 浅克隆 {#_5-2-3-4-浅克隆}\n5.2.3.5. 构建 {#_5-2-3-5-构建}\n5.2.3.6. 更新 {#_5-2-3-6-更新}\n5.2.4. 选择特定版本 {#_5-2-4-选择特定版本}\n5.2.5. 二分查找 {#_5-2-5-二分查找}\n5.2.6. 使用 GnuPG 为提交、标签与推送签名 {#_5-2-6-使用-gnupg-为提交、标签与推送签名}\n5.2.6.1. 验证签名 {#_5-2-6-1-验证签名}\n5.2.7. Ports 相关注意事项 {#_5-2-7-ports-相关注意事项}\n5.2.7.1. 提交信息格式 {#_5-2-7-1-提交信息格式}\n5.2.8. 管理本地改动 {#_5-2-8-管理本地改动}\n5.2.8.1. 保留本地改动 {#_5-2-8-1-保留本地改动}\n5.2.8.2. 保留本地分支 {#_5-2-8-2-保留本地分支}\n5.2.8.2.1. 创建分支 {#_5-2-8-2-1-创建分支}\n5.2.8.2.2. 该更新了 {#_5-2-8-2-2-该更新了}\n5.2.8.3. 切换到其他 FreeBSD 分支 {#_5-2-8-3-切换到其他-freebsd-分支}\n5.3. MFC（Merge From Current）流程 {#_5-3-mfc-merge-from-current-流程}\n5.3.1. 摘要 {#_5-3-1-摘要}\n5.3.2. 单提交 MFC {#_5-3-2-单提交-mfc}\n5.3.3. MFC 到 RELENG 分支 {#_5-3-3-mfc-到-releng-分支}\n5.3.4. 多提交 MFC {#_5-3-4-多提交-mfc}\n把第一个之后的每个提交标记为“squash”\n必要时更新提交信息，以反映该提交的所有要素。\n务必保留“cherry picked from”各行。\n5.3.5. MFC 第三方导入 {#_5-3-5-mfc-第三方导入}\n5.3.6. 重做 MFC {#_5-3-6-重做-mfc}\n5.3.7. 做 MFC 时的考量 {#_5-3-7-做-mfc-时的考量}\n5.3.8. 查找可 MFC 的哈希 {#_5-3-8-查找可-mfc-的哈希}\n5.3.9. 提交信息规范 {#_5-3-9-提交信息规范}\n5.3.9.1. 标记 MFC {#_5-3-9-1-标记-mfc}\n5.3.9.2. 是否裁剪元数据？ {#_5-3-9-2-是否裁剪元数据}\n5.4. 使用 Git 做第三方导入 {#_5-4-使用-git-做第三方导入}\n5.4.1. 分支命名约定 {#_5-4-1-分支命名约定}\n5.4.2. 更新旧的第三方导入 {#_5-4-2-更新旧的第三方导入}\n5.4.3. 更新第三方分支中的源码 {#_5-4-3-更新第三方分支中的源码}\n5.4.4. 更新 FreeBSD 中的副本 {#_5-4-4-更新-freebsd-中的副本}\n5.4.5. 更新 FreeBSD 源码树 {#_5-4-5-更新-freebsd-源码树}\n5.4.6. 将改动变基到最新 FreeBSD 源码树 {#_5-4-6-将改动变基到最新-freebsd-源码树}\n5.4.7. 推送改动 {#_5-4-7-推送改动}\n5.4.8. 需要时如何重做 {#_5-4-8-需要时如何重做}\n5.5. 创建新的第三方分支 {#_5-5-创建新的第三方分支}\n5.5.1. 创建仓库 {#_5-5-1-创建仓库}\n5.5.2. 复制源码进来 {#_5-5-2-复制源码进来}\n5.5.3. 现在把它导入我们的仓库 {#_5-5-3-现在把它导入我们的仓库}\n5.5.4. 打标签并推送 {#_5-5-4-打标签并推送}\n用 git show 确认提交无误\n5.5.5. 终于可以合并进基本树了 {#_5-5-5-终于可以合并进基本树了}\n用 git show 确认提交无误\n5.5.5.1. 保持同步 {#_5-5-5-1-保持同步}\n5.5.5.2. 该把改动推送到上游了 {#_5-5-5-2-该把改动推送到上游了}\n5.5.5.3. 该把改动推送到上游了（另一种做法） {#_5-5-5-3-该把改动推送到上游了-另一种做法}\n5.5.5.4. 查找 Subversion 修订号 {#_5-5-5-4-查找-subversion-修订号}\n5.6. Git 常见问题 {#_5-6-git-常见问题}\n5.6.1. 用户 {#_5-6-1-用户}\n5.6.1.1. 只有一份仓库副本时，如何同时跟踪 -current 与 -stable？ {#_5-6-1-1-只有一份仓库副本时-如何同时跟踪-current-与-stable}\n上游改动已在本地，当前树已更新\n你的 stable/12 也已更新\n5.6.2. 开发者 {#_5-6-2-开发者}\n5.6.2.1. 糟糕！我提交到了 `main`，而不是别的分支 {#_5-6-2-1-糟糕-我提交到了-main-而不是别的分支}\n5.6.2.2. 我把改动提交到了错误的分支 {#_5-6-2-2-我把改动提交到了错误的分支}\n当前位于 wilma 分支\n当前位于 wilma 分支\n5.6.2.3. 糟糕！我执行了 `git pull`，它生成了一个合并提交，怎么办？ {#_5-6-2-3-糟糕-我执行了-git-pull-它生成了一个合并提交-怎么办}\n5.6.2.4. 混合与匹配分支 {#_5-6-2-4-混合与匹配分支}\n5.6.2.5. 加入 FreeBSD GitHub 组织 {#_5-6-2-5-加入-freebsd-github-组织}\n5.6.3. 克隆与镜像 {#_5-6-3-克隆与镜像}\n5.7. 与他人协作 {#_5-7-与他人协作}\n5.8. 落地 GitHub 拉取请求 {#_5-8-落地-github-拉取请求}\n6. 版本控制历史 {#_6-版本控制历史}\n7. 设置、约定与传统 {#_7-设置、约定与传统}\n7.1. 致新提交者 {#_7-1-致新提交者}\n7.2. 面向所有人 {#_7-2-面向所有人}\n7.2.1. SMTP 访问设置 {#_7-2-1-smtp-访问设置}\n7.2.1.1. 使用本地 MTA 把邮件转发到 FreeBSD.org SMTP 服务 {#_7-2-1-1-使用本地-mta-把邮件转发到-freebsd-org-smtp-服务}\n7.3. 导师 {#_7-3-导师}\n8. 提交前审核 {#_8-提交前审核}\n9. 提交后 LLM 审核 {#_9-提交后-llm-审核}\n10. 提交日志消息 {#_10-提交日志消息}\n10.1. 为什么提交信息重要？ {#_10-1-为什么提交信息重要}\n10.2. 从主题行开始 {#_10-2-从主题行开始}\n10.3. 保持主题行简短 {#_10-3-保持主题行简短}\n10.4. 如适用，为主题行加上组件前缀 {#_10-4-如适用-为主题行加上组件前缀}\n10.5. 主题首字母大写 {#_10-5-主题首字母大写}\n10.6. 主题行不以标点结尾 {#_10-6-主题行不以标点结尾}\n10.7. 用空行分隔主题与正文 {#_10-7-用空行分隔主题与正文}\n10.8. 将消息限制在 72 列 {#_10-8-将消息限制在-72-列}\n10.9. 使用现在时、命令式语气 {#_10-9-使用现在时、命令式语气}\n10.10. 关注做了什么和为什么，而非怎么做 {#_10-10-关注做了什么和为什么-而非怎么做}\n10.11. 考虑提交信息的某些部分是否更适合写成代码注释 {#_10-11-考虑提交信息的某些部分是否更适合写成代码注释}\n10.12. 为将来的自己写提交信息 {#_10-12-为将来的自己写提交信息}\n10.13. 提交信息应能独立成立 {#_10-13-提交信息应能独立成立}\n10.14. 在页脚中包含适当的元数据 {#_10-14-在页脚中包含适当的元数据}\n11. 新文件的首选许可证 {#_11-新文件的首选许可证}\n12. 跟踪授予 FreeBSD 项目的许可证 {#_12-跟踪授予-freebsd-项目的许可证}\n13. 源代码树中的 SPDX 标签 {#_13-源代码树中的-spdx-标签}\n14. 开发者关系 {#_14-开发者关系}\n15. 有疑问时…… {#_15-有疑问时}\n16. Bugzilla {#_16-bugzilla}\n17. Phabricator {#_17-phabricator}\n18. 谁是谁 {#_18-谁是谁}\n19. SSH 快速入门指南 {#_19-ssh-快速入门指南}\n20. Coverity(R) 对 FreeBSD 提交者的可用性 {#_20-coverity-r-对-freebsd-提交者的可用性}\n21. FreeBSD 提交者规则大全 {#_21-freebsd-提交者规则大全}\n21.1. 细则 {#_21-1-细则}\n21.2. 多架构政策 {#_21-2-多架构政策}\n21.3. 多编译器政策 {#_21-3-多编译器政策}\n21.3.1. 当前的编译器版本 {#_21-3-1-当前的编译器版本}\n21.4. 其他建议 {#_21-4-其他建议}\n21.5. 弃用功能 {#_21-5-弃用功能}\n21.6. 隐私与保密 {#_21-6-隐私与保密}\n22. 对多种架构的支持 {#_22-对多种架构的支持}\n22.1. 总体意图声明 {#_22-1-总体意图声明}\n22.2. 平台目标 {#_22-2-平台目标}\n22.2.1. 一级：完全支持的架构 {#_22-2-1-一级-完全支持的架构}\n22.2.2. 二级：开发中与细分架构 {#_22-2-2-二级-开发中与细分架构}\n22.2.3. 三级：实验性架构 {#_22-2-3-三级-实验性架构}\n22.2.4. 不受支持的架构 {#_22-2-4-不受支持的架构}\n22.3. 更改架构层级的政策 {#_22-3-更改架构层级的政策}\n23. Ports 专门常见问题 {#_23-ports-专门常见问题}\n23.1. 新增 Port {#_23-1-新增-port}\n23.1.1. 如何新增 Port？ {#_23-1-1-如何新增-port}\n23.1.2. 新增 Port 时还需要了解什么？ {#_23-1-2-新增-port-时还需要了解什么}\n23.2. 删除现有 Port {#_23-2-删除现有-port}\n23.2.1. 如何删除现有 Port？ {#_23-2-1-如何删除现有-port}\n23.3. 如何把 Port 移动到新位置？ {#_23-3-如何把-port-移动到新位置}\n23.4. 如何把 Port 复制到新位置？ {#_23-4-如何把-port-复制到新位置}\n23.5. Ports 冻结 {#_23-5-ports-冻结}\n23.5.1. 什么是“Ports 冻结”？ {#_23-5-1-什么是-ports-冻结}\n23.6. 季度分支 {#_23-6-季度分支}\n23.6.1. 申请把提交合并到季度分支的授权需要什么流程？ {#_23-6-1-申请把提交合并到季度分支的授权需要什么流程}\n23.6.2. 把提交合并到季度分支的流程是什么？ {#_23-6-2-把提交合并到季度分支的流程是什么}\n23.7. 创建新类别 {#_23-7-创建新类别}\n23.7.1. 创建新类别的流程是什么？ {#_23-7-1-创建新类别的流程是什么}\n23.7.2. 实现新的物理类别需要做什么？ {#_23-7-2-实现新的物理类别需要做什么}\n23.7.3. 实现新的虚拟类别需要做什么？ {#_23-7-3-实现新的虚拟类别需要做什么}\n23.8. 其他问题 {#_23-8-其他问题}\n23.8.1. 有哪些改动可以在不征求维护者批准的情况下提交？ {#_23-8-1-有哪些改动可以在不征求维护者批准的情况下提交}\n23.8.2. 如何知道我的 Port 是否能正确构建？ {#_23-8-2-如何知道我的-port-是否能正确构建}\n23.8.3. 我新增了 Port。需要把它加入 INDEX 吗？ {#_23-8-3-我新增了-port。需要把它加入-index-吗}\n23.8.4. 还有哪些文件我不可以改动？ {#_23-8-4-还有哪些文件我不可以改动}\n23.8.5. 当 Port 的 distfile 在版本号未变的情况下发生变化时，更新其校验和的正确流程是什么？ {#_23-8-5-当-port-的-distfile-在版本号未变的情况下发生变化时-更新其校验和的正确流程是什么}\n23.8.6. 如何申请对 Ports 树进行实验性测试构建（exp-run）？ {#_23-8-6-如何申请对-ports-树进行实验性测试构建-exp-run}\n24. 非提交者开发者特有的问题 {#_24-非提交者开发者特有的问题}\n25. 关于分析 {#_25-关于分析}\n26. 其他问题 {#_26-其他问题}\n26.1. 我可以用 FreeBSD 开发者 People 页面发布个人或项目信息吗？ {#_26-1-我可以用-freebsd-开发者-people-页面发布个人或项目信息吗}\n26.2. 邮件列表归档存放在哪里？ {#_26-2-邮件列表归档存放在哪里}\n26.3. 我想指导一位新提交者。需要遵循什么流程？ {#_26-3-我想指导一位新提交者。需要遵循什么流程}\n27. FreeBSD 提交者的福利与特权 {#_27-freebsd-提交者的福利与特权}\n27.1. 认可 {#_27-1-认可}\n27.2. Gandi.net {#_27-2-gandi-net}\n27.3. rsync.net {#_27-3-rsync-net}\n27.4. Watchgoose {#_27-4-watchgoose}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 提交者指南 {#提交者指南}

- 原文：[Committer's Guide](https://docs.freebsd.org/en/articles/committers-guide/)

## 摘要 {#摘要}

面向 FreeBSD 提交者的入门资料，涵盖权限类型、Git 用法、提交规范、许可证与协作流程。

## 1. 管理细节 {#_1-管理细节}

| 项目 | 内容 |
| --- | --- |
| 登录方式 | [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html)，仅支持协议 2 |
| 主 shell 主机 | `freefall.FreeBSD.org` |
| 参考机器 | `ref*.FreeBSD.org`、`universe*.freeBSD.org`（另见 [FreeBSD 项目主机](https://www.FreeBSD.org/internal/machines/)） |
| SMTP 主机 | `smtp.FreeBSD.org:587`（另见后文“SMTP 访问配置”一节） |
| `src/` Git 仓库 | `ssh://git@gitrepo.FreeBSD.org/src.git` |
| `doc/` Git 仓库 | `ssh://git@gitrepo.FreeBSD.org/doc.git` |
| `ports/` Git 仓库 | `ssh://git@gitrepo.FreeBSD.org/ports.git` |
| 内部邮件列表 | developers（正式名称为 all-developers）、doc-developers、doc-committers、ports-developers、ports-committers、src-developers、src-committers。（每个项目仓库都有自己的 -developers 与 -committers 邮件列表。这些列表的归档保存在 `freefall.FreeBSD.org` 上的 **/local/mail/repository-name-developers-archive** 与 **/local/mail/repository-name-committers-archive** 中。） |
| Core 团队月度报告 | `FreeBSD.org` 集群上的 **/home/core/public/reports** |
| Ports 管理团队月度报告 | `FreeBSD.org` 集群上的 **/home/portmgr/public/monthly-reports** |
| 值得注意的 `src/` Git 分支 | `stable/n`（`n`-STABLE）、`main`（-CURRENT） |

连接项目主机需要使用 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html)。更多信息见后文“SSH 快速入门指南”一节。

实用链接：

- [FreeBSD 项目内部页面](https://www.FreeBSD.org/internal/)
- [FreeBSD 项目主机](https://www.FreeBSD.org/internal/machines/)
- [FreeBSD 项目管理团队](https://www.FreeBSD.org/administration/)

## 2. FreeBSD 的 OpenPGP 密钥 {#_2-freebsd-的-openpgp-密钥}

FreeBSD 项目使用符合 OpenPGP（*Pretty Good Privacy*）标准的加密密钥来验证提交者的身份。携带 SSH 公钥这类重要信息的邮件可以用 OpenPGP 密钥签名，以证明它们确实来自该提交者。更多信息见 Michael Lucas 所著的 [PGP & GPG: Email for the Practical Paranoid](https://nostarch.com/releases/pgp_release.pdf) 与 [Pretty Good Privacy](https://en.wikipedia.org/wiki/Pretty_Good_Privacy)。

### 2.1. 创建密钥 {#_2-1-创建密钥}

可以沿用已有的密钥，但应先用 **documentation/tools/checkkey.sh** 检查。这种情况下，请确保该密钥带有 FreeBSD 用户 ID。

对于还没有 OpenPGP 密钥，或需要新密钥以满足 FreeBSD 安全要求的人，下面演示如何生成。

1. 安装 **security/gnupg**。在 **~/.gnupg/gpg.conf** 中加入以下各行，为签名与新密钥的首选项设置最低可接受的默认值（详见 [GnuPG 选项文档](https://www.gnupg.org/documentation/manuals/gnupg/GPG-Options.html)）：

```sh,label=sh
   # 用于签名的首选算法排序列表（从最强到最弱）
   personal-digest-preferences SHA512 SHA384 SHA256 SHA224
   # 新密钥的默认首选项
   default-preference-list SHA512 SHA384 SHA256 SHA224 AES256 CAMELLIA256 AES192 CAMELLIA192 AES CAMELLIA128 CAST5 BZIP2 ZLIB ZIP Uncompressed
```

2. 生成密钥：

```sh,label=sh
   % gpg --full-gen-key
   gpg (GnuPG) 2.1.8; Copyright (C) 2015 Free Software Foundation, Inc.
   This is free software: you are free to change and redistribute it.
   There is NO WARRANTY, to the extent permitted by law.

   Warning: using insecure memory!
   Please select what kind of key you want:
      (1) RSA and RSA (default)
      (2) DSA and Elgamal
      (3) DSA (sign only)
      (4) RSA (sign only)
   Your selection? 1
   RSA keys may be between 1024 and 4096 bits long.
   What keysize do you want? (2048) 2048
   Requested keysize is 2048 bits
   Please specify how long the key should be valid.
   	 0 = key does not expire
         <n>  = key expires in n days
         <n>w = key expires in n weeks
         <n>m = key expires in n months
         <n>y = key expires in n years
   Key is valid for? (0) 3y
   Key expires at Wed Nov  4 17:20:20 2015 MST
   Is this correct? (y/N) y
   GnuPG needs to construct a user ID to identify your key.

   Real name: Chucky Daemon
   Email address: notreal@example.com
   Comment:
   You selected this USER-ID:
   "Chucky Daemon <notreal@example.com>"

   Change (N)ame, (C)omment, (E)mail or (O)kay/(Q)uit? o
   You need a Passphrase to protect your secret key.
```

上文输出中几处取值的说明：

- `2048`：2048 位密钥配合三年有效期，在 2022 年 10 月时能提供足够的保护。
- `3y`：三年的密钥寿命足以让因算力提升而变弱的密钥被淘汰，同时又足够长，可减少密钥管理上的麻烦。
- `Real name`：此处填写你的真实姓名，最好与政府签发的身份证件上的姓名一致，便于他人核实你的身份。有助于他人识别你的信息可以填在 `Comment` 一栏。

输入电子邮件地址后，会要求输入口令。创建安全口令的方法众说纷纭。这里不推荐某一种做法，而是给出介绍各种方法的站点链接：https://world.std.com/~reinhold/diceware.html、https://www.iusmentis.com/security/passphrasefaq/、https://xkcd.com/936/、https://en.wikipedia.org/wiki/Passphrase。

请保护好私钥与口令。如果私钥或口令可能已经泄露或被他人获取，应立即通知 [accounts@FreeBSD.org](mailto:accounts@FreeBSD.org) 并吊销该密钥。

提交新密钥的步骤见后文“新提交者操作步骤”一节。

## 3. FreeBSD 集群的 Kerberos 与 LDAP Web 密码 {#_3-freebsd-集群的-kerberos-与-ldap-web-密码}

访问 FreeBSD 集群的某些服务需要 Kerberos 密码。该密码同时充当 LDAP Web 密码，因为集群中的 LDAP 会把认证请求代理给 Kerberos。需要此密码的服务包括：

- [Bugzilla](https://bugs.freebsd.org/bugzilla)

要在 FreeBSD 集群中新建 Kerberos 账户，或使用随机密码生成器重置已有账户的 Kerberos 密码：

```sh,label=sh
% ssh kpasswd.freebsd.org
```

> **注意**
>
>此操作必须在 FreeBSD.org 集群之外的机器上执行。

也可以登录 `freefall.FreeBSD.org` 后手动设置 Kerberos 密码：

```sh,label=sh
% kpasswd
```

> **注意**
>
>如果此前从未使用过 FreeBSD.org 集群中需要 Kerberos 认证的服务，会显示 `Client unknown`。该错误表示必须先用上文介绍的 `ssh kpasswd.freebsd.org` 方式初始化 Kerberos 账户。

## 4. 提交权限类型 {#_4-提交权限类型}

FreeBSD 仓库由若干部分组成，它们共同支撑基础操作系统源代码、文档、第三方应用 Ports 基础设施以及各种受维护的工具。分配 FreeBSD 提交权限时，会指明该权限可用于代码树的哪些区域。通常，与某项权限关联的区域反映了是谁批准了这项提交权限的分配。之后还可能追加新的授权区域：出现这种情况时，提交者应针对该代码树区域遵循常规的提交权限分配流程，向相应的负责机构申请批准，并可能需要在一段时间内由该区域的导师指导。

在“授权区域”这一概念出现之前分配的提交权限，可能适用于代码树的许多部分。然而，常识要求：此前未在某个代码树区域工作过的提交者，应在提交前申请评审、向相应的负责方申请批准，和/或与导师合作。由于代码维护规则因代码树区域而异，这样做既有利于在陌生区域工作的提交者，也有利于在该代码树上工作的其他人。

无论工作发生在代码树的哪个区域，都鼓励提交者把为工作申请评审作为常规开发流程的一部分。

### 4.1. 在其他代码树中活动的策略 {#_4-1-在其他代码树中活动的策略}

提交者在本职区域之外工作时，应当依靠良好的判断力。[跨仓库提交策略](https://www.freebsd.org/internal/cross-repo-commits/) 描述了整体框架。以下准则适用：

#### 4.1.1. 一般准则 {#_4-1-1-一般准则}

以下改动不需要目标仓库中提交者的评审或批准：

- 所有提交者都可以修改 **src/share/misc/committers-\*.dot**、**src/usr.bin/calendar/calendars/calendar.freebsd** 与 **ports/astro/xearth/files**。
- 所有提交者都可以提交 **src** 中文件上的文档改动，例如手册页、README、fortune 数据库、日历文件以及注释修正，但须遵循提交的一般注意事项。
- 明显的琐碎修正——拼写错误、失效链接及类似的简单更正——任何提交者都可以提交到任何仓库（另见后文“文档的隐式（一揽子）批准”一节）。
- 如果你最近引入了易于解决的构建中断，可以直接修复；不过对于任何非琐碎的问题，回滚并做完整评审通常更好。

#### 4.1.2. 非显而易见的改动 {#_4-1-2-非显而易见的改动}

对于本节所述之外的改动，提交者应向目标仓库中持有相应权限的提交者申请评审。拿不准时就申请评审，即使你在该仓库已有提交权限。务必测试构建并试运行，或阅读受改动影响的文件。

#### 4.1.3. 获取额外的提交权限 {#_4-1-3-获取额外的提交权限}

提交者可以按常规流程获取额外权限：找到一位导师，由导师视情况向 srcmgr、doceng 或 portmgr 推荐。

#### 4.1.4. 文档的隐式（一揽子）批准 {#_4-1-4-文档的隐式-一揽子-批准}

某些类型的修正拥有 `doceng` 团队的“一揽子批准”，任何提交者都可以在 doc 代码树的任何部分修复这类问题。如果作者没有 doc 提交权限，这些修正也不需要 doc 提交者的批准或评审。

一揽子批准适用于以下类型的修正：

- 拼写错误
- 琐碎修正：标点、URL、日期、路径与文件名中的过时或错误信息，以及其他可能使读者困惑的常见错误。

多年来，doc 代码树中也曾给过一些隐式批准。下面列出最常见的情况：

- **documentation/content/en/books/porters-handbook/versions/_index.adoc** 的改动：主要是 src 提交者在维护 [FreeBSD_version 取值（Porter's Handbook）](https://docs.freebsd.org/en/books/porters-handbook/versions/)。
- **doc/shared/contrib-additional.adoc** 的改动：维护[其他 FreeBSD 贡献者](https://docs.freebsd.org/en/articles/contributors/#contrib-additional)。
- “新提交者操作步骤”一节中与 doc 相关的内容。
- 安全公告、勘误通知与发布公告：由安全官（Security Officer）与发布工程（Release Engineering）团队使用。
- **website/content/en/donations/donors.adoc** 的改动：由捐赠团队使用。

提交前必须做构建测试；详见 [FreeBSD 新贡献者文档项目入门](https://docs.freebsd.org/en/books/fdp-primer/) 中“概述”与“FreeBSD 文档构建流程”两节。

## 5. Git 入门 {#_5-git-入门}

### 5.1. Git 基础 {#_5-1-git-基础}

搜索“Git Primer”会得到不少不错的入门材料。Daniel Miessler 的 [A git primer](https://danielmiessler.com/study/git/) 与 Willie Willus 的 [Git - Quick Primer](https://gist.github.com/williewillus/068e9a8543de3a7ef80adb2938657b6b) 都是很好的概览。Git 官方书籍内容完整，但篇幅长得多：https://git-scm.com/book/en/v2。另有网站 https://dangitgit.com/ 汇总 Git 常见的坑与陷阱，需要时可依其指导修复问题。最后，一篇[面向计算机科学专业读者的介绍](https://eagain.net/articles/git-for-computer-scientists/)在解释 Git 的世界观方面对不少人很有帮助。

本文假定你已读过上述材料，并尽量不赘述基础内容（但仍会简要涉及）。

### 5.2. Git 简明入门 {#_5-2-git-简明入门}

这份入门材料的范围不及旧的 Subversion 入门材料，但应当覆盖基础内容。

#### 5.2.1. 适用范围 {#_5-2-1-适用范围}

如果你想下载 FreeBSD、从源码编译并以此方式保持更新，这份材料正适合你。它涵盖获取源码、更新源码、二分查找，并简要涉及如何处理少量本地改动。它只讲基础，并尽量给出深入材料的指引，供读者在基础不足时参考。本指南的其他章节涵盖与参与项目贡献有关的进阶主题。

本节的目标是点明跟踪源码所需的那些 Git 功能。这些内容假设读者对 Git 有基本了解。网上有大量 Git 入门材料，但 [Git Book](https://git-scm.com/book/en/v2) 讲解得比较好。

#### 5.2.2. 开发者入门 {#_5-2-2-开发者入门}

本节说明提交者（committer）如何获得读写权限，以推送来自开发者或贡献者的提交。

##### 5.2.2.1. 日常使用 {#_5-2-2-1-日常使用}

> **注意**
>
> 下例中请把 `${repo}` 替换为所需的 FreeBSD 仓库名：`doc`、`ports` 或 `src`。

- 克隆仓库：

```sh,label=sh
   % git clone -o freebsd --config remote.freebsd.fetch='+refs/notes/*:refs/notes/*' https://git.freebsd.org/${repo}.git
```

  此后你的远端应当指向官方镜像：

```sh,label=sh
   % git remote -v
   freebsd  https://git.freebsd.org/${repo}.git (fetch)
   freebsd  https://git.freebsd.org/${repo}.git (push)
```

- 配置 FreeBSD 提交者信息：

  repo.freebsd.org 上的提交钩子会检查“Commit”字段是否与该提交者在 FreeBSD.org 的信息一致。取得推荐配置最简单的办法是在 freefall 上执行 **/usr/local/bin/gen-gitconfig.sh** 脚本：

```sh,label=sh
   % gen-gitconfig.sh
   [...]
   % git config user.name (your name in gecos)
   % git config user.email (your login)@FreeBSD.org
```

- 设置推送 URL：

```sh,label=sh
   % git remote set-url --push freebsd git@gitrepo.freebsd.org:${repo}.git
```

  此后抓取与推送使用不同的 URL，这是最高效的配置：

```sh,label=sh
   % git remote -v
   freebsd  https://git.freebsd.org/${repo}.git (fetch)
   freebsd  git@gitrepo.freebsd.org:${repo}.git (push)
```

  再次提醒，`gitrepo.freebsd.org` 已被规范化为 `repo.freebsd.org`。

- 安装提交信息模板钩子：

  doc 仓库：

```sh,label=sh
   % cd .git/hooks
   % ln -s ../../.hooks/prepare-commit-msg
```

  ports 仓库：

```sh,label=sh
   % git config --add core.hooksPath .hooks
```

  src 仓库：

```sh,label=sh
   % cd .git/hooks
   % ln -s ../../tools/tools/git/hooks/prepare-commit-msg
```

##### 5.2.2.2. “admin”分支 {#_5-2-2-2-admin-分支}

每个仓库中的 `access` 与 `mentors` 文件存放在一个孤立分支 `internal/admin` 上。

下例演示如何把 `internal/admin` 分支检出为名为 `admin` 的本地分支：

```sh,label=sh
% git config --add remote.freebsd.fetch '+refs/internal/*:refs/internal/*'
% git fetch
% git checkout -b admin internal/admin
```

另一种做法是为 `admin` 分支添加工作树：

```sh,label=sh
git worktree add -b admin ../${repo}-admin internal/admin
```

在 Web 上浏览 `internal/admin` 分支：

`https://cgit.freebsd.org/${repo}/log/?h=internal/admin`

推送时需指定完整的 refspec：

```sh,label=sh
git push freebsd HEAD:refs/internal/admin
```

#### 5.2.3. 与 FreeBSD src 树保持同步 {#_5-2-3-与-freebsd-src-树保持同步}

第一步：克隆源码树。这会下载整棵树。下载方式有两种：多数人需要完整克隆（deep clone）仓库；但有时你可能只想浅克隆（shallow clone）。

##### 5.2.3.1. 分支名 {#_5-2-3-1-分支名}

FreeBSD-CURRENT 使用 `main` 分支。

`main` 是默认分支。

对 FreeBSD-STABLE，分支名包括 `stable/{rel-latest-major}` 与 `stable/{rel-legacy-major}`。

对 FreeBSD-RELEASE，发布工程分支名包括 `releng/{rel-latest}` 与 `releng/{rel-legacy}`。

https://www.freebsd.org/releng/ 显示：

- 开放的 `main` 与 `stable/⋯` 分支；
- `releng/⋯` 分支，每个分支在打上发布标签后即冻结。

示例：

- 标签 [release/{rel-latest}.0](https://cgit.freebsd.org/src/tag/?h=release/{rel-latest}.0) 位于 [releng/{rel-latest}](https://cgit.freebsd.org/src/log/?h=releng/{rel-latest}) 分支上；
- 标签 [release/{rel-legacy}.0](https://cgit.freebsd.org/src/tag/?h=release/{rel-legacy}.0) 位于 [releng/{rel-legacy}](https://cgit.freebsd.org/src/log/?h=releng/{rel-legacy}) 分支上。

##### 5.2.3.2. 仓库 {#_5-2-3-2-仓库}

关于获取 FreeBSD 源码的最新信息，参见本指南的“管理细节”一节。下文的 `$URL` 可从那页取得。

注意：本项目不使用子模块，因为它与我们的工作流程和开发模式契合度很差。第三方应用变更的跟踪方式在别处讨论，通常与普通用户关系不大。

##### 5.2.3.3. 完整克隆 {#_5-2-3-3-完整克隆}

完整克隆会拉取整棵树以及全部历史与分支，操作最简单。它还让你能用 Git 的工作树功能把所有活动分支检出到各自目录，而仓库只有一份副本。

```sh,label=sh
% git clone -o freebsd $URL -b branch [<directory>]
```

上述命令会创建完整克隆。`branch` 应取上一节列出的分支之一。若未指定 `branch`，则使用默认分支（`main`）。若未指定 `<directory>`，新目录名将与仓库名相同（**doc**、**ports** 或 **src**）。

如果你关心历史、打算做本地改动，或计划同时在多个分支上工作，就需要完整克隆；它也是最容易保持更新的做法。若你关心历史但只在一个分支上工作且磁盘空间紧张，也可以用 `--single-branch` 只下载该分支（不过有些合并提交不会引用被合并的分支，这对关注详细历史版本的少数用户可能很重要）。

##### 5.2.3.4. 浅克隆 {#_5-2-3-4-浅克隆}

浅克隆只复制最新的代码，几乎不含历史。当你需要构建 FreeBSD 的某个特定修订，或刚开始接触并计划日后更完整地跟踪该树时，它很有用。你也可以用它把历史限制在若干修订之内。不过这种做法有一个重要限制，见下文。

```sh,label=sh
% git clone -o freebsd -b branch --depth 1 $URL [dir]
```

这条命令克隆仓库，但仓库中只有最新版本，其余历史不会下载。若日后改变主意，可执行 `git fetch --unshallow` 取得旧历史。

> **警告**
>
> 做浅克隆会使 `uname` 输出中丢失提交计数。当发布安全公告时，这会让你更难判断系统是否需要更新。

##### 5.2.3.5. 构建 {#_5-2-3-5-构建}

下载之后，按手册所述进行构建，例如：

```sh,label=sh
% cd src
% make buildworld
% make buildkernel
% make installkernel
% make installworld
```

因此这里不再深入展开。

若要构建定制内核，FreeBSD 手册的[内核配置一节](https://docs.freebsd.org/en/books/handbook/kernelconfig/#kernelconfig)建议在 **sys/${ARCH}/conf** 下创建 MYKERNEL 文件，写入相对 GENERIC 的改动。要让 Git 忽略 MYKERNEL，可将其加入 **.git/info/exclude**。

##### 5.2.3.6. 更新 {#_5-2-3-6-更新}

更新两种克隆方式得到的树使用相同的命令。它会拉入自上次更新以来的所有修订。

```sh,label=sh
% git pull --ff-only
```

上述命令会更新该树。在 Git 中，“快进”（fast forward）合并只需移动分支指针，无需重建提交。始终采用快进合并或拉取，可确保你拥有 FreeBSD 树的一份精确副本。若你要维护本地补丁，这一点很重要。

本地改动的管理方法见下文。最简单的做法是在 `git pull` 命令上使用 `--autostash`，但也有更精细的选项。

#### 5.2.4. 选择特定版本 {#_5-2-4-选择特定版本}

在 Git 中，`git checkout` 既能检出分支，也能检出特定版本。Git 的版本是长哈希值，而非顺序编号。

检出特定版本时，只需在命令行指定想要的哈希（`git log` 命令可帮助你确定该用哪个哈希）：

```sh,label=sh
% git checkout 08b8197a74
```

该版本即被检出。你会看到类似下面的提示：

```sh,label=sh
Note: checking out '08b8197a742a96964d2924391bf9fdfeb788865d'.

You are in a 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by performing another checkout.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -b with the checkout command again. Example:

  git checkout -b <new-branch-name>

HEAD is now at 08b8197a742a hook gpiokeys.4 to the build
```

其中最后一行由你正在检出的哈希与该修订提交信息的第一行生成。哈希可缩写到最短唯一长度。Git 自身在显示位数上并不一致。

#### 5.2.5. 二分查找 {#_5-2-5-二分查找}

有时会出问题：上一版本正常，刚更新到的版本却不行。开发者可能请你对该问题做二分查找，以定位引入回归的提交。

Git 通过强大的 `git bisect` 命令让二分查找变得容易。下面简要说明用法。更多细节可参阅 [Beginner's Guide to Git Bisect](https://www.metaltoad.com/blog/beginners-guide-git-bisect-process-elimination) 或 [git-bisect 文档](https://git-scm.com/docs/git-bisect)。man 手册页 git-bisect 很好地说明了可能出错的情况、版本无法构建时怎么办、想用“good”“bad”以外的术语时怎么办等，这些此处都不涉及。

`git bisect start --first-parent` 会启动二分查找过程。接着需要告诉它要遍历的范围：`git bisect good XXXXXX` 指定可用的版本，`git bisect bad XXXXX` 指定有问题的版本。有问题的版本几乎总是 HEAD（表示当前检出内容的特殊标签），可用的版本则是你上次检出的那个。`--first-parent` 参数是必需的，这样后续 `git bisect` 命令才不会去检出缺少完整 FreeBSD 源码树的第三方分支。

> **技巧**
>
> 若想知道上次检出的是哪个版本，应使用 `git reflog`：
>
> ```sh
> 5ef0bd68b515 (HEAD -> main, freebsd/main, freebsd/HEAD) HEAD@{0}: pull --ff-only: Fast-forward
> a8163e165c5b (upstream/main) HEAD@{1}: checkout: moving from b6fb97efb682994f59b21fe4efb3fcfc0e5b9eeb to main
> ...
> ```
>
> 上例显示我把工作树移到 `main` 分支（a816...），然后从上游更新（到 5ef0...）。此例中有问题的版本是 HEAD（即 5ef0bd68b515），可用版本是 a8163e165c5b。从输出可见，HEAD@{1} 通常也有效，但如果你在更新之后、发现需要二分查找之前又对 Git 树做了其他操作，它就不一定可靠了。

先设定“可用”版本，再设定有问题的版本（顺序并无影响）。设定有问题的版本时，它会给出过程统计：

```sh,label=sh
% git bisect start --first-parent
% git bisect good a8163e165c5b
% git bisect bad HEAD
Bisecting: 1722 revisions left to test after this (roughly 11 steps)
[c427b3158fd8225f6afc09e7e6f62326f9e4de7e] Fixup r361997 by balancing parens.  Duh.
```

然后构建并安装该版本。若正常就输入 `git bisect good`，否则输入 `git bisect bad`。若该版本无法编译，输入 `git bisect skip`。每一步之后你都会看到类似上面的提示。完成后，把有问题的版本报告给开发者（或自行修复并发送补丁）。`git bisect reset` 会结束该过程并回到起点（通常是 `main` 的顶端）。再次提醒，上文链接的 git-bisect 手册在出错或遇到特殊情况时是很好的参考。

#### 5.2.6. 使用 GnuPG 为提交、标签与推送签名 {#_5-2-6-使用-gnupg-为提交、标签与推送签名}

Git 支持对提交、标签与推送签名。为 Git 提交或标签签名后，你可以证明所提交的代码来自你本人，且在传输过程中未被改动；也可以证明提交代码的是你而非他人。

关于为提交与标签签名的更详细文档，见 Git 书中的 [Git Tools - Signing Your Work](https://git-scm.com/book/en/v2/Git-Tools-Signing-Your-Work) 一章。

推送签名背后的理由见[引入该功能的提交](https://github.com/git/git/commit/a85b377d0419a9dfaca8af2320cc33b051cbed04)。

最好的做法是直接告诉 Git，你始终希望对提交、标签与推送签名。设置几个配置变量即可：

```sh,label=sh
% git config --add user.signingKey LONG-KEY-ID
% git config --add commit.gpgSign true
% git config --add tag.gpgSign true
% git config --add push.gpgSign if-asked
```

> **注意**
>
> 为避免可能的冲突，请确保传给 Git 的是长密钥 ID。可用 `gpg --list-secret-keys --keyid-format LONG` 取得长 ID。

> **技巧**
>
> 若要使用特定子密钥，而不让 GnuPG 把子密钥解析为主密钥，可在密钥后附加 `!`。例如，要对子密钥 `DEADBEEF` 加密，使用 `DEADBEEF!`。

##### 5.2.6.1. 验证签名 {#_5-2-6-1-验证签名}

可运行 `git verify-commit <commit hash>` 或 `git log --show-signature` 验证提交签名。

可用 `git verify-tag <tag name>` 或 `git tag -v <tag name>` 验证标签签名。

#### 5.2.7. Ports 相关注意事项 {#_5-2-7-ports-相关注意事项}

Ports 树的工作方式相同，只是分支名不同、仓库位置不同。

供浏览器使用的 cgit 仓库 Web 界面位于 https://cgit.FreeBSD.org/ports/。生产 Git 仓库位于 https://git.FreeBSD.org/ports.git 与 `ssh://anongit@git.FreeBSD.org/ports.git`（或 `anongit@git.FreeBSD.org:ports.git`）。

GitHub 上还有镜像，概览见 FreeBSD 手册的[外部镜像](https://docs.freebsd.org/en/books/handbook/mirrors/#mirrors)一节。*最新*分支为 `main`。*季度*分支命名为 `yyyyQn`，其中 `yyyy` 为年份、`n` 为季度序号。

##### 5.2.7.1. 提交信息格式 {#_5-2-7-1-提交信息格式}

ports 仓库中有一个钩子，可帮助你按 **.hooks/prepare-commit-message** 的格式撰写提交信息。运行 `git config --add core.hooksPath .hooks` 即可启用。

要点是提交信息应按以下格式书写：

```sh,label=sh
category/port: Summary.

Description of why the changes where made.

PR:	    12345
```

> **重要**
>
> 第一行是提交的主题，包含改动了哪个 port 以及本次提交的摘要。该行应不超过 50 个字符。
>
> 主题与提交信息其余部分之间应有一个空行。
>
> 提交信息的其余部分应在 72 个字符处换行。
>
> 若还有元数据字段，应再加一个空行，以便与提交信息正文明显区分。

#### 5.2.8. 管理本地改动 {#_5-2-8-管理本地改动}

本节讨论如何跟踪本地改动。若你没有本地改动，可跳过本节。

有一点对以下所有方法都很重要：在推送之前，所有改动都是本地的。与 Subversion 不同，Git 采用分布式模型。对用户而言，多数情况下两者差别很小。不过，如果你有本地改动，可以用与从 FreeBSD 拉取改动相同的工具来管理它们。所有未推送的改动都是本地的，可以随意修改（下文的 `git rebase` 就是做这件事）。

##### 5.2.8.1. 保留本地改动 {#_5-2-8-1-保留本地改动}

保留本地改动（尤其是琐碎的改动）最简单的方式是用 `git stash`。最简单的用法是用 `git stash` 记录改动（把它们压入 stash 栈）。多数人在按前文所述更新源码树之前用它保存改动，之后用 `git stash apply` 把它们重新应用到树中。stash 是一个改动栈，可用 `git stash list` 查看。细节见 git-stash 手册页（https://git-scm.com/docs/git-stash）。

该方法适合对源码树做微小调整。若改动不那么琐碎，保留本地分支并变基通常更好。stash 也已集成进 `git pull` 命令：在命令行加上 `--autostash` 即可。

##### 5.2.8.2. 保留本地分支 {#_5-2-8-2-保留本地分支}

用 Git 保留本地分支比 Subversion 容易得多。在 Subversion 中，你需要合并该提交并解决冲突。这虽然可行，但可能产生错综复杂的历史，日后需要时难以推入上游，或难以复现。Git 也允许合并，问题同样存在。这是管理分支的一种方式，但灵活性最差。

除合并外，Git 还支持“变基”（rebase）的概念，可避免这些问题。`git rebase` 命令会把分支上的所有提交在父分支上较新的位置重放一遍。下面介绍使用它时最常见的场景。

###### 5.2.8.2.1. 创建分支 {#_5-2-8-2-1-创建分支}

假设你想修改 FreeBSD 的 ls 命令，让它永远不再输出颜色。这样做的理由很多，本例仅以此为基础。FreeBSD 的 ls 命令会不时变动，你需要应对这些变动。幸运的是，用 Git 变基通常是自动的。

```sh,label=sh
% cd src
% git checkout main
% git checkout -b no-color-ls
% cd bin/ls
% vi ls.c     # 在此处改出所需修改
% git diff    # 查看改动
diff --git a/bin/ls/ls.c b/bin/ls/ls.c
index 7378268867ef..cfc3f4342531 100644
--- a/bin/ls/ls.c
+++ b/bin/ls/ls.c
@@ -66,6 +66,7 @@ __FBSDID("$FreeBSD$");
 #include <stdlib.h>
 #include <string.h>
 #include <unistd.h>
+#undef COLORLS
 #ifdef COLORLS
 #include <termcap.h>
 #include <signal.h>
% # 这些看起来没问题，可以提交了……
% git commit ls.c
```

提交时编辑器会弹出，供你描述所做的改动。填写完成后，你就拥有了 Git 仓库中自己的**本地**分支。按手册的说明像平常那样构建并安装。Git 与其他版本控制系统的不同之处在于，你必须显式告诉它要提交哪些文件。我选择在提交命令行中指定，你也可以用 `git add`，许多更深入的教程都有介绍。

###### 5.2.8.2.2. 该更新了 {#_5-2-8-2-2-该更新了}

到了引入新版本的时候，做法与没有本地分支时几乎相同。你按前文所述更新，只是更新前多一条命令，更新后也多一条。以下假设你从一棵未修改的树开始。开始变基操作时源码树必须干净（Git 要求如此）。

```sh,label=sh
% git checkout main
% git pull --ff-only
% git rebase -i main no-color-ls
```

这会打开一个编辑器，列出其中的所有提交。本例中完全不要改动它。更新基线时通常就是这样做（不过你也用 `git rebase` 命令整理分支中的提交）。

完成上述步骤后，你需要把与 ls.c 相关的提交从旧版 FreeBSD 移到新版之上。

有时会出现合并冲突。这没关系，不必慌张，按处理其他任何合并冲突的方式处理即可。为简明起见，这里只描述一种常见问题，本节末尾给出了完整处理的参考。

假设上游对 include 做了激进改动，转向 terminfo，同时还改了选项名。更新时你可能会看到类似下面的内容：

```sh,label=sh
Auto-merging bin/ls/ls.c
CONFLICT (content): Merge conflict in bin/ls/ls.c
error: could not apply 646e0f9cda11... no color ls
Resolve all conflicts manually, mark them as resolved with
"git add/rm <conflicted_files>", then run "git rebase --continue".
You can instead skip this commit: run "git rebase --skip".
To abort and get back to the state before "git rebase", run "git rebase --abort".
Could not apply 646e0f9cda11... no color ls
```

这看起来挺吓人。

打开编辑器，你会看到这是常见的三方合并冲突处理，与其他源码管理系统中的情形类似（省略 ls.c 的其余部分）：

```sh,label=sh
 <<<<<<< HEAD
 #ifdef COLORLS_NEW
 #include <terminfo.h>
 =======
 #undef COLORLS
 #ifdef COLORLS
 #include <termcap.h>
 >>>>>>> 646e0f9cda11... no color ls
```

新代码在前，你的代码在后。

正确的修法是：在 `#ifdef` 之前加上 `#undef COLORLS_NEW`，然后删除旧改动：

```sh,label=sh
#undef COLORLS_NEW
#ifdef COLORLS_NEW
#include <terminfo.h>
```

保存文件。

变基被中断，因此需要完成它：

```sh,label=sh
% git add ls.c
% git rebase --continue
```

这告诉 Git，ls.c 已修好，可以继续变基操作。由于出现过冲突，你会被带入编辑器，以便必要时更新提交信息。若提交信息仍然准确，直接退出编辑器即可。

变基过程中若卡住，不必慌张。`git rebase --abort` 会带你回到干净状态。不过，从一棵未修改的树开始很重要。顺带一提，前文提到的 `git reflog` 在这里很有用，它列出了所有（中间）提交，你可以查看、检视或拣选。

关于该主题，[这篇文章](https://www.freecodecamp.org/news/the-ultimate-guide-to-git-merge-and-git-rebase/)作了相当详尽的讨论，是处理偶发但过于冷僻问题的好资料。

##### 5.2.8.3. 切换到其他 FreeBSD 分支 {#_5-2-8-3-切换到其他-freebsd-分支}

若想从 `stable/{rel-latest-major}` 切换到 current 分支，且你用的是完整克隆，下面的命令就够了：

```sh,label=sh
% git checkout main
% # 在此处构建并安装……
```

但若你有本地分支，则有一两点需要注意。第一，变基会重写历史，因此你大概需要设法保存它。第二，跨分支切换往往带来更多冲突。假设上例是相对 `stable/{rel-latest-major}` 的，那么要移到 `main`，我建议如下操作：

```sh,label=sh
% git checkout no-color-ls
% git checkout -b no-color-ls-stable-{rel-latest-major}   # 为该分支另建一个名字
% git rebase -i stable/{rel-latest-major} no-color-ls --onto main
```

上述命令先检出 no-color-ls，再为它另建一个名字（`no-color-ls-stable-{rel-latest-major}`），以备需要回到原处。然后把它变基到 `main` 分支上。这会找出当前 no-color-ls 分支上的所有提交（回溯到它与 `stable/{rel-latest-major}` 分支的交汇点），再把它们重放到 `main` 分支上，在那里生成新的 no-color-ls 分支（这就是我让你先建一个占位名字的原因）。

### 5.3. MFC（Merge From Current）流程 {#_5-3-mfc-merge-from-current-流程}

#### 5.3.1. 摘要 {#_5-3-1-摘要}

MFC 流程可以概括为 `git cherry-pick -x` 加上 `git commit --amend` 以调整提交信息。若有多个提交，用 `git rebase -i` 把它们压缩到一起并编辑提交信息。

#### 5.3.2. 单提交 MFC {#_5-3-2-单提交-mfc}

```sh,label=sh
% git checkout stable/{rel-latest-major}
% git cherry-pick -x $HASH --edit
```

对于 MFC 提交，例如第三方导入，需要为拣选指定一个父提交。通常取你从中拣选的分支的“第一个父提交”，即：

```sh,label=sh
% git checkout stable/{rel-latest-major}
% git cherry-pick -x $HASH -m 1 --edit
```

若出问题，要么用 `git cherry-pick --abort` 中止拣选，要么修好之后执行 `git cherry-pick --continue`。

拣选完成后，用 `git push` 推送。若因提交竞争而报错，先执行 `git pull --rebase`，然后重新推送。

#### 5.3.3. MFC 到 RELENG 分支 {#_5-3-3-mfc-到-releng-分支}

向需要审批的分支做 MFC 要多加小心。无论是常规合并还是例外的直接提交，流程相同。

- 先合并或直接提交到相应的 `stable/X` 分支，再合并到 `releng/X.Y` 分支。
- 向 `releng/X.Y` 分支做 MFC 时，使用 `stable/X` 分支中的哈希。
- 在提交信息中保留两行“cherry picked from”。
- 在编辑器中务必加上 `Approved by:` 一行。

```sh,label=sh
% git checkout releng/{rel-latest-next}
% git cherry-pick -x $HASH --edit
```

若忘了加 `Approved by:` 一行，可在推送前用 `git commit --amend` 编辑提交信息。

#### 5.3.4. 多提交 MFC {#_5-3-4-多提交-mfc}

```sh,label=sh
% git checkout -b tmp-branch stable/X
% for h in $HASH_LIST; do git cherry-pick -x $h; done
% git rebase -i stable/X
# 把第一个之后的每个提交标记为“squash”
# 必要时更新提交信息，以反映该提交的所有要素。
# 务必保留“cherry picked from”各行。
% git push freebsd HEAD:stable/X
```

若推送因提交竞争而失败，先变基再重试：

```sh,label=sh
% git checkout stable/X
% git pull
% git checkout tmp-branch
% git rebase stable/X
% git push freebsd HEAD:stable/X
```

MFC 完成后，可以删除临时分支：

```sh,label=sh
% git checkout stable/X
% git branch -d tmp-branch
```

#### 5.3.5. MFC 第三方导入 {#_5-3-5-mfc-第三方导入}

第三方导入是源码树中唯一会在 `main` 分支上产生合并提交的东西。把合并提交拣选到 stable/XX 会额外带来一个困难：合并提交有两个父提交。通常你要的是第一个父提交的差异，因为那才是相对 `main` 的差异（可能有少数例外）。

```sh,label=sh
% git cherry-pick -x -m 1 $HASH
```

通常就是你要的命令。它会告诉 cherry-pick 应用正确的差异。

在少数（但愿罕见的）情况下，转换脚本可能把 `main` 分支反向合并了。若真如此（目前尚未发现），就把上面的 `-m 1` 改成 `-m 2` 以取正确的父提交。执行：

```sh,label=sh
% git cherry-pick --abort
% git cherry-pick -x -m 2 $HASH
```

即可。`--abort` 会清理失败的那次尝试。

#### 5.3.6. 重做 MFC {#_5-3-6-重做-mfc}

若做了 MFC 之后彻底出错并想重来，最简单的办法是用 `git reset --hard`：

```sh,label=sh
% git reset --hard freebsd/stable/{rel-latest-major}
```

不过，如果你有想保留的修订，也有不想保留的，用 `git rebase -i` 更好。

#### 5.3.7. 做 MFC 时的考量 {#_5-3-7-做-mfc-时的考量}

把源码改动提交到 stable 与 releng 分支时，我们有以下目标：

- 清楚区分直接提交与从其他分支落地的提交。
- 避免把已知的破坏引入 stable 与 releng 分支。
- 让开发者能判断哪些改动已在分支间落地、哪些尚未落地。

使用 Subversion 时，我们靠以下做法实现这些目标：

- 用 `MFC` 与 `MFS` 标签标记从其他分支合并改动的提交。
- 合并改动时把修补性提交压缩进主提交。
- 记录 mergeinfo，使 `svn mergeinfo --show-revs` 可用。

使用 Git 时，我们需要用不同的策略来实现这些目标。本文旨在定义使用 Git 合并源码提交时达成这些目标的最佳实践。总体而言，我们力求借助 Git 原生支持来达成目标，而非强制沿用基于 Subversion 模式的做法。

一点总体说明：由于与 Git 的技术差异，我们不会在 stable 或 releng 分支上使用 Git 的“合并提交”（由 `git merge` 生成）。本文所说的“合并提交”，指的是最初提交到 `main`、之后被复制或“落地”到 stable 分支的提交，或用某种形式的 `git cherry-pick` 从 stable 分支复制到 releng 分支的提交。

#### 5.3.8. 查找可 MFC 的哈希 {#_5-3-8-查找可-mfc-的哈希}

Git 通过 `git cherry` 与 `git log --cherry` 命令提供了一定的内建支持。这两个命令比较提交的原始差异（而不比较日志信息等其他元数据），以判断两个提交是否相同。当 `main` 上的每个提交都以单个提交的形式落地到 stable 分支时，这种方法效果很好；但如果 `main` 上的多个提交被压缩成 stable 分支上的单个提交，它就会失效。项目大量使用 `git cherry-pick -x` 并保留所有相关行来绕开这些困难，同时正在开发自动化工具以利用这一点。

#### 5.3.9. 提交信息规范 {#_5-3-9-提交信息规范}

##### 5.3.9.1. 标记 MFC {#_5-3-9-1-标记-mfc}

项目采用以下做法标记 MFC：

- 在 `git cherry-pick` 中使用 `-x` 选项。合并时，它会在提交信息中加上一行，包含原提交的哈希。由于该行由 Git 直接添加，提交者无需在合并时手动编辑提交日志。

合并多个提交时，保留所有“cherry picked from”行。

##### 5.3.9.2. 是否裁剪元数据？ {#_5-3-9-2-是否裁剪元数据}

使用 Subversion（乃至 CVS）时，有一处从未明确记录：MFC 提交的日志信息中元数据应如何格式化。是原样保留原提交的元数据，还是修改它来反映 MFC 提交本身的信息？

历史上的做法并不统一，部分差异还因字段而异。例如，与 PR 相关的 MFC 通常会在 MFC 中带上 PR 字段，以便 MFC 提交出现在缺陷跟踪系统的审计记录中。其他字段则不那么明确。例如，Phabricator 会显示最后标记到某次审查的提交的差异，因此带上 Phabricator URL 会让落地后的提交取代主提交。审查者列表同样不明确：若某审查者批准了 `main` 上的改动，是否意味着他批准了 MFC 提交？仅在代码完全相同、或只有琐碎改写时成立吗？对于更大幅度的改写显然不成立。即便代码完全相同，若该提交不冲突却引入了 ABI 变化呢？审查者可能因 ABI 破坏而认可某个 `main` 上的提交，但未必同意原样合并同一提交。在达成明确准则之前，只能靠个人最佳判断。

对由 re@ 管理的 MFC，会新增元数据字段，例如已批准提交的 Approved by 标签。这些新元数据必须在原提交通过审查和批准之后，用 `git commit --amend` 或类似方式添加。我们可能还希望在 MFC 提交中保留某些元数据字段（如 Phabricator URL），供 re@ 日后使用。

保留现有元数据的工作流程非常简单：开发者使用 `git cherry-pick -x`，无需编辑日志信息。

反之，如果选择调整 MFC 中的元数据，开发者就必须通过 `git cherry-pick --edit` 或 `git commit --amend` 显式编辑日志信息。不过与 svn 相比，至少现有提交信息可以预填，增删元数据字段时无需重新输入整条提交信息。

归根结底，对于不那么简单的 MFC，开发者大概需要自行整理提交信息。

### 5.4. 使用 Git 做第三方导入 {#_5-4-使用-git-做第三方导入}

本节详细介绍使用 Git 做第三方导入的流程。

#### 5.4.1. 分支命名约定 {#_5-4-1-分支命名约定}

所有第三方分支与标签都以 `vendor/` 开头。这些分支与标签默认可见。

> **注意**
>
> 本章沿用这样的约定：`freebsd` 这个 origin 是 FreeBSD 官方 Git 仓库的 origin 名。若你使用其他约定，请在下例中以你实际使用的名字替换 `freebsd`。

我们以一个位于我们源码树中的 NetBSD mtree 的更新为例。它对应的第三方分支是 `vendor/NetBSD/mtree`。

#### 5.4.2. 更新旧的第三方导入 {#_5-4-2-更新旧的第三方导入}

第三方树通常只包含适合 FreeBSD 的那部分第三方软件，与 FreeBSD 树相比往往很小。因此 Git 工作树也相当小且快，是推荐做法。请确保下文选用的目录（**../mtree**）当前不存在。

```sh,label=sh
% git worktree add ../mtree vendor/NetBSD/mtree
```

#### 5.4.3. 更新第三方分支中的源码 {#_5-4-3-更新第三方分支中的源码}

准备一棵完整、干净的第三方源码树。导入全部内容，但只合并所需部分。

本例假设 NetBSD 源码已从其 GitHub 镜像检出到 **~/git/NetBSD**。注意“上游”可能新增或删除了文件，因此我们要确保删除也被同步。net/rsync 通常已安装，所以我用它。

```sh,label=sh
% cd ../mtree
% rsync -va --del --exclude=".git" ~/git/NetBSD/usr.sbin/mtree/ .
% git add -A
% git status
...
% git diff --staged
...
% git commit -m "Vendor import of NetBSD's mtree at 2020-12-11"
[vendor/NetBSD/mtree 8e7aa25fcf1] Vendor import of NetBSD's mtree at 2020-12-11
 7 files changed, 114 insertions(+), 82 deletions(-)
% git tag -a vendor/NetBSD/mtree/20201211
```

务必确认所导入的源码来自可信来源。许多开源项目使用密码学签名来签署代码改动、git 标签和/或源码 tar 包。始终验证这些签名，并使用隔离机制（如 Jail、chroot），配合一个专用的、非特权的用户账号（与你日常使用的账号不同），直到你确信所导入的源码看起来安全为止（更多细节见下文“更新 FreeBSD 源码树”一节）。跟进上游开发并偶尔审查上游的代码改动，对提升代码质量大有帮助，也惠及所有参与者。在把 git diff 结果导入第三方区域之前先加以检查，也是好习惯。

始终运行 `git diff` 与 `git status` 并仔细检查结果。遇到疑问时，对第三方分支或上游 git 仓库执行 `git annotate` 很有用，可看清是谁、为何做了某项改动。

上例中用 `-m` 只是为了演示，实际应在编辑器中（使用提交信息模板）撰写规范的提交信息。

同样重要的是用 `git tag -a` 创建附注标签，否则推送会被拒绝。只允许推送附注标签。附注标签让你有机会填写提交信息：写明正在导入的版本，以及该版本中值得一提的新特性或修复。

#### 5.4.4. 更新 FreeBSD 中的副本 {#_5-4-4-更新-freebsd-中的副本}

此时可以把导入推送到我们仓库的 `vendor`。

```sh,label=sh
% git push --follow-tags freebsd vendor/NetBSD/mtree
```

`--follow-tags` 让 `git push` 同时推送与本地已提交修订相关的标签。

#### 5.4.5. 更新 FreeBSD 源码树 {#_5-4-5-更新-freebsd-源码树}

现在需要更新 FreeBSD 中的 mtree。由于它是上游软件，源码位于 **contrib/mtree**。

我们有时需要修改引入的代码，以更好地满足 FreeBSD 的需求。只要可能，请尽量把本地改动回馈给上游项目，这有助于它们更好地支持 FreeBSD，也能省下你日后导入更新时解决冲突的时间。

```sh,label=sh
% cd ../src
% git subtree merge -P contrib/mtree vendor/NetBSD/mtree
```

这会生成一个把 **contrib/mtree** 与本地 `vendor/NetBSD/mtree` 分支合并的子树合并提交。检查合并结果的差异与上游分支的内容。如果合并把我们本地的改动缩减为更琐碎的差异（如空行或缩进变化），试着修改本地改动以减少与上游的差异，或把剩余改动回馈给上游项目。若有冲突，需要在提交前解决。在合并提交信息中写明所合并改动的细节。

有些开源软件带有 `configure` 脚本，用于生成定义代码构建方式的文件；这类生成文件（如 `config.h`）通常应在导入过程中一并更新。做这件事时务必牢记：这些脚本是以当前用户身份运行的可执行代码。此过程应始终在隔离环境中进行，理想情况是在无网络访问的 Jail 内，使用非特权账号；或至少使用一个与你日常使用或用于推送 FreeBSD 源码仓库的账号不同的专用账号。这能把遇到导致数据丢失的缺陷、乃至更糟的恶意植入代码的风险降到最低。使用隔离的 Jail 还能防止 configure 脚本探测本地已安装的软件包，否则可能产生意外结果。

测试改动时，先在 chroot 或 Jail 环境、乃至虚拟机中运行它们，对内核或库的修改尤其如此。这有助于避免与你的工作环境发生不良交互。对许多基本系统组件都会用到的库所做的改动，这样做尤其有益。

#### 5.4.6. 将改动变基到最新 FreeBSD 源码树 {#_5-4-6-将改动变基到最新-freebsd-源码树}

由于现行政策不建议使用合并，如果上游 FreeBSD 的 `main` 在你推送之前已经前进，你就得重做这次合并。

普通的 `git rebase` 或 `git pull --rebase` 不知道如何把合并提交**作为合并提交**来变基，因此你只能重建该提交。

可按以下步骤轻松重建合并提交，效果如同 `git rebase --merge-commits` 正常工作：

- 切换到仓库顶层。
- 用合并后树的**内容**创建一个侧分支 `XXX`。
- 把这个侧分支 `XXX` 更新到可合并、且与 FreeBSD 的 `main` 分支同步的状态。
  - 最坏情况下你仍需解决合并冲突（如果有的话），但这应当非常罕见。
  - 解决冲突，必要时把多个提交压缩成 1 个（没有冲突则无需压缩）。
- 检出 `main`。
- 创建分支 `YYY`（万一出错时便于回退）。
- 重做子树合并。
- 不要处理子树合并产生的任何冲突，而是把 XXX 的内容检出到其上。
  - 结尾的 `.` 很重要，位于仓库顶层也很重要。
  - 这不是切换到 XXX 分支，而是把 XXX 的内容铺到仓库之上。
- 用先前的提交信息提交结果（本例假设 XXX 分支上只有一次合并）。
- 确保两个分支内容相同。
- 做你需要的任何审查，包括在你认为必要时请他人检出检查。
- 推送该提交；若你再次“输掉竞争”，就再重复这些步骤（下文有现成做法）。
- 提交进入上游后删除这些分支，它们是一次性的。

以上面 mtree 的例子为基础，可使用的命令如下（`#` 起注释，用以把命令与上面的描述对应起来）：

```sh,label=sh
% cd ../src			# 切换到源码树顶层
% git checkout -b XXX		# 为合并新建一次性 XXX 分支
% git fetch freebsd		# 从上游获取改动
% git merge freebsd/main	# 合并改动并解决冲突
% git checkout -b YYY freebsd/main # 为重做新建一次性 YYY 分支
% git subtree merge -P contrib/mtree vendor/NetBSD/mtree # 重做子树合并
% git checkout XXX .		# XXX 分支含有冲突解决方案
% git commit -c XXX~1		# -c 复用变基之前那个提交的提交信息
% git diff XXX YYY		# 结果应当为空
% git show YYY			# 应当只含你想要的改动，且是来自第三方分支的合并提交
```

注意：若提交出了问题，可以用 `-B` 重新执行当初创建 `YYY` 分支的检出命令，以重置该分支重来：

```sh,label=sh
% git checkout -B YYY freebsd/main # 若重来更省事，就新建一次性 YYY 分支
```

#### 5.4.7. 推送改动 {#_5-4-7-推送改动}

当你认为一组改动已经不错，可以把它推送到 GitHub 或 GitLab 上的派生仓库供他人审查。Git 的一个好处是允许你发布工作的粗稿供他人审查。Phabricator 适合做内容审查，而发布更新后的第三方分支与合并提交，则能让别人按它们最终出现在仓库中的样子检查细节。

审查之后，当你确信这是一处好改动，就可以推送到 FreeBSD 仓库：

```sh,label=sh
% git push freebsd YYY:main	# 把该提交放到上游的 main 分支上
% git branch -D XXX		# 丢弃这些一次性分支。
% git branch -D YYY
```

注意：我用 `XXX` 与 `YYY` 是为了让人一眼看出这些名字很糟，不应该离开你的机器。若你把这类名字用于其他工作，就需要另选名字，否则有丢失其他工作的风险。这些名字本身没有任何魔力。上游不允许你推送它们。尽管如此，请务必留意上面这些确切的命令：有些命令所用语法与常见用法只有细微差别，而正是这种差别对这套流程能否奏效至关重要。

#### 5.4.8. 需要时如何重做 {#_5-4-8-需要时如何重做}

如果你在上一节尝试推送而失败，就按下面的做法“重做”。这一串命令始终把带有提交信息的提交保持在 XXX~1，以便提交更容易。

```sh,label=sh
% git checkout -B XXX YYY	# 重建那个一次性分支 XXX 并切换过去
% git merge freebsd/main	# 合并改动并解决冲突
% git checkout -B YYY freebsd/main # 为重做重建新的一次性 YYY 分支
% git subtree merge -P contrib/mtree vendor/NetBSD/mtree # 重做子树合并
% git checkout XXX .		# XXX 分支含有冲突解决方案
% git commit -c XXX~1		# -c 复用变基之前那个提交的提交信息
```

然后像上面那样检查，准备好后按上面的方式推送。

### 5.5. 创建新的第三方分支 {#_5-5-创建新的第三方分支}

创建新第三方分支的方法有多种。推荐做法是新建一个仓库，再把它与 FreeBSD 合并。假设要把 `glorbnitz`（3.1415 版）导入 FreeBSD 树。为简单起见，我们不对该版本做裁剪。它只是一个简单的用户命令，能把 nitz 设备置入各种神奇的 glorb 状态，体积小到裁剪也省不了多少。

#### 5.5.1. 创建仓库 {#_5-5-1-创建仓库}

```sh,label=sh
% cd /some/where
% mkdir glorbnitz
% cd glorbnitz
% git init
% git checkout -b vendor/glorbnitz
```

此时你有了一个新仓库，所有新提交都会进入 `vendor/glorbnitz` 分支。

Git 老手如果更习惯，也可以直接在自己的 FreeBSD 克隆中执行 `git checkout --orphan vendor/glorbnitz` 来完成。

#### 5.5.2. 复制源码进来 {#_5-5-2-复制源码进来}

由于这是全新导入，直接复制源码进去即可，也可以用 tar，甚至如上所示用 rsync。我们将添加所有内容，假设没有点文件。

```sh,label=sh
% cp -r ~/glorbnitz/* .
% git add *
```

此时你应当有了一份干净的 glorbnitz 副本，可供提交。

```sh,label=sh
% git commit -m "Import GlorbNitz frobnosticator revision 3.1415"
```

如上所述，我用 `-m` 只是为了简便，但你最好写一条提交信息，说明 Glorb 是什么、为什么要用 Nitz 来取得它。并非人人都懂，所以实际提交时请遵循本指南“提交日志信息”一节的写法，而不要照搬这里的简略写法。

#### 5.5.3. 现在把它导入我们的仓库 {#_5-5-3-现在把它导入我们的仓库}

现在需要把该分支导入我们的仓库。

```sh,label=sh
% cd /path/to/freebsd/repo/src
% git remote add glorbnitz /some/where/glorbnitz
% git fetch glorbnitz vendor/glorbnitz
```

注意 `vendor/glorbnitz` 分支已在仓库中。此时若你愿意，可以删除 **/some/where/glorbnitz**，它只是达到目的的手段。

#### 5.5.4. 打标签并推送 {#_5-5-4-打标签并推送}

此后的步骤与更新第三方分支时大致相同，只是没有更新第三方分支这一步。

```sh,label=sh
% git worktree add ../glorbnitz vendor/glorbnitz
% cd ../glorbnitz
% git tag --annotate vendor/glorbnitz/3.1415
# 用 git show 确认提交无误
% git push --follow-tags freebsd vendor/glorbnitz
```

这里的“好”是指：

1. 该有的文件都在。
2. 不该有的文件都没有。
3. 第三方分支指向合理的位置。
4. 标签看起来正常，且为附注标签。
5. 标签的提交信息简要说明了自上次标签以来的新变化。

#### 5.5.5. 终于可以合并进基本树了 {#_5-5-5-终于可以合并进基本树了}

```sh,label=sh
% cd ../src
% git subtree add -P contrib/glorbnitz vendor/glorbnitz
# 用 git show 确认提交无误
% git commit --amend   # 最后再检查一遍提交信息
% git push freebsd
```

这里的“好”是指：

1. 该有的文件都已合并进 **contrib/glorbnitz**，不该有的一个也没有。
2. 树中没有其他改动。
3. 提交信息符合本指南“提交日志信息”一节的要求。其中应包含自上次合并到 FreeBSD `main` 分支以来的改动摘要，以及任何注意事项。
4. 若有值得一提的内容（如用户可见的变化、重要升级注意事项等），应更新 `RELNOTES` 与 `UPDATING`。

> **注意**
>
> 这还没有把 `glorbnitz` 接入构建。如何接入取决于所导入的软件，超出本教程范围。

##### 5.5.5.1. 保持同步 {#_5-5-5-1-保持同步}

时间流逝，现在该把上游最新改动更新到树里了。检出 `main` 时请确保没有未提交的差异。在做下面的操作之前，先把这些改动提交到某个分支（或使用 `git stash`）会省事得多。

如果你习惯用 `git pull`，我们强烈建议加上 `--ff-only` 选项，并进一步把它设为默认选项。另外，若你在 `main` 分支上已有暂存的改动，`git pull --rebase` 会很有用。

```sh,label=sh
% git config --global pull.ff only
```

若想该设置只对本仓库生效，可以省略 `--global`。

```sh,label=sh
% cd freebsd-src
% git checkout main
% git pull (--ff-only|--rebase)
```

有一个常见的坑：`git pull` 这个组合命令会尝试执行合并，有时会凭空产生此前不存在的合并提交，事后更难恢复。

更冗长的写法也值得推荐。

```sh,label=sh
% cd freebsd-src
% git checkout main
% git fetch freebsd
% git merge --ff-only freebsd/main
```

这些命令把你的树切换到 `main` 分支，再从最初的拉取来源更新它。先切换到 `main` 很重要，这样该分支才能前进。接下来把改动前移：

```sh,label=sh
% git rebase -i main working
```

这会打开一个交互界面供修改默认设置。目前直接退出编辑器即可，一切都应当顺利应用。若不然，你需要解决差异。[这份 GitHub 文档](https://docs.github.com/en/free-pro-team@latest/github/using-git/resolving-merge-conflicts-after-a-git-rebase)可帮你理清这一过程。

##### 5.5.5.2. 该把改动推送到上游了 {#_5-5-5-2-该把改动推送到上游了}

首先，确认上游仓库的推送 URL 配置正确。

```sh,label=sh
% git remote set-url --push freebsd ssh://git@gitrepo.freebsd.org/src.git
```

然后验证用户名与邮箱配置正确。我们要求它们与 FreeBSD 集群中的 passwd 条目完全一致。

在 freefall.freebsd.org 上执行：

```sh,label=sh
freefall% gen-gitconfig.sh
```

即可得到一份可直接使用的配置方案，前提是 **/usr/local/bin** 在 `PATH` 中。

下面的命令把 `working` 分支合并到上游的 `main` 分支。动手之前，务必把改动整理成你希望它们出现在 FreeBSD 源码仓库中的样子。该语法把 `working` 分支推送到 `main`，使 `main` 分支前移。只有当这构成对 `main` 的线性改动（即没有合并）时，推送才能成功。

```sh,label=sh
% git push freebsd working:main
```

若推送因提交竞争被拒绝，先变基再重试：

```sh,label=sh
% git checkout working
% git fetch freebsd
% git rebase freebsd/main
% git push freebsd working:main
```

##### 5.5.5.3. 该把改动推送到上游了（另一种做法） {#_5-5-5-3-该把改动推送到上游了-另一种做法}

有些人觉得先把改动合并到本地 `main`，再推送到远端仓库更省事。另外，当你需要某个分支的一个子集时，`git arc stage` 会把改动从分支移到本地 `main`。步骤与上一节类似：

```sh,label=sh
% git checkout main
% git merge --ff-only `working`
% git push freebsd
```

若你输掉了竞争，就用下面的命令重试：

```sh,label=sh
% git pull --rebase
% git push freebsd
```

这些命令会抓取最新的 `freebsd/main`，然后把本地 `main` 的改动变基到其上，这正是你在提交竞争中落败时想要的效果。注意：这种手法不适用于合并第三方分支的提交。

##### 5.5.5.4. 查找 Subversion 修订号 {#_5-5-5-4-查找-subversion-修订号}

需要确保已抓取 notes（细节见前文“日常使用”一节）。抓取之后，`git log` 命令的输出中会显示这些 notes，如下所示：

```sh,label=sh
% git log
```

若你心里有特定版本，可用下面的写法查找该修订：

```sh,label=sh
% git log --grep revision=XXXX
```

`commit` 之后的十六进制数就是可用于引用该提交的哈希。

### 5.6. Git 常见问题 {#_5-6-git-常见问题}

本节针对用户和开发者可能经常提出的问题给出若干具体解答。

> **注意**
>
> 我们采用常见约定，把 FreeBSD 仓库的 origin 命名为 `freebsd` 而非默认的 `origin`，以便大家把它用于自己的开发，并尽量减少把改动误推到错误仓库的“哎呀”事故。

#### 5.6.1. 用户 {#_5-6-1-用户}

##### 5.6.1.1. 只有一份仓库副本时，如何同时跟踪 -current 与 -stable？ {#_5-6-1-1-只有一份仓库副本时-如何同时跟踪-current-与-stable}

**问：** 虽然磁盘空间不是大问题，但只用一份仓库副本更高效。用 SVN 镜像时，我可以从同一个仓库检出多棵树。用 Git 该怎么做？

**答：** 可以使用 Git 工作树。做法有多种，最简单的是用一个克隆跟踪 -current，用工作树跟踪 stable 发布分支。也有人提出用“裸仓库”（bare repository）来应对，但那样更复杂，本文不予介绍。

首先需要克隆 FreeBSD 仓库。为减少混淆，这里克隆到 `freebsd-current`。`$URL` 取对你来说最好用的镜像：

```sh,label=sh
% git clone -o freebsd --config remote.freebsd.fetch='+refs/notes/*:refs/notes/*' $URL freebsd-current
```

克隆完成后，从中创建工作树即可：

```sh,label=sh
% cd freebsd-current
% git worktree add ../freebsd-stable-12 stable/12
```

这会把 `stable/12` 检出到名为 `freebsd-stable-12` 的目录，与 `freebsd-current` 目录同级。创建之后，更新方式与你的预期非常相似：

```sh,label=sh
% cd freebsd-current
% git checkout main
% git pull --ff-only
# 上游改动已在本地，当前树已更新
% cd ../freebsd-stable-12
% git merge --ff-only freebsd/stable/12
# 你的 stable/12 也已更新
```

我建议使用 `--ff-only`，这样更安全，也能避免意外陷入“合并噩梦”——树里多出一处改动，迫使你进行复杂的合并而非简单的合并。

这里有一篇[更详细的说明](https://adventurist.me/posts/00296)。

#### 5.6.2. 开发者 {#_5-6-2-开发者}

##### 5.6.2.1. 糟糕！我提交到了 `main`，而不是别的分支 {#_5-6-2-1-糟糕-我提交到了-main-而不是别的分支}

**问：** 我偶尔会搞错，误提交到 `main` 分支。该怎么办？

**答：** 第一，别慌。

第二，别推送。事实上，只要没推送，几乎任何问题都能补救。本节所有解答都假设尚未推送。

下面的解答假设你提交到了 `main`，并想创建一个名为 `issue` 的分支：

```sh,label=sh
% git checkout -b issue              # 创建 issue 分支
% git checkout -B main freebsd/main  # 把 main 重置到上游
% git checkout issue                 # 回到原处
```

##### 5.6.2.2. 我把改动提交到了错误的分支 {#_5-6-2-2-我把改动提交到了错误的分支}

**问：** 我在 `wilma` 分支上开发某功能，却误把与 `fred` 分支相关的改动提交到了 wilma 上。该怎么办？

**答：** 办法与上一问类似，只是要用拣选。这里假设 wilma 上只有一个提交，但可以推广到更复杂的情况；也假设它是 wilma 上的最后一个提交（因此在 `git cherry-pick` 命令中直接写了 wilma），这一点同样可以推广。

```sh,label=sh
# 当前位于 wilma 分支
% git checkout fred		# 切到 fred 分支
% git cherry-pick wilma		# 复制放错位置的提交
% git checkout wilma		# 回到 wilma 分支
% git reset --hard HEAD^	# 把 wilma 指向的提交回退 1 个
```

若它不是最后一个提交，你可以把那一处改动从 wilma 拣选到 fred，再用 `git rebase -i` 把它从 wilma 中删除。

```sh,label=sh
# 当前位于 wilma 分支
% git checkout fred			# 切到 fred 分支
% git cherry-pick HASH_OF_CHANGE	# 复制放错位置的提交
% git rebase -i main wilma		# 丢弃已拣选的改动
```

**问：** 但如果我想把其中几处改动提交到 `main`，而由于某种原因把其余留在 `wilma`，该怎么办？

**答：** 若你想在分支其余部分就绪之前，把分支上的部分改动“落地”到 `main`（比如发现了一处无关的拼写错误，或修复了一个顺带发现的 bug），上面的手法同样适用。你可以把这些改动拣选进 `main`，再推送到父仓库。做完之后，清理再简单不过：只要 `git rebase -i`。Git 会察觉你已做过合并，自动跳过共同的改动（即便你改过提交信息或对提交做了微调）。无需切回 wilma 去调整，直接变基即可！

**问：** 我想把 `wilma` 分支上的部分改动拆分到 `fred` 分支。

**答：** 更一般的答案与上一问相同。你会检出或创建 `fred` 分支，把 `wilma` 上想要的改动逐条拣选过来，再对 `wilma` 做变基，去掉已拣选的那些改动。`git rebase -i main wilma` 会把你带入编辑器，删掉对应已复制到 `fred` 的提交的那些 `pick` 行。若一切顺利、没有冲突，就完成了；若有冲突，则需边做边解决。

另一种做法是检出 `wilma`，再创建指向树中同一位置的 `fred` 分支，然后对这两个分支分别执行 `git rebase -i`，在编辑器中保留想在 `fred` 或 `wilma` 中拥有的 `pick` 行、删除其余。有些人会在开始前创建一个名为 `pre-split` 的标签或分支，以防拆分出错。可以用下面的命令序列撤销：

```sh,label=sh
% git checkout pre-split	# 回退
% git branch -D fred		# 删除 fred 分支
% git checkout -B wilma		# 重置 wilma 分支
% git branch -d pre-split	# 当作什么都没发生
```

最后一步可选。若打算再次尝试拆分，就省略它。

**问：** 我边读边操作，没看到你在末尾才给的建议——先建一个分支——现在 `fred` 与 `wilma` 全乱了。我怎么找回开始之前的 `wilma`？我已经记不清来回折腾了多少次。

**答：** 并非无药可救。只要隔得不太久，或提交数量不太多（几百个以内），你就能查出来。

我建了一个 wilma 分支，往里面提交了几样东西，然后决定把它拆成 fred 与 wilma。做这些时没出什么怪事，但就假设出了。查看你做过什么的办法是用 `git reflog`：

```sh,label=sh
% git reflog
6ff9c25 (HEAD -> wilma) HEAD@{0}: rebase -i (finish): returning to refs/heads/wilma
6ff9c25 (HEAD -> wilma) HEAD@{1}: rebase -i (start): checkout main
869cbd3 HEAD@{2}: rebase -i (start): checkout wilma
a6a5094 (fred) HEAD@{3}: rebase -i (finish): returning to refs/heads/fred
a6a5094 (fred) HEAD@{4}: rebase -i (pick): Encourage contributions
1ccd109 (freebsd/main, main) HEAD@{5}: rebase -i (start): checkout main
869cbd3 HEAD@{6}: rebase -i (start): checkout fred
869cbd3 HEAD@{7}: checkout: moving from wilma to fred
869cbd3 HEAD@{8}: commit: Encourage contributions
...
%
```

这里能看到我做过的改动，你可以用它判断哪里出了错。下面只点出几点。第一，`HEAD@{X}` 是“类提交”（commitish）的东西，可以作为命令的参数使用；不过如果该命令向仓库提交了什么，X 的编号就会变化。你也可以用哈希（第一列）。

其次，“Encourage contributions”是我决定拆分之前对 `wilma` 做的最后一个提交。你也能看到，我为此创建 `fred` 分支时出现的是同一个哈希。我先对 `fred` 变基，于是能看到该过程的“start”、每一步以及“finish”。虽然这里用不着，但你能据此准确还原发生了什么。

好在要修复的话，可以照上一问的步骤做，只是把 `pre-split` 换成哈希 `869cbd3`。虽然这看起来有点啰嗦，但因为你一次只做一件事，所以容易记住。也可以连着写：

```sh,label=sh
% git checkout -B wilma 869cbd3
% git branch -D fred
```

之后就可以重新尝试了。带哈希的 `checkout -B` 把检出与创建分支合二为一；用 `-B` 而非 `-b` 会强制移动已存在的分支。两种方式都行，这正是 Git 的妙处（也是糟处）。我倾向于用 `git checkout -B xxxx hash`，而不是先检出哈希再创建或移动分支，纯粹是为了避开那条关于分离头指针的略令人不适的提示：

```sh,label=sh
% git checkout 869cbd3
M	faq.md
Note: checking out '869cbd3'.

You are in 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by performing another checkout.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -b with the checkout command again. Example:

  git checkout -b <new-branch-name>

HEAD is now at 869cbd3 Encourage contributions
% git checkout -B wilma
```

效果相同，只是我得多读不少内容，而“断头”这种意象我并不愿多想。

##### 5.6.2.3. 糟糕！我执行了 `git pull`，它生成了一个合并提交，怎么办？ {#_5-6-2-3-糟糕-我执行了-git-pull-它生成了一个合并提交-怎么办}

**问：** 我一时走神，对开发树执行了 `git pull`，结果在 `main` 上生成了一个合并提交。怎么恢复？

**答：** 在当前检出的开发分支上执行拉取时，就可能发生这种情况。

许多开发者用 `git pull --rebase` 来避免。

拉取之后，新生成的合并提交会处于检出状态。Git 支持 `HEAD^#` 语法来查看合并提交的父提交：

```sh,label=sh
git log --oneline HEAD^1   # 查看第一个父提交的提交记录
git log --oneline HEAD^2   # 查看第二个父提交的提交记录
```

从这些日志中，你能轻松判断哪个提交是你的开发工作。然后只需把分支重置到相应的 `HEAD^#`：

```sh,label=sh
git reset --hard HEAD^1
```

另外，在此阶段执行 `git pull --rebase`，会把你在 `main` 上的改动变基到最新的 `freebsd/main` 上。

**问：** 但我还需要修正自己的 `main` 分支，该怎么做？

**答：** Git 在 `freebsd/` 命名空间中跟踪远端仓库的分支。要修正 `main` 分支，只需让它指向远端的 `main`：

```sh,label=sh
git branch -f main freebsd/main
```

Git 中的分支没有什么神秘之处：它们只是图上的标签，会随着提交自动前移。所以上面的做法之所以有效，只是因为你移动了一个标签。这样做不需要保留分支的任何元数据。

##### 5.6.2.4. 混合与匹配分支 {#_5-6-2-4-混合与匹配分支}

**问：** 我有 `worker` 与 `async` 两个分支，想把它们合并成一个名为 `feature` 的分支，同时保留两者的提交。

**答：** 这是拣选的活儿。

```sh,label=sh
% git checkout worker
% git checkout -b feature	# 新建分支
% git cherry-pick main..async	# 引入改动
```

现在你有了一个名为 `feature` 的新分支，它汇集了两个分支的提交。你还可以用 `git rebase` 进一步整理。

**问：** 我有一个名为 `driver` 的分支，想把它拆成 `kernel` 与 `userland`，以便分别演进，并各自就绪时分别提交。

**答：** 这需要一点准备工作，但繁重的工作由 `git rebase` 完成。

```sh,label=sh
% git checkout driver		# 检出 driver
% git checkout -b kernel	# 创建 kernel 分支
% git checkout -b userland	# 创建 userland 分支
```

现在你有了两个完全相同的分支，接下来该分离提交。先假设 `driver` 中的所有提交都归入 `kernel` 或 `userland` 其中之一，而不同时归入两者。

```sh,label=sh
% git rebase -i main kernel
```

只保留你想要的改动（对应 `p` 或 `pick` 行），删除不需要的提交（听起来吓人，但万一不行，你可以把这些全丢掉、用 `driver` 分支重来，因为你还没动过它）。

```sh,label=sh
% git rebase -i main userland
```

再对 `userland` 分支做与 `kernel` 分支相同的操作。

**问：** 太好了！我照着上面的做了，但漏掉了 `kernel` 分支里的一个提交。怎么补回？

**答：** 可以用 `driver` 分支找出漏掉的那个提交的哈希，然后拣选它。

```sh,label=sh
% git checkout kernel
% git log driver
% git cherry-pick $HASH
```

**问：** 好。情况与上面相同，但我的提交混在一起了。我需要把一个提交的一部分分到某个分支，其余分到另一个分支。事实上我有好几个这样的提交。你说的用变基来挑选听起来挺棘手。

**答：** 这种情况下，更好的做法是先整理原始分支、把提交分开，再用上面的方法拆分分支。

假设只有一个提交，且树是干净的。你可以用 `git rebase` 加上 `edit` 行，也可以直接对顶端的提交操作，两种方式步骤相同。首先要回退一个提交，同时把改动留在树中不提交：

```sh,label=sh
% git reset HEAD^
```

注意：不要，再说一次，不要在这里加 `--hard`，因为它会把改动从树中一并删除。

如果运气好，需要拆分的改动完全按文件划分，那么对每组文件照常执行 `git add`，再 `git commit` 即可。注意：这样做时，重置会丢掉原来的提交信息，所以若你需要它，应先另存一份（不过 `git log $HASH` 也能找回）。

如果运气不好，就需要拆分文件内部。另有一个工具可以做到，你可以一次处理一个文件。

```sh,label=sh
git add -i foo/bar.c
```

它会逐块遍历差异，逐个询问你是纳入还是排除该 hunk。处理完后执行 `git commit`，剩余的改动会留在树中。你也可以多次运行它，甚至跨多个文件运行（不过我觉得一次处理一个文件，再用 `git rebase -i` 把相关提交折叠到一起更省事）。

##### 5.6.2.5. 加入 FreeBSD GitHub 组织 {#_5-6-2-5-加入-freebsd-github-组织}

**问：** 如何加入 FreeBSD GitHub 组织？

**答：** 详见[我们的 GitHub Wiki 说明](https://wiki.freebsd.org/GitHub#Joining_the_Organisation)。简言之，所有 FreeBSD 提交者都可加入；非提交者提出申请将逐案审议。

#### 5.6.3. 克隆与镜像 {#_5-6-3-克隆与镜像}

**问：** 我想镜像整个 Git 仓库，该怎么做？

**答：** 若你只想镜像，那么

```sh,label=sh
% git clone --mirror $URL
```

就够了。不过，如果你要把这份镜像用于“日后再重新克隆”以外的用途，它有两个缺点。

第一，这是“裸仓库”，只有仓库数据库，没有检出的工作树。这对镜像很好，对日常工作则很糟。可以用 `git worktree` 绕开：

```sh,label=sh
% git clone --mirror https://git.freebsd.org/ports.git ports.git
% cd ports.git
% git worktree add ../ports main
% git worktree add ../quarterly branches/2020Q4
% cd ../ports
```

但如果你不打算用这份镜像再做本地克隆，那它就不合适了。

第二个缺点是，Git 通常会把上游的 refs（分支名、标签等）重写为本地形式，使本地 refs 可以独立于上游演进。这意味着，如果你在该仓库上向私有项目分支以外的地方提交，改动会丢失。

**问：** 那我改用什么办法？

**答：** 你可以把上游仓库的所有 refs 塞进本地仓库的一个私有命名空间。Git 通过“refspec”克隆全部内容，默认的 refspec 是：

```sh,label=sh
        fetch = +refs/heads/*:refs/remotes/freebsd/*
```

它表示只抓取分支 refs。

但 FreeBSD 仓库中还有不少其他内容。要看到它们，可以为每个 ref 命名空间显式添加 refspec，也可以抓取全部内容。按如下方式配置你的仓库：

```sh,label=sh
git config --add remote.freebsd.fetch '+refs/*:refs/freebsd/*'
```

这会把上游仓库中的一切放入本地仓库的 `refs/freebsd/` 命名空间。请注意，这也会抓取所有未转换的第三方分支，与之相关的 refs 数量相当大。

引用这些 refs 时需要使用全名，因为它们不在 Git 的常规命名空间内。

```sh,label=sh
git log refs/freebsd/vendor/zlib/1.2.10
```

会查看 zlib 第三方分支从 1.2.10 开始的日志。

### 5.7. 与他人协作 {#_5-7-与他人协作}

在 FreeBSD 这样庞大的项目上做好软件开发，关键之一是在把改动推入源码树之前能与人协作。FreeBSD 项目的 Git 仓库目前还不允许推送用户创建的分支，因此若想与他人分享改动，必须借助其他机制（如自建的 GitLab 或 GitHub）来共享用户生成分支中的改动。

下面的说明演示如何基于 FreeBSD 的 `main` 分支建立用户生成分支，并推送到 GitHub。

开始之前，请确保本地 Git 仓库已更新，并按前文所述设置了正确的 origins。

```sh,label=sh
% git remote -v
freebsd https://git.freebsd.org/src.git (fetch)
freebsd ssh://git@gitrepo.freebsd.org/src.git (push)
```

第一步是在 GitHub 上按[这些指引](https://docs.github.com/en/github/getting-started-with-github/fork-a-repo)为 [FreeBSD](https://github.com/freebsd/freebsd-src) 创建派生仓库。派生目标应是你个人的 GitHub 账号（我的是 gvnn3）。

现在在本地系统中添加一个指向你派生仓库的远端：

```sh,label=sh
% git remote add github git@github.com:gvnn3/freebsd-src.git
% git remote -v
github	git@github.com:gvnn3/freebsd-src.git (fetch)
github	git@github.com:gvnn3/freebsd-src.git (push)
freebsd	https://git.freebsd.org/src.git (fetch)
freebsd	ssh://git@gitrepo.freebsd.org/src.git (push)
```

有了这些，就可以按前文所述创建分支。

```sh,label=sh
% git checkout -b gnn-pr2001-fix
```

在分支中随意修改。构建、测试，等准备好与他人协作时，就该把改动推送到你在托管平台上的分支。推送之前必须先设置合适的上游，正如你第一次尝试推送到 `github` 远端时 Git 会告诉你的：

```sh,label=sh
% git push github
fatal: The current branch gnn-pr2001-fix has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream github gnn-pr2001-fix
```

按 `git` 的建议设置推送即可成功：

```sh,label=sh
% git push --set-upstream github gnn-feature
Enumerating objects: 20486, done.
Counting objects: 100% (20486/20486), done.
Delta compression using up to 8 threads
Compressing objects: 100% (12202/12202), done.
Writing objects: 100% (20180/20180), 56.25 MiB | 13.15 MiB/s, done.
Total 20180 (delta 11316), reused 12972 (delta 7770), pack-reused 0
remote: Resolving deltas: 100% (11316/11316), completed with 247 local objects.
remote:
remote: Create a pull request for 'gnn-feature' on GitHub by visiting:
remote:      https://github.com/gvnn3/freebsd-src/pull/new/gnn-feature
remote:
To github.com:gvnn3/freebsd-src.git
 * [new branch]                gnn-feature -> gnn-feature
Branch 'gnn-feature' set up to track remote branch 'gnn-feature' from 'github'.
```

此后对同一分支的改动默认会正确推送：

```sh,label=sh
% git push
Enumerating objects: 4, done.
Counting objects: 100% (4/4), done.
Delta compression using up to 8 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (3/3), 314 bytes | 1024 bytes/s, done.
Total 3 (delta 1), reused 1 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (1/1), completed with 1 local object.
To github.com:gvnn3/freebsd-src.git
   9e5243d7b659..cf6aeb8d7dda  gnn-feature -> gnn-feature
```

此时你的工作已在你 GitHub 上的分支中，可以把链接分享给其他协作者。

### 5.8. 落地 GitHub 拉取请求 {#_5-8-落地-github-拉取请求}

本节说明如何落地针对 GitHub 上 FreeBSD Git 镜像提交的 GitHub 拉取请求。虽然目前这不是提交补丁的官方方式，但有时好的修复正是这样来的，最简便的做法就是把它弄进提交者的树中，再从那里推入 FreeBSD 的树。类似步骤也可用于从其他仓库拉取分支并落地。提交他人的拉取请求时，应格外仔细地检查所有改动，确保与所声称的完全一致。

开始之前，请确保本地 Git 仓库已更新，并按前文所述设置了正确的 origins。此外，还要确保存在以下 origins：

```sh,label=sh
% git remote -v
freebsd https://git.freebsd.org/src.git (fetch)
freebsd ssh://git@gitrepo.freebsd.org/src.git (push)
github https://github.com/freebsd/freebsd-src (fetch)
github https://github.com/freebsd/freebsd-src (fetch)
```

拉取请求往往很简单，只含一个提交。这种情况下可以用精简做法，上一节的做法同样可行。这里的做法是：新建分支、拣选改动、调整提交信息、做合理性检查，然后推送。本例使用 `staging` 分支，名字可任意。该手法适用于拉取请求中的任意数量提交，尤其是改动能干净地应用到 FreeBSD 树时。不过当有多个提交、尤其需要小幅调整时，`git rebase -i` 比 `git cherry-pick` 更好用。简言之，以下命令会新建分支、从拉取请求中拣选改动、进行测试、调整提交信息，再快进合并回 `main`。下文用 `$PR` 表示 PR 编号。调整信息时，加上 `Pull Request: https://github.com/freebsd-src/pull/$PR`。所有提交到 FreeBSD 仓库的拉取请求都应至少由一人审查。审查者不必是提交者本人，但若是本人提交，则应信任其他审查者有能力审查该提交。提交者在把拉取请求推入仓库之前做了代码审查的，应在提交中加上 `Reviewed by:` 一行，因为此时这并非默认隐含。在 GitHub 上审查并批准该提交的人也应加入 `Reviewed by:`。一如既往，应仔细确认改动确实实现了应有功能，且不含恶意代码。

> **注意**
>
> 另外，请检查拉取请求的作者名是否为匿名。GitHub 的 Web 编辑界面会生成这样的名字：
>
> ```sh
> Author:     github-user <38923459+github-user@users.noreply.github.com>
> ```
>
> 应当礼貌地请求作者提供更好的名字和/或邮箱。还应格外注意，确保不引入风格问题或恶意代码。

```sh,label=sh
% git fetch github pull/$PR/head:staging
% git rebase -i main staging	# 把 staging 分支前移，在此调整提交信息
<在此按需测试>
% git checkout main
% git pull --ff-only		# 若已过了一段时间，取得最新内容
% git checkout main
% git merge --ff-only staging
<如需要可再测试一次>
% git push freebsd --push-option=confirm-author
```

对于含多个提交、存在冲突的复杂拉取请求，按以下步骤操作。

1. 检出该拉取请求：`git checkout github/pull/XXX`
2. 创建用于变基的分支：`git checkout -b staging`
3. 用 `git rebase -i main staging` 把 `staging` 分支变基到最新的 `main`
4. 解决冲突，并进行所需的测试
5. 按上面的方式把 `staging` 分支快进合并进 `main`
6. 对改动做最后的合理性检查，确保一切正常
7. 推送到 FreeBSD 的 Git 仓库。

当把在别处开发的分支引入本地树以进行提交时，这套流程同样适用。

处理完拉取请求后，用 GitHub 的 Web 界面关闭它。值得一提的是，若你的 `github` origin 使用 `https://`，则整个过程中只有关闭拉取请求这一步需要 GitHub 账号。

## 6. 版本控制历史 {#_6-版本控制历史}

相关内容已迁至 [Git 入门](https://docs.freebsd.org/en/articles/committers-guide/#git-primer) 一节。

FreeBSD 源代码仓库于 2008 年 5 月 31 日从 CVS 切换到 Subversion。第一个真正的 SVN 提交是 *r179447*。源代码仓库于 2020 年 12 月 23 日从 Subversion 切换到 Git。最后一个真正的 svn 提交是 *r368820*。第一个真正的 git 提交哈希是 *5ef5f51d2bef80b0ede9b10ad5b0e9440b60518c*。

FreeBSD `doc/www` 仓库于 2012 年 5 月 19 日从 CVS 切换到 Subversion。第一个真正的 SVN 提交是 *r38821*。文档仓库于 2020 年 12 月 8 日从 Subversion 切换到 Git。最后一个 SVN 提交是 *r54737*。第一个真正的 git 提交哈希是 *3be01a475855e7511ad755b2defd2e0da5d58bbe*。

FreeBSD `ports` 仓库于 2012 年 7 月 14 日从 CVS 切换到 Subversion。第一个真正的 SVN 提交是 *r300894*。Ports 仓库于 2021 年 4 月 6 日从 Subversion 切换到 Git。最后一个 SVN 提交是 *r569609*。第一个真正的 git 提交哈希是 *ed8d3eda309dd863fb66e04bccaa513eee255cbf*。

## 7. 设置、约定与传统 {#_7-设置、约定与传统}

作为新开发者，有几件事需要处理。第一组步骤仅针对提交者。对于没有提交权限的人，这些步骤必须由导师完成。

### 7.1. 致新提交者 {#_7-1-致新提交者}

获得 FreeBSD 各仓库提交权限的人必须遵循以下步骤。

- 提交每一项此类改动之前，先取得导师批准！
- 所有 **src** 的提交先进入 FreeBSD-CURRENT，之后才合并到 FreeBSD-STABLE。FreeBSD-STABLE 分支必须与该分支早期版本保持 ABI 与 API 兼容性。不要合并破坏这一兼容性的改动。

**新提交者的步骤**

1. 添加作者条目

   **doc/shared/authors.adoc**——添加作者条目。后续步骤依赖该条目，漏掉这一步会导致 **doc/** 构建失败。这项工作相对简单，但仍是检验版本控制技能的第一个好机会。

2. 更新开发者与贡献者列表

   **doc/shared/contrib-committers.adoc**——添加一条记录，随后它会出现在[贡献者列表](https://docs.freebsd.org/en/articles/contributors/#staff-committers) 的“开发者”部分。条目按姓氏排序。

   **doc/shared/contrib-additional.adoc**——*删除*该记录。条目按名字排序。

3. 添加新闻条目

   **doc/website/data/en/news/news.toml**——添加一条记录。参照其他宣布新提交者的条目，沿用其格式。使用提交权限批准邮件中的日期。

4. 添加 PGP 密钥

   Dag-Erling Smørgrav（`des@FreeBSD.org`）编写了 shell 脚本（**doc/documentation/tools/addkey.sh**）以简化这一操作。更多信息见 [README](https://cgit.freebsd.org/doc/plain/documentation/static/pgpkeys/README) 文件。

   用 **doc/documentation/tools/checkkey.sh** 验证密钥是否符合最低最佳实践标准。

   添加并检查密钥后，把两份更新过的文件加入版本控制，然后提交。该文件中的条目按姓氏排序。

   > **注意**
   >
   > 在仓库中保有当前的 PGP/GnuPG 密钥非常重要。确认提交者身份时可能需要该密钥，例如 `FreeBSD Administrators <admins@FreeBSD.org>` 在账户恢复时可能需要它。`FreeBSD.org` 用户的完整密钥环可从 [https://docs.FreeBSD.org/pgpkeys/pgpkeys.txt](https://docs.FreeBSD.org/pgpkeys/pgpkeys.txt) 下载。

5. 更新导师与学员信息

   **src/share/misc/committers-<repository>.dot**——在当前提交者部分添加一条记录，其中 *repository* 为 `doc`、`ports` 或 `src`，取决于所授予的提交权限。

   在末尾部分为每一对导师/学员关系各添加一条记录。

6. 更新 git mailmap 文件

   **src/.mailmap**、**doc/.mailmap** 与 **ports/.mailmap**——为你在成为 FreeBSD 提交者之前创建的提交添加一条记录。

   把提交映射到你的 FreeBSD 地址，便于我们跟踪可能已经适合获得提交权限的外部提交者。你也可以借此修正默认 `git log` 输出中的旧姓名、拼写错误的姓名等。

7. 生成 Kerberos 密码

   参见 [Kerberos 与 LDAP Web 密码](https://docs.freebsd.org/en/articles/committers-guide/#kerberos-ldap)，为使用 [bug 跟踪数据库](https://bugs.freebsd.org/bugzilla/)等其他 FreeBSD 服务生成或设置 Kerberos 账户（该步骤中你会获得一个 bug 跟踪账户）。

8. 可选：启用 Wiki 账户

   [FreeBSD Wiki](https://wiki.freebsd.org) 账户——Wiki 账户可用于分享项目与想法。尚无账户的人可按照 [Wiki/About 页面](https://wiki.freebsd.org/Wiki/About) 上的说明申请。若在 Wiki 账户方面需要帮助，请联系 [wiki-admin@FreeBSD.org](mailto:wiki-admin@FreeBSD.org)。

9. 可选：更新 Wiki 信息

   Wiki 信息——获得 wiki 访问权限后，有人会在 [How We Got Here](https://wiki.freebsd.org/HowWeGotHere)、[IRC Nicks](https://wiki.freebsd.org/IRC/Nicknames)、[Dogs of FreeBSD](https://wiki.freebsd.org/Community/Dogs) 以及 [Cats of FreeBSD](https://wiki.freebsd.org/Community/Cats) 等页面上添加条目。

10. 可选：在 Ports 中添加个人信息

    **ports/astro/xearth/files/freebsd.committers.markers** 与 **src/usr.bin/calendar/calendars/calendar.freebsd**——有人会在这些文件中添加自己的条目，标明所在地或生日。

11. 可选：避免重复邮件

    订阅 [doc 仓库所有分支的提交消息](https://lists.FreeBSD.org/subscription/dev-commits-doc-all)、[Ports 仓库所有分支的提交消息](https://lists.FreeBSD.org/subscription/dev-commits-ports-all) 或 [src 仓库所有分支的提交消息](https://lists.FreeBSD.org/subscription/dev-commits-src-all) 的用户，可能希望退订，以免收到提交消息及后续邮件的重复副本。

### 7.2. 面向所有人 {#_7-2-面向所有人}

1. 向其他开发者介绍自己，否则没人知道你是谁、在做什么。介绍不必是详尽传记，写一两段即可：你是谁、计划以开发者身份在 FreeBSD 中做什么、导师是谁。把邮件发送到 FreeBSD 开发者邮件列表，你就可以开始了。

2. 登录 `freefall.FreeBSD.org`，创建一个 **/var/forward/user** 文件（其中 *user* 是你的用户名），内容为你希望接收发往 *yourusername*@FreeBSD.org 的邮件的地址。该地址会收到所有提交消息，以及发往 FreeBSD 提交者邮件列表和 FreeBSD 开发者邮件列表的其他邮件。在 `freefall` 上长期占位的超大邮箱在需要腾出空间时可能被无声截断，因此请转发或另存到别处。

   > **注意**
   >
   > 如果你的邮件系统使用带严格规则的 SPF，应将 `mx2.FreeBSD.org` 排除在 SPF 检查之外。

   处理垃圾邮件给负责邮件列表处理的中央邮件服务器带来沉重负担，因此前端服务器会做一些基本检查，并据检查结果丢弃部分邮件。目前唯一的检查是连接主机的 DNS 信息是否规范，但这一点可能会变。有人把这些检查当作有效邮件被退回的原因。若要为自己的邮件关闭这些检查，可在 `freefall.FreeBSD.org` 上创建名为 **~/.spam_lover** 的文件。

   > **注意**
   >
   > 属于开发者但没有提交权限的人不会收到提交者或开发者邮件列表的订阅。订阅关系由访问权限决定。

#### 7.2.1. SMTP 访问设置 {#_7-2-1-smtp-访问设置}

若你希望通过 FreeBSD.org 的基础设施发送电子邮件，请按以下步骤操作：

1. 将邮件客户端指向 `smtp.FreeBSD.org:587`。
2. 启用 STARTTLS。
3. 确保你的 `From:` 地址设为 `_yourusername_@FreeBSD.org`。
4. 身份验证可使用你的 FreeBSD Kerberos 用户名与密码（参见 [Kerberos 与 LDAP Web 密码](https://docs.freebsd.org/en/articles/committers-guide/#kerberos-ldap)）。首选 `_yourusername_/mail` 主体，因为它仅用于向邮件资源进行身份验证。

   > **注意**
   >
   > 输入用户名时不要包含 `@FreeBSD.org`。
   >
   > **补充说明**
   >
   > - 只接受来自 `_yourusername_@FreeBSD.org` 的邮件。若你以某个用户身份通过验证，就不允许以另一个用户身份发信。
   > - 会在头部附加 SASL 用户名：（`Authenticated sender: _username_`）。
   > - 主机设有多种速率限制，以减少暴力破解尝试。

##### 7.2.1.1. 使用本地 MTA 把邮件转发到 FreeBSD.org SMTP 服务 {#_7-2-1-1-使用本地-mta-把邮件转发到-freebsd-org-smtp-服务}

也可以使用本地 MTA，把本地发出的邮件转发到 FreeBSD.org 的 SMTP 服务器。

**示例 1. 使用 Postfix**

要让本地 Postfix 实例把来自 `_yourusername_@FreeBSD.org` 的邮件转发到 FreeBSD.org 服务器，请在 **main.cf** 中添加：

```ini,label=ini
sender_dependent_relayhost_maps = hash:/usr/local/etc/postfix/relayhost_maps
smtp_sasl_auth_enable = yes
smtp_sasl_security_options = noanonymous
smtp_sasl_password_maps = hash:/usr/local/etc/postfix/sasl_passwd
smtp_use_tls = yes
```

创建 **/usr/local/etc/postfix/relayhost_maps**，内容如下：

```ini,label=ini
yourusername@FreeBSD.org  [smtp.freebsd.org]:587
```

创建 **/usr/local/etc/postfix/sasl_passwd**，内容如下：

```ini,label=ini
[smtp.freebsd.org]:587          yourusername:yourpassword
```

如果这台邮件服务器还有其他人使用，你可能需要防止他们以你的地址发信。为此，请在 **main.cf** 中添加：

```ini,label=ini
smtpd_sender_login_maps = hash:/usr/local/etc/postfix/sender_login_maps
smtpd_sender_restrictions = reject_known_sender_login_mismatch
```

创建 **/usr/local/etc/postfix/sender_login_maps**，内容如下：

```ini,label=ini
yourusername@FreeBSD.org yourlocalusername
```

其中 *yourlocalusername* 是连接本地 Postfix 实例所用的 SASL 用户名。

**示例 2. 使用 OpenSMTPD**

要让本地 OpenSMTPD 实例把来自 `_yourusername_@FreeBSD.org` 的邮件转发到 FreeBSD.org 服务器，请在 **smtpd.conf** 中添加：

```ini,label=ini
action "freebsd" relay host smtp+tls://freebsd@smtp.freebsd.org:587 auth <secrets>
match from any auth yourlocalusername mail-from "_yourusername_@freebsd.org" for any action "freebsd"
```

其中 *yourlocalusername* 是连接本地 OpenSMTPD 实例所用的 SASL 用户名。

创建 **/usr/local/etc/mail/secrets**，内容如下：

```ini,label=ini
freebsd	yourusername:yourpassword
```

**示例 3. 使用 Exim**

要让本地 Exim 实例把来自 `_example_@FreeBSD.org` 的所有邮件转发到 FreeBSD.org 服务器，请在 Exim 配置文件中添加：

```ini,label=ini
Routers section: (at the top of the list):
freebsd_send:
   driver = manualroute
   domains = !+local_domains
   transport = freebsd_smtp
   route_data = ${lookup {${lc:$sender_address}} lsearch {/usr/local/etc/exim/freebsd_send}}

Transport Section:
freebsd_smtp:
        driver = smtp
  tls_certificate=<local certificate>
  tls_privatekey=<local certificate private key>
  tls_require_ciphers = EECDH+ECDSA+AESGCM:EECDH+aRSA+AESGCM:EECDH+ECDSA+SHA384:EECDH+ECDSA+SHA256:EECDH+aRSA+SHA384:EECDH+aRSA+SHA256:EECDH+AESGCM:EECDH:EDH+AESGCM:EDH+aRSA:HIGH:!MEDIUM:!LOW:!aNULL:!eNULL:!LOW:!RC4:!MD5:!EXP:!PSK:!SRP:!DSS
  dkim_domain = <local DKIM domain>
  dkim_selector = <local DKIM selector>
  dkim_private_key= <local DKIM private key>
  dnssec_request_domains = *
  hosts_require_auth = smtp.freebsd.org

Authenticators:
freebsd_plain:
  driver = plaintext
  public_name = PLAIN
  client_send = ^example/mail^examplePassword
  client_condition = ${if eq{$host}{smtp.freebsd.org}}
```

创建 **/usr/local/etc/exim/freebsd_send**，内容如下：

```ini,label=ini
example@freebsd.org:smtp.freebsd.org::587
```

### 7.3. 导师 {#_7-3-导师}

所有新开发者在前几个月都会被分配导师。导师负责向学员传授项目的规则与约定，并引导其在开发者社区迈出第一步。导师还对该学员在这一初始阶段的行为负有个人责任。

对提交者而言：未先取得导师批准，不要提交任何内容。在提交信息中用 `Approved by:` 行记录该批准。

当导师认为学员已掌握要领、可以独立提交时，会通过提交 **mentors** 文件来宣布这一点。该文件位于各仓库的 **admin** 孤立分支中。有关如何访问这些分支的详细信息，见 [admin 分支](https://docs.freebsd.org/en/articles/committers-guide/#admin-branch)。

## 8. 提交前审核 {#_8-提交前审核}

代码审核是提高软件质量的一种方式。以下准则适用于对 `src` 仓库 `main`（-CURRENT）分支的提交。其他分支以及 `ports` 与 `docs` 树各有自己的审核政策，但对需要审核的提交，这些准则通常适用：

- 所有非琐碎的改动都应在提交到仓库之前经过审核。
- 审核可通过电子邮件、在 Bugzilla 中、在 Phabricator 中或以其他方式进行。在可能的情况下，审核应当公开。
- 负责某项代码改动的开发者，也负责完成所有与审核相关的必要修改。
- 代码审核可以是反复迭代的过程，直到补丁可以提交为止。具体来说，补丁送审后应先得到明确的“看起来没问题”的结论，然后才能提交。只要表达明确，形式可依审核方式而定。
- 超时不能代替审核。

有时代码审核的耗时会比你期望的更长，尤其是较大的特性。可采用的缩短补丁审核时间的做法有：

- 审核他人的补丁。你乐于帮忙，别人也更愿意为你这样做；善意是我们最看重的资本。
- 催促补丁。若事情紧急，说明为什么让该补丁合入对你很重要，并每隔几天催促一次。若不紧急，按惯例的礼貌频率是一周一次。记住，你占用的是其他专业开发者宝贵的时间。
- 在邮件列表、IRC 等渠道求助。他人可能直接帮你，或推荐一位审核者。
- 把补丁拆成若干个彼此依赖的较小补丁。补丁越小，有人愿意快速看一眼的可能性就越大。

  进行大型改动时，从一开始就记住这一点很有帮助，因为事后把大改动拆小往往很困难。

开发者应既以审核者、也以被审核者的身份参与代码审核。如果有人愿意抽空审核你的代码，你也应对他人回报同样的善意。注意，任何人都可以审核补丁并给出反馈，但只有合适的领域专家才能批准改动。这通常是一位经常处理相关代码的提交者。

有时可能找不到领域专家。这种情况下，由有经验的开发者完成审核，并配合适当的测试即可。

## 9. 提交后 LLM 审核 {#_9-提交后-llm-审核}

srcmgr@ 运营 llm-postcr，由它审核 `src` 仓库的提交。它把每个提交交给大语言模型（LLM）以查找缺陷，目前经由 Claude Code 完成。它报告具体、可观察到的问题，而非风格问题。

llm-postcr 也会报告提交所涉代码中早已存在的缺陷。这类报告会标记为“pre-existing”，是否处理由提交者决定。例如，若某人修复了某个函数中的内存泄漏，该服务可能报告附近另一个函数中存在类似的泄漏，修复它显然是正确做法。反之，若缺陷影响很小，但修复它需要大量工作，那么搁置不处理也可能是合理选择。有疑问时，可向其他开发者或 srcmgr@ 求助。

该服务采用自愿加入机制。报告发给已加入的提交者，其余情况发给 srcmgr@。要加入，请在 `freefall.FreeBSD.org` 上创建 **~/.llm-postcr-opt-in** 文件。如果你的主目录不可被他人读取，请私下联系 srcmgr@。

报告由 LLM 撰写，可能有误。若某次提交修复了 llm-postcr 服务报告的缺陷，请在其日志消息中加入以下行：

```sh,label=sh
Reported by:	llm-postcr
```

该服务不能替代提交前审核或测试。有关报告的反馈请发送给 srcmgr@。

## 10. 提交日志消息 {#_10-提交日志消息}

本节给出关于提交日志格式的一些建议与惯例。

### 10.1. 为什么提交信息重要？ {#_10-1-为什么提交信息重要}

在 Git、Subversion 或其他版本控制系统（VCS）中提交改动时，系统会提示你写一段描述该提交的文字——提交信息。这条提交信息有多重要？值得花相当多的精力去写吗？如果只写一句 `fixed a bug`，真的会有影响吗？

多数项目都有不止一位开发者，并会持续一段时间。提交信息是与现在和将来的其他开发者沟通的非常重要的手段。

FreeBSD 有数百名活跃开发者，数十万个提交跨越数十年的历史。在此过程中，开发者社区认识到优秀提交信息的价值；其中有些是付出代价才学到的教训。

提交信息至少有三种用途：

- 与其他开发者沟通

  FreeBSD 的提交会向多个邮件列表发送电子邮件，其中包含提交信息以及补丁本身的副本。提交信息也会通过 `git log` 之类的命令查看。这些方式让其他开发者了解正在进行的改动；对方可能想测试该改动，可能对该话题感兴趣并想更细致地审阅，也可能正在进行相关项目并希望借此交流获益。

- 让改动可被查找

  在历史悠久的大型项目中，调查某个问题或行为变化时，可能很难找到所关注的改动。详尽细致的提交信息让检索可能相关的改动变得可行。例如 `git log --since 1year --grep 'USB timeout'`。

- 作为历史文档

  提交信息为将来的开发者记录改动，也许是数年或数十年之后。这位未来的开发者甚至可能就是原作者你。今天看起来显而易见的改动，很久之后未必如此。

`git blame` 命令会为源文件的每一行标注引入该行的改动（哈希与主题行）。

说明重要性之后，以下是 FreeBSD 良好提交信息的要素：

### 10.2. 从主题行开始 {#_10-2-从主题行开始}

提交信息应以单行主题开头，简要概括改动。主题本身应让读者迅速判断该改动是否值得关注。

### 10.3. 保持主题行简短 {#_10-3-保持主题行简短}

主题行应在保留必要信息的前提下尽量简短。这样浏览 Git 日志更高效，`git log --oneline` 也能在 80 列的单行内显示短哈希与主题。一个经验法则是控制在 67 个字符以内，若有可能，争取 50 个字符以内。

### 10.4. 如适用，为主题行加上组件前缀 {#_10-4-如适用-为主题行加上组件前缀}

若改动涉及特定组件，可在主题行前加上该组件名与冒号（:）。若适用，尽量沿用同一批文件此前提交所用的前缀。

✓ `foo: Add -k option to keep temporary data`

把该前缀计入上文建议的 67 字符限制，以便 `git log --oneline` 不至于换行。

### 10.5. 主题首字母大写 {#_10-5-主题首字母大写}

主题本身的首字母应大写。前缀（如有）除非必要不大写（例如 `USB:` 仍大写）。

### 10.6. 主题行不以标点结尾 {#_10-6-主题行不以标点结尾}

不要以句号或其他标点结尾。就此而言，主题行类似报纸标题。

### 10.7. 用空行分隔主题与正文 {#_10-7-用空行分隔主题与正文}

用空行把正文与主题分开。

有些琐碎的提交不需要正文，只有主题。

✓ `ls: Fix typo in usage text`

### 10.8. 将消息限制在 72 列 {#_10-8-将消息限制在-72-列}

`git log` 与 `git format-patch` 会把提交信息缩进四个空格。按 72 列换行可在右侧留出对称的边距。把消息限制在 72 个字符，还能让格式化补丁中的提交信息低于 RFC 2822 建议的电子邮件行长上限 78 个字符。该限制与多种可能渲染提交信息的工具都能很好地配合；行更长时换行可能不一致。

### 10.9. 使用现在时、命令式语气 {#_10-9-使用现在时、命令式语气}

这有助于写出简短的主题行，并保持一致性，包括与自动生成的提交信息（例如 `git revert` 生成的）保持一致。在阅读一串提交主题时，这一点很重要。可以把主题看作补全“应用后，此改动将……”这句话。

✓ `foo: Implement the -k (keep) option`
✗ `foo: Implemented the -k option`
✗ `This change implements the -k option in foo`
✗ `-k option added`

### 10.10. 关注做了什么和为什么，而非怎么做 {#_10-10-关注做了什么和为什么-而非怎么做}

说明改动达成了什么、为什么要做，而不是怎么做。

不要假设读者熟悉该问题。解释改动的背景与动机。若你有基准测试数据，请一并给出。

若改动存在限制或未尽之处，请在提交信息中说明。

### 10.11. 考虑提交信息的某些部分是否更适合写成代码注释 {#_10-11-考虑提交信息的某些部分是否更适合写成代码注释}

写提交信息时，你有时会写上一两句，解释改动中某个棘手或令人困惑的方面。遇到这种情况，考虑把该解释作为注释写进代码本身是否有价值。

### 10.12. 为将来的自己写提交信息 {#_10-12-为将来的自己写提交信息}

写某次改动的提交信息时，你对全部背景了然于心——是什么促成了改动、考虑过并否决了哪些备选方案、改动有哪些限制等等。设想一两年后你重新审视该改动，并据此撰写提交信息，使其能提供这些必要的背景。

### 10.13. 提交信息应能独立成立 {#_10-13-提交信息应能独立成立}

你可以引用邮件列表帖子、基准测试结果网站或代码审核链接。但提交信息本身应包含所有相关信息，以防这些引用将来不可访问。

同样，某次提交可能引用之前的提交，例如修复缺陷或回退时。除提交标识（修订号或哈希）外，还应写出被引用提交的主题行（或其他合适的简短引用）。随着每次 VCS 迁移（从 CVS 到 Subversion 再到 Git），旧系统的修订号标识可能变得难以追溯。

### 10.14. 在页脚中包含适当的元数据 {#_10-14-在页脚中包含适当的元数据}

除了为每次提交写入有信息量的消息外，可能还需要一些附加信息。

这些信息由一行或多行组成，每行含关键字或短语、冒号、用于对齐的制表符，然后是附加信息。

对于多个值都合理的关键字（例如用逗号分隔的 PR 列表配合 `PR:`），允许重复使用同一关键字，以避免歧义或提高可读性。

关键字或短语如下：

| 关键字 | 说明 |
| --- | --- |
| `PR:` | 受本次提交影响（通常是因该提交而关闭）的问题报告（如果有）。可在同一行中指定多个 PR，用逗号或空格分隔。 |
| `Reported by:` | 报告该问题的人的姓名与电子邮件地址；对于开发者，只写其在 FreeBSD 集群上的用户名。通常在没有 PR 时使用，例如问题是在邮件列表上报告的。 |
| `Submitted by:`（不推荐） | 提交改动但未提供完整有效补丁（尤其是没有有效电子邮件）的作者姓名。提交的补丁应通过 `git commit --author` 设置作者的全名与有效电子邮件。在迁移到 Git、允许作者与提交者字段分离之前，该字段用于外部贡献的补丁。 |
| `Reviewed by:` | 审核该改动的人的姓名与电子邮件地址；对于开发者，只写其在 FreeBSD 集群上的用户名。若补丁被提交到邮件列表请求审核且审核结果正面，只写列表名即可。若审核者不是项目成员，请给出姓名、邮箱，若涉及 Ports，再给出外部角色，例如 maintainer。审核者为开发者时写 `Reviewed by: username`；审核者为非开发者的 Ports maintainer 时写 `Reviewed by: Full Name <valid@email> (maintainer)`。 |
| `Tested by:` | 测试该改动的人的姓名与电子邮件地址；对于开发者，只写其在 FreeBSD 集群上的用户名。 |
| `Discussed with:` | 通过提供有意义的反馈而对补丁有所贡献的人的姓名与电子邮件地址；对于开发者，只写其在 FreeBSD 集群上的用户名。通常用于感谢那些未明确审核、测试或批准改动，但参与了围绕该改动的讨论，从而使改动得以改进、让人更好地理解其影响的人。 |
| `Approved by:` | 批准该改动的人的姓名与电子邮件地址；对于开发者，只写其在 FreeBSD 集群上的用户名。以下情形按惯例需要批准：新提交者处于导师指导期间；提交涉及 LOCKS 文件所覆盖的树区域（src）；发布周期期间；在不持有提交权限的仓库中提交非显而易见的改动（例如 src 提交者向 docs 提交，显而易见的修复用 `Reviewed by:` 即可）；提交由他人维护的 port。处于导师指导期间时，应在提交前取得导师批准，在该字段填写导师的用户名并注明其导师身份，例如 `Approved by: username-of-mentor (mentor)`。若由某个团队批准，写出团队名称，后跟括号中的批准者用户名，例如 `Approved by: re (username)`。 |
| `Obtained from:` | 代码来源项目的名称（如果有）。不要在该行填写个人姓名。 |
| `Fixes:` | 本次改动所修复的提交的 Git 短哈希与标题行，由 `git log -n1 --format='%h ("%s")' GIT-COMMIT-HASH` 返回。之所以包含提交标题，是为了在将来的 VCS 迁移使哈希引用失效时仍能定位被引用的提交。 |
| `MFC after:` | 若希望在稍后某个日期收到 MFC 的电子邮件提醒，请指定计划执行 MFC 之前的天数、周数或月数。 |
| `MFC to:` | 若该提交只应合并到部分稳定分支，请指定分支名。 |
| `MFH:` | 若该提交要合并到 Ports 的季度分支，请指定该季度分支。例如 `2021Q2`。 |
| `Relnotes:` | 若该改动是所在分支下一次发布说明的候选内容，设为 `yes`。候选内容包括用户可见的改动、新特性、兼容性破坏等。若忘记设置该行，或想提供更多细节，可在 src 树根目录的 `RELNOTES` 文件中添加一条记录。`RELNOTES` 文件用于生成下一次发布的发布说明。不要用 `Relnotes:` 行描述改动：它唯一有效的值是 `yes`。 |
| `Security:` | 若改动与安全漏洞或安全暴露面有关，请给出一个或多个引用或问题描述。如有可能，附上 VuXML URL 或 CVE ID。 |
| `Event:` | 做出该提交时所在活动的说明。如果这是重复举办的活动，请加上年份甚至月份，例如 `FooBSDcon 2019`。该行的用意在于认可各类会议、聚会及其他形式的交流活动，并表明这些活动有其价值。请不要为此使用 `Sponsored by:` 行，因为该行用于赞助某些特性或从事这些工作的开发者的组织。 |
| `Sponsored by:` | 本次改动的赞助组织（如果有）。多个组织用逗号分隔。若只有部分工作获得赞助，或向不同作者提供的赞助额度不同，请在每个赞助方名称后的括号中作出相应说明。例如 `Example.com (alice, code refactoring), Wormulon (bob), Momcorp (cindy)` 表示 Alice 由 Example.com 赞助进行代码重构，Wormulon 赞助了 Bob 的工作，Momcorp 赞助了 Cindy 的工作。其他作者或未获赞助，或选择不列出赞助方。 |
| `Pull Request:` | 该改动以 pull request 或 merge request 的形式提交到 FreeBSD 某个公开只读 Git 仓库。应写出该 pull request 的完整 URL，因为它们常常同时充当代码审核。例如 `https://github.com/freebsd/freebsd-src/pull/745`。 |
| `Closes:` | 该改动结束在指定 Github pull request 上讨论的补丁系列，并关闭该请求。应写出该 pull request 的完整 URL，因为它们常常同时充当代码审核。例如 `https://github.com/freebsd/freebsd-src/pull/745`。 |
| `Co-authored-by:` | 该提交其他作者的姓名与电子邮件地址。GitHub 对 Co-authored-by 尾注有详细说明，见 [https://docs.github.com/en/pull-requests/committing-changes-to-your-project/creating-and-editing-commits/creating-a-commit-with-multiple-authors](https://docs.github.com/en/pull-requests/committing-changes-to-your-project/creating-and-editing-commits/creating-a-commit-with-multiple-authors)。 |
| `Signed-off-by:` | 该标识用于声明遵守 [https://developercertificate.org/](https://developercertificate.org/) 的要求。 |
| `Differential Revision:` | Phabricator 审核的完整 URL。该行*必须*是最后一行。例如 `https://reviews.freebsd.org/D1708`。 |

**示例 4. 基于 PR 的提交日志**

该提交基于 John Smith 提交的 PR 中的补丁。提交信息的“PR”字段已填写。

```sh,label=sh
...

PR:		12345
```

提交者用 `git commit --author "John Smith <John.Smith@example.com>"` 设定补丁作者。

**示例 5. 需要审核的提交日志**

虚拟内存系统正处于改动之中。在把补丁发布到适当的邮件列表（此处为 `freebsd-arch`），且改动获得批准之后：

```sh,label=sh
...

Reviewed by:	-arch
```

**示例 6. 需要批准的提交日志**

提交某个 port，此前已与所列 `MAINTAINER` 协作，对方表示可以提交。

```sh,label=sh
...

Approved by:	abc (maintainer)
```

其中 *abc* 是批准者的账号名。

**示例 7. 引入来自 OpenBSD 的代码的提交日志**

提交某些基于 OpenBSD 项目所做工作的代码。

```sh,label=sh
...

Obtained from:	OpenBSD
```

**示例 8. 计划稍后合并到 FreeBSD-STABLE 的 FreeBSD-CURRENT 改动的提交日志**

提交某些代码，它们将在两周后从 FreeBSD-CURRENT 合并到 FreeBSD-STABLE 分支。

```sh,label=sh
...

MFC after:	2 weeks
```

其中 *2* 是计划执行 MFC 之前的天数、周数或月数。*weeks* 处可用的取值为 `day`、`days`、`week`、`weeks`、`month`、`months`。

这些信息常常需要组合使用。

设想有用户提交了一个包含 NetBSD 项目代码的 PR。开发者查看该 PR 后发现，这并非自己通常负责的树区域，于是请 `arch` 邮件列表审核该改动。由于改动复杂，开发者选择在一个月后再 MFC，以便有充足的测试时间。

提交中需要包含的附加信息大致如下：

**示例 9. 组合提交日志**

```sh,label=sh
PR:		54321
Reviewed by:	-arch
Obtained from:	NetBSD
MFC after:	1 month
Relnotes:	yes
```

## 11. 新文件的首选许可证 {#_11-新文件的首选许可证}

FreeBSD 项目完整的许可证政策记录在 [FreeBSD 许可证政策](https://docs.freebsd.org/en/articles/license-guide/) 一文中。本节其余内容旨在帮你起步。一般而言，有疑问就问：给出建议远比修复源代码树容易。

强烈建议只使用 SPDX 标注许可证。FreeBSD 项目将下列文本作为首选许可证声明：

```c,label=c
/*
 * Copyright (c) [year] [your name]
 *
 * SPDX-License-Identifier: BSD-2-Clause
 */
```

首选的顺序是先写版权声明，再写 SPDX-License-Identifier，两种顺序都可接受。向 FreeBSD 的新贡献应使用 BSD-2-Clause 许可证。FreeBSD 项目不允许在新代码中出现“广告条款”。如果树中已有代码带有广告条款，请考虑改用不含该条款的许可证。

FreeBSD 项目不鼓励全新的许可证以及对标准许可证的变体。新许可证需要获得 core@FreeBSD.org 的批准。

项目政策规定，某些非 BSD 许可证下的代码只能放在仓库的特定部分，某些情况下编译必须是条件性的，甚至默认禁用。例如，GENERIC 内核只能在等同于或实质类似于 BSD 许可证的许可证下编译。GPL、APSL、CDDL 等许可证的软件不得编译进 GENERIC。

提醒开发者：在开源中，把“open”这一半做对与把“source”这一半做对同样重要，因为对知识产权的不当处理会带来严重后果。任何疑问或顾虑都应立即提请核心团队注意。

## 12. 跟踪授予 FreeBSD 项目的许可证 {#_12-跟踪授予-freebsd-项目的许可证}

仓库中有些软件或数据是 FreeBSD 项目获得特别许可才能使用的。一个例子是供 [vt(4)](https://man.freebsd.org/cgi/man.cgi?query=vt&sektion=4&format=html) 使用的 Terminus 字体：其作者 Dimitar Zhekov 允许我们在 2 条款 BSD 许可证下使用“Terminus BSD Console”字体，而非他通常采用的常规 Open Font License。

记录这类许可授予显然是有意义的。为此，core@FreeBSD.org 决定保存一份存档。每当 FreeBSD 项目获得特别许可，我们都要求通知 core@FreeBSD.org。参与安排此类许可授予的开发者，请把以下细节发送给 core@FreeBSD.org：

- 授予特别许可的个人或组织的联系方式。
- 许可授予所覆盖的仓库文件、目录等，包括任何特别许可材料的提交修订号。
- 许可生效的日期。除另有约定，该日期为相关软件作者签发许可的日期。
- 许可证文本。
- 专门适用于 FreeBSD 使用该许可材料的任何限制、局限或例外的说明。
- 任何其他相关信息。

待 core@FreeBSD.org 确认所有必要细节已收集且正确后，秘书会发送一份经 PGP 签名的收到确认，其中包含许可细节。该确认将被长期存档，作为许可授予的永久记录。

许可证存档应只包含许可授予的细节；这里不是讨论许可证问题或其他话题的地方。许可证存档中的数据可向 core@FreeBSD.org 提出请求后查阅。

## 13. 源代码树中的 SPDX 标签 {#_13-源代码树中的-spdx-标签}

项目在源代码库中使用 [SPDX](https://spdx.dev) 标签。对于新文件，强烈建议只使用 SPDX 标注许可证（不复述完整许可证文本）。当文件只包含版权声明与 SPDX-License-Identifier 标签时，该 SPDX 标签即指定该文件的许可证。当文件同时包含 SPDX-License-Identifier 标签与逐字完整的许可证文本时，SPDX 标签仅供参考；若两者不一致，以逐字文本为准。项目从 SPDX 的[有效短许可证标识符](https://spdx.org/licenses/)列表中选取标识符，且只使用 *SPDX-License-Identifier* 标签。SPDX 表达式在 FreeBSD 软件集合中的用法完整规范，见 [FreeBSD 许可证政策](https://docs.freebsd.org/en/articles/license-guide/) 一文。

## 14. 开发者关系 {#_14-开发者关系}

当你直接处理自己的代码，或处理已明确属于你职责的代码时，大概不必在提交前先与其他提交者确认。处理系统某个明显无人维护的区域中的问题（令人惭愧的是，这样的区域确实有一些）时也是如此。修改由他人正式或非正式维护的系统部分时，考虑像开发者在获得提交权限之前那样先请求审核。对于 port，请联系 **Makefile** 中所列的 `MAINTAINER`。

要判断某个树区域是否有人维护，查看树根目录的 `MAINTAINERS` 文件。若其中没有列出任何人，可浏览修订历史，看看过去是谁提交的改动。要列出过去两年内某个文件所有提交作者的姓名、电子邮件地址及各自的提交数量，并按提交数从多到少排序，可使用：

```sh,label=sh
% git -C /path/to/repo shortlog -sne --since="2 years" -- relative/path/to/file
```

若询问无人回应，或提交者以其他方式表明对所涉区域不感兴趣，那就直接提交。

> **重要**
>
> 避免给维护者发送私人邮件。其他人可能对讨论过程感兴趣，而不只是最终结果。

如果出于任何理由对某次提交存有疑虑，先审核再提交。宁可当时就被批驳，也不要等它成为仓库的一部分之后再被批驳。如果某次提交确实引发了争议，可以考虑先回退该改动，直到问题解决。记住，有了版本控制系统，我们总能改回去。

不要质疑他人的动机。若他们对某个问题看到了不同的解决方案，甚至看到的是另一个问题，那多半不是因为他们愚蠢、出身可疑，或想破坏辛苦的工作、个人形象乃至 FreeBSD，而基本上只是因为他们看世界的角度不同。不同是好事。

诚实地表达异议。从自身立场的优点出发论证，坦率说明它可能存在的不足，并以开放的心态看待他们的方案，甚至他们对问题的看法。

接受纠正。我们都是会犯错的。犯了错就道歉，然后继续前行。不要自责不已，更不要因为自己的错误而责怪他人。不要把时间浪费在尴尬或相互指责上，解决问题后继续前进。

寻求帮助。主动寻求（并给予）同行审核。开源软件本应擅长的一点，就是有众多目光投向它；但如果没人愿意审核代码，这一点就无从谈起。

## 15. 有疑问时…… {#_15-有疑问时}

对某事不确定时，无论那是技术问题还是项目惯例，务必提问。保持沉默就永远无法推进。

若涉及技术问题，请在公开邮件列表上提问。不要图省事直接给知道答案的某个人发邮件。这样每个人都能从问题与答案中受益。

对于项目特定或管理方面的问题，请按以下顺序询问：

- 你的导师或前任导师。
- 在 IRC、电子邮件等渠道上有经验的提交者。
- 任何“戴帽子”的团队，他们能给出确定的答复。
- 若仍不确定，在 FreeBSD 开发者邮件列表上提问。

问题得到解答后，若没有人指向明确回答了你问题的文档，请把它记录下来，因为其他人也会有同样的问题。

## 16. Bugzilla {#_16-bugzilla}

FreeBSD 项目使用 Bugzilla 跟踪缺陷与变更请求。如果你提交了 PR 数据库中的修复或建议，务必关闭该 PR。若能抽时间关闭与你的提交相关的其他 PR，也被视为一件好事。

持有非 `FreeBSD.org` Bugzilla 账户的提交者，可按以下步骤把旧账户合并到 `FreeBSD.org` 账户：

1. 用旧账户登录。
2. 新建 bug。Product 选择 `Services`，Component 选择 `Bug Tracker`。在 bug 描述中列出你希望合并的账户。
3. 用 `FreeBSD.org` 账户登录，并在新开的 bug 中发表评论以确认归属。如何为 `FreeBSD.org` 账户生成或设置密码，见 [Kerberos 与 LDAP Web 密码](https://docs.freebsd.org/en/articles/committers-guide/#kerberos-ldap)。
4. 若要合并的账户超过两个，请从每个账户分别发表评论。

关于 Bugzilla 的更多信息，见：

- [FreeBSD 问题报告处理准则](https://docs.freebsd.org/en/articles/pr-guidelines/)
- [https://www.FreeBSD.org/support](https://www.FreeBSD.org/support)

## 17. Phabricator {#_17-phabricator}

FreeBSD 项目使用 [Phabricator](https://reviews.freebsd.org) 处理代码审核请求。详情见 [Phabricator wiki 页面](https://wiki.freebsd.org/Phabricator)。

请使用 `devel/freebsd-git-arc` 提供的 `git arc` 命令创建和更新 Phabricator 审核（安装该 port 或 package，然后输入 `git help arc` 查看文档）。这样他人更容易审核和测试你的补丁。

持有非 `FreeBSD.org` Phabricator 账户的提交者，可按以下步骤把旧账户改名为 `FreeBSD.org` 账户：

1. 把 Phabricator 账户的电子邮件改为你的 `FreeBSD.org` 邮件地址。
2. 用 `FreeBSD.org` 账户在我们的 bug 跟踪系统上新建 bug，详见 [Bugzilla](https://docs.freebsd.org/en/articles/committers-guide/#bugzilla)。Product 选择 `Services`，Component 选择 `Code Review`。在 bug 描述中请求将你的 Phabricator 账户改名，并提供指向你的 Phabricator 用户的链接，例如 `https://reviews.freebsd.org/p/bob_example.com/`。

> **重要**
>
> Phabricator 账户无法合并，请不要新开账户。

## 18. 谁是谁 {#_18-谁是谁}

除了仓库管理者之外，还有你作为提交者可能会认识的其他 FreeBSD 项目成员与团队。简要列举如下，绝非全部：

- **文档工程团队**（`doceng@FreeBSD.org`）

  doceng 是负责文档构建基础设施、批准新的文档提交者，并确保 FreeBSD 网站与 FTP 站点上的文档与 Subversion 树保持同步的团队。它不是负责解决冲突的机构。绝大多数与文档相关的讨论都在 [FreeBSD 文档项目邮件列表](https://lists.FreeBSD.org/subscription/freebsd-doc) 上进行。有关 doceng 团队的更多详情，见其[章程](https://www.FreeBSD.org/internal/doceng/)。有意参与文档工作的提交者应熟悉 [FreeBSD 文档项目入门](https://docs.freebsd.org/en/books/fdp-primer/)。

- **Sergio Carlavilla Delgado、Dave Cottlehuber、Marc Fonvieille、Craig Leres、Xin Li、Ed Maste、Colin Percival、Muhammad Moinur Rahman、Vladlen Popolitov、Lexi Winter、Alexander Ziaee**

  这些是 `Release Engineering Team <re@FreeBSD.org>` 的成员。该团队负责设定发布截止日期并掌控发布过程。在代码冻结期间，待发布分支上对系统的所有改动由发布工程师最终决定。如果有想从 FreeBSD-CURRENT 合并到 FreeBSD-STABLE 的内容（无论这两个名字在某一时刻分别指什么），应找这些人商谈。

- **Gordon Tetlow**（`gordon@FreeBSD.org`）

  `Gordon Tetlow` 是 [FreeBSD 安全官](https://www.FreeBSD.org/security/)，并负责管理 `Security Officer Team <security-officer@FreeBSD.org>`。

- **FreeBSD 提交者邮件列表**

  `{dev-src-all}`、`{dev-ports-all}` 与 `{dev-doc-all}` 是版本控制系统用来发送提交消息的邮件列表。*永远*不要直接给这些列表发邮件。只有当回复简短且与某次提交直接相关时，才回复这些列表。

- **FreeBSD 开发者邮件列表**

  所有提交者都订阅了 -developers。该列表是为提交者“社区”事务设立的论坛，例如核心团队投票、公告等。

  FreeBSD 开发者邮件列表仅供 FreeBSD 提交者使用。为了开发 FreeBSD，提交者必须能够公开讨论那些在公开发布之前就应解决的事务。关于进行中工作的坦率讨论不适合公开发布，可能损害 FreeBSD。

  所有 FreeBSD 提交者都不应在未获得所有作者许可的情况下，把 FreeBSD 开发者邮件列表中的消息发布或转发给列表成员以外的人。违规者将被移出 FreeBSD 开发者邮件列表，并暂停提交权限。屡次或公然违规可能导致提交权限被永久撤销。

  该列表*不是*用来做代码审核或任何技术讨论的场所。事实上，如此使用会损害 FreeBSD 项目，因为它会给人一种印象：这是一个封闭的列表，影响整个 FreeBSD 使用社区的总体决策都在不公开的情况下作出。最后但同样重要的一点：*绝对不要*在给 FreeBSD 开发者邮件列表发信的同时抄送/密送其他 FreeBSD 列表。也绝对不要给其他 FreeBSD 邮件列表发信的同时抄送/密送 FreeBSD 开发者邮件列表。这么做会大大削弱该列表的价值。

## 19. SSH 快速入门指南 {#_19-ssh-快速入门指南}

1. 如果你不想每次使用 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 都输入密码，并且通过密钥认证，那么 [ssh-agent(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-agent&sektion=1&format=html) 正是为你提供便利的。如果你想使用 [ssh-agent(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-agent&sektion=1&format=html)，务必在运行其他应用之前先运行它。例如，X 用户通常在 **.xsession** 或 **.xinitrc** 中做这件事。详见 [ssh-agent(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-agent&sektion=1&format=html)。
2. 用 [ssh-keygen(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-keygen&sektion=1&format=html) 生成密钥对。密钥对最终会放在 **$HOME/.ssh/** 目录下。

   > **重要**
   >
   > 仅支持 ECDSA、Ed25519 或 RSA 密钥。

3. 把你的公钥（**$HOME/.ssh/id_ecdsa.pub**、**$HOME/.ssh/id_ed25519.pub** 或 **$HOME/.ssh/id_rsa.pub**）发给为你开通提交者身份的人，以便它被写入 `freefall` 上 **/etc/ssh-keys/** 中的 **yourlogin**。

现在，可以用 [ssh-add(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-add&sektion=1&format=html) 在每个会话中完成一次认证。它会提示输入私钥的密码短语，然后把它存入认证代理（[ssh-agent(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-agent&sektion=1&format=html)）。用 `ssh-add -d` 删除代理中保存的密钥。

用一条简单的远程命令测试：`ssh freefall.FreeBSD.org ls /usr`。

更多信息参见 Port `security/openssh-portable`、[ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html)、[ssh-add(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-add&sektion=1&format=html)、[ssh-agent(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-agent&sektion=1&format=html)、[ssh-keygen(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh-keygen&sektion=1&format=html) 与 [scp(1)](https://man.freebsd.org/cgi/man.cgi?query=scp&sektion=1&format=html)。

关于添加、更改或删除 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) 密钥的信息，参见[这篇文章](https://wiki.freebsd.org/clusteradm/ssh-keys)。

## 20. Coverity(R) 对 FreeBSD 提交者的可用性 {#_20-coverity-r-对-freebsd-提交者的可用性}

所有 FreeBSD 开发者都能获得 FreeBSD 项目全部软件的 Coverity 分析结果访问权限。任何有兴趣获取 Coverity 自动运行分析结果的人，都可以在 [Coverity Scan](https://scan.coverity.com/) 注册。

FreeBSD wiki 上有一份迷你指南，面向有兴趣使用 Coverity(R) 分析报告的开发者：[https://wiki.freebsd.org/CoverityPrevent](https://wiki.freebsd.org/CoverityPrevent)。请注意，该迷你指南仅 FreeBSD 开发者可读，因此如果你无法访问这个页面，就得请人把你加入相应的 Wiki 访问列表。

最后，所有打算使用 Coverity(R) 的 FreeBSD 开发者，都欢迎把问题发到 FreeBSD 开发者邮件列表，以询问更多细节与用法信息。

## 21. FreeBSD 提交者规则大全 {#_21-freebsd-提交者规则大全}

与 FreeBSD 项目相关的每个人都应遵守 [https://www.FreeBSD.org/internal/code-of-conduct](https://www.FreeBSD.org/internal/code-of-conduct) 上提供的*行为准则*。作为提交者，你构成了项目的公众形象，你的行为方式对公众如何看待项目有至关重要的影响。本指南对*行为准则*中专门针对提交者的部分作了展开说明。

1. 尊重其他提交者。
2. 尊重其他贡献者。
3. 提交*之前*先讨论任何重大改动。
4. 尊重现有的维护者（如果有列在 **Makefile** 的 `MAINTAINER` 字段中，或者位于顶层目录的 **MAINTAINER** 文件中）。
5. 若有争议的改动，只要维护者提出要求，就必须在争议解决之前撤回。与安全相关的改动，可由安全官酌情决定，从而凌驾于维护者的意愿之上。
6. 除非发布工程师明确许可，或者改动不适用于 FreeBSD-CURRENT，否则改动要先进入 FreeBSD-CURRENT，再进入 FreeBSD-STABLE。任何适用的非平凡或非紧急改动，在合并前也应允许在 FreeBSD-CURRENT 中至少停留 3 天，以便得到充分测试。发布工程师对 FreeBSD-STABLE 分支拥有与第 5 条规则中为维护者所述相同的权力。
7. 不要在公开场合与其他提交者争吵；那看起来很难看。
8. 遵守所有代码冻结，并及时阅读 `committers` 与 `developers` 邮件列表，以便了解代码冻结何时生效。
9. 对任何流程有疑问时，先问！
10. 提交改动前先测试。
11. 未经相应维护者*明确*批准，不要向贡献软件提交改动。

如前所述，违反其中某些规则可能成为暂停提交权限的理由，若屡次违犯，则可能被永久撤销提交权限。core（FreeBSD 核心小组）的个别成员有权临时暂停提交权限，直到 core 整体有机会审查该问题。在出现“紧急情况”时（提交者对仓库造成破坏），仓库管理员（repository meisters）也可以实施临时暂停。只有 core 的三分之二多数才有权暂停提交权限超过一周，或永久撤销。设立这条规则，并不是要把 core 变成一群可以像丢弃空汽水罐那样随意处置提交者的残酷独裁者，而是要给项目装上一根保险丝。如果有人失控，重要的是能立即处理，而不是被无休止的争论拖住。无论何种情况，权限被暂停或撤销的提交者都有权要求 core 举行“听证”，暂停的总时长届时一并确定。权限被暂停的提交者可以在 30 天之后请求复审该决定，此后每 30 天可请求一次（除非暂停总时长少于 30 天）。权限被完全撤销的提交者，可在 6 个月期满后请求复审。该复审政策*完全是非正式的*；无论何种情况，只要 core 认为原决定正确，它都保留对复审请求予以处理或不予理会的权利。

在项目运作的其他所有方面，core 都是提交者的一个子集，并受**同样的规则**约束。某人身为 core 成员，并不意味着他享有越出这里所画任何界线的特权；core 的“特殊权力”只在其作为整体行事时生效，而不针对个人。作为个人，core 团队成员首先是提交者，其次才是 core 成员。

### 21.1. 细则 {#_21-1-细则}

1. 尊重其他提交者。

这意味着你要把其他提交者当作同侪群体的开发者来对待。尽管我们偶尔会试图证明相反的情况，但没有人是靠愚蠢成为提交者的；而被同侪这样对待，最令人恼火。无论我们是否总是彼此怀有敬意（谁都有状态不佳的日子），在公开论坛上和私人邮件中，我们都必须始终以尊重的*方式*对待其他提交者。

能够长期共事是这个项目最大的资产，远比任何一组代码改动重要；把关于代码的争论变成影响我们长期和谐共事能力的问题，无论怎么想象都不值得那样的代价。

为遵守这条规则，不要在愤怒时发邮件，也不要以很可能让别人觉得无端对抗的方式行事。先冷静下来，再想想如何以最有效的方式沟通，说服对方相信你这边的论点正确；不要只顾发泄情绪，图一时痛快，却以长期的骂战为代价。这不仅在“精力经济学”上非常糟糕，而且反复在公开场合表现攻击性、损害我们良好协作能力的行为，会受到项目领导层的严厉处理，并可能导致你的提交权限被暂停或终止。项目领导层会一并考虑提交到它面前的公开与私下通信。它不会主动要求披露私人通信，但如果投诉所涉提交者自愿提供，它也会加以考虑。

所有这些从来都不是项目领导层哪怕有一丝乐意的选项，但团结优先。再多的代码或好建议，都不值得拿它去交换。

2. 尊重其他贡献者。

你并非一直是提交者。曾经你也是贡献者。要始终记住这一点。记住当初想获得帮助与关注时是什么感受。不要忘记，你作为贡献者所做的工作对你曾经非常重要。记住那种感受。不要打击、贬低或轻视贡献者。以尊重的态度对待他们。他们是我们未来的提交者。他们对项目的重要性丝毫不亚于提交者。他们的贡献与你的一样有效、一样重要。毕竟，在成为提交者之前，你也做过许多贡献。永远记住这一点。

考虑“尊重其他提交者”下列出的各点，并把它们同样适用于贡献者。

3. 提交*之前*先讨论任何重大改动。

仓库并不是最初提交改动以求判断正确性或加以争论的地方，那首先发生在邮件列表或通过 Phabricator 服务进行。只有达成某种共识之后，才会提交。这并不是说每修正一处明显的语法错误或手册页拼写错误都要事先取得许可，而是说应当培养一种感觉：什么时候提议的改动并非那么不言自明，需要先听取一些反馈。如果结果明显比从前更好，人们其实并不介意大范围的改动；他们只是不喜欢被这些改动*吓一跳*。确保事情走在正确轨道上的最好方法，就是让一位或多位其他提交者审查代码。

有疑问时，就请求审查！

4. 尊重现有的维护者（如果列出的话）。

FreeBSD 的许多部分并没有“所有者”一说，不会有某个具体的人跳出来对你向“他的”领域提交改动大喊大叫，但事先查看一下仍然值得。我们使用的一个惯例是：对于由一个或多个人积极维护的任何软件包或子树，在其 **Makefile** 中加一行维护者信息；相关文档参见 developers-handbook 中的[源代码树准则与政策](https://docs.freebsd.org/en/books/developers-handbook/policies/)一节。

如果某部分代码有多位维护者，那么其中一位维护者向受影响区域提交的改动，需要至少另一位维护者审查。如果某事物的“维护者归属”不明确，就查看相关文件的仓库日志，看近期或主要由谁在该领域工作。

5. 若有争议的改动，只要维护者提出要求，就必须在争议解决之前撤回。与安全相关的改动，可由安全官酌情决定，从而凌驾于维护者的意愿之上。

在冲突时期（当然，此时每一方都确信自己正确），这一点可能难以接受；但版本控制系统使得我们不必让争议持续发酵，因为更简单的做法是先撤回有争议的改动，让大家重新冷静下来，然后再设法弄清最佳的推进方式。如果该改动最终证明是最好的，很容易就能把它放回去。如果证明并非如此，那么用户也就不必在大家忙于争论其优劣之时，忍受源代码树里那个糟糕的改动。在仓库中，人们*极少*要求撤回改动，因为讨论通常会在提交之前就暴露糟糕或有争议的改动；但在这种罕见情况下，撤回应当毫无疑问地执行，以便我们能立即转入判断它是否糟糕的正题。

6. 除非发布工程师明确许可，或者改动不适用于 FreeBSD-CURRENT，否则改动要先进入 FreeBSD-CURRENT，再进入 FreeBSD-STABLE。任何适用的非平凡或非紧急改动，在合并前也应允许在 FreeBSD-CURRENT 中至少停留 3 天，以便得到充分测试。发布工程师对 FreeBSD-STABLE 分支拥有与第 5 条规则中所述相同的权力。

这是又一个“不要争辩”的问题，因为如果改动最终出了问题，最终负责（并挨骂）的是发布工程师。请尊重这一点，在 FreeBSD-STABLE 分支上给予发布工程师全力配合。在通常的观察者看来，FreeBSD-STABLE 的管理常常显得过于保守，但也请记住：保守本应是 FreeBSD-STABLE 的标志，那里适用的规则与 FreeBSD-CURRENT 不同。如果改动立即被合并到 FreeBSD-STABLE，那么让 FreeBSD-CURRENT 充当试验场也就毫无意义。改动需要有机会由 FreeBSD-CURRENT 的开发者测试，因此除非 FreeBSD-STABLE 的修复至关重要、时间紧迫，或者明显到无需进一步测试（手册页拼写修正、明显的 bug 与笔误修复等），否则在合并前应让一段时间过去。换句话说，运用常识。

对安全分支（例如 `releng/9.3`）的改动，必须由 `Security Officer` 的成员批准；某些情况下，需由 `re@FreeBSD.org` 的成员批准。

7. 不要在公开场合与其他提交者争吵；那看起来很难看。

这个项目有需要维护的公众形象，这一形象对我们所有人都非常重要，尤其是如果我们还想继续吸引新成员。有时，尽管每个人都尽了最大努力自我克制，还是会动怒、互放狠话。这种情况下最好的做法是尽量减小其影响，直到大家都重新冷静下来。不要在公开场合发泄怒气，也不要把私人通信或其他私下交流转发到公开邮件列表、邮件别名、即时通信频道或社交媒体网站。人们一对一说的话，往往比在公开场合说的少了许多修饰，因此这类交流不适合出现在那里——它们只会让本已糟糕的局面更加火上浇油。如果发来骂人信的人至少还体面地选择了私下发送，那你也该体面地替它保密。如果你觉得自己受到另一位开发者的不公正对待，并为此苦恼，就向 core 提出此事，而不是把它公开。core 会尽力充当和事佬，让事情回归理性。如果争议涉及对代码库的改动，而各方似乎无法达成友好一致，core 可以指定一位各方都能接受的第三方来解决争议。随后所有相关方都必须同意接受该第三方所作决定的约束。

8. 遵守所有代码冻结，并及时阅读 `committers` 与 `developers` 邮件列表，以便了解代码冻结何时生效。

在代码冻结期间提交未经批准的改动是极大的错误；提交者在长期缺席后重新投入之前，应当先了解最新动态，而不是一次提交积累下来的 10 MB 东西。经常滥用这一点的人，其提交权限将被暂停，直到他们从我们在格陵兰岛开办的 FreeBSD 快乐再教育营回来为止。

9. 对任何流程有疑问时，先问！

许多错误之所以发生，是因为有人太着急，并且想当然地以为自己知道做某事的正确方式。如果你此前没有做过，那你很可能并不真正了解我们做事的方式，确实需要先问一问，否则你会在公开场合让自己非常难堪。问“这到底该怎么做？”并不可耻。我们早已知道你是聪明人；否则你也不会成为提交者。

10. 提交改动前先测试。

如果你的改动涉及内核，请确保仍能编译 GENERIC 和 LINT。如果改动在其他任何地方，请确保仍能通过 `make buildworld` 编译用户空间。如果改动针对某个分支，请确保测试是在运行该代码的机器上进行的。如果你的改动还可能破坏另一种架构，务必在所有受支持的架构上测试。请确保你的改动可用于受支持的工具链（见后文“多编译器政策”一节）。可用的资源列表参见 [FreeBSD 内部页面](https://www.FreeBSD.org/internal/)。随着 FreeBSD 支持的平台列表中新增其他架构，相应的共享测试资源也会逐步提供。

11. 未经相应维护者*明确*批准，不要向贡献软件提交改动。

贡献软件是指 **src/contrib**、**src/crypto** 与 **src/sys/contrib** 树下的任何内容。

上述目录树用于存放通常被导入到厂商分支上的贡献软件。向其中提交内容，可能在导入该软件较新版本时带来不必要的麻烦。一般而言，应考虑把补丁上行发送给厂商。经维护者许可，补丁也可以先提交到 FreeBSD。

修改上游软件的原因，从希望对紧密耦合的依赖项实施严格控制，到项目代码在权威仓库中的分发形式缺乏可移植性，不一而足。无论原因如何，努力减轻分叉的维护负担对同行维护者都有帮助。避免向文件提交琐碎或表面性的改动，因为这会使此后每次合并都更加困难：此类补丁在每次导入时都需要人工重新验证。

如果某款软件没有维护者，我们鼓励你接手。如果你不确定当前的维护者是谁，请发邮件到 freebsd-arch 邮件列表询问。

### 21.2. 多架构政策 {#_21-2-多架构政策}

为了更容易地保持 FreeBSD 在我们支持的平台上可移植，core 制定了这项要求：

> 重大设计工作（包括重大 API 与 ABI 更改）必须至少在一个一级平台上得到验证，然后才能提交到源代码树。

开发者也应了解我们针对硬件架构长期支持的层级政策。此处的规则旨在为开发过程提供指导，与后文“对多种架构的支持”一节中所列针对功能与架构的要求不同。发布时架构功能支持的层级规则，比开发过程中改动的规则更为严格。

### 21.3. 多编译器政策 {#_21-3-多编译器政策}

FreeBSD 基本系统可用 Clang 与 GCC 两者构建。项目以审慎而可控的方式这样做，以便从这些额外工作中获得最大收益，同时把额外工作量保持在最低限度。同时支持 Clang 与 GCC 增强了用户的灵活性。这两款编译器各有长短，同时支持它们可以让用户按需挑选最合适的一款。Clang 与 GCC 支持相似的 C 与 C++ 方言，因此所需的条件代码相对较少。通过使用两款编译器的特性，项目获得了更高的代码覆盖率，并提升了代码质量。支持这样的版本范围，使项目能够在更多用户环境中构建，并利用更多 CI 环境，从而为用户带来便利，也让他们有更多工具可用于测试。通过审慎地把支持范围限定在这些编译器的现代版本，项目避免了不必要地扩大测试矩阵。对较旧和冷僻的编译器，以及较旧的语言方言，支持极为有限：只允许用户程序用它们构建，而不要求基本系统也用它们构建。具体的平衡点仍在不断演进，以确保额外工作带来的收益始终大于它造成的负担。项目过去支持过非常古老的 Intel 编译器或旧版 GCC，但我们以放弃支持这些过时编译器为代价，换来了一个精心挑选的现代编译器范围。本节说明我们在哪些场合使用不同的编译器，以及相关预期。

FreeBSD 基本系统包含树内的 Clang 编译器。由于位于树内，这款编译器得到最充分的支持。所有改动在提交前都必须能通过它编译。应当使用这款编译器完成与改动相称的完整测试。

FreeBSD 基本系统还支持多个版本的 Clang 与 GCC 作为树外编译器。对于规模大或有风险的改动，提交者应使用受支持版本的 GCC 做一次测试构建。树外编译器以软件包形式提供。GCC 编译器以 `${TARGET_ARCH}-gcc${VERSION}` 软件包提供，例如 `devel/freebsd-gcc14@aarch64`（即 `aarch64-gcc14`）。Clang 编译器以 `llvm${VERSION}` 软件包提供，例如 `devel/llvm18`（即 `llvm18`）。项目运行自动化 CI 任务，用这些编译器构建所有内容。提交者应修复其改动导致的失败任务。提交者可以把 `CROSS_TOOLCHAIN` 设为软件包名，以测试用户空间或单个内核的构建，例如 `CROSS_TOOLCHAIN=aarch64-gcc14` 或 `CROSS_TOOLCHAIN=llvm18`。对于 universe 或 tinderbox 构建，`USE_GCC_TOOLCHAINS=gcc${VERSION}` 会使用相应的 GCC 编译器包构建所有架构。若要在 universe 或 tinderbox 构建中使用树外 Clang，传入 `CROSS_TOOLCHAIN=llvm${VERSION}`。注意，基本系统中的所有架构都能由 Clang 编译，但只有少数架构能由 GCC 完整构建。

FreeBSD 项目在 GitHub 上也运行一些 CI 流程。对于 GitHub 上的拉取请求以及推送到 GitHub 派生仓库的某些分支，会运行若干交叉编译任务。这些任务测试 FreeBSD 在比树内编译器落后一个或多个主版本的 Clang 下的构建情况。

FreeBSD 项目也在升级编译器。Clang 与 GCC 都是快速演进的目标。一些为改动树内内容所做的工作，例如移除旧式 K&R 函数声明与定义，会在编译器进入树内之前先落地。提交者应留意这一点，并乐于排查自己的代码或改动在这些新编译器下出现的问题。此外，在新编译器版本刚进入树内之后，如果怀疑存在未被发现的回归，人们可能仍需用旧版本编译。

除编译器之外，LLVM 的 LLD 与 GNU 的 binutils 也会被编译器间接使用。提交者应注意汇编器语法与链接器特性的差异，并确保两种变体都能工作。这些组件会在 FreeBSD 针对 Clang 或 GCC 的 CI 任务中接受测试。

FreeBSD 项目提供的头文件与库，使其他编译器可用于构建不在基本系统中的软件。这些头文件支持让环境像标准一样严格，支持追溯到 C89 的早期 ANSI-C 方言，以及我们庞大的 Ports 集合所发现的其它边缘情况。这种支持限制了在头文件等位置淘汰旧标准，但并不限制把基本系统升级到更新的方言，也不要求基本系统整体上以这些旧标准编译。破坏这种支持会导致 Ports 集合中的软件包失败，因此应尽可能避免，一旦容易修复就应及时修复。

FreeBSD 构建系统目前能适应这些不同的环境。随着编译器新增警告，项目会尝试修复它们。不过，有时这些警告需要大范围返工，因此会借助 make 变量以某种方式加以抑制，这些变量会根据编译器版本求值为合适的内容。开发者应留意这一点，并确保任何编译器相关的标志都正确地加了条件。

#### 21.3.1. 当前的编译器版本 {#_21-3-1-当前的编译器版本}

给定分支（例如 `main` 或 `stable/X`）受支持的编译器版本会随时间变化。受支持编译器版本的权威来源是 GitHub 交叉构建动作与 Jenkins 中测试的自动化 CI 任务。

| 分支 | 树内编译器 | llvm12 | llvm13 | llvm14 | llvm15 | llvm18 | amd64-gcc12 | amd64-gcc13 | amd64-gcc14 | amd64-gcc15 | riscv64-gcc15 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| main | llvm 19 |  |  |  | Y | Y | Y | Y | Y | Y | Y |
| stable/15 | llvm 19 |  |  | Y |  | Y | Y | Y | Y |  |  |
| stable/14 | llvm 19 | Y | Y | Y |  |  | Y |  | Y |  |  |
| stable/13 | llvm 19 | Y | Y | Y |  |  | Y |  | Y |  |  |

GCC 工具链在 amd64 与 riscv64 上通过 Jenkins 中的 CI 任务测试。LLVM 工具链在 aarch64 与 amd64 上通过 GitHub 的交叉构建动作测试。

### 21.4. 其他建议 {#_21-4-其他建议}

提交文档改动时，提交前先跑一遍拼写检查。对所有 XML 文档，运行 `make lint` 与 `textproc/igor` 以确认格式指令正确。

对手册页，运行 `sysutils/manck` 与 `textproc/igor`，以确认所有交叉引用与文件引用正确，并且该手册页安装了全部适当的 `MLINKS`。

不要把风格修复与新功能混在一起。风格修复是指不改变代码功能的任何改动。把两类改动混在一起，会在查看版本间差异时掩盖功能改动，从而可能隐藏新的 bug。提交到 **doc/** 时，不要把空白字符改动与内容改动放在一起。差异中多余的杂乱内容会让译者工作困难得多。应把风格或空白改动放在单独的提交中，并在提交信息里明确标注。

### 21.5. 弃用功能 {#_21-5-弃用功能}

当需要从基本系统的软件中移除功能时，请尽可能遵循以下准则：

1. 在手册页中提及（并尽可能在发行说明中提及）该选项、工具或接口已弃用。使用已弃用的特性会产生警告。
2. 该选项、工具或接口保留到下一个主版本（点零版本）发布。
3. 移除该选项、工具或接口，并不再为其编写文档。此时它已过时。通常还宜在发行说明中注明其移除。

### 21.6. 隐私与保密 {#_21-6-隐私与保密}

1. FreeBSD 的大多数事务都在公开场合进行。

FreeBSD 是一个*开放*项目。这意味着不仅任何人都可以使用源代码，而且大部分开发过程都对公众监督开放。

2. 某些敏感事务必须保持私密或处于禁发期。

遗憾的是，不可能做到完全透明。作为 FreeBSD 开发者，你对信息会拥有一定程度的特权访问。因此，你应当遵守某些保密要求。有时保密需求来自外部合作方，或有特定的时限。但多数情况下，这只是不公开私人通信的问题。

3. 安全官对安全公告的发布拥有唯一控制权。

在有影响许多不同操作系统的安全问题时，FreeBSD 常常依赖提前获知信息，以便准备协调发布的公告。除非 FreeBSD 开发者能够被信任会保守安全机密，否则不会获得此类提前访问权。安全官负责控制漏洞信息的预发布访问，并安排所有公告的发布时间。他可以要求任何具备相关知识的开发者在保密条件下协助准备安全修复。

4. 与 core 的通信在必要期间内保密。

发给 core 的通信最初会按机密处理。不过，最终 core 的大多数事务都会被汇总到月度或季度 core 报告中。会注意避免公开任何敏感细节。某些特别敏感主题的记录可能完全不予报告，只保留在 core 的私人档案中。

5. 访问某些商业敏感数据可能要求签署保密协议。

对某些商业敏感数据的访问可能只能在保密协议下提供。在签订任何有约束力的协议之前，必须咨询 FreeBSD 基金会法务人员。

6. 未经许可，不得公开私人通信。

除上述具体要求之外，还有一项普遍期望：未经所有相关方同意，不得公开开发者之间的私人通信。在把消息转发到公开邮件列表，或发布到原始通信者之外的人可访问的论坛或网站之前，请先征得许可。

7. 项目专用或受限访问渠道上的通信必须保密。

与个人通信类似，某些内部通信渠道，包括仅限 FreeBSD 提交者参加的邮件列表与受限访问的 IRC 频道，都被视为私人通信。发布来自这些来源的材料需要获得许可。

8. core 可以批准公开。

如果由于通信者人数众多而无法实际取得许可，或者发布许可被无理拒绝，core 可以批准发布值得更广泛公开的此类私密事务。

## 22. 对多种架构的支持 {#_22-对多种架构的支持}

FreeBSD 是一个高度可移植的操作系统，旨在运行于多种不同类型的硬件架构上。保持机器相关（Machine Dependent，MD）与机器无关（Machine Independent，MI）代码的清晰分离，并尽量减少 MD 代码，是我们面对当前硬件趋势保持灵活的策略的重要组成。FreeBSD 每新增一种受支持的硬件架构，都会显著增加代码维护、工具链支持与发布工程的成本，也会大幅提高有效测试内核改动的成本。因此，我们很有动力对各种架构的支持加以分级，同时在少数被视为 FreeBSD“目标用户群”的关键架构上保持强势。

### 22.1. 总体意图声明 {#_22-1-总体意图声明}

FreeBSD 项目的目标是“生产级质量的商用现成（COTS）工作站、服务器与高端嵌入式系统”。通过把注意力集中在这些环境所关注的少量架构上，FreeBSD 项目得以保持高质量、高稳定性与高性能，同时把项目中各个支持团队（如 Ports 团队、文档团队、安全官与发布工程团队）的负担降到最低。硬件支持的多样性通过提供新功能与使用机会，拓宽了 FreeBSD 用户的选择，但必须始终结合额外平台支持所带来的现实维护成本来审慎权衡这些好处。

FreeBSD 项目把平台目标分为四个层级。每个层级都包含一份用户可依赖的保证清单，以及项目与开发者为履行这些保证所承担的义务。这些清单定义了各层级的最低保证。项目与开发者可以提供超出给定层级最低保证的额外支持，但此类额外支持不受保证。每个平台目标在每个稳定分支上都会被指定到一个特定层级。因此，同一平台目标在并行的稳定分支上可能被指定到不同层级。

### 22.2. 平台目标 {#_22-2-平台目标}

对硬件平台的支持由两部分组成：内核支持与用户空间应用二进制接口（ABI）。内核平台支持包括在硬件平台上运行 FreeBSD 内核所需的各种内容，例如机器相关的虚拟内存管理与设备驱动。用户空间 ABI 规定了用户进程与 FreeBSD 内核及基本系统库交互的接口。用户空间 ABI 包括系统调用接口、公共数据结构的布局与语义，以及传给子程序的参数的布局与语义。ABI 的某些组成部分可能由规范定义，例如 C++ 异常对象的布局或 C 函数的调用约定。

FreeBSD 内核自身也使用一种 ABI（有时称为内核二进制接口，KBI），它包括内核内部公共数据结构的语义与布局，以及公共函数参数的布局与语义。

FreeBSD 内核可以支持多种用户空间 ABI。例如，FreeBSD 的 amd64 内核支持 FreeBSD amd64 与 i386 用户空间 ABI，以及 Linux x86_64 与 i386 用户空间 ABI。FreeBSD 内核应支持一种“原生”ABI 作为默认 ABI。原生“ABI”通常与内核 ABI 共享某些属性，例如 C 调用约定、基本类型的大小等。

层级分别针对内核与用户空间 ABI 定义。通常情况下，平台的内核与 FreeBSD ABI 会被指定到同一层级。

#### 22.2.1. 一级：完全支持的架构 {#_22-2-1-一级-完全支持的架构}

一级平台是 FreeBSD 中最成熟的平台，由安全官、发布工程团队与 Ports 管理团队支持。一级架构在 FreeBSD 操作系统的各个方面（包括安装与开发环境）都应达到生产级质量。

FreeBSD 项目向一级平台的用户提供以下保证：

- 由发布工程团队提供官方的 FreeBSD 发行镜像。
- 为受支持的发行版提供安全公告与勘误通知的二进制更新与源码补丁。
- 为受支持的分支提供安全公告的源码补丁。
- 跨平台安全公告的二进制更新与源码补丁通常会在公告发布时一并提供。
- 对用户空间 ABI 的改动通常会包含兼容垫片，以确保针对该平台处于一级状态时的任意稳定分支所编译的二进制文件仍能正确运行。这些垫片在默认安装中可能未启用。如果某项 ABI 改动未提供兼容垫片，发行说明会清楚地记录缺少垫片这一情况。
- 对内核 ABI 某些部分的改动会包含兼容垫片，以确保针对该分支上最旧的受支持发行版编译的内核模块仍能正确运行。注意，内核 ABI 并非所有部分都受保护。
- 由 Ports 团队提供第三方软件的官方二进制包。对于嵌入式架构，这些包可能从其他架构交叉构建。
- 大多数相关的 Port 应当能够构建，或者具备恰当的过滤机制，阻止不合适的 Port 构建。
- 非架构固有的新功能在所有一级架构上都应完全可用。
- 针对较旧稳定分支编译的二进制文件所使用的功能与兼容垫片，可能会在较新的主版本中被移除。此类移除会在发行说明中清楚记录。
- 一级平台应有完整文档。基本操作会在 FreeBSD 手册中说明。
- 一级平台会纳入源代码树。
- 一级平台应能自举，既可借助树内工具链，也可借助外部工具链。若需要外部工具链，将提供外部工具链的官方二进制包。

为保持一级平台的成熟度，FreeBSD 项目将维护以下资源以支持开发：

- 在 FreeBSD.org 集群或其他所有开发者都易于访问的地方提供构建与测试自动化支持。嵌入式平台可以用 FreeBSD.org 集群中提供的模拟器替代真实硬件。
- 纳入 `make universe` 与 `make tinderbox` 目标。
- 在某个 FreeBSD 集群中提供专用硬件用于构建软件包（原生构建或通过 qemu-user）。

总体而言，为维持平台的一级状态，开发者需要提供以下内容：

- 对源代码树的改动不应在知情的情况下破坏一级平台的构建。
- 一级架构必须拥有成熟、健康的用户群体与活跃开发者生态。
- 开发者应能在常见可得、非嵌入式的一级系统上构建软件包。这可以指在所涉平台的非嵌入式系统普遍可得时进行原生构建，也可以指在其他某个一级架构上托管交叉构建。
- 改动不得破坏用户空间 ABI。若确需改动 ABI，应通过符号版本化或提升共享库版本号的方式，为现有二进制文件提供 ABI 兼容性。
- 合并到稳定分支的改动不得破坏内核 ABI 的受保护部分。若确需改动内核 ABI，应修改改动内容，以保持现有内核模块的功能。

#### 22.2.2. 二级：开发中与细分架构 {#_22-2-2-二级-开发中与细分架构}

二级平台可用，但成熟度低于一级平台。它们不受安全官、发布工程团队与 Ports 管理团队支持。

二级平台可能是仍在积极开发中的一级平台候选者。随着维持系统生产级质量所需的资源减少，达到生命周期终点的架构也可能从一级降为二级。受到良好支持的细分架构也可以是二级。

FreeBSD 项目向二级平台的用户提供以下保证：

- Ports 基础设施应包含对二级架构的基本支持，足以支持构建 Port 与软件包。这包括对 `ports-mgmt/pkg` 之类基本软件包的支持，但不保证任意 Port 都能构建或可用。
- 非架构固有的新功能，即使尚未在二级架构上实现，也应是在该架构上可行的。
- 二级平台会纳入源代码树。
- 二级平台应能自举，既可借助树内工具链，也可借助外部工具链。若需要外部工具链，将提供外部工具链的官方二进制包。
- 即使不提供官方发行版，二级平台也应提供可用的内核与用户空间。

为保持二级平台的成熟度，FreeBSD 项目将维护以下资源以支持开发：

- 纳入 `make universe` 与 `make tinderbox` 目标。

总体而言，为维持平台的二级状态，开发者需要提供以下内容：

- 对源代码树的改动不应在知情的情况下破坏二级平台的构建。
- 二级架构必须拥有活跃的用户与开发者生态。
- 虽然允许改动破坏用户空间 ABI，但不应无谓地破坏 ABI。重大用户空间 ABI 改动应限于主版本。
- 尚未在二级架构上实现的新功能，应提供在这些架构上禁用它们的手段。

#### 22.2.3. 三级：实验性架构 {#_22-2-3-三级-实验性架构}

三级平台至少拥有 FreeBSD 的部分支持。它们*不*受安全官、发布工程团队与 Ports 管理团队支持。

三级平台是处于开发早期阶段的架构，或面向非主流硬件平台，或被视为未来不太可能广泛使用的传统系统。三级平台的初始支持可能位于单独的仓库中，而不是主源代码仓库。

FreeBSD 项目不对三级平台的用户提供任何保证，也不承诺维护支持开发的资源。三级平台不一定始终可构建，其内核或用户空间 ABI 也不被视为稳定。

#### 22.2.4. 不受支持的架构 {#_22-2-4-不受支持的架构}

其他平台不受项目任何形式的支持。项目此前称这些系统为四级系统。

平台转为不受支持后，对该平台的所有支持都会从源代码树、Ports 树与文档树中移除。注意，只要该平台在 Ports 支持的某个分支中仍受支持，Ports 支持就应保留。

### 22.3. 更改架构层级的政策 {#_22-3-更改架构层级的政策}

系统只能经 FreeBSD core 团队批准才能从一个层级移到另一个层级，core 团队应与安全官、发布工程团队及 Ports 管理团队协作作出该决定。平台要提升到更高层级，必须在提升完成前满足所有缺失的支持保证。

## 23. Ports 专门常见问题 {#_23-ports-专门常见问题}

### 23.1. 新增 Port {#_23-1-新增-port}

#### 23.1.1. 如何新增 Port？ {#_23-1-1-如何新增-port}

向树中添加 Port 相对简单。一旦 Port 准备好被添加（后文会说明具体做法），你需要在所属类别的 **Makefile** 中加入该 Port 的目录条目。在这个 **Makefile** 中，Port 按字母顺序排列，并加入 `SUBDIR` 变量，如下所示：

```sh,label=sh
	SUBDIR += newport
```

一旦 Port 及其所属类别的 Makefile 准备就绪，就可以提交新 Port：

```sh,label=sh
% git add category/Makefile category/newport
% git commit
% git push
```

> **技巧**
>
> 别忘了按后文所述为 Ports 树设置 git 钩子；有一个专门的钩子会校验类别的 **Makefile**。

#### 23.1.2. 新增 Port 时还需要了解什么？ {#_23-1-2-新增-port-时还需要了解什么}

检查该 Port，最好确认它能正确编译与打包。

Porters Handbook 的[测试一章](https://docs.freebsd.org/en/books/porters-handbook/testing/)包含更详细的说明。请参阅其中关于 [Portclippy / Portfmt](https://docs.freebsd.org/en/books/porters-handbook/testing/#testing-portclippy) 与 [poudriere](https://docs.freebsd.org/en/books/porters-handbook/testing/#testing-poudriere) 的章节。

你不一定要消除所有警告，但要确保已修复那些简单的警告。

如果该 Port 来自此前未曾为项目做过贡献的提交者，请把此人的名字加入 FreeBSD 贡献者列表的[其他贡献者](https://docs.freebsd.org/en/articles/contributors/#contrib-additional)一节。

如果该 Port 是以 PR 形式提交的，请关闭该 PR。关闭 PR 时，把状态改为 `Issue Resolved`，解决方案改为 `Fixed`。

> **注意**
>
> 如果由于某种原因无法用 poudriere 测试新 Port，那么最低限度的测试包括以下步骤：
>
> ```sh
> # make install
> # make package
> # make deinstall
> # pkg add package you built above
> # make deinstall
> # make reinstall
> # make package
> ```
>
> 注意，poudriere 是构建软件包的基准；如果 Port 在 poudriere 中构建失败，它就会被移除。

### 23.2. 删除现有 Port {#_23-2-删除现有-port}

#### 23.2.1. 如何删除现有 Port？ {#_23-2-1-如何删除现有-port}

首先，请阅读关于复制 Port 的一节。删除 Port 之前，你必须确认没有其他 Port 依赖它。

- 确认 Ports 集合中没有依赖该 Port 的地方：
  - 在较新的 INDEX 文件中，该 Port 的 PKGNAME 恰好出现在一行里。
  - 其他 Port 的 Makefile 中都没有引用该 Port 的目录或 PKGNAME。

  > **技巧**
  >
  > 使用 Git 时，可以考虑用 [git-grep(1)](https://man.freebsd.org/cgi/man.cgi?query=git-grep&sektion=1&format=html)，它比 `grep -r` 快得多。

- 然后删除该 Port：
  - 用 `git rm` 删除该 Port 的文件与目录。
  - 从上级目录的 **Makefile** 中删除该 Port 的 `SUBDIR` 条目。
  - 在 **ports/MOVED** 中添加条目。

另一种做法是使用 **ports/Tools/scripts** 中的 `rmport` 脚本。该脚本由 Vasil Dimov（vd@FreeBSD.org）编写。向 freebsd-ports 邮件列表询问有关该脚本的问题时，请同时抄送现任维护者 Chris Rees（crees@FreeBSD.org）。

### 23.3. 如何把 Port 移动到新位置？ {#_23-3-如何把-port-移动到新位置}

1. 彻底检查 Ports 集合中对旧 Port 位置与名称的所有依赖，并加以更新。只在 **INDEX** 上运行 `grep` 是不够的，因为某些 Port 的依赖由编译期选项启用。建议对整个 Ports 集合运行一次完整的 [git-grep(1)](https://man.freebsd.org/cgi/man.cgi?query=git-grep&sektion=1&format=html)。
2. 从旧类别的 Makefile 中删除 `SUBDIR` 条目，并向新类别的 Makefile 添加 `SUBDIR` 条目。
3. 在 **ports/MOVED** 中添加条目。
4. 在 **ports/security/vuxml** 内的 XML 文件中搜索相关条目并相应调整。特别要检查使用新名称的既有软件包，其版本可能涵盖了该新 Port。
5. 用 `git mv` 移动该 Port。
6. 提交改动。

### 23.4. 如何把 Port 复制到新位置？ {#_23-4-如何把-port-复制到新位置}

1. 用 `cp -R old-cat/old-port new-cat/new-port` 复制 Port。
2. 把新 Port 加入 **new-cat/Makefile**。
3. 修改 **new-cat/new-port** 中的内容。
4. 提交改动。

### 23.5. Ports 冻结 {#_23-5-ports-冻结}

#### 23.5.1. 什么是“Ports 冻结”？ {#_23-5-1-什么是-ports-冻结}

“Ports 冻结”是过去在发行前让 Ports 树进入的一种受限状态，用来确保随发行版提供的软件包质量更高。它通常持续几周。在此期间，构建问题得到修复，发行版软件包被构建出来。这种做法已不再使用，因为发行版的软件包是从当前稳定的季度分支构建的。

关于把提交合并到季度分支的更多信息，见后文“申请把提交合并到季度分支的授权需要什么流程？”一节。

### 23.6. 季度分支 {#_23-6-季度分支}

#### 23.6.1. 申请把提交合并到季度分支的授权需要什么流程？ {#_23-6-1-申请把提交合并到季度分支的授权需要什么流程}

自 2020 年 11 月 30 日起，向季度分支提交不再需要寻求明确批准。

#### 23.6.2. 把提交合并到季度分支的流程是什么？ {#_23-6-2-把提交合并到季度分支的流程是什么}

把提交合并到季度分支（出于历史原因，我们称之为 MFH）与在 src 仓库中 MFC 一个提交非常相似，基本步骤如下：

```sh,label=sh
% git checkout 2021Q2
% git cherry-pick -x $HASH
（确认一切正常，例如做一次构建测试）
% git push
```

其中 `$HASH` 是你要复制到季度分支的提交的哈希值。`-x` 参数确保 `main` 分支的哈希 `$HASH` 被包含在季度分支新提交的提交信息中。

### 23.7. 创建新类别 {#_23-7-创建新类别}

#### 23.7.1. 创建新类别的流程是什么？ {#_23-7-1-创建新类别的流程是什么}

请参阅 Porter's Handbook 中的[提议新类别](https://docs.freebsd.org/en/books/porters-handbook/makefiles/#proposing-categories)。该流程走完、PR 被指派给 Ports 管理团队之后，是否批准由他们决定。如果批准，他们有责任：

1. 执行任何所需的移动。（仅适用于物理类别。）
2. 更新 **ports/Mk/bsd.port.mk** 中的 `VALID_CATEGORIES` 定义。
3. 把 PR 指派回你。

#### 23.7.2. 实现新的物理类别需要做什么？ {#_23-7-2-实现新的物理类别需要做什么}

1. 升级每个被移动的 Port 的 **Makefile**。此时先不要把新类别接入构建。

   为此，你需要：

   1. 修改该 Port 的 `CATEGORIES`（还记得吗，这正是本操作的目的）。新类别列在最前面。这有助于确保 `PKGORIGIN` 正确。
   2. 运行 `make describe`。由于你稍后要执行的顶层 `make index` 实际上是对整个 Ports 层次结构迭代执行 `make describe`，在此处捕获任何错误，可以免得之后再跑一遍那一步骤。
   3. 如果你想做得非常彻底，现在正是运行 [portlint(1)](https://man.freebsd.org/cgi/man.cgi?query=portlint&sektion=1&format=html) 的好时机。

2. 检查 `PKGORIGIN` 是否正确。Ports 系统使用每个 Port 的 `CATEGORIES` 条目来生成其 `PKGORIGIN`，后者用于把已安装的软件包关联到它们构建时所在的 Port 目录。如果该条目有误，[pkg-version(8)](https://man.freebsd.org/cgi/man.cgi?query=pkg-version&sektion=8&format=html) 与 [portupgrade(1)](https://man.freebsd.org/cgi/man.cgi?query=portupgrade&sektion=1&format=html) 等常见 Port 工具就会失败。

   为此，使用 **chkorigin.sh** 工具：`env PORTSDIR=/path/to/ports sh -e /path/to/ports/Tools/scripts/chkorigin.sh`。它会检查 Ports 树中的每个 Port，包括未接入构建的 Port，因此你可以在移动操作之后直接运行它。提示：别忘了查看你刚移动的 Port 的所有从属 Port 的 `PKGORIGIN`！

3. 在你自己的本地系统上测试这些提议的改动：先注释掉旧 Port 所属类别 **Makefile** 中的 `SUBDIR` 条目，然后在 **ports/Makefile** 中启用新类别的构建。在受影响的类别目录中运行 `make checksubdirs` 以检查 `SUBDIR` 条目。接着在 **ports/** 目录中运行 `make index`。即使在现代系统上，这也可能耗时 40 分钟以上；但这是避免给他人带来问题的必要步骤。
4. 完成之后，你就可以提交更新后的 **ports/Makefile** 以把新类别接入构建，同时提交旧类别（一个或多个）的 **Makefile** 改动。
5. 在 **ports/MOVED** 中添加适当的条目。
6. 通过修改以下内容来更新文档：
   - Porter's Handbook 中的[类别列表](https://docs.freebsd.org/en/books/porters-handbook/makefiles/#porting-categories)
7. 只有在上述各步全部完成、且没有人再报告新 Port 有问题之后，才应把旧 Port 从其先前在仓库中的位置删除。

#### 23.7.3. 实现新的虚拟类别需要做什么？ {#_23-7-3-实现新的虚拟类别需要做什么}

这比物理类别简单得多。只需少量修改：

- Porter's Handbook 中的[类别列表](https://docs.freebsd.org/en/books/porters-handbook/makefiles/#porting-categories)

### 23.8. 其他问题 {#_23-8-其他问题}

#### 23.8.1. 有哪些改动可以在不征求维护者批准的情况下提交？ {#_23-8-1-有哪些改动可以在不征求维护者批准的情况下提交}

对大多数 Port 的一揽子批准适用于以下类型的修复：

- 对 Port 的大多数基础设施改动（也就是说，现代化，但不改变功能）。例如，一揽子批准涵盖转换为新的 `USES` 宏、启用详细构建输出，以及改用新的 Ports 系统语法。
- 琐碎且*经过测试*的构建与运行修复。
- Port 的文档或元数据改动，例如 **pkg-descr** 或 `COMMENT`。

> **重要**
>
> 例外是由 Ports 管理团队或安全官维护的任何内容。永远不得向这些团队维护的 Port 提交未经批准的改动。

#### 23.8.2. 如何知道我的 Port 是否能正确构建？ {#_23-8-2-如何知道我的-port-是否能正确构建}

软件包每周会多次构建。如果某个 Port 失败，维护者会收到来自 `pkg-fallout@FreeBSD.org` 的邮件。

所有软件包构建（官方、实验性与非回归）的报告汇总在 [pkg-status.FreeBSD.org](https://pkg-status.FreeBSD.org)。

#### 23.8.3. 我新增了 Port。需要把它加入 INDEX 吗？ {#_23-8-3-我新增了-port。需要把它加入-index-吗}

不需要。该文件可以通过运行 `make index` 生成，也可以用 `make fetchindex` 下载预先生成的版本。

#### 23.8.4. 还有哪些文件我不可以改动？ {#_23-8-4-还有哪些文件我不可以改动}

直接位于 **ports/** 下的任何文件，以及名称以大写字母开头的子目录（**Mk/**、**Tools/** 等）下的任何文件。特别地，Ports 管理团队非常在意 **ports/Mk/bsd.port*.mk**，所以除非你想面对他们的怒火，否则不要向这些文件提交改动。

#### 23.8.5. 当 Port 的 distfile 在版本号未变的情况下发生变化时，更新其校验和的正确流程是什么？ {#_23-8-5-当-port-的-distfile-在版本号未变的情况下发生变化时-更新其校验和的正确流程是什么}

当作者在不改动 Port 修订号的情况下更新了发行文件，因而需要更新校验和时，提交信息中应包含原始 distfile 与新 distfile 之间相关差异的摘要，以确保该 distfile 没有被损坏或恶意篡改。如果该 Port 的当前版本已在 Ports 树中存在一段时间，旧 distfile 的副本通常可以在 FTP 服务器上找到；否则应联系作者或维护者，弄清 distfile 为何发生变化。

#### 23.8.6. 如何申请对 Ports 树进行实验性测试构建（exp-run）？ {#_23-8-6-如何申请对-ports-树进行实验性测试构建-exp-run}

在对 Ports 有重大影响的补丁被提交之前，必须先完成一次 exp-run。补丁可以针对 Ports 树，也可以针对基本系统。

将使用提交者提供的补丁进行完整的软件包构建，提交者须在提交前修复检测到的问题（fallout）。

1. 前往 [Bugzilla 的新建 PR 页面](https://bugs.freebsd.org/submit)。
2. 选择你的补丁所涉及的产品。
3. 照常填写缺陷报告。记得附上补丁。
4. 如果顶部显示“Show Advanced Fields”，点击它。此时会显示“Hide Advanced Fields”。将出现许多新字段。如果已显示“Hide Advanced Fields”，则无需操作。
5. 在“Flags”区域，把“exp-run”设为 `?`。至于其他字段，把鼠标悬停在任意字段上都会显示更多细节。
6. 提交。等待构建运行。
7. Ports 管理团队会回复可能的 fallout。
8. 视 fallout 情况而定：
   - 如果没有 fallout，流程到此结束，改动即可提交，但须取得其他任何必需的批准。
   - 如果有 fallout，则*必须*修复：要么直接在 Ports 树中修正相关 Port，要么补入所提交的补丁。
   - 完成之后，回到第 6 步，说明 fallout 已修复，然后等待再次运行 exp-run。只要仍有破损的 Port，就重复该过程。

## 24. 非提交者开发者特有的问题 {#_24-非提交者开发者特有的问题}

有少数能访问 FreeBSD 机器的人没有提交权限。本文档的几乎全部内容同样适用于这些开发者（提交相关的事项以及随之而来的邮件列表成员资格除外）。我们特别建议你阅读：

- “管理细节”一节
- “面向所有人”一节

  > **注意**
  >
  > 如果你还没有被列入“Additional Contributors”（**doc/shared/contrib-additional.adoc**），请让你的导师把你加进去。

- “开发者关系”一节
- SSH 快速入门指南
- FreeBSD 提交者规则大全

## 25. 关于分析 {#_25-关于分析}

自 2022 年起，项目网站使用 [Plausible Analytics](https://plausible.io/) 收集有关站点使用的匿名统计信息。

此前，Google Analytics 曾于 2012 年 12 月 12 日至 2022 年 3 月 3 日期间启用。

## 26. 其他问题 {#_26-其他问题}

### 26.1. 我可以用 FreeBSD 开发者 People 页面发布个人或项目信息吗？ {#_26-1-我可以用-freebsd-开发者-people-页面发布个人或项目信息吗}

可以。放在 `freefall.FreeBSD.org` 上 **~/public_html/** 中的文件会通过 `https://people.FreeBSD.org/~$USER/` 提供访问。

要在 `https://people.FreeBSD.org/` 的索引中列出，请创建一个非空的 **~/public_html/index.html**。该索引会自动重新生成，并显示你的登录名与账户中的姓名。

若想在不被列出的情况下使用该服务，可以不放 **index.html**，或者创建一个空的 **~/public_html/.noindex** 文件。

### 26.2. 邮件列表归档存放在哪里？ {#_26-2-邮件列表归档存放在哪里}

邮件列表归档存放在 `freefall.FreeBSD.org` 上的 **/local/mail** 下。

### 26.3. 我想指导一位新提交者。需要遵循什么流程？ {#_26-3-我想指导一位新提交者。需要遵循什么流程}

参见内部页面上的[新账户创建流程](https://www.freebsd.org/internal/new-account/)文档。

## 27. FreeBSD 提交者的福利与特权 {#_27-freebsd-提交者的福利与特权}

### 27.1. 认可 {#_27-1-认可}

被认可为一名称职的软件工程师，是最持久的价值。此外，有机会与每位工程师都梦想结识的一些最优秀的人共事，本身就是极好的福利！

### 27.2. Gandi.net {#_27-2-gandi-net}

[Gandi](https://gandi.net) 提供网站托管、云计算、域名注册与 X.509 证书服务。

Gandi 为所有 FreeBSD 开发者提供 E-rate 折扣。为简化折扣申请流程，先创建一个 Gandi 账户，填写账单信息并选择货币。然后用你的 `@freebsd.org` 邮箱地址向 [non-profit@gandi.net](mailto:non-profit@gandi.net) 发送邮件，并说明你的 Gandi 用户名。

### 27.3. rsync.net {#_27-3-rsync-net}

[rsync.net](https://rsync.net) 提供针对 UNIX 用户优化的异地备份云存储服务。其服务完全运行在 FreeBSD 与 ZFS 之上。

rsync.net 为 FreeBSD 开发者提供永久免费的 500 GB 账户。只需用你的 `@freebsd.org` 地址在 [https://www.rsync.net/freebsd.html](https://www.rsync.net/freebsd.html) 注册，即可获得该免费账户。

### 27.4. Watchgoose {#_27-4-watchgoose}

[Watchgoose](https://watchgoose.com/) 为 cron 任务与备份，以及其他可发送开始或完成信号的计划性、周期性任务提供托管监控。

FreeBSD 提交者有资格获得与其监控需求相匹配的免费付费套餐。要申请访问权限，请创建一个 Watchgoose.com 账户，并用 `@freebsd.org` 地址向 [support@watchgoose.com](mailto:support@watchgoose.com) 发送邮件，邮件中说明用于 Watchgoose 账户的邮箱地址（须来自 FreeBSD.org 域）。

更多信息参见 [Watchgoose 开源支持计划](https://watchgoose.com/open-source/)。
