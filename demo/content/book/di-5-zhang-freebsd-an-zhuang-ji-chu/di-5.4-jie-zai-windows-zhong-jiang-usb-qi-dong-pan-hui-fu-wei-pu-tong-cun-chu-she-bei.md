+++
title = "5.4 在 Windows 中将 USB 启动盘恢复为普通存储设备"
template = "page.html"
weight = 31
date = 2026-06-26T21:06:08+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.4-jie-zai-windows-zhong-jiang-usb-qi-dong-pan-hui-fu-wei-pu-tong-cun-chu-she-bei.md"
nav_key = "book/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.4-jie-zai-windows-zhong-jiang-usb-qi-dong-pan-hui-fu-wei-pu-tong-cun-chu-she-bei"
edit_path = "di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.4-jie-zai-windows-zhong-jiang-usb-qi-dong-pan-hui-fu-wei-pu-tong-cun-chu-she-bei.md"
updated = "2026-06-26T21:06:08+08:00"
prev = { title = "5.3 安装故障排除", path = "@/book/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.3-jie-an-zhuang-gu-zhang-pai-chu.md" }
next = { title = "6.1 使用 VMware Workstation Pro 安装 FreeBSD", path = "@/book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.1-jie-shi-yong-vmware-workstation-pro-an-zhuang-freebsd.md" }
font_preload = [5, 6, 7, 8, 9, 11, 13, 27, 28, 29, 30, 31, 257]
critical_text = "5.4 在 Windows 中将 USB 启动盘恢复为普通存储设备\n5.4 在 Windows 中将 USB 启动盘恢复为普通存储设备 { 5 4 在 windows 中将 usb 启动盘恢复为普通存储设备} USB 存储介质用作系统安装介质后，其分区表结构可能发生变化，导致操作系统无法完全识别其可用存储空间。 以下提供三种 Windows 环境下恢复 USB 存储介质的方法。 警告 本节所述操作具有高风险性，可能会损坏部分或全部数据。除非已明确可接受的最坏结果、做好完整可验证的备份、并有可用的回滚方案，否则请勿执行。 如果无法自行解决，可寻求专业技术服务。 使用 Rufus、Win32DiskImager 等软件制作 U 盘启动盘用于安装系统后，用户可能会发现 U 盘的可见容量仅有约 30–100 MB（即 EFI 系统分区，具体大小因镜像而异）。 该 U 盘容量为 64 GB。 5.4.1 使用 DiskGenius 恢复 U 盘启动盘 { 使用 diskgenius 恢复 u 盘启动盘} 首先介绍使用 DiskGenius 恢复 U 盘的方法。DiskGenius 是一款磁盘管理工具，其官网为 。该软件的免费版本可满足本节所述操作的需要。 5.4.1.1 下载 DiskGenius { 下载 diskgenius} 首先需要下载 DiskGenius 软件。下载时，大多数用户应选择 DiskGenius. DiskGenius 下载页面[EB\n5.4 在 Windows 中将 USB 启动盘恢复为普通存储设备 {#_5-4-在-windows-中将-usb-启动盘恢复为普通存储设备}\n5.4.1 使用 DiskGenius 恢复 U 盘启动盘 {#使用-diskgenius-恢复-u-盘启动盘}\n5.4.1.1 下载 DiskGenius {#下载-diskgenius}\n5.4.1.2 启动 DiskGenius {#启动-diskgenius}\n5.4.1.3 判断哪个是 U 盘 {#判断哪个是-u-盘}\n5.4.1.4 恢复 U 盘 {#恢复-u-盘}\n5.4.2 使用傲梅分区助手恢复 U 盘启动盘 {#使用傲梅分区助手恢复-u-盘启动盘}\n5.4.2.1 下载并安装傲梅分区助手 {#下载并安装傲梅分区助手}\n5.4.2.2 判断 U 盘设备 {#判断-u-盘设备}\n5.4.2.3 还原 U 盘启动盘 {#还原-u-盘启动盘}\n5.4.2.3.1 删除所有分区 {#删除所有分区}\n5.4.2.3.2 创建新分区 {#创建新分区}\n5.4.3 通过命令 diskpart 恢复 {#通过命令-diskpart-恢复}\n5.4.3.1 MBR 分区表 {#mbr-分区表}\n5.4.3.2 GPT 分区表 {#gpt-分区表}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 5.4 在 Windows 中将 USB 启动盘恢复为普通存储设备 {#_5-4-在-windows-中将-usb-启动盘恢复为普通存储设备}

USB 存储介质用作系统安装介质后，其分区表结构可能发生变化，导致操作系统无法完全识别其可用存储空间。

