+++
title = "FreeBSD 10.2-RELEASE 签名校验文件"
template = "page.html"
weight = 234
date = 2026-12-16T21:23:31+08:00
updated = 2026-12-16T21:23:31+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-relnotes-CN/edit/main/10.2R/signatures.md"
nav_key = "relnotes/10.2R/signatures.md"
edit_path = "10.2R/signatures.md"
updated = "2026-12-16T21:23:31+08:00"
prev = { title = "FreeBSD 10.2-RELEASE 勘误", path = "@/relnotes/10.2R/errata.md" }
next = { title = "FreeBSD 10.2-RELEASE 发布计划", path = "@/relnotes/10.2R/schedule.md" }
font_preload = [5, 6, 7, 9, 11, 13, 27, 28, 29, 30, 257]
+++
# FreeBSD 10.2-RELEASE 签名校验文件 {#freebsd-10-2-release-签名校验文件}

## 已签名的校验和签名 {#已签名的校验和签名}

本页包含 FreeBSD 10.2 的 PGP 签名校验和文件的链接。

请注意，提供 `MD5` 校验和是为了在下载时快速检测镜像是否损坏。切勿仅用 `MD5` 校验和来完整验证镜像，应始终使用 `SHA256` 校验和进行完整验证。

## 安装镜像校验和 {#安装镜像校验和}

| 架构 | `SHA256` | `MD5` |
| :--: | :------: | :---: |
| amd64 (x86_64) | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-amd64.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-amd64.asc) |
| i386 | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-i386.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-i386.asc) |
| ia64 | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-ia64.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-ia64.asc) |
| powerpc | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-powerpc.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-powerpc.asc) |
| powerpc64 | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-powerpc-powerpc64.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-powerpc-powerpc64.asc) |
| sparc64 | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-sparc64.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-sparc64.asc) |

## 虚拟机镜像校验和 {#虚拟机镜像校验和}

| 架构 | `SHA256` | `MD5` |
| :--: | :------: | :---: |
| amd64 (x86_64) | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-amd64-vm.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-amd64-vm.asc) |
| i386 | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-i386-vm.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-i386-vm.asc) |

## SD 卡镜像校验和 {#sd-卡镜像校验和}

| 板卡名称 | `SHA256` | `MD5` |
| :------: | :------: | :---: |
| BEAGLEBONE | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-arm-armv6-BEAGLEBONE.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-arm-armv6-BEAGLEBONE.asc) |
| CUBOX/HUMMINGBOARD | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-arm-armv6-CUBOX-HUMMINGBOARD.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-arm-armv6-CUBOX-HUMMINGBOARD.asc) |
| GUMSTIX | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-arm-armv6-GUMSTIX.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-arm-armv6-GUMSTIX.asc) |
| PANDABOARD | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-arm-armv6-PANDABOARD.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-arm-armv6-PANDABOARD.asc) |
| RPI-B | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-arm-armv6-RPI-B.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-arm-armv6-RPI-B.asc) |
| WANDBOARD | [SHA256](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.SHA256-FreeBSD-10.2-RELEASE-arm-armv6-WANDBOARD.asc) | [MD5](https://www.freebsd.org/releases/10.2R/checksums/CHECKSUM.MD5-FreeBSD-10.2-RELEASE-arm-armv6-WANDBOARD.asc) |
