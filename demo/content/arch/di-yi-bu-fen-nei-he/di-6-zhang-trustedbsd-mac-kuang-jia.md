+++
title = "第 6 章 TrustedBSD MAC 框架"
template = "page.html"
weight = 12
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-6-zhang-trustedbsd-mac-kuang-jia.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-6-zhang-trustedbsd-mac-kuang-jia"
edit_path = "di-yi-bu-fen-nei-he/di-6-zhang-trustedbsd-mac-kuang-jia.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 5 章 SYSINIT 框架", path = "@/arch/di-yi-bu-fen-nei-he/di-5-zhang-sysinit-kuang-jia.md" }
next = { title = "第 7 章 虚拟内存系统", path = "@/arch/di-yi-bu-fen-nei-he/di-7-zhang-xu-ni-nei-cun-xi-tong.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 6 章 TrustedBSD MAC 框架\n第 6 章 TrustedBSD MAC 框架 { 第 6 章 trustedbsd mac 框架} 6.1. MAC 文档版权 { 6 1 mac 文档版权} 本文档由 Chris Costello 在 Safeport Network Services 和 Network Associates Laboratories（Network Associates, Inc. 的安全研究部）为 FreeBSD 项目开发，属于 DARPA CHATS 研究项目的一部分，依据 DARPA/SPAWAR 合同 N66001 01 C 8035（“CBOSS”）。 在满足以下条件的前提下，允许以源代码（SGML DocBook）和“已编译”形式（SGML、HTML、PDF、PostScript、RTF 等）再分发和使用本文档，无论是否经过修改： 1. 源代码（SGML DocBook）的再分发必须不加修改地保留上述版权声明、本条件列表以及以下免责声明，作为该文件的前几行。 2. 已编译形式（转换为其他 DTD、转换为 PDF、PostScript、RTF 及其他格式）的再分发，必须在文档和/或随分发提供的其他材料中复制上述版权声明、本条件列表以及以下免责声明。 重要 本文档由 NETWORKS ASSOCIATES TECHNOLOGY, INC 按“原样”提供，不提供任何明示或暗示的担保，包\n第 6 章 TrustedBSD MAC 框架 {#第-6-章-trustedbsd-mac-框架}\n6.1. MAC 文档版权 {#_6-1-mac-文档版权}\n6.2. 概述 {#_6-2-概述}\n6.3. 介绍 {#_6-3-介绍}\n6.4. 策略背景 {#_6-4-策略背景}\n6.5. MAC 框架内核架构 {#_6-5-mac-框架内核架构}\n6.5.1. 内核元素 {#_6-5-1-内核元素}\n6.5.2. 框架管理接口 {#_6-5-2-框架管理接口}\n6.5.3. 策略列表的并发与同步 {#_6-5-3-策略列表的并发与同步}\n6.5.4. 标签同步 {#_6-5-4-标签同步}\n6.5.5. 策略同步与并发 {#_6-5-5-策略同步与并发}\n6.5.6. 策略注册 {#_6-5-6-策略注册}\n6.5.7. 入口点 {#_6-5-7-入口点}\n6.5.8. 策略组合 {#_6-5-8-策略组合}\n6.5.9. 标签支持 {#_6-5-9-标签支持}\n6.5.10. 系统调用 {#_6-5-10-系统调用}\n6.6. MAC 策略架构 {#_6-6-mac-策略架构}\n6.6.1. 策略声明 {#_6-6-1-策略声明}\n6.6.2. 策略标志 {#_6-6-2-策略标志}\n6.6.3. 策略入口点 {#_6-6-3-策略入口点}\n6.7. MAC 策略入口点参考 {#_6-7-mac-策略入口点参考}\n6.7.1. 通用模块入口点 {#_6-7-1-通用模块入口点}\n6.7.1.1. `mpo_init` {#_6-7-1-1-mpo-init}\n6.7.1.2. `mpo_destroy` {#_6-7-1-2-mpo-destroy}\n6.7.1.3. `mpo_syscall` {#_6-7-1-3-mpo-syscall}\n6.7.1.4. `mpo_thread_userret` {#_6-7-1-4-mpo-thread-userret}\n6.7.2. 标签操作 {#_6-7-2-标签操作}\n6.7.2.1. `mpo_init_bpfdesc_label` {#_6-7-2-1-mpo-init-bpfdesc-label}\n6.7.2.2. `mpo_init_cred_label` {#_6-7-2-2-mpo-init-cred-label}\n6.7.2.3. `mpo_init_devfsdirent_label` {#_6-7-2-3-mpo-init-devfsdirent-label}\n6.7.2.4. `mpo_init_ifnet_label` {#_6-7-2-4-mpo-init-ifnet-label}\n6.7.2.5. `mpo_init_ipq_label` {#_6-7-2-5-mpo-init-ipq-label}\n6.7.2.6. `mpo_init_mbuf_label` {#_6-7-2-6-mpo-init-mbuf-label}\n6.7.2.7. `mpo_init_mount_label` {#_6-7-2-7-mpo-init-mount-label}\n6.7.2.8. `mpo_init_mount_fs_label` {#_6-7-2-8-mpo-init-mount-fs-label}\n6.7.2.9. `mpo_init_pipe_label` {#_6-7-2-9-mpo-init-pipe-label}\n6.7.2.10. `mpo_init_socket_label` {#_6-7-2-10-mpo-init-socket-label}\n6.7.2.11. `mpo_init_socket_peer_label` {#_6-7-2-11-mpo-init-socket-peer-label}\n6.7.2.12. `mpo_init_proc_label` {#_6-7-2-12-mpo-init-proc-label}\n6.7.2.13. `mpo_init_vnode_label` {#_6-7-2-13-mpo-init-vnode-label}\n6.7.2.14. `mpo_destroy_bpfdesc_label` {#_6-7-2-14-mpo-destroy-bpfdesc-label}\n6.7.2.15. `mpo_destroy_cred_label` {#_6-7-2-15-mpo-destroy-cred-label}\n6.7.2.16. `mpo_destroy_devfsdirent_label` {#_6-7-2-16-mpo-destroy-devfsdirent-label}\n6.7.2.17. `mpo_destroy_ifnet_label` {#_6-7-2-17-mpo-destroy-ifnet-label}\n6.7.2.18. `mpo_destroy_ipq_label` {#_6-7-2-18-mpo-destroy-ipq-label}\n6.7.2.19. `mpo_destroy_mbuf_label` {#_6-7-2-19-mpo-destroy-mbuf-label}\n6.7.2.20. `mpo_destroy_mount_label` {#_6-7-2-20-mpo-destroy-mount-label}\n6.7.2.21. `mpo_destroy_mount_label` {#_6-7-2-21-mpo-destroy-mount-label}\n6.7.2.22. `mpo_destroy_socket_label` {#_6-7-2-22-mpo-destroy-socket-label}\n6.7.2.23. `mpo_destroy_socket_peer_label` {#_6-7-2-23-mpo-destroy-socket-peer-label}\n6.7.2.24. `mpo_destroy_pipe_label` {#_6-7-2-24-mpo-destroy-pipe-label}\n6.7.2.25. `mpo_destroy_proc_label` {#_6-7-2-25-mpo-destroy-proc-label}\n6.7.2.26. `mpo_destroy_vnode_label` {#_6-7-2-26-mpo-destroy-vnode-label}\n6.7.2.27. `mpo_copy_mbuf_label` {#_6-7-2-27-mpo-copy-mbuf-label}\n6.7.2.28. `mpo_copy_pipe_label` {#_6-7-2-28-mpo-copy-pipe-label}\n6.7.2.29. `mpo_copy_vnode_label` {#_6-7-2-29-mpo-copy-vnode-label}\n6.7.2.30. `mpo_externalize_cred_label` {#_6-7-2-30-mpo-externalize-cred-label}\n6.7.2.31. `mpo_externalize_ifnet_label` {#_6-7-2-31-mpo-externalize-ifnet-label}\n6.7.2.32. `mpo_externalize_pipe_label` {#_6-7-2-32-mpo-externalize-pipe-label}\n6.7.2.33. `mpo_externalize_socket_label` {#_6-7-2-33-mpo-externalize-socket-label}\n6.7.2.34. `mpo_externalize_socket_peer_label` {#_6-7-2-34-mpo-externalize-socket-peer-label}\n6.7.2.35. `mpo_externalize_vnode_label` {#_6-7-2-35-mpo-externalize-vnode-label}\n6.7.2.36. `mpo_internalize_cred_label` {#_6-7-2-36-mpo-internalize-cred-label}\n6.7.2.37. `mpo_internalize_ifnet_label` {#_6-7-2-37-mpo-internalize-ifnet-label}\n6.7.2.38. `mpo_internalize_pipe_label` {#_6-7-2-38-mpo-internalize-pipe-label}\n6.7.2.39. `mpo_internalize_socket_label` {#_6-7-2-39-mpo-internalize-socket-label}\n6.7.2.40. `mpo_internalize_vnode_label` {#_6-7-2-40-mpo-internalize-vnode-label}\n6.7.3. 标签事件 {#_6-7-3-标签事件}\n6.7.3.1. 文件系统对象打标签事件操作 {#_6-7-3-1-文件系统对象打标签事件操作}\n6.7.3.1.1. `mpo_associate_vnode_devfs` {#_6-7-3-1-1-mpo-associate-vnode-devfs}\n6.7.3.1.2. `mpo_associate_vnode_extattr` {#_6-7-3-1-2-mpo-associate-vnode-extattr}\n6.7.3.1.3. `mpo_associate_vnode_singlelabel` {#_6-7-3-1-3-mpo-associate-vnode-singlelabel}\n6.7.3.1.4. `mpo_create_devfs_device` {#_6-7-3-1-4-mpo-create-devfs-device}\n6.7.3.1.5. `mpo_create_devfs_directory` {#_6-7-3-1-5-mpo-create-devfs-directory}\n6.7.3.1.6. `mpo_create_devfs_symlink` {#_6-7-3-1-6-mpo-create-devfs-symlink}\n6.7.3.1.7. `mpo_create_vnode_extattr` {#_6-7-3-1-7-mpo-create-vnode-extattr}\n6.7.3.1.8. `mpo_create_mount` {#_6-7-3-1-8-mpo-create-mount}\n6.7.3.1.9. `mpo_create_root_mount` {#_6-7-3-1-9-mpo-create-root-mount}\n6.7.3.1.10. `mpo_relabel_vnode` {#_6-7-3-1-10-mpo-relabel-vnode}\n6.7.3.1.11. `mpo_setlabel_vnode_extattr` {#_6-7-3-1-11-mpo-setlabel-vnode-extattr}\n6.7.3.1.12. `mpo_update_devfsdirent` {#_6-7-3-1-12-mpo-update-devfsdirent}\n6.7.3.2. IPC 对象打标签事件操作 {#_6-7-3-2-ipc-对象打标签事件操作}\n6.7.3.2.1. `mpo_create_mbuf_from_socket` {#_6-7-3-2-1-mpo-create-mbuf-from-socket}\n6.7.3.2.2. `mpo_create_pipe` {#_6-7-3-2-2-mpo-create-pipe}\n6.7.3.2.3. `mpo_create_socket` {#_6-7-3-2-3-mpo-create-socket}\n6.7.3.2.4. `mpo_create_socket_from_socket` {#_6-7-3-2-4-mpo-create-socket-from-socket}\n6.7.3.2.5. `mpo_relabel_pipe` {#_6-7-3-2-5-mpo-relabel-pipe}\n6.7.3.2.6. `mpo_relabel_socket` {#_6-7-3-2-6-mpo-relabel-socket}\n6.7.3.2.7. `mpo_set_socket_peer_from_mbuf` {#_6-7-3-2-7-mpo-set-socket-peer-from-mbuf}\n6.7.3.2.8. `mpo_set_socket_peer_from_socket` {#_6-7-3-2-8-mpo-set-socket-peer-from-socket}\n6.7.3.3. 网络对象打标签事件操作 {#_6-7-3-3-网络对象打标签事件操作}\n6.7.3.3.1. `mpo_create_bpfdesc` {#_6-7-3-3-1-mpo-create-bpfdesc}\n6.7.3.3.2. `mpo_create_ifnet` {#_6-7-3-3-2-mpo-create-ifnet}\n6.7.3.3.3. `mpo_create_ipq` {#_6-7-3-3-3-mpo-create-ipq}\n6.7.3.3.4. `mpo_create_datagram_from_ipq` {#_6-7-3-3-4-mpo-create-datagram-from-ipq}\n6.7.3.3.5. `mpo_create_fragment` {#_6-7-3-3-5-mpo-create-fragment}\n6.7.3.3.6. `mpo_create_mbuf_from_mbuf` {#_6-7-3-3-6-mpo-create-mbuf-from-mbuf}\n6.7.3.3.7. `mpo_create_mbuf_linklayer` {#_6-7-3-3-7-mpo-create-mbuf-linklayer}\n6.7.3.3.8. `mpo_create_mbuf_from_bpfdesc` {#_6-7-3-3-8-mpo-create-mbuf-from-bpfdesc}\n6.7.3.3.9. `mpo_create_mbuf_from_ifnet` {#_6-7-3-3-9-mpo-create-mbuf-from-ifnet}\n6.7.3.3.10. `mpo_create_mbuf_multicast_encap` {#_6-7-3-3-10-mpo-create-mbuf-multicast-encap}\n6.7.3.3.11. `mpo_create_mbuf_netlayer` {#_6-7-3-3-11-mpo-create-mbuf-netlayer}\n6.7.3.3.12. `mpo_fragment_match` {#_6-7-3-3-12-mpo-fragment-match}\n6.7.3.3.13. `mpo_relabel_ifnet` {#_6-7-3-3-13-mpo-relabel-ifnet}\n6.7.3.3.14. `mpo_update_ipq` {#_6-7-3-3-14-mpo-update-ipq}\n6.7.3.4. 进程打标签事件操作 {#_6-7-3-4-进程打标签事件操作}\n6.7.3.4.1. `mpo_create_cred` {#_6-7-3-4-1-mpo-create-cred}\n6.7.3.4.2. `mpo_execve_transition` {#_6-7-3-4-2-mpo-execve-transition}\n6.7.3.4.3. `mpo_execve_will_transition` {#_6-7-3-4-3-mpo-execve-will-transition}\n6.7.3.4.4. `mpo_create_proc0` {#_6-7-3-4-4-mpo-create-proc0}\n6.7.3.4.5. `mpo_create_proc1` {#_6-7-3-4-5-mpo-create-proc1}\n6.7.3.4.6. `mpo_relabel_cred` {#_6-7-3-4-6-mpo-relabel-cred}\n6.7.4. 访问控制检查 {#_6-7-4-访问控制检查}\n6.7.4.1. `mpo_check_bpfdesc_receive` {#_6-7-4-1-mpo-check-bpfdesc-receive}\n6.7.4.2. `mpo_check_kenv_dump` {#_6-7-4-2-mpo-check-kenv-dump}\n6.7.4.3. `mpo_check_kenv_get` {#_6-7-4-3-mpo-check-kenv-get}\n6.7.4.4. `mpo_check_kenv_set` {#_6-7-4-4-mpo-check-kenv-set}\n6.7.4.5. `mpo_check_kenv_unset` {#_6-7-4-5-mpo-check-kenv-unset}\n6.7.4.6. `mpo_check_kld_load` {#_6-7-4-6-mpo-check-kld-load}\n6.7.4.7. `mpo_check_kld_stat` {#_6-7-4-7-mpo-check-kld-stat}\n6.7.4.8. `mpo_check_kld_unload` {#_6-7-4-8-mpo-check-kld-unload}\n6.7.4.9. `mpo_check_pipe_ioctl` {#_6-7-4-9-mpo-check-pipe-ioctl}\n6.7.4.10. `mpo_check_pipe_poll` {#_6-7-4-10-mpo-check-pipe-poll}\n6.7.4.11. `mpo_check_pipe_read` {#_6-7-4-11-mpo-check-pipe-read}\n6.7.4.12. `mpo_check_pipe_relabel` {#_6-7-4-12-mpo-check-pipe-relabel}\n6.7.4.13. `mpo_check_pipe_stat` {#_6-7-4-13-mpo-check-pipe-stat}\n6.7.4.14. `mpo_check_pipe_write` {#_6-7-4-14-mpo-check-pipe-write}\n6.7.4.15. `mpo_check_socket_bind` {#_6-7-4-15-mpo-check-socket-bind}\n6.7.4.16. `mpo_check_socket_connect` {#_6-7-4-16-mpo-check-socket-connect}\n6.7.4.17. `mpo_check_socket_receive` {#_6-7-4-17-mpo-check-socket-receive}\n6.7.4.18. `mpo_check_socket_send` {#_6-7-4-18-mpo-check-socket-send}\n6.7.4.19. `mpo_check_cred_visible` {#_6-7-4-19-mpo-check-cred-visible}\n6.7.4.20. `mpo_check_socket_visible` {#_6-7-4-20-mpo-check-socket-visible}\n6.7.4.21. `mpo_check_ifnet_relabel` {#_6-7-4-21-mpo-check-ifnet-relabel}\n6.7.4.22. `mpo_check_socket_relabel` {#_6-7-4-22-mpo-check-socket-relabel}\n6.7.4.23. `mpo_check_cred_relabel` {#_6-7-4-23-mpo-check-cred-relabel}\n6.7.4.24. `mpo_check_vnode_relabel` {#_6-7-4-24-mpo-check-vnode-relabel}\n6.7.4.25. `mpo_check_mount_stat` {#_6-7-4-25-mpo-check-mount-stat}\n6.7.4.26. `mpo_check_proc_debug` {#_6-7-4-26-mpo-check-proc-debug}\n6.7.4.27. `mpo_check_vnode_access` {#_6-7-4-27-mpo-check-vnode-access}\n6.7.4.28. `mpo_check_vnode_chdir` {#_6-7-4-28-mpo-check-vnode-chdir}\n6.7.4.29. `mpo_check_vnode_chroot` {#_6-7-4-29-mpo-check-vnode-chroot}\n6.7.4.30. `mpo_check_vnode_create` {#_6-7-4-30-mpo-check-vnode-create}\n6.7.4.31. `mpo_check_vnode_delete` {#_6-7-4-31-mpo-check-vnode-delete}\n6.7.4.32. `mpo_check_vnode_deleteacl` {#_6-7-4-32-mpo-check-vnode-deleteacl}\n6.7.4.33. `mpo_check_vnode_exec` {#_6-7-4-33-mpo-check-vnode-exec}\n6.7.4.34. `mpo_check_vnode_getacl` {#_6-7-4-34-mpo-check-vnode-getacl}\n6.7.4.35. `mpo_check_vnode_getextattr` {#_6-7-4-35-mpo-check-vnode-getextattr}\n6.7.4.36. `mpo_check_vnode_link` {#_6-7-4-36-mpo-check-vnode-link}\n6.7.4.37. `mpo_check_vnode_mmap` {#_6-7-4-37-mpo-check-vnode-mmap}\n6.7.4.38. `mpo_check_vnode_mmap_downgrade` {#_6-7-4-38-mpo-check-vnode-mmap-downgrade}\n6.7.4.39. `mpo_check_vnode_mprotect` {#_6-7-4-39-mpo-check-vnode-mprotect}\n6.7.4.40. `mpo_check_vnode_poll` {#_6-7-4-40-mpo-check-vnode-poll}\n6.7.4.41. `mpo_check_vnode_rename_from` {#_6-7-4-41-mpo-check-vnode-rename-from}\n6.7.4.42. `mpo_check_vnode_rename_to` {#_6-7-4-42-mpo-check-vnode-rename-to}\n6.7.4.43. `mpo_check_socket_listen` {#_6-7-4-43-mpo-check-socket-listen}\n6.7.4.44. `mpo_check_vnode_lookup` {#_6-7-4-44-mpo-check-vnode-lookup}\n6.7.4.45. `mpo_check_vnode_open` {#_6-7-4-45-mpo-check-vnode-open}\n6.7.4.46. `mpo_check_vnode_readdir` {#_6-7-4-46-mpo-check-vnode-readdir}\n6.7.4.47. `mpo_check_vnode_readlink` {#_6-7-4-47-mpo-check-vnode-readlink}\n6.7.4.48. `mpo_check_vnode_revoke` {#_6-7-4-48-mpo-check-vnode-revoke}\n6.7.4.49. `mpo_check_vnode_setacl` {#_6-7-4-49-mpo-check-vnode-setacl}\n6.7.4.50. `mpo_check_vnode_setextattr` {#_6-7-4-50-mpo-check-vnode-setextattr}\n6.7.4.51. `mpo_check_vnode_setflags` {#_6-7-4-51-mpo-check-vnode-setflags}\n6.7.4.52. `mpo_check_vnode_setmode` {#_6-7-4-52-mpo-check-vnode-setmode}\n6.7.4.53. `mpo_check_vnode_setowner` {#_6-7-4-53-mpo-check-vnode-setowner}\n6.7.4.54. `mpo_check_vnode_setutimes` {#_6-7-4-54-mpo-check-vnode-setutimes}\n6.7.4.55. `mpo_check_proc_sched` {#_6-7-4-55-mpo-check-proc-sched}\n6.7.4.56. `mpo_check_proc_signal` {#_6-7-4-56-mpo-check-proc-signal}\n6.7.4.57. `mpo_check_vnode_stat` {#_6-7-4-57-mpo-check-vnode-stat}\n6.7.4.58. `mpo_check_ifnet_transmit` {#_6-7-4-58-mpo-check-ifnet-transmit}\n6.7.4.59. `mpo_check_socket_deliver` {#_6-7-4-59-mpo-check-socket-deliver}\n6.7.4.60. `mpo_check_socket_visible` {#_6-7-4-60-mpo-check-socket-visible}\n6.7.4.61. `mpo_check_system_acct` {#_6-7-4-61-mpo-check-system-acct}\n6.7.4.62. `mpo_check_system_nfsd` {#_6-7-4-62-mpo-check-system-nfsd}\n6.7.4.63. `mpo_check_system_reboot` {#_6-7-4-63-mpo-check-system-reboot}\n6.7.4.64. `mpo_check_system_settime` {#_6-7-4-64-mpo-check-system-settime}\n6.7.4.65. `mpo_check_system_swapon` {#_6-7-4-65-mpo-check-system-swapon}\n6.7.4.66. `mpo_check_system_sysctl` {#_6-7-4-66-mpo-check-system-sysctl}\n6.7.5. 标签管理调用 {#_6-7-5-标签管理调用}\n6.8. 用户态架构 {#_6-8-用户态架构}\n6.8.1. 与策略无关的标签管理 API {#_6-8-1-与策略无关的标签管理-api}\n6.8.2. 标签与用户的绑定 {#_6-8-2-标签与用户的绑定}\n6.9. 结论 {#_6-9-结论}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 6 章 TrustedBSD MAC 框架 {#第-6-章-trustedbsd-mac-框架}

## 6.1. MAC 文档版权 {#_6-1-mac-文档版权}

本文档由 Chris Costello 在 Safeport Network Services 和 Network Associates Laboratories（Network Associates, Inc. 的安全研究部）为 FreeBSD 项目开发，属于 DARPA CHATS 研究项目的一部分，依据 DARPA/SPAWAR 合同 N66001-01-C-8035（“CBOSS”）。

在满足以下条件的前提下，允许以源代码（SGML DocBook）和“已编译”形式（SGML、HTML、PDF、PostScript、RTF 等）再分发和使用本文档，无论是否经过修改：

1. 源代码（SGML DocBook）的再分发必须不加修改地保留上述版权声明、本条件列表以及以下免责声明，作为该文件的前几行。
2. 已编译形式（转换为其他 DTD、转换为 PDF、PostScript、RTF 及其他格式）的再分发，必须在文档和/或随分发提供的其他材料中复制上述版权声明、本条件列表以及以下免责声明。

> **重要**
>
> 本文档由 NETWORKS ASSOCIATES TECHNOLOGY, INC 按“原样”提供，不提供任何明示或暗示的担保，包括但不限于对适销性和特定用途适用性的默示担保。在任何情况下，NETWORKS ASSOCIATES TECHNOLOGY, INC 均不对任何直接、间接、附带、特殊、惩罚性或后果性损害负责（包括但不限于替代商品或服务的采购；使用、数据或利润的损失；或业务中断），无论其成因如何，也无论基于何种责任理论，无论是合同责任、严格责任还是侵权（包括疏忽或其他），无论以何种方式因使用本文档而产生，即使已被告知此类损害的可能性。

## 6.2. 概述 {#_6-2-概述}

FreeBSD 包含对若干强制访问控制策略的实验性支持，以及一个用于内核安全扩展的框架：TrustedBSD MAC 框架。MAC 框架是一个可插拔的访问控制框架，使新的安全策略可以轻松链接进内核、在引导时加载，或在运行时动态加载。该框架提供多种特性，使实现新的安全策略更加容易，其中包括能够轻松地把安全标签（例如机密性信息）附加到系统对象上。

本章介绍 MAC 策略框架，并为示例 MAC 策略模块提供文档。

## 6.3. 介绍 {#_6-3-介绍}

TrustedBSD MAC 框架提供了一种机制，允许在编译期或运行期扩展内核的访问控制模型。新的系统策略可以实现为内核模块并链接到内核；如果存在多个策略模块，框架会组合它们的结果。MAC 框架为策略编写者提供多种访问控制基础设施服务，包括支持瞬态和持久的、与策略无关的对象安全标签。目前这项支持仍被认为是实验性的。

本章面向策略模块开发者，以及 MAC 环境的潜在使用者，帮助他们了解 MAC 框架如何支持内核的访问控制扩展。

## 6.4. 策略背景 {#_6-4-策略背景}

强制访问控制（MAC）是指一组由操作系统强制施加于用户的访问控制策略。MAC 策略可与自主访问控制（DAC）保护相对照：在 DAC 下，非管理用户可（自行决定）保护对象。在传统 UNIX 系统中，DAC 保护包括文件权限和访问控制列表；MAC 保护则包括防止用户间调试的进程控制和防火墙。操作系统设计者和安全研究人员已提出多种 MAC 策略，包括多级安全（MLS）机密性策略、Biba 完整性策略、基于角色的访问控制（RBAC）、域与类型强制（DTE）以及类型强制（TE）。每种模型的决策都基于多种因素，包括用户身份、角色和安全许可，以及对象上表示数据敏感性和完整性等概念的安全标签。

TrustedBSD MAC 框架能够支持实现上述所有策略的策略模块，也支持一大类系统加固策略，这类策略可以利用现有的安全属性，例如用户和组 ID、文件上的扩展属性以及其他系统属性。此外，尽管名称如此，MAC 框架也可用于实现纯自主的策略，因为策略模块在如何授权保护方面拥有很大的灵活性。

## 6.5. MAC 框架内核架构 {#_6-5-mac-框架内核架构}

TrustedBSD MAC 框架允许内核模块扩展操作系统的安全策略，同时提供许多访问控制模块所需的基础设施功能。如果同时加载多个策略，MAC 框架将（对“有用”的某种定义而言）组合各策略的结果。

### 6.5.1. 内核元素 {#_6-5-1-内核元素}

MAC 框架包含若干内核元素：

* 框架管理接口
* 并发与同步原语
* 策略注册
* 内核对象的可扩展安全标签
* 策略入口点组合操作符
* 标签管理原语
* 由内核服务调用的入口点 API
* 面向策略模块的入口点 API
* 入口点实现（策略生命周期、对象生命周期/标签管理、访问控制检查）
* 与策略无关的标签管理系统调用
* `mac_syscall()` 多路复用系统调用
* 以 MAC 策略模块形式实现的各种安全策略

### 6.5.2. 框架管理接口 {#_6-5-2-框架管理接口}

TrustedBSD MAC 框架可以通过 sysctl、loader 可调参数和系统调用直接管理。

多数情况下，同名的 sysctl 和 loader 可调参数修改相同的参数，控制诸如与各内核子系统相关的保护措施是否强制执行等行为。此外，如果内核编译进了 MAC 调试支持，还会维护若干计数器来跟踪标签分配。一般建议不要用按子系统划分的强制执行控制来左右生产环境中的策略行为，因为它们会广泛影响所有活动策略的运行。应当优先使用按策略划分的控制，因为它们为策略模块提供更细的粒度和更好的运行一致性。

策略模块的加载和卸载通过系统模块管理系统调用及其他系统接口（包括引导加载程序变量）进行；策略模块有机会影响加载和卸载事件，包括阻止不希望发生的策略卸载。

### 6.5.3. 策略列表的并发与同步 {#_6-5-3-策略列表的并发与同步}

由于活动策略的集合可能在运行时变化，而入口点的调用不是原子的，因此需要同步机制：在某个入口点调用进行期间，禁止加载或卸载策略，并在该期间冻结活动策略集合。这是通过框架的忙计数实现的：每当进入入口点，忙计数加一；每当退出，忙计数减一。忙计数升高期间，不允许更改策略列表，试图修改策略列表的线程将睡眠，直到列表不忙。忙计数由互斥锁保护，并使用条件变量唤醒等待修改策略列表的线程。这种同步模型的一个副作用是：允许从策略模块内部递归进入 MAC 框架，尽管一般并不这样用。

有多种优化用于降低忙计数的开销，包括在列表为空或只包含静态条目（在系统启动前加载、无法卸载的策略）时，避免完整的递增和递减开销。此外还提供编译期选项，禁止运行时更改已加载策略集合，这样就不再需要同步，从而消除了支持动态加载和卸载策略所涉及的互斥锁开销。

由于 MAC 框架在某些入口点中不允许阻塞，因此不能使用普通的睡眠锁；其结果是，加载或卸载尝试可能会阻塞相当长的时间，等待框架变为空闲。

### 6.5.4. 标签同步 {#_6-5-4-标签同步}

由于感兴趣的内核对象通常可能被多个线程同时访问，而且允许多个线程同时进入 MAC 框架，因此 MAC 框架维护的安全属性存储需要仔细同步。一般来说，使用内核对象数据上已有的内核同步机制来保护对象上的 MAC 框架安全标签：例如，套接字上的 MAC 标签使用已有的套接字互斥锁保护。同样，并发访问的语义通常与容器对象本身的语义相同：对于凭据，标签内容与凭据结构的其余部分一样，采用写时复制语义。以对象引用调用 MAC 框架时，框架会对对象施加必要的锁。策略作者必须了解这些同步语义，因为它们有时会限制对标签允许的访问类型：例如，当通过入口点把凭据的只读引用传给策略时，只能对附加在凭据上的标签状态执行读操作。

### 6.5.5. 策略同步与并发 {#_6-5-5-策略同步与并发}

由于 FreeBSD 内核具有并行和抢占的特性，编写策略模块时必须假设许多内核线程可能同时进入一个或多个策略入口点。如果策略模块使用了可变状态，就可能需要在策略内部使用同步原语，防止对该状态的不一致视图导致策略运行不正确。为此，策略一般可以使用 FreeBSD 现有的同步原语，包括互斥锁、睡眠锁、条件变量和计数信号量。不过，策略在使用这些原语时应小心，尊重现有的内核锁顺序，并认识到某些入口点不允许睡眠，从而把这些入口点中可用的原语限制为互斥锁和 wakeup 操作。

当策略模块调用其他内核子系统时，通常需要释放策略内的锁，以避免违反内核锁顺序或冒锁递归的风险。这样可保持策略锁在全局锁顺序中处于叶锁位置，有助于避免死锁。

### 6.5.6. 策略注册 {#_6-5-6-策略注册}

MAC 框架维护两个活动策略列表：一个静态列表和一个动态列表。两者的区别仅在于加锁语义：使用静态列表不需要提高引用计数。当加载包含 MAC 框架策略的内核模块时，策略模块会用 `SYSINIT` 调用注册函数；当卸载策略模块时，`SYSINIT` 同样会调用注销函数。如果同一策略模块被多次加载、注册所需资源不足（例如策略需要打标签但可用的标签状态不够），或其他策略前提条件不满足（某些策略只能在引导前加载），注册可能失败。同样，如果策略被标记为不可卸载，注销也可能失败。

### 6.5.7. 入口点 {#_6-5-7-入口点}

内核服务以两种方式与 MAC 框架交互：它们调用一系列 API 向框架通知相关事件，并在与安全相关的对象中提供与策略无关的标签结构指针。标签指针由 MAC 框架通过标签管理入口点维护，使框架只需对维护该对象的内核子系统做相对非侵入式的改动，就能向策略模块提供标签服务。例如，进程、进程凭据、套接字、管道、vnode、Mbuf、网络接口、IP 重组队列以及各种其他与安全相关的结构中，都已加入标签指针。内核服务在执行重要安全决策时也会调用 MAC 框架，允许策略模块依据自己的标准（可能包括存储在安全标签中的数据）来补充这些决策。这些安全关键决策大多属于显式的访问控制检查；但有些影响更一般的决策函数，例如套接字的数据包匹配和程序执行时的标签转换。

### 6.5.8. 策略组合 {#_6-5-8-策略组合}

当同时有多个策略模块加载到内核中时，框架会用组合操作符组合这些策略模块的结果。该操作符目前是硬编码的，要求所有活动策略都批准某个请求，才返回成功。由于策略可能返回各种错误情况（成功、访问被拒绝、对象不存在等），由一个优先级操作符从策略返回的错误集合中选择最终错误。一般来说，表示对象不存在的错误优先于表示对象访问被拒绝的错误。虽然不能保证这样的组合一定有用或安全，但我们发现对许多有用的策略组合而言确实如此。例如，传统可信系统通常附带两个或更多策略，采用类似的组合方式。

### 6.5.9. 标签支持 {#_6-5-9-标签支持}

由于许多有价值的访问控制扩展依赖于对象上的安全标签，MAC 框架提供了一组与策略无关的标签管理系统调用，覆盖各种面向用户的对象。常见的标签类型包括分区标识符、敏感度标签、完整性标签、隔间、域、角色和类型。所谓与策略无关，是指策略模块能够完全定义与对象关联的元数据语义。策略模块参与用户应用程序提供的字符串标签的内部化与外部化，并可在需要时向应用程序公开多个标签元素。

内存中的标签存储在按 slab 分配的 `struct label` 中，它由一个固定长度的联合体数组组成，每个联合体包含一个 `void *` 指针和一个 `long`。注册标签存储的策略会被分配一个“槽”标识符，可用于解引用标签存储。存储的语义完全由策略模块决定：模块会获得与内核对象生命周期相关的各种入口点，包括初始化、关联/创建和销毁。利用这些接口，可以实现引用计数及其他存储模型。策略模块通常不需要直接访问对象结构来获取标签，因为 MAC 框架通常会把指向对象的指针和指向对象标签的直接指针都传入入口点。这条规则的例外主要是进程凭据：必须手动解引用才能访问凭据标签。这一点在未来的 MAC 框架修订中可能会改变。

初始化入口点常常带有一个睡眠倾向标志，表示是否允许初始化睡眠；如果不允许睡眠，可以返回失败以取消标签（进而取消对象）的分配。例如，这可能发生在不允许睡眠的中断处理期间，或调用者持有互斥锁时。由于在传输中的网络数据包（Mbuf）上维护标签有性能代价，策略必须明确声明需要分配 Mbuf 标签。使用标签的动态加载策略必须能处理其初始化函数尚未在对象上被调用的情况，因为策略加载时对象可能已经存在。MAC 框架保证未初始化的标签槽保持 0 或 NULL 值，策略可据此检测未初始化值。不过，由于 Mbuf 标签的分配是有条件的，如果策略是动态加载的，还必须能够处理 Mbuf 的 NULL 标签指针。

对于文件系统标签，框架对安全标签在扩展属性中的持久存储提供了特殊支持。在支持的情况下，扩展属性事务用于一致地复合更新 vnode 上的安全标签，目前只有 UFS2 文件系统具备这项支持。策略作者可以选择用一个（或多个）扩展属性实现多标签文件系统对象标签。出于效率考虑，vnode 标签（`v_label`）是任何磁盘上标签的缓存；策略可以在 vnode 实例化时把值载入缓存，并按需更新缓存。因此，不必在每次访问控制检查时都直接访问扩展属性。

> **注意**
>
> 目前，如果带标签的策略允许动态卸载，它的状态槽无法被回收，这就给带标签策略的卸载-重载次数加上了一个严格（且相对较低）的上限。

### 6.5.10. 系统调用 {#_6-5-10-系统调用}

MAC 框架实现了若干系统调用：其中大多数支持向用户应用程序公开的、与策略无关的标签获取和操作 API。

标签管理调用接受一个标签描述结构 `struct mac`，其中包含一系列 MAC 标签元素。每个元素包含一个字符串名称和一个字符串值。每个策略都有机会认领特定的元素名称，从而允许策略在需要时公开多个独立元素。策略模块通过入口点在内核标签与用户提供的标签之间执行内部化和外部化，从而支持多种语义。标签管理系统调用通常由用户库函数封装，以完成内存分配和错误处理，从而简化必须管理标签的用户应用程序。

FreeBSD 内核中存在以下与 MAC 相关的系统调用：

* `mac_get_proc()` 可用于获取当前进程的标签。
* `mac_set_proc()` 可用于请求更改当前进程的标签。
* `mac_get_fd()` 可用于获取文件描述符所引用对象（文件、套接字、管道等）的标签。
* `mac_get_file()` 可用于获取文件系统路径所引用对象的标签。
* `mac_set_fd()` 可用于请求更改文件描述符所引用对象（文件、套接字、管道等）的标签。
* `mac_set_file()` 可用于请求更改文件系统路径所引用对象的标签。
* `mac_syscall()` 允许策略模块在不修改系统调用表的情况下创建新的系统调用；它接受目标策略名、操作编号以及供策略使用的不透明参数。
* `mac_get_pid()` 可用于按进程 ID 获取另一进程的标签。
* `mac_get_link()` 与 `mac_get_file()` 相同，只是当符号链接是路径的最后一项时不跟随它，因此可用于获取符号链接上的标签。
* `mac_set_link()` 与 `mac_set_file()` 相同，只是当符号链接是路径的最后一项时不跟随它，因此可用于操作符号链接上的标签。
* `mac_execve()` 与 `execve()` 系统调用相同，只是它额外接受一个请求的标签，在新程序开始执行时用来设置进程标签。执行时的这种标签变化称为“转换”（transition）。
* `mac_get_peer()` 实际上通过套接字选项实现，在可用的情况下获取套接字上远程对端的标签。

除这些系统调用外，网络接口 ioctl `SIOCSIGMAC` 和 `SIOCSIFMAC` 允许获取和设置网络接口上的标签。

## 6.6. MAC 策略架构 {#_6-6-mac-策略架构}

安全策略要么直接链接进内核，要么编译成可加载内核模块，在引导时加载，或在运行时通过模块加载系统调用动态加载。策略模块通过一组声明的入口点与系统交互，获得对系统事件流的访问，并允许策略影响访问控制决策。每个策略包含若干要素：

* 策略的可选配置参数。
* 策略逻辑和参数的集中实现。
* 策略生命周期事件（如初始化和销毁）的可选实现。
* 可选支持初始化、维护和销毁选定内核对象上的标签。
* 对用户进程检查和修改选定对象标签的可选支持。
* 策略所关注的选定访问控制入口点的实现。
* 策略身份、模块入口点和策略属性的声明。

### 6.6.1. 策略声明 {#_6-6-1-策略声明}

模块可以用 `MAC_POLICY_SET()` 宏声明，该宏为策略命名、提供对 MAC 入口点向量的引用、提供决定策略框架应如何处理该策略的加载时标志，并可选择请求框架分配标签状态。

```c,label=c
static struct mac_policy_ops mac_policy_ops =
{
        .mpo_destroy = mac_policy_destroy,
        .mpo_init = mac_policy_init,
        .mpo_init_bpfdesc_label = mac_policy_init_bpfdesc_label,
        .mpo_init_cred_label = mac_policy_init_label,
/* ... */
        .mpo_check_vnode_setutimes = mac_policy_check_vnode_setutimes,
        .mpo_check_vnode_stat = mac_policy_check_vnode_stat,
        .mpo_check_vnode_write = mac_policy_check_vnode_write,
};
```

MAC 策略入口点向量（本例中为 `mac__policy__ops`）把模块中定义的函数与特定入口点关联起来。可用的入口点及其原型的完整列表见 MAC 入口点参考一节。模块注册期间特别值得关注的是 `.mpo_destroy` 和 `.mpo_init` 入口点。策略成功注册到模块框架后、其他任何入口点生效前，框架会调用一次 `.mpo_init`。这允许策略执行任何策略特定的分配和初始化，例如初始化数据或锁。策略模块卸载时，框架会调用 `.mpo_destroy`，以便释放已分配的内存并销毁锁。目前调用这两个入口点时都持有 MAC 策略列表互斥锁，以防其他入口点被调用：这一点将会改变，但在此期间，策略应小心选择所调用的内核原语，以免出现锁顺序或睡眠问题。

策略声明的模块名字段存在，是为了在模块依赖关系中唯一标识该模块。应选择一个合适的字符串。策略的完整字符串名称会在加载和卸载事件期间通过内核日志显示给用户，也会在向用户态进程提供状态信息时导出。

### 6.6.2. 策略标志 {#_6-6-2-策略标志}

策略声明的标志字段允许模块在加载时向框架提供有关其能力的信息。目前定义了三个标志：

**MPC_LOADTIME_FLAG_UNLOADOK**

该标志表示策略模块可以被卸载。如果未提供该标志，策略框架将拒绝卸载该模块的请求。分配标签状态且在运行时无法释放该状态的模块可能会使用该标志。

**MPC_LOADTIME_FLAG_NOTLATE**

该标志表示策略模块必须在引导过程早期加载并初始化。如果指定了该标志，引导之后再注册该模块就会被拒绝。需要普遍地为所有系统对象打标签、且无法处理未被策略正确初始化的对象的策略，可能会使用该标志。

**MPC_LOADTIME_FLAG_LABELMBUFS**

该标志表示策略模块需要对 Mbuf 打标签，因而应始终为存储 Mbuf 标签分配内存。默认情况下，除非至少有一个已加载策略设置了该标志，MAC 框架不会为 Mbuf 分配标签存储。当策略不需要 Mbuf 标签时，这能显著提升网络性能。内核选项 `MAC_ALWAYS_LABEL_MBUF` 可以强制 MAC 框架忽略该标志的设置而始终分配 Mbuf 标签存储，在某些环境中可能有用。

> **注意**
>
> 使用 `MPC_LOADTIME_FLAG_LABELMBUFS` 而未设置 `MPC_LOADTIME_FLAG_NOTLATE` 标志的策略，必须能正确处理传入入口点的 `NULL` Mbuf 标签指针。这是必要的，因为加载启用 Mbuf 标签的策略后，没有标签存储的在途 Mbuf 可能仍然存在。如果策略在网络子系统活跃之前加载（即策略不是延迟加载），则保证所有 Mbuf 都有标签存储。

### 6.6.3. 策略入口点 {#_6-6-3-策略入口点}

向框架注册的策略可获得四类入口点：与策略注册和管理相关的入口点；表示内核对象初始化、创建、销毁及其他生命周期事件的入口点；策略模块可以影响其访问控制决策的事件；以及与对象标签管理相关的调用。此外还提供 `mac_syscall()` 入口点，使策略可以扩展内核接口而无需注册新的系统调用。

策略模块编写者应了解内核加锁策略，以及每个入口点期间有哪些对象锁可用。编写者应通过避免在入口点内获取非叶锁来避免死锁情形，并遵循对象访问和修改的加锁协议。特别要注意，虽然访问对象及其标签所需的锁一般会被持有，但并非所有入口点都持有修改对象或其标签所需的足够锁。参数相关的加锁信息记录在 MAC 框架入口点文档中。

策略入口点会把对象标签的引用连同对象本身一起传递。这使带标签的策略无需了解对象的内部细节，仍可基于标签做决策。例外是进程凭据：策略应把它视为内核中的一等安全对象。

## 6.7. MAC 策略入口点参考 {#_6-7-mac-策略入口点参考}

### 6.7.1. 通用模块入口点 {#_6-7-1-通用模块入口点}

#### 6.7.1.1. `mpo_init` {#_6-7-1-1-mpo-init}

```c,label=c
void mpo_init(struct mac_policy_conf *conf);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `conf` | MAC 策略定义 | |

策略加载事件。此时持有策略列表互斥锁，因此不能执行睡眠操作，调用其他内核子系统也必须谨慎。如果策略初始化期间需要可能睡眠的内存分配，应通过单独的模块 `SYSINIT()` 进行。

#### 6.7.1.2. `mpo_destroy` {#_6-7-1-2-mpo-destroy}

```c,label=c
void mpo_destroy(struct mac_policy_conf *conf);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `conf` | MAC 策略定义 | |

策略卸载事件（原文误作“Policy load event”）。此时持有策略列表互斥锁，因此应谨慎行事。

#### 6.7.1.3. `mpo_syscall` {#_6-7-1-3-mpo-syscall}

```c,label=c
int mpo_syscall(struct thread *td, int call, void *arg);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `td` | 调用线程 | |
| `call` | 策略特定的系统调用编号 | |
| `arg` | 指向系统调用参数的指针 | |

该入口点提供一个由策略多路复用的系统调用，使策略无需注册特定系统调用就能为用户进程提供额外服务。注册时提供的策略名用于从用户态解复用调用，参数将被转发到该入口点。在实现新服务时，安全模块应在需要时确保从 MAC 框架调用适当的访问控制检查。例如，如果策略实现了增强的信号功能，它应调用必要的信号访问控制检查，以调用 MAC 框架和其他已注册策略。

> **注意**
>
> 目前模块必须自行对系统调用数据执行 `copyin()`。

#### 6.7.1.4. `mpo_thread_userret` {#_6-7-1-4-mpo-thread-userret}

```c,label=c
void mpo_thread_userret(struct thread *td);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `td` | 正在返回的线程 | |

该入口点允许策略模块在线程返回用户空间时执行与 MAC 相关的事件，例如通过系统调用返回、陷阱返回或其他方式。对于具有浮动进程标签的策略来说这是必需的，因为在系统调用处理期间并不总能在线程栈的任意位置获取进程锁；进程标签可能表示传统认证数据、进程历史信息或其他数据。要使用这一机制，可以把打算做的进程凭据标签更改保存在由每策略自旋锁保护的 `p_label` 中，然后设置每线程的 `TDF_ASTPENDING` 标志和每进程的 `PS_MACPENDM` 标志，以安排调用 `userret` 入口点。通过该入口点，策略可以创建替换凭据，而不必太担心加锁上下文。请策略编写者注意：在多线程应用程序中，与 AST 的调度和执行相关的事件顺序可能很复杂并且相互交织。

### 6.7.2. 标签操作 {#_6-7-2-标签操作}

#### 6.7.2.1. `mpo_init_bpfdesc_label` {#_6-7-2-1-mpo-init-bpfdesc-label}

```c,label=c
void mpo_init_bpfdesc_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要应用的新标签 | |

初始化新实例化的 bpfdesc（BPF 描述符）上的标签。允许睡眠。

#### 6.7.2.2. `mpo_init_cred_label` {#_6-7-2-2-mpo-init-cred-label}

```c,label=c
void mpo_init_cred_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要初始化的新标签 | |

初始化新实例化的用户凭据的标签。允许睡眠。

#### 6.7.2.3. `mpo_init_devfsdirent_label` {#_6-7-2-3-mpo-init-devfsdirent-label}

```c,label=c
void mpo_init_devfsdirent_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要应用的新标签 | |

初始化新实例化的 devfs 条目上的标签。允许睡眠。

#### 6.7.2.4. `mpo_init_ifnet_label` {#_6-7-2-4-mpo-init-ifnet-label}

```c,label=c
void mpo_init_ifnet_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要应用的新标签 | |

初始化新实例化的网络接口上的标签。允许睡眠。

#### 6.7.2.5. `mpo_init_ipq_label` {#_6-7-2-5-mpo-init-ipq-label}

```c,label=c
void mpo_init_ipq_label(struct label *label, int flag);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要应用的新标签 | |
| `flag` | 睡眠/非睡眠 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html)；见下文 | |

初始化新实例化的 IP 分片重组队列上的标签。`flag` 字段可以是 M_WAITOK 或 M_NOWAIT 之一，应利用它来避免在此初始化调用期间执行可能睡眠的 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html)。IP 分片重组队列的分配经常发生在性能敏感的环境中，实现时应小心避免睡眠或长时间操作。该入口点允许失败，失败将导致无法分配 IP 分片重组队列。

#### 6.7.2.6. `mpo_init_mbuf_label` {#_6-7-2-6-mpo-init-mbuf-label}

```c,label=c
void mpo_init_mbuf_label(int flag, struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `flag` | 睡眠/非睡眠 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html)；见下文 | |
| `label` | 要初始化的策略标签 | |

初始化新实例化的 mbuf 数据包头（`mbuf`）上的标签。`flag` 字段可以是 M_WAITOK 或 M_NOWAIT 之一，应利用它来避免在此初始化调用期间执行可能睡眠的 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html)。Mbuf 的分配经常发生在性能敏感的环境中，实现时应小心避免睡眠或长时间操作。该入口点允许失败，失败将导致无法分配 mbuf 头部。

