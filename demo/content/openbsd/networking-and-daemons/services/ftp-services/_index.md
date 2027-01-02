+++
title = "FTP 服务"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/ftp-services/README.md"
nav_key = "openbsd/networking-and-daemons/services/ftp-services/_index.md"
edit_path = "networking-and-daemons/services/ftp-services/README.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "Samba", path = "@/openbsd/networking-and-daemons/services/file-services/samba.md" }
next = { title = "ftpd", path = "@/openbsd/networking-and-daemons/services/ftp-services/ftpd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# FTP 服务 {#ftp-服务}

FTP 服务页面：

- [ftpd](@/openbsd/networking-and-daemons/services/ftp-services/ftpd.md)
  启用并配置基本系统的 FTP 守护进程，涵盖身份验证、chroot 环境与访问策略。
- [proftp](@/openbsd/networking-and-daemons/services/ftp-services/proftpd.md)
  安装并配置功能丰富的 FTP 服务器，支持虚拟用户、ACL 和 TLS。
- [tftp](@/openbsd/networking-and-daemons/services/ftp-services/tftp.md)
  配置 `tftpd`，用于简单文件传输、PXE 引导与设备 provisioning。
- [vsftpd](@/openbsd/networking-and-daemons/services/ftp-services/vsftpd.md)
  部署精简且安全的 FTP 服务器，支持按用户配置与 TLS。