以下提供三种 Windows 环境下恢复 USB 存储介质的方法。

> **警告**
>
> 本节所述操作具有高风险性，可能会损坏部分或全部数据。除非已明确可接受的最坏结果、做好完整可验证的备份、并有可用的回滚方案，否则请勿执行。
>
> 如果无法自行解决，可寻求专业技术服务。

使用 Rufus、Win32DiskImager 等软件制作 U 盘启动盘用于安装系统后，用户可能会发现 U 盘的可见容量仅有约 30–100 MB（即 EFI 系统分区，具体大小因镜像而异）。

![使用 Rufus 制作的 U 盘启动盘](../../assets/usb-efi-boot-disk.png)

该 U 盘容量为 64 GB。

## 5.4.1 使用 DiskGenius 恢复 U 盘启动盘 {#使用-diskgenius-恢复-u-盘启动盘}

首先介绍使用 DiskGenius 恢复 U 盘的方法。DiskGenius 是一款磁盘管理工具，其官网为 <https://www.diskgenius.cn/>。该软件的免费版本可满足本节所述操作的需要。

### 5.4.1.1 下载 DiskGenius {#下载-diskgenius}

首先需要下载 DiskGenius 软件。下载时，大多数用户应选择 DiskGenius. DiskGenius 下载页面[EB/OL]. [2026-03-25]. <https://www.diskgenius.cn/download.php>，该页面提供 DiskGenius 软件各版本下载链接。

下载后，将得到一个 ZIP 压缩包。

![下载的 DiskGenius](../../assets/diskgenius-1.png)

在桌面新建文件夹 `1`（路径为 **C:\Users\用户名\Desktop\1**），将压缩包内所有文件解压至该文件夹。

相关文件结构：

```powershell,label=powershell
C:\Users\用户名\
└── Desktop\
    └── 1\
        └── DiskGenius\
            └── DiskGenius.exe # DiskGenius 可执行文件
```

![下载的 DiskGenius](../../assets/diskgenius-2.png)

解压后的文件应如下图所示：

![验证 DiskGenius 解压结果](../../assets/diskgenius-3.png)

### 5.4.1.2 启动 DiskGenius {#启动-diskgenius}

下载并解压完成后，启动 DiskGenius。只需找到并运行解压后的可执行文件。

启动 DiskGenius 时，双击 `DiskGenius.exe`（路径如 **C:\Users\用户名\Desktop\1\DiskGenius\DiskGenius.exe**，具体路径因解压位置而异）。

![DiskGenius](../../assets/diskgenius-4.png)

同意许可证：

![DiskGenius](../../assets/diskgenius-5.png)

### 5.4.1.3 判断哪个是 U 盘 {#判断哪个是-u-盘}

启动 DiskGenius 后，需要先判断哪个设备是目标 U 盘。

判断哪个是目标 U 盘，通常可根据 U 盘容量判断。如果不确定 U 盘容量，可查询购买记录或取下 U 盘查看其外壳上标注的容量。

- 通过容量判断：64 GB 的 U 盘在 Windows/Linux 中通常显示为约 57–59.6 GB（因操作系统使用二进制单位 GiB 但标注为 GB，64×10⁹÷1024³≈59.6，实际显示还受文件系统开销影响），在 macOS 中显示为 64 GB（macOS 使用十进制单位）；
- 通过盘符判断：在下图中，可通过“EFISYS(E:)”来判断（E 盘），此为使用 Rufus 制作的 U 盘启动盘；
- 通过 DiskGenius 显示的接口判断：顶部显示的“硬盘 1 接口:USB”标识表明这是 USB 设备，即目标 U 盘。

![DiskGenius](../../assets/diskgenius-6.png)

### 5.4.1.4 恢复 U 盘 {#恢复-u-盘}

确定目标 U 盘后，开始恢复操作。首先删除 U 盘上的所有现有分区。

确认目标 U 盘后，右键单击该 U 盘，选择“删除所有分区”：

![DiskGenius](../../assets/diskgenius-7.png)

确认后选择“是”。

![DiskGenius](../../assets/diskgenius-8.png)

删除后的 U 盘状态：

![DiskGenius](../../assets/diskgenius-9.png)

右键单击空白区域，选择“建立新分区”。

![DiskGenius](../../assets/diskgenius-10.png)

参数设置如下：文件系统选择 `exFAT`（通用性好，主流操作系统均支持读写，且不受单文件 4 GB 大小限制），勾选“对齐到下列扇区数的整数倍”，并选择“4096 扇区”（实现 4K 对齐）。

![DiskGenius](../../assets/diskgenius-11.png)

点击左上角的“保存更改”按钮。

