+++
title = "FreeBSD 15.0 开发计划"
template = "page.html"
weight = 10
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/di-1.5-jie-freebsd-kai-fa-ji-hua.md"
nav_key = "articles/2025-01/di-1.5-jie-freebsd-kai-fa-ji-hua"
edit_path = "2025-01/di-1.5-jie-freebsd-kai-fa-ji-hua.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "FreeBSD Jail 容器中的 Minecraft 服务器", path = "@/articles/2025-01/minecraft-server-freebsd-jails-container.md" }
next = { title = "ZFS 启动环境中的其他 FreeBSD 版本", path = "@/articles/2025-01/other-freebsd-version-in-zfs-boot-environment.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 15.0 开发计划\nFreeBSD 15.0 开发计划 { freebsd 15 0 开发计划} 翻译同步至 Updates prior to BSDCan 2025 FreeBSD 每个大版本的生命周期为 4 年；小版本的支持期则延续到下一小版本发布后 3 个月。 FreeBSD 15 开发计划 FreeBSD 15.0 Planning FreeBSD 15.0 计划 { freebsd 15 0 计划} ✔️ 已完成 { ✔️ 已完成} 已提交进源码树的项目。 项目 负责人 已提交 / 审查 / 补丁 arm64 分支目标识别（BTI） andrew d09a64e15d8f arm64 bhyve andrew 47e073941f4e 在 bhyve 中单步执行 AMD CPU jhb Bojan e3b4fe645e50、 ca96a942cafb 借助 CTF 美化 DDB 的输出 markj Bojan c21bc6f3c242 跨架构的 kldxref jhb 0299afdff145 在 install(1) 中实现 copy file range(2) mmatuska 5a50d52f112a NVMe oF/TCP jhb a8089ea5aee5 按文件的 nullfs dfr 521fbb722c3（不支持套接字） 移植 9p 文件系统 dfr e97ad33a89a7 \nFreeBSD 15.0 开发计划 {#freebsd-15-0-开发计划}\nFreeBSD 15.0 计划 {#freebsd-15-0-计划}\n✔️ 已完成 {#✔️-已完成}\n✈️ 已具备 {#✈️-已具备}\n🚧 正在进行 {#🚧-正在进行}\n💸 需要做的 {#💸-需要做的}\n🥺 想要 🙏 {#🥺-想要-🙏}\n🗑️ 候选删除项 🪓 {#🗑️-候选删除项-🪓}\n图例 {#图例}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 15.0 开发计划 {#freebsd-15-0-开发计划}


**翻译同步至 [Updates prior to BSDCan 2025](https://github.com/bsdjhb/devsummit/commit/55fa11a50e83bf4f66da945aeb994d29f1eab72c)**


> FreeBSD 每个大版本的生命周期为 4 年；小版本的支持期则延续到下一小版本发布后 3 个月。
>
>
> FreeBSD 15 开发计划 [FreeBSD 15.0 Planning](https://github.com/bsdjhb/devsummit/blob/main/15.0/planning.md)

## FreeBSD 15.0 计划 {#freebsd-15-0-计划}

### ✔️ 已完成 {#✔️-已完成}

已提交进源码树的项目。

| 项目                      | 负责人      | 已提交 / 审查 / 补丁                                                                                                                                                                               |
| ------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| arm64 分支目标识别（BTI）        | andrew      | [d09a64e15d8f](https://cgit.freebsd.org/src/commit/?id=d09a64e15d8fad6588b9aad62979f20afa8441df)                                                                                                   |
| arm64 bhyve               | andrew      | [47e073941f4e](https://cgit.freebsd.org/src/commit/?id=47e073941f4e7ca6e9bde3fa65abbfcfed6bfa2b)                                                                                                   |
| 在 bhyve 中单步执行 AMD CPU | jhb Bojan   | [e3b4fe645e50](https://cgit.freebsd.org/src/commit/?id=e3b4fe645e50bfd06becb74e52ea958315024d5f)、 [ca96a942cafb](https://cgit.freebsd.org/src/commit/?id=ca96a942cafb58476e10e887240e594e7923a6e8) |
| 借助 CTF 美化 DDB 的输出 | markj Bojan | [c21bc6f3c242](https://cgit.freebsd.org/src/commit/?id=c21bc6f3c2425de74141bfee07b609bf65b5a6b3)                                                                                                   |
| 跨架构的 kldxref              | jhb         | [0299afdff145](https://cgit.freebsd.org/src/commit/?id=0299afdff145e5d861797fe9c2de8b090c456fba)                                                                                                   |
| 在 install(1) 中实现 copy_file_range(2) | mmatuska    | [5a50d52f112a](https://cgit.freebsd.org/src/commit/?id=5a50d52f112a86ebd0696da6564c7c7befa27f5d)                                                                                                   |
| NVMe-oF/TCP               | jhb         | [a8089ea5aee5](https://cgit.freebsd.org/src/commit/?id=a8089ea5aee578e08acab2438e82fc9a9ae50ed8)                                                                                                          |
| 按文件的 nullfs        | dfr         | [521fbb722c3](https://cgit.freebsd.org/src/commit/?id=521fbb722c33663cf00a83bca70ad7cb790687b3)（不支持套接字）                                                                                                                                                                        |
| 移植 9p 文件系统 | dfr | [e97ad33a89a7](https://cgit.freebsd.org/src/commit/?id=e97ad33a89a78f55280b0485b3249ee9b907a718) |
| 改进 NVMe Reset / Recovery | imp | [aa41354349c1](https://cgit.freebsd.org/src/commit/?id=aa41354349c16ea7220893010df78b47d67d0f74) |
| 移除 OpenSSL FIPS            | gtetlow       | [86dd740dd73a](https://cgit.freebsd.org/src/commit/?id=86dd740dd73aa88477ff450b2359abda1ad68534)                             |
| arm64 SVE（可伸缩向量扩展）支持                  | andrew        | [332c426328db](https://cgit.freebsd.org/src/commit/?id=332c426328dbb30a6b2e69d9b1e8298d77d85bd1)                             |
| AMD IOMMU 驱动                   | kib           | [0f5116d7efe3](https://cgit.freebsd.org/src/commit/?id=0f5116d7efe33c81f0b24b56eec78af37898f500)                             |
| 实现 SO_SPLICE                   | Klara / markj | [a1da7dc1cdad](https://cgit.freebsd.org/src/commit/?id=a1da7dc1cdad8c000622a7b23ff5994ccfe9cac6)                             |
| riscv64 bhyve 支持              | br            | [d3916eace506](https://cgit.freebsd.org/src/commit/?id=d3916eace506b8ab23537223f5c92924636a1c41) [7ab1a32cd43c](https://cgit.freebsd.org/src/commit/?id=7ab1a32cd43cbae61ad4dd435d6a482bbf61cb52) |
| 使用 Lua 生成系统调用表的更新（makesyscalls.lua 的库化） | brooks        | [9ded074e875c](https://cgit.freebsd.org/src/commit/sys/tools/syscalls?id=9ded074e875c29cb92d5f643801990d7bb23cca4)           |
| gve(4) 的 arm64 支持，GCE 的 arm64 实例需要 | delphij, kibab（由 lwhsu 推进） | [54dfc97b0bd9](https://cgit.freebsd.org/src/commit/?id=54dfc97b0bd99f1c3bcbb37357cf28cd81a7cf00)                             |
| 移除 ACPI 安全定时器            | cperciva      | [00d061855deb](https://cgit.freebsd.org/src/commit/?id=00d061855deb93df5d709c8a794985ebb55012f8)                             |
| 移除对交换内核栈的支持          | markj         | [6aa98f78cc6e](https://cgit.freebsd.org/src/commit/?id=6aa98f78cc6e527b801cabddf6881ab5c9256934)                             |
| 移除 armv6 支持                 | imp/manu      | [7818c2d37c2c](https://cgit.freebsd.org/src/commit/Makefile?id=7818c2d37c2c600fc9ad6f2a0951e50dd21b17c8)                    |
| 移除 publicwkey(5)         | manu         | [9dcb984251b3](https://cgit.freebsd.org/src/commit/?id=9dcb984251b35ab1959bcaafcb3f129c8ae2f25b)  |
| 内联 IPSEC 加速            | kib          | [ef2a572bf6bd](https://cgit.freebsd.org/src/commit/?id=ef2a572bf6bdcac97ef29)  |
| 移除 gvinum              | jhb / emaste | [f87bb5967670](https://cgit.freebsd.org/src/commit/?id=f87bb5967670914f2f6d9ab4c732ab083a61b4c8) [e51036fbf3f8](https://cgit.freebsd.org/src/commit/?id=e51036fbf3f896e8802ed0a5ef06ae1bcd7c0737) |

### ✈️ 已具备 {#✈️-已具备}

这些项目已在源码树之外存在，未来 2 年内（或下次发布之前）可以提交上游；也许还需要做些工作，才能达到可上游化的状态。

| 项目                              | 负责人         | 已提交 / 审查 / 补丁                                                                                                                                                                                                                                                                                                         |
| --------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 在 mv(1) 中实现 copy_file_range()   | pjd            | [D45243](https://reviews.freebsd.org/D45243)                                                                                                                                                                                                                                                                               |
| 更好的 copy_file_range() 回滚机制/封装器 | pjd            | [D45243](https://reviews.freebsd.org/D45243)                                                                                                                                                                                                                                                                               |
| amd64/arm64 救援内核              | markj / Klara  |      草稿见 [D47358](https://reviews.freebsd.org/D47358)                                                                                                                                                                                                                                                                                                                      |
| iovec 封装器                      | brooks         |                                                                                                                                                                                                                                                                                                                            |
| bhyve 客户机中的硬件观察点        | jhb Bojan      |                                                                                                                                                                                                                                                                                                                            |
| 使用 DTrace 跟踪内联函数     | markj Christos |                                                                                                                                                                                                                                                                                                                            |
| 谷歌编程之夏（GSoC）：squashfs         | chuck          |                                                                                                                                                                                                                                                                                                                            |
| 改进 Powerd 在多核笔记本电脑上的表现     | cperciva       | （与 gallatin@ 讨论）                                                                                                                                                                                                                                                                                                       |
| CHERI 各项先决条件（ABI 位）      | brooks         |       [cade8f6c118f](https://cgit.freebsd.org/src/commit/?id=cade8f6c118f304eb7c91a1d423b4a97ee466284)                                                                                                                                                                                                                                                                                                                      |
| ZFS 中的分层速率限制           | pjd            | [ZFS PR 16205](https://github.com/openzfs/zfs/pull/16205)                                                                                                                                                                                                                                                                      |
| 简单的库 ABI 检查器               | brooks         | 原型见 [D44271](https://reviews.freebsd.org/D44271)                                                                                                                                                                                                                                                                                                                |
| 图形化安装程序                      | khorben        | [D44279](https://reviews.freebsd.org/D44279) [D44670](https://reviews.freebsd.org/D44670) [D44671](https://reviews.freebsd.org/D44671) [D44672](https://reviews.freebsd.org/D44672) [D44673](https://reviews.freebsd.org/D44673) [D44674](https://reviews.freebsd.org/D44674) [D45000](https://reviews.freebsd.org/D45000) |
| bhyve 直接使用 Linux 引导程序           | 	robn           | （见 [freebsd-virtualization 邮件列表上的帖子](https://lists.freebsd.org/archives/freebsd-virtualization/2024-May/002112.html)）                                                                                                                                                                                                                                                                                            |
| bsdinstall 对 pkgbase 的支持 | emaste manu? | |
| 基本系统中的 mfsBSD | dch, mm, soobinrho? | [D41704](https://reviews.freebsd.org/D41704) [D41705](https://reviews.freebsd.org/D41705) [D41706](https://reviews.freebsd.org/D41706) |
| 更新 blocklistd  | jlduran? | 上游更改允许更多 blocklisting，部分工作已在 [PR104](https://github.com/jlduran/freebsd-src/pull/104) 中完成 |


### 🚧 正在进行 {#🚧-正在进行}

| 项目                                                              | 负责人        | 状态                                         |
| ----------------------------------------------------------------- | ------------- | -------------------------------------------- |
|重写 certctl                                                       | des           | [D42320](https://reviews.freebsd.org/D42320) |
| DRM 重回基本系统                                                      | manu          |已完成 90%                                      |
| devd 事件中增加磁盘错误的额外信息                                       | imp           | 75%                                          |
| 默认 TCP 协议栈模块化                                             | jtl           | 代码已完成；还需要在用户体验上做工作，让用户用起来更方便     |
| 真正能用的 UnionFS（overlayfs）                                 | olce          | 刚刚起步（已有路线图）                           |
| 符合标准、切实可行的调度优先级                                        | olce          | 75%                                          |
| 无需 root 权限的 bhyve                                                      | markj        | 进行中                                       |
| amd64 的 kboot 支持                                               | imp        | 2024 年夏末达到 80%                              |
| flua 和引导加载程序更新至 Lua 5.4.7                              | imp        | 预计几周后发布，看起来“无聊”。     |
| 整合我指导的谷歌编程之夏学生的加载器命令行编辑代码 |imp     | 变基后的分支已经就绪，需要人手协助。               |
| S0ix 低功耗空闲 | obiwac, jhb | |
| 原生 inotify(2) | markj | [D50315](https://reviews.freebsd.org/D50315)；许多 port 需要此功能 |
| 将 pkgbase 集成到发布及相关流程 | re, so | 希望每个包都有单独的 Makefile |
| Pre-commit CI（源代码与文档） | lwhsu, imp, bofh | `make ci` 仍在开发中，需要与其他流程集成 |
| Universal Flash Storage（UFS）驱动 | loos | 部分嵌入式部署需要它，将来会更通用。Intel 平台的支持即将到来，它对 LinuxBoot 也有用 |

### 💸 需要做的 {#💸-需要做的}

未来两年内，为支持产品和服务，有人需要完成的事情

| 项目                                                    | 负责人                        | 已提交 / 审查 / 补丁 / 状态                                                               |
| ------------------------------------------------------- | ----------------------------- | --------------------------------------------------------------------------------------- |
| 新的 ELF 内核转储格式                                     | jhb markj                     |                                                                                         |
| pkg 组                                                    | bapt                       |                                                                                         |
| Poudriere 对无工具链 jail 的支持                   | allanjude                     |                                                                                         |
| 外部工具链支持                                          | brooks                        |                                                                                         |
| 改进 `make ci`，使其对提交者更有用                      | imp、bofh                     |                                                                                         |
| 改进 `make ci`，使其对合入 GitHub 拉取请求等事项有帮助 | imp                           |                                                                                         |
| 提交前 CI（ports）                                         | lwhsu 将与 bapt 和 decke 核实 | bofh 似乎有一些 PoC                                                                     |
| 让 DTrace 的 `-C`（大写 C）参数重新可用                  | antranigv、markj              | PR 尚未提交；只要运行 `dtrace -c`，就能看到许多 include 文件                                          |
| ~~改进 bsd-user 对发布流程的支持~~ | imp, dfr, cperciva | 解决 32 位程序运行于 64 位系统的问题，更新非常陈旧的 qemu-bsd-user-static port。STA 工作完成后，这已与发布工程无关。 |
| ~~改进 bsd-user 的 binfmt 等，使其对 jail 友好~~ | cperciva, imp | ~~Colin 希望这些设置能按 jail 分别配置。~~ STA 工作完成后，这已与发布工程无关。 |
| bsd-user + poudriere 支持 RISC-V                         | imp、mhorne、jrtc27           | 软件包构建完全瘫痪，但基本功能可用；需要修复，才能重新提供 RISC-V 软件包           |
|用 GitHub runner 处理拉取请求                             | 	imp                         | 摆脱 cirrus-ci 困境的可能出路之一                                                           |
| 用 GitHub Actions 改善外部贡献者的体验                 | imp                           | 这方面需要帮助                                                                       |
| 15.0 应该随附哪个版本的 OpenSSL                         | gtetlow                       | 先在 main 分支上运行较新的版本，以获得足够的磨合（soak）时间。                                                 |
| PCIe 活动状态电源管理（ASPM） | jhb | 在某些系统上正确实现 PCIe 原生热插拔所必需 |
| PCIe 下行端口控制（DPC） | jhb | 雷电（Thunderbolt）所需，取代 PCIe 原生热插拔 |

### 🥺 想要 🙏 {#🥺-想要-🙏}

有则更好、没有也无妨的东西。

| 项目                                                                      | 负责人                             | 已提交 / 审查 / 补丁 / 状态                              |
| ------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------ |
| 清理 `make -s`                                                              | jhb                                | 清理警告信息，并使其保持在可控范围之内 🔥                        |
| TPM 支持（GELI、ZFS）                                                     | allanjude tsoome                   | --                                                     |
| ZFS 加密启动支持                                                          | tsoome allanjude                   | 仅支持 UEFI                                            |
| 取代 smbfs（v2 及更高版本）                                               | emaste jhixson                     | --                                                     |
| virtio-fs                                                                 | ??? asomers                        | imp 表示已有补丁                                     |
| 精简安装程序（单盘安装，更好的默认设置，一路按回车即可完成）           | emaste brd                         |                                                        |
| 扩展按文件的 nullfs，使其支持套接字和 FIFO                                 | dfr                                |                                                        |
| 更多容器支持（OCI）                                                       | dfr                                | 需要志愿者。Containerd 的 port 需要维护者。官方镜像/仓库  |
| MINIMAL 内核                                                                | imp                               | 进行中                                                 |
| 使引导加载程序支持 devmatch                                                 | imp manu	                        | PCI 和 USB                                             |
| 重写 config(8)（使用 lua？）                                                | imp kevans                         |                                                        |
| 合并 devmatch 和 devd（库化）                                             | imp                                | Meena 想参与这项工作                                       |
| 调度器与 VFS 的文档覆盖                                                   | mhorne、olce                       |                                                        |
| 在异构核心上调度（P 核、E 核）                                            | olce                    | 我想其他人也会感兴趣                                     |
| 完成内核文档（第 9 节手册页）的审核                                           | mhorne                             |                                                        |
| 减少 GIANT 锁的权宜改动                                                         | jhb imp                            |                                                        |
| vt(4) 更好的国际化（i18n）支持（CJK 字体、Unicode 字体显示（即表情符号）、输入法） | fanchung                            | 2021 年谷歌编程之夏有一个 [IME 概念验证](https://wiki.freebsd.org/SummerOfCode2021Projects/InputMethodInFreeBSDVirtualTerminal)                       |
| 把 tarfs 用作根文件系统                                                              |imp                               |                                                        |
| overlayfs（用于 tarfs）                                                   | Klara / allanjude                   |                                                        |
| 内核中对 Rust 的支持                                                      | brooks                             |                                                        |
| 在用户空间支持 Rust                                                       | brooks                             |                                                        |
| 为 ZFS 提供 Netlink（zfsd/zed）                                           | allanjude                          |                                                        |
| 用 netlink 取代 devd 套接字                                                  | bapt                           | 内核部分已有                                           |
| login.conf 的 UCL 化                                                         | meena                              | allanjude 有最初的补丁：[D25365](https://reviews.freebsd.org/D25365)                      |
| 为其余网络工具添加 libxo                                                  | meena                              | 可以请大家在提议的新标签上 ping phil@ 吗                |
| 分层动态登录类                                                            | ngor、meena                        |                                                        |
| 移除 MAC “label” 的限制                                                   | 	allanjude des                         | 使用 OSD？建立在 bapt 为 mac_do 使用的按 jail 区分的机制上 |
| 用于 jail 的 PID 命名空间                                                | pjd dfr allanjude                  | 你想要哪些其他命名空间？                               |
| 将 dhcpcd 引入基本系统                                                    |                                    | 最初的（已过时的）版本见这里：[D22012](https://reviews.freebsd.org/D22012)                         |
| 通过 netlink 访问 jail vnet                                               | dfr                                |                                                        |
| 在计算哈希的同时，能把文件内容锁定（wire）在内存中。                                          | sjg（有意参与）                        | 为 mac_veriexec                                        |
| 更新 flua，加入更多标准绑定、更多“常用”绑定以及一些 FreeBSD 系统调用。      | markj, imp | 引导加载程序也使用 Lua，因此这里需要多加小心。       |
| priv(1)                                                                   | pjd                                | 降低进程权限的能力                                     |
| rctl                                                                      | dfr、pjd？                         | 目前的 rctl 对 jail 的资源限制效果不佳            |

### 🗑️ 候选删除项 🪓 {#🗑️-候选删除项-🪓}

我们可能希望废弃的项目。可能需要进一步讨论以达成共识。

| 项目                                                                                                          | 负责人          | 已提交 / 审查 / 补丁                                                                        |
| ------------------------------------------------------------------------------------------------------------- | ---------------- | ----------------------------------------------------------------------------------------- |
| Firewire 🔥（火线）                                                                                                   | imp              | 宜晚不宜早（要不要更早移除磁盘支持？毕竟还有一个受 GIANT 锁保护的 CAM 驱动）（要转到 16 吗？是的）           |
| i386 内核                                                                                                     | imp             | 时间？                                                                                    |
| powerpc、powerpcspe 内核                                                                                      | imp              |                                                                                           |
| PS3 🎮                                                                                                        | imp               | 没人用了（我们需要移植 PS5！）                                                         |
| powerpc64、powerpc64le（整个 powerpc 架构）                                                                 |                  | <https://bugs.freebsd.org/271826> FreeBSD 在 PowerMac G5 上速度极慢……                     |
| SoC 支持审查                                                                                                 |imp/manu/mhorne	 |                                                                                           |
| ftpd                                                                                                          | allanjude        |                                                                                           |
| 移除 DES 的使用者                                                                                              | des?             |                                                                                           |
| sendmail 📮                                                                                                   | bapt?           |                                                                                           |
|移除引导加载程序中的 Forth 支持 🔪                                                                                               | imp/stevek       |                                                                                           |
| 如果使用 EFI 启动安装程序但请求了 BIOS 安装，则发出警告                                                           |                  |                                                                                           |
| NIS 服务器组件                                                                                                | ~~des?~~         | 仍在使用，请加入 ports（chuck）                                                          |
| targ(4) CAM 目标驱动程序                                                                                      | imp              |                                                                                           |
| fingerd                                                                                                       | ??               | Meena 想做这件事                                                                    |
| 3dfx(4) & `*_isa`                                                                                             | jhb              |                                                                                           |
| syscons(4)（至少不再推荐使用）                                                                         | emaste / manu    |                                                                                           |
| 以太网驱动程序（100mbps、冷门的 1/10 gbps）                                                               | brooks           |                                                                                           |
|  CAM 驱动程序（pms(4)、hpt\*、siis、mvs 等）                                                              | imp              |                                                                                           |
| freebsd-update                                                                                              | cperciva            | 待 pkgbase 就绪                                                                      |
| 32 位平台（仅内核，仍保留 compat32）                                                                              | jhb              |                                                                                           |
| 移除 arm\*soft（即支持构建完整的 soft 系统；在我移除 libsoft hack 构建和 ld.so 支持之后，剩下的就只是这些了） | imp              |                                                                                           |
| 对非 SMP amd64 内核的支持（!SMP）                                                                                          | markj         | 是否达成共识？ +1 +1                                                                              |

### 图例 {#图例}

| 符号 | 含义           |
| :----: | -------------- |
| ??   | 状态待定       |
| !!   | 需要新的负责人 |
