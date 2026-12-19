+++
title = "浏览 FreeBSD 新的季度和两年一次发布计划"
template = "page.html"
weight = 54
date = 2026-12-18T03:36:43Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/time.md"
nav_key = "articles/2025-01/time"
edit_path = "2025-01/time.md"
updated = "2026-12-18T03:36:43Z"
prev = { title = "FreeBSD：原始操作系统发行版的火炬传承者", path = "@/articles/2025-01/bsd.md" }
next = { title = "FreeBSD 日专访 BSD 守护神 Beastie", path = "@/articles/2025-01/Beastie.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 166, 257]
critical_text = "浏览 FreeBSD 新的季度和两年一次发布计划\n浏览 FreeBSD 新的季度和两年一次发布计划 { 浏览 freebsd 新的季度和两年一次发布计划} 原文链接：Navigating FreeBSD’s New Quarterly and Biennial Release Schedule 发布时间：2024 年 7 月 16 日 FreeBSD 用户，准备好迎接更顺畅、更可预测的系统管理体验吧！我们很高兴地宣布 FreeBSD 发布计划和支持周期的变化。这些调整会让你的整体体验更好，系统更安全，维护也更省心。 主要变化 { 主要变化} 可预测且更频繁的发布计划： 大致每季度发布一个次要版本。这意味着更新更频繁，改进也会源源不断。 缩短的支持周期： 从 FreeBSD 15.x 开始，STABLE 分支在 版本发布后的支持期由五年缩短为四年。 为什么 FreeBSD 项目会改变发布和支持周期？ { 为什么 freebsd 项目会改变发布和支持周期} 这些调整源于对发布流程的全面审查。目标有三：提高效率、改善用户体验、更好地贴合 FreeBSD 社区不断变化的需求。具体做法如下： 精简发布流程： 发布流程更专注，更新和 bug 修复就能更快交付，问题解决更快，系统也更稳定。 定期更新： 更频繁的发布确保你能用上最新功能、性能提升和安全补丁。 改进规划： 可预测的发布计划帮助你更有效地安排系统升级和维护。 平衡的支持： 四年支持期\n浏览 FreeBSD 新的季度和两年一次发布计划 {#浏览-freebsd-新的季度和两年一次发布计划}\n主要变化 {#主要变化}\n为什么 FreeBSD 项目会改变发布和支持周期？ {#为什么-freebsd-项目会改变发布和支持周期}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 浏览 FreeBSD 新的季度和两年一次发布计划 {#浏览-freebsd-新的季度和两年一次发布计划}

- 原文链接：[Navigating FreeBSD’s New Quarterly and Biennial Release Schedule](https://freebsdfoundation.org/blog/navigating-freebsds-new-quarterly-and-biennial-release-schedule/)
- 发布时间：2024 年 7 月 16 日

FreeBSD 用户，准备好迎接更顺畅、更可预测的系统管理体验吧！我们很高兴地宣布 [FreeBSD 发布计划和支持周期的变化](https://lists.freebsd.org/archives/freebsd-announce/2024-July/000143.html)。这些调整会让你的整体体验更好，系统更安全，维护也更省心。

## 主要变化 {#主要变化}

- **可预测且更频繁的发布计划：** 大致每季度发布一个次要版本。这意味着更新更频繁，改进也会源源不断。
- **缩短的支持周期：** 从 **FreeBSD 15.x** 开始，STABLE 分支在 `.0` 版本发布后的支持期由五年缩短为四年。

## 为什么 FreeBSD 项目会改变发布和支持周期？ {#为什么-freebsd-项目会改变发布和支持周期}

这些调整源于对发布流程的全面审查。目标有三：提高效率、改善用户体验、更好地贴合 FreeBSD 社区不断变化的需求。具体做法如下：

- **精简发布流程：** 发布流程更专注，更新和 bug 修复就能更快交付，问题解决更快，系统也更稳定。
- **定期更新：** 更频繁的发布确保你能用上最新功能、性能提升和安全补丁。
- **改进规划：** 可预测的发布计划帮助你更有效地安排系统升级和维护。
- **平衡的支持：** 四年支持期虽然缩短了，却在保持稳定与应对新兴安全威胁之间取得了现实的平衡。

**新发布计划：** 为帮助你更好地安排系统管理，下面详细列出新计划：

![](https://github.com/user-attachments/assets/0c46acc0-74b6-41e9-8999-47938dcdee50)

- **季度次要版本发布：** 新的次要版本大约 **每三个月发布一次**。（注意：虽然每三个月都会发布一个次要版本，但具体到某一个主版本，每六到九个月才会有一个新的次要版本。）
- **两年一次的主版本发布：** 主版本（.0）**每两年发布一次**，带来重要更新和新特性。

**示例：**

- **2024 年：** [3 月：13.3](https://www.freebsd.org/releases/13.3R/announce/) **（13.x 有五年支持周期，2026 年 4 月结束，13.5 是最后一个版本）**

  - [6 月：14.1](https://www.freebsd.org/releases/14.1R/announce/) **（14.x 有五年支持周期，2028 年 11 月结束，14.6 是最后一个版本）**
  - 9 月：13.4
  - 12 月：14.2

- **2025 年：** 3 月：13.5

  - 6 月：14.3
  - **12 月：15.0（15.x 有四年支持周期，2029 年 12 月结束，15.6 是最后一个版本）**

- **2026 年：** 3 月：14.4

  - 6 月：15.1
  - 9 月：14.5
  - 12 月：15.2

新的 FreeBSD 发布计划和支持周期是重要的一步，让系统更安全、更稳定，也更好管理。我们始终致力于提供最好的 FreeBSD 体验，这些变化正是对这一承诺的践行。

想了解更多或跟进最新消息，请访问 [FreeBSD 项目](https://www.freebsd.org/) 网站，或 [订阅邮件列表](https://lists.freebsd.org/)。
