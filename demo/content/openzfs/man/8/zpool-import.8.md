+++
title = "zpool-import(8)"
template = "page.html"
weight = 151
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-import.8.md"
nav_key = "openzfs/man/8/zpool-import.8"
edit_path = "man/8/zpool-import.8.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "zpool-history(8)", path = "@/openzfs/man/8/zpool-history.8.md" }
next = { title = "zpool-initialize(8)", path = "@/openzfs/man/8/zpool-initialize.8.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-import(8)\nzpool import(8) { zpool import 8} 名称 { 名称} — 导入 ZFS 存储池或列出可用的存储池 概述 { 概述} 说明 { 说明} { zpool import d d dir device} 列出可供导入的存储池。如果未指定 或 选项，该命令会在 Linux 上使用 libblkid、在 FreeBSD 上使用 geom 搜索设备。 选项可以指定多次，此时会搜索所有目录。如果设备看起来属于某个已导出的池，该命令会显示该池的摘要，其中包括池名、数字标识符，以及每个设备或文件的 vdev 布局与该设备的当前健康状况。除非指定 选项，否则不会列出已销毁的池（即此前用 命令销毁的池）。 数字标识符是唯一的，当有多个同名的已导出池可用时，可以用它代替池名。 { c cachefile} 从给定的 读取配置，该文件由 池属性创建。此时使用该 ，而不搜索设备。 { d dir device} 使用 ，或在 中搜索设备或文件。 选项可以指定多次。 { d} 仅列出已销毁的池。 { zpool import a dflmmn f ntx rewind to checkpoint c cachefile d dir device o mntopts o property value r root s} 导入在搜索目录中找到的所有池。该命令与上一条命令相同，区别在于它\nzpool-import(8) {#zpool-import-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`zpool import [-D] [-d dir|device]…` {#zpool-import-d-d-dir-device}\n`-c cachefile` {#c-cachefile}\n`-d dir|device` {#d-dir-device}\n`-D` {#d}\n`zpool import -a [-DflmMN] [-F [-nTX]] [--rewind-to-checkpoint] [-c cachefile|-d dir|device] [-o mntopts] [-o property=value]… [-R root] [-s]` {#zpool-import-a-dflmmn-f-ntx-rewind-to-checkpoint-c-cachefile-d-dir-device-o-mntopts-o-property-value-r-root-s}\n`-a` {#a}\n`-c cachefile` {#c-cachefile-1}\n`-d dir|device` {#d-dir-device-1}\n`-D` {#d-1}\n`-f` {#f}\n`-F` {#f-1}\n`-l` {#l}\n`-m` {#m}\n`-M` {#m-1}\n`-n` {#n}\n`-N` {#n-1}\n`-o mntopts` {#o-mntopts}\n`-o property=value` {#o-property-value}\n`-R root` {#r-root}\n`--rewind-to-checkpoint` {#rewind-to-checkpoint}\n`-s` {#s}\n`-X` {#x}\n`-T` {#t}\n`zpool import [-DflmMt] [-F [-nTX]] [--rewind-to-checkpoint] [-c cachefile|-d dir|device] [-o mntopts] [-o property=value]… [-R root] [-s] pool|id [newpool]` {#zpool-import-dflmmt-f-ntx-rewind-to-checkpoint-c-cachefile-d-dir-device-o-mntopts-o-property-value-r-root-s-pool-id-newpool}\n`-c cachefile` {#c-cachefile-2}\n`-d dir|device` {#d-dir-device-2}\n`-D` {#d-2}\n`-f` {#f-2}\n`-F` {#f-3}\n`-l` {#l-1}\n`-m` {#m-2}\n`-M` {#m-3}\n`-n` {#n-2}\n`-o mntopts` {#o-mntopts-1}\n`-o property=value` {#o-property-value-1}\n`-R root` {#r-root-1}\n`-s` {#s-1}\n`-X` {#x-1}\n`-T` {#t-1}\n`-t` {#t-2}\n示例 {#示例}\n示例 9：导入 ZFS 存储池 {#示例-9-导入-zfs-存储池}\nzpool import\nzpool import tank\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-import(8) {#zpool-import-8}

## 名称 {#名称}

`zpool-import` — 导入 ZFS 存储池或列出可用的存储池

## 概述 {#概述}

```sh,label=sh
zpool import [-D] [-d 目录|设备]…
```

```sh,label=sh
zpool import -a [-DflmMN] [-F [-nTX]] [--rewind-to-checkpoint] [-c 缓存文件|-d 目录|设备] [-o 挂载选项] [-o 属性=值]… [-R 根目录]
```

```sh,label=sh
zpool import [-DflmMt] [-F [-nTX]] [--rewind-to-checkpoint] [-c 缓存文件|-d 目录|设备] [-o 挂载选项] [-o 属性=值]… [-R 根目录] [-s] 池名|标识符 [新池名]
```

## 说明 {#说明}

### `zpool import [-D] [-d dir|device]…` {#zpool-import-d-d-dir-device}

列出可供导入的存储池。如果未指定 `-d` 或 `-c` 选项，该命令会在 Linux 上使用 libblkid、在 FreeBSD 上使用 geom 搜索设备。`-d` 选项可以指定多次，此时会搜索所有目录。如果设备看起来属于某个已导出的池，该命令会显示该池的摘要，其中包括池名、数字标识符，以及每个设备或文件的 vdev 布局与该设备的当前健康状况。除非指定 `-D` 选项，否则不会列出已销毁的池（即此前用 `zpool destroy` 命令销毁的池）。

数字标识符是唯一的，当有多个同名的已导出池可用时，可以用它代替池名。

#### `-c cachefile` {#c-cachefile}

从给定的 `cachefile` 读取配置，该文件由 `cachefile` 池属性创建。此时使用该 `cachefile`，而不搜索设备。

#### `-d dir|device` {#d-dir-device}

使用 `device`，或在 `dir` 中搜索设备或文件。`-d` 选项可以指定多次。

#### `-D` {#d}

仅列出已销毁的池。

### `zpool import -a [-DflmMN] [-F [-nTX]] [--rewind-to-checkpoint] [-c cachefile|-d dir|device] [-o mntopts] [-o property=value]… [-R root] [-s]` {#zpool-import-a-dflmmn-f-ntx-rewind-to-checkpoint-c-cachefile-d-dir-device-o-mntopts-o-property-value-r-root-s}

导入在搜索目录中找到的所有池。该命令与上一条命令相同，区别在于它会导入所有可用设备数量充足的池。除非指定 `-D` 选项，否则不会导入已销毁的池（即此前用 `zpool destroy` 命令销毁的池）。

#### `-a` {#a}

搜索并导入找到的所有池。

#### `-c cachefile` {#c-cachefile-1}

从给定的 `cachefile` 读取配置，该文件由 `cachefile` 池属性创建。此时使用该 `cachefile`，而不搜索设备。

#### `-d dir|device` {#d-dir-device-1}

使用 `device`，或在 `dir` 中搜索设备或文件。`-d` 选项可以指定多次。此选项与 `-c` 选项不兼容。

#### `-D` {#d-1}

仅导入已销毁的池。同时必须指定 `-f` 选项。

#### `-f` {#f}

强制导入，即使池看起来可能仍处于活动状态。

#### `-F` {#f-1}

恢复模式，用于无法导入的池。尝试丢弃最近的若干事务，使池恢复到可导入状态。并非所有损坏的池都能通过此选项恢复。如果恢复成功，被丢弃事务中的数据将不可挽回地丢失。如果池可导入或已导入，则忽略此选项。

#### `-l` {#l}

表示该命令在使池上线时，会为其尝试挂载的所有加密数据集请求加密密钥。注意，如果有任何数据集的 `keylocation` 为 `prompt`，该命令会阻塞，等待输入密钥。不指定此标志时，加密数据集在密钥加载之前将一直不可用。

#### `-m` {#m}

允许在日志设备缺失时导入池。由于日志设备会被丢弃，最近的事务可能丢失。

#### `-M` {#m-1}

允许即使存在对池运行并不关键的损坏元数据也能成功导入，例如文件或目录的间接块，或者一块 dnode。受影响的对象将变得无法访问，其空间会泄漏，并且可能无法删除。不指定此选项时，此类损坏会导致池无法导入。 **警告** ：此选项可能对池的健康造成极大危害，仅应作为最后手段使用。

#### `-n` {#n}

与 `-F` 恢复选项配合使用。用于判断无法导入的池能否再次变为可导入，但不会实际执行池恢复。有关池恢复模式的更多详情，参见上文的 `-F` 选项。

#### `-N` {#n-1}

导入池，但不挂载任何文件系统。

#### `-o mntopts` {#o-mntopts}

挂载池中的数据集时要使用的挂载选项列表，以逗号分隔。有关数据集属性与挂载选项的说明，参见 zfs(8)。

#### `-o property=value` {#o-property-value}

在导入的池上设置指定的属性。有关可用池属性的更多信息，参见 zpoolprops(7) 手册页。

#### `-R root` {#r-root}

将 `cachefile` 属性设为 `none`，并将 `altroot` 属性设为 `root`。

#### `--rewind-to-checkpoint` {#rewind-to-checkpoint}

将池回退到检查点状态。一旦使用此标志导入池，就无法撤销回退。检查点之后写入的所有更改与数据都会丢失！唯一的例外是启用了 `readonly` 挂载选项的情况。此时会以检查点状态打开池，管理员可以查看完全回退后池会呈现的样子。

#### `-s` {#s}

使用默认搜索路径扫描，不会查询 libblkid 缓存。可以通过设置 `ZPOOL_IMPORT_PATH` 环境变量来指定自定义搜索路径。

#### `-X` {#x}

与 `-F` 恢复选项配合使用。用于判断是否采取极端措施来寻找有效的 txg。这允许把池回滚到一个不再保证一致的 txg。在不一致的 txg 上导入的池可能包含无法纠正的校验和错误。有关池恢复模式的更多详情，参见上文的 `-F` 选项。 **警告** ：此选项可能对池的健康造成极大危害，仅应作为最后手段使用。

#### `-T` {#t}

指定用于回滚的 txg。隐含 `-FX`。有关池恢复模式的更多详情，参见上文的 `-X` 选项。 **警告** ：此选项可能对池的健康造成极大危害，仅应作为最后手段使用。

### `zpool import [-DflmMt] [-F [-nTX]] [--rewind-to-checkpoint] [-c cachefile|-d dir|device] [-o mntopts] [-o property=value]… [-R root] [-s] pool|id [newpool]` {#zpool-import-dflmmt-f-ntx-rewind-to-checkpoint-c-cachefile-d-dir-device-o-mntopts-o-property-value-r-root-s-pool-id-newpool}

导入指定的池。可以通过池名或数字标识符来标识池。如果指定了 `newpool`，则使用名称 `newpool` 导入该池；否则，将使用其导出时的名称导入。

如果设备在没有先运行 `zpool export` 的情况下从系统中移除，该设备会显示为可能仍处于活动状态。此时无法判断这是一次失败的导出，还是该设备确实正被另一台主机使用。要导入处于这种状态的池，必须指定 `-f` 选项。

#### `-c cachefile` {#c-cachefile-2}

从给定的 `cachefile` 读取配置，该文件由 `cachefile` 池属性创建。此时使用该 `cachefile`，而不搜索设备。

#### `-d dir|device` {#d-dir-device-2}

使用 `device`，或在 `dir` 中搜索设备或文件。`-d` 选项可以指定多次。此选项与 `-c` 选项不兼容。

#### `-D` {#d-2}

导入已销毁的池。同时必须指定 `-f` 选项。

#### `-f` {#f-2}

强制导入，即使池看起来可能仍处于活动状态。

#### `-F` {#f-3}

恢复模式，用于无法导入的池。尝试丢弃最近的若干事务，使池恢复到可导入状态。并非所有损坏的池都能通过此选项恢复。如果恢复成功，被丢弃事务中的数据将不可挽回地丢失。如果池可导入或已导入，则忽略此选项。

#### `-l` {#l-1}

表示该命令在使池上线时，会为其尝试挂载的所有加密数据集请求加密密钥。注意，如果有任何数据集的 `keylocation` 为 `prompt`，该命令会阻塞，等待输入密钥。不指定此标志时，加密数据集在密钥加载之前将一直不可用。

#### `-m` {#m-2}

允许在日志设备缺失时导入池。由于日志设备会被丢弃，最近的事务可能丢失。

#### `-M` {#m-3}

允许即使存在对池运行并不关键的损坏元数据也能成功导入，例如文件或目录的间接块，或者一块 dnode。受影响的对象将变得无法访问，其空间会泄漏，并且可能无法删除。不指定此选项时，此类损坏会导致池无法导入。 **警告** ：此选项可能对池的健康造成极大危害，仅应作为最后手段使用。

#### `-n` {#n-2}

与 `-F` 恢复选项配合使用。用于判断无法导入的池能否再次变为可导入，但不会实际执行池恢复。有关池恢复模式的更多详情，参见上文的 `-F` 选项。

#### `-o mntopts` {#o-mntopts-1}

挂载池中的数据集时要使用的挂载选项列表，以逗号分隔。有关数据集属性与挂载选项的说明，参见 zfs(8)。

#### `-o property=value` {#o-property-value-1}

在导入的池上设置指定的属性。有关可用池属性的更多信息，参见 zpoolprops(7) 手册页。

#### `-R root` {#r-root-1}

将 `cachefile` 属性设为 `none`，并将 `altroot` 属性设为 `root`。

#### `-s` {#s-1}

使用默认搜索路径扫描，不会查询 libblkid 缓存。可以通过设置 `ZPOOL_IMPORT_PATH` 环境变量来指定自定义搜索路径。

#### `-X` {#x-1}

与 `-F` 恢复选项配合使用。用于判断是否采取极端措施来寻找有效的 txg。这允许把池回滚到一个不再保证一致的 txg。在不一致的 txg 上导入的池可能包含无法纠正的校验和错误。有关池恢复模式的更多详情，参见上文的 `-F` 选项。 **警告** ：此选项可能对池的健康造成极大危害，仅应作为最后手段使用。

#### `-T` {#t-1}

指定用于回滚的 txg。隐含 `-FX`。有关池恢复模式的更多详情，参见上文的 `-X` 选项。 **警告** ：此选项可能对池的健康造成极大危害，仅应作为最后手段使用。

#### `-t` {#t-2}

与 `newpool` 配合使用。指定 `newpool` 是临时名称。临时池名会一直有效到导出为止。这确保在所有标签更新中都使用原来的池名，从而在导出后仍保留该名称。未显式指定时，还会设置 `-o cachefile=none`。

## 示例 {#示例}

### 示例 9：导入 ZFS 存储池 {#示例-9-导入-zfs-存储池}

以下命令显示可用的池，然后导入池 `tank` 供系统使用。该命令的结果与以下内容类似：

```sh,label=sh
# zpool import
  pool: tank
    id: 15451357997522795478
 state: ONLINE
action: The pool can be imported using its name or numeric identifier.
config:

        tank        ONLINE
          mirror    ONLINE
            sda     ONLINE
            sdb     ONLINE

# zpool import tank
```

## 参考文献 {#参考文献}

zpool-export(8)、zpool-list(8)、zpool-status(8)

2022 年 7 月 11 日
