+++
title = "6.1 使用 VMware Workstation Pro 安装 FreeBSD"
template = "page.html"
weight = 32
date = 2026-11-29T06:35:19+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.1-jie-shi-yong-vmware-workstation-pro-an-zhuang-freebsd.md"
nav_key = "book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.1-jie-shi-yong-vmware-workstation-pro-an-zhuang-freebsd"
edit_path = "di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.1-jie-shi-yong-vmware-workstation-pro-an-zhuang-freebsd.md"
updated = "2026-11-29T06:35:19+08:00"
prev = { title = "5.4 在 Windows 中将 USB 启动盘恢复为普通存储设备", path = "@/book/di-5-zhang-freebsd-an-zhuang-ji-chu/di-5.4-jie-zai-windows-zhong-jiang-usb-qi-dong-pan-hui-fu-wei-pu-tong-cun-chu-she-bei.md" }
next = { title = "6.2 使用 VirtualBox 安装 FreeBSD", path = "@/book/di-6-zhang-xu-ni-hua-ping-tai-an-zhuang-freebsd/di-6.2-jie-shi-yong-virtualbox-an-zhuang-freebsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "6.1 使用 VMware Workstation Pro 安装 FreeBSD\n6.1 使用 VMware Workstation Pro 安装 FreeBSD { 6 1 使用 vmware workstation pro 安装 freebsd} VMware Workstation Pro 是 Type 2 虚拟机监视器（Hypervisor），运行在宿主操作系统之上，借助二进制翻译（binary translation）和硬件辅助虚拟化（hardware assisted virtualization，基于 Intel VT x 或 AMD V 技术）完成 x86 指令集的虚拟化。 提示 自 2024 年 11 月 11 日起，Broadcom 宣布 VMware Workstation Pro 对所有用户（个人、教育及商业用途）免费开放，无需许可证密钥。安装时在许可证密钥界面选择免费版本即可。免费政策适用于 Workstation Pro 17.5.2 及以上版本。 6.1.1 视频教程 { 视频教程} 以下视频教程演示了在 Windows 11 上安装 VMware Workstation Pro 17 的过程： FreeBSD 中文社区. 001 Windows 11 安装 VMware 17[EB/OL]. [2026 04 04]. . 6.1.2 镜像下载 { 镜像下载} 在开始安装之前，需要先下载 FreeBSD 的安装介质镜像。 提示 虚\n6.1 使用 VMware Workstation Pro 安装 FreeBSD {#_6-1-使用-vmware-workstation-pro-安装-freebsd}\n6.1.1 视频教程 {#视频教程}\n6.1.2 镜像下载 {#镜像下载}\n6.1.3 配置虚拟机 {#配置虚拟机}\n6.1.4 网络设置 {#网络设置}\n6.1.5 虚拟机增强工具与显卡驱动 {#虚拟机增强工具与显卡驱动}\npkg install xf86-video-vmware open-vm-tools xf86-input-vmmouse\ncd /usr/ports/x11-drivers/xf86-video-vmware/ && make install clean\ncd /usr/ports/emulators/open-vm-tools/ && make install clean\ncd /usr/ports/x11-drivers/xf86-input-vmmouse/ && make install clean\n6.1.5.1 鼠标集成：宿主机与虚拟机鼠标自由切换 {#鼠标集成-宿主机与虚拟机鼠标自由切换}\nservice moused enable        # 启用 moused 服务并写入系统配置\nXorg -configure             # 生成 Xorg 默认配置文件\nmv /root/xorg.conf.new /usr/local/etc/X11/xorg.conf.d/xorg.conf  # 安装 Xorg 配置文件\n6.1.6 共享文件夹 {#共享文件夹}\n6.1.6.1 在物理机中设置共享文件夹 {#在物理机中设置共享文件夹}\nvmware-hgfsclient\n6.1.6.2 加载 fuse 模块 {#加载-fuse-模块}\n6.1.6.3 挂载 {#挂载}\n6.1.6.3.1 手动挂载 {#手动挂载}\nvmhgfs-fuse .host:/123pan /mnt/hgfs\n6.1.6.3.2 自动挂载 {#自动挂载}\nmount -al\n6.1.6.4 查看共享文件夹 {#查看共享文件夹}\nls /mnt/hgfs/\nls /mnt/hgfs/Downloads/\n6.1.6.5 参考文献 {#参考文献}\n6.1.7 故障排除与未竟事宜 {#故障排除与未竟事宜}\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 6.1 使用 VMware Workstation Pro 安装 FreeBSD {#_6-1-使用-vmware-workstation-pro-安装-freebsd}

VMware Workstation Pro 是 Type-2 虚拟机监视器（Hypervisor），运行在宿主操作系统之上，借助二进制翻译（binary translation）和硬件辅助虚拟化（hardware-assisted virtualization，基于 Intel VT-x 或 AMD-V 技术）完成 x86 指令集的虚拟化。

> **提示**
>
> 自 2024 年 11 月 11 日起，Broadcom 宣布 VMware Workstation Pro 对所有用户（个人、教育及商业用途）免费开放，无需许可证密钥。安装时在许可证密钥界面选择免费版本即可。免费政策适用于 Workstation Pro 17.5.2 及以上版本。

## 6.1.1 视频教程 {#视频教程}

以下视频教程演示了在 Windows 11 上安装 VMware Workstation Pro 17 的过程：

FreeBSD 中文社区. 001-Windows 11 安装 VMware 17[EB/OL]. [2026-04-04]. <https://www.bilibili.com/video/BV1Qji2YLEgS>.

## 6.1.2 镜像下载 {#镜像下载}

在开始安装之前，需要先下载 FreeBSD 的安装介质镜像。

> **提示**
>
> 虚拟机也可以使用 FreeBSD 官方构建的 [虚拟机镜像](https://download.freebsd.org/releases/VM-IMAGES/15.0-RELEASE/amd64/Latest/)，该类镜像经过预配置，使用时需要手动扩容，文件系统可选 UFS 与 ZFS。
>
> 虚拟机一般使用 `FreeBSD-15.0-RELEASE-amd64-disc1.iso` 等类似文件名和后缀的 ISO 光盘镜像，但 `FreeBSD-15.0-RELEASE-amd64-memstick.img` 并非只能用于 U 盘刻录，虚拟机同样可以使用，具体使用方法可参考其他章节。

## 6.1.3 配置虚拟机 {#配置虚拟机}

镜像下载完成后，在 VMware Workstation Pro 中创建新的虚拟机。

![VMware 安装 FreeBSD](../../assets/vmware-1.png)

![VMware 安装 FreeBSD](../../assets/vmware-2.png)

![VMware 安装 FreeBSD](../../assets/vmware-3.png)

请务必选择“稍后安装操作系统”，否则可能导致启动问题。

![VMware 安装 FreeBSD](../../assets/vmware-4.png)

请选择“其他”，随后选择 FreeBSD。

> **技巧**
>
> 在测试环境中，选择其他操作系统类型也能正常启动，但为保持配置一致性并避免潜在兼容性问题，建议选择 FreeBSD。对于低版本的 FreeBSD，旧版 VMware Tools（闭源版本）可能存在兼容性问题。

![VMware 安装 FreeBSD](../../assets/vmware-5.png)

虚拟机通常会占用较大的磁盘空间。如果不希望系统盘（如 C 盘）空间不足，请自行调整虚拟机的存储位置。

![VMware 安装 FreeBSD](../../assets/vmware-6.png)

请根据实际需要调整虚拟磁盘的最大大小。默认值可能偏小。如果要安装图形化桌面环境，建议分配至少 20 GB 的磁盘空间。

![VMware 安装 FreeBSD](../../assets/vmware-7.png)

![VMware 安装 FreeBSD](../../assets/vmware-8.png)

![VMware 安装 FreeBSD](../../assets/vmware-9.png)

默认的 256 MB 内存足以启动系统，但不适合日常使用场景。最低建议配置为 512 MB。

![VMware 安装 FreeBSD](../../assets/vmware-10.png)

默认的 1 个 CPU 核心可以启动，但为了获得更好的性能，建议根据宿主机资源情况调整。

![VMware 安装 FreeBSD](../../assets/vmware-11.png)

在“使用 ISO 映像文件”处，点击“浏览”，找到并选中下载的 `FreeBSD-15.0-RELEASE-amd64-disc1.iso` 文件。

![VMware 安装 FreeBSD](../../assets/vmware-12.png)

> **技巧**
>
> 经过测试，FreeBSD 亦支持 UEFI 环境中的 VMware 显卡驱动。

> **警告**
>
> FreeBSD Bug 250580 – VMware UEFI guests crash in virtual hardware after r366691[EB/OL]. (2020-10-24)[2026-04-04]. <https://bugs.freebsd.org/bugzilla/show_bug.cgi?id=250580>，FreeBSD 11-RELEASE/12-RELEASE 在 VMware 的 UEFI 环境下可能无法启动。经测试，FreeBSD 13.0-RELEASE 可正常启动。

![VMware 安装 FreeBSD](../../assets/vmware-13.png)

![VMware 安装 FreeBSD](../../assets/vmware-14.png)

![VMware 安装 FreeBSD](../../assets/vmware-15.png)

## 6.1.4 网络设置 {#网络设置}

请使用 NAT 模式（默认设置）。如果虚拟机无法与宿主机（物理机）通信，请打开 VMware 的“编辑”菜单，选择“虚拟网络编辑器”，点击“还原默认设置”，直至配置恢复正常。

> **注意**
>
> 经过测试，桥接模式下，虚拟机与宿主机之间传输文件时速率较低。

> **技巧**
>
> 如果“还原默认设置”无效，且网络适配器列表异常（例如始终只有单个模式），可尝试根据下图所示手动配置网络。

> **警告**
>
> NAT 模式的“名称”与宿主机的 `控制面板\网络和 Internet\网络连接` 中的 `VMware Network Adapter VMnet8` 绑定，默认绑定的是 `8`。换言之，NAT 模式的“名称”默认必须指定为下图所示的 `VMnet8`，否则虚拟机将无法联网。
>
> ![VMware network on FreeBSD](../../assets/vmware-nat-vmnet8.png)

![VMware network on FreeBSD](../../assets/vmware-network-1.png)

通常无需手动设置。如果虚拟机内网络接口持续提示 `no link`，请尝试重启宿主机，随后打开 VMware 的虚拟网络编辑器，再次执行“还原默认设置”操作（不推荐手动配置，可能无效）。

如果无法连接网络，可尝试在虚拟机内将 DNS 服务器设置为 **223.5.5.5**。其他网络配置方法请参阅本章其他小节。

如果配置为桥接模式后始终无法通过 DHCP 获取 IP 地址，可尝试将网络适配器的“桥接到”选项从“自动”改为宿主机当前正在使用的物理网卡。

![VMware network on FreeBSD](../../assets/vmware-network-2.png)

## 6.1.5 虚拟机增强工具与显卡驱动 {#虚拟机增强工具与显卡驱动}

VMware 的半虚拟化驱动程序的开源实现 open-vm-tools 通过 HGFS（Host-Guest File System）等专有协议提供共享文件夹、剪贴板共享、时间同步等功能，可改善虚拟机的 I/O 性能和用户体验。

要实现虚拟机与宿主机的良好集成，需安装 xf86-video-vmware（VMware 显卡驱动）和 xf86-input-vmmouse（VMware 虚拟鼠标驱动）。pkg 命令如下：

```sh,label=sh
# pkg install xf86-video-vmware open-vm-tools xf86-input-vmmouse
```

或者使用 Ports 系统编译安装：

```sh,label=sh
# cd /usr/ports/x11-drivers/xf86-video-vmware/ && make install clean
# cd /usr/ports/emulators/open-vm-tools/ && make install clean
# cd /usr/ports/x11-drivers/xf86-input-vmmouse/ && make install clean
```

> **注意**
>
> 如果不需要图形界面支持，可以安装无 X11 依赖的版本（仍然是 Port `emulators/open-vm-tools`）：
>
> ```sh
> # pkg install open-vm-tools-nox11
> ```

安装完成后，通常无需额外配置便可实现虚拟机屏幕的自动缩放功能。

> **注意**
>
> 即使在 Wayland 环境中，也需要安装该驱动。

> **技巧**
>
> 如果屏幕显示不正常（过大），请尝试以下操作：编辑虚拟机设置 → 硬件 → 显示器 → 监视器 → 指定监视器设置 → 任意监视器的最大分辨率，设置为宿主机的分辨率或略低于宿主机分辨率。具体步骤可参考故障排除部分。

### 6.1.5.1 鼠标集成：宿主机与虚拟机鼠标自由切换 {#鼠标集成-宿主机与虚拟机鼠标自由切换}

请先安装显卡驱动和虚拟机增强工具。

```sh,label=sh
# service moused enable        # 启用 moused 服务并写入系统配置
# Xorg -configure             # 生成 Xorg 默认配置文件
# mv /root/xorg.conf.new /usr/local/etc/X11/xorg.conf.d/xorg.conf  # 安装 Xorg 配置文件
```

相关文件结构：

```sh,label=sh
/
├── root/
│   └── xorg.conf.new # 生成的 Xorg 默认配置文件
└── usr/
    └── local/
        └── etc/
            └── X11/
                └── xorg.conf.d/
                    └── xorg.conf # 最终安装的 Xorg 配置文件
```

编辑 **/usr/local/etc/X11/xorg.conf.d/xorg.conf** 文件，修改以下段落（其他部分保持不变）：

```ini,label=ini
Section "ServerLayout"
        Identifier     "X.org Configured"
        Screen          0  "Screen0" 0 0
        InputDevice    "Mouse0" "CorePointer"
        InputDevice    "Keyboard0" "CoreKeyboard"
        Option          "AutoAddDevices" "Off"  # 禁止 Xorg 自动添加输入设备
EndSection

…………此处省略一部分…………

Section "InputDevice"
      Identifier  "Mouse0"
      Driver      "vmmouse"  # 使用 VMware 虚拟鼠标驱动
      Option      "Protocol" "auto"
      Option      "Device" "/dev/sysmouse"
      Option      "ZAxisMapping" "4 5 6 7"
EndSection

…………此处省略一部分…………
```

## 6.1.6 共享文件夹 {#共享文件夹}

请先安装虚拟机增强工具（Open VM Tools）。

### 6.1.6.1 在物理机中设置共享文件夹 {#在物理机中设置共享文件夹}

![FreeBSD VMware 共享文件夹](../../assets/vmware-shared-folder-1.png)

> **注意**
>
> 此示例中虚拟机名称显示为“Windows 11”，这是因为该虚拟机配置为 Windows 11 与 FreeBSD 双系统，属正常情况。

列出当前可用的 VMware 共享文件夹：

```sh,label=sh
# vmware-hgfsclient
123pan
```

### 6.1.6.2 加载 fuse 模块 {#加载-fuse-模块}

将以下内容添加到 **/boot/loader.conf** 文件中：

```sh,label=sh
fusefs_load="YES"
```

可在系统启动时加载 fusefs 内核模块。

相关文件结构：

```sh,label=sh
/
├── boot/
│   └── loader.conf    # 系统启动加载配置文件
├── etc/
│   └── fstab          # 文件系统挂载配置
└── mnt/
    └── hgfs/          # VMware 共享文件夹挂载点
```

### 6.1.6.3 挂载 {#挂载}

#### 6.1.6.3.1 手动挂载 {#手动挂载}

> **注意**
>
> 请将以下命令中的 `123pan` 替换为在 VMware 中设置的共享文件夹名称。

将 VMware 共享目录 `123pan` 挂载到 **/mnt/hgfs**：

```sh,label=sh
# vmhgfs-fuse .host:/123pan /mnt/hgfs
```

#### 6.1.6.3.2 自动挂载 {#自动挂载}

编辑 **/etc/fstab** 文件。添加以下挂载条目（请将 `123pan` 替换为实际的共享文件夹名称）：

```sh,label=sh
.host:/123pan      /mnt/hgfs    fusefs  rw,mountprog=/usr/local/bin/vmhgfs-fuse,allow_other,failok 0 0
```

系统将自动挂载 VMware 共享目录。

挂载 fstab 中所有未挂载的文件系统，检查有无错误（如果没有错误输出则正常），错误的配置可能导致系统无法正常启动：

```sh,label=sh
# mount -al
```

### 6.1.6.4 查看共享文件夹 {#查看共享文件夹}

列出已挂载的 VMware 共享文件夹内容：

```sh,label=sh
# ls /mnt/hgfs/
Downloads
# ls /mnt/hgfs/Downloads/
零跑
```

![FreeBSD VMware 共享文件夹](../../assets/vmware-shared-folder-2.png)

文件内容一致。

### 6.1.6.5 参考文献 {#参考文献}

- MaRcOGO. 解决 vmware 上 Ubuntu 共享文件夹[EB/OL]. (2022-07)[2026-03-26]. <https://www.cnblogs.com/MaRcOGO/p/16463460.html>. 介绍 VMware 共享文件夹配置方法。
- FreeBSD Forums. fuse: failed to open fuse device[EB/OL]. [2026-03-26]. <https://forums.freebsd.org/threads/fuse-failed-to-open-fuse-device.44544/>. 解决了 fuse 设备无法打开的问题（如 `fuse: failed to open fuse device: No such file or directory`），为共享文件夹配置提供了关键参考。
- FreeBSD Forums. VMware shared folders[EB/OL]. [2026-03-26]. <https://forums.freebsd.org/threads/vmware-shared-folders.10318/>. 详细介绍了 FreeBSD 下 VMware 共享文件夹的具体挂载方法。

## 6.1.7 故障排除与未竟事宜 {#故障排除与未竟事宜}

使用 VMware 安装和运行 FreeBSD 时，可能会遇到以下问题。

> **注意**
>
> 通过 Windows 远程桌面或其他 XRDP 工具远程连接另一台 Windows 桌面，再通过其上运行的 VMware 虚拟机操作 FreeBSD，鼠标可能出现异常。此为正常现象。

- 每次进入图形界面，窗口都会异常放大。

调整虚拟机的最大分辨率可解决该问题。

![VMware 安装 FreeBSD](../../assets/vmware-16.png)

硬件 → 显示 → 监视器 → 指定监视器设置 → 任意监视器的最大分辨率 (M)，由默认最大的 `2560 x 1600`（2.5K / WQXGA）改为其他较小值，也可以自定义数值。

- 没有声音

由于默认音量较低，加载声卡后若仍无声音，请将音量调至最大值后重新测试。
