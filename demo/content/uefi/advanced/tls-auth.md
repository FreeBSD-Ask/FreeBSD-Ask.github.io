+++
title = "Tls Auth Configuration（Tls 认证配置）"
template = "page.html"
weight = 38
date = 2026-07-22T13:39:58+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/tls-auth.md"
nav_key = "uefi/advanced/tls-auth"
edit_path = "advanced/tls-auth.md"
updated = "2026-07-22T13:39:58+08:00"
prev = { title = "RAM Disk Configuration（内存盘配置）", path = "@/uefi/advanced/ram-disk.md" }
next = { title = "Intel(R) Ethernet Controller I226-V（Intel 以太网控制器）", path = "@/uefi/advanced/ethernet-controller-i226.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "Tls Auth Configuration（Tls 认证配置）\nTls Auth Configuration（Tls 认证配置） { tls auth configuration tls 认证配置} 用以支持 IPv4 或 IPv6 HTTP 启动。 通过“Tls 认证配置”界面，可以进行 TLS 认证的相关配置。 TLS，Transport Layer Security，传输层安全性协议是一种广泛采用的安全性协议，旨在促进互联网通信的私密性和数据安全性。 Server CA Configuration（服务器端 CA 设置） { server ca configuration 服务器端 ca 设置} 服务器端 CA 证书配置菜单。 CA（Certification Authority，认证机构）：CA 是可信任的第三方机构，它负责颁发数字证书并验证证书申请者的身份。CA 是数字证书体系中的最高权威，其颁发的数字证书被广泛接受和信任。数字证书中包含了 CA 的公钥和数字签名，用于验证证书的真实性和完整性。 CA 证书是网络环境中具体身份的合法性证明。 Enroll Cert（导入证书） { enroll cert 导入证书} Enroll Cert Using File（通过文件系统导入证书） { enroll cert using file 通过文件系统导入证书} Cert GUID（证书 GUID） { cert guid 证书 guid}\nTls Auth Configuration（Tls 认证配置） {#tls-auth-configuration-tls-认证配置}\nServer CA Configuration（服务器端 CA 设置） {#server-ca-configuration-服务器端-ca-设置}\nEnroll Cert（导入证书） {#enroll-cert-导入证书}\nEnroll Cert Using File（通过文件系统导入证书） {#enroll-cert-using-file-通过文件系统导入证书}\nCert GUID（证书 GUID） {#cert-guid-证书-guid}\nCommit Changes and Exit（保存并退出） {#commit-changes-and-exit-保存并退出}\nDiscard Changes and Exit（放弃保存并退出） {#discard-changes-and-exit-放弃保存并退出}\nDelete Cert（删除证书） {#delete-cert-删除证书}\nClient CA Configuration（客户端 CA 设置） {#client-ca-configuration-客户端-ca-设置}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Tls Auth Configuration（Tls 认证配置） {#tls-auth-configuration-tls-认证配置}

用以支持 IPv4 或 IPv6 HTTP 启动。

通过“Tls 认证配置”界面，可以进行 TLS 认证的相关配置。

TLS，Transport Layer Security，传输层安全性协议是一种广泛采用的安全性协议，旨在促进互联网通信的私密性和数据安全性。

![TLS 认证配置](../../assets/image-20250721173359-yxnumh1.png)

## Server CA Configuration（服务器端 CA 设置） {#server-ca-configuration-服务器端-ca-设置}

服务器端 CA 证书配置菜单。

CA（Certification Authority，认证机构）：CA 是可信任的第三方机构，它负责颁发数字证书并验证证书申请者的身份。CA 是数字证书体系中的最高权威，其颁发的数字证书被广泛接受和信任。数字证书中包含了 CA 的公钥和数字签名，用于验证证书的真实性和完整性。

CA 证书是网络环境中具体身份的合法性证明。

![服务器端 CA 设置](../../assets/image-20250721173734-3x3oedj.png)

### Enroll Cert（导入证书） {#enroll-cert-导入证书}

![导入证书](../../assets/image-20250721173810-005okab.png)

#### Enroll Cert Using File（通过文件系统导入证书） {#enroll-cert-using-file-通过文件系统导入证书}

#### Cert GUID（证书 GUID） {#cert-guid-证书-guid}

设置证书的 GUID（Globally Unique Identifier，全局唯一标识符）

GUID 是一种由算法生成的唯一标识。

#### Commit Changes and Exit（保存并退出） {#commit-changes-and-exit-保存并退出}

#### Discard Changes and Exit（放弃保存并退出） {#discard-changes-and-exit-放弃保存并退出}

### Delete Cert（删除证书） {#delete-cert-删除证书}

当存在证书时，“删除证书”界面中会显示证书列表；不存在证书时，界面则不显示内容。通过该界面，可删除已加载的证书。

![删除证书](../../assets/image-20250721174426-nwejtow.png)

## Client CA Configuration（客户端 CA 设置） {#client-ca-configuration-客户端-ca-设置}

当前无可配置项。
