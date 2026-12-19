+++
title = "RAM Disk Configuration（内存盘配置）"
template = "page.html"
weight = 37
date = 2026-07-22T13:39:30+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/ram-disk.md"
nav_key = "uefi/advanced/ram-disk"
edit_path = "advanced/ram-disk.md"
updated = "2026-07-22T13:39:30+08:00"
prev = { title = "Embedded Controller（嵌入式控制器）", path = "@/uefi/advanced/embedded-controller.md" }
next = { title = "Tls Auth Configuration（Tls 认证配置）", path = "@/uefi/advanced/tls-auth.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "RAM Disk Configuration（内存盘配置）\nRAM Disk Configuration（内存盘配置） { ram disk configuration 内存盘配置} 添加或移除内存盘。 Disk Memory Type:（磁盘内存类型） { disk memory type 磁盘内存类型} 选项： Boot Service Data（启动服务数据） Reserved（保留） 说明： 指定从系统可用内存池中使用的内存类型，以创建磁盘。 Create Raw（创建 Raw） { create raw 创建 raw} 创建一个裸内存盘。 Create from file（从文件中创建） { create from file 从文件中创建} 从指定文件创建内存盘。 Remove selected RAM disk(s)（移除所选的内存盘） { remove selected ram disk s 移除所选的内存盘} 移除所选的内存盘。\nRAM Disk Configuration（内存盘配置） {#ram-disk-configuration-内存盘配置}\nDisk Memory Type:（磁盘内存类型） {#disk-memory-type-磁盘内存类型}\nCreate Raw（创建 Raw） {#create-raw-创建-raw}\nCreate from file（从文件中创建） {#create-from-file-从文件中创建}\nRemove selected RAM disk(s)（移除所选的内存盘） {#remove-selected-ram-disk-s-移除所选的内存盘}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# RAM Disk Configuration（内存盘配置） {#ram-disk-configuration-内存盘配置}

添加或移除内存盘。

## Disk Memory Type:（磁盘内存类型） {#disk-memory-type-磁盘内存类型}

选项：

Boot Service Data（启动服务数据）

Reserved（保留）

说明：

指定从系统可用内存池中使用的内存类型，以创建磁盘。

## Create Raw（创建 Raw） {#create-raw-创建-raw}

创建一个裸内存盘。

## Create from file（从文件中创建） {#create-from-file-从文件中创建}

从指定文件创建内存盘。

## Remove selected RAM disk(s)（移除所选的内存盘） {#remove-selected-ram-disk-s-移除所选的内存盘}

移除所选的内存盘。
