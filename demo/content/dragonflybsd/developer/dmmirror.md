+++
title = "Device Mapper 镜像目标"
template = "page.html"
weight = 40
date = 2026-12-18T01:26:09+08:00
updated = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/dmmirror.md"
nav_key = "dragonflybsd/developer/dmmirror.md"
edit_path = "developer/dmmirror.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "在 2008 年谷歌编程之夏期间增强 dma(8)", path = "@/dragonflybsd/developer/EnhanceDmaGSoC.md" }
next = { title = "谷歌编程之夏学生", path = "@/dragonflybsd/developer/GoogleSoCStudent.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
+++
# Device Mapper 镜像目标 {#device-mapper-镜像目标}

2011 年谷歌编程之夏 Adam Hoka

## 规范 {#规范}

版本 2

### 定义 {#定义}

- DM：Device Mapper（参见：http://sources.redhat.com/dm/）
- 卷：DM 对磁盘存储区域整体或部分的表示

### 需求 {#需求}

1.  镜像目标应实现 RAID 1。
2.  镜像中应能使用两个或多个卷。
3.  移除除一个卷以外的所有卷后，仍应产生可工作的卷。
4.  只要仍有可工作的卷存在，在线移除任何卷都应保持镜像工作。
5.  只要仍有一块或多块持有至少一个镜像卷的磁盘存在且健康，任何持有卷的磁盘故障都不应导致数据丢失或损坏。
6.  镜像目标的接口应与 LVM 工具集成。
7.  磁盘上存储的任何元数据都应在任何可能的非正常关机后保持一致。

## 写意图位图 {#写意图位图}

### 描述 {#描述}

块状态存储在位图数据结构中。每个块在位图中有 1 字节信息，典型块大小为 1MB。这样位图易于寻址。该字节的低 2 位最初用于状态。状态可以是 CLEAN、DIRTY。我们还可以存储 MODIFIED 标志，表示卷不同步时对该块进行了写入（以便更快恢复）。

## 布局 {#布局}

\[\[header: WIBM\]\[size\]\[primary/secondary\]\[serial\]\[crc32\]\]

## 读取位图 {#读取位图}

- 读取两个位图

- 验证签名（TODO 也许只在首次读取时？）

- 检查 CRC

  - 如果任一 CRC 无效 -> 使用另一个（TODO，如果 serial 不同怎么办？）
  - 如果两个 CRC 都无效 -> 麻烦！完全重新同步
  - 如果两个都有效：继续

- 检查 serial

  - 如果其中一个副本已过时，使用另一个
  - 如果匹配，我们有一个有效位图

## 写入位图 {#写入位图}

- 在内存中修改位图（递增 serial，溢出时为 1）
- 写入第一个副本，标记为主
- 此时刷新是个好主意！\[1\]
- 写入第二个副本，标记为次
- 此时刷新是个好主意！\[1\]

## 写入数据 {#写入数据}

- 在位图中设置 dirty 标志
- 如果运行在降级模式，还设置 MODIFIED 标志
- 写入实际数据
- 从位图中移除 dirty 位

\[1\] 这会不会影响性能？

## RAID1 目标设计文档 {#raid1-目标设计文档}

### 理由 {#理由}

首先我要实现一个“raid1”目标，它不像 Linux 镜像目标那样需要日志目标。未来我可以用这套代码/目标做出兼容的镜像目标。

### 实现细节 {#实现细节}

#### 数据结构 {#数据结构}

每个镜像分支（下文简称 leg）都有一个结构，包含目标在运行期间可能需要的任何信息。其中一些信息应保存到磁盘。这些结构放在链表（TAILQ）中，以便灵活移除/添加。O(n) 访问时间不应成为问题，因为我们不期望 leg 数量非常大。
