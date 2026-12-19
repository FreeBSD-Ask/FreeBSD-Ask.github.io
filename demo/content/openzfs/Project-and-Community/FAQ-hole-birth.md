+++
title = "FAQ：hole birth 缺陷"
template = "page.html"
weight = 38
date = 2026-10-21T18:11:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/Project-and-Community/FAQ-hole-birth.md"
nav_key = "openzfs/Project-and-Community/FAQ-hole-birth"
edit_path = "Project-and-Community/FAQ-hole-birth.md"
updated = "2026-10-21T18:11:56+08:00"
prev = { title = "常见问题解答", path = "@/openzfs/Project-and-Community/FAQ.md" }
next = { title = "邮件列表", path = "@/openzfs/Project-and-Community/MailingLists.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "FAQ：hole birth 缺陷\nFAQ：hole birth 缺陷 { faq hole birth 缺陷} 简要解释 { 简要解释} hole birth 特性存在（或曾存在）缺陷：如果从受影响的数据集执行 （或 ，因为它内部使用 ），接收端不会看到任何校验和或其他错误，但生成的目标快照将与源不一致。 ZoL 0.6.5.8 与 0.7.0 rc1（及更高）版本默认在 发送端 忽略导致此问题的损坏元数据。 常见问题 { 常见问题} 我的存储池启用了 hole birth，如何判断自己是否受影响？ { 我的存储池启用了 hole birth 如何判断自己是否受影响} 理论上可以计算是否存在受影响的文件，但需要抓取每个数据集中每个快照里每个文件的 输出，组合复杂度高得难以承受。（如果你确实想试，可以在此处找到一个概念验证。） 如果已经接收了受影响的快照，有没有不那么痛苦的修复方式？ { 如果已经接收了受影响的快照 有没有不那么痛苦的修复方式} 没有。所需的数据根本没有包含在发送流中，因此无法切实地原地重写。 详细解释 { 详细解释} hole birth 是一项用于加速 的特性。具体而言，ZFS 过去不存储文件中“空洞”（稀疏区域）创建时间的元数据，因此每次 都要包含所有空洞。 顾名思义，hole birth 增加了对空洞创建时所在事务组（txg）的跟踪，使 只需发送出生时间介于（起始快照 txg）与（结束快照 t\nFAQ：hole birth 缺陷 {#faq-hole-birth-缺陷}\n简要解释 {#简要解释}\n常见问题 {#常见问题}\n我的存储池启用了 hole_birth，如何判断自己是否受影响？ {#我的存储池启用了-hole-birth-如何判断自己是否受影响}\n如果已经接收了受影响的快照，有没有不那么痛苦的修复方式？ {#如果已经接收了受影响的快照-有没有不那么痛苦的修复方式}\n详细解释 {#详细解释}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# FAQ：hole birth 缺陷 {#faq-hole-birth-缺陷}

## 简要解释 {#简要解释}

hole_birth 特性存在（或曾存在）缺陷：如果从受影响的数据集执行 `zfs send -i`（或 `-R`，因为它内部使用 `-i`），接收端不会看到任何校验和或其他错误，但生成的目标快照将与源不一致。

ZoL 0.6.5.8 与 0.7.0-rc1（及更高）版本默认在 **发送端** 忽略导致此问题的损坏元数据。

## 常见问题 {#常见问题}

### 我的存储池启用了 hole_birth，如何判断自己是否受影响？ {#我的存储池启用了-hole-birth-如何判断自己是否受影响}

理论上可以计算是否存在受影响的文件，但需要抓取每个数据集中每个快照里每个文件的 `zdb` 输出，组合复杂度高得难以承受。（如果你确实想试，可以在[此处](https://github.com/rincebrain/hole_birth_test)找到一个概念验证。）

### 如果已经接收了受影响的快照，有没有不那么痛苦的修复方式？ {#如果已经接收了受影响的快照-有没有不那么痛苦的修复方式}

没有。所需的数据根本没有包含在发送流中，因此无法切实地原地重写。

## 详细解释 {#详细解释}

hole_birth 是一项用于加速 `zfs send -i` 的特性。具体而言，ZFS 过去不存储文件中“空洞”（稀疏区域）创建时间的元数据，因此每次 `zfs send -i` 都要包含所有空洞。

顾名思义，hole_birth 增加了对空洞创建时所在事务组（txg）的跟踪，使 `zfs send -i` 只需发送出生时间介于（起始快照 txg）与（结束快照 txg）之间的空洞，于是皆大欢喜。

不幸的是，hole_birth 在某些边缘情况下会“忘记”设置空洞的出生时间，从而将其记录为 0（这是 hole_birth 之前使用的值，本质上等同于“自文件创建以来”）。

这意味着，当你执行 `zfs send -i` 时，由于 `zfs send` 在发送给定快照时并不知晓周围的快照，它会把创建 txg 视为 0，并据此判断“它是 0，我之前肯定已经发送过它了”，于是不发送该空洞。

这样一来，接收端并不知道这些空洞应当存在，也就不会创建它们。这就会导致源与目标之间出现差异。

ZoL 0.6.5.8 与 0.7.0-rc1（及更高）版本默认忽略该元数据，并始终发送出生时间为 0 的空洞；可通过名为 `ignore_hole_birth` 或 `send_holes_without_birth_time` 的可调参数进行配置，OpenZFS 最终采用后者。ZoL 0.6.5.8 仅提供前者，但对于任何带有 `send_holes_without_birth_time` 的 ZoL 版本，二者指向同一个值，因此修改任意一个都有效。
