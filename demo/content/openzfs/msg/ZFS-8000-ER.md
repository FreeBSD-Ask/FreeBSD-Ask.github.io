+++
title = "消息 ID：ZFS-8000-ER"
template = "page.html"
weight = 182
date = 2026-10-18T20:45:22+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/msg/ZFS-8000-ER.md"
nav_key = "openzfs/msg/ZFS-8000-ER"
edit_path = "msg/ZFS-8000-ER.md"
updated = "2026-10-18T20:45:22+08:00"
prev = { title = "消息 ID：ZFS-8000-A5", path = "@/openzfs/msg/ZFS-8000-A5.md" }
next = { title = "消息 ID：ZFS-8000-EY", path = "@/openzfs/msg/ZFS-8000-EY.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "消息 ID：ZFS-8000-ER\n消息 ID：ZFS 8000 ER { 消息 id zfs 8000 er} ZFS 勘误 1 { zfs 勘误 1} 类型 兼容性 严重性 中等 描述 ZFS 池存在磁盘格式不兼容问题 自动响应 不会采取自动响应 影响 在使用 OpenZFS 0.6.3 或更新版本对池进行 scrub（清洗）之前，旧版本的 OpenZFS 或其他 ZFS 实现可能无法导入该池 建议系统管理员采取的操作 { 建议系统管理员采取的操作} 该池存在磁盘格式不兼容问题。必须使用当前版本的 ZFS 导入并 scrub 受影响的池。这将使池恢复到其他实现能够导入的状态。本勘误仅影响 ZFS 版本之间的兼容性，不会对用户数据造成风险。 ZFS 勘误 2 { zfs 勘误 2} 类型 兼容性 严重性 中等 描述 在异步销毁操作进行期间更新了 ZFS 软件包，导致池中存在磁盘格式不兼容问题 自动响应 不会采取自动响应 影响 在问题解决之前，无法导入该池 建议系统管理员采取的操作 { 建议系统管理员采取的操作 1} 必须将受影响的池回退到先前的 ZFS 版本，才能正确导入这些池。导入后，必须让所有异步销毁操作完成。随后就可以更新 ZFS 软件包，并由新版本软件正常导入该池。 回退到先前的 ZFS 版本，导入池，然后等待 属性降至零。这意味着所有未完成的异步销毁操作均已完成。 此时可以更新 ZFS 软件包并导入池。现\n消息 ID：ZFS-8000-ER {#消息-id-zfs-8000-er}\nZFS 勘误 #1 {#zfs-勘误-1}\n建议系统管理员采取的操作 {#建议系统管理员采取的操作}\nzpool status -x\nzpool scrub test\nzpool status -x\nZFS 勘误 #2 {#zfs-勘误-2}\n建议系统管理员采取的操作 {#建议系统管理员采取的操作-1}\nzpool import\nzpool get freeing\nZFS 勘误 #3 {#zfs-勘误-3}\n建议系统管理员采取的操作 {#建议系统管理员采取的操作-2}\nzpool status\nzfs send test/crypt1@snap1 | zfs receive -o encryption=on -o keyformat=passphrase -o keylocation=file:///path/to/keyfile test/newcrypt1\nzfs send -I test/crypt1@snap1 test/crypt1@snap5 | zfs receive test/newcrypt1\nzfs destroy -R test/crypt1\nzpool export test\nzpool import test\nzfs load-key -a\nzfs mount -a\nzpool status -x\nZFS 勘误 #4 {#zfs-勘误-4}\n建议系统管理员采取的操作 {#建议系统管理员采取的操作-3}\nzpool status\nzpool set feature@bookmark_v2=enabled test\necho 1 > /sys/module/zfs/parameters/zfs_disable_ivset_guid_check\nzfs send -Rw test/crypt1@snap1 | zfs receive test/newcrypt1\nzfs send -I test/crypt1@snap1 test/crypt1@snap5 | zfs receive test/newcrypt1\nzfs destroy -R test/crypt1\necho 0 > /sys/module/zfs/parameters/zfs_disable_ivset_guid_check\nzpool export test\nzpool import test\nzpool scrub # 等待完成\nzpool status -x\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 消息 ID：ZFS-8000-ER {#消息-id-zfs-8000-er}

## ZFS 勘误 #1 {#zfs-勘误-1}

| 类型   | 兼容性                                                                   |
| :---------: | :--------------------------------------------------------------------- |
| 严重性  | 中等                                                                    |
| 描述   | ZFS 池存在磁盘格式不兼容问题                                                   |
| 自动响应 | 不会采取自动响应                                                             |
| 影响   | 在使用 OpenZFS 0.6.3 或更新版本对池进行 scrub（清洗）之前，旧版本的 OpenZFS 或其他 ZFS 实现可能无法导入该池 |

### 建议系统管理员采取的操作 {#建议系统管理员采取的操作}

该池存在磁盘格式不兼容问题。必须使用当前版本的 ZFS 导入并 scrub 受影响的池。这将使池恢复到其他实现能够导入的状态。本勘误仅影响 ZFS 版本之间的兼容性，不会对用户数据造成风险。

```sh,label=sh
# zpool status -x
  pool: test
 state: ONLINE
status: Errata #1 detected.
action: To correct the issue run 'zpool scrub'.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-ER
  scan: none requested
config:

    NAME            STATE     READ WRITE CKSUM
    test            ONLINE    0    0     0
      raidz1-0      ONLINE    0    0     0
        vdev0       ONLINE    0    0     0
        vdev1       ONLINE    0    0     0
        vdev2       ONLINE    0    0     0
        vdev3       ONLINE    0    0     0

errors: No known data errors

# zpool scrub test

# zpool status -x
all pools are healthy
```

## ZFS 勘误 #2 {#zfs-勘误-2}

| 类型   | 兼容性                                       |
| :---------: | :----------------------------------------- |
| 严重性  | 中等                                        |
| 描述   | 在异步销毁操作进行期间更新了 ZFS 软件包，导致池中存在磁盘格式不兼容问题 |
| 自动响应 | 不会采取自动响应                                |
| 影响   | 在问题解决之前，无法导入该池                           |

### 建议系统管理员采取的操作 {#建议系统管理员采取的操作-1}

必须将受影响的池回退到先前的 ZFS 版本，才能正确导入这些池。导入后，必须让所有异步销毁操作完成。随后就可以更新 ZFS 软件包，并由新版本软件正常导入该池。


```sh,label=sh
# zpool import
  pool: test
    id: 1165955789558693437
 state: ONLINE
status: Errata #2 detected.
action: The pool cannot be imported with this version of ZFS due to
        an active asynchronous destroy.  Revert to an earlier version
        and allow the destroy to complete before updating.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-ER
config:

    test           ONLINE
      raidz1-0     ONLINE
        vdev0      ONLINE
        vdev1      ONLINE
        vdev2      ONLINE
        vdev3      ONLINE
```

回退到先前的 ZFS 版本，导入池，然后等待 `freeing` 属性降至零。这意味着所有未完成的异步销毁操作均已完成。

```sh,label=sh
# zpool get freeing
NAME  PROPERTY  VALUE    SOURCE
test  freeing   0        default
```

此时可以更新 ZFS 软件包并导入池。现在可以在线修复磁盘上的格式不兼容问题，如 [勘误 #1](https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-ER/index.html#1) 所述。

## ZFS 勘误 #3 {#zfs-勘误-3}

| 类型   | 兼容性                                                                                |
| :---------: | :---------------------------------------------------------------------------------- |
| 严重性  | 中等                                                                                 |
| 描述   | 加密数据集存在磁盘格式不兼容问题                                                               |
| 自动响应 | 不会采取自动响应                                                                         |
| 影响   | 无法挂载或以写入方式打开在 ZFS 软件包更新之前创建的加密数据集。该勘误影响 ZFS 正确执行原始发送的能力，因此这些数据集上的该功能已被禁用 |

### 建议系统管理员采取的操作 {#建议系统管理员采取的操作-2}

受影响池的系统管理员需要重新创建所有在新版本 ZFS 使用之前创建的加密数据集。这可以通过使用 `zfs send` 和 `zfs receive` 完成。但请注意，备份不能使用原始 `zfs send -w`，因为这会保留磁盘上的不兼容问题。系统管理员还可以使用常规工具将数据备份到新的加密数据集中。新版本的 ZFS 会阻止向受影响的数据集写入新数据，但仍可以以只读方式挂载。

```sh,label=sh
# zpool status
  pool: test
    id: 1165955789558693437
 state: ONLINE
status: Errata #3 detected.
action: To correct the issue backup existing encrypted datasets to new
        encrypted datasets and destroy the old ones.
   see: https://openzfs.github.io/openzfs-docs/msg/ZFS-8000-ER
config:

    test           ONLINE
      raidz1-0     ONLINE
        vdev0      ONLINE
        vdev1      ONLINE
        vdev2      ONLINE
        vdev3      ONLINE
```

导入池并将所有现有加密数据集备份到新的数据集中。为确保新数据集重新加密，请确保将其接收到加密根之下，或使用 `zfs receive -o encryption=on`，然后销毁源数据集。


```sh,label=sh
# zfs send test/crypt1@snap1 | zfs receive -o encryption=on -o keyformat=passphrase -o keylocation=file:///path/to/keyfile test/newcrypt1
# zfs send -I test/crypt1@snap1 test/crypt1@snap5 | zfs receive test/newcrypt1
# zfs destroy -R test/crypt1
```

可以以读写方式挂载并正常使用新的数据集。重新导入池后，勘误将被解决；仅在发现另一个存在勘误的数据集时，才会再次显示警告。为确保所有数据集均为新版本，请重新导入池，加载所有密钥，挂载所有加密数据集，并检查 `zpool status`。


```sh,label=sh
# zpool export test
# zpool import test
# zfs load-key -a
Enter passphrase for 'test/crypt1':
1 / 1 key(s) successfully loaded
# zfs mount -a
# zpool status -x
all pools are healthy
```

## ZFS 勘误 #4 {#zfs-勘误-4}

| 类型   | 兼容性                                                                                       |
| :---------: | :----------------------------------------------------------------------------------------- |
| 严重性  | 中等                                                                                        |
| 描述   | 加密数据集存在磁盘格式不兼容问题                                                                   |
| 自动响应 | 不会采取自动响应                                                                                |
| 影响   | 在 ZFS 软件包更新之前创建的加密数据集无法通过原始发送备份到更新的系统。这些数据集也无法接收额外的快照。在启用 `bookmark_v2` 功能之前，无法创建新的加密数据集 |

### 建议系统管理员采取的操作 {#建议系统管理员采取的操作-3}

首先，受影响池的系统管理员需要在其池上启用 `bookmark_v2` 功能。启用此功能后，在创建任何新书签后，以前版本的 ZFS 软件将无法导入（包括只读导入）该池。如果池中没有加密数据集，则这是唯一需要的步骤。如果存在现有加密数据集，则管理员需要备份这些数据集。这可以通过多种方式完成。可以像平常一样使用非原始的 `zfs send` 和 `zfs receive`，也可以使用传统备份工具。现有加密数据集的原始接收以及向现有加密数据集的原始接收当前处于禁用状态，因为 ZFS 无法保证流和现有数据集来自一致的来源。可以禁用该检查，从而让 ZFS 接收这些流。但请注意，如果在多次增量备份过程中混合使用原始和非原始接收，可能会导致数据集出现由于身份验证错误而无法访问的数据。要禁用此限制，请将模块参数 `zfs_disable_ivset_guid_check` 设置为 1。以这种方式接收的流（以及升级前接收的任何流）需要通过读取数据手动检查，以确保数据未损坏。请注意，`zpool scrub` 无法用于此目的，因为 scrub 不会检查加密认证码。有关此问题的更多信息，请参阅 zfs 手册页中关于 `zfs receive` 的部分，其中描述了原始发送的限制。


```sh,label=sh
# zpool status
  pool: test
 state: ONLINE
status: Errata #4 detected.
        Existing encrypted datasets contain an on-disk incompatibility
        which needs to be corrected.
action: To correct the issue enable the bookmark_v2 feature and backup
        any existing encrypted datasets to new encrypted datasets and
        destroy the old ones. If this pool does not contain any
        encrypted datasets, simply enable the bookmark_v2 feature.
   see: http://openzfs.github.io/openzfs-docs/msg/ZFS-8000-ER
  scan: none requested
config:

        NAME           STATE     READ WRITE CKSUM
        test           ONLINE       0     0     0
          /root/vdev0  ONLINE       0     0     0

errors: No known data errors
```

导入池并启用 `bookmark_v2` 功能。然后将所有现有加密数据集备份到新的数据集中。这可以使用传统工具或通过 `zfs send` 完成。当使用原始发送时，需要在接收端将 `zfs_disable_ivset_guid_check` 设置为 1。完成后，应销毁原来的数据集。

```sh,label=sh
# zpool set feature@bookmark_v2=enabled test
# echo 1 > /sys/module/zfs/parameters/zfs_disable_ivset_guid_check
# zfs send -Rw test/crypt1@snap1 | zfs receive test/newcrypt1
# zfs send -I test/crypt1@snap1 test/crypt1@snap5 | zfs receive test/newcrypt1
# zfs destroy -R test/crypt1
# echo 0 > /sys/module/zfs/parameters/zfs_disable_ivset_guid_check
```

重新导入池后，勘误将被解决，仅在发现另一个存在勘误的数据集时，才会再次显示警告。要检查所有数据集是否已修复，请执行 `zfs list -t all`，并在完成后检查 `zpool status`。

```sh,label=sh
# zpool export test
# zpool import test
# zpool scrub # 等待完成
# zpool status -x
all pools are healthy
```



