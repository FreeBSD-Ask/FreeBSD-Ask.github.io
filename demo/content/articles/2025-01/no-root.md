+++
title = "FreeBSD 已实现可重复构建及无 root 权限构建"
template = "page.html"
weight = 34
date = 2026-12-18T03:36:43Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/no-root.md"
nav_key = "articles/2025-01/no-root"
edit_path = "2025-01/no-root.md"
updated = "2026-12-18T03:36:43Z"
prev = { title = "GPL 之殇", path = "@/articles/2023-nian-9-yue-yi-qian/the-problems-with-the-gpl.md" }
next = { title = "利用 FreeBSD Capsicum 框架实现程序沙箱化", path = "@/articles/2025-01/Capsicum.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FreeBSD 已实现可重复构建及无 root 权限构建\nFreeBSD 已实现可重复构建及无 root 权限构建 { freebsd 已实现可重复构建及无 root 权限构建} FreeBSD now builds reproducibly and without root privilege 2025 年 10 月 27 日 FreeBSD 基金会欣然宣布，FreeBSD 现已可在无需 root 权限的情况下完成构建。我们已让所有源代码的发布构建都改用无 root 基础设施，FreeBSD 发布流水线从此不必再使用 root 权限。这项工作是 由 Sovereign Tech Agency（主权技术基金）委托的项目 的一部分。 这些更改目前已在 FreeBSD 开发分支中可用，并正在尽可能合并到 FreeBSD 15.0 的发布（RELEASE）分支中。 现在构建 FreeBSD 发布产物时，创建设备文件、设置正确的文件所有权、挂载文件系统都无需 root 权限。这既提升了安全性，也让自动化构建更简单。 如今，每一种 FreeBSD 发布产物都能在无 root 权限下构建： 用于 U 盘和 CD/DVD 安装介质的双模式 ISO 镜像 用于可启动 U 盘的 Memstick 镜像 用于虚拟机部署的 VM 镜像 用于 AWS、Azure 等云平台的云磁盘镜像 构建流水线不再依赖 root 权限，攻击面和权限提升的可能也随之减少。官方基础\nFreeBSD 已实现可重复构建及无 root 权限构建 {#freebsd-已实现可重复构建及无-root-权限构建}\n可重复构建 {#可重复构建}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 已实现可重复构建及无 root 权限构建 {#freebsd-已实现可重复构建及无-root-权限构建}

- [FreeBSD now builds reproducibly and without root privilege](https://freebsdfoundation.org/blog/freebsd-now-builds-reproducibly-and-without-root-privilege/)
- 2025 年 10 月 27 日

FreeBSD 基金会欣然宣布，FreeBSD 现已可在无需 root 权限的情况下完成构建。我们已让所有源代码的发布构建都改用无 root 基础设施，FreeBSD 发布流水线从此不必再使用 root 权限。这项工作是 [由 Sovereign Tech Agency（主权技术基金）委托的项目](https://freebsdfoundation.org/blog/sovereign-tech-fund-to-invest-e686400-in-freebsd-infrastructure-modernization/) 的一部分。

这些更改目前已在 FreeBSD 开发分支中可用，并正在尽可能合并到 FreeBSD 15.0 的发布（RELEASE）分支中。

现在构建 FreeBSD 发布产物时，创建设备文件、设置正确的文件所有权、挂载文件系统都无需 root 权限。这既提升了安全性，也让自动化构建更简单。

如今，每一种 FreeBSD 发布产物都能在无 root 权限下构建：

- 用于 U 盘和 CD/DVD 安装介质的双模式 ISO 镜像
- 用于可启动 U 盘的 Memstick 镜像
- 用于虚拟机部署的 VM 镜像
- 用于 AWS、Azure 等云平台的云磁盘镜像

构建流水线不再依赖 root 权限，攻击面和权限提升的可能也随之减少。官方基础设施与社区贡献者都能因此获得更安全、更灵活的构建环境。

## 可重复构建 {#可重复构建}

在推进无 root 构建的同时，FreeBSD 还做了多项改进，提升构建的可重现性：相同的源代码输入，始终生成逐字节完全一致的二进制输出。这些更改涉及操作系统本身、发布工具链以及整个构建过程。

主要改进包括：

- 消除时间戳，或将其标准化
- 对文件列表、包元数据等内容做稳定排序
- 统一构建环境，包括调试路径与区域设置
- 构建工具支持可重现产物，例如文件系统镜像创建工具 mkimg(1)

可重复构建增强了整个软件供应链的完整性与透明度：信任变得可以验证，调试与审计更便利，持续集成更简单，长期维护也更容易。

如今，FreeBSD 的持续集成系统和自动化构建基础设施可以在无特权容器及受限环境中运行。贡献者在自己的本地系统上，也能在无需提升权限的情况下构建完整的 FreeBSD 发行版。

FreeBSD 现在无需 root 权限，也能安全、可重复地完成构建。构建过程更快、更安全、更透明，任何人都可以在任何地方放心地构建 FreeBSD。