#### 6.7.2.7. `mpo_init_mount_label` {#_6-7-2-7-mpo-init-mount-label}

```c,label=c
void mpo_init_mount_label(struct label *mntlabel, struct label *fslabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `mntlabel` | 为挂载点本身初始化的策略标签 | |
| `fslabel` | 为文件系统初始化的策略标签 | |

初始化新实例化的挂载点上的标签。允许睡眠。

#### 6.7.2.8. `mpo_init_mount_fs_label` {#_6-7-2-8-mpo-init-mount-fs-label}

```c,label=c
void mpo_init_mount_fs_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要初始化的标签 | |

初始化新挂载的文件系统上的标签。允许睡眠。

#### 6.7.2.9. `mpo_init_pipe_label` {#_6-7-2-9-mpo-init-pipe-label}

```c,label=c
void mpo_init_pipe_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要填充的标签 | |

初始化新实例化的管道的标签。允许睡眠。

#### 6.7.2.10. `mpo_init_socket_label` {#_6-7-2-10-mpo-init-socket-label}

```c,label=c
void mpo_init_socket_label(struct label *label, int flag);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要初始化的新标签 | |
| `flag` | [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html) 标志 | |

初始化新实例化的套接字的标签。`flag` 字段可以是 M_WAITOK 或 M_NOWAIT 之一，应利用它来避免在此初始化调用期间执行可能睡眠的 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html)。

