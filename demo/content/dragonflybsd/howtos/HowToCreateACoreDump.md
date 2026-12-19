+++
title = "如何获取核心转储"
template = "page.html"
weight = 60
date = 2026-12-17T18:06:55+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/howtos/HowToCreateACoreDump.md"
nav_key = "dragonflybsd/howtos/HowToCreateACoreDump"
edit_path = "howtos/HowToCreateACoreDump.md"
updated = "2026-12-17T18:06:55+08:00"
prev = { title = "如何使用 LiveCD 构建内核", path = "@/dragonflybsd/howtos/HowToBuildKernelFromLiveCD.md" }
next = { title = "如何调试 vkernel", path = "@/dragonflybsd/howtos/HowToDebugVKernels.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "如何获取核心转储\n如何获取核心转储 { 如何获取核心转储} 有时需要用系统 核心转储 （也称为事后转储）来追踪 DragonFly BSD 内核中的缺陷。 警告 ：核心转储是通过触发 内核 panic 获得的，这类似于 直接切断电源 ；因此未保存的数据会丢失，最近保存的数据（仍在缓存中）可能丢失，以异步方式挂载的文件系统可能被破坏。 警告 ：保存的核心文件（位于 ）包含 敏感 数据，例如密码、证书、已解密的私钥。因此， 不要 把它上传到任何可公开访问的地方！ 要求 { 要求} 转储分区不小于主（物理）内存。通常使用交换分区作为转储分区。 必须位于有足够空间容纳转储（主内存大小）的文件系统上。 内核中应禁用“sync on panic”。 配置 { 配置} 转储设备 { 转储设备} 如果交换分区与主内存一样大，可以将其用作转储设备。 如果交换分区太小，应使用任何 不 包含文件系统的分区。 把以下内容加入 ： dumpdev=\"/dev/ \" 详情请参阅 dumpon(8)。 /var/crash { var crash} 如果 所在文件系统没有足够空间容纳核心转储，可以把它移到另一个文件系统并使用符号链接。例如： cpdup /var/crash /home/var.crash rm rf /var/crash ln s /home/var.crash /var/crash 禁用“sync on pa\n如何获取核心转储 {#如何获取核心转储}\n要求 {#要求}\n配置 {#配置}\n转储设备 {#转储设备}\n/var/crash {#var-crash}\n禁用“sync on panic” {#禁用-sync-on-panic}\n获取核心转储 {#获取核心转储}\n在 panic 时自动创建核心转储 {#在-panic-时自动创建核心转储}\n技巧 {#技巧}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 如何获取核心转储 {#如何获取核心转储}

有时需要用系统**核心转储**（也称为事后转储）来追踪 DragonFly BSD 内核中的缺陷。

**警告**：核心转储是通过触发*内核 panic*获得的，这类似于*直接切断电源*；因此未保存的数据会丢失，最近保存的数据（仍在缓存中）可能丢失，以异步方式挂载的文件系统可能被破坏。

**警告**：保存的核心文件（位于 `/var/crash`）包含*敏感*数据，例如密码、证书、已解密的私钥。因此，*不要*把它上传到任何可公开访问的地方！

## 要求 {#要求}

- 转储分区不小于主（物理）内存。通常使用交换分区作为转储分区。

- `/var/crash` 必须位于有足够空间容纳转储（主内存大小）的文件系统上。

- 内核中应禁用“sync on panic”。

## 配置 {#配置}

### 转储设备 {#转储设备}

- 如果交换分区与主内存一样大，可以将其用作转储设备。

- 如果交换分区太小，应使用任何*不*包含文件系统的分区。

- 把以下内容加入 `/etc/rc.conf`：

      dumpdev="/dev/<devicenode>"

- 详情请参阅 [dumpon(8)](http://mdoc.su/d/dumpon)。

### /var/crash {#var-crash}

如果 `/var/crash` 所在文件系统没有足够空间容纳核心转储，可以把它移到另一个文件系统并使用符号链接。例如：

    # cpdup /var/crash /home/var.crash
    # rm -rf /var/crash
    # ln -s /home/var.crash /var/crash

### 禁用“sync on panic” {#禁用-sync-on-panic}

`kern.sync_on_panic` 控制是否在 panic 重启前执行同步；按我们的要求，它默认已禁用。否则，请把以下内容加入 `/etc/sysctl.conf`：

    kern.sync_on_panic=0

## 获取核心转储 {#获取核心转储}

在所需时刻按 `<Ctrl-Alt-Esc>`，或执行 `sysctl debug.panic=1`，系统将进入内核调试器 `db>`。然后输入：

    db> panic

系统会转储并自动重启机器。有时可能需要冷重置。

如果机器自行进入 `db>` 提示符，可以输入以下内容获得有用的转储：

    db> call dumpsys

转储完成后，输入 `reset` 重启机器：

    db> reset

在随后的启动过程中，转储的核心会自动保存到 `/var/crash`。

## 在 panic 时自动创建核心转储 {#在-panic-时自动创建核心转储}

设置 `debug.debugger_on_panic=0`，或用选项 `DDB_UNATTENDED` 配置内核；这会在系统 panic 时自动创建核心转储并重启。

该配置对远程系统可能有用。

更多细节见 [`ddb(4)`](https://www.dragonflybsd.org/cgi/web-man?command=ddb&section=4)。

## 技巧 {#技巧}

- 可以用以下命令使上述设置无需重启即生效：

      # dumpon /dev/<devicenode>
      # sysctl kern.sync_on_panic=0

- 如果已配置转储设备但想在不重启的情况下更改它，必须先执行 `dumpon off` 关闭转储，然后用 `dumpon /dev/<devicenode>` 设置新的转储设备。

- 如果同时用作转储设备的交换分区已加密（例如使用 `dm-crypt`），应使用底层交换设备（例如 `/dev/serno/xxxx`）指定转储设备，而不是使用映射后的设备名。

- 在主内存很大时，核心文件可能变得非常庞大。为临时限制物理内存量，请在 `/boot/loader.conf` 中添加类似以下行（生成核心转储后再删除）：

      hw.physmem="64M"

- 在 2005 年 8 月 20 日之后从 DEVELOPMENT 分支衍生的系统上，如果设置 `machdep.enable_panic_key=1`（默认禁用），按 `<Ctrl-Alt-Shift-Esc>` 可以直接触发 panic。
