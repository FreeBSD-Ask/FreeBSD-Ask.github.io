+++
title = "zpool-get(8)"
template = "page.html"
weight = 149
date = 2026-10-20T12:32:47+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/man/8/zpool-get.8.md"
nav_key = "openzfs/man/8/zpool-get.8"
edit_path = "man/8/zpool-get.8.md"
updated = "2026-10-20T12:32:47+08:00"
prev = { title = "zpool-export(8)", path = "@/openzfs/man/8/zpool-export.8.md" }
next = { title = "zpool-history(8)", path = "@/openzfs/man/8/zpool-history.8.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
critical_text = "zpool-get(8)\nzpool get(8) { zpool get 8} 名称 { 名称} — 获取 ZFS 存储池的属性 是 的历史别名。 概述 { 概述} 说明 { 说明} { zpool get hp j json int json pool key guid o field field all property property pool} 获取指定存储池的给定属性列表（使用 时为全部属性）。这些属性以以下字段显示： — 存储池的名称。 — 属性名。 — 属性值。 — 属性来源， 或 。 更多可用池属性的信息参见 zpoolprops(7) 手册页。 、 { j、 json json int json pool key guid} 以 JSON 格式显示属性列表。指定 可以在 JSON 输出中以整数而不是字符串形式显示数字。指定 可以用池 GUID 作为池对象的键，而不是用池名。 { h} 脚本模式。不显示表头，各字段用单个制表符而不是任意空白分隔。 { o field} 要显示的列的逗号分隔列表（默认值: 、 、 、 ）。 { p} 以可解析的（精确）数值显示数字。 { zpool get hp j json int o field field all property property pool all vdevs vdev} 获取指定池中指定 vdev 的给定属性列表（使用 时为全部属\nzpool-get(8) {#zpool-get-8}\n名称 {#名称}\n概述 {#概述}\n说明 {#说明}\n`zpool get [-Hp] [-j [--json-int, --json-pool-key-guid]] [-o field[,field]…] all | property[,property]… [pool…]` {#zpool-get-hp-j-json-int-json-pool-key-guid-o-field-field-all-property-property-pool}\n`-j`、`--json [--json-int, --json-pool-key-guid]` {#j、-json-json-int-json-pool-key-guid}\n`-H` {#h}\n`-o field` {#o-field}\n`-p` {#p}\n`zpool get [-Hp] [-j [--json-int]] [-o field[,field]…] all | property[,property]… pool [all-vdevs | vdev…]` {#zpool-get-hp-j-json-int-o-field-field-all-property-property-pool-all-vdevs-vdev}\n`-j`、`--json [--json-int]` {#j、-json-json-int}\n`-H` {#h-1}\n`-o field` {#o-field-1}\n`-p` {#p-1}\n`zpool set property=value pool` {#zpool-set-property-value-pool}\n`zpool set property=value pool vdev` {#zpool-set-property-value-pool-vdev}\n参考文献 {#参考文献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# zpool-get(8) {#zpool-get-8}

## 名称 {#名称}

`zpool-get` — 获取 ZFS 存储池的属性

`zpool-set(8)` 是 `zpool-get(8)` 的历史别名。

## 概述 {#概述}

```sh,label=sh
zpool get [-Hp] [-j [--json-int, --json-pool-key-guid]] [-o field[,field]…] all | property[,property]… [pool…]
```

```sh,label=sh
zpool get [-Hp] [-j [--json-int]] [-o field[,field]…] all | property[,property]… pool [all-vdevs | vdev…]
```

```sh,label=sh
zpool set property=value pool
```

```sh,label=sh
zpool set property=value pool vdev
```

## 说明 {#说明}

### `zpool get [-Hp] [-j [--json-int, --json-pool-key-guid]] [-o field[,field]…] all | property[,property]… [pool…]` {#zpool-get-hp-j-json-int-json-pool-key-guid-o-field-field-all-property-property-pool}

获取指定存储池的给定属性列表（使用 `all` 时为全部属性）。这些属性以以下字段显示：

* `name` — 存储池的名称。
* `property` — 属性名。
* `value` — 属性值。
* `source` — 属性来源，`default` 或 `local`。

更多可用池属性的信息参见 zpoolprops(7) 手册页。

#### `-j`、`--json [--json-int, --json-pool-key-guid]` {#j、-json-json-int-json-pool-key-guid}

以 JSON 格式显示属性列表。指定 `--json-int` 可以在 JSON 输出中以整数而不是字符串形式显示数字。指定 `--json-pool-key-guid` 可以用池 GUID 作为池对象的键，而不是用池名。

#### `-H` {#h}

脚本模式。不显示表头，各字段用单个制表符而不是任意空白分隔。

#### `-o field` {#o-field}

要显示的列的逗号分隔列表（默认值: `name`、`property`、`value`、`source`）。

#### `-p` {#p}

以可解析的（精确）数值显示数字。

### `zpool get [-Hp] [-j [--json-int]] [-o field[,field]…] all | property[,property]… pool [all-vdevs | vdev…]` {#zpool-get-hp-j-json-int-o-field-field-all-property-property-pool-all-vdevs-vdev}

获取指定池中指定 vdev 的给定属性列表（使用 `all` 时为全部属性，使用 `all-vdevs` 时为全部 vdev）。这些属性以以下字段显示：

* `name` — vdev 的名称。
* `property` — 属性名。
* `value` — 属性值。
* `source` — 属性来源，`default` 或 `local`。

更多可用池属性的信息参见 vdevprops(7) 手册页。

#### `-j`、`--json [--json-int]` {#j、-json-json-int}

以 JSON 格式显示属性列表。指定 `--json-int` 可以在 JSON 输出中以整数而不是字符串形式显示数字。

#### `-H` {#h-1}

脚本模式。不显示表头，各字段用单个制表符而不是任意空白分隔。

#### `-o field` {#o-field-1}

要显示的列的逗号分隔列表（默认值: `name`、`property`、`value`、`source`）。

#### `-p` {#p-1}

以可解析的（精确）数值显示数字。

### `zpool set property=value pool` {#zpool-set-property-value-pool}

在指定的池上设置给定的属性。可以设置哪些属性以及可接受的取值，参见 zpoolprops(7) 手册页。

### `zpool set property=value pool vdev` {#zpool-set-property-value-pool-vdev}

在指定池中的指定 vdev 上设置给定的属性。可以设置哪些属性以及可接受的取值，参见 vdevprops(7) 手册页。

## 参考文献 {#参考文献}

vdevprops(7)、zpool-features(7)、zpoolprops(7)、zpool-list(8)

2024 年 10 月 12 日

