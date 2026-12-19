+++
title = "FreeBSD 简介 | BSD.pw 研讨会"
template = "page.html"
weight = 101
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/intro-to-freebsd.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/intro-to-freebsd"
edit_path = "2023-nian-9-yue-yi-qian/intro-to-freebsd.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "将 FreeBSD 上的 Ansible 主机和客户机都安装在 Jail 中", path = "@/articles/2023-nian-9-yue-yi-qian/install_ansible_host_and_guests_on_freebsd_all_in_jails.md" }
next = { title = "如何在 FreeBSD 上安装 Python", path = "@/articles/2023-nian-9-yue-yi-qian/install_python_on_freebsd.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "FreeBSD 简介 | BSD.pw 研讨会\nFreeBSD 简介 BSD.pw 研讨会 { freebsd 简介 bsd pw 研讨会} 必要条件 { 必要条件} VirtualBox（我们用的是 5+，不过任何版本应该都行。2020 年用的是 6.1 版，现在仍然正常。这个程序适用于大多数电脑；请务必在电脑 BIOS 中启用 VT x） 能访问互联网 研讨会 { 研讨会} 上午 { 上午} 我们先从简单的步骤开始： 在一台可用的电脑上访问 FreeBSD.org 在酷酷的小恶魔标志旁边寻找 这个大按钮。 进入下载页面后，在 列表中挑选合适的镜像，我们选 。 接下来，在列表中点击 这个镜像文件。 因为这是 FreeBSD 最新的 RELEASE 版本 我强烈建议你也留意 这个文件，下载完成后自己核对 SHA512 校验和，看两者是否一致。这样就能确认下载没有问题。安装镜像下载完成后，就可以用它启动虚拟机了。 如果你不想或者不能使用 VirtualBox，那么你可以用 Vultr 或者 Digital Ocean { 如果你不想或者不能使用 virtualbox 那么你可以用 vultr 或者 digital ocean} 在 VirtualBox 中，单击“新建”按钮启动向导，跟着向导创建虚拟机。需要留意的选项如下： 操作系统类型为 , 以及分配给虚拟机的内存大小。请取大于 512MB、又不至于让 VirtualBox 向导\nFreeBSD 简介 | BSD.pw 研讨会 {#freebsd-简介-bsd-pw-研讨会}\n必要条件 {#必要条件}\n研讨会 {#研讨会}\n上午 {#上午}\n如果你不想或者不能使用 VirtualBox，那么你可以用 [Vultr](https://www.vultr.com/?ref=9386224) 或者 [Digital Ocean](https://m.do.co/c/42ca15dcb41e) {#如果你不想或者不能使用-virtualbox-那么你可以用-vultr-或者-digital-ocean}\n用户账号 {#用户账号}\n克隆一个 VirtualBox 虚拟机 {#克隆一个-virtualbox-虚拟机}\n休息片刻后 {#休息片刻后}\n软件包安装/文本配置 {#软件包安装-文本配置}\nXFCE 桌面的 .xinitrc 设置 {#xfce-桌面的-xinitrc-设置}\nLumina 桌面的 .xinitrc 设置 {#lumina-桌面的-xinitrc-设置}\nKDE Plasma 桌面的 .xinitrc 设置 {#kde-plasma-桌面的-xinitrc-设置}\n已知的问题 {#已知的问题}\nLumina 桌面配置 {#lumina-桌面配置}\nFreeBSD 手册 {#freebsd-手册}\n返回到幻灯片 {#返回到幻灯片}\nFreeBSD 更新和软件包 {#freebsd-更新和软件包}\n更新 {#更新}\nJails {#jails}\nIOCAGE {#iocage}\nPoudriere {#poudriere}\n升级 Poudriere {#升级-poudriere}\nPoudriere builds all packages in the pkglist by default, these two lines tell Poudriere to look at each package individually to see if the currently built package is already at the latest version, if so, Poudriere will skip building the package again. This way only packages that need updates are being rebuilt, speeing up the overall build time for your package repository as you issue updates going forward.\nAnsible {#ansible}\n运行 Playbook {#运行-playbook}\nVNC {#vnc}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# FreeBSD 简介 | BSD.pw 研讨会 {#freebsd-简介-bsd-pw-研讨会}

## 必要条件 {#必要条件}

- VirtualBox（我们用的是 5+，不过任何版本应该都行。2020 年用的是 6.1 版，现在仍然正常。这个程序适用于大多数电脑；请务必在电脑 BIOS 中启用 VT-x）
- 能访问互联网

## 研讨会 {#研讨会}

### 上午 {#上午}

我们先从简单的步骤开始：

- 在一台可用的电脑上访问 [FreeBSD.org](https://FreeBSD.org)
- 在酷酷的小恶魔标志旁边寻找 `Download FreeBSD` 这个大按钮。
- 进入下载页面后，在 `Installer Images` 列表中挑选合适的镜像，我们选 `amd64`。
- 接下来，在列表中点击 `FreeBSD-13.1-RELEASE-amd64-disc1.iso` 这个镜像文件。
  - 因为这是 FreeBSD 最新的 RELEASE 版本

我强烈建议你也留意 `CHECKSUM.SHA512-FreeBSD-13.1-RELEASE-amd64` 这个文件，下载完成后自己核对 SHA512 校验和，看两者是否一致。这样就能确认下载没有问题。安装镜像下载完成后，就可以用它启动虚拟机了。

### 如果你不想或者不能使用 VirtualBox，那么你可以用 [Vultr](https://www.vultr.com/?ref=9386224) 或者 [Digital Ocean](https://m.do.co/c/42ca15dcb41e) {#如果你不想或者不能使用-virtualbox-那么你可以用-vultr-或者-digital-ocean}

在 VirtualBox 中，单击“新建”按钮启动向导，跟着向导创建虚拟机。需要留意的选项如下：

- 操作系统类型为 `FreeBSD 64 bit`,
- 以及分配给虚拟机的内存大小。请取大于 512MB、又不至于让 VirtualBox 向导“滑块”变红的数值。让“滑块”保持在绿色区域，给虚拟机足够的内存即可。
- 接受其他默认设置。

向导完成后，即可启动虚拟机。此时将出现另一个向导，要求你将 VirtualBox 指向新虚拟机的安装程序镜像。如果你想避免第二个向导，只需在首次启动前编辑虚拟机设置即可：

- 点击 `Storage`（存储）链接，
- 然后点击 `Empty Disc`（空白光盘），
- 然后就可以在这个界面挂载虚拟镜像了。

在 VirtualBox 中，这些步骤相当于组装硬件并插入安装光盘；按“开始”就像按真机的“电源”键。第一次启动安装光盘时，FreeBSD 会显示欢迎信息，并询问你是否开始安装。

按“回车”键选择 `Install`。此时 VirtualBox 会提示说，它正在捕获你的鼠标和键盘供虚拟机使用，忽略这些提示即可。要回到虚拟机外使用鼠标和键盘，需要按主机键。VirtualBox 会在窗口右下方显示当前的主机键。这个安装程序显示的是 “Right Ctrl”，意思是先按键盘右侧的 Ctrl 键，才能把鼠标和键盘的控制权从虚拟机收回来。

#### 用户账号 {#用户账号}

为系统的 root 账户设置密码。输入 root 密码时如果没看到 `***`，不要着急。系统其实都接收了你的按键，只是没有显示在屏幕上。

继续执行安装程序，注意以下事项：

安装过程中，我们沿用默认的美式（US）键盘布局，把计算机命名为 `getting-started-with-freebsd`，并在 `Distribution Select` 屏幕（如果有的话，取决于你下载的 `.iso` 版本）上直接按 `ok`，保留默认设置。在 `Network Configuration` 部分，我们选用虚拟机的 `em0` 接口，因为 VirtualBox 用的是 Intel 网络驱动，名称就是 `em0`。在某些机器上，你会看到 `re0` 接口，那是 Realtek 网络驱动。

IPv4 选“是”。DHCP 选“是”。IPv6 选“是”。SLAAC 选“是”。Resolver（解析器）配置中至少应填一个 DNS 值。用键盘上的 Tab 键移到 `OK` 继续。“镜像配置”选“主站点”。接下来要决定如何给磁盘分区。在“分区”屏幕上有“自动（ZFS）”和“自动（UFS）”两个选项。选“自动（ZFS）”，ZFS 池类型选“条带”，用空格键选中要加入池的磁盘，给池命名，然后继续安装。最后选“Yes”，同意安装 FreeBSD。

在“时区”部分，我们选了“美国 - 北部和南部，美利坚合众国”、“山区（大部分地区）”，两个“时间和日期”屏幕都选“跳过”。在“系统配置”部分，取消选中 `sshd`，选中 `powerd`，然后按 `OK`。下一个屏幕选 `9 secure_console`，这样从系统控制台进入单用户模式时，就会要求输入 root 密码。询问是否添加新用户时选“是”。用户名全部用小写，并填入用户的“全名”。在提示 `Login group is .. Invite .. into other groups? []:` 后输入 `wheel operator video`，再按回车。`wheel` 组的用户可以运行“特权”命令；`operator`（操作员）组则允许用户执行关机、重启计算机等操作，而无需借助 `wheel` 组的特殊权限。如果打算把 FreeBSD 当桌面用，最好把用户加入 `video` 组。shell 我们选 `tcsh`，其他字段用默认值，最后设置账户密码。一切正常的话，就不用再创建其他用户账户了。

在“最终配置”部分，选择 `Handbook`（手册）。我们保留默认的 `en`，然后按 `ok`。回到配置界面后，选“退出”完成配置，再选“是”继续手动配置。唯一需要手动做的是关机，好把 CD 取出来。在虚拟机里必须先断电，取出 CD 才不会出错，所以我们执行下面的关机命令。输入 `init 0` 或 `shutdown -p now` 即可关机。在 VirtualBox 中取出 CD：点击虚拟机名称，依次点“设置”→“存储”，再点那个小 CD 图标。注意“光驱”部分旁边还有一个带向下小箭头的小 CD 图标，用第二个 CD 图标选择“从虚拟驱动器删除磁盘”，然后点“确定”。

#### 克隆一个 VirtualBox 虚拟机 {#克隆一个-virtualbox-虚拟机}

使用 VirtualBox 的“快照”菜单“克隆”虚拟机。勾选“重新初始化所有网卡的 MAC 地址”复选框。可以选“完全克隆”或“链接克隆”，我们选“完全克隆”。稍后我们会用到这个克隆出来的虚拟机。

### 休息片刻后 {#休息片刻后}

启动第一个虚拟机，点击 `Start`（开始）按钮启动机器，并以 root 用户身份登录。

#### 软件包安装/文本配置 {#软件包安装-文本配置}

在虚拟机上键入以下命令：

```
pkg
```

如果之前没装手册，请在提示时输入 y，以引导安装 pkg。我们这里安装 Xfce。你也可以轻松安装 3 种桌面环境：lumina、xfce 和 kde，只要把下面的 xfce 换成 `kde5` 或 `lumina` 即可。

```
pkg install -y xorg sudo xfce virtualbox-ose-additions firefox vim-x11
sysrc vboxguest_enable=YES
sysrc vboxservice_enable=YES
sysrc moused_enable=YES
visudo (this command launches the vi text editor).
```

输入以下内容编辑一行文本，然后退出编辑器：

```
/wheel
```

按回车键，然后输入

```
j0xxZZ（定位到第一个搜索词后，j 向下移动一行，0 移到行首，xx 删除该注释，ZZ 保存并退出 vi）
```

```
sysrc dbus_enable=YES
dbus-uuidgen > /etc/machine-id
reboot
```

机器重启后，再次登录，这次使用创建的普通用户账户。然后键入以下命令。

```
vim .xinitrc
```

这次用的是 vim 编辑器（VI iMproved）。要开始输入，需要先处于“插入模式”，按 `i` 键即可进入并开始输入。输入下面这一行配置：

#### XFCE 桌面的 .xinitrc 设置 {#xfce-桌面的-xinitrc-设置}

```
exec startxfce4
```

#### Lumina 桌面的 .xinitrc 设置 {#lumina-桌面的-xinitrc-设置}

```
exec start-lumina-desktop
```

#### KDE Plasma 桌面的 .xinitrc 设置 {#kde-plasma-桌面的-xinitrc-设置}

```
exec startplasma-x11
```

按 `Esc` 键退出 vim，然后输入 `ZZ` 或 `:wq`，再按 `Enter/Return`。这时就可以用下面的命令启动虚拟机桌面：

```
startx
```

##### 已知的问题 {#已知的问题}

- 在 OSX 上，不要使用绿色按钮来放大窗口，而是从窗口的角落拖动来增大窗口。
- 如果觉得鼠标有点慢，或者屏幕很小、填不满 VirtualBox 窗口，或者 startx 无法正常工作，或者桌面加载后卡住，请用“Machine”（机器）菜单关闭机器，选择“ACPI Shutdown”（ACPI 关闭），然后执行以下操作：
  - 打开虚拟机的“设置” → “显示”选项卡
  - 确认选中了 `VBoxVGA`，忽略无效设置提示，因为必须用这个显示驱动
  - 单击“确定”，重新启动机器。

#### Lumina 桌面配置 {#lumina-桌面配置}

在桌面上单击右键 > “首选项” > “所有桌面设置”。在“外观”下单击“主题”，然后从侧边栏选择“图标”，再选“材质设计（浅色）”，单击“应用”。关闭“主题设置”窗口。

返回“桌面设置”窗口，选择“窗口管理器”。在“窗口主题”下拉菜单中选 `Twice`。单击“保存”。关闭“窗口管理器设置”窗口。再回到“桌面设置”窗口，选择“应用程序”。在这里可以为特定文件类型设置默认打开程序。如果把“电子邮件客户端”设为 Firefox，就能利用 Firefox 内置的 `mailto` 处理程序，在点击电子邮件地址链接时自动打开网页版邮件服务，如 Gmail 或 Yahoo Mail。其他支持的网页邮件平台和可用的配置项，请参阅 Firefox 文档。在“虚拟终端”部分，把默认程序设为 Sakura。关闭所有设置窗口。

右键点击桌面，选择“首选项”，再选“壁纸”，点击 `+`，选择“纯色”。我们选了红色。点击“好”，然后点击“保存”。

#### FreeBSD 手册 {#freebsd-手册}

下面介绍如何打开我们在“最终配置”中安装的本地手册副本：

- 在应用程序菜单中查找 Firefox
- 在 XFCE 中：
  - 点击 `应用程序` > `网络` > `Firefox 网络浏览器`
- 在 Lumina 中：
  - 右键点击：`桌面` > `应用程序` > `网络` > `Firefox 网络浏览器`
- 打开 Firefox，访问以下 URL：`file:///usr/local/share/doc/freebsd/en/books/handbook/book.html`

这是 FreeBSD 手册的本地副本，不需要联网，所以随时都能查阅。安装 FreeBSD 的过程到此就全部结束了。下一步建议选一个防火墙并加以配置。如果你买了《BSD Hacks》一书，也会更熟悉 `tcsh` shell，并学到一些新技能。

### 返回到幻灯片 {#返回到幻灯片}

## FreeBSD 更新和软件包 {#freebsd-更新和软件包}

### 更新 {#更新}

```
sudo -i
env PAGER=cat freebsd-update fetch install
```

我们用 `env PAGER=cat` 来修改 `freebsd-update` shell 脚本使用的 PAGER 变量。打开这个脚本，你会看到 PAGER 的默认值是 `less`。输入 `which freebsd-update` 可以找到脚本的位置。把 PAGER 设为 `cat` 后，`freebsd-update` 就不会停下来分页显示待更新的文件列表；`cat` 只是把列表输出，不会等你阅读。如果只输入 `freebsd-update fetch install`，就要用下面的办法通过提示：

用 Page Down 和 q 应该就能通过提示。如果屏幕显示“END”（结束），按 q；其他屏幕用“Page Down”（向下翻页）。其实每个屏幕都可以按 q。

既然 FreeBSD 本身是最新的，我们也应该更新软件包。

```
pkg update
pkg upgrade -y
```

### Jails {#jails}

#### IOCAGE {#iocage}

安装 iocage

```
pkg install -y py39-iocage
```

以下命令假定你的 zpool 名称为 zroot，必要时可自行调整。输入 `zpool status` 查看 zpool 的当前名称。

```
iocage activate zroot
iocage list
```

现在 `iocage list` 的输出应该是一个空表；下面再做些清理工作，以提高 iocage 的性能。优化各种应用性能的办法很多。想学各种技巧，可以读 https://MWL.io 上那套出色的 FreeBSD Mastery 丛书（事实上，下面这个性能优化技巧就出自《FreeBSD Mastery: Jails》一书。）

```
mount -t fdescfs null /dev/fd
vi /etc/fstab
```

在文件中添加以下一行，完成后退出。输入 `j` 直到文件末尾，输入 `o` 新起一行并开始输入，按 ESC，再输入 `ZZ` 保存并退出。fstab 的各字段之间用 TAB 分隔，不要用空格。

```
fdescfs /dev/fd fdescfs rw 0 0
```

首先下载 FreeBSD 的发行版分支

```
iocage fetch
```

我们按 [Enter]，获取 iocage 提供的默认 RELEASE 版本。用以下命令确认下载结果

```
iocage list -r
```

查看帮助文档

```
iocage --help
```

任何子命令都可以加上 `--help` 选项

```
iocage create --help
```

创建一个基础 jail

```
iocage create -T -n JAILNAME ip4_addr="10.0.2.16" -r 13.1-RELEASE
```

列出当前的 jails

```
iocage list
```

启动 jail-one 并跳转到控制台

```
iocage console JAILNAME
```

如果 jail 尚未启动，控制台命令将启动 jail。要手动启动 jail，请使用

```
iocage start JAILNAME
```

同样，要停止 jail 就执行

```
iocage stop JAILNAME
```

验证网络是否正常运行

```
pkg
```

在 pkg bootstrap 提示处选“是”。
使用 `ctrl + d` 退出 jail 控制台。

删除一个 jail

```
iocage destroy JAILNAME
```

# Poudriere {#poudriere}

以下命令可以在我们目前使用的虚拟机上运行，但编译所有软件包需要很长时间。

我们将使用之前创建的克隆虚拟机来探索 Poudriere。

启动克隆虚拟机。

以 root 用户身份执行的命令：

```
pkg install -y poudriere vim
mkdir /usr/ports/distfiles
mkdir /usr/local/poudriere
vim /usr/local/etc/poudriere.conf
```

`poudriere.conf` 要修改的内容

```
ZPOOL=zroot
FREEBSD_HOST=https://download.freebsd.org
```

继续执行：

```
poudriere jail -c -j amd64-13-1 -v 13.1-RELEASE
poudriere jail -l
pkg install -y git
poudriere ports -cp head
poudriere ports -l
```

先整理出要构建的软件包列表。我在笔记本电脑上运行 `pkg query -e '%a=0' %o`，列出一大串；在虚拟机上运行，结果短得多。想进一步了解 `pkg query`，可以运行 `pkg help query`，查看查询子命令的帮助文本。大多数命令都提供某种帮助（`-h`、`--help`，或者用 `man PROGRAM` 阅读手册）。本教程只构建一个较短的软件包列表。把系统当前安装的软件包导出到名为 pkglist 的文件的命令是

```
pkg query -e '%a=0' %o | tee pkglist
```

```
editors/vim
```

**注意**：`tee` 会把输出写入文件，同时写到 `stdout`。另外，以下两点对本教程并非必需，只是为了演示如何自定义软件包。

为软件包配置自定义选项有两种方法：手动配置，或使用常规的 make 配置界面。
供参考：手动方式如下

```
vim /usr/local/etc/poudriere.d/amd64-13-1-make.conf
```

```
OPTIONS_UNSET+= DOCS NLS X11 EXAMPLES IPV6 KERBEROS
DEFAULT_VERSIONS+= ssl=openssl
```

要自定义软件包，也可以用常规的软件包配置界面，执行以下命令时就会显示

```
poudriere options -j amd64-13-1 -p head -f pkglist
```

本教程先用默认选项实际构建软件包，好熟悉 Poudriere 的用法，命令如下：

```
poudriere bulk -j amd64-13-1 -p head -f pkglist
cd /usr/local/poudriere
```

该目录里是与 Poudriere 构建相关的日志。`/data/logs/bulk/.html/` 下甚至还生成了几个网页文件，里面有构建信息。你可以在 Firefox 中用 `file:///data/logs/bulk/.html/index.html` 打开这个页面，查看当前 Poudriere 构建的状态。也可以在发出 `poudriere bulk` 命令的终端里按 `ctrl + t`，向 Poudriere 发送 SIGINFO；它会在命令仍在运行时打印当前构建状态。这个技巧对许多其他命令也管用，能显示当前状态。比如用 `scp` 下载大文件时想知道进度，SIGINFO 就会把状态打印在命令行上；再比如解压压缩文件时想知道解压进度，也一样。

Poudriere 完成后，构建好的软件包位于

```
/usr/local/poudriere/data/packages/amd64-13-1-head
```

创建一个 pkg 仓库

```
mkdir -p /usr/local/etc/pkg/repos
```

创建一个文件，覆盖默认 FreeBSD 软件源配置（`/etc/pkg/FreeBSD.conf`）中的设置，从而禁用主软件源。

```
vim /usr/local/etc/pkg/repos/FreeBSD.conf
```

键入以下配置，并将启用设置为 no

```
FreeBSD: {
    enabled: no
}
```

为本地 Poudriere 软件包仓库新建一个配置文件，用来保存仓库配置，写法类似 FreeBSD.conf

```
vim /usr/local/etc/pkg/repos/amd64-13-1.conf
```

添加以下配置

```
amd64-13-1: {
    url: “file:///usr/local/poudriere/data/packages/amd64-13-1-head”,
    enabled: yes,
}
```

使用新的软件源重新安装所有软件包

```
pkg upgrade -fy
```

## 升级 Poudriere {#升级-poudriere}

注意：系统管理的好习惯是在配置文件中写注释，让未来的你知道各个选项的作用，以及当初为什么这样设置。这样，过一段时间再回来看配置文件时，就知道为什么选这些选项。

```
vim /usr/local/etc/poudriere.conf
```

```
# Poudriere builds all packages in the pkglist by default, these two lines tell Poudriere to look at each package individually to see if the currently built package is already at the latest version, if so, Poudriere will skip building the package again. This way only packages that need updates are being rebuilt, speeing up the overall build time for your package repository as you issue updates going forward.

CHECK_CHANGED_OPTIONS=verbose
CHECK_CHANGED_DEPS=yes
```

```
poudriere jail -j amd64-13-1 -u
poudriere ports -p head -u
poudriere bulk -j amd64-13-1 -p head -f pkglist
```

现在你可以安装更新的软件包

```
pkg update
```

# Ansible {#ansible}

Ansible 是一种配置管理系统，可以把基础设施写成可复用的代码，在一组服务器或单台服务器上执行多种操作。Ansible 把任务组织进 Ansible Playbook，并支持把服务器分成多个称为“角色”的组。你可以把特定任务分配给对应的角色。Ansible 通过 `ssh`，从控制机器向 Ansible hosts 文件中列出的机器发送命令。Ansible 要装在控制机器上，远程机器只需配置好 `ssh`。

我们会用 Ansible 在一台远程服务器上安装 Poudriere（它比我的本地机器强很多倍），构建 pkglist，最后把生成的软件包同步回本地。

安装 Ansible

```
pkg install -y py39-ansible
```

获取研讨会的 Ansible Playbook，并解压 Ansible 压缩包

```
fetch http://bsd.pw/ansible-directory.tar.gz
tar -xzvf ansible-directory.tar.gz
```

创建 SSH 密钥对，出现提示时为密钥设置口令，然后用 `ssh-agent` 把新密钥载入内存；届时会提示输入刚设置的口令，才能完成载入。这样，每个终端会话只需要输入一次 SSH 密钥口令。

```
cd ansible
ssh-keygen -t ed25519 -f ansible
ssh-agent
ssh-add ansible
```

将 ansible.pub 密钥的内容复制到 Vultr 的 SSH 密钥部分

```
cat ansible.pub
```

再创建一台机器，选中新的 SSH 密钥，然后复制它的 IP 地址

用新机器的 IP 更新 hosts 文件

```
vim hosts
```

运行 playbook 之前，请注意以下几点：

`ansible/roles/poudriere/tasks/poudriere.yml` 中最后一个名为“下载编译好的软件包”的任务，默认下载到 `/home/roller/packages`，你可能需要改一下。

你需要在本地计算机上安装 rsync，才能使用 `synchronize` 模块（原文写作 syncronize）同步软件包目录

你可以让 Ansible 从某个特定任务开始。例如使用 `--start-at-task="下载编译好的软件包"`，就会从最后一个任务开始，只用 rsync 把软件包目录同步到本地机器

你可以用 `--step` 让 Ansible 逐步执行每个任务，并询问你想做什么。`y` 执行当前任务，`n` 跳过该任务，`c` 继续执行所有剩余任务

### 运行 Playbook {#运行-playbook}

```
ansible-playbook -vv playbook.yml
```

### VNC {#vnc}

如果用 Vultr 之类的服务在远程服务器上创建 FreeBSD 实例，只需再执行几个步骤就能访问桌面。以普通用户身份登录控制台，然后执行以下命令。请确认已按上文编辑 `.xinitrc`，让 `startx` 启动你喜欢的桌面。

```
sudo pkg install -y x11vnc
startx
```

然后在本地计算机上安装 RealVNC 或其他 VNC 客户端（如 VNC Viewer），并用以下命令创建 ssh 通道。

```
ssh -t -L 5900:localhost:5900 roller@94.8(whatever your IP Address is use that here)
x11vnc -localhost -shared -forever -ultrafilexfer -usepw -display :0
```

系统会要求你设置 VNC 密码，然后按 Y 键保存密码文件。现在就可以用 VNC 客户端连接了：指向 `localhost:5900`，输入刚才设置的 VNC 密码即可。尽情享受吧！
