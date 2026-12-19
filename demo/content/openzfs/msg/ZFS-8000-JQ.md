+++
title = "消息 ID：ZFS-8000-JQ"
template = "page.html"
weight = 185
date = 2026-10-18T20:10:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/msg/ZFS-8000-JQ.md"
nav_key = "openzfs/msg/ZFS-8000-JQ"
edit_path = "msg/ZFS-8000-JQ.md"
updated = "2026-10-18T20:10:09+08:00"
prev = { title = "消息 ID：ZFS-8000-HC", path = "@/openzfs/msg/ZFS-8000-HC.md" }
next = { title = "消息 ID：ZFS-8000-K4", path = "@/openzfs/msg/ZFS-8000-K4.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "消息 ID：ZFS-8000-JQ\n消息 ID：ZFS 8000 JQ { 消息 id zfs 8000 jq} ZFS 池 I/O 故障 { zfs 池 i o 故障} 类型 错误 严重性 重要 描述 ZFS 池目前发生了无法恢复的 I/O 故障 自动响应 不会采取自动响应 影响 写入 I/O 无法处理 建议系统管理员采取的操作 { 建议系统管理员采取的操作} 该池发生了 I/O 故障。由于 ZFS 池属性 设置为 ，将继续处理读 I/O，但写入 I/O 仍被阻塞。有关 属性的更多信息，请参阅 zpoolprops(8) 手册页。需要手动干预以处理写入 I/O。可以通过运行 查看受影响的设备： 确认受影响的设备已连接后，运行 ，以重新允许对池的写入 I/O 操作： 如果 I/O 故障仍然发生，则池上的应用程序和命令可能会挂起。此时，可能需要重启系统以再次允许对池的 I/O 操作。 详细信息 { 详细信息} 消息 ID： 表示该池发生了 I/O 故障。请按照文档中的操作解决该问题。\n消息 ID：ZFS-8000-JQ {#消息-id-zfs-8000-jq}\nZFS 池 I/O 故障 {#zfs-池-i-o-故障}\n建议系统管理员采取的操作 {#建议系统管理员采取的操作}\nzpool status -x\nzpool clear test\n详细信息 {#详细信息}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 消息 ID：ZFS-8000-JQ {#消息-id-zfs-8000-jq}


## ZFS 池 I/O 故障 {#zfs-池-i-o-故障}

| 类型   | 错误                      |
| :---------: | :----------------------- |
| 严重性  | 重要                     |
| 描述   | ZFS 池目前发生了无法恢复的 I/O 故障 |
| 自动响应 | 不会采取自动响应               |
| 影响   | 写入 I/O 无法处理         |

## 建议系统管理员采取的操作 {#建议系统管理员采取的操作}

该池发生了 I/O 故障。由于 ZFS 池属性 `failmode` 设置为 `continue`，将继续处理读 I/O，但写入 I/O 仍被阻塞。有关 `failmode` 属性的更多信息，请参阅 zpoolprops(8) 手册页。需要手动干预以处理写入 I/O。可以通过运行 `zpool status -x` 查看受影响的设备：

```sh,label=sh
# zpool status -x
  pool: test
 state: FAULTED
status: There are I/O failures.
action: Make sure the affected devices are connected, then run 'zpool clear'.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-HC
 scrub: none requested
config:

        NAME        STATE     READ WRITE CKSUM
        test        FAULTED      0    13     0  insufficient replicas
          sda9      FAULTED      0     7     0  experienced I/O failures
          sdb9      ONLINE       0     0     0

errors: 1 data errors, use '-v' for a list
```

确认受影响的设备已连接后，运行 `zpool clear`，以重新允许对池的写入 I/O 操作：

```sh,label=sh
# zpool clear test
```

如果 I/O 故障仍然发生，则池上的应用程序和命令可能会挂起。此时，可能需要重启系统以再次允许对池的 I/O 操作。

## 详细信息 {#详细信息}

消息 ID：`ZFS-8000-JQ` 表示该池发生了 I/O 故障。请按照文档中的操作解决该问题。
