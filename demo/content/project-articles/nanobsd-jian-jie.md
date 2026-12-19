+++
title = "NanoBSD 简介"
template = "page.html"
weight = 25
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/nanobsd-jian-jie.md"
nav_key = "project-articles/nanobsd-jian-jie"
edit_path = "nanobsd-jian-jie.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "对 FreeBSD 中 IPsec 功能的独立验证", path = "@/project-articles/dui-freebsd-zhong-ipsec-gong-neng-de-du-li-yan-zheng.md" }
next = { title = "LDAP 身份验证", path = "@/project-articles/ldap-shen-fen-yan-zheng.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "NanoBSD 简介\nNanoBSD 简介 { nanobsd 简介} 原文：Introduction to NanoBSD 摘要 { 摘要} 本文介绍 NanoBSD 工具。借助它，可以为嵌入式应用创建 FreeBSD 系统映像，适用于 U 盘、存储卡或其他大容量存储介质。 1. NanoBSD 介绍 { 1 nanobsd 介绍} NanoBSD 是 Poul Henning Kamp 开发的工具，目前由 Warner Losh 维护。它为嵌入式应用创建 FreeBSD 系统映像，适用于 U 盘、存储卡或其他大容量存储介质。 你可以用它构建专门的安装映像，这类映像旨在便于安装与维护通常称为“计算机家电”的系统。计算机家电把硬件与软件捆绑在产品中，也就是说所有应用都是预装的。把家电设备接入现有网络，它就能（几乎）立即开始工作。 NanoBSD 的特点包括： Ports 与包的工作方式和 FreeBSD 相同：每个应用都能像在 FreeBSD 中那样安装并用于 NanoBSD 映像。 功能不缺失：凡是 FreeBSD 能做的事，NanoBSD 也能做，除非在创建映像时明确移除了某项或某几项功能。 运行时一切只读：拔掉电源插头是安全的。系统非正常关机后无需运行 fsck(8)。 易于构建与定制：只需一个 shell 脚本和一个配置文件，就能构建出满足任意一组要求的精简定制映像。 2. NanoBSD 使用\nNanoBSD 简介 {#nanobsd-简介}\n摘要 {#摘要}\n1. NanoBSD 介绍 {#_1-nanobsd-介绍}\n2. NanoBSD 使用指南 {#_2-nanobsd-使用指南}\n2.1. NanoBSD 的设计 {#_2-1-nanobsd-的设计}\nvi /etc/resolv.conf\nmount /cfg\ncp /etc/resolv.conf /cfg\numount /cfg\n2.2. 构建 NanoBSD 映像 {#_2-2-构建-nanobsd-映像}\ngit clone https://git.FreeBSD.org/src.git /usr/src\ncd /usr/src/tools/tools/nanobsd\nsh nanobsd.sh\ncd /usr/obj/nanobsd.full\ndd if=_.disk.full of=/dev/da0 bs=64k\n2.2.1. 构建 NanoBSD 映像时的选项 {#_2-2-1-构建-nanobsd-映像时的选项}\n2.2.2. 完整的映像构建过程 {#_2-2-2-完整的映像构建过程}\n2.3. 定制 NanoBSD 映像 {#_2-3-定制-nanobsd-映像}\nsh nanobsd.sh -c myconf.nano\n2.3.1. 配置选项 {#_2-3-1-配置选项}\n2.3.1.1. 常规定制 {#_2-3-1-1-常规定制}\n2.3.1.2. 启动选项 {#_2-3-1-2-启动选项}\n2.3.1.3. 创建磁盘映像 {#_2-3-1-3-创建磁盘映像}\n2.3.2. 自定义函数 {#_2-3-2-自定义函数}\n2.3.3. 添加软件包 {#_2-3-3-添加软件包}\n2.3.4. 配置文件示例 {#_2-3-4-配置文件示例}\n2.4. 更新 NanoBSD {#_2-4-更新-nanobsd}\n2.4.1. 使用 [ftp(1)](https://man.freebsd.org/cgi/man.cgi?query=ftp&sektion=1&format=html) {#_2-4-1-使用-ftp-1}\nftp myhost\n2.4.2. 使用 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) {#_2-4-2-使用-ssh-1}\nssh myhost cat _.disk.image.gz | zcat | sh updatep1\n2.4.3. 使用 [nc(1)](https://man.freebsd.org/cgi/man.cgi?query=nc&sektion=1&format=html) {#_2-4-3-使用-nc-1}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# NanoBSD 简介 {#nanobsd-简介}

- 原文：[Introduction to NanoBSD](https://docs.freebsd.org/en/articles/nanobsd/)

## 摘要 {#摘要}

本文介绍 NanoBSD 工具。借助它，可以为嵌入式应用创建 FreeBSD 系统映像，适用于 U 盘、存储卡或其他大容量存储介质。

## 1. NanoBSD 介绍 {#_1-nanobsd-介绍}

NanoBSD 是 Poul-Henning Kamp 开发的工具，目前由 Warner Losh 维护。它为嵌入式应用创建 FreeBSD 系统映像，适用于 U 盘、存储卡或其他大容量存储介质。

你可以用它构建专门的安装映像，这类映像旨在便于安装与维护通常称为“计算机家电”的系统。计算机家电把硬件与软件捆绑在产品中，也就是说所有应用都是预装的。把家电设备接入现有网络，它就能（几乎）立即开始工作。

NanoBSD 的特点包括：

- Ports 与包的工作方式和 FreeBSD 相同：每个应用都能像在 FreeBSD 中那样安装并用于 NanoBSD 映像。
- 功能不缺失：凡是 FreeBSD 能做的事，NanoBSD 也能做，除非在创建映像时明确移除了某项或某几项功能。
- 运行时一切只读：拔掉电源插头是安全的。系统非正常关机后无需运行 [fsck(8)](https://man.freebsd.org/cgi/man.cgi?query=fsck&sektion=8&format=html)。
- 易于构建与定制：只需一个 shell 脚本和一个配置文件，就能构建出满足任意一组要求的精简定制映像。

## 2. NanoBSD 使用指南 {#_2-nanobsd-使用指南}

### 2.1. NanoBSD 的设计 {#_2-1-nanobsd-的设计}

映像位于介质上之后，就可以启动 NanoBSD。大容量存储介质默认分为三部分：

- 两个映像分区：`code#1` 与 `code#2`。
- 配置文件分区，可在运行时挂载到 **/cfg** 目录下。

这些分区通常以只读方式挂载。

**/etc** 与 **/var** 目录是 [md(4)](https://man.freebsd.org/cgi/man.cgi?query=md&sektion=4&format=html)（malloc）磁盘。

配置文件分区保存在 **/cfg** 目录下，其中存放 **/etc** 目录的文件。系统启动后，该分区会被短暂地以只读方式挂载，因此若希望改动在系统重启后仍然保留，必须把修改过的文件从 **/etc** 复制回 **/cfg** 目录。

**示例 1. 让 /etc/resolv.conf 的改动持久保留**

```sh,label=sh
# vi /etc/resolv.conf
[...]
# mount /cfg
# cp /etc/resolv.conf /cfg
# umount /cfg
```

> **注意**
>
>包含 **/cfg** 的分区只应在启动时以及覆盖配置文件时挂载。
>
>让 **/cfg** 始终处于挂载状态并非好主意，尤其当 NanoBSD 系统运行在可能因分区被大量写入而受损的大容量存储介质上时（例如文件系统同步器把数据刷写到系统磁盘时）。

### 2.2. 构建 NanoBSD 映像 {#_2-2-构建-nanobsd-映像}

构建 NanoBSD 需要 FreeBSD 源代码。获取源代码：

```sh,label=sh
# git clone https://git.FreeBSD.org/src.git /usr/src
```

更多细节请按照[这里](https://docs.freebsd.org/en/books/handbook/cutting-edge/#updating-src-obtaining-src)的步骤操作。

NanoBSD 映像由简单的 **nanobsd.sh** shell 脚本构建，该脚本位于 **/usr/src/tools/tools/nanobsd** 目录中。脚本生成的映像可用 [dd(1)](https://man.freebsd.org/cgi/man.cgi?query=dd&sektion=1&format=html) 工具复制到存储介质上。

构建 NanoBSD 映像所需的命令如下：

```sh,label=sh
# cd /usr/src/tools/tools/nanobsd
# sh nanobsd.sh
# cd /usr/obj/nanobsd.full
# dd if=_.disk.full of=/dev/da0 bs=64k
```

- `cd /usr/src/tools/tools/nanobsd`：切换到 NanoBSD 构建脚本所在的基础目录。
- `sh nanobsd.sh`：启动构建过程。
- `cd /usr/obj/nanobsd.full`：切换到构建好的映像所在的目录。
- `dd if=_.disk.full of=/dev/da0 bs=64k`：把 NanoBSD 安装到存储介质上。

#### 2.2.1. 构建 NanoBSD 映像时的选项 {#_2-2-1-构建-nanobsd-映像时的选项}

构建 NanoBSD 映像时，可以在命令行上向 **nanobsd.sh** 传递若干构建选项。这些选项可能对构建过程产生显著影响。

部分选项用于控制输出的详细程度：

- `-h`：打印帮助摘要页面。
- `-q`：减少输出。
- `-v`：输出更详细。

另一些选项可用于限制构建过程。有时不必从源代码重新构建全部内容，尤其是在映像已经构建、而改动很小的情况下。

- `-k`：不构建内核。
- `-w`：不构建 world。
- `-b`：内核与 world 都不构建。
- `-i`：完全不构建磁盘映像。由于不会创建文件，也就无法用 [dd(1)](https://man.freebsd.org/cgi/man.cgi?query=dd&sektion=1&format=html) 把它写入存储介质。
- `-f`：不构建第一个分区的磁盘映像（升级时很有用）。
- `-p`：不准备映像。跳过定制脚本与早期定制脚本，这些脚本用于从 world、内核或包对映像做增量细化。
- `-n`：向 `buildworld`、`buildkernel` 添加 `-DNO_CLEAN`。此外，上一次运行中已经构建的全部文件都会保留。

配置文件可用于按需调整任意多的元素。用 `-c` 加载配置文件。

最后几个选项是：

- `-K`：不安装内核。没有内核的磁盘映像无法完成正常的启动流程。
- `-W`：不安装 world。
- `-B`：内核与 world 都不安装。
- `-I`：从已有的构建或安装结果生成磁盘映像。不构建也不安装内核、world 与 etc 配置文件，只创建磁盘映像。

#### 2.2.2. 完整的映像构建过程 {#_2-2-2-完整的映像构建过程}

完整的映像构建过程要经过许多步骤。实际执行的步骤取决于启动脚本时选定的选项。假设脚本不带任何特定选项运行，过程如下。

1. `run_early_customize`：执行所提供配置文件中定义的命令。
2. `clean_build`：删除先前构建的文件，以此清理构建环境。
3. `make_conf_build`：根据 `CONF_WORLD` 与 `CONF_BUILD` 变量组装 **make.conf**。
4. `build_world`：构建 world。
5. `build_kernel`：构建内核文件。
6. `clean_world`：清理目标目录。
7. `make_conf_install`：根据 `CONF_WORLD` 与 `CONF_INSTALL` 变量组装 **make.conf**。
8. `install_world`：安装 `buildworld` 期间构建的全部文件。
9. `install_etc`：依据 `make distribution` 命令，把必需的文件安装到 **/etc** 目录。
10. `setup_nanobsd_etc`：NanoBSD 专用的首次配置在此阶段进行。创建 **/etc/diskless**，并把根文件系统定义为只读。
11. `install_kernel`：安装内核与模块文件。
12. `run_customize`：调用用户定义的所有定制例程。
13. `setup_nanobsd`：建立特殊的配置目录布局。**/usr/local/etc** 被移到 **/etc/local**，并从 **/etc/local** 反向创建一条指向 **/usr/local/etc** 的符号链接。
14. `prune_usr`：删除 **/usr** 中的空目录。
15. `run_late_customize`：此时可以运行最后的自定义脚本。
16. `fixup_before_diskimage`：把安装的所有文件列入 metalog。
17. `create_diskimage`：依据提供的磁盘几何参数创建实际的磁盘映像。
18. `last_orders`：目前不做任何事。

### 2.3. 定制 NanoBSD 映像 {#_2-3-定制-nanobsd-映像}

这大概是 NanoBSD 最重要也最有趣的功能。用 NanoBSD 开发时，你大部分时间也会花在这上面。

执行下面的命令，会让 **nanobsd.sh** 从当前目录的 **myconf.nano** 读取配置：

```sh,label=sh
# sh nanobsd.sh -c myconf.nano
```

定制有两种方式：

- 配置选项
- 自定义函数

#### 2.3.1. 配置选项 {#_2-3-1-配置选项}

借助配置设置，你既能配置传给 NanoBSD 构建过程中 `buildworld` 与 `installworld` 两个阶段的选项，也能配置传给 NanoBSD 主构建过程的内部选项。通过这些选项可以裁剪系统，使其小到能装进 64MB 空间。你还能用它进一步精简 FreeBSD，直至只剩内核和用户空间里的两三个文件。

配置文件由若干配置选项组成，这些选项会覆盖默认值。最重要的指令有：

- `NANO_NAME`：构建名称（用于构造工作目录名）。
- `NANO_SRC`：用于构建映像的源代码树路径。
- `NANO_KERNEL`：用于构建内核的内核配置文件名称。
- `CONF_BUILD`：传给构建 `buildworld` 阶段的选项。
- `CONF_INSTALL`：传给构建 `installworld` 阶段的选项。
- `CONF_WORLD`：同时传给 `buildworld` 与 `installworld` 阶段的选项。
- `FlashDevice`：定义使用的介质类型。详情参见 **FlashDevice.sub**。

视所需的 NanoBSD 类型，还有许多其他可能相关的配置选项。

##### 2.3.1.1. 常规定制 {#_2-3-1-1-常规定制}

按设计，有三个阶段可以影响构建过程，只需在所提供配置文件中设置相应的变量：

- `run_early_customize`：在任何其他操作发生之前。
- `run_customize`：所有标准文件布置完毕之后。
- `run_late_customize`：过程的最末尾，就在实际构建 NanoBSD 映像之前。

要在其中任一步骤定制 NanoBSD 映像，最好给对应的变量赋一个具体的值。

`NANO_EARLY_CUSTOMIZE` 变量在构建过程的第一步使用。目前还没有说明该变量能做什么的示例，但将来可能会有所改变。

`NANO_CUSTOMIZE` 变量在内核、world 与 etc 配置文件安装完毕、且 etc 文件已按 NanoBSD 安装的要求布置好之后使用。因此，这正是构建过程中调整配置选项和添加包的合适步骤，如 `cust_nobeastie` 示例所示。

`NANO_LATE_CUSTOMIZE` 变量在创建磁盘映像之前使用，因此这是改动任何内容的最后时机。要记住，`setup_nanobsd` 例程此时已经执行，**etc**、**conf** 与 **cfg** 目录及其子目录也已改动，所以此刻不宜再改这些目录。此时能做的是添加或删除特定文件。

##### 2.3.1.2. 启动选项 {#_2-3-1-2-启动选项}

还有一些变量可以改变 NanoBSD 映像的启动方式。有两个选项会传给 [boot0cfg(8)](https://man.freebsd.org/cgi/man.cgi?query=boot0cfg&sektion=8&format=html)，用于初始化磁盘映像的引导扇区：

- `NANO_BOOT0CFG`
- `NANO_BOOTLOADER`

用 `NANO_BOOTLOADER` 可以选择引导加载程序文件。最常见的选项是在 **boot0sio** 与 **boot0** 之间选择，取决于家电设备是否有串口。最好避免另行指定其他引导加载程序，不过这样做是可行的。若要这么做，最好先查阅 [FreeBSD Handbook](https://docs.freebsd.org/en/books/handbook/boot/) 中关于启动过程的章节。

用 `NANO_BOOT0CFG` 可以调整启动过程，例如选定 NanoBSD 映像实际从哪个分区启动。修改该变量的默认值之前，最好先查阅 [boot0cfg(8)](https://man.freebsd.org/cgi/man.cgi?query=boot0cfg&sektion=8&format=html) 手册页。值得改动的一项设置是启动过程的超时。为此可以把 `NANO_BOOT0CFG` 变量改为 `"-o packet -s 1 -m 3 -t 36"`。这样启动过程会在约 2 秒后开始；毕竟很少会有人希望在真正启动前先等上 10 秒。

顺便提醒：`NANO_BOOT2CFG` 变量只在 `cust_comconsole` 例程中使用。若家电设备有串口，且所有控制台输入输出都必须经由串口进行，就可以在 `NANO_CUSTOMIZE` 步骤调用该例程。务必核对串口的相关参数，参数设错可能导致串口无法使用。

##### 2.3.1.3. 创建磁盘映像 {#_2-3-1-3-创建磁盘映像}

构建过程的最后一步是创建磁盘映像。通过这一步，NanoBSD 脚本会产出一个可直接复制到家电设备磁盘上的文件，复制后设备就能启动并运行。

要让脚本生成可用的磁盘映像，许多变量都必须设置正确。

- `NANO_DRIVE` 变量必须设为介质在运行时的驱动器名。通常默认值 `ada0`（代表家电设备上的第一个 `IDE`/`ATA`/`SATA` 设备）就是正确的，但也可以使用其他类型的存储设备，例如 U 盘，此时应为 `da0`。
- `NANO_MEDIASIZE` 变量必须设为所用存储介质的容量（以 512 字节扇区为单位）。若设置错误，NanoBSD 映像可能根本无法启动，启动时还会出现警告磁盘几何参数不正确的消息。
- **/etc**、**/var** 与 **/tmp** 目录在启动时分配为 [md(4)](https://man.freebsd.org/cgi/man.cgi?query=md&sektion=4&format=html)（malloc）磁盘，因此其大小可按家电设备的需要调整。`NANO_RAM_ETCSIZE` 变量设置 **/etc** 的大小；`NANO_RAM_TMPVARSIZE` 变量同时设置 **/var** 与 **/tmp** 目录的大小，因为 **/tmp** 符号链接到 **/var/tmp**。默认情况下，两个 malloc 磁盘各为 20MB。它们随时可以改动，但 **/etc** 通常不会增长太多，所以 20MB 是不错的起点；而 **/var** 尤其是 **/tmp** 若不加留意可能增长得大得多。对于内存受限的系统，可以选择更小的文件系统容量。
- 由于 NanoBSD 主要用来为家电设备构建系统映像，这里假定所用存储介质容量相对较小。因此，所排布的文件系统配置为较小的块大小（4Kb）与较小的片段大小（512b）。文件系统的配置选项可以通过 `NANO_NEWFS` 变量修改，但语法必须遵循 [newfs(8)](https://man.freebsd.org/cgi/man.cgi?query=newfs&sektion=8&format=html) 命令的格式。此外，文件系统默认启用软更新。相关内容可以查阅 [FreeBSD Handbook](https://docs.freebsd.org/en/books/handbook/)。
- 各分区的大小可以分别用 `NANO_CODESIZE`、`NANO_CONFSIZE` 与 `NANO_DATASIZE` 以 512 字节扇区的倍数来设定。`NANO_CODESIZE` 定义前两个映像分区 `code#1` 与 `code#2` 的大小，它们必须足够大，以容纳 `buildworld` 与 `buildkernel` 过程产出的所有文件。`NANO_CONFSIZE` 定义配置文件分区的大小，因此不需要很大；但也不要小到装不下所有配置文件。最后，`NANO_DATASIZE` 定义一个可选分区的大小，该分区可以在家电设备上使用。例如，最后一个分区可用来把运行中动态生成的文件保存在磁盘上。

#### 2.3.2. 自定义函数 {#_2-3-2-自定义函数}

可以在配置文件中用 shell 函数对 NanoBSD 做细调。下面的示例展示了自定义函数的基本模型：

```sh,label=sh
cust_foo () (
	echo "bar=baz" > \
		${NANO_WORLDDIR}/etc/foo
)
customize_cmd cust_foo
```

下面这个自定义函数示例更实用，它把 **/etc** 目录的默认大小从 5MB 改为 30MB：

```sh,label=sh
cust_etc_size () (
	cd ${NANO_WORLDDIR}/conf
	echo 30000 > default/etc/md_size
)
customize_cmd cust_etc_size
```

有几个预定义的自定义函数可直接使用：

- `cust_comconsole`：在 VGA 设备（`/dev/ttyv*` 设备节点）上禁用 [getty(8)](https://man.freebsd.org/cgi/man.cgi?query=getty&sektion=8&format=html)，并启用 COM1 串口作为系统控制台。
- `cust_allow_ssh_root`：允许 `root` 通过 [sshd(8)](https://man.freebsd.org/cgi/man.cgi?query=sshd&sektion=8&format=html) 登录。
- `cust_install_files`：从 **nanobsd/Files** 目录安装文件，该目录中提供了一些便于系统管理的脚本。
- `cust_pkgng`：从 **nanobsd/Pkg** 目录安装包（还需要 `pkg-*` 包来引导）。

#### 2.3.3. 添加软件包 {#_2-3-3-添加软件包}

可以向 NanoBSD 映像添加包，为家电设备提供特定功能。做法有两种：

- 把 `cust_pkgng` 加入 `NANO_CUSTOMIZE` 变量，或
- 在自定义配置文件中添加 `'customize_cmd cust_pkgng'` 命令。

两种方法结果相同：都会启动 `cust_pkgng` 例程。该例程会遍历 `NANO_PACKAGE_DIR` 目录，找出全部包，或只找出 `NANO_PACKAGE_LIST` 变量中列出的包。

在标准 FreeBSD 环境中通过 pkg 安装应用时，安装过程通常会把配置文件放进 **usr/local/etc** 目录，把启动脚本放进 **/usr/local/etc/rc.d** 目录。因此在安装所需包之后，还要进行配置，它们才能开箱即用。为此，必须把必要的配置文件安装到正确的目录。这可以靠编写专门的例程实现，也可以使用通用的 `cust_install_files` 例程，从 **/usr/src/tools/tools/nanobsd/Files** 目录把文件正确排布好。通常还需要为每个包在 **/etc/rc.conf** 中添加一条语句，有时是若干条。

#### 2.3.4. 配置文件示例 {#_2-3-4-配置文件示例}

下面是用于构建自定义 NanoBSD 映像的完整配置文件示例：

```sh,label=sh
NANO_NAME=custom
NANO_SRC=/usr/src
NANO_KERNEL=MYKERNEL
NANO_IMAGES=2

CONF_BUILD='
WITHOUT_KLDLOAD=YES
WITHOUT_NETGRAPH=YES
WITHOUT_PAM=YES
'

CONF_INSTALL='
WITHOUT_ACPI=YES
WITHOUT_BLUETOOTH=YES
WITHOUT_FORTRAN=YES
WITHOUT_HTML=YES
WITHOUT_LPR=YES
WITHOUT_MAN=YES
WITHOUT_SENDMAIL=YES
WITHOUT_SHAREDOCS=YES
WITHOUT_EXAMPLES=YES
WITHOUT_INSTALLLIB=YES
WITHOUT_CALENDAR=YES
WITHOUT_MISC=YES
WITHOUT_SHARE=YES
'

CONF_WORLD='
WITHOUT_BIND=YES
WITHOUT_MODULES=YES
WITHOUT_KERBEROS=YES
WITHOUT_GAMES=YES
WITHOUT_RESCUE=YES
WITHOUT_LOCALES=YES
WITHOUT_SYSCONS=YES
WITHOUT_INFO=YES
'

FlashDevice SanDisk 1G

cust_nobeastie() (
	touch ${NANO_WORLDDIR}/boot/loader.conf
	echo "beastie_disable=\"YES\"" >> ${NANO_WORLDDIR}/boot/loader.conf
)

customize_cmd cust_comconsole
customize_cmd cust_install_files
customize_cmd cust_allow_ssh_root
customize_cmd cust_nobeastie
```

所有构建与安装的编译选项都可以在 [src.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=src.conf&sektion=5&format=html) 手册页中找到，但并非所有选项都能或都应在构建 NanoBSD 映像时使用。构建与安装选项应根据所构建映像的需要来定义。

例如，ftp 客户端与服务器可能并不需要。在配置文件的 `CONF_BUILD` 部分加入 `WITHOUT_FTP=TRUE` 即可避免构建它们。又如，如果 NanoBSD 家电设备不用于构建程序，可以在 `CONF_INSTALL` 部分加入 `WITHOUT_BINUTILS=TRUE`；但不要加在 `CONF_BUILD` 部分，因为构建 NanoBSD 映像时要用到它们。

通过编译选项不构建某一组程序，可以缩短整体构建时间并减小磁盘映像所需容量；而不安装这同一组特定程序则不会缩短整体构建时间。

### 2.4. 更新 NanoBSD {#_2-4-更新-nanobsd}

NanoBSD 的更新过程相对简单：

1. 照常构建新的 NanoBSD 映像。
2. 把新映像上传到正在运行的 NanoBSD 家电设备的未使用分区。

   这一步与最初安装 NanoBSD 的最大区别在于，现在安装的是 `_.disk.image` 映像（只包含单个系统分区的映像），而不再使用 `_.disk.full`（包含整个磁盘的映像）。

3. 重启，并从新安装的分区启动系统。
4. 一切顺利的话，升级即告完成。
5. 若出现问题，就重启回到原来的分区（其中包含旧的、可正常工作的映像），以尽快恢复系统功能。修复新构建中的问题后重复该过程。

要把新映像安装到正在运行的 NanoBSD 系统上，可以使用 **/root** 目录中的 **updatep1** 或 **updatep2** 脚本，具体用哪个取决于当前系统运行在哪个分区。

根据提供新 NanoBSD 映像的主机上可用的服务，以及你偏好的传输方式，可以选用以下三种方法之一：

#### 2.4.1. 使用 [ftp(1)](https://man.freebsd.org/cgi/man.cgi?query=ftp&sektion=1&format=html) {#_2-4-1-使用-ftp-1}

如果传输速度最为重要，请使用下面的示例：

```sh,label=sh
# ftp myhost
get _.disk.image "| sh updatep1"
```

#### 2.4.2. 使用 [ssh(1)](https://man.freebsd.org/cgi/man.cgi?query=ssh&sektion=1&format=html) {#_2-4-2-使用-ssh-1}

如果偏好安全传输，可以考虑下面的示例：

```sh,label=sh
# ssh myhost cat _.disk.image.gz | zcat | sh updatep1
```

#### 2.4.3. 使用 [nc(1)](https://man.freebsd.org/cgi/man.cgi?query=nc&sektion=1&format=html) {#_2-4-3-使用-nc-1}

如果远程主机没有运行 [ftpd(8)](https://man.freebsd.org/cgi/man.cgi?query=ftpd&sektion=8&format=html) 或 [sshd(8)](https://man.freebsd.org/cgi/man.cgi?query=sshd&sektion=8&format=html) 服务，可以试试下面的示例：

1. 首先，在提供映像的主机上打开 TCP 监听，让它把映像发送给客户端：

```sh,label=sh
   myhost# nc -l 2222 < _.disk.image
```

   > **注意**
   >
   >确保所选端口没有被防火墙拦截，以便接收来自 NanoBSD 主机的传入连接。

2. 连接到提供新映像的主机，并执行 **updatep1** 脚本：

```sh,label=sh
   # nc myhost 2222 | sh updatep1
```