![DiskGenius](../../assets/diskgenius-12.png)

确认后选择“是”。

![DiskGenius](../../assets/diskgenius-13.png)

确认后选择“是”。

![DiskGenius](../../assets/diskgenius-14.png)

最后结果：

![DiskGenius](../../assets/diskgenius-15.png)

打开资源管理器：

![DiskGenius](../../assets/diskgenius-16.png)

恢复完成。

## 5.4.2 使用傲梅分区助手恢复 U 盘启动盘 {#使用傲梅分区助手恢复-u-盘启动盘}

除了 DiskGenius 外，还可以使用傲梅分区助手来恢复 U 盘。使用方法与前述 DiskGenius 方法基本相同。

### 5.4.2.1 下载并安装傲梅分区助手 {#下载并安装傲梅分区助手}

首先需要下载傲梅分区助手软件。

傲梅分区助手官网：<https://www.disktool.cn/>，该网站为傲梅分区助手官方网站。

点击 AOMEI Technology. 傲梅分区助手下载页面[EB/OL]. [2026-03-25]. <https://www.disktool.cn/download.html>，该页面提供傲梅分区助手各版本下载链接，推荐下载“绿色版”（免安装，可直接运行）。在解压目录中找到“PartAssist.exe”（可执行文件名称可能略有不同），右键单击并选择“打开”。

![傲梅分区助手](../../assets/aomei-partition-1.png)

> **技巧**
>
> 专业版会提示需要授权码，输入“1122”即可。参见 AOMEI Technology. 傲梅分区助手常见问题解答[EB/OL]. [2026-03-25]. <https://www.disktool.cn/faq/partition-assistant.html>，该页面提供傲梅分区助手使用常见问题解答，“分区助手使用码：1122”。
>
> ![傲梅分区助手专业版使用码](../../assets/aomei-partition-2.png)

### 5.4.2.2 判断 U 盘设备 {#判断-u-盘设备}

启动傲梅分区助手后，首先判断哪个设备是目标 U 盘。

可通过以下信息判断设备是否为 U 盘（如果界面显示不全，可使用鼠标滚轮向下滚动）：

![傲梅分区助手](../../assets/aomei-partition-3.png)

打开“属性与健康”：

![傲梅分区助手](../../assets/aomei-partition-4.png)

观察接口：

![傲梅分区助手](../../assets/aomei-partition-5.png)

### 5.4.2.3 还原 U 盘启动盘 {#还原-u-盘启动盘}

确定目标 U 盘后，开始还原操作：首先删除所有分区，随后创建新的分区。

#### 5.4.2.3.1 删除所有分区 {#删除所有分区}

首先需要删除 U 盘上的所有分区。

选中 U 盘设备，右键单击“删除所有分区”。

![傲梅分区助手](../../assets/aomei-partition-6.png)

在确认对话框中点击“确定”，以执行“删除所有分区”操作。

![傲梅分区助手](../../assets/aomei-partition-7.png)

操作后界面如下图所示。点击左上角的“提交”按钮以确认并应用上述修改。

![傲梅分区助手](../../assets/aomei-partition-8.png)

点击“执行”。

![傲梅分区助手](../../assets/aomei-partition-9.png)

确认。

![傲梅分区助手](../../assets/aomei-partition-9-1.png)

分区删除完毕。

![傲梅分区助手](../../assets/aomei-partition-10.png)

#### 5.4.2.3.2 创建新分区 {#创建新分区}

删除所有分区后，需要为 U 盘创建新的分区。

点击底部的 U 盘，右键单击，选择“创建分区”。

![傲梅分区助手](../../assets/aomei-partition-11.png)

将文件系统设置为“exFAT”，随后点击“确定”按钮。

![傲梅分区助手](../../assets/aomei-partition-12.png)

随后点击左上角的“提交”。

![傲梅分区助手](../../assets/aomei-partition-13.png)

在随后弹出的确认窗口中：

![傲梅分区助手](../../assets/aomei-partition-14.png)

执行：

![傲梅分区助手](../../assets/aomei-partition-15.png)

此时，软件已为 U 盘自动分配了盘符 E。

![傲梅分区助手](../../assets/aomei-partition-16.png)

## 5.4.3 通过命令 diskpart 恢复 {#通过命令-diskpart-恢复}

除了图形界面工具外，还可以使用 Windows 自带的命令行工具 diskpart 来恢复 U 盘。使用命令行工具恢复 U 盘，首先需要以管理员身份打开 PowerShell，随后根据 U 盘分区表类型选择相应的操作步骤。

MBR（Master Boot Record，主引导记录）和 GPT（GUID Partition Table，全局唯一标识符分区表）是两种常见的磁盘分区表格式，对比如下：

