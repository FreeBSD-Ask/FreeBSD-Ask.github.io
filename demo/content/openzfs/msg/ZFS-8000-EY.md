+++
title = "消息 ID：ZFS-8000-EY"
template = "page.html"
weight = 183
date = 2026-10-18T19:21:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/msg/ZFS-8000-EY.md"
nav_key = "openzfs/msg/ZFS-8000-EY"
edit_path = "msg/ZFS-8000-EY.md"
updated = "2026-10-18T19:21:56+08:00"
prev = { title = "消息 ID：ZFS-8000-ER", path = "@/openzfs/msg/ZFS-8000-ER.md" }
next = { title = "消息 ID：ZFS-8000-HC", path = "@/openzfs/msg/ZFS-8000-HC.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "消息 ID：ZFS-8000-EY\n消息 ID：ZFS 8000 EY { 消息 id zfs 8000 ey} ZFS 标签主机 ID 不匹配 { zfs 标签主机 id 不匹配} 类型 错误 严重性 重要 描述 该 ZFS 池上次被另一系统访问过 自动响应 不会采取自动响应 影响 ZFS 文件系统不可用 建议系统管理员采取的操作 { 建议系统管理员采取的操作} 该池曾被另一台主机写入，并且未从另一系统正常导出。在多台系统上同时主动导入同一池，会导致池损坏并进入不可恢复状态。要确定最后访问该池的系统，请运行 命令： 如果确定该池未被另一系统主动访问，则可以使用 的 选项强制导入该池。 详细信息 { 详细信息} 消息 ID： 表示该池无法导入，因为它上次被另一系统访问。请按照文档中的操作解决该问题。\n消息 ID：ZFS-8000-EY {#消息-id-zfs-8000-ey}\nZFS 标签主机 ID 不匹配 {#zfs-标签主机-id-不匹配}\n建议系统管理员采取的操作 {#建议系统管理员采取的操作}\nzpool import\nzpool import test\n详细信息 {#详细信息}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 消息 ID：ZFS-8000-EY {#消息-id-zfs-8000-ey}

## ZFS 标签主机 ID 不匹配 {#zfs-标签主机-id-不匹配}

| 类型   | 错误                   |
| :---------: | :-------------------- |
| 严重性  | 重要                  |
| 描述  | 该 ZFS 池上次被另一系统访问过 |
| 自动响应 | 不会采取自动响应           |
| 影响  | ZFS 文件系统不可用        |

## 建议系统管理员采取的操作 {#建议系统管理员采取的操作}

该池曾被另一台主机写入，并且未从另一系统正常导出。在多台系统上同时主动导入同一池，会导致池损坏并进入不可恢复状态。要确定最后访问该池的系统，请运行 `zpool import` 命令：

```sh,label=sh
# zpool import
  pool: test
    id: 14702934086626715962
 state: ONLINE
status: The pool was last accessed by another system.
action: The pool can be imported using its name or numeric identifier and
        the '-f' flag.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-EY
config:

        test              ONLINE
          c0t0d0          ONLINE

# zpool import test
cannot import 'test': pool may be in use from other system, it was last
accessed by 'tank' (hostid: 0x1435718c) on Fri Mar  9 15:42:47 2007
use '-f' to import anyway
```

如果确定该池未被另一系统主动访问，则可以使用 `zpool import` 的 `-f` 选项强制导入该池。

## 详细信息 {#详细信息}

消息 ID：`ZFS-8000-EY` 表示该池无法导入，因为它上次被另一系统访问。请按照文档中的操作解决该问题。
