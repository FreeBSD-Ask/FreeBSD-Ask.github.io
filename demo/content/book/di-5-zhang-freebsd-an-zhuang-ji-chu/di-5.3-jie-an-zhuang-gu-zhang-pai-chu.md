+++
title = "5.3 安装故障排除"
template = "page.html"
weight = 30
date = 2026-06-25T16:49:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.3-jie-an-zhuang-gu-zhang-pai-chu.md"
nav_key = "book/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.3-jie-an-zhuang-gu-zhang-pai-chu"
edit_path = "di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.3-jie-an-zhuang-gu-zhang-pai-chu.md"
updated = "2026-06-25T16:49:09+08:00"
prev = { title = "5.2 FreeBSD 15 安装指南（AMD64）", path = "@/book/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.2-jie-freebsd-15-an-zhuang-zhi-nan-amd64.md" }
next = { title = "5.4 在 Windows 中将 USB 启动盘恢复为普通存储设备", path = "@/book/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.4-jie-zai-windows-zhong-jiang-usb-qi-dong-pan-hui-fu-wei-pu-tong-cun-chu-she-bei.md" }
font_preload = [5, 6, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "5.3 安装故障排除\n5.3 安装故障排除 { 5 3 安装故障排除} 安装过程中最常见的阻断性问题包括无法进入安装界面、分区表错误与引导丢失。本节逐一给出排查步骤与恢复方法。 5.3.1 无法进入安装界面 { 无法进入安装界面} 如果无法进入安装界面，首先区分虚拟机环境与物理机环境，而后分别排查。 如果是虚拟机，请检查虚拟机配置。 如果是物理机，请依次检查如下项目： 电脑是否为标准个人计算机？ 处理器品牌是否为 Intel 或 AMD？ 是否已关闭 BIOS 中的安全启动（Secure Boot）？ 镜像是否从 下载？ 是否下载了最新版本的 RELEASE 镜像？ 下载的镜像文件扩展名是否为 （USB 设备）或 （光盘镜像）？ 镜像校验（SHA 256）是否通过？ 下载的镜像是否带有 （标准个人计算机）字样？ 请确认是 （适用于标准 x86 个人计算机） 而非 （适用于 ARM 架构设备，如树莓派等嵌入式平台）。 U 盘是否为扩容盘（伪造容量产品）？ 是否使用了 Ventoy 工具？ 如果使用 Ventoy 多系统启动 USB 启动盘制作工具 无法启动，可尝试改用 Rufus Create bootable USB drives the easy way 刻录。 如果仍出现问题，请先在 FreeBSD 官方论坛 以英语提问；如未获解答，可按其他章节指引提交 Bug。 5.3.2 重启后又进入了安装界面\n5.3 安装故障排除 {#_5-3-安装故障排除}\n5.3.1 无法进入安装界面 {#无法进入安装界面}\n5.3.2 重启后又进入了安装界面 {#重启后又进入了安装界面}\n5.3.3 启动时输出若干 ACPI 字样的错误信息 {#启动时输出若干-acpi-字样的错误信息}\n5.3.4 启动时停滞于某项服务 {#启动时停滞于某项服务}\n5.3.4.1 参考文献 {#参考文献}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 5.3 安装故障排除 {#_5-3-安装故障排除}

安装过程中最常见的阻断性问题包括无法进入安装界面、分区表错误与引导丢失。本节逐一给出排查步骤与恢复方法。

## 5.3.1 无法进入安装界面 {#无法进入安装界面}

如果无法进入安装界面，首先区分虚拟机环境与物理机环境，而后分别排查。

如果是虚拟机，请检查虚拟机配置。

如果是物理机，请依次检查如下项目：

- 电脑是否为标准个人计算机？
- 处理器品牌是否为 Intel 或 AMD？
- 是否已关闭 BIOS 中的安全启动（Secure Boot）？
- 镜像是否从 <https://www.freebsd.org> 下载？
- 是否下载了最新版本的 RELEASE 镜像？
- 下载的镜像文件扩展名是否为 `img`（USB 设备）或 `iso`（光盘镜像）？
- 镜像校验（SHA-256）是否通过？
- 下载的镜像是否带有 `amd64`（标准个人计算机）字样？
  - 请确认是 `amd64`（适用于标准 x86 个人计算机）**而非** `arm64`（适用于 ARM 架构设备，如树莓派等嵌入式平台）。
- U 盘是否为扩容盘（伪造容量产品）？
- 是否使用了 Ventoy 工具？
  - 如果使用 Ventoy - 多系统启动 USB 启动盘制作工具 <https://www.ventoy.net/cn/index.html> 无法启动，可尝试改用 Rufus - Create bootable USB drives the easy way <https://rufus.ie/zh/> 刻录。

如果仍出现问题，请先在 FreeBSD 官方论坛 <https://forums.freebsd.org/> 以英语提问；如未获解答，可按其他章节指引提交 Bug。

## 5.3.2 重启后又进入了安装界面 {#重启后又进入了安装界面}

安装完成后重启系统时，可能再次进入安装界面，此时需要检查引导设备。

如果是虚拟机，请手动弹出或断开虚拟 DVD 光驱的自动连接，而后重启。如果是物理机，请拔出 U 盘或弹出安装光盘后重启。

## 5.3.3 启动时输出若干 ACPI 字样的错误信息 {#启动时输出若干-acpi-字样的错误信息}

> **警告**
>
> 某些文章建议关闭 ACPI。该做法在现代硬件上已缺乏技术依据，关闭 ACPI 可能导致系统无法正常启动或功能受限。ACPI 与电源状态管理、设备节能、多处理器支持等功能密切相关，关闭 ACPI 的选项应视为遗留功能。

如果出现 ACPI 错误提示，大多数情况下不影响正常运行。通常可通过更新主板 BIOS 或固件解决。少数情况下可能需要修补 SSDT（Secondary System Description Table，次级系统描述表）和 DSDT（Differentiated System Description Table，差异化系统描述表）。

部分制造商建议仅在必要时升级主板 BIOS/固件。升级过程 **可能** 出现问题（如意外断电），造成 BIOS 固件不完整，导致计算机无法正常工作。

## 5.3.4 启动时停滞于某项服务 {#启动时停滞于某项服务}

旧版本安装时，系统启动可能长时间停留在 sendmail 等服务；需要配置静态 IP 地址时，系统却可能持续尝试 DHCP。

此时可尝试按下 **Ctrl** + **C** 组合键中断该服务，从而继续启动系统。

### 5.3.4.1 参考文献 {#参考文献}

- FreeBSD Project. FreeBSD 14.0-RELEASE Release Notes[EB/OL]. [2026-04-17]. <https://www.freebsd.org/releases/14.0R/relnotes/>. FreeBSD 14.0 起将默认邮件传输代理（MTA）从 sendmail 替换为 dma（Dragonfly Mail Agent），sendmail 不再默认启动，解决了旧版本启动卡顿问题。