| 特性 | MBR | GPT |
| ---- | --- | --- |
| 全称 | Master Boot Record（主引导记录） | GUID Partition Table（全局唯一标识符分区表） |
| 适用场景 | 老式计算机 | 现代计算机 |
| 最大磁盘容量 | 2 TB | 9.4 ZB |
| 最大分区数 | 4 个主分区 | 128 个（Windows） |
| 引导方式 | BIOS/Legacy | UEFI |

两种分区表在磁盘上的存储结构对比如下：

![分区表结构比较](../../assets/gpt-mbr-diff.png)

打开 PowerShell：右键单击 Windows 图标，选择“Windows PowerShell（管理员）”。

### 5.4.3.1 MBR 分区表 {#mbr-分区表}

首先介绍 MBR 分区表的 U 盘恢复方法。

```powershell,label=powershell
PS C:\WINDOWS\system32> diskpart # 进入 diskpart

Microsoft DiskPart 版本 10.0.26100.1150

Copyright (C) Microsoft Corporation.
在计算机上: DESKTOP-M5P610N

DISKPART> list disk # 列出所有磁盘。磁盘 1 无 GPT 标识，表明其采用 MBR 分区表

  磁盘 ###  状态           大小     可用     Dyn  GPT
  --------  -------------  -------  -------  ---  ---
  磁盘 0    联机              931 GB    41 MB        *
  磁盘 1    联机               57 GB  5120 KB

DISKPART> sel disk 1 # 选中磁盘 1

磁盘 1 现在是所选磁盘。

DISKPART> clean # 清除磁盘 1 所有分区

DiskPart 成功地清除了磁盘。

DISKPART> cre part pri # 在磁盘 1 创建主分区

DiskPart 成功地创建了指定分区。

DISKPART> list part # 列出磁盘 1 的所有主分区

  分区 ###       类型              大小     偏移量
  -------------  ----------------  -------  -------
* 分区      1    主要                  57 GB  1024 KB

DISKPART> sel part 1 # 选中主分区 1

分区 1 现在是所选分区。

DISKPART> format fs=exfat quick # 快速将所选分区格式化为 exFAT 文件系统

  100 百分比已完成

DiskPart 成功格式化该卷。

DISKPART> active # 设置主分区 1 为活动分区

DiskPart 将当前分区标为活动。

DISKPART> ass letter=E # 挂载到 E 盘，也可以将 U 盘移除后再插入

DiskPart 成功地分配了驱动器号或装载点。
```

### 5.4.3.2 GPT 分区表 {#gpt-分区表}

```powershell,label=powershell
PS C:\WINDOWS\system32> diskpart

Microsoft DiskPart 版本 10.0.26100.1150

Copyright (C) Microsoft Corporation.
在计算机上: DESKTOP-M5P610N

DISKPART> list disk # 列出磁盘

  磁盘 ###  状态           大小     可用     Dyn  Gpt
  --------  -------------  -------  -------  ---  ---
  磁盘 0    联机              931 GB    41 MB        *
  磁盘 1    联机               57 GB      0 B

DISKPART> sel disk 1 # 选中磁盘 1

磁盘 1 现在是所选磁盘。

DISKPART> list disk # 当前选中的磁盘前会有标记 *

  磁盘 ###  状态           大小     可用     Dyn  Gpt
  --------  -------------  -------  -------  ---  ---
  磁盘 0    联机              931 GB    41 MB        *
* 磁盘 1    联机               57 GB      0 B

DISKPART> clean # 清空磁盘

DiskPart 成功地清除了磁盘。

DISKPART> convert gpt # 将所选磁盘转换为 GPT 分区表格式

DiskPart 已将所选磁盘成功地转更换为 GPT 格式。

DISKPART> list disk # 列出所有磁盘

  磁盘 ###  状态           大小     可用     Dyn  Gpt
  --------  -------------  -------  -------  ---  ---
  磁盘 0    联机              931 GB    41 MB        *
* 磁盘 1    联机               57 GB    57 GB        *

DISKPART> cre part pri # 创建主分区

DiskPart 成功地创建了指定分区。

DISKPART> list part # 列出磁盘 1 的所有分区

  分区 ###       类型              大小     偏移量
  -------------  ----------------  -------  -------
* 分区      1    主要                  57 GB  1024 KB

DISKPART> format fs=exfat quick # 快速将所选分区格式化为 exFAT 文件系统

  100 百分比已完成

DiskPart 成功格式化该卷。

DISKPART> ass letter=E # 将 U 盘分配到 E 盘符

DiskPart 成功地分配了驱动器号或装载点。
```
