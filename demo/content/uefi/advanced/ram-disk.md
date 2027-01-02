+++
title = "RAM Disk Configuration（内存盘配置）"
template = "page.html"
weight = 37
date = 2026-07-22T13:39:30+08:00
updated = 2026-07-22T13:39:30+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/ram-disk.md"
nav_key = "uefi/advanced/ram-disk.md"
edit_path = "advanced/ram-disk.md"
updated = "2026-07-22T13:39:30+08:00"
prev = { title = "Embedded Controller（嵌入式控制器）", path = "@/uefi/advanced/embedded-controller.md" }
next = { title = "Tls Auth Configuration（Tls 认证配置）", path = "@/uefi/advanced/tls-auth.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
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
