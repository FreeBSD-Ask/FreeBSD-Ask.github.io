+++
title = "在 Arch Linux 中启用 ZFS 支持"
sort_by = "weight"
template = "section.html"
weight = 1
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openzfs-docs-cn/edit/main/ArchLinux/index.md"
nav_key = "openzfs/ArchLinux/index"
edit_path = "ArchLinux/index.md"
updated = "2026-10-20T15:16:34+08:00"
prev = { title = "构建以 ZFS 为根文件系统的 Alpine Linux", path = "@/openzfs/AlpineLinux/RootonZFS.md" }
next = { title = "构建以 ZFS 为根文件系统的 Arch Linux", path = "@/openzfs/ArchLinux/ArchLinuxRoot.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "在 Arch Linux 中启用 ZFS 支持\n在 Arch Linux 中启用 ZFS 支持 { 在 arch linux 中启用 zfs 支持} 支持 { 支持} 你可以通过邮件列表或 Libera Chat 上的 IRC 频道与社区取得联系。 如果对本指南有错误报告或功能建议，请提交新 issue 并提及 @ne9z。 概览 { 概览} 由于许可不兼容，ZFS 并未包含在 Arch Linux 官方仓库中。 ZFS 支持由第三方 archzfs 仓库 提供。 安装 { 安装} 参见 Archlinux Wiki。 以 ZFS 为根文件系统 { 以 zfs 为根文件系统} ZFS 可以作为 Arch Linux 的根文件系统使用。安装指南参见构建以 ZFS 为根文件系统的 Arch Linux。 参与贡献 { 参与贡献} 1. Fork 并克隆本仓库。 2. 安装工具： 3. 完成你的修改。 4. 测试： 5. 使用 提交到分支， ，然后创建 PR 并提及 @ne9z。\n在 Arch Linux 中启用 ZFS 支持 {#在-arch-linux-中启用-zfs-支持}\n支持 {#支持}\n概览 {#概览}\n安装 {#安装}\n以 ZFS 为根文件系统 {#以-zfs-为根文件系统}\n参与贡献 {#参与贡献}\nOpenZFS 中文文档\n编辑日志\n目录\n术语表\n概述\n在 Alpine Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Alpine Linux\n在 Arch Linux 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Arch Linux\n在 Debian 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Debian 13 (Trixie)\nDebian GNU Linux initrd 文档\n构建以 ZFS 为根文件系统的 Debian 12 (Bookworm)\n构建以 ZFS 为根文件系统的 Debian 11 (Bullseye)\n构建以 ZFS 为根文件系统的 Debian 10 (Buster)\n构建以 ZFS 为根文件系统的 Debian 9 (Stretch)\n在 Fedora 中启用 ZFS 支持\n构建以 ZFS 为根文件系统的 Fedora\nFreeBSD 中的 ZFS 支持\n在 NixOS 中启用 ZFS 支持"
+++
# 在 Arch Linux 中启用 ZFS 支持 {#在-arch-linux-中启用-zfs-支持}

## 支持 {#支持}

你可以通过[邮件列表](@/openzfs/Project-and-Community/MailingLists.md)或 Libera Chat 上的 `#zfsonlinux` IRC 频道与社区取得联系。

如果对本指南有错误报告或功能建议，请[提交新 issue 并提及 @ne9z](https://github.com/openzfs/openzfs-docs/issues/new?body=@ne9z,%20I%20have%20the%20following%20issue%20with%20the%20Arch%20Linux%20ZFS%20HOWTO:)。

## 概览 {#概览}

由于许可不兼容，ZFS 并未包含在 Arch Linux 官方仓库中。

ZFS 支持由第三方 [archzfs 仓库](https://github.com/archzfs/archzfs) 提供。

## 安装 {#安装}

参见 [Archlinux Wiki](https://wiki.archlinux.org/title/ZFS)。

## 以 ZFS 为根文件系统 {#以-zfs-为根文件系统}

ZFS 可以作为 Arch Linux 的根文件系统使用。安装指南参见[构建以 ZFS 为根文件系统的 Arch Linux](@/openzfs/ArchLinux/ArchLinuxRoot.md)。

## 参与贡献 {#参与贡献}

1. Fork 并克隆[本仓库](https://github.com/openzfs/openzfs-docs)。

2. 安装工具：

```sh,label=sh
   sudo pacman -S --needed python-pip make

   pip3 install -r docs/requirements.txt

   # 将 ~/.local/bin 添加到 "${PATH}"，例如在 ~/.bashrc 中加入：
   [ -d "${HOME}"/.local/bin ] && export PATH="${HOME}"/.local/bin:"${PATH}"
```

3. 完成你的修改。

4. 测试：

```sh,label=sh
   cd docs
   make html
   sensible-browser _build/html/index.html
```

5. 使用 `git commit --signoff` 提交到分支，`git push`，然后创建 PR 并提及 @ne9z。
