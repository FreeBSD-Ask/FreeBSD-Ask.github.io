+++
title = "Trusted computing（可信计算）"
template = "page.html"
weight = 24
date = 2026-07-23T00:49:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/UEFI-Book/edit/main/advanced/trusted-computing.md"
nav_key = "uefi/advanced/trusted-computing"
edit_path = "advanced/trusted-computing.md"
updated = "2026-07-23T00:49:56+08:00"
prev = { title = "Intel® Time Coordinated Computing（TCC，英特尔® 时间协调计算）", path = "@/uefi/advanced/intel-tcc.md" }
next = { title = "ACPI Settings（ACPI 设置）", path = "@/uefi/advanced/acpi-settings.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "Trusted computing（可信计算）\nTrusted computing（可信计算） { trusted computing 可信计算} Security Device Support（安全设备支持） { security device support 安全设备支持} 选项： Disable（禁用） Enable（启用） 说明： 禁用后，操作系统将不会显示安全设备。TCG EFI 协议和 INT 1Ah 接口将不可用。 启用后，以下所有项目将可用： SHA256 PCR Bank（SHA256 PCR 存储单元） { sha256 pcr bank sha256 pcr 存储单元} 选项： Disable（禁用） Enable（启用） 说明： TPM 所需的一种算法。随意修改可能影响 BitLocker 恢复密钥的有效性（与特定算法存在绑定关系）。 SHA384 PCR Bank（SHA384 PCR 存储单元） { sha384 pcr bank sha384 pcr 存储单元} 选项： Disable（禁用） Enable（启用） 说明： SHA 2 家族的 384 位哈希算法对应的 PCR（Platform Configuration Register，平台配置寄存器）存储单元。PCR 是 TPM 内部用于累积度量值的寄存器，每种哈希算法对应一组独立的 PCR 存储单元。启用后 TPM 可使用 SHA384 算法\nTrusted computing（可信计算） {#trusted-computing-可信计算}\nSecurity Device Support（安全设备支持） {#security-device-support-安全设备支持}\nSHA256 PCR Bank（SHA256 PCR 存储单元） {#sha256-pcr-bank-sha256-pcr-存储单元}\nSHA384 PCR Bank（SHA384 PCR 存储单元） {#sha384-pcr-bank-sha384-pcr-存储单元}\nSM3_256 PCR Bank（SM3_256 PCR 存储单元） {#sm3-256-pcr-bank-sm3-256-pcr-存储单元}\nPending Operation（待执行操作） {#pending-operation-待执行操作}\nPlatform Hierarchy（平台层级） {#platform-hierarchy-平台层级}\nStorage Hierarchy（存储层级） {#storage-hierarchy-存储层级}\nEndorsement Hierarchy（批准层级） {#endorsement-hierarchy-批准层级}\nPhysical Presence Spec Version（物理存在规范版本） {#physical-presence-spec-version-物理存在规范版本}\nDevice Select（设备选择） {#device-select-设备选择}\nUEFI/BIOS 注解（AMI BIOS）\n目录\nUEFI/BIOS 概述与警告\n警告与免责声明\n说明\n为什么选择 AMI BIOS\n技术信息\nBIOS 与 UEFI 简介\n设置 BIOS 后无法开机的处理方法（CMOS 简介）\n参考文献\nMain 主菜单\n顶部标题\n菜单选项\n主页面内容\n右侧帮助信息\n键盘帮助（底部右侧）\n底部版本信息\nAdvanced 高级\nConnectivity Configuration（连接性配置）\nCPU Configuration（CPU 配置）"
+++
# Trusted computing（可信计算） {#trusted-computing-可信计算}

## Security Device Support（安全设备支持） {#security-device-support-安全设备支持}

选项：

Disable（禁用）

Enable（启用）

说明：

禁用后，操作系统将不会显示安全设备。TCG EFI 协议和 INT 1Ah 接口将不可用。

启用后，以下所有项目将可用：

### SHA256 PCR Bank（SHA256 PCR 存储单元） {#sha256-pcr-bank-sha256-pcr-存储单元}

选项：

Disable（禁用）

Enable（启用）

说明：

TPM 所需的一种算法。随意修改可能影响 BitLocker 恢复密钥的有效性（与特定算法存在绑定关系）。

### SHA384 PCR Bank（SHA384 PCR 存储单元） {#sha384-pcr-bank-sha384-pcr-存储单元}

选项：

Disable（禁用）

Enable（启用）

说明：

SHA-2 家族的 384 位哈希算法对应的 PCR（Platform Configuration Register，平台配置寄存器）存储单元。PCR 是 TPM 内部用于累积度量值的寄存器，每种哈希算法对应一组独立的 PCR 存储单元。启用后 TPM 可使用 SHA384 算法度量启动链；禁用后 TPM 不提供 SHA384 PCR 存储单元。随意修改可能影响 BitLocker 恢复密钥的有效性（与特定算法存在绑定关系）。

### SM3_256 PCR Bank（SM3_256 PCR 存储单元） {#sm3-256-pcr-bank-sm3-256-pcr-存储单元}

选项：

Disable（禁用）

Enable（启用）

说明：

SM3 为中国国密密码杂凑算法，对应 GM/T 0004-2012 与 GB/T 32905-2016 标准，输出 256 位摘要。SM3_256 PCR Bank 是 TPM 2.0 规范允许的扩展算法之一，启用后 TPM 可使用 SM3 算法度量启动链；禁用后 TPM 不提供 SM3_256 PCR 存储单元。该选项主要用于需符合国密合规要求的场景。随意修改可能影响 BitLocker 恢复密钥的有效性（与特定算法存在绑定关系）。

参见：国家密码管理局. GM/T 0004-2012 SM3 密码杂凑算法[EB/OL]. [2026-07-22]. <http://www.gmbz.org.cn/main/viewFile/20180110021549180648.pdf>. 国家市场监督管理总局. GB/T 32905-2016 信息安全技术 SM3 密码杂凑算法[EB/OL]. [2026-07-22]. <https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=892DLT9HKPCN0957ZKPVCG1EJ3C7YK4P>.

### Pending Operation（待执行操作） {#pending-operation-待执行操作}

选项：

None（无）

TPM Clear（重置 TPM）

为安全设备安排操作。注意：计算机将重启以完成安全设备状态的更改。

### Platform Hierarchy（平台层级） {#platform-hierarchy-平台层级}

选项：

Disable（禁用）

Enable（启用）

说明：

是否允许平台固件使用 TPM 进行密钥管理和固件验证。

平台层级即受平台制造商控制的 TPM 2.0 密钥管理层次。由平台固件控制，主要用于系统启动过程中的安全验证。

### Storage Hierarchy（存储层级） {#storage-hierarchy-存储层级}

选项：

Disable（禁用）

Enable（启用）

说明：

在 TPM 2.0 中，存储层级用于存储密钥、策略和授权值，供平台所有者使用。由平台所有者控制，主要用于密钥和策略管理。启用后，操作系统可以使用 TPM 进行密钥存储和策略管理。

### Endorsement Hierarchy（批准层级） {#endorsement-hierarchy-批准层级}

选项：

Disable（禁用）

Enable（启用）

说明：

由 TPM 制造商控制，主要用于认证 TPM 的真实性。

### Physical Presence Spec Version（物理存在规范版本） {#physical-presence-spec-version-物理存在规范版本}

选项：

1.2

1.3

说明：

选择此项目将告知 OS 支持 PPI（Physical Presence Interface，物理存在接口）规范版本 1.2 或 1.3。请注意，一些 HCK 测试（一种用于验证硬件设备和驱动程序与 Windows 操作系统的兼容性的测试框架，用于获得数字证书）可能不支持版本 1.3。
物理存在接口利用行业标准的高级配置和电源接口（ACPI）在操作系统和 BIOS 之间提供通信机制，使操作系统和 BIOS 能够协作，提供简单直接的平台用户体验来管理 TPM，而无需牺牲安全性。

### Device Select（设备选择） {#device-select-设备选择}

选项：

Auto（自动）

TPM 1.2

TPM 2.0

说明：

使用此项选择支持的 TPM 设备。TPM 1.2 将仅支持 TPM 1.2 设备，TPM 2.0 将仅支持 TPM 2.0 设备，自动（Auto）模式则同时支持两者；在默认情况下，如果未找到 TPM 2.0 设备，将选中 TPM 1.2 设备。
