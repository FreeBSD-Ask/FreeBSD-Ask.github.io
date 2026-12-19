+++
title = "安全"
template = "page.html"
weight = 101
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/handbook/Security.md"
nav_key = "dragonflybsd/handbook/Security"
edit_path = "handbook/Security.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "DragonFly 启动过程", path = "@/dragonflybsd/handbook/Booting.md" }
next = { title = "Jails", path = "@/dragonflybsd/handbook/Jails.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "安全\n安全 { 安全} 译者注： 原文在 IPsec 安全策略示例中，对从 到达的封装包写作“加密它”；按 IPsec 入站处理，该包实际应被解密。译文保留原文表述。 本章将介绍系统安全概念的基础、一些通用经验法则，以及 DragonFly 下的一些高级主题。这里涵盖的许多主题也普遍适用于系统与互联网安全。互联网不再是人人想当你好邻居的 友好 之地。保护系统对于保护你的数据、知识产权、时间等免受黑客之类侵害至关重要。 DragonFly 提供一系列工具与机制来确保系统与网络的完整性与安全性。 阅读本章之前，你应该： 理解 DragonFly 与互联网的基本概念。 阅读 security(7)。 阅读 LibreSSL。 命令与协议： 在本文档中，我们使用 粗体 文本指代命令或应用。这用于 ssh 之类既是协议又是命令的情况。 DES、MD5 与 crypt { des、md5 与 crypt} UNIX® 系统上的每个用户都有关联账户的密码。显然，这些密码只需用户本人知道。为保持密码机密，它们用所谓的 单向散列 加密，即只能容易地加密而不能解密。换句话说，操作系统本身并 不真正 知道密码，只知道密码的 加密 形式。获得 明文 密码的唯一方法是暴力搜索可能的密码空间。 不幸的是，UNIX 诞生时唯一安全的密码加密方式是基于 DES（数据加密标准）。这对居住在美国的用户不是问题，但由于 DE\n安全 {#安全}\nDES、MD5 与 crypt {#des、md5-与-crypt}\n识别你的加密机制 {#识别你的加密机制}\n一次性密码 {#一次性密码}\n安全连接初始化 {#安全连接初始化}\n不安全连接初始化 {#不安全连接初始化}\n生成单个一次性密码 {#生成单个一次性密码}\n生成多个一次性密码 {#生成多个一次性密码}\n限制 UNIX® 密码的使用 {#限制-unix®-密码的使用}\n防火墙 {#防火墙}\n什么是防火墙？ {#什么是防火墙}\n包过滤路由器 {#包过滤路由器}\n代理服务器 {#代理服务器}\nDragonFlyBSD 中的防火墙选项 {#dragonflybsd-中的防火墙选项}\nIPFW 能让我做什么？ {#ipfw-能让我做什么}\n在 DragonFly 上启用 IPFW {#在-dragonfly-上启用-ipfw}\n配置 IPFW {#配置-ipfw}\n修改 IPFW 规则 {#修改-ipfw-规则}\n列出 IPFW 规则 {#列出-ipfw-规则}\n清空 IPFW 规则 {#清空-ipfw-规则}\n清除 IPFW 包计数器 {#清除-ipfw-包计数器}\nipfw 示例命令 {#ipfw-示例命令}\n构建包过滤防火墙 {#构建包过滤防火墙}\nIPFW 开销与优化 {#ipfw-开销与优化}\n基于 IPsec 的 VPN {#基于-ipsec-的-vpn}\n理解 IPsec {#理解-ipsec}\n问题 {#问题}\n场景 #1：两个连接到互联网的网络表现为一个 {#场景-1-两个连接到互联网的网络表现为一个}\n第 1 步：创建并测试***虚拟***网络链路 {#第-1-步-创建并测试虚拟网络链路}\n第 2 步：保护链路 {#第-2-步-保护链路}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 安全 {#安全}

> **译者注：** 原文在 IPsec 安全策略示例中，对从 `W.X.Y.Z` 到达的封装包写作“加密它”；按 IPsec 入站处理，该包实际应被解密。译文保留原文表述。

本章将介绍系统安全概念的基础、一些通用经验法则，以及 DragonFly 下的一些高级主题。这里涵盖的许多主题也普遍适用于系统与互联网安全。互联网不再是人人想当你好邻居的***友好***之地。保护系统对于保护你的数据、知识产权、时间等免受黑客之类侵害至关重要。

DragonFly 提供一系列工具与机制来确保系统与网络的完整性与安全性。

阅读本章之前，你应该：

- 理解 DragonFly 与互联网的基本概念。
- 阅读 security(7)。
- 阅读 [LibreSSL](https://www.libressl.org/)。

**命令与协议：** 在本文档中，我们使用**粗体**文本指代命令或应用。这用于 ssh 之类既是协议又是命令的情况。

## DES、MD5 与 crypt {#des、md5-与-crypt}

UNIX® 系统上的每个用户都有关联账户的密码。显然，这些密码只需用户本人知道。为保持密码机密，它们用所谓的***单向散列***加密，即只能容易地加密而不能解密。换句话说，操作系统本身并***不真正***知道密码，只知道密码的***加密***形式。获得***明文***密码的唯一方法是暴力搜索可能的密码空间。

不幸的是，UNIX 诞生时唯一安全的密码加密方式是基于 DES（数据加密标准）。这对居住在美国的用户不是问题，但由于 DES 源代码不能出口到美国以外，DragonFly 必须找到一种既遵守美国法律又保持与仍使用 DES 的所有其他 UNIX 变体兼容的方法。

解决方案是把加密库分开，使美国用户可以安装 DES 库并使用 DES，而国际用户仍有一种可以出口到国外的加密方法。这就是 DragonFly 采用 MD5 作为默认加密方法的原因。人们认为 MD5 比 DES 更安全，因此提供 DES 主要是为了兼容性。

### 识别你的加密机制 {#识别你的加密机制}

`libcrypt.a` 提供一个可配置的密码认证散列库。目前该库支持 DES、MD5、Blowfish、SHA256 与 SHA512 散列函数。默认情况下，DragonFly 使用 SHA256 加密密码。

识别 DragonFly 使用哪种加密方法相当容易。查看 `/etc/master.passwd` 中的加密密码是一种方法。用 MD5 散列加密的密码比用 DES 散列加密的长，并且以 `$1$` 字符开头。以 `$2a$` 开头的密码用 Blowfish 散列函数加密。DES 密码字符串没有特别的识别特征，但它们比 MD5 密码短，并且使用不包含 `$` 字符的 64 字符字母表，因此一个相对较短且不以美元符号开头的字符串很可能是 DES 密码。

新密码使用的密码格式由 `/etc/login.conf` 中的 `passwd_format` 登录能力控制，其值为 `des`、`md5` 或 `blf`。关于登录能力的更多信息，请参见 [login.conf(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=login.conf&section=5) 手册页。

## 一次性密码 {#一次性密码}

S/Key 是一种基于单向散列函数的一次性密码方案。DragonFly 为兼容性使用 MD4 散列，但其他系统使用 MD5 与 DES-MAC。S/Key 是 FreeBSD 基本系统的一部分，越来越多的其他操作系统也在使用它。S/Key 是 Bell Communications Research, Inc. 的注册商标。

下面讨论三种不同种类的密码。第一种是通常的 UNIX® 风格密码；我们称之为 ***UNIX 密码***。第二种是由 S/Key `key` 程序或 OPIE [opiekey(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=opiekey&section=1) 程序生成、由 `keyinit` 或 [opiepasswd(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=opiepasswd&section=1) 程序及登录提示接受的密码；我们称之为***一次性密码***。最后一种密码是你提供给 `key`/`opiekey` 程序（有时也提供给 `keyinit`/`opiepasswd` 程序）以生成一次性密码的秘密密码；我们称之为***秘密密码***，或简称***密码***。

秘密密码与你的 UNIX 密码没有任何关系；它们可以相同，但不建议这样做。S/Key 与 OPIE 的秘密密码不像旧 UNIX 密码那样限制为八个字符，可以任意长。六到七个单词的短语密码相当常见。大多数情况下，S/Key 或 OPIE 系统完全独立于 UNIX 密码系统运行。

除密码外，还有两项数据对 S/Key 与 OPIE 很重要。一项是所谓的***种子***或***密钥***，由两个字母与五个数字组成。另一项是***迭代计数***，一个 1 到 100 之间的数字。S/Key 把种子与秘密密码连接起来，然后按迭代计数指定的次数应用 MD4/MD5 散列，并把结果转换为六个简短英文单词，从而创建一次性密码。这六个英文单词就是你的一次性密码。认证系统（主要是 PAM）跟踪最后使用的一次性密码；如果用户提供的密码散列等于前一个密码，则用户通过认证。由于使用单向散列，即使攻击者捕获成功使用过的密码，也不可能生成未来的一次性密码；每次成功登录后迭代计数递减，以保持用户与登录程序同步。当迭代计数降到 1 时，必须重新初始化 S/Key 与 OPIE。

每个系统涉及三个程序，下面讨论。`key` 与 `opiekey` 程序接受迭代计数、种子与秘密密码，并生成一个一次性密码或一串连续的一次性密码。`keyinit` 与 `opiepasswd` 程序分别用于初始化 S/Key 与 OPIE，以及更改密码、迭代计数或种子；它们接受秘密口令，或迭代计数、种子与一次性密码。`keyinfo` 与 `opieinfo` 程序检查相关凭据文件（`/etc/skeykeys` 或 `/etc/opiekeys`），并打印调用用户当前的迭代计数与种子。

我们将涵盖四种不同操作。第一种是在安全连接上使用 `keyinit` 或 `opiepasswd` 首次设置一次性密码，或更改密码/种子。第二种是在不安全连接上使用 `keyinit` 或 `opiepasswd`，配合安全连接上的 `key` 或 `opiekey`，完成同样的事。第三种是在不安全连接上使用 `key`/`opiekey` 登录。第四种是使用 `key` 或 `opiekey` 生成若干密钥，写下来或打印出来，在前往没有任何安全连接的地方时随身携带。

### 安全连接初始化 {#安全连接初始化}

要在安全连接上登录时首次初始化 S/Key、更改密码或更改种子（例如在机器控制台上或通过 **ssh**），请以自己身份运行不带参数的 `keyinit` 命令：

    $ keyinit

    Adding unfurl:

    Reminder - Only use this method if you are directly connected.

    If you are using telnet or rlogin exit with no password and use keyinit -s.

    Enter secret password:

    Again secret password:

    ID unfurl s/key is 99 to17757

    DEFY CLUB PRO NASH LACE SOFT

对于 OPIE，改用 `opiepasswd`：

    $ opiepasswd -c

    [grimreaper] ~ $ opiepasswd -f -c

    Adding unfurl:

    Only use this method from the console; NEVER from remote. If you are using

    telnet, xterm, or a dial-in, type ^C now or exit with no password.

    Then run opiepasswd without the -c parameter.

    Using MD5 to compute responses.

    Enter new secret pass phrase:

    Again new secret pass phrase:

    ID unfurl OTP key is 499 to4268

    MOS MALL GOAT ARM AVID COED

在 `Enter new secret pass phrase:` 或 `Enter secret password:` 提示符处，应输入密码或短语。记住，这不是你用来登录的密码，而是用于生成一次性登录密钥的密码。***ID*** 行给出你特定实例的参数：登录名、迭代计数与种子。登录时系统会记住这些参数并再次显示给你，因此你不必记住它们。最后一行给出与这些参数及你的秘密密码对应的特定一次性密码；如果你立即重新登录，这就是你要使用的一次性密码。

### 不安全连接初始化 {#不安全连接初始化}

要在不安全连接上初始化或更改秘密密码，你需要已经有一条到某处的安全连接，可以在那里运行 `key` 或 `opiekey`；这可以是 Macintosh® 上的桌面附件，或你信任的机器上的 shell 提示符。你还需要拟定一个迭代计数（100 可能是个好值），并可以自拟种子或使用随机生成的种子。在不安全连接（到你正在初始化的机器）上，使用 `keyinit -s` 命令：

    $ keyinit -s

    Updating unfurl:

    Old key: to17758

    Reminder you need the 6 English words from the key command.

    Enter sequence count from 1 to 9999: 100

    Enter new key [default to17759]:

    s/key 100 to 17759

    s/key access password:

    s/key access password:CURE MIKE BANE HIM RACY GORE

对于 OPIE，需要使用 `opiepasswd`：

    $ opiepasswd

    Updating unfurl:

    You need the response from an OTP generator.

    Old secret pass phrase:

            otp-md5 498 to4268 ext

            Response: GAME GAG WELT OUT DOWN CHAT

    New secret pass phrase:

            otp-md5 499 to4269

            Response: LINE PAP MILK NELL BUOY TROY

    ID mark OTP key is 499 gr4269

    LINE PAP MILK NELL BUOY TROY

要接受默认种子（`keyinit` 程序令人困惑地称之为 `key`），按 **Return**。然后在输入访问密码之前，切换到你的安全连接或 S/Key 桌面附件，给它相同的参数：

    $ key 100 to17759

    Reminder - Do not use this program while logged in via telnet or rlogin.

    Enter secret password: <secret password>

    CURE MIKE BANE HIM RACY GORE

或者对于 OPIE：

    $ opiekey 498 to4268

    Using the MD5 algorithm to compute response.

    Reminder: Don't use opiekey from telnet or dial-in sessions.

    Enter secret pass phrase:

    GAME GAG WELT OUT DOWN CHAT

现在切回不安全连接，把生成的一次性密码复制到相关程序。

### 生成单个一次性密码 {#生成单个一次性密码}

初始化 S/Key 后，登录时会看到类似下面的提示：

    $ telnet example.com

    Trying 10.0.0.1...

    Connected to example.com

    Escape character is '^]'.

    DragonFly/i386 (example.com) (ttypa)

    login: <username>

    s/key 97 fw13894

    Password:

或者对于 OPIE：

    $ telnet example.com

    Trying 10.0.0.1...

    Connected to example.com

    Escape character is '^]'.

    DragonFly/i386 (example.com) (ttypa)

    login: <username>

    otp-md5 498 gr4269 ext

    Password:

附带说明，S/Key 与 OPIE 提示有一个有用功能（此处未显示）：如果在密码提示符处按 **Return**，提示程序会打开回显，使你能看到自己输入的内容。如果你试图手动输入密码（例如从打印件上输入），这可能非常有用。

此时需要生成一次性密码来回应登录提示。这必须在你能够运行 `key` 或 `opiekey` 的可信系统上完成。（这些程序也有 DOS、Windows® 与 Mac OS® 版本。）它们需要把迭代计数与种子作为命令行选项。你可以从正在登录的机器的登录提示中直接剪切粘贴这些内容。

在可信系统上：

    $ key 97 fw13894

    Reminder - Do not use this program while logged in via telnet or rlogin.

    Enter secret password:

    WELD LIP ACTS ENDS ME HAAG

对于 OPIE：

    $ opiekey 498 to4268

    Using the MD5 algorithm to compute response.

    Reminder: Don't use opiekey from telnet or dial-in sessions.

    Enter secret pass phrase:

    GAME GAG WELT OUT DOWN CHAT

现在有了一次性密码，可以继续登录：

    login: <username>

    s/key 97 fw13894

    Password: <return to enable echo>

    s/key 97 fw13894

    Password [echo on]: WELD LIP ACTS ENDS ME HAAG

    Last login: Tue Mar 21 11:56:41 from 10.0.0.2 ...

### 生成多个一次性密码 {#生成多个一次性密码}

有时你必须去没有可信机器或安全连接的地方。此时，可以用 `key` 与 `opiekey` 命令提前生成若干一次性密码，打印出来随身携带。例如：

    $ key -n 5 30 zz99999

    Reminder - Do not use this program while logged in via telnet or rlogin.

    Enter secret password: <secret password>

    26: SODA RUDE LEA LIND BUDD SILT

    27: JILT SPY DUTY GLOW COWL ROT

    28: THEM OW COLA RUNT BONG SCOT

    29: COT MASH BARR BRIM NAN FLAG

    30: CAN KNEE CAST NAME FOLK BILK

或者对于 OPIE：

    $ opiekey -n 5 30 zz99999

    Using the MD5 algorithm to compute response.

    Reminder: Don't use opiekey from telnet or dial-in sessions.

    Enter secret pass phrase: <secret password>

    26: JOAN BORE FOSS DES NAY QUIT

    27: LATE BIAS SLAY FOLK MUCH TRIG

    28: SALT TIN ANTI LOON NEAL USE

    29: RIO ODIN GO BYE FURY TIC

    30: GREW JIVE SAN GIRD BOIL PHI

`-n 5` 要求依次生成五个密钥，`30` 指定最后一个迭代号应是多少。注意，这些是按最终使用顺序***反向***打印的。如果你真的很偏执，可能想手写结果；否则可以剪切粘贴到 `lpr`。注意每行同时显示迭代计数与一次性密码；使用后划掉密码可能仍很方便。

### 限制 UNIX® 密码的使用 {#限制-unix®-密码的使用}

S/Key 可以根据登录会话的主机名、用户名、终端端口或 IP 地址，限制 UNIX 密码的使用。这些限制可在配置文件 `/etc/skey.access` 中找到。[skey.access(5)](https://leaf.dragonflybsd.org/cgi/web-man?command=skey.access&section=5) 手册页有该文件完整格式的更多信息，也详细说明在依赖该文件提供安全之前应注意的一些安全警告。

如果没有 `/etc/skey.access` 文件（这是默认情况），则允许所有用户使用 UNIX 密码。不过，如果该文件存在，则除非 `skey.access` 文件中的配置语句明确允许，否则所有用户都必须使用 S/Key。在所有情况下，控制台都允许使用 UNIX 密码。

以下示例 `skey.access` 配置文件说明三种最常见的配置语句：

    permit internet 192.168.0.0 255.255.0.0

    permit user fnord

    permit port ttyd0

第一行（`permit internet`）允许 IP 源地址（易受欺骗）与指定值及掩码匹配的用户使用 UNIX 密码。不应把它当作安全机制，而应把它当作提醒授权用户他们正在使用不安全网络、需要使用 S/Key 认证的手段。

第二行（`permit user`）允许指定用户名（本例中为 `fnord`）在任何时候使用 UNIX 密码。一般来说，这应只用于无法使用 `key` 程序的人（例如使用哑终端的人），或无法教会的人。

第三行（`permit port`）允许在指定终端线路登录的所有用户使用 UNIX 密码；这适用于拨号连接。

以下是示例 `opieaccess` 文件：

    permit 192.168.0.0 255.255.0.0

该行允许 IP 源地址（易受欺骗）与指定值及掩码匹配的用户在任何时候使用 UNIX 密码。

如果没有匹配 `opieaccess` 中的任何规则，默认拒绝非 OPIE 登录。

**注意：** 在 DragonFly 下，标准登录密码最长可达 128 个字符。

## 防火墙 {#防火墙}

对连接到互联网的人来说，防火墙是一个越来越受关注的领域，甚至开始在专用网络上应用，以提供增强的安全性。本节希望解释防火墙是什么、如何使用它们，以及如何利用 DragonFly 内核提供的设施实现防火墙。

**注意：** 人们常认为在内部网络与***大坏互联网***之间设置防火墙就能解决所有安全问题。它可能有帮助，但配置不当的防火墙系统比没有防火墙更危险。防火墙可以为系统增加一层安全，但无法阻止真正坚定的破解者渗透内部网络。如果你因为相信防火墙不可穿透而放松内部安全，你就让破解者的工作容易了许多。

### 什么是防火墙？ {#什么是防火墙}

目前互联网上常见两种不同类型的防火墙。第一类更准确地说叫***包过滤路由器***。这类防火墙利用多宿主机器与一组规则来决定转发还是阻止单个包。多宿主机器就是具有多个网络接口的设备。第二类称为***代理服务器***，依赖守护进程提供认证并转发包，可能运行在禁用内核包转发的多宿主机器上。

有时站点会结合两类防火墙，使只有某台特定机器（称为***堡垒主机***）能通过包过滤路由器向内部网络发送包。代理服务运行在堡垒主机上，通常比普通认证机制更安全。

DragonFly 提供内核包过滤器（称为 IPFW），本节其余部分将重点介绍它。代理服务器可以在 DragonFly 上用第三方软件构建，但可用的代理服务器种类繁多，本节无法一一涵盖。

#### 包过滤路由器 {#包过滤路由器}

路由器是在两个或更多网络之间转发包的机器。包过滤路由器按规则编程：在决定是否转发之前，先把每个包与一组规则比较。大多数现代 IP 路由软件包含包过滤功能，默认转发所有包。要启用过滤，需要定义一组规则。

为决定是否应传递某个包，防火墙会按顺序遍历规则集，查找与包头内容匹配的规则。一旦找到匹配，就执行规则动作。规则动作可以是丢弃包、转发包，甚至向源发送 ICMP 消息。只有第一个匹配有效，因为规则是按顺序搜索的。因此，规则列表可称为***规则链***。

包匹配标准因所用软件而异，但通常可以指定依赖于包的源 IP 地址、目的 IP 地址、源端口号、目的端口号（支持端口的协议）甚至包类型（UDP、TCP、ICMP 等）的规则。

#### 代理服务器 {#代理服务器}

代理服务器是已用特殊服务器替换正常系统守护进程（**telnetd**、**ftpd** 等）的机器。这些服务器称为***代理服务器***，因为它们通常只允许向外建立连接。这使你能够（例如）在防火墙主机上运行代理 **telnet** 服务器，人们可以从外部 **telnet** 到你的防火墙，经过某种认证机制，然后访问内部网络（或者，代理服务器也可用于从内部网络向外发出的信号）。

代理服务器通常比普通服务器更安全，并且往往有更多种认证机制，包括***一次性***密码系统，这样即使有人发现你使用的密码，也无法用它访问系统，因为密码在首次使用后立即失效。由于代理服务器实际上并不给用户访问宿主机的权限，别人在你的安全系统周围安装后门就困难得多。

代理服务器通常还有进一步限制访问的方法，使只有某些主机能访问服务器。大多数还允许管理员指定哪些用户可以与哪些目标机器通信。同样，可用设施很大程度上取决于你选择的代理软件。

### DragonFlyBSD 中的防火墙选项 {#dragonflybsd-中的防火墙选项}

DragonFlyBSD 从 FreeBSD 分叉时继承了 IPFW 防火墙（版本 1 与 2）。但不久之后，我们导入了 OpenBSD 开发者从零创建的新 pf 包过滤器。它的代码库更干净，现在是 DragonFly 防火墙的推荐方案。请记住，DragonFly 中的 PF 版本与 OpenBSD 的 PF 代码并不同步。我们尚未纳入过去几年 PF 的改进，但我们有自己的改进。IPFW 在可预见的未来仍将受到支持；它有一些 PF 尚未提供的功能。

与 DragonFly 中 PF 版本对应的 OpenBSD PF 用户指南副本可以下载为 [TXT](https://ftp.openbsd.org/pub/OpenBSD/doc/history/pf-faq45.txt) 或 [PDF](https://ftp.openbsd.org/pub/OpenBSD/doc/history/pf-faq45.pdf)。

如果你对 IPFW 感兴趣，请阅读 ipfw(4) 与 ipfw(8)。

#### IPFW 能让我做什么？ {#ipfw-能让我做什么}

IPFW 是 DragonFly 附带的软件，是一个驻留在内核中的包过滤与计费系统，并带有用户态控制工具 [ipfw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipfw&section=8)。它们一起允许你定义并查询内核在路由决策中使用的规则。

IPFW 有两个相关部分。防火墙部分执行包过滤。还有一个 IP 计费部分，根据与防火墙部分类似的规则跟踪路由器使用情况。例如，这允许管理员监控路由器从某台机器获得多少流量，或转发多少 WWW 流量。

由于 IPFW 的设计方式，你可以在非路由器机器上用 IPFW 过滤传入与传出连接。这是 IPFW 更一般用途的特殊情况，应使用相同的命令与技术。

#### 在 DragonFly 上启用 IPFW {#在-dragonfly-上启用-ipfw}

由于 IPFW 系统的主要部分驻留在内核中，需要根据所需设施向内核配置文件添加一个或多个选项并重新编译内核。关于如何重新编译内核的更多细节，请参见[配置自定义内核](@/dragonflybsd/handbook/ConfigureKernel.md)。

**警告：** IPFW 默认策略是 `deny ip from any to any`。如果在启动时没有添加其他规则允许访问，重启进入启用防火墙的内核后***你会把自己锁在外面***。我们建议首次启用该功能时在 `/etc/rc.conf` 中设置 `firewall_type=open`，然后在测试新内核功能正常工作后，再细化 `/etc/rc.firewall` 中的防火墙规则。为安全起见，你可能希望从本地控制台而不是通过 **ssh** 进行初始防火墙配置。另一种选择是使用 `IPFIREWALL` 与 `IPFIREWALL_DEFAULT_TO_ACCEPT` 两个选项构建内核。这会把 IPFW 的默认规则改为 `allow ip from any to any`，避免把自己锁在外面。

目前有四个与 IPFW 相关的内核配置选项：

- `options IPFIREWALL`：把包过滤代码编译进内核。

- `options IPFIREWALL_VERBOSE`：启用通过 [syslogd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=syslogd&section=8) 记录包的代码。没有该选项，即使你在过滤规则中指定应记录包，也不会发生任何事。

- `options IPFIREWALL_VERBOSE_LIMIT=10`：限制通过 [syslogd(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=syslogd&section=8) 按条目记录的数据包数量。在敌对环境中，你可能希望记录防火墙活动，但又不想因 syslog 泛滥而遭受拒绝服务攻击，此时可使用该选项。

当链条目达到指定的包限制时，该特定条目的记录会关闭。要恢复记录，需要用 [ipfw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipfw&section=8) 工具重置关联计数器：

    # ipfw zero 4500

其中 4500 是你希望继续记录的链条目。

- `options IPFIREWALL_DEFAULT_TO_ACCEPT`：把默认规则动作从***拒绝***改为***允许***。这避免了在启动带 `IPFIREWALL` 支持但尚未配置防火墙的内核时把自己锁在外面的可能。如果你经常使用 [ipfw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipfw&section=8) 作为针对出现的问题的过滤器，这也非常有用。但请谨慎使用，因为这会打开防火墙并改变其工作方式。

#### 配置 IPFW {#配置-ipfw}

IPFW 软件用 [ipfw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipfw&section=8) 工具配置。该命令的语法看起来相当复杂，但一旦理解其结构，就相对简单。

该工具目前使用四种不同的命令类别：添加/删除、列出、清空与清除。添加/删除用于构建控制内核接受、拒绝与记录包的规则。列出用于检查规则集（又称链）与包计数器（计费）的内容。清空用于从链中移除所有条目。清除用于把一个或多个计费条目清零。

##### 修改 IPFW 规则 {#修改-ipfw-规则}

这种命令形式的语法是：

`ipfw [-N] command [index] action [log] protocol addresses [options]`

使用这种命令形式时有一个有效标志：

- `-N`：在输出中解析地址与服务名。

给出的***命令***可以缩短为最短唯一形式。有效的***命令***是：

- `add`：向防火墙/计费规则列表添加条目。

- `delete`：从防火墙/计费规则列表删除条目。

旧版 IPFW 使用单独的防火墙与计费条目。当前版本为每个防火墙条目提供包计费。

如果提供***索引***值，它用于把条目放在链中的特定位置。否则，条目放在链末尾，索引比最后一个链条目大 100（这不包括默认策略规则 65535 的拒绝）。

如果内核编译时启用了 `IPFIREWALL_VERBOSE`，`log` 选项会使匹配规则输出到系统控制台。

有效的***动作***是：

- `reject`：丢弃包，并向源发送 ICMP 主机或端口不可达（视情况而定）包。

- `allow`：照常传递包。（别名：`pass`、`permit` 与 `accept`）

- `deny`：丢弃包。不通过 ICMP 消息通知源（因此看起来包从未到达目的地）。

- `count`：更新包计数器，但不根据该规则允许/拒绝包。搜索继续处理下一个链条目。

每个***动作***都可由最短无歧义前缀识别。

可以指定的***协议***是：

- `all`：匹配任何 IP 包。

- `icmp`：匹配 ICMP 包。

- `tcp`：匹配 TCP 包。

- `udp`：匹配 UDP 包。

***地址***规范是：

`from address/mask [port] to address/mask [port] [via interface]`

只能与支持端口的***协议***（UDP 与 TCP）一起指定 `***port***`。

`via` 是可选的，可以指定本地 IP 接口的 IP 地址或域名，或接口名（例如 `ed0`），以仅匹配通过该接口到达的包。接口单元号可用可选通配符指定。例如，`ppp*` 会匹配所有内核 PPP 接口。

指定 `address/mask` 的语法是：

    address

或者

    address/mask-bits

或者

    address:mask-pattern

可以用有效主机名代替 IP 地址。`mask-bits` 是一个十进制数，表示地址掩码中应设置多少位。例如，指定 `192.216.222.1/24` 会创建掩码，允许匹配 C 类子网（本例中为 `192.216.222`）中的任何地址。`mask-pattern` 是一个 IP 地址，会与给定地址做逻辑 AND。关键字 `any` 可用于指定***任何 IP 地址***。

要阻止的端口号指定为：

`port [,port [,port [...]]]`

以指定单个端口或端口列表，或者

`port-port`

以指定端口范围。也可以把单个范围与列表组合，但范围必须始终先指定。

可用的***选项***是：

- `frag`：若包不是数据报的第一个分片，则匹配。

- `in`：若包在进入途中，则匹配。

- `out`：若包在出去途中，则匹配。

- `ipoptions` `***spec***`：若 IP 头包含 `***spec***` 中指定的逗号分隔选项列表，则匹配。支持的 IP 选项有：`ssrr`（严格源路由）、`lsrr`（松散源路由）、`rr`（记录包路由）与 `ts`（时间戳）。可以用前导 `!` 指定某个选项不存在。

- `established`：若包属于已建立的 TCP 连接（即设置了 RST 或 ACK 位），则匹配。把 ***established*** 规则放在链的前部可以优化防火墙性能。

- `setup`：若包试图建立 TCP 连接（设置了 SYN 位但未设置 ACK 位），则匹配。

- `tcpflags` `***flags***`：若 TCP 头包含逗号分隔的 `***flags***` 列表，则匹配。支持的标志是 `fin`、`syn`、`rst`、`psh`、`ack` 与 `urg`。可以用前导 `!` 表示某个标志不存在。

- `icmptypes` `***types***`：若 ICMP 类型存在于 `***types***` 列表中，则匹配。列表可指定为范围与/或单个类型的任意组合，以逗号分隔。常用 ICMP 类型是：`0` 回显应答（ping 应答）、`3` 目的不可达、`5` 重定向、`8` 回显请求（ping 请求）与 `11` 超时（用于表示 TTL 过期，如 [traceroute(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=traceroute&section=8) 所示）。

##### 列出 IPFW 规则 {#列出-ipfw-规则}

这种命令形式的语法是：

`ipfw [-a] [-c] [-d] [-e] [-t] [-N] [-S] list`

使用这种命令形式时有七个有效标志：

- `-a`：列出时显示计数器值。这是查看计费计数器的唯一方式。

- `-c`：以紧凑形式列出规则。

- `-d`：除静态规则外，还显示动态规则。

- `-e`：如果指定了 `-d`，还显示已过期的动态规则。

- `-t`：显示每个链条目的最后匹配时间。时间列表与 [ipfw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipfw&section=8) 工具使用的输入语法不兼容。

- `-N`：尝试解析给定地址与服务名。

- `-S`：显示每条规则所属的集合。如果未指定该标志，禁用的规则将不会列出。

##### 清空 IPFW 规则 {#清空-ipfw-规则}

清空链的语法是：

`ipfw flush`

这会移除防火墙链中的所有条目，但内核强制执行的固定默认策略（索引 65535）除外。清空规则时要小心；默认拒绝策略会使你的系统与网络隔绝，直到向链中添加允许条目。

##### 清除 IPFW 包计数器 {#清除-ipfw-包计数器}

清除一个或多个包计数器的语法是：

`ipfw zero [index]`

不带 `index` 参数使用时，所有包计数器都会清除。如果提供 `index`，清除操作只影响特定链条目。

#### ipfw 示例命令 {#ipfw-示例命令}

以下命令会拒绝来自主机 `evil.crackers.org` 到主机 `nice.people.org` telnet 端口的所有包：

    # ipfw add deny tcp from evil.crackers.org to nice.people.org 23

下一个示例拒绝并记录从整个 `crackers.org` 网络（一个 C 类网）到 `nice.people.org` 机器（任何端口）的任何 TCP 流量。

    # ipfw add deny log tcp from evil.crackers.org/24 to nice.people.org

如果你不希望人们向内部网络（一个 C 类子网）发送 X 会话，以下命令会执行必要的过滤：

    # ipfw add deny tcp from any to my.org/28 6000 setup

要查看计费记录：

    # ipfw -a list

或使用简短形式：

    # ipfw -a l

还可以查看链条目最后一次匹配的时间：

    # ipfw -at l

#### 构建包过滤防火墙 {#构建包过滤防火墙}

**注意：** 以下建议只是建议。每个防火墙的需求不同，我们无法告诉你如何构建满足特定需求的防火墙。

初次设置防火墙时，除非你有测试台，可以在受控环境中配置防火墙主机，否则强烈建议使用命令的记录版本并在内核中启用记录。这使你能够快速识别问题区域并在不太中断的情况下修复它们。即使初始设置阶段完成，我也建议对 `deny` 使用记录，因为它可以追踪可能的攻击，并在需求变化时修改防火墙规则。

**注意：** 如果使用 `accept` 命令的记录版本，请注意它可能产生***大量***日志数据。每个通过防火墙的包都会生成一条日志条目，因此大型 FTP/HTTP 传输等确实会拖慢系统。它还会增加这些包的延迟，因为内核在传递包之前需要做更多工作。**syslogd** 在把所有额外数据记录到磁盘时也会开始占用更多处理器时间，而且很容易填满 `/var/log` 所在的分区。

应从 `/etc/rc.conf.local` 或 `/etc/rc.conf` 启用防火墙。相关手册页解释要调整哪些开关，并列出一些预设防火墙配置。如果不使用预设配置，`ipfw list` 会把当前规则集输出到文件，你可以传给 `rc.conf`。如果不使用 `/etc/rc.conf.local` 或 `/etc/rc.conf` 启用防火墙，务必确保在任何 IP 接口配置之前启用防火墙。

下一个问题是你防火墙实际应该***做什么***！这在很大程度上取决于你希望允许外部对网络有何种访问，以及希望允许内部对外部世界有何种访问。一些通用规则是：

- 阻止所有对 1024 以下 TCP 端口的传入访问。大多数安全敏感服务都在这里，例如 finger、SMTP（邮件）与 telnet。

- 阻止***所有***传入 UDP 流量。通过 UDP 传输的有用服务很少，而其中有用的流量通常是安全威胁（例如 Sun 的 RPC 与 NFS 协议）。这也有缺点：由于 UDP 是无连接协议，拒绝传入 UDP 流量也会阻止对传出 UDP 流量的回复。这可能给（内部）使用外部 archie（prospero）服务器的人带来问题。如果希望允许访问 archie，必须允许来自端口 191 与 1525 的包通过防火墙到达任何内部 UDP 端口。**ntp** 是另一个可能考虑放行的服务，来自端口 123。

- 阻止从外部到端口 6000 的流量。端口 6000 用于访问 X11 服务器，可能是安全威胁（尤其是如果人们习惯在工作站上执行 `xhost +`）。X11 实际上可以使用从 6000 开始的一系列端口，上限取决于机器上可运行多少 X 显示。RFC 1700（Assigned Numbers）定义的上限是 6063。

- 检查任何内部服务器使用的端口（例如 SQL 服务器等）。最好也阻止这些端口，因为它们通常不在上面指定的 1-1024 范围内。

CERT 还提供了另一份[防火墙配置检查清单](http://www.cert.org/tech_tips/packet_filtering.html)。

如上所述，这些只是***指导原则***。你必须自行决定防火墙要使用哪些过滤规则。如果别人闯入你的网络，即使你遵循了上述建议，我们也不承担任何责任。

#### IPFW 开销与优化 {#ipfw-开销与优化}

许多人想知道 IPFW 给系统增加多少开销。答案主要取决于规则集与处理器速度。大多数处理以太网与小规则集的应用，答案是***可忽略***。如果你需要实际测量来满足好奇心，请继续阅读。

以下测量是在 486-66 上使用 FreeBSD 2.2.5-STABLE 进行的。（虽然后来 DragonFly 发行版中 IPFW 略有变化，但性能速度仍类似。）我们修改 IPFW 来测量 `ip_fw_chk` 例程内花费的时间，每 1000 个包向控制台显示结果。

测试了两个规则集，各含 1000 条规则。第一组通过重复以下规则来演示最坏情况：

    # ipfw add deny tcp from any to any 55555

这演示了最坏情况：IPFW 包检查例程的大部分都会执行，最后才根据端口号判定包不匹配该规则。第 999 次迭代之后是一条 `allow ip from any to any`。

第二组规则旨在快速中止规则检查：

    # ipfw add deny ip from 1.2.3.4 to 1.2.3.4

上述规则的源 IP 地址不匹配，IPFW 会非常快速地跳过这些规则。和之前一样，第 1000 条规则是 `allow ip from any to any`。

前一种情况的每包处理开销约为 2.703 ms/包，即每规则约 2.7 微秒。因此这些规则下的理论包处理上限约为每秒 370 个包。假设 10 Mbps 以太网与约 1500 字节的包大小，我们只能达到 55.5% 的带宽利用率。

后一种情况下，每个包处理约 1.172 ms，即每规则约 1.2 微秒。这里的理论包处理上限约为每秒 853 个包，可以消耗 10 Mbps 以太网带宽。

测试的规则数量过多以及规则本身的性质并不构成现实场景——它们只用于生成本文展示的计时信息。构建高效规则集时请记住以下几点：

- 在靠前位置放置 `established` 规则，以处理大多数 TCP 流量。不要在该规则之前放置任何 `allow tcp` 语句。

- 把频繁触发的规则放在规则集靠前位置，少用的规则放在后面（当然，***不要改变防火墙的宽松程度***）。可以通过 `ipfw -a l` 检查包计数统计，查看哪些规则最常用。

## 基于 IPsec 的 VPN {#基于-ipsec-的-vpn}

使用 DragonFly 网关，在被互联网分隔的两个网络之间创建 VPN。

### 理解 IPsec {#理解-ipsec}

本节将指导你设置 IPsec，并在由 DragonFly 与 **Microsoft® Windows® 2000/XP** 机器组成的环境中用它实现安全通信。要设置 IPsec，必须熟悉构建自定义内核的概念（参见[配置自定义内核](@/dragonflybsd/handbook/ConfigureKernel.md)）。

***IPsec*** 是位于互联网协议（IP）层之上的协议。它允许两个或多个主机安全通信（名称由此而来）。DragonFly IPsec ***网络栈*** 基于 [KAME](http://www.kame.net/) 实现，支持 IPv4 与 IPv6 两个协议族。

IPsec 由两个子协议组成：

- ***封装安全载荷（ESP）***：使用对称密码算法（如 Blowfish、3DES）加密内容，保护 IP 包数据免受第三方干扰。

- ***认证头（AH）***：通过计算密码校验和，并用安全散列函数散列 IP 包头字段，保护 IP 包头免受第三方干扰与欺骗。随后附加一个包含散列的额外头，以便对包中信息进行认证。

ESP 与 AH 可以一起使用，也可以分开使用，取决于环境。

IPsec 既可用于直接加密两个主机之间的流量（称为***传输模式***），也可用于在两个子网之间构建***虚拟隧道***，用于两个公司网络之间的安全通信（称为***隧道模式***）。后者更常被称为***虚拟专用网络（VPN）***。IPsec 子系统的详细信息见 [ipsec(4)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipsec&section=4) 手册页。

要在内核中添加 IPsec 支持，请把以下选项加入内核配置文件：

    options   IPSEC        #IP 安全
    options   IPSEC_ESP    #IP 安全（加密；需与 IPSEC 一起定义）

如果需要 IPsec 调试支持，还应添加以下内核选项：

    options   IPSEC_DEBUG  #IP 安全调试

### 问题 {#问题}

VPN 的构成没有标准。VPN 可以用多种不同技术实现，每种都有自己的优缺点。本文介绍若干场景，以及为每个场景实现 VPN 的策略。

### 场景 #1：两个连接到互联网的网络表现为一个 {#场景-1-两个连接到互联网的网络表现为一个}

这是我最初研究 VPN 的场景。前提如下：

- 你至少有两个站点。

- 两个站点内部都使用 IP。

- 两个站点都通过运行 DragonFly 的网关连接到互联网。

- 每个网络上的网关至少有一个公网 IP 地址。

- 两个网络的内部地址可以是公网或私有 IP 地址，这无关紧要。如有必要，可以在网关机器上运行 NAT。

- 两个网络的内部 IP 地址***不冲突***。虽然我认为理论上可以用 VPN 技术与 NAT 组合使其工作，但我预计那会是配置噩梦。

如果你发现试图连接的两个网络在内部都使用相同的私有 IP 地址范围（例如都使用 `192.168.1.x`），则其中一个网络必须重新编号。

网络拓扑可能类似：

（原图缺失：security/ipsec-network.png）

注意两个公网 IP 地址。本文其余部分将用字母指代它们。本文中看到这些字母的地方，请替换为你自己的公网 IP 地址。还要注意，内部两个网关机器的 IP 地址都是 .1，两个网络有不同的私有 IP 地址（分别为 `192.168.1.x` 与 `192.168.2.x`）。私有网络上的所有机器都已配置为使用 `.1` 机器作为默认网关。

其意图是，从网络角度看，每个网络都应把另一个网络上的机器视为直接连接到同一路由器——尽管这个路由器稍慢，偶尔会丢包。

这意味着（例如）机器 `192.168.1.20` 应能运行

    ping 192.168.2.34

并透明地工作。Windows 机器应能以与浏览本地网络机器完全相同的方式看到另一个网络上的机器、浏览文件共享等。

整个方案必须是安全的。这意味着两个网络之间的流量必须加密。

在这两个网络之间创建 VPN 是一个多步骤过程。阶段如下：

1.  跨互联网在两个网络之间创建***虚拟***网络链路。使用 [ping(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ping&section=8) 等工具测试它是否工作。

2.  应用安全策略，确保两个网络之间的流量按需透明加密与解密。使用 [tcpdump(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=tcpdump&section=1) 等工具测试流量是否已加密。

3.  在 DragonFly 网关上配置附加软件，使 Windows 机器能跨 VPN 互相看到。

#### 第 1 步：创建并测试***虚拟***网络链路 {#第-1-步-创建并测试虚拟网络链路}

假设你登录到网络 #1 的网关机器（公网 IP 地址 `A.B.C.D`，私有 IP 地址 `192.168.1.1`），运行 `ping 192.168.2.1`，即 IP 地址为 `W.X.Y.Z` 的机器的私有地址。要使其工作，需要发生什么？

1.  网关机器需要知道如何到达 `192.168.2.1`。换句话说，它需要有一条到 `192.168.2.1` 的路由。

2.  私有 IP 地址（例如 `192.168.x` 范围内的地址）不应出现在公共互联网上。相反，你发送到 `192.168.2.1` 的每个包都需要包装在另一个包中。该包需要看起来来自 `A.B.C.D`，并发送到 `W.X.Y.Z`。此过程称为***封装***。

3.  该包到达 `W.X.Y.Z` 后，需要***解封装***，并交付给 `192.168.2.1`。

你可以把这看作需要在两个网络之间建立***隧道***。两个***隧道口***是 IP 地址 `A.B.C.D` 与 `W.X.Y.Z`，必须告诉隧道哪些私有 IP 地址允许通过。隧道用于把带有私有 IP 地址的流量传输跨越公共互联网。

该隧道通过 DragonFly 上的通用接口或 `gif` 设备创建。可以想象，每个网关主机上的 `gif` 接口必须配置四个 IP 地址：两个公网 IP 地址，两个私有 IP 地址。

两台机器的 DragonFly 内核都必须编译支持 gif 设备。可以通过在两台机器的内核配置文件中添加以下行：

    pseudo-device gif

然后照常编译、安装并重启。

配置隧道分两步。首先，必须使用 [gifconfig(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=gifconfig&section=8) 告诉隧道外部（或公网）IP 地址是什么。然后必须使用 [ifconfig(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ifconfig&section=8) 配置私有 IP 地址。

在网络 #1 的网关机器上，运行以下两条命令配置隧道：

    gifconfig gif0 A.B.C.D W.X.Y.Z

    ifconfig gif0 inet 192.168.1.1 192.168.2.1 netmask 0xffffffff

在另一台网关机器上运行相同命令，但 IP 地址顺序相反。

    gifconfig gif0 W.X.Y.Z A.B.C.D

    ifconfig gif0 inet 192.168.2.1 192.168.1.1 netmask 0xffffffff

然后可以运行：

    gifconfig gif0

查看配置。例如，在网络 #1 网关上会看到：

    # gifconfig gif0

    gif0: flags=8011<UP,POINTTOPOINT,MULTICAST> mtu 1280

    inet 192.168.1.1 --> 192.168.2.1 netmask 0xffffffff

    physical address inet A.B.C.D --> W.X.Y.Z

如你所见，已在物理地址 `A.B.C.D` 与 `W.X.Y.Z` 之间创建隧道，允许通过隧道的流量是 `192.168.1.1` 与 `192.168.2.1` 之间的流量。

这还会在两台机器的路由表中添加一条条目，可以用 `netstat -rn` 命令检查。以下输出来自网络 #1 的网关主机。

    # netstat -rn

    Routing tables

    Internet:

    Destination      Gateway       Flags    Refs    Use    Netif  Expire

    ...

    192.168.2.1      192.168.1.1   UH        0        0    gif0

    ...

如***Flags***值所示，这是一条主机路由，意味着每个网关知道如何到达另一个网关，但不知道如何到达各自网络的其余部分。该问题稍后解决。

你很可能在两台机器上都运行防火墙。需要为 VPN 流量绕过它。你可能希望允许两个网络之间的所有流量，也可能希望加入保护 VPN 两端彼此的防火墙规则。

如果配置防火墙允许所有流量通过 VPN，测试会大大简化。之后随时可以收紧。如果在网关机器上使用 [ipfw(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ipfw&section=8)，那么类似

    ipfw add 1 allow ip from any to any via gif0

的命令会允许 VPN 两端之间的所有流量，而不影响其他防火墙规则。显然，需要在两台网关主机上都运行该命令。

这足以让每台网关机器 ping 通另一台。在 `192.168.1.1` 上应能运行

    ping 192.168.2.1

你可以从一台网关机器 ping 另一台，并收到响应。

不过，你仍无法访问任一网络的内部机器。这是因为路由——虽然网关机器知道如何到达彼此，但不知道如何到达各自背后的网络。

要解决该问题，必须在每台网关机器上添加静态路由。第一台网关上的命令是：

    route add 192.168.2.0 192.168.2.1 netmask 0xffffff00

这表示***为到达网络 `192.168.2.0` 上的主机，请把包发送到主机 `192.168.2.1`***。需要在另一台网关上运行类似命令，但改用 `192.168.1.x` 地址。

来自一个网络主机的 IP 流量现在可以到达另一个网络的主机。

现在已在两个网络之间创建了 VPN 的三分之二：它既是***虚拟***的，也是一个***网络***。但还不是私密的。可以使用 [ping(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ping&section=8) 与 [tcpdump(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=tcpdump&section=1) 测试。登录网关主机并运行

    tcpdump dst host 192.168.2.1

在同一主机的另一个登录会话中运行

    ping 192.168.2.1

你会看到类似以下输出：

    16:10:24.018080 192.168.1.1 > 192.168.2.1: icmp: echo request

    16:10:24.018109 192.168.1.1 > 192.168.2.1: icmp: echo reply

    16:10:25.018814 192.168.1.1 > 192.168.2.1: icmp: echo request

    16:10:25.018847 192.168.1.1 > 192.168.2.1: icmp: echo reply

    16:10:26.028896 192.168.1.1 > 192.168.2.1: icmp: echo request

    16:10:26.029112 192.168.1.1 > 192.168.2.1: icmp: echo reply

如你所见，ICMP 消息未加密地来回传输。如果使用 [tcpdump(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=tcpdump&section=1) 的 `-s` 参数从包中抓取更多字节，会看到更多信息。

显然这不可接受。下一节将讨论如何保护两个网络之间的链路，使所有流量自动加密。

**摘要：**

- 在两个内核中配置 ***pseudo-device gif***。

- 编辑网关主机 #1 的 `/etc/rc.conf`，添加以下行（按需替换 IP 地址）。

```ini,label=ini
  gifconfig_gif0="A.B.C.D W.X.Y.Z"
  ifconfig_gif0="inet 192.168.1.1 192.168.2.1 netmask 0xffffffff"
  static_routes="vpn"
  route_vpn="192.168.2.0 192.168.2.1 netmask 0xffffff00"
```

- 编辑两台主机上的防火墙脚本（`/etc/rc.firewall` 或类似文件），添加

```sh,label=sh
  ipfw add 1 allow ip from any to any via gif0
```

- 对网关主机 #2 的 `/etc/rc.conf` 做类似修改，反转 IP 地址顺序。

#### 第 2 步：保护链路 {#第-2-步-保护链路}

为保护链路，我们将使用 IPsec。IPsec 提供一种机制，让两个主机就加密密钥达成一致，然后使用该密钥加密两个主机之间的数据。

这里要考虑两个配置领域。

1.  必须有一种机制让两个主机就使用的加密机制达成一致。两个主机就此达成一致后，称为它们之间存在***安全关联***。

2.  必须有一种机制指定应加密哪些流量。显然，你不希望加密所有传出流量——只想加密属于 VPN 的流量。确定哪些流量需要加密的规则称为***安全策略***。

安全关联与安全策略都由内核维护，并可由用户态程序修改。不过，在这样做之前，必须配置内核支持 IPsec 与封装安全载荷（ESP）协议。这通过配置内核：

    options IPSEC
    options IPSEC_ESP

然后重新编译、安装并重启完成。和之前一样，需要对两台网关主机的内核都这样做。

设置安全关联时有两种选择。可以手动在两个主机之间配置，这需要选择加密算法、加密密钥等；也可以使用实现互联网密钥交换协议（IKE）的守护进程替你完成。

我推荐后者。别的不说，它更容易设置。

编辑与显示安全策略通过 [setkey(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=setkey&section=8) 完成。以此类推，`setkey` 之于内核安全策略表，就像 [route(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=route&section=8) 之于内核路由表。`setkey` 也可以显示当前安全关联；继续这个类比，在这方面类似 `netstat -r`。

在 DragonFly 上有多种守护进程可用于管理安全关联。本文介绍如何使用其中之一：racoon。racoon 位于 FreeBSD Ports 集合的 security/ 分类中，按常规方式安装。

racoon 必须在两台网关主机上运行。每台主机都配置 VPN 另一端的 IP 地址，以及一个秘密密钥（由你选择，两台网关必须相同）。

两个守护进程随后相互联系，确认它们确实是所声称的身份（使用你配置的秘密密钥）。然后守护进程生成新的秘密密钥，并用它加密 VPN 上的流量。它们定期更换该秘密，因此即使攻击者破解了其中一个密钥（理论上几乎不可行），也不会有太大用处——等他们破解时，两个守护进程已经选了另一个。

racoon 的配置存储在 `${PREFIX}/etc/racoon`。你应该会找到那里的配置文件，通常无需太多改动。racoon 配置的另一部分需要修改，即***预共享密钥***。

默认 racoon 配置期望在文件 `${PREFIX}/etc/racoon/psk.txt` 中找到它。务必注意，预共享密钥***不是***用于加密 VPN 链路流量的密钥，它只是让密钥管理守护进程相互信任的令牌。

`psk.txt` 为你处理的每个远程站点包含一行。在本例中有两个站点，每个 `psk.txt` 文件将包含一行（因为 VPN 的每一端只与另一端打交道）。

在网关主机 #1 上，该行应类似：

    W.X.Y.Z            secret

即远程端的***公网*** IP 地址、空白字符，以及双方约定的秘密文本字符串。显然，不应把 ***secret*** 用作密钥——选择密码的常规规则同样适用。

在网关主机 #2 上，该行应类似：

    A.B.C.D            secret

即远程端的公网 IP 地址，以及相同的秘密密钥。`psk.txt` 的权限必须为 `0600`（即只有 `root` 可读写），racoon 才会运行。

必须在两台网关机器上运行 racoon。还需要添加一些防火墙规则允许 IKE 流量，它通过 UDP 承载到 ISAKMP（互联网安全关联密钥管理协议）端口。同样，这应放在防火墙规则集相当靠前的位置。

    ipfw add 1 allow udp from A.B.C.D to W.X.Y.Z isakmp

    ipfw add 1 allow udp from W.X.Y.Z to A.B.C.D isakmp

racoon 运行后，可以尝试从一台网关主机 ping 另一台。连接仍未加密，但 racoon 随后会建立两个主机之间的安全关联——这可能需要一点时间，你可能会看到 ping 命令开始响应前有短暂延迟。

安全关联建立后，可以使用 [setkey(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=setkey&section=8) 查看。运行：

    setkey -D

在任一主机上查看安全关联信息。

这是问题的一半。另一半是设置安全策略。

要创建合理的安全策略，让我们回顾目前设置的内容。该讨论适用于链路两端。

你发出的每个 IP 包都有一个包含包数据的头。头中包含源与目的 IP 地址。众所周知，私有 IP 地址（例如 `192.168.x.y` 范围）不应出现在公共互联网上。相反，它们必须首先封装在另一个包中。该包必须用公网源与目的 IP 地址替代私有地址。

因此，如果传出的包起初像这样：

（原图缺失：security/ipsec-out-pkt.png）

那么它会将原始包封装在另一个包中，类似这样：

（原图缺失：security/ipsec-encap-pkt.png）

该封装由 `gif` 设备执行。如你所见，包现在外部有真实 IP 地址，原始包作为数据包装在发往互联网的包内。

显然，我们希望 VPN 之间的所有流量都加密。你可能会这样表述：

***如果包从 `A.B.C.D` 发出，且目的地是 `W.X.Y.Z`，则使用必要的安全关联加密它。***

***如果包从 `W.X.Y.Z` 到达，且目的地是 `A.B.C.D`，则使用必要的安全关联解密它。***

这接近了，但不完全正确。如果这样做，所有进出 `W.X.Y.Z` 的流量，即使不属于 VPN，也会加密。这并非你想要的。正确的策略如下：

***如果包从 `A.B.C.D` 发出，且该包封装了另一个包，目的地是 `W.X.Y.Z`，则使用必要的安全关联加密它。***

***如果包从 `W.X.Y.Z` 到达，且该包封装了另一个包，目的地是 `A.B.C.D`，则使用必要的安全关联加密它。***

变化微妙，但必要。

安全策略也使用 setkey(8) 设置。setkey(8) 提供一种配置语言来定义策略。可以通过 stdin 输入配置指令，也可以使用 `-f` 选项指定包含配置指令的文件名。

网关主机 #1（公网 IP 地址 `A.B.C.D`）上强制所有发往 `W.X.Y.Z` 的出站流量加密的配置是：

    spdadd A.B.C.D/32 W.X.Y.Z/32 ipencap -P out ipsec esp/tunnel/A.B.C.D-W.X.Y.Z/require;

把这些命令放入文件（例如 `/etc/ipsec.conf`），然后运行：

    # setkey -f /etc/ipsec.conf

`spdadd` 告诉 [setkey(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=setkey&section=8) 我们要向安全策略数据库添加规则。该行其余部分指定哪些包匹配此策略。`A.B.C.D/32` 与 `W.X.Y.Z/32` 是标识此策略适用网络或主机的 IP 地址与网络掩码。在本例中，我们希望它适用于这两个主机之间的流量。`ipencap` 告诉内核，此策略只适用于封装其他包的包。`-P out` 表示此策略适用于出站包，`ipsec` 表示包受保护。

该行中 `ipsec` 及其后的部分指定包将如何加密。`esp` 是使用的协议，`tunnel` 表示包将再封装在 IPsec 包中。重复使用 `A.B.C.D` 与 `W.X.Y.Z` 用于选择要使用的安全关联，最后的 `require` 强制匹配此规则的包必须加密。

该规则只匹配出站包。需要一条类似规则匹配入站包。

    spdadd W.X.Y.Z/32 A.B.C.D/32 ipencap -P in ipsec esp/tunnel/W.X.Y.Z-A.B.C.D/require;

注意这里使用 `in` 而不是 `out`，并且 IP 地址相应反转。

另一台网关主机（公网 IP 地址 `W.X.Y.Z`）需要类似规则。

    spdadd W.X.Y.Z/32 A.B.C.D/32 ipencap -P out ipsec esp/tunnel/W.X.Y.Z-A.B.C.D/require;
    spdadd A.B.C.D/32 W.X.Y.Z/32 ipencap -P in ipsec esp/tunnel/A.B.C.D-W.X.Y.Z/require;

最后，需要添加防火墙规则，允许 ESP 与 IPENCAP 包来回传输。这些规则需要添加到两台主机。

    ipfw add 1 allow esp from A.B.C.D to W.X.Y.Z

    ipfw add 1 allow esp from W.X.Y.Z to A.B.C.D

    ipfw add 1 allow ipencap from A.B.C.D to W.X.Y.Z

    ipfw add 1 allow ipencap from W.X.Y.Z to A.B.C.D

由于规则是对称的，可以在每台网关主机上使用相同规则。

现在出站包会类似这样：

（原图缺失：security/ipsec-crypt-pkt.png）

VPN 远端收到它们后，首先解密（使用 racoon 协商的安全关联）。然后进入 `gif` 接口，解开第二层，直到剩下最内层的包，随后可以进入内部网络。

可以使用前面相同的 [ping(8)](https://leaf.dragonflybsd.org/cgi/web-man?command=ping&section=8) 测试检查安全性。首先登录 `A.B.C.D` 网关机器，运行：

    tcpdump dst host 192.168.2.1

在同一主机的另一个登录会话中运行

    ping 192.168.2.1

这次应看到类似以下输出：

    XXX tcpdump output

现在，如你所见，[tcpdump(1)](https://leaf.dragonflybsd.org/cgi/web-man?command=tcpdump&section=1) 显示的是 ESP 包。如果尝试用 `-s` 选项检查它们，会看到（表面上）乱码，因为已经加密。

恭喜。你刚刚在两个远程站点之间设置了 VPN。

> **译者注：** 原文中的拓扑与封装示意图（`security/ipsec-network.png`、`security/ipsec-out-pkt.png`、`security/ipsec-encap-pkt.png`、`security/ipsec-crypt-pkt.png`）在上游页面中缺失，译文以占位说明保留。

**摘要**

- 在两台内核中配置：

```ini,label=ini
  options IPSEC
  options IPSEC_ESP
```

- 安装 [`security/racoon`](http://pkgsrc.se/security/racoon)。编辑两台网关主机上的 `${PREFIX}/etc/racoon/psk.txt`，添加远程主机 IP 地址条目与双方共知的秘密密钥。确保该文件权限为 0600。

- 在每台主机的 `/etc/rc.conf` 中添加以下行：

```ini,label=ini
  ipsec_enable="YES"
  ipsec_file="/etc/ipsec.conf"
```

- 在每台主机上创建包含必要 spdadd 行的 `/etc/ipsec.conf`。在网关主机 #1 上为：

```ini,label=ini
  spdadd A.B.C.D/32 W.X.Y.Z/32 ipencap -P out ipsec

    esp/tunnel/A.B.C.D-W.X.Y.Z/require;

  spdadd W.X.Y.Z/32 A.B.C.D/32 ipencap -P in ipsec

    esp/tunnel/W.X.Y.Z-A.B.C.D/require;
```

  在网关主机 #2 上为：

```ini,label=ini
  spdadd W.X.Y.Z/32 A.B.C.D/32 ipencap -P out ipsec

    esp/tunnel/W.X.Y.Z-A.B.C.D/require;

  spdadd A.B.C.D/32 W.X.Y.Z/32 ipencap -P in ipsec

    esp/tunnel/A.B.C.D-W.X.Y.Z/require;
```

- 添加防火墙规则，允许 IKE、ESP 与 IPENCAP 流量到达两台主机：

```sh,label=sh
  ipfw add 1 allow udp from A.B.C.D to W.X.Y.Z isakmp
  ipfw add 1 allow udp from W.X.Y.Z to A.B.C.D isakmp
  ipfw add 1 allow esp from A.B.C.D to W.X.Y.Z
  ipfw add 1 allow esp from W.X.Y.Z to A.B.C.D
  ipfw add 1 allow ipencap from A.B.C.D to W.X.Y.Z
  ipfw add 1 allow ipencap from W.X.Y.Z to A.B.C.D
```

前面两步应足以让 VPN 启动运行。每个网络上的机器都能通过 IP 地址互相访问，链路两端的流量都会自动、安全地加密。
