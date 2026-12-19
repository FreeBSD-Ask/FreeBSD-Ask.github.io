+++
title = "B.3.审计系统"
template = "page.html"
weight = 170
date = 2026-12-17T11:01:24+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/fu-lu-b-an-quan-jia-gu/b.3.-shen-ji-xi-tong.md"
nav_key = "netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.3.-shen-ji-xi-tong"
edit_path = "fu-lu-b-an-quan-jia-gu/b.3.-shen-ji-xi-tong.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "B.2.注意事项", path = "@/netbsd-pkgsrc/fu-lu-b-an-quan-jia-gu/b.2.-zhu-yi-shi-xiang.md" }
next = { title = "附录 C 构建日志", path = "@/netbsd-pkgsrc/fu-lu-c-gou-jian-ri-zhi/_index.md" }
font_preload = [5, 6, 9, 10, 13, 27, 28, 29, 30, 257]
critical_text = "B.3.审计系统\nB.3.审计系统 { b 3 审计系统} 安全的假象比完全没有安全更糟。本节列出若干方法，用于确保所请求的安全特性确实有效。 这些说明是在一个源自 NetBSD 7（amd64）的系统上获取并测试的。你的结果可能不同。 B.3.1.检查 PIE { b 3 1 检查 pie} 构建为 PIE 的二进制文件所使用的 ELF 可执行文件类型会改变；未使用 PIE 时： 而下面构建为 PIE 的二进制文件则不同： 后一种结果才是预期结果。 B.3.2.检查 partial RELRO { b 3 2 检查 partial relro} 以下命令应列出一个名为 RELRO 的节： 如果设置了 且启用了 RELRO，现在会自动执行此检查。 B.3.3.检查 full RELRO { b 3 3 检查 full relro} 动态加载器在检测到 标志时会立即应用 RELRO： 要完全有效，这必须与 partial RELRO（见上文）结合使用。 如果设置了 ，现在会（在支持的地方）自动执行此检查。 B.3.4.检查 SSP { b 3 4 检查 ssp} 注意 用此方法检查 SSP 只在操作系统使用 时有效。近期的 NetBSD/FreeBSD/Linux 版本不使用 。 使用 SSP 构建目标文件、二进制文件和库，生成的文件中会多出额外符号： 这可以说明该程序确实是在支持 SSP 时构建的。\nB.3.审计系统 {#b-3-审计系统}\nB.3.1.检查 PIE {#b-3-1-检查-pie}\nB.3.2.检查 partial RELRO {#b-3-2-检查-partial-relro}\nB.3.3.检查 full RELRO {#b-3-3-检查-full-relro}\nB.3.4.检查 SSP {#b-3-4-检查-ssp}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# B.3.审计系统 {#b-3-审计系统}

安全的假象比完全没有安全更糟。本节列出若干方法，用于确保所请求的安全特性确实有效。

这些说明是在一个源自 NetBSD 7（amd64）的系统上获取并测试的。你的结果可能不同。

## B.3.1.检查 PIE {#b-3-1-检查-pie}

构建为 PIE 的二进制文件所使用的 ELF 可执行文件类型会改变；未使用 PIE 时：

```sh,label=sh
$ file /path/to/bin/ary
/path/to/bin/ary: ELF 64-bit LSB executable, x86-64, version 1 (SYSV), dynamically linked (uses shared libs), for NetBSD 7.0, not stripped
```

而下面构建为 PIE 的二进制文件则不同：

```sh,label=sh
$ file /path/to/pie/bin/ary
/path/to/pie/bin/ary: ELF 64-bit LSB shared object, x86-64, version 1 (SYSV), dynamically linked (uses shared libs), for NetBSD 7.0, not stripped
```

后一种结果才是预期结果。

## B.3.2.检查 partial RELRO {#b-3-2-检查-partial-relro}

以下命令应列出一个名为 RELRO 的节：

```sh,label=sh
$ objdump -p /path/to/bin/ary

/path/to/bin/ary:     file format elf64-x86-64

Program Header:
[...]
   RELRO off    0x0000000000000d78 vaddr 0x0000000000600d78 paddr 0x0000000000600d78 align 2**0
```

如果设置了 `PKG_DEVELOPER` 且启用了 RELRO，现在会自动执行此检查。

## B.3.3.检查 full RELRO {#b-3-3-检查-full-relro}

动态加载器在检测到 `BIND_NOW` 标志时会立即应用 RELRO：

```sh,label=sh
$ objdump -x /path/to/bin/ary

/path/to/bin/ary:     file format elf64-x86-64

Dynamic Section:
[...]
  BIND_NOW             0x0000000000000000
```

要完全有效，这必须与 partial RELRO（见上文）结合使用。

如果设置了 `PKG_DEVELOPER`，现在会（在支持的地方）自动执行此检查。

## B.3.4.检查 SSP {#b-3-4-检查-ssp}

> **注意**
>
> 用此方法检查 SSP 只在操作系统使用 `libssp` 时有效。近期的 NetBSD/FreeBSD/Linux 版本不使用 `libssp`。

使用 SSP 构建目标文件、二进制文件和库，生成的文件中会多出额外符号：

```sh,label=sh
$ nm /path/to/bin/ary
[...]
                 U __stack_chk_fail
0000000000600ea0 B __stack_chk_guard
```

这可以说明该程序确实是在支持 SSP 时构建的。

如果设置了 `PKG_DEVELOPER` 且启用了 SSP，现在会（在支持的地方）自动执行此检查。