#### 6.7.2.11. `mpo_init_socket_peer_label` {#_6-7-2-11-mpo-init-socket-peer-label}

```c,label=c
void mpo_init_socket_peer_label(struct label *label, int flag);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要初始化的新标签 | |
| `flag` | [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html) 标志 | |

初始化新实例化的套接字的对端标签。`flag` 字段可以是 M_WAITOK 或 M_NOWAIT 之一，应利用它来避免在此初始化调用期间执行可能睡眠的 [malloc(9)](https://man.freebsd.org/cgi/man.cgi?query=malloc&sektion=9&format=html)。

#### 6.7.2.12. `mpo_init_proc_label` {#_6-7-2-12-mpo-init-proc-label}

```c,label=c
void mpo_init_proc_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要初始化的新标签 | |

初始化新实例化的进程的标签。允许睡眠。

#### 6.7.2.13. `mpo_init_vnode_label` {#_6-7-2-13-mpo-init-vnode-label}

```c,label=c
void mpo_init_vnode_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要初始化的新标签 | |

初始化新实例化的 vnode 上的标签。允许睡眠。

#### 6.7.2.14. `mpo_destroy_bpfdesc_label` {#_6-7-2-14-mpo-destroy-bpfdesc-label}

```c,label=c
void mpo_destroy_bpfdesc_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | bpfdesc 标签 | |

