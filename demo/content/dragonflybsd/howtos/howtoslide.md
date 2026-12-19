+++
title = "HAMMER 文件系统时间滑块工具"
template = "page.html"
weight = 70
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/howtoslide.md"
nav_key = "dragonflybsd/howtos/howtoslide"
edit_path = "howtos/howtoslide.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "如何恢复 HAMMER 文件系统上的数据", path = "@/dragonflybsd/howtos/howtorecoverdataonhammerfs.md" }
next = { title = "如何将 VMware 磁盘迁移到 VirtualBox", path = "@/dragonflybsd/howtos/howtomovevmwaredisk.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "HAMMER 文件系统时间滑块工具\nHAMMER 文件系统时间滑块工具 { hammer 文件系统时间滑块工具} 简介 { 简介} 本文演示如何使用 Slider 工具浏览文件历史，以及如何恢复已删除的文件与目录，或撤销删除操作。 安装 Slider { 安装 slider} HAMMER 文件系统时间滑块工具可以从 DPorts 获取，既可以用二进制包安装，也可以从源码构建安装。 软件包 { 软件包} pkg ins slider 建议用二进制软件包，因为 Slider 用 Ada 编写，需要 Ada 编译器——从源码构建这个编译器可能要花相当长的时间。 Ports { ports} 如果要从源码构建，可以先从二进制包安装 Ada 编译器： pkg ins gcc aux 不过这一步是可选的。执行下一条命令时，编译器会自动构建： cd /usr/dports/sysutils/slider ; make install 验证 slider 已安装 { 验证 slider 已安装} rehash ; slider =============================================== HAMMER file system time slider utility 2.02 =============================================== Copyright (C) \nHAMMER 文件系统时间滑块工具 {#hammer-文件系统时间滑块工具}\n简介 {#简介}\n安装 Slider {#安装-slider}\n软件包 {#软件包}\nPorts {#ports}\n验证 slider 已安装 {#验证-slider-已安装}\n常见的失败提示 {#常见的失败提示}\n指定不存在且从未存在的文件 {#指定不存在且从未存在的文件}\n指定存在但没有可用历史版本的文件 {#指定存在但没有可用历史版本的文件}\n指定不包含已删除条目的现有目录 {#指定不包含已删除条目的现有目录}\n浏览现有文件的历史版本 {#浏览现有文件的历史版本}\n获取有效事务列表 {#获取有效事务列表}\n判定为文本文件后查看 {#判定为文本文件后查看}\n查看历史版本之间的差异 {#查看历史版本之间的差异}\n将历史版本恢复到新文件名 {#将历史版本恢复到新文件名}\n将历史版本恢复到当前文件 {#将历史版本恢复到当前文件}\n扫描目录以完整恢复已删除目录 {#扫描目录以完整恢复已删除目录}\n查看已删除目录的内容（仅静态列表） {#查看已删除目录的内容-仅静态列表}\n将完整目录恢复到原始位置 {#将完整目录恢复到原始位置}\n将完整目录恢复到默认位置 {#将完整目录恢复到默认位置}\n将完整目录恢复到指定位置 {#将完整目录恢复到指定位置}\n扫描目录以恢复已删除文件 {#扫描目录以恢复已删除文件}\n从目录扫描查看已删除文件的内容 {#从目录扫描查看已删除文件的内容}\n将文件恢复到原始位置 {#将文件恢复到原始位置}\n将文件恢复到默认位置 {#将文件恢复到默认位置}\n将文件恢复到指定位置 {#将文件恢复到指定位置}\n撤销删除现有目录中的文件（已知文件名） {#撤销删除现有目录中的文件-已知文件名}\n报告 Slider 问题或提供反馈 {#报告-slider-问题或提供反馈}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# HAMMER 文件系统时间滑块工具 {#hammer-文件系统时间滑块工具}

## 简介 {#简介}

本文演示如何使用 Slider 工具浏览文件历史，以及如何恢复已删除的文件与目录，或撤销删除操作。

## 安装 Slider {#安装-slider}

HAMMER 文件系统时间滑块工具可以从 DPorts 获取，既可以用二进制包安装，也可以从源码构建安装。

### 软件包 {#软件包}

    # pkg ins slider

建议用二进制软件包，因为 Slider 用 Ada 编写，需要 Ada 编译器——从源码构建这个编译器可能要花相当长的时间。

### Ports {#ports}

如果要从源码构建，可以先从二进制包安装 Ada 编译器：

    # pkg ins gcc-aux

不过这一步是可选的。执行下一条命令时，编译器会自动构建：

    # cd /usr/dports/sysutils/slider ; make install

### 验证 slider 已安装 {#验证-slider-已安装}

    # rehash ; slider

    ===============================================
      HAMMER file system time slider utility 2.02
    ===============================================
           Copyright (C) 2014 John R. Marino


    Usage: slider file [save-target]
    -or-   slider existing-directory [save-target]

    This tool enables the user to browse through all available versions of the
    given file stored in HAMMER history, view differences between two versions,
    replace the current version with any previous version, restore a deleted file,
    and save any previous or deleted version to a new file.

    If slider is passed the path of an existing directory, the history of that
    directory will be searched for all deleted files and subdirectories that can
    be restored, along with the option to restore them.

## 常见的失败提示 {#常见的失败提示}

### 指定不存在且从未存在的文件 {#指定不存在且从未存在的文件}

    # slider /root/nonexistant-file
    Error: There is no current file with that name, nor is has any trace of a
    deleted version of '/root/nonexistant-file' being found.

如果文件不在 HAMMER 文件系统上，或者 HAMMER 文件系统的历史已经清掉（无论是强制清除，还是按正常计划维护时清除），也可能看到这个错误。

### 指定存在但没有可用历史版本的文件 {#指定存在但没有可用历史版本的文件}

    # slider /var/log/slip.log
    Sorry, this file has no previous version available.

### 指定不包含已删除条目的现有目录 {#指定不包含已删除条目的现有目录}

    # slider /home/marino
    Sorry, no deleted entries were detected in this directory.

Slider 会扫描目录，查找已删除文件或子目录的记录。哪怕一条记录都找不到，也会出现上面这条消息。

## 浏览现有文件的历史版本 {#浏览现有文件的历史版本}

HAMMER 文件系统的默认做法是每天给伪文件系统做一次快照，然后删掉现有快照没有捕获的所有版本。也就是说，可恢复的版本既包括夜间维护之前存在的版本，也包括快照中的版本。常见的情况是：一个频繁编辑的文件有几十个版本，到了第二天，列表却缩到只剩几个版本。

### 获取有效事务列表 {#获取有效事务列表}

如果只想浏览历史版本，只需把现有文件路径作为唯一参数：

    # slider ~/.joe_state

如果找到历史版本，slider 会按列显示，必要时还分页（分页会随控制台大小调整）。

![版本历史](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/file-with-history.03.png "版本历史列表")

注意，这个列表可能比“hammer history”输出的短。因为每个版本都要检查是不是可读的有效 inode。遇到坏事务 ID 并不罕见，程序会替你过滤掉。

### 判定为文本文件后查看 {#判定为文本文件后查看}

Slider 会先扫描现有文件版本，用类似“diff”与“svn”的逻辑判断它是文本文件还是二进制文件。如果判定为文本文件，就允许查看，但会去掉不可打印字符。做法是：用方向键选中想要的时间戳，按“F1”键。文本文件对应的菜单项会高亮显示，二进制文件则呈深灰色、处于禁用状态。

![查看文件文本](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/file-with-history.02.png "查看历史版本内容")

文本文件会显示出来，上下方向键可以翻页。如果文件长度超过相当于一百个 80x22 页，程序只显示前一部分。像 /usr/ports/INDEX-4 这种列数极多的文件，因此只能看到几页。查看完毕按“F4”键。

### 查看历史版本之间的差异 {#查看历史版本之间的差异}

可以查看任意两个版本（当前或历史）之间的差异，其中任一版本都可以充当“原始”或“更改”。当前版本默认充当“原始”文件，以亮白色显示。蓝底显示的版本是“更改”版本，可以用方向键选择其他文件来改变它。按“\>”键显示两者之间的 diff，按“\<”键显示反向 diff。

![查看 diff 文本](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/file-with-history.04.png "查看历史版本之间的差异")

diff 可以像内容一样分页浏览，按“F4”返回版本列表。

如果不想在 diff 视图里包含文件的当前版本，可以把另一个版本指定为“原始”。只需用方向键选择想要的“原始”版本，按“0”（零）键。该版本随即显示为亮白色，接着用方向键指定新的“更改”文件，供 diff 视图使用。

![更改原始版本](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/file-with-history.05.png "指定新原始文件后的列表")

### 将历史版本恢复到新文件名 {#将历史版本恢复到新文件名}

如果 slider 没有收到第二个参数（目标路径），它就把目标路径定为原路径加上“.restored”后缀。这样就可以把历史版本的副本快速保存到一个可预期的位置。只需选中想要的版本，按“F3”键保存。

![保存为 .restored](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/file-with-history.06.png "将历史版本保存到默认位置的确认界面")

界面会显示文件将保存到哪里。要取消，按“F4”键；否则按“F1”保存文件并退出 Slider。在控制台里会看到类似下面的成功界面，但在终端模拟器中，它可能还没来得及显示就消失了。

![保存成功](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/file-with-history.07.png "成功界面")

### 将历史版本恢复到当前文件 {#将历史版本恢复到当前文件}

如果想把指定文件还原为较早版本，只需选择“F2”（保存）选项。界面会给出类似的确认与成功画面，随后 Slider 退出。

## 扫描目录以完整恢复已删除目录 {#扫描目录以完整恢复已删除目录}

只要父目录还在，就可以完整恢复已删除的目录。做法是把父目录名传给 slider，它会扫描该目录中的已删除条目（文件与子目录），找到就显示出来：

    # slider /usr

![扫描目录](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/scan-dir.01.png "已扫描目录中的删除条目")

目录显示为青色，前面带 @@0x 与 16 位十六进制数前缀。文件显示为浅灰色，没有前缀。

要恢复最后已知目录，请用方向键高亮它，然后按“F1”或“Enter”键。

![已删除目录信息](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/scan-dir.02.png "已删除目录信息")

界面会显示相关信息，说明你选中了一个已删除目录，并列出它的时间戳。这个时间应与目录删除的时间一致。此时可以选择查看内容、恢复目录或退出。

### 查看已删除目录的内容（仅静态列表） {#查看已删除目录的内容-仅静态列表}

按“F1”键看看内容：

![已删除目录内容](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/scan-dir.03.png "已删除目录内容")

目录可以分页浏览，但无法浏览其中的文件或子目录，只是一个静态视图。按“F4”返回信息界面。

### 将完整目录恢复到原始位置 {#将完整目录恢复到原始位置}

如果要恢复到原始位置，选择“F2”选项。通过确认界面后，整个目录会恢复到原来的位置。

### 将完整目录恢复到默认位置 {#将完整目录恢复到默认位置}

如果要恢复到默认的“.restored”位置，选择“F3”选项，确认恢复即可。

### 将完整目录恢复到指定位置 {#将完整目录恢复到指定位置}

假设要把这个目录恢复到我的主目录，我会这样执行 slider：

    # slider /usr /home/marino/old-ports.backup

然后选中“ports.old”目录，按“F3”按钮。此时的确认界面如下：

![恢复位置确认](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/scan-dir.04.png "指定恢复位置的确认")

此时选择“F1”完成恢复，或“F4”返回上一界面。

## 扫描目录以恢复已删除文件 {#扫描目录以恢复已删除文件}

如果你确切知道要恢复的文件名，直接输入即可。但如果不知道文件名、不确定拼写，或者干脆忘了目录里有什么，那就扫描父目录看看：

    # slider /usr/ports/lang

![含已删除文件的扫描目录](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/scan-dir.05.png "含已删除文件与子目录的目录扫描")

好了，这个目录里既有子目录，也有一个文件。

### 从目录扫描查看已删除文件的内容 {#从目录扫描查看已删除文件的内容}

如果已删除文件是文本文件，查看内容很容易。按“F1”或“Enter”选择该文件……

![已删除文件信息](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/scan-dir.06.png "已删除文件信息")

……你会看到所选对象是个文件、它是什么时候删除的，以及它能否查看。如果是二进制文件，只能退出或恢复它。如果是文本文件，就可以查看！

![查看已删除文件](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/scan-dir.07.png "从目录扫描查看已删除文件的示例")

和之前一样，文本文件可以分页查看，按“F4”从视图返回。

### 将文件恢复到原始位置 {#将文件恢复到原始位置}

在信息界面选择“F2”，再用“F1”确认，就能把已删除文件的最后版本恢复到原始位置。

### 将文件恢复到默认位置 {#将文件恢复到默认位置}

如果只给 Slider 传了一个参数，选择“F3”，采用默认的“.restored”位置，再按“F1”确认。

### 将文件恢复到指定位置 {#将文件恢复到指定位置}

用两个参数调用 slider，第一个是父目录路径，第二个是文件恢复的目标路径。然后从列表中选择文件，按“F3”键，再用“F1”键确认。

## 撤销删除现有目录中的文件（已知文件名） {#撤销删除现有目录中的文件-已知文件名}

如果知道已删除文件的完整路径，可以直接传给 Slider：

    # ls -al /usr/local/etc/col*
    ls: No match.
    # slider /usr/local/etc/colord.conf

如果 Slider 认为能恢复该文件，你会看到类似界面：

![找到已删除文件](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/deleted.01.png "Slider 确认存在该名称文件的历史")

和之前一样，这里只考虑一个版本，即最后已知的版本。你可以恢复它，也可以离开。最简单的做法是按“F2”，把文件恢复到原来的位置：

选择“F2”（保存）时，Slider 甚至不会要求确认，直接动手！选择“F3”时，会出现确认界面，具体内容取决于有没有指定目标路径。

![已撤销删除的文件](../../assets/external/leaf.dragonflybsd.org/_marino/slider-img/deleted.02.png "Slider 无需确认即撤销删除文件")

成功了！

    # ls -al /usr/local/etc/col*
    -rw-r--r--  1 root  wheel  1330 Jan 16 17:25 /usr/local/etc/colord.conf

## 报告 Slider 问题或提供反馈 {#报告-slider-问题或提供反馈}

报告 slider 问题、缺陷或提供反馈，最好去 https://github.com/jrmarino/Slider/issues

也可以发到 DragonFly 邮件列表、DPorts issues 或 DragonFly 缺陷跟踪器，但效果差一些。

享受 Slider 吧！