销毁 BPF 描述符上的标签。在该入口点中，策略应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.15. `mpo_destroy_cred_label` {#_6-7-2-15-mpo-destroy-cred-label}

```c,label=c
void mpo_destroy_cred_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要销毁的标签 | |

销毁凭据上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.16. `mpo_destroy_devfsdirent_label` {#_6-7-2-16-mpo-destroy-devfsdirent-label}

```c,label=c
void mpo_destroy_devfsdirent_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要销毁的标签 | |

销毁 devfs 条目上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.17. `mpo_destroy_ifnet_label` {#_6-7-2-17-mpo-destroy-ifnet-label}

```c,label=c
void mpo_destroy_ifnet_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要销毁的标签 | |

销毁已移除接口上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.18. `mpo_destroy_ipq_label` {#_6-7-2-18-mpo-destroy-ipq-label}

```c,label=c
void mpo_destroy_ipq_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要销毁的标签 | |

销毁 IP 分片队列上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.19. `mpo_destroy_mbuf_label` {#_6-7-2-19-mpo-destroy-mbuf-label}

```c,label=c
void mpo_destroy_mbuf_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要销毁的标签 | |

销毁 mbuf 头部上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.20. `mpo_destroy_mount_label` {#_6-7-2-20-mpo-destroy-mount-label}

```c,label=c
void mpo_destroy_mount_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要销毁的挂载点标签 | |

销毁挂载点上的标签。在该入口点中，策略模块应释放与 `mntlabel` 关联的内部存储，以便其被销毁。

#### 6.7.2.21. `mpo_destroy_mount_label` {#_6-7-2-21-mpo-destroy-mount-label}

```c,label=c
void mpo_destroy_mount_label(struct label *mntlabel, struct label *fslabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `mntlabel` | 要销毁的挂载点标签 | |
| `fslabel` | 要销毁的文件系统标签 | |

销毁挂载点上的标签。在该入口点中，策略模块应释放与 `mntlabel` 和 `fslabel` 关联的内部存储，以便它们被销毁。

#### 6.7.2.22. `mpo_destroy_socket_label` {#_6-7-2-22-mpo-destroy-socket-label}

```c,label=c
void mpo_destroy_socket_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要销毁的套接字标签 | |

销毁套接字上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.23. `mpo_destroy_socket_peer_label` {#_6-7-2-23-mpo-destroy-socket-peer-label}

```c,label=c
void mpo_destroy_socket_peer_label(struct label *peerlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `peerlabel` | 要销毁的套接字对端标签 | |

销毁套接字上的对端标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.24. `mpo_destroy_pipe_label` {#_6-7-2-24-mpo-destroy-pipe-label}

```c,label=c
void mpo_destroy_pipe_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 管道标签 | |

销毁管道上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.25. `mpo_destroy_proc_label` {#_6-7-2-25-mpo-destroy-proc-label}

```c,label=c
void mpo_destroy_proc_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 进程标签 | |

销毁进程上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.26. `mpo_destroy_vnode_label` {#_6-7-2-26-mpo-destroy-vnode-label}

```c,label=c
void mpo_destroy_vnode_label(struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 进程标签 | |

销毁 vnode 上的标签。在该入口点中，策略模块应释放与 `label` 关联的任何内部存储，以便其被销毁。

#### 6.7.2.27. `mpo_copy_mbuf_label` {#_6-7-2-27-mpo-copy-mbuf-label}

```c,label=c
void mpo_copy_mbuf_label(struct label *src, struct label *dest);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `src` | 源标签 | |
| `dest` | 目标标签 | |

把 `src` 中的标签信息复制到 `dest`。

#### 6.7.2.28. `mpo_copy_pipe_label` {#_6-7-2-28-mpo-copy-pipe-label}

```c,label=c
void mpo_copy_pipe_label(struct label *src, struct label *dest);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `src` | 源标签 | |
| `dest` | 目标标签 | |

把 `src` 中的标签信息复制到 `dest`。

#### 6.7.2.29. `mpo_copy_vnode_label` {#_6-7-2-29-mpo-copy-vnode-label}

```c,label=c
void mpo_copy_vnode_label(struct label *src, struct label *dest);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `src` | 源标签 | |
| `dest` | 目标标签 | |

把 `src` 中的标签信息复制到 `dest`。

#### 6.7.2.30. `mpo_externalize_cred_label` {#_6-7-2-30-mpo-externalize-cred-label}

```c,label=c
int mpo_externalize_cred_label(struct label *label, char *element_name,
    struct sbuf *sb, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要外部化的标签 | |
| `element_name` | 要外部化其标签的策略名称 | |
| `sb` | 用于填充标签文本表示的字符串缓冲区 | |
| `claimed` | 当 `element_data` 可以被填充时应递增 | |

根据传入的标签结构生成外部化标签。外部化标签由标签内容的文本表示组成，可供用户态应用程序使用，并可由用户阅读。目前所有策略的 `externalize` 入口点都会被调用，因此实现应在尝试填充 `sb` 之前检查 `element_name` 的内容。如果 `element_name` 与你策略的名称不匹配，只需返回 0。只有在外部化标签数据时发生错误才返回非零值。一旦策略填充了 `element_data`，`*claimed` 应递增。

#### 6.7.2.31. `mpo_externalize_ifnet_label` {#_6-7-2-31-mpo-externalize-ifnet-label}

```c,label=c
int mpo_externalize_ifnet_label(struct label *label, char *element_name,
    struct sbuf *sb, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要外部化的标签 | |
| `element_name` | 要外部化其标签的策略名称 | |
| `sb` | 用于填充标签文本表示的字符串缓冲区 | |
| `claimed` | 当 `element_data` 可以被填充时应递增 | |

根据传入的标签结构生成外部化标签。外部化标签由标签内容的文本表示组成，可供用户态应用程序使用，并可由用户阅读。目前所有策略的 `externalize` 入口点都会被调用，因此实现应在尝试填充 `sb` 之前检查 `element_name` 的内容。如果 `element_name` 与你策略的名称不匹配，只需返回 0。只有在外部化标签数据时发生错误才返回非零值。一旦策略填充了 `element_data`，`*claimed` 应递增。

#### 6.7.2.32. `mpo_externalize_pipe_label` {#_6-7-2-32-mpo-externalize-pipe-label}

```c,label=c
int mpo_externalize_pipe_label(struct label *label, char *element_name,
    struct sbuf *sb, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要外部化的标签 | |
| `element_name` | 要外部化其标签的策略名称 | |
| `sb` | 用于填充标签文本表示的字符串缓冲区 | |
| `claimed` | 当 `element_data` 可以被填充时应递增 | |

根据传入的标签结构生成外部化标签。外部化标签由标签内容的文本表示组成，可供用户态应用程序使用，并可由用户阅读。目前所有策略的 `externalize` 入口点都会被调用，因此实现应在尝试填充 `sb` 之前检查 `element_name` 的内容。如果 `element_name` 与你策略的名称不匹配，只需返回 0。只有在外部化标签数据时发生错误才返回非零值。一旦策略填充了 `element_data`，`*claimed` 应递增。

#### 6.7.2.33. `mpo_externalize_socket_label` {#_6-7-2-33-mpo-externalize-socket-label}

```c,label=c
int mpo_externalize_socket_label(struct label *label, char *element_name,
    struct sbuf *sb, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要外部化的标签 | |
| `element_name` | 要外部化其标签的策略名称 | |
| `sb` | 用于填充标签文本表示的字符串缓冲区 | |
| `claimed` | 当 `element_data` 可以被填充时应递增 | |

根据传入的标签结构生成外部化标签。外部化标签由标签内容的文本表示组成，可供用户态应用程序使用，并可由用户阅读。目前所有策略的 `externalize` 入口点都会被调用，因此实现应在尝试填充 `sb` 之前检查 `element_name` 的内容。如果 `element_name` 与你策略的名称不匹配，只需返回 0。只有在外部化标签数据时发生错误才返回非零值。一旦策略填充了 `element_data`，`*claimed` 应递增。

#### 6.7.2.34. `mpo_externalize_socket_peer_label` {#_6-7-2-34-mpo-externalize-socket-peer-label}

```c,label=c
int mpo_externalize_socket_peer_label(struct label *label, char *element_name,
    struct sbuf *sb, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要外部化的标签 | |
| `element_name` | 要外部化其标签的策略名称 | |
| `sb` | 用于填充标签文本表示的字符串缓冲区 | |
| `claimed` | 当 `element_data` 可以被填充时应递增 | |

根据传入的标签结构生成外部化标签。外部化标签由标签内容的文本表示组成，可供用户态应用程序使用，并可由用户阅读。目前所有策略的 `externalize` 入口点都会被调用，因此实现应在尝试填充 `sb` 之前检查 `element_name` 的内容。如果 `element_name` 与你策略的名称不匹配，只需返回 0。只有在外部化标签数据时发生错误才返回非零值。一旦策略填充了 `element_data`，`*claimed` 应递增。

#### 6.7.2.35. `mpo_externalize_vnode_label` {#_6-7-2-35-mpo-externalize-vnode-label}

```c,label=c
int mpo_externalize_vnode_label(struct label *label, char *element_name,
    struct sbuf *sb, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要外部化的标签 | |
| `element_name` | 要外部化其标签的策略名称 | |
| `sb` | 用于填充标签文本表示的字符串缓冲区 | |
| `claimed` | 当 `element_data` 可以被填充时应递增 | |

根据传入的标签结构生成外部化标签。外部化标签由标签内容的文本表示组成，可供用户态应用程序使用，并可由用户阅读。目前所有策略的 `externalize` 入口点都会被调用，因此实现应在尝试填充 `sb` 之前检查 `element_name` 的内容。如果 `element_name` 与你策略的名称不匹配，只需返回 0。只有在外部化标签数据时发生错误才返回非零值。一旦策略填充了 `element_data`，`*claimed` 应递增。

#### 6.7.2.36. `mpo_internalize_cred_label` {#_6-7-2-36-mpo-internalize-cred-label}

```c,label=c
int mpo_internalize_cred_label(struct label *label, char *element_name,
    char *element_data, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要填充的标签 | |
| `element_name` | 要内部化其标签的策略名称 | |
| `element_data` | 要内部化的文本数据 | |
| `claimed` | 当数据可以成功内部化时应递增 | |

根据文本格式的外部化标签数据生成内部标签结构。目前，当请求内部化时，所有策略的 `internalize` 入口点都会被调用，因此实现应把 `element_name` 的内容与自己的名称比较，以确保应当内部化 `element_data` 中的数据。与 `externalize` 入口点一样，如果 `element_name` 与自己的名称不匹配，或者数据成功内部化，入口点应返回 0；在后一种情况下，`*claimed` 应递增。

#### 6.7.2.37. `mpo_internalize_ifnet_label` {#_6-7-2-37-mpo-internalize-ifnet-label}

```c,label=c
int mpo_internalize_ifnet_label(struct label *label, char *element_name,
    char *element_data, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要填充的标签 | |
| `element_name` | 要内部化其标签的策略名称 | |
| `element_data` | 要内部化的文本数据 | |
| `claimed` | 当数据可以成功内部化时应递增 | |

根据文本格式的外部化标签数据生成内部标签结构。目前，当请求内部化时，所有策略的 `internalize` 入口点都会被调用，因此实现应把 `element_name` 的内容与自己的名称比较，以确保应当内部化 `element_data` 中的数据。与 `externalize` 入口点一样，如果 `element_name` 与自己的名称不匹配，或者数据成功内部化，入口点应返回 0；在后一种情况下，`*claimed` 应递增。

#### 6.7.2.38. `mpo_internalize_pipe_label` {#_6-7-2-38-mpo-internalize-pipe-label}

```c,label=c
int mpo_internalize_pipe_label(struct label *label, char *element_name,
    char *element_data, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要填充的标签 | |
| `element_name` | 要内部化其标签的策略名称 | |
| `element_data` | 要内部化的文本数据 | |
| `claimed` | 当数据可以成功内部化时应递增 | |

根据文本格式的外部化标签数据生成内部标签结构。目前，当请求内部化时，所有策略的 `internalize` 入口点都会被调用，因此实现应把 `element_name` 的内容与自己的名称比较，以确保应当内部化 `element_data` 中的数据。与 `externalize` 入口点一样，如果 `element_name` 与自己的名称不匹配，或者数据成功内部化，入口点应返回 0；在后一种情况下，`*claimed` 应递增。

#### 6.7.2.39. `mpo_internalize_socket_label` {#_6-7-2-39-mpo-internalize-socket-label}

```c,label=c
int mpo_internalize_socket_label(struct label *label, char *element_name,
    char *element_data, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要填充的标签 | |
| `element_name` | 要内部化其标签的策略名称 | |
| `element_data` | 要内部化的文本数据 | |
| `claimed` | 当数据可以成功内部化时应递增 | |

根据文本格式的外部化标签数据生成内部标签结构。目前，当请求内部化时，所有策略的 `internalize` 入口点都会被调用，因此实现应把 `element_name` 的内容与自己的名称比较，以确保应当内部化 `element_data` 中的数据。与 `externalize` 入口点一样，如果 `element_name` 与自己的名称不匹配，或者数据成功内部化，入口点应返回 0；在后一种情况下，`*claimed` 应递增。

#### 6.7.2.40. `mpo_internalize_vnode_label` {#_6-7-2-40-mpo-internalize-vnode-label}

```c,label=c
int mpo_internalize_vnode_label(struct label *label, char *element_name,
    char *element_data, int *claimed);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `label` | 要填充的标签 | |
| `element_name` | 要内部化其标签的策略名称 | |
| `element_data` | 要内部化的文本数据 | |
| `claimed` | 当数据可以成功内部化时应递增 | |

根据文本格式的外部化标签数据生成内部标签结构。目前，当请求内部化时，所有策略的 `internalize` 入口点都会被调用，因此实现应把 `element_name` 的内容与自己的名称比较，以确保应当内部化 `element_data` 中的数据。与 `externalize` 入口点一样，如果 `element_name` 与自己的名称不匹配，或者数据成功内部化，入口点应返回 0；在后一种情况下，`*claimed` 应递增。

### 6.7.3. 标签事件 {#_6-7-3-标签事件}

MAC 框架使用这一类入口点，使策略能够维护内核对象上的标签信息。对于 MAC 策略所关注的每个带标签内核对象，可以注册与相关生命周期事件对应的入口点。所有对象都实现初始化、创建和销毁钩子。某些对象还实现重新打标签，允许用户进程更改对象上的标签。某些对象还实现对象特定的事件，例如与 IP 重组相关的标签事件。典型的带标签对象具有以下入口点生命周期：

```
标签初始化                  o
（对象特定的等待）           \
标签创建                      o
                               \
重新打标签事件，                 o--<--.
各种对象特定事件、               |     |
访问控制事件                    ~-->--o
                                       \
标签销毁                                 o
```

标签初始化允许策略分配内存并为标签设置初始值，此时尚无对象使用的上下文。分配给策略的标签槽默认会被清零，因此某些策略可能无需执行初始化。

标签创建发生在内核结构与实际内核对象关联时。例如，Mbuf 可能被分配后留在池中未被使用，直到需要时为止。mbuf 分配会触发 mbuf 上的标签初始化，而 mbuf 创建发生在 mbuf 与某个数据报关联时。通常，创建事件会提供上下文，包括创建的情景以及创建过程中其他相关对象的标签。例如，当从套接字创建 mbuf 时，除了新的 mbuf 及其标签之外，套接字及其标签也会呈现给已注册的策略。不鼓励在创建事件中分配内存，因为它可能发生在内核的性能敏感部分；此外，创建调用不允许失败，因此无法报告内存分配失败。

对象特定事件一般不属于其他大类标签事件，但通常会提供机会，依据额外上下文修改或更新对象上的标签。例如，由于又有一个 mbuf 被接受到 IP 分片重组队列，该队列上的标签可能在 MAC_UPDATE_IPQ 入口点期间被更新。

访问控制事件将在下一节详细讨论。

标签销毁允许策略在标签与对象关联期间释放与该标签相关的存储或状态，以便支持该对象的内核数据结构可以被重用或释放。

除了与特定内核对象关联的标签之外，还存在另一类标签：临时标签。这些标签用于存储用户进程提交的更新信息。它们的初始化和销毁与其他标签类型相同，但创建事件是 MAC_INTERNALIZE，它接受一个用户标签并将其转换为内核内表示。

#### 6.7.3.1. 文件系统对象打标签事件操作 {#_6-7-3-1-文件系统对象打标签事件操作}

##### 6.7.3.1.1. `mpo_associate_vnode_devfs` {#_6-7-3-1-1-mpo-associate-vnode-devfs}

```c,label=c
void mpo_associate_vnode_devfs(struct mount *mp, struct label *fslabel,
    struct devfs_dirent *de, struct label *delabel, struct vnode *vp,
    struct label *vlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `mp` | Devfs 挂载点 | |
| `fslabel` | Devfs 文件系统标签（`mp->mnt_fslabel`） | |
| `de` | Devfs 目录项 | |
| `delabel` | 与 `de` 关联的策略标签 | |
| `vp` | 与 `de` 关联的 vnode | |
| `vlabel` | 与 `vp` 关联的策略标签 | |

根据传入的 `de` 及其标签，为新创建的 devfs vnode 填充标签（`vlabel`）。

##### 6.7.3.1.2. `mpo_associate_vnode_extattr` {#_6-7-3-1-2-mpo-associate-vnode-extattr}

```c,label=c
int mpo_associate_vnode_extattr(struct mount *mp, struct label *fslabel,
    struct vnode *vp, struct label *vlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `mp` | 文件系统挂载点 | |
| `fslabel` | 文件系统标签 | |
| `vp` | 要打标签的 vnode | |
| `vlabel` | 与 `vp` 关联的策略标签 | |

尝试从文件系统扩展属性中获取 `vp` 的标签。成功时返回 `0`。如果不支持扩展属性获取，一种可接受的退路是把 `fslabel` 复制到 `vlabel`。发生错误时，应返回适合 `errno` 的值。

##### 6.7.3.1.3. `mpo_associate_vnode_singlelabel` {#_6-7-3-1-3-mpo-associate-vnode-singlelabel}

```c,label=c
void mpo_associate_vnode_singlelabel(struct mount *mp, struct label *fslabel,
    struct vnode *vp, struct label *vlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `mp` | 文件系统挂载点 | |
| `fslabel` | 文件系统标签 | |
| `vp` | 要打标签的 vnode | |
| `vlabel` | 与 `vp` 关联的策略标签 | |

在非多标签文件系统上，调用该入口点，依据文件系统标签 `fslabel` 设置 `vp` 的策略标签。

##### 6.7.3.1.4. `mpo_create_devfs_device` {#_6-7-3-1-4-mpo-create-devfs-device}

```c,label=c
void mpo_create_devfs_device(dev_t dev, struct devfs_dirent *devfs_dirent,
    struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `dev` | 与 `devfs_dirent` 对应的设备 | |
| `devfs_dirent` | 要打标签的 devfs 目录项 | |
| `label` | 要填充的 `devfs_dirent` 标签 | |

为传入设备所创建的 devfs_dirent 填充标签。当设备文件系统被挂载、重新生成，或新设备可用时，将进行此调用。

##### 6.7.3.1.5. `mpo_create_devfs_directory` {#_6-7-3-1-5-mpo-create-devfs-directory}

```c,label=c
void mpo_create_devfs_directory(char *dirname, int dirnamelen,
    struct devfs_dirent *devfs_dirent, struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `dirname` | 正在创建的目录名 | |
| `namelen` | 字符串 `dirname` 的长度 | |
| `devfs_dirent` | 正在创建的目录的 devfs 目录项 | |

为传入目录所创建的 devfs_dirent 填充标签。当设备文件系统被挂载、重新生成，或需要特定目录层次的新设备可用时，将进行此调用。

##### 6.7.3.1.6. `mpo_create_devfs_symlink` {#_6-7-3-1-6-mpo-create-devfs-symlink}

```c,label=c
void mpo_create_devfs_symlink(struct ucred *cred, struct mount *mp,
    struct devfs_dirent *dd, struct label *ddlabel, struct devfs_dirent *de,
    struct label *delabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `mp` | Devfs 挂载点 | |
| `dd` | 链接目标 | |
| `ddlabel` | 与 `dd` 关联的标签 | |
| `de` | 符号链接条目 | |
| `delabel` | 与 `de` 关联的标签 | |

为新创建的 [devfs(5)](https://man.freebsd.org/cgi/man.cgi?query=devfs&sektion=5&format=html) 符号链接条目填充标签（`delabel`）。

##### 6.7.3.1.7. `mpo_create_vnode_extattr` {#_6-7-3-1-7-mpo-create-vnode-extattr}

```c,label=c
int mpo_create_vnode_extattr(struct ucred *cred, struct mount *mp,
    struct label *fslabel, struct vnode *dvp, struct label *dlabel,
    struct vnode *vp, struct label *vlabel, struct componentname *cnp);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `mount` | 文件系统挂载点 | |
| `label` | 文件系统标签 | |
| `dvp` | 父目录 vnode | |
| `dlabel` | 与 `dvp` 关联的标签 | |
| `vp` | 新创建的 vnode | |
| `vlabel` | 与 `vp` 关联的策略标签 | |
| `cnp` | `vp` 的组件名 | |

把 `vp` 的标签写入相应的扩展属性。如果写入成功，用该标签填充 `vlabel`，并返回 0。否则返回适当的错误。

##### 6.7.3.1.8. `mpo_create_mount` {#_6-7-3-1-8-mpo-create-mount}

```c,label=c
void mpo_create_mount(struct ucred *cred, struct mount *mp, struct label *mnt,
    struct label *fslabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `mp` | 对象；正在挂载的文件系统 | |
| `mntlabel` | 要为 `mp` 填充的策略标签 | |
| `fslabel` | `mp` 所挂载文件系统的策略标签 | |

为传入主体凭据正在创建的挂载点填充标签。当新文件系统被挂载时，将进行此调用。

##### 6.7.3.1.9. `mpo_create_root_mount` {#_6-7-3-1-9-mpo-create-root-mount}

```c,label=c
void mpo_create_root_mount(struct ucred *cred, struct mount *mp,
    struct label *mntlabel, struct label *fslabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| 参见上文 `mpo_create_mount`。 | | |

为传入主体凭据正在创建的挂载点填充标签。当根文件系统被挂载时，将在 `mpo_create_mount` 之后进行此调用。

##### 6.7.3.1.10. `mpo_relabel_vnode` {#_6-7-3-1-10-mpo-relabel-vnode}

```c,label=c
void mpo_relabel_vnode(struct ucred *cred, struct vnode *vp,
    struct label *vnodelabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 要重新打标签的 vnode | |
| `vnodelabel` | `vp` 现有的策略标签 | |
| `newlabel` | 新的、可能不完整的标签，用于替换 `vnodelabel` | |

根据传入的更新 vnode 标签和传入的主体凭据，更新传入 vnode 上的标签。

##### 6.7.3.1.11. `mpo_setlabel_vnode_extattr` {#_6-7-3-1-11-mpo-setlabel-vnode-extattr}

```c,label=c
int mpo_setlabel_vnode_extattr(struct ucred *cred, struct vnode *vp,
    struct label *vlabel, struct label *intlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 正在为其写入标签的 vnode | |
| `vlabel` | 与 `vp` 关联的策略标签 | |
| `intlabel` | 要写出的标签 | |

把 `intlabel` 中的策略写入扩展属性。这由 `vop_stdcreatevnode_ea` 调用。

##### 6.7.3.1.12. `mpo_update_devfsdirent` {#_6-7-3-1-12-mpo-update-devfsdirent}

```c,label=c
void mpo_update_devfsdirent(struct devfs_dirent *devfs_dirent,
    struct label *direntlabel, struct vnode *vp, struct label *vnodelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `devfs_dirent` | 对象；devfs 目录项 | |
| `direntlabel` | 要更新的 `devfs_dirent` 策略标签 | |
| `vp` | 父 vnode | 已加锁 |
| `vnodelabel` | `vp` 的策略标签 | |

根据传入的 devfs vnode 标签更新 `devfs_dirent` 标签。当 devfs vnode 成功重新打标签后，将进行此调用，以提交标签变更，使其即使 vnode 被回收也能保持。当在 devfs 中创建符号链接时，在调用 `mac_vnode_create_from_vnode` 初始化 vnode 标签之后，也会进行此调用。

#### 6.7.3.2. IPC 对象打标签事件操作 {#_6-7-3-2-ipc-对象打标签事件操作}

##### 6.7.3.2.1. `mpo_create_mbuf_from_socket` {#_6-7-3-2-1-mpo-create-mbuf-from-socket}

```c,label=c
void mpo_create_mbuf_from_socket(struct socket *so, struct label *socketlabel,
    struct mbuf *m, struct label *mbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `socket` | 套接字 | 套接字加锁工作仍在进行中 |
| `socketlabel` | `socket` 的策略标签 | |
| `m` | 对象；mbuf | |
| `mbuflabel` | 要为 `m` 填充的策略标签 | |

根据传入的套接字标签，为新创建的 mbuf 头部设置标签。当套接字生成新的数据报或消息并存入传入的 mbuf 时，将进行此调用。

##### 6.7.3.2.2. `mpo_create_pipe` {#_6-7-3-2-2-mpo-create-pipe}

```c,label=c
void mpo_create_pipe(struct ucred *cred, struct pipe *pipe,
    struct label *pipelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `pipelabel` | 与 `pipe` 关联的策略标签 | |

根据传入的主体凭据，为新创建的管道设置标签。当创建新管道时，将进行此调用。

##### 6.7.3.2.3. `mpo_create_socket` {#_6-7-3-2-3-mpo-create-socket}

```c,label=c
void mpo_create_socket(struct ucred *cred, struct socket *so,
    struct label *socketlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | 不可变 |
| `so` | 对象；要打标签的套接字 | |
| `socketlabel` | 要为 `so` 填充的标签 | |

根据传入的主体凭据，为新创建的套接字设置标签。当创建套接字时，将进行此调用。

##### 6.7.3.2.4. `mpo_create_socket_from_socket` {#_6-7-3-2-4-mpo-create-socket-from-socket}

```c,label=c
void mpo_create_socket_from_socket(struct socket *oldsocket,
    struct label *oldsocketlabel, struct socket *newsocket,
    struct label *newsocketlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `oldsocket` | 监听套接字 | |
| `oldsocketlabel` | 与 `oldsocket` 关联的策略标签 | |
| `newsocket` | 新套接字 | |
| `newsocketlabel` | 与 `newsocketlabel` 关联的策略标签 | |

基于 [listen(2)](https://man.freebsd.org/cgi/man.cgi?query=listen&sektion=2&format=html) 套接字 `oldsocket`，为刚被 [accept(2)](https://man.freebsd.org/cgi/man.cgi?query=accept&sektion=2&format=html) 的套接字 `newsocket` 打标签。

##### 6.7.3.2.5. `mpo_relabel_pipe` {#_6-7-3-2-5-mpo-relabel-pipe}

```c,label=c
void mpo_relabel_pipe(struct ucred *cred, struct pipe *pipe,
    struct label *oldlabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `oldlabel` | 与 `pipe` 关联的当前策略标签 | |
| `newlabel` | 要应用到 `pipe` 的策略标签更新 | |

把新标签 `newlabel` 应用到 `pipe`。

##### 6.7.3.2.6. `mpo_relabel_socket` {#_6-7-3-2-6-mpo-relabel-socket}

```c,label=c
void mpo_relabel_socket(struct ucred *cred, struct socket *so,
    struct label *oldlabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | 不可变 |
| `so` | 对象；套接字 | |
| `oldlabel` | `so` 的当前标签 | |
| `newlabel` | 对 `so` 的标签更新 | |

根据传入的套接字标签更新，更新套接字上的标签。

##### 6.7.3.2.7. `mpo_set_socket_peer_from_mbuf` {#_6-7-3-2-7-mpo-set-socket-peer-from-mbuf}

```c,label=c
void mpo_set_socket_peer_from_mbuf(struct mbuf *mbuf, struct label *mbuflabel,
    struct label *oldlabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `mbuf` | 通过套接字收到的第一个数据报 | |
| `mbuflabel` | `mbuf` 的标签 | |
| `oldlabel` | 套接字的当前标签 | |
| `newlabel` | 要为套接字填充的策略标签 | |

根据传入的 mbuf 标签，在流套接字上设置对端标签。当流套接字收到第一个数据报时进行此调用，但 Unix 域套接字除外。

##### 6.7.3.2.8. `mpo_set_socket_peer_from_socket` {#_6-7-3-2-8-mpo-set-socket-peer-from-socket}

```c,label=c
void mpo_set_socket_peer_from_socket(struct socket *oldsocket,
    struct label *oldsocketlabel, struct socket *newsocket,
    struct label *newsocketpeerlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `oldsocket` | 本地套接字 | |
| `oldsocketlabel` | `oldsocket` 的策略标签 | |
| `newsocket` | 对端套接字 | |
| `newsocketpeerlabel` | 要为 `newsocket` 填充的策略标签 | |

根据传入的远程套接字端点，在流式 UNIX 域套接字上设置对端标签。当套接字对连接时进行此调用，两个端点各进行一次。

#### 6.7.3.3. 网络对象打标签事件操作 {#_6-7-3-3-网络对象打标签事件操作}

##### 6.7.3.3.1. `mpo_create_bpfdesc` {#_6-7-3-3-1-mpo-create-bpfdesc}

```c,label=c
void mpo_create_bpfdesc(struct ucred *cred, struct bpf_d *bpf_d,
    struct label *bpflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | 不可变 |
| `bpf_d` | 对象；bpf 描述符 | |
| `bpf` | 要为 `bpf_d` 填充的策略标签 | |

根据传入的主体凭据，为新创建的 BPF 描述符设置标签。当具有传入主体凭据的进程打开 BPF 设备节点时，将进行此调用。

##### 6.7.3.3.2. `mpo_create_ifnet` {#_6-7-3-3-2-mpo-create-ifnet}

```c,label=c
void mpo_create_ifnet(struct ifnet *ifnet, struct label *ifnetlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `ifnet` | 网络接口 | |
| `ifnetlabel` | 要为 `ifnet` 填充的策略标签 | |

为新创建的接口设置标签。当新的物理接口对系统可用时，或在引导期间或由于用户操作而实例化伪接口时，可能进行此调用。

##### 6.7.3.3.3. `mpo_create_ipq` {#_6-7-3-3-3-mpo-create-ipq}

```c,label=c
void mpo_create_ipq(struct mbuf *fragment, struct label *fragmentlabel,
    struct ipq *ipq, struct label *ipqlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `fragment` | 收到的第一个 IP 分片 | |
| `fragmentlabel` | `fragment` 的策略标签 | |
| `ipq` | 要打标签的 IP 重组队列 | |
| `ipqlabel` | 要为 `ipq` 填充的策略标签 | |

根据收到的第一个分片的 mbuf 头部，为新创建的 IP 分片重组队列设置标签。

##### 6.7.3.3.4. `mpo_create_datagram_from_ipq` {#_6-7-3-3-4-mpo-create-datagram-from-ipq}

```c,label=c
void mpo_create_create_datagram_from_ipq(struct ipq *ipq,
    struct label *ipqlabel, struct mbuf *datagram, struct label *datagramlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `ipq` | IP 重组队列 | |
| `ipqlabel` | `ipq` 的策略标签 | |
| `datagram` | 要打标签的数据报 | |
| `datagramlabel` | 要为 `datagramlabel` 填充的策略标签 | |

根据生成它的 IP 分片重组队列，为新重组的 IP 数据报设置标签。

##### 6.7.3.3.5. `mpo_create_fragment` {#_6-7-3-3-5-mpo-create-fragment}

```c,label=c
void mpo_create_fragment(struct mbuf *datagram, struct label *datagramlabel,
    struct mbuf *fragment, struct label *fragmentlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `datagram` | 数据报 | |
| `datagramlabel` | `datagram` 的策略标签 | |
| `fragment` | 要打标签的分片 | |
| `fragmentlabel` | 要为 `datagram` 填充的策略标签 | |

根据数据报 mbuf 头部的标签，为新创建的 IP 分片的 mbuf 头部设置标签，该分片由该数据报生成。

##### 6.7.3.3.6. `mpo_create_mbuf_from_mbuf` {#_6-7-3-3-6-mpo-create-mbuf-from-mbuf}

```c,label=c
void mpo_create_mbuf_from_mbuf(struct mbuf *oldmbuf, struct label *oldmbuflabel,
    struct mbuf *newmbuf, struct label *newmbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `oldmbuf` | 现有（源）mbuf | |
| `oldmbuflabel` | `oldmbuf` 的策略标签 | |
| `newmbuf` | 要打标签的新 mbuf | |
| `newmbuflabel` | 要为 `newmbuf` 填充的策略标签 | |

根据现有数据报的 mbuf 头部，为新创建的数据报的 mbuf 头部设置标签。此调用可能出现在多种情况下，包括为对齐目的而重新分配 mbuf 时。

##### 6.7.3.3.7. `mpo_create_mbuf_linklayer` {#_6-7-3-3-7-mpo-create-mbuf-linklayer}

```c,label=c
void mpo_create_mbuf_linklayer(struct ifnet *ifnet, struct label *ifnetlabel,
    struct mbuf *mbuf, struct label *mbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `ifnet` | 网络接口 | |
| `ifnetlabel` | `ifnet` 的策略标签 | |
| `mbuf` | 新数据报的 mbuf 头部 | |
| `mbuflabel` | 要为 `mbuf` 填充的策略标签 | |

为链路层响应而新创建的数据报，设置其 mbuf 头部的标签，该响应针对传入的接口。此调用可能出现在多种情况下，包括 IPv4 和 IPv6 协议栈中的 ARP 或 ND6 响应。

##### 6.7.3.3.8. `mpo_create_mbuf_from_bpfdesc` {#_6-7-3-3-8-mpo-create-mbuf-from-bpfdesc}

```c,label=c
void mpo_create_mbuf_from_bpfdesc(struct bpf_d *bpf_d, struct label *bpflabel,
    struct mbuf *mbuf, struct label *mbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `bpf_d` | BPF 描述符 | |
| `bpflabel` | `bpflabel` 的策略标签 | |
| `mbuf` | 要打标签的新 mbuf | |
| `mbuflabel` | 要为 `mbuf` 填充的策略标签 | |

根据传入的 BPF 描述符，为新创建的数据报的 mbuf 头部设置标签，该数据报使用该描述符生成。当对与传入 BPF 描述符关联的 BPF 设备执行写操作时，将进行此调用。

##### 6.7.3.3.9. `mpo_create_mbuf_from_ifnet` {#_6-7-3-3-9-mpo-create-mbuf-from-ifnet}

```c,label=c
void mpo_create_mbuf_from_ifnet(struct ifnet *ifnet, struct label *ifnetlabel,
    struct mbuf *mbuf, struct label *mbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `ifnet` | 网络接口 | |
| `ifnetlabel` | `ifnetlabel` 的策略标签 | |
| `mbuf` | 新数据报的 mbuf 头部 | |
| `mbuflabel` | 要为 `mbuf` 填充的策略标签 | |

根据传入的网络接口，为新创建的数据报的 mbuf 头部设置标签。

##### 6.7.3.3.10. `mpo_create_mbuf_multicast_encap` {#_6-7-3-3-10-mpo-create-mbuf-multicast-encap}

```c,label=c
void mpo_create_mbuf_multicast_encap(struct mbuf *oldmbuf,
    struct label *oldmbuflabel, struct ifnet *ifnet, struct label *ifnetlabel,
    struct mbuf *newmbuf, struct label *newmbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `oldmbuf` | 现有数据报的 mbuf 头部 | |
| `oldmbuflabel` | `oldmbuf` 的策略标签 | |
| `ifnet` | 网络接口 | |
| `ifnetlabel` | `ifnet` 的策略标签 | |
| `newmbuf` | 要为新的数据报打标签的 mbuf 头部 | |
| `newmbuflabel` | 要为 `newmbuf` 填充的策略标签 | |

当现有数据报经传入的多播封装接口处理时，根据该数据报，为新创建的数据报的 mbuf 头部设置标签。当要使用虚拟接口递送 mbuf 时，将进行此调用。

##### 6.7.3.3.11. `mpo_create_mbuf_netlayer` {#_6-7-3-3-11-mpo-create-mbuf-netlayer}

```c,label=c
void mpo_create_mbuf_netlayer(struct mbuf *oldmbuf, struct label *oldmbuflabel,
    struct mbuf *newmbuf, struct label *newmbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `oldmbuf` | 收到的数据报 | |
| `oldmbuflabel` | `oldmbuf` 的策略标签 | |
| `newmbuf` | 新创建的数据报 | |
| `newmbuflabel` | `newmbuf` 的策略标签 | |

设置新创建的数据报的 mbuf 头部标签，该数据报由 IP 协议栈为响应现有的已收到数据报（`oldmbuf`）而生成。此调用可能出现在多种情况下，包括响应 ICMP 请求数据报时。

##### 6.7.3.3.12. `mpo_fragment_match` {#_6-7-3-3-12-mpo-fragment-match}

```c,label=c
int mpo_fragment_match(struct mbuf *fragment, struct label *fragmentlabel,
    struct ipq *ipq, struct label *ipqlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `fragment` | IP 数据报分片 | |
| `fragmentlabel` | `fragment` 的策略标签 | |
| `ipq` | IP 分片重组队列 | |
| `ipqlabel` | `ipq` 的策略标签 | |

判断包含 IP 数据报分片的 mbuf 头部（`fragment`）是否与传入的 IP 分片重组队列（`ipq`）的标签匹配。匹配成功返回 (1)，不匹配返回 (0)。当 IP 协议栈尝试为新收到的分片寻找现有的分片重组队列时进行此调用；如果失败，可能为该分片实例化新的分片重组队列。策略可以使用此入口点，在策略依据标签或其他信息不允许重组时，阻止原本匹配的 IP 分片被重组。

##### 6.7.3.3.13. `mpo_relabel_ifnet` {#_6-7-3-3-13-mpo-relabel-ifnet}

```c,label=c
void mpo_relabel_ifnet(struct ucred *cred, struct ifnet *ifnet,
    struct label *ifnetlabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `ifnet` | 对象；网络接口 | |
| `ifnetlabel` | `ifnet` 的策略标签 | |
| `newlabel` | 要应用到 `ifnet` 的标签更新 | |

根据传入的更新标签 `newlabel` 和传入的主体凭据 `cred`，更新网络接口 `ifnet` 的标签。

##### 6.7.3.3.14. `mpo_update_ipq` {#_6-7-3-3-14-mpo-update-ipq}

```c,label=c
void mpo_update_ipq(struct mbuf *fragment, struct label *fragmentlabel,
    struct ipq *ipq, struct label *ipqlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `mbuf` | IP 分片 | |
| `mbuflabel` | `mbuf` 的策略标签 | |
| `ipq` | IP 分片重组队列 | |
| `ipqlabel` | 要为 `ipq` 更新的策略标签 | |

根据传入的 IP 分片 mbuf 头部（`mbuf`）是否被接受，更新 IP 分片重组队列（`ipq`）上的标签。

#### 6.7.3.4. 进程打标签事件操作 {#_6-7-3-4-进程打标签事件操作}

##### 6.7.3.4.1. `mpo_create_cred` {#_6-7-3-4-1-mpo-create-cred}

```c,label=c
void mpo_create_cred(struct ucred *parent_cred, struct ucred *child_cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `parent_cred` | 父主体凭据 | |
| `child_cred` | 子主体凭据 | |

根据传入的主体凭据，设置新创建的主体凭据的标签。当对新创建的 `struct ucred` 调用 [crcopy(9)](https://man.freebsd.org/cgi/man.cgi?query=crcopy&sektion=9&format=html) 时，将进行此调用。不应将此调用与进程派生或创建事件混淆。

##### 6.7.3.4.2. `mpo_execve_transition` {#_6-7-3-4-2-mpo-execve-transition}

```c,label=c
void mpo_execve_transition(struct ucred *old, struct ucred *new,
    struct vnode *vp, struct label *vnodelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `old` | 现有主体凭据 | 不可变 |
| `new` | 要打标签的新主体凭据 | |
| `vp` | 要执行的文件 | 已加锁 |
| `vnodelabel` | `vp` 的策略标签 | |

根据执行传入 vnode（`vp`）引起的标签转换，从传入的现有主体凭据（`old`）更新新创建的主体凭据（`new`）的标签。当进程执行传入的 vnode 且其中一个策略从 `mpo_execve_will_transition` 入口点返回成功时，将发生此调用。策略可以选择简单地调用 `mpo_create_cred` 并传入两个主体凭据来实现此调用，从而不实现转换事件。如果策略实现了 `mpo_create_cred`，即使没有实现 `mpo_execve_will_transition`，也不应让此入口点保持未实现。

##### 6.7.3.4.3. `mpo_execve_will_transition` {#_6-7-3-4-3-mpo-execve-will-transition}

```c,label=c
int mpo_execve_will_transition(struct ucred *old, struct vnode *vp,
    struct label *vnodelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `old` | 执行 [execve(2)](https://man.freebsd.org/cgi/man.cgi?query=execve&sektion=2&format=html) 之前的主体凭据 | 不可变 |
| `vp` | 要执行的文件 | |
| `vnodelabel` | `vp` 的策略标签 | |

判断在传入的主体凭据执行传入的 vnode 后，策略是否希望执行转换事件。需要转换返回 1，不需要返回 0。即使策略返回 0，它也应能正确处理 `mpo_execve_transition` 被意外调用的情况，因为该调用可能是另一个策略请求转换所导致的。

##### 6.7.3.4.4. `mpo_create_proc0` {#_6-7-3-4-4-mpo-create-proc0}

```c,label=c
void mpo_create_proc0(struct ucred *cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 要填充的主体凭据 | |

创建进程 0 的主体凭据，它是所有内核进程的父进程。

##### 6.7.3.4.5. `mpo_create_proc1` {#_6-7-3-4-5-mpo-create-proc1}

```c,label=c
void mpo_create_proc1(struct ucred *cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 要填充的主体凭据 | |

创建进程 1 的主体凭据，它是所有用户进程的父进程。

##### 6.7.3.4.6. `mpo_relabel_cred` {#_6-7-3-4-6-mpo-relabel-cred}

```c,label=c
void mpo_relabel_cred(struct ucred *cred, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `newlabel` | 要应用到 `cred` 的标签更新 | |

根据传入的更新标签，更新主体凭据上的标签。

### 6.7.4. 访问控制检查 {#_6-7-4-访问控制检查}

访问控制入口点允许策略模块影响内核所做的访问控制决策。一般来说（尽管并非总是如此），访问控制入口点的参数会包括一个或多个用于授权的凭据，以及操作中涉及的任何其他对象的信息（可能包括标签）。访问控制入口点可以返回 0 以允许该操作，或返回 [errno(2)](https://man.freebsd.org/cgi/man.cgi?query=errno&sektion=2&format=html) 错误值。调用该入口点时，各已注册策略模块的结果按如下方式组合：如果所有模块都允许操作成功，则返回成功。如果一个或多个模块返回失败，则返回失败。如果多于一个模块返回失败，则按以下优先级选择返回给用户的 errno 值，该优先级由 **kern_mac.c** 中的 `error_select()` 函数实现：

| 优先级 | 错误值 |
| :---: | :---: |
| 最高 | EDEADLK |
| | EINVAL |
| | ESRCH |
| | EACCES |
| 最低 | EPERM |

如果所有模块返回的错误值都不在优先级表中，则将从该集合中任意选择一个值返回。一般而言，这些规则按以下顺序赋予优先级：内核失败、无效参数、对象不存在、不允许访问、其他。

#### 6.7.4.1. `mpo_check_bpfdesc_receive` {#_6-7-4-1-mpo-check-bpfdesc-receive}

```c,label=c
int mpo_check_bpfdesc_receive(struct bpf_d *bpf_d, struct label *bpflabel,
    struct ifnet *ifnet, struct label *ifnetlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `bpf_d` | 主体；BPF 描述符 | |
| `bpflabel` | `bpf_d` 的策略标签 | |
| `ifnet` | 对象；网络接口 | |
| `ifnetlabel` | `ifnet` 的策略标签 | |

判断 MAC 框架是否应允许来自传入接口的数据报递送到传入 BPF 描述符的缓冲区。成功返回 (0)，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.2. `mpo_check_kenv_dump` {#_6-7-4-2-mpo-check-kenv-dump}

```c,label=c
int mpo_check_kenv_dump(struct ucred *cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |

判断是否应允许主体获取内核环境（参见 [kenv(2)](https://man.freebsd.org/cgi/man.cgi?query=kenv&sektion=2&format=html)）。

#### 6.7.4.3. `mpo_check_kenv_get` {#_6-7-4-3-mpo-check-kenv-get}

```c,label=c
int mpo_check_kenv_get(struct ucred *cred, char *name);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `name` | 内核环境变量名 | |

判断是否应允许主体获取指定内核环境变量的值。

#### 6.7.4.4. `mpo_check_kenv_set` {#_6-7-4-4-mpo-check-kenv-set}

```c,label=c
int mpo_check_kenv_set(struct ucred *cred, char *name);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `name` | 内核环境变量名 | |

判断是否应允许主体设置指定的内核环境变量。

#### 6.7.4.5. `mpo_check_kenv_unset` {#_6-7-4-5-mpo-check-kenv-unset}

```c,label=c
int mpo_check_kenv_unset(struct ucred *cred, char *name);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `name` | 内核环境变量名 | |

判断是否应允许主体取消设置指定的内核环境变量。

#### 6.7.4.6. `mpo_check_kld_load` {#_6-7-4-6-mpo-check-kld-load}

```c,label=c
int mpo_check_kld_load(struct ucred *cred, struct vnode *vp,
    struct label *vlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 内核模块 vnode | |
| `vlabel` | 与 `vp` 关联的标签 | |

判断是否应允许主体加载指定的模块文件。

#### 6.7.4.7. `mpo_check_kld_stat` {#_6-7-4-7-mpo-check-kld-stat}

```c,label=c
int mpo_check_kld_stat(struct ucred *cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |

判断是否应允许主体获取已加载内核模块文件列表及相关统计信息。

#### 6.7.4.8. `mpo_check_kld_unload` {#_6-7-4-8-mpo-check-kld-unload}

```c,label=c
int mpo_check_kld_unload(struct ucred *cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |

判断是否应允许主体卸载内核模块。

#### 6.7.4.9. `mpo_check_pipe_ioctl` {#_6-7-4-9-mpo-check-pipe-ioctl}

```c,label=c
int mpo_check_pipe_ioctl(struct ucred *cred, struct pipe *pipe,
    struct label *pipelabel, unsigned long cmd, void *data);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `pipelabel` | 与 `pipe` 关联的策略标签 | |
| `cmd` | [ioctl(2)](https://man.freebsd.org/cgi/man.cgi?query=ioctl&sektion=2&format=html) 命令 | |
| `data` | [ioctl(2)](https://man.freebsd.org/cgi/man.cgi?query=ioctl&sektion=2&format=html) 数据 | |

判断是否应允许主体进行指定的 [ioctl(2)](https://man.freebsd.org/cgi/man.cgi?query=ioctl&sektion=2&format=html) 调用。

#### 6.7.4.10. `mpo_check_pipe_poll` {#_6-7-4-10-mpo-check-pipe-poll}

```c,label=c
int mpo_check_pipe_poll(struct ucred *cred, struct pipe *pipe,
    struct label *pipelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `pipelabel` | 与 `pipe` 关联的策略标签 | |

判断是否应允许主体对 `pipe` 执行 poll。

#### 6.7.4.11. `mpo_check_pipe_read` {#_6-7-4-11-mpo-check-pipe-read}

```c,label=c
int mpo_check_pipe_read(struct ucred *cred, struct pipe *pipe,
    struct label *pipelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `pipelabel` | 与 `pipe` 关联的策略标签 | |

判断是否应允许主体读取 `pipe`。

#### 6.7.4.12. `mpo_check_pipe_relabel` {#_6-7-4-12-mpo-check-pipe-relabel}

```c,label=c
int mpo_check_pipe_relabel(struct ucred *cred, struct pipe *pipe,
    struct label *pipelabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `pipelabel` | 与 `pipe` 关联的当前策略标签 | |
| `newlabel` | 对 `pipelabel` 的标签更新 | |

判断是否应允许主体对 `pipe` 重新打标签。

#### 6.7.4.13. `mpo_check_pipe_stat` {#_6-7-4-13-mpo-check-pipe-stat}

```c,label=c
int mpo_check_pipe_stat(struct ucred *cred, struct pipe *pipe,
    struct label *pipelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `pipelabel` | 与 `pipe` 关联的策略标签 | |

判断是否应允许主体获取与 `pipe` 相关的统计信息。

#### 6.7.4.14. `mpo_check_pipe_write` {#_6-7-4-14-mpo-check-pipe-write}

```c,label=c
int mpo_check_pipe_write(struct ucred *cred, struct pipe *pipe,
    struct label *pipelabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `pipe` | 管道 | |
| `pipelabel` | 与 `pipe` 关联的策略标签 | |

判断是否应允许主体写入 `pipe`。

#### 6.7.4.15. `mpo_check_socket_bind` {#_6-7-4-15-mpo-check-socket-bind}

```c,label=c
int mpo_check_socket_bind(struct ucred *cred, struct socket *socket,
    struct label *socketlabel, struct sockaddr *sockaddr);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `socket` | 要绑定的套接字 | |
| `socketlabel` | `socket` 的策略标签 | |
| `sockaddr` | `socket` 的地址 | |

#### 6.7.4.16. `mpo_check_socket_connect` {#_6-7-4-16-mpo-check-socket-connect}

```c,label=c
int mpo_check_socket_connect(struct ucred *cred, struct socket *socket,
    struct label *socketlabel, struct sockaddr *sockaddr);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `socket` | 要连接的套接字 | |
| `socketlabel` | `socket` 的策略标签 | |
| `sockaddr` | `socket` 的地址 | |

判断主体凭据（`cred`）是否可以把传入的套接字（`socket`）连接到传入的套接字地址（`sockaddr`）。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.17. `mpo_check_socket_receive` {#_6-7-4-17-mpo-check-socket-receive}

```c,label=c
int mpo_check_socket_receive(struct ucred *cred, struct socket *so,
    struct label *socketlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `so` | 套接字 | |
| `socketlabel` | 与 `so` 关联的策略标签 | |

判断是否应允许主体从套接字 `so` 接收信息。

#### 6.7.4.18. `mpo_check_socket_send` {#_6-7-4-18-mpo-check-socket-send}

```c,label=c
int mpo_check_socket_send(struct ucred *cred, struct socket *so,
    struct label *socketlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `so` | 套接字 | |
| `socketlabel` | 与 `so` 关联的策略标签 | |

判断是否应允许主体通过套接字 `so` 发送信息。

#### 6.7.4.19. `mpo_check_cred_visible` {#_6-7-4-19-mpo-check-cred-visible}

```c,label=c
int mpo_check_cred_visible(struct ucred *u1, struct ucred *u2);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `u1` | 主体凭据 | |
| `u2` | 对象凭据 | |

判断主体凭据 `u1` 是否能“看到”具有传入主体凭据 `u2` 的其他主体。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM，或者用 ESRCH 隐藏可见性。此调用可能出现在多种情况下，包括 `ps` 使用的进程间状态 sysctl，以及 procfs 查找中。

#### 6.7.4.20. `mpo_check_socket_visible` {#_6-7-4-20-mpo-check-socket-visible}

```c,label=c
int mpo_check_socket_visible(struct ucred *cred, struct socket *socket,
    struct label *socketlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `socket` | 对象；套接字 | |
| `socketlabel` | `socket` 的策略标签 | |

#### 6.7.4.21. `mpo_check_ifnet_relabel` {#_6-7-4-21-mpo-check-ifnet-relabel}

```c,label=c
int mpo_check_ifnet_relabel(struct ucred *cred, struct ifnet *ifnet,
    struct label *ifnetlabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `ifnet` | 对象；网络接口 | |
| `ifnetlabel` | `ifnet` 现有的策略标签 | |
| `newlabel` | 稍后要应用到 `ifnet` 的策略标签更新 | |

判断主体凭据是否可以把传入的网络接口重新打标签为传入的标签更新。

#### 6.7.4.22. `mpo_check_socket_relabel` {#_6-7-4-22-mpo-check-socket-relabel}

```c,label=c
int mpo_check_socket_relabel(struct ucred *cred, struct socket *socket,
    struct label *socketlabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `socket` | 对象；套接字 | |
| `socketlabel` | `socket` 现有的策略标签 | |
| `newlabel` | 稍后要应用到 `socketlabel` 的标签更新 | |

判断主体凭据是否可以把传入的套接字重新打标签为传入的标签更新。

#### 6.7.4.23. `mpo_check_cred_relabel` {#_6-7-4-23-mpo-check-cred-relabel}

```c,label=c
int mpo_check_cred_relabel(struct ucred *cred, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `newlabel` | 稍后要应用到 `cred` 的标签更新 | |

判断主体凭据是否可以把自己重新打标签为传入的标签更新。

#### 6.7.4.24. `mpo_check_vnode_relabel` {#_6-7-4-24-mpo-check-vnode-relabel}

```c,label=c
int mpo_check_vnode_relabel(struct ucred *cred, struct vnode *vp,
    struct label *vnodelabel, struct label *newlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | 不可变 |
| `vp` | 对象；vnode | 已加锁 |
| `vnodelabel` | `vp` 现有的策略标签 | |
| `newlabel` | 稍后要应用到 `vp` 的策略标签更新 | |

判断主体凭据是否可以把传入的 vnode 重新打标签为传入的标签更新。

#### 6.7.4.25. `mpo_check_mount_stat` {#_6-7-4-25-mpo-check-mount-stat}

```c,label=c
int mpo_check_mount_stat(struct ucred *cred, struct mount *mp,
    struct label *mountlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `mp` | 对象；文件系统挂载 | |
| `mountlabel` | `mp` 的策略标签 | |

判断主体凭据是否可以看到对文件系统执行 statfs 的结果。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。此调用可能出现在多种情况下，包括调用 [statfs(2)](https://man.freebsd.org/cgi/man.cgi?query=statfs&sektion=2&format=html) 及相关调用期间，以及确定哪些文件系统应从文件系统列表中排除时，例如调用 [getfsstat(2)](https://man.freebsd.org/cgi/man.cgi?query=getfsstat&sektion=2&format=html) 时。

#### 6.7.4.26. `mpo_check_proc_debug` {#_6-7-4-26-mpo-check-proc-debug}

```c,label=c
int mpo_check_proc_debug(struct ucred *cred, struct proc *proc);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | 不可变 |
| `proc` | 对象；进程 | |

判断主体凭据是否可以调试传入的进程。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM，或者用 ESRCH 隐藏目标的可见性。此调用可能出现在多种情况下，包括使用 [ptrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ptrace&sektion=2&format=html) 和 [ktrace(2)](https://man.freebsd.org/cgi/man.cgi?query=ktrace&sektion=2&format=html) API，以及某些类型的 procfs 操作。

#### 6.7.4.27. `mpo_check_vnode_access` {#_6-7-4-27-mpo-check-vnode-access}

```c,label=c
int mpo_check_vnode_access(struct ucred *cred, struct vnode *vp,
    struct label *label, int flags);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `flags` | [access(2)](https://man.freebsd.org/cgi/man.cgi?query=access&sektion=2&format=html) 标志 | |

判断主体凭据使用传入的访问标志对传入 vnode 执行 [access(2)](https://man.freebsd.org/cgi/man.cgi?query=access&sektion=2&format=html) 及相关调用时应返回什么。这通常应使用与 `mpo_check_vnode_open` 相同的语义实现。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.28. `mpo_check_vnode_chdir` {#_6-7-4-28-mpo-check-vnode-chdir}

```c,label=c
int mpo_check_vnode_chdir(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 对象；要 [chdir(2)](https://man.freebsd.org/cgi/man.cgi?query=chdir&sektion=2&format=html) 进入的 vnode | |
| `dlabel` | `dvp` 的策略标签 | |

判断主体凭据是否可以把进程工作目录更改为传入的 vnode。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.29. `mpo_check_vnode_chroot` {#_6-7-4-29-mpo-check-vnode-chroot}

```c,label=c
int mpo_check_vnode_chroot(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 目录 vnode | |
| `dlabel` | 与 `dvp` 关联的策略标签 | |

判断是否应允许主体 [chroot(2)](https://man.freebsd.org/cgi/man.cgi?query=chroot&sektion=2&format=html) 进入指定目录（`dvp`）。

#### 6.7.4.30. `mpo_check_vnode_create` {#_6-7-4-30-mpo-check-vnode-create}

```c,label=c
int mpo_check_vnode_create(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel, struct componentname *cnp, struct vattr *vap);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 对象；vnode | |
| `dlabel` | `dvp` 的策略标签 | |
| `cnp` | `dvp` 的组件名 | |
| `vap` | `vap` 的 vnode 属性 | |

判断主体凭据是否可以创建具有传入父目录、传入名称信息和传入属性信息的 vnode。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。此调用可能出现在多种情况下，包括调用带 O_CREAT 的 [open(2)](https://man.freebsd.org/cgi/man.cgi?query=open&sektion=2&format=html)、[mkfifo(2)](https://man.freebsd.org/cgi/man.cgi?query=mkfifo&sektion=2&format=html) 等。

#### 6.7.4.31. `mpo_check_vnode_delete` {#_6-7-4-31-mpo-check-vnode-delete}

```c,label=c
int mpo_check_vnode_delete(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel, struct vnode *vp, void *label,
    struct componentname *cnp);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 父目录 vnode | |
| `dlabel` | `dvp` 的策略标签 | |
| `vp` | 对象；要删除的 vnode | |
| `label` | `vp` 的策略标签 | |
| `cnp` | `vp` 的组件名 | |

判断主体凭据是否可以从传入的父目录和传入的名称信息中删除 vnode。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。此调用可能出现在多种情况下，包括调用 [unlink(2)](https://man.freebsd.org/cgi/man.cgi?query=unlink&sektion=2&format=html) 和 [rmdir(2)](https://man.freebsd.org/cgi/man.cgi?query=rmdir&sektion=2&format=html)。实现此入口点的策略还应实现 `mpo_check_rename_to`，以授权因作为重命名目标而删除对象。

#### 6.7.4.32. `mpo_check_vnode_deleteacl` {#_6-7-4-32-mpo-check-vnode-deleteacl}

```c,label=c
int mpo_check_vnode_deleteacl(struct ucred *cred, struct vnode *vp,
    struct label *label, acl_type_t type);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | 不可变 |
| `vp` | 对象；vnode | 已加锁 |
| `label` | `vp` 的策略标签 | |
| `type` | ACL 类型 | |

判断主体凭据是否可以从传入的 vnode 删除传入类型的 ACL。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.33. `mpo_check_vnode_exec` {#_6-7-4-33-mpo-check-vnode-exec}

```c,label=c
int mpo_check_vnode_exec(struct ucred *cred, struct vnode *vp,
    struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；要执行的 vnode | |
| `label` | `vp` 的策略标签 | |

判断主体凭据是否可以执行传入的 vnode。执行权限的判定与任何转换事件的决策分开进行。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.34. `mpo_check_vnode_getacl` {#_6-7-4-34-mpo-check-vnode-getacl}

```c,label=c
int mpo_check_vnode_getacl(struct ucred *cred, struct vnode *vp,
    struct label *label, acl_type_t type);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `type` | ACL 类型 | |

判断主体凭据是否可以从传入的 vnode 获取传入类型的 ACL。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.35. `mpo_check_vnode_getextattr` {#_6-7-4-35-mpo-check-vnode-getextattr}

```c,label=c
int mpo_check_vnode_getextattr(struct ucred *cred, struct vnode *vp,
    struct label *label, int attrnamespace, const char *name, struct uio *uio);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `attrnamespace` | 扩展属性命名空间 | |
| `name` | 扩展属性名 | |
| `uio` | I/O 结构指针；参见 [uio(9)](https://man.freebsd.org/cgi/man.cgi?query=uio&sektion=9&format=html) | |

判断主体凭据是否可以从传入的 vnode 获取具有传入命名空间和名称的扩展属性。使用扩展属性实现打标签的策略可能希望特殊处理对这些扩展属性的操作。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.36. `mpo_check_vnode_link` {#_6-7-4-36-mpo-check-vnode-link}

```c,label=c
int mpo_check_vnode_link(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel, struct vnode *vp, struct label *label,
    struct componentname *cnp);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 目录 vnode | |
| `dlabel` | 与 `dvp` 关联的策略标签 | |
| `vp` | 链接目标 vnode | |
| `label` | 与 `vp` 关联的策略标签 | |
| `cnp` | 正在创建的链接的组件名 | |

判断是否应允许主体创建指向 vnode `vp`、名称为 `cnp` 所指定的链接。

#### 6.7.4.37. `mpo_check_vnode_mmap` {#_6-7-4-37-mpo-check-vnode-mmap}

```c,label=c
int mpo_check_vnode_mmap(struct ucred *cred, struct vnode *vp,
    struct label *label, int prot);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 要映射的 vnode | |
| `label` | 与 `vp` 关联的策略标签 | |
| `prot` | Mmap 保护（参见 [mmap(2)](https://man.freebsd.org/cgi/man.cgi?query=mmap&sektion=2&format=html)） | |

判断是否应允许主体以 `prot` 中指定的保护方式映射 vnode `vp`。

#### 6.7.4.38. `mpo_check_vnode_mmap_downgrade` {#_6-7-4-38-mpo-check-vnode-mmap-downgrade}

```c,label=c
void mpo_check_vnode_mmap_downgrade(struct ucred *cred, struct vnode *vp,
    struct label *label, int *prot);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 参见上文 `mpo_check_vnode_mmap`。 | |
| `vp` | | |
| `label` | | |
| `prot` | 要降低的 Mmap 保护 | |

根据主体和对象标签降低 mmap 保护。

#### 6.7.4.39. `mpo_check_vnode_mprotect` {#_6-7-4-39-mpo-check-vnode-mprotect}

```c,label=c
int mpo_check_vnode_mprotect(struct ucred *cred, struct vnode *vp,
    struct label *label, int prot);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 已映射的 vnode | |
| `prot` | 内存保护 | |

判断是否应允许主体对从 vnode `vp` 映射的内存设置指定的内存保护。

#### 6.7.4.40. `mpo_check_vnode_poll` {#_6-7-4-40-mpo-check-vnode-poll}

```c,label=c
int mpo_check_vnode_poll(struct ucred *active_cred, struct ucred *file_cred,
    struct vnode *vp, struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `active_cred` | 主体凭据 | |
| `file_cred` | 与 struct file 关联的凭据 | |
| `vp` | 被 poll 的 vnode | |
| `label` | 与 `vp` 关联的策略标签 | |

判断是否应允许主体对 vnode `vp` 执行 poll。

#### 6.7.4.41. `mpo_check_vnode_rename_from` {#_6-7-4-41-mpo-check-vnode-rename-from}

```c,label=c
int mpo_vnode_rename_from(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel, struct vnode *vp, struct label *label,
    struct componentname *cnp);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 目录 vnode | |
| `dlabel` | 与 `dvp` 关联的策略标签 | |
| `vp` | 要重命名的 vnode | |
| `label` | 与 `vp` 关联的策略标签 | |
| `cnp` | `vp` 的组件名 | |

判断是否应允许主体把 vnode `vp` 重命名为其他名称。

#### 6.7.4.42. `mpo_check_vnode_rename_to` {#_6-7-4-42-mpo-check-vnode-rename-to}

```c,label=c
int mpo_check_vnode_rename_to(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel, struct vnode *vp, struct label *label, int samedir,
    struct componentname *cnp);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 目录 vnode | |
| `dlabel` | 与 `dvp` 关联的策略标签 | |
| `vp` | 被覆盖的 vnode | |
| `label` | 与 `vp` 关联的策略标签 | |
| `samedir` | 布尔值；若源目录与目标目录相同则为 `1` | |
| `cnp` | 目标组件名 | |

判断是否应允许主体重命名为 vnode `vp`、重命名到目录 `dvp`，或重命名为 `cnp` 所表示的名称。如果没有要覆盖的现有文件，`vp` 和 `label` 将为 NULL。

#### 6.7.4.43. `mpo_check_socket_listen` {#_6-7-4-43-mpo-check-socket-listen}

```c,label=c
int mpo_check_socket_listen(struct ucred *cred, struct socket *socket,
    struct label *socketlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `socket` | 对象；套接字 | |
| `socketlabel` | `socket` 的策略标签 | |

判断主体凭据是否可以在传入的套接字上监听。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.44. `mpo_check_vnode_lookup` {#_6-7-4-44-mpo-check-vnode-lookup}

```c,label=c
int mpo_check_vnode_lookup(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel, struct componentname *cnp);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 对象；vnode | |
| `dlabel` | `dvp` 的策略标签 | |
| `cnp` | 正在查找的组件名 | |

判断主体凭据是否可以在传入的目录 vnode 中对传入的名称执行查找。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.45. `mpo_check_vnode_open` {#_6-7-4-45-mpo-check-vnode-open}

```c,label=c
int mpo_check_vnode_open(struct ucred *cred, struct vnode *vp,
    struct label *label, int acc_mode);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `acc_mode` | [open(2)](https://man.freebsd.org/cgi/man.cgi?query=open&sektion=2&format=html) 访问模式 | |

判断主体凭据是否可以以传入的访问模式对传入的 vnode 执行打开操作。成功返回 0，失败返回 errno 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.46. `mpo_check_vnode_readdir` {#_6-7-4-46-mpo-check-vnode-readdir}

```c,label=c
int mpo_check_vnode_readdir(struct ucred *cred, struct vnode *dvp,
    struct label *dlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `dvp` | 对象；目录 vnode | |
| `dlabel` | `dvp` 的策略标签 | |

判断主体凭据是否可以对传入的目录 vnode 执行 `readdir` 操作。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.47. `mpo_check_vnode_readlink` {#_6-7-4-47-mpo-check-vnode-readlink}

```c,label=c
int mpo_check_vnode_readlink(struct ucred *cred, struct vnode *vp,
    struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |

判断主体凭据是否可以对传入的符号链接 vnode 执行 `readlink` 操作。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。此调用可能出现在多种情况下，包括用户进程显式调用 `readlink`，或进程在名称查找期间隐式执行 `readlink`。

#### 6.7.4.48. `mpo_check_vnode_revoke` {#_6-7-4-48-mpo-check-vnode-revoke}

```c,label=c
int mpo_check_vnode_revoke(struct ucred *cred, struct vnode *vp,
    struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |

判断主体凭据是否可以撤销对传入 vnode 的访问。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.49. `mpo_check_vnode_setacl` {#_6-7-4-49-mpo-check-vnode-setacl}

```c,label=c
int mpo_check_vnode_setacl(struct ucred *cred, struct vnode *vp,
    struct label *label, acl_type_t type, struct acl *acl);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `type` | ACL 类型 | |
| `acl` | ACL | |

判断主体凭据是否可以在传入的 vnode 上设置传入类型的传入 ACL。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.50. `mpo_check_vnode_setextattr` {#_6-7-4-50-mpo-check-vnode-setextattr}

```c,label=c
int mpo_check_vnode_setextattr(struct ucred *cred, struct vnode *vp,
    struct label *label, int attrnamespace, const char *name, struct uio *uio);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `attrnamespace` | 扩展属性命名空间 | |
| `name` | 扩展属性名 | |
| `uio` | I/O 结构指针；参见 [uio(9)](https://man.freebsd.org/cgi/man.cgi?query=uio&sektion=9&format=html) | |

判断主体凭据是否可以在传入的 vnode 上设置传入名称和传入命名空间的扩展属性。将安全标签置于扩展属性之上的策略可能希望为这些属性提供额外保护。此外，策略应避免依据 `uio` 引用的数据做决策，因为此检查与实际操作之间可能存在竞态条件。如果正在执行删除操作，`uio` 也可能为 `NULL`。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.51. `mpo_check_vnode_setflags` {#_6-7-4-51-mpo-check-vnode-setflags}

```c,label=c
int mpo_check_vnode_setflags(struct ucred *cred, struct vnode *vp,
    struct label *label, u_long flags);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `flags` | 文件标志；参见 [chflags(2)](https://man.freebsd.org/cgi/man.cgi?query=chflags&sektion=2&format=html) | |

判断主体凭据是否可以在传入的 vnode 上设置传入的标志。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.52. `mpo_check_vnode_setmode` {#_6-7-4-52-mpo-check-vnode-setmode}

```c,label=c
int mpo_check_vnode_setmode(struct ucred *cred, struct vnode *vp,
    struct label *label, mode_t mode);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `mode` | 文件模式；参见 [chmod(2)](https://man.freebsd.org/cgi/man.cgi?query=chmod&sektion=2&format=html) | |

判断主体凭据是否可以在传入的 vnode 上设置传入的模式。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.53. `mpo_check_vnode_setowner` {#_6-7-4-53-mpo-check-vnode-setowner}

```c,label=c
int mpo_check_vnode_setowner(struct ucred *cred, struct vnode *vp,
    struct label *label, uid_t uid, gid_t gid);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |
| `uid` | 用户 ID | |
| `gid` | 组 ID | |

判断主体凭据是否可以把传入的 uid 和 gid 设置为传入 vnode 上的文件 uid 和文件 gid。这些 ID 可以设为（`-1`）以请求不更新。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.54. `mpo_check_vnode_setutimes` {#_6-7-4-54-mpo-check-vnode-setutimes}

```c,label=c
int mpo_check_vnode_setutimes(struct ucred *cred, struct vnode *vp,
    struct label *label, struct timespec atime, struct timespec mtime);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vp | |
| `label` | `vp` 的策略标签 | |
| `atime` | 访问时间；参见 [utimes(2)](https://man.freebsd.org/cgi/man.cgi?query=utimes&sektion=2&format=html) | |
| `mtime` | 修改时间；参见 [utimes(2)](https://man.freebsd.org/cgi/man.cgi?query=utimes&sektion=2&format=html) | |

判断主体凭据是否可以在传入的 vnode 上设置传入的访问时间戳。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.55. `mpo_check_proc_sched` {#_6-7-4-55-mpo-check-proc-sched}

```c,label=c
int mpo_check_proc_sched(struct ucred *ucred, struct proc *proc);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `proc` | 对象；进程 | |

判断主体凭据是否可以更改传入进程的调度参数。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM，或者用 ESRCH 限制可见性。

更多信息参见 [setpriority(2)](https://man.freebsd.org/cgi/man.cgi?query=setpriority&sektion=2&format=html)。

#### 6.7.4.56. `mpo_check_proc_signal` {#_6-7-4-56-mpo-check-proc-signal}

```c,label=c
int mpo_check_proc_signal(struct ucred *cred, struct proc *proc, int signal);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `proc` | 对象；进程 | |
| `signal` | 信号；参见 [kill(2)](https://man.freebsd.org/cgi/man.cgi?query=kill&sektion=2&format=html) | |

判断主体凭据是否可以把传入的信号递送给传入的进程。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM，或者用 ESRCH 限制可见性。

#### 6.7.4.57. `mpo_check_vnode_stat` {#_6-7-4-57-mpo-check-vnode-stat}

```c,label=c
int mpo_check_vnode_stat(struct ucred *cred, struct vnode *vp,
    struct label *label);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 对象；vnode | |
| `label` | `vp` 的策略标签 | |

判断主体凭据是否可以对传入的 vnode 执行 `stat`。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

更多信息参见 [stat(2)](https://man.freebsd.org/cgi/man.cgi?query=stat&sektion=2&format=html)。

#### 6.7.4.58. `mpo_check_ifnet_transmit` {#_6-7-4-58-mpo-check-ifnet-transmit}

```c,label=c
int mpo_check_ifnet_transmit(struct ucred *cred, struct ifnet *ifnet,
    struct label *ifnetlabel, struct mbuf *mbuf, struct label *mbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `ifnet` | 网络接口 | |
| `ifnetlabel` | `ifnet` 的策略标签 | |
| `mbuf` | 对象；要发送的 mbuf | |
| `mbuflabel` | `mbuf` 的策略标签 | |

判断网络接口是否可以发送传入的 mbuf。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.59. `mpo_check_socket_deliver` {#_6-7-4-59-mpo-check-socket-deliver}

```c,label=c
int mpo_check_socket_deliver(struct ucred *cred, struct ifnet *ifnet,
    struct label *ifnetlabel, struct mbuf *mbuf, struct label *mbuflabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `ifnet` | 网络接口 | |
| `ifnetlabel` | `ifnet` 的策略标签 | |
| `mbuf` | 对象；要递送的 mbuf | |
| `mbuflabel` | `mbuf` 的策略标签 | |

判断套接字是否可以接收存储在传入 mbuf 头部中的数据报。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM。

#### 6.7.4.60. `mpo_check_socket_visible` {#_6-7-4-60-mpo-check-socket-visible}

```c,label=c
int mpo_check_socket_visible(struct ucred *cred, struct socket *so,
    struct label *socketlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | 不可变 |
| `so` | 对象；套接字 | |
| `socketlabel` | `so` 的策略标签 | |

判断主体凭据 `cred` 是否能使用系统监控功能“看到”传入的套接字（`socket`），例如 [netstat(8)](https://man.freebsd.org/cgi/man.cgi?query=netstat&sektion=8&format=html) 和 [sockstat(1)](https://man.freebsd.org/cgi/man.cgi?query=sockstat&sektion=1&format=html) 所用的功能。成功返回 0，失败返回 `errno` 值。建议的失败值：标签不匹配用 EACCES，权限不足用 EPERM，或者用 ESRCH 隐藏可见性。

#### 6.7.4.61. `mpo_check_system_acct` {#_6-7-4-61-mpo-check-system-acct}

```c,label=c
int mpo_check_system_acct(struct ucred *ucred, struct vnode *vp,
    struct label *vlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `ucred` | 主体凭据 | |
| `vp` | 记账文件；[acct(5)](https://man.freebsd.org/cgi/man.cgi?query=acct&sektion=5&format=html) | |
| `vlabel` | 与 `vp` 关联的标签 | |

根据主体标签和记账日志文件的标签，判断是否应允许主体启用记账。

#### 6.7.4.62. `mpo_check_system_nfsd` {#_6-7-4-62-mpo-check-system-nfsd}

```c,label=c
int mpo_check_system_nfsd(struct ucred *cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |

判断是否应允许主体调用 [nfssvc(2)](https://man.freebsd.org/cgi/man.cgi?query=nfssvc&sektion=2&format=html)。

#### 6.7.4.63. `mpo_check_system_reboot` {#_6-7-4-63-mpo-check-system-reboot}

```c,label=c
int mpo_check_system_reboot(struct ucred *cred, int howto);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `howto` | 来自 [reboot(2)](https://man.freebsd.org/cgi/man.cgi?query=reboot&sektion=2&format=html) 的 `howto` 参数 | |

判断是否应允许主体以指定方式重启系统。

#### 6.7.4.64. `mpo_check_system_settime` {#_6-7-4-64-mpo-check-system-settime}

```c,label=c
int mpo_check_system_settime(struct ucred *cred);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |

判断是否应允许用户设置系统时钟。

#### 6.7.4.65. `mpo_check_system_swapon` {#_6-7-4-65-mpo-check-system-swapon}

```c,label=c
int mpo_check_system_swapon(struct ucred *cred, struct vnode *vp,
    struct label *vlabel);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `vp` | 交换设备 | |
| `vlabel` | 与 `vp` 关联的标签 | |

判断是否应允许主体把 `vp` 添加为交换设备。

#### 6.7.4.66. `mpo_check_system_sysctl` {#_6-7-4-66-mpo-check-system-sysctl}

```c,label=c
int mpo_check_system_sysctl(struct ucred *cred, int *name, u_int *namelen,
    void *old, size_t *oldlenp, int inkernel, void *new, size_t newlen);
```

| 参数 | 说明 | 加锁 |
| :---: | :---: | :---: |
| `cred` | 主体凭据 | |
| `name` | 参见 [sysctl(3)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=3&format=html) | |
| `namelen` | | |
| `old` | | |
| `oldlenp` | | |
| `inkernel` | 布尔值；若从内核调用则为 `1` | |
| `new` | 参见 [sysctl(3)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=3&format=html) | |
| `newlen` | | |

判断是否应允许主体进行指定的 [sysctl(3)](https://man.freebsd.org/cgi/man.cgi?query=sysctl&sektion=3&format=html) 事务。

### 6.7.5. 标签管理调用 {#_6-7-5-标签管理调用}

当用户进程请求修改对象上的标签时，会发生重新打标签事件。更新分两个阶段进行：首先执行访问控制检查，确定更新是否既有效又被允许，然后通过单独的入口点执行更新本身。重新打标签入口点通常接受对象、对象标签引用以及进程提交的更新标签。不鼓励在重新打标签期间分配内存，因为重新打标签调用不允许失败（失败应在重新打标签检查中提前报告）。

## 6.8. 用户态架构 {#_6-8-用户态架构}

TrustedBSD MAC 框架包含若干与策略无关的元素，包括用于抽象管理标签的 MAC 库接口、对系统凭据管理和登录库的修改（以支持为用户分配 MAC 标签），以及一组用于监视和修改进程、文件和网络接口上标签的工具。有关用户态架构的更多细节将在不久的将来补充到本节。

### 6.8.1. 与策略无关的标签管理 API {#_6-8-1-与策略无关的标签管理-api}

TrustedBSD MAC 框架提供若干库函数和系统调用，允许应用程序使用与策略无关的接口管理对象上的 MAC 标签。这使应用程序无需针对特定策略编写，就能操作多种策略的标签。这些接口被 [ifconfig(8)](https://man.freebsd.org/cgi/man.cgi?query=ifconfig&sektion=8&format=html)、[ls(1)](https://man.freebsd.org/cgi/man.cgi?query=ls&sektion=1&format=html) 和 [ps(1)](https://man.freebsd.org/cgi/man.cgi?query=ps&sektion=1&format=html) 等通用工具用于查看网络接口、文件和进程上的标签。这些 API 还支持 MAC 管理工具，包括 [getfmac(8)](https://man.freebsd.org/cgi/man.cgi?query=getfmac&sektion=8&format=html)、[getpmac(8)](https://man.freebsd.org/cgi/man.cgi?query=getpmac&sektion=8&format=html)、[setfmac(8)](https://man.freebsd.org/cgi/man.cgi?query=setfmac&sektion=8&format=html)、[setfsmac(8)](https://man.freebsd.org/cgi/man.cgi?query=setfsmac&sektion=8&format=html) 和 [setpmac(8)](https://man.freebsd.org/cgi/man.cgi?query=setpmac&sektion=8&format=html)。MAC API 的文档见 [mac(3)](https://man.freebsd.org/cgi/man.cgi?query=mac&sektion=3&format=html)。

应用程序以两种形式处理 MAC 标签：用于在进程和对象上返回和设置标签的内部化形式（`mac_t`），以及基于 C 字符串的外部化形式，适合存储在配置文件中、显示给用户或由用户输入。每个 MAC 标签包含若干元素，每个元素由名称和值对组成。内核中的策略模块绑定到特定名称，并以策略特定的方式解释这些值。在外部化字符串形式中，标签表示为以逗号分隔的名称/值对列表，名称和值之间用 `/` 字符分隔。标签可以使用提供的 API 与文本直接相互转换；从内核获取标签时，必须首先为所需的标签元素集准备内部化标签存储。通常有两种做法：使用 [mac_prepare(3)](https://man.freebsd.org/cgi/man.cgi?query=mac_prepare&sektion=3&format=html) 和任意所需标签元素列表，或调用该函数的某个变体，从 [mac.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=mac.conf&sektion=5&format=html) 配置文件加载默认元素集。按对象划分的默认值使应用程序编写者无需了解系统中存在的策略，就能有效地显示与对象关联的标签。

> **注意**
>
> 目前，MAC 库不支持除转换为文本字符串、编辑字符串再转换回内部化标签之外的其他直接操作标签元素的方式。如果应用程序编写者需要，将来可能会添加此类接口。

### 6.8.2. 标签与用户的绑定 {#_6-8-2-标签与用户的绑定}

标准的用户上下文管理接口 [setusercontext(3)](https://man.freebsd.org/cgi/man.cgi?query=setusercontext&sektion=3&format=html) 已被修改，以便从 [login.conf(5)](https://man.freebsd.org/cgi/man.cgi?query=login.conf&sektion=5&format=html) 获取与用户类别关联的 MAC 标签。当指定 `LOGIN_SETALL` 或显式指定 `LOGIN_SETMAC` 时，这些标签会与其他用户上下文一起设置。

> **注意**
>
> 预计在未来的 FreeBSD 版本中，MAC 标签数据库将与 **login.conf** 的用户类别抽象分离，并维护在单独的数据库中。不过，在此变更之后，[setusercontext(3)](https://man.freebsd.org/cgi/man.cgi?query=setusercontext&sektion=3&format=html) API 应保持不变。

## 6.9. 结论 {#_6-9-结论}

TrustedBSD MAC 框架允许内核模块以高度集成的方式增强系统安全策略。它们可以依据现有对象属性，或依据在 MAC 框架协助下维护的标签数据来做这件事。该框架足够灵活，可以实现多种类型的策略，包括 MLS 和 Biba 等信息流安全策略，以及基于现有 BSD 凭据或文件保护机制的策略。策略作者在实现新的安全服务时，不妨参考本文档以及现有的安全模块。
