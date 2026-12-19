+++
title = "LDAP 身份验证"
template = "page.html"
weight = 26
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/ldap-shen-fen-yan-zheng.md"
nav_key = "project-articles/ldap-shen-fen-yan-zheng"
edit_path = "ldap-shen-fen-yan-zheng.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "NanoBSD 简介", path = "@/project-articles/nanobsd-jian-jie.md" }
next = { title = "FreeBSD 中的 Linux® 仿真", path = "@/project-articles/freebsd-zhong-de-linux-fang-zhen.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "LDAP 身份验证\nLDAP 身份验证 { ldap 身份验证} 原文：LDAP Authentication 摘要 { 摘要} 本文为在 FreeBSD 上配置用于身份验证的 LDAP 服务器（主要是 OpenLDAP 服务器）提供指南。在需要多台服务器共用同一批用户账户的场合，例如以之替代 NIS，这种做法很有用。 1. 前言 { 1 前言} 本文旨在让读者对 LDAP 有足够的了解，从而能够配置一台 LDAP 服务器。本文还将说明如何使用 net/nss ldap 与 security/pam ldap，让客户端机器上的服务能够与 LDAP 服务器配合工作。 读完之后，读者应能配置并部署一台可托管 LDAP 目录的 FreeBSD 服务器，也能配置并部署一台可依据 LDAP 目录完成身份验证的 FreeBSD 服务器。 本文并不打算详尽讨论配置 LDAP 或文中其他服务时在安全性、稳健性与最佳实践方面的全部考量。作者虽力求各处做法正确，但只处理一般范围内的安全问题。本文仅应视为理论铺垫，任何实际部署都应辅以细致的需求分析。 2. 配置 LDAP { 2 配置 ldap} LDAP 是“轻量目录访问协议”（Lightweight Directory Access Protocol）的缩写，属于 X.500 目录访问协议的一个子集。其最新规范见 RFC4510 及相关文档。本质上，它是一个读取远多于\nLDAP 身份验证 {#ldap-身份验证}\n摘要 {#摘要}\n1. 前言 {#_1-前言}\n2. 配置 LDAP {#_2-配置-ldap}\n2.1. 设置服务器以接收连接 {#_2-1-设置服务器以接收连接}\n2.1.1. 安装 OpenLDAP {#_2-1-1-安装-openldap}\ncd /usr/ports/net/openldap26-server\nmake install clean\n2.1.2. 配置 OpenLDAP {#_2-1-2-配置-openldap}\n2.1.3. 配置客户端 {#_2-1-3-配置客户端}\n2.2. 数据库中的条目 {#_2-2-数据库中的条目}\n3. 客户端配置 {#_3-客户端配置}\n3.1. 认证 {#_3-1-认证}\nln -s /usr/local/bin/bash /bin/bash\n3.1.1. PAM {#_3-1-1-pam}\n3.2. 名称服务切换 {#_3-2-名称服务切换}\n3.3. 注意事项 {#_3-3-注意事项}\n获取新密码，校验后再据此生成加盐哈希\n直接替换即可。能够绑定成功，说明我们要么知道旧密码，\n要么具有管理员权限。\n4. 安全考量 {#_4-安全考量}\n4.1. 将属性设为只读 {#_4-1-将属性设为只读}\n4.2. `root` 账户的定义 {#_4-2-root-账户的定义}\n4.2.1. 创建管理组 {#_4-2-1-创建管理组}\n4.3. 密码存储 {#_4-3-密码存储}\n附录 A：有用工具 {#附录-a-有用工具}\n附录 B：用于 LDAP 的 OpenSSL 证书 {#附录-b-用于-ldap-的-openssl-证书}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# LDAP 身份验证 {#ldap-身份验证}

- 原文：[LDAP Authentication](https://docs.freebsd.org/en/articles/ldap-auth/)

## 摘要 {#摘要}

本文为在 FreeBSD 上配置用于身份验证的 LDAP 服务器（主要是 OpenLDAP 服务器）提供指南。在需要多台服务器共用同一批用户账户的场合，例如以之替代 NIS，这种做法很有用。

## 1. 前言 {#_1-前言}

本文旨在让读者对 LDAP 有足够的了解，从而能够配置一台 LDAP 服务器。本文还将说明如何使用 [net/nss_ldap](https://cgit.freebsd.org/ports/tree/net/nss_ldap/) 与 [security/pam_ldap](https://cgit.freebsd.org/ports/tree/security/pam_ldap/)，让客户端机器上的服务能够与 LDAP 服务器配合工作。

读完之后，读者应能配置并部署一台可托管 LDAP 目录的 FreeBSD 服务器，也能配置并部署一台可依据 LDAP 目录完成身份验证的 FreeBSD 服务器。

本文并不打算详尽讨论配置 LDAP 或文中其他服务时在安全性、稳健性与最佳实践方面的全部考量。作者虽力求各处做法正确，但只处理一般范围内的安全问题。本文仅应视为理论铺垫，任何实际部署都应辅以细致的需求分析。

## 2. 配置 LDAP {#_2-配置-ldap}

LDAP 是“轻量目录访问协议”（Lightweight Directory Access Protocol）的缩写，属于 X.500 目录访问协议的一个子集。其最新规范见 [RFC4510](https://www.ietf.org/rfc/rfc4510.txt) 及相关文档。本质上，它是一个读取远多于写入的数据库。

本文示例使用 LDAP 服务器 [OpenLDAP](https://www.openldap.org/)；此处的原理大体适用于多种不同的服务器，但具体的管理操作大多是 OpenLDAP 特有的。Ports 中有多个服务器版本，例如 [net/openldap26-server](https://cgit.freebsd.org/ports/tree/net/openldap26-server/)。客户端机器则需要对应的 [net/openldap26-client](https://cgit.freebsd.org/ports/tree/net/openldap26-client/) 库。

LDAP 服务（大体上）有两个方面需要配置：其一是把服务器设置好，使其能正确接收连接；其二是向服务器的目录添加条目，让 FreeBSD 工具知道如何与之交互。

### 2.1. 设置服务器以接收连接 {#_2-1-设置服务器以接收连接}

> **注意**
>
>本节内容针对 OpenLDAP。若你使用其他服务器，需要查阅该服务器的文档。

#### 2.1.1. 安装 OpenLDAP {#_2-1-1-安装-openldap}

首先安装 OpenLDAP：

**示例 1. 安装 OpenLDAP**

```sh,label=sh
# cd /usr/ports/net/openldap26-server
# make install clean
```

这将安装 `slapd` 与 `slurpd` 两个可执行文件，以及所需的 OpenLDAP 库。

#### 2.1.2. 配置 OpenLDAP {#_2-1-2-配置-openldap}

接下来需要配置 OpenLDAP。

你应当要求在连接 LDAP 服务器时启用加密；否则用户的密码会以明文传输，这被视为不安全。我们将使用的工具支持两种非常相似的加密方式：SSL 与 TLS。

TLS 是“传输层安全”（Transportation Layer Security）的缩写。采用 TLS 的服务通常与不带 TLS 的同类服务使用*相同*的端口，因此支持 TLS 的 SMTP 服务器仍在 25 端口上监听连接，LDAP 服务器则在 389 端口上监听。

SSL 是“安全套接字层”（Secure Sockets Layer）的缩写，实现 SSL 的服务*不*与非 SSL 的同类服务监听同一端口。因此 SMTPS 监听 465 端口（而非 25），HTTPS 监听 443，LDAPS 监听 636。

SSL 与 TLS 使用不同端口，是因为 TLS 连接以明文开始，在发出 `STARTTLS` 指令后才切换为加密流量；而 SSL 连接从一开始就加密。除此之外，两者没有实质差别。

> **注意**
>
>我们将把 OpenLDAP 调整为使用 TLS，因为 SSL 已被视为过时。

通过 Ports 安装 OpenLDAP 之后，在 **/usr/local/etc/openldap/slapd.conf** 中写入以下配置参数即可启用 TLS：

```ini,label=ini
security ssf=128

TLSCertificateFile /path/to/your/cert.crt
TLSCertificateKeyFile /path/to/your/cert.key
TLSCACertificateFile /path/to/your/cacert.crt
```

其中 `ssf=128` 要求 OpenLDAP 对所有连接（包括查询与更新）使用 128 位加密。该参数可依据站点的安全需求设定，但很少需要降低强度，因为多数 LDAP 客户端库都支持强加密。

**cert.crt**、**cert.key** 与 **cacert.crt** 三个文件用于让客户端确认*你*就是合法的 LDAP 服务器。若你只想让服务器先跑起来，可以用 OpenSSL 生成自签名证书：

**示例 2. 生成 RSA 密钥**

```sh,label=sh
% openssl genrsa -out cert.key 1024
Generating RSA private key, 1024 bit long modulus
....................++++++
...++++++
e is 65537 (0x10001)

% openssl req -new -key cert.key -out cert.csr
```

此时系统会提示你输入若干值。你可以随意填写，但“Common Name”必须是 OpenLDAP 服务器的完全限定域名。在本文及示例中，该服务器为 *server.example.org*。这一项填错会导致客户端连接失败，足以让人十分沮丧，因此请务必严格按步骤操作。

最后需要对证书签名请求进行签名：

**示例 3. 自签证书**

```sh,label=sh
% openssl x509 -req -in cert.csr -days 365 -signkey cert.key -out cert.crt
Signature ok
subject=/C=AU/ST=Some-State/O=Internet Widgits Pty Ltd
Getting Private key
```

这将生成一个自签名证书，可用于 **slapd.conf** 中的相关指令，此时 **cert.crt** 与 **cacert.crt** 指向同一个文件。如果你打算使用多台 OpenLDAP 服务器（通过 `slurpd` 做复制），应参阅后文“用于 LDAP 的 OpenSSL 证书”一节，生成 CA 密钥并用它为各服务器的证书签名。

完成后，在 **/etc/rc.conf** 中加入以下内容：

```ini,label=ini
slapd_enable="YES"
```

然后执行 `/usr/local/etc/rc.d/slapd start`。这会启动 OpenLDAP。用下面的命令确认它正在监听 389 端口：

```sh,label=sh
% sockstat -4 -p 389
ldap     slapd      3261  7  tcp4   *:389                 *:*
```

#### 2.1.3. 配置客户端 {#_2-1-3-配置客户端}

为 OpenLDAP 库安装 [net/openldap26-client](https://cgit.freebsd.org/ports/tree/net/openldap26-client/) Port。客户端机器总是会用到 OpenLDAP 库，因为 [security/pam_ldap](https://cgit.freebsd.org/ports/tree/security/pam_ldap/) 与 [net/nss_ldap](https://cgit.freebsd.org/ports/tree/net/nss_ldap/) 支持的只有这一套库，至少目前如此。

OpenLDAP 库的配置文件是 **/usr/local/etc/openldap/ldap.conf**。编辑该文件，写入以下值：

```ini,label=ini
base dc=example,dc=org
uri ldap://server.example.org/
ssl start_tls
tls_cacert /path/to/your/cacert.crt
```

> **注意**
>
>客户端必须能够访问 **cacert.crt**，否则将无法建立连接。

> **注意**
>
>有两个文件都叫 **ldap.conf**。第一个是上述供 OpenLDAP 库使用的文件，规定如何与服务器通信。第二个是 **/usr/local/etc/ldap.conf**，供 `pam_ldap` 使用。

此时你应能在客户端上运行 `ldapsearch -Z`，其中 `-Z` 表示“使用 TLS”。若遇到错误，说明某处配置有误，最可能出在证书上。可用 [openssl(1)](https://man.freebsd.org/cgi/man.cgi?query=openssl&sektion=1&format=html) 的 `s_client` 与 `s_server` 确认证书配置正确、签名无误。

### 2.2. 数据库中的条目 {#_2-2-数据库中的条目}

对 LDAP 目录做身份验证，一般是以连接用户的身份尝试绑定到目录。做法是用所提供的用户名在目录上建立“简单”绑定。若存在 `uid` 等于该用户名的条目，且该条目的 `userPassword` 属性与所提供的密码相符，绑定便成功。

我们首先要做的是确定用户在目录中的位置。

数据库的基础条目是 `dc=example,dc=org`。多数客户端似乎默认期望用户位于 `ou=people,_base_` 之类的位置，因此这里也采用这一形式。但请记住，这是可以配置的。

于是 `people` 组织单位的 ldif 条目如下：

```ini,label=ini
dn: ou=people,dc=example,dc=org
objectClass: top
objectClass: organizationalUnit
ou: people
```

所有用户都将作为该组织单位的子条目创建。

还需要考虑用户归属的对象类。多数工具默认使用 `people`，若你只是想提供可用来做身份验证的条目，这已经够用。不过，如果你还打算把用户信息存放在 LDAP 数据库中，多半会想用 `inetOrgPerson`，它有许多有用的属性。无论用哪一种，都需要在 **slapd.conf** 中加载相应的 schema。

本示例使用 `person` 对象类。若你使用 `inetOrgPerson`，步骤基本相同，只是必须提供 `sn` 属性。

若要添加名为 `tuser` 的测试用户，ldif 如下：

```ini,label=ini
dn: uid=tuser,ou=people,dc=example,dc=org
objectClass: person
objectClass: posixAccount
objectClass: shadowAccount
objectClass: top
uidNumber: 10000
gidNumber: 10000
homeDirectory: /home/tuser
loginShell: /bin/csh
uid: tuser
cn: tuser
```

我把 LDAP 用户的 UID 从 10000 开始分配，以避免与系统账户冲突；这里你可以用任何数字，只要小于 65536。

我们还需要组条目。组条目和用户条目一样可配置，这里采用下面的默认写法：

```ini,label=ini
dn: ou=groups,dc=example,dc=org
objectClass: top
objectClass: organizationalUnit
ou: groups

dn: cn=tuser,ou=groups,dc=example,dc=org
objectClass: posixGroup
objectClass: top
gidNumber: 10000
cn: tuser
```

要把这些条目导入数据库，可以对包含这些内容的文件使用 `slapadd` 或 `ldapadd`。也可以改用 [sysutils/ldapvi](https://cgit.freebsd.org/ports/tree/sysutils/ldapvi/)。

客户端上的 `ldapsearch` 工具现在应能返回这些条目。若能返回，说明你的数据库已正确配置，可作为 LDAP 身份验证服务器使用。

## 3. 客户端配置 {#_3-客户端配置}

客户端应当已按前文“配置客户端”一节装好 OpenLDAP 库；不过若你要配置多台客户端，则需在每台机器上安装 [net/openldap26-client](https://cgit.freebsd.org/ports/tree/net/openldap26-client/)。

要针对 LDAP 服务器做身份验证，FreeBSD 需要安装两个 Port：[security/pam_ldap](https://cgit.freebsd.org/ports/tree/security/pam_ldap/) 与 [net/nss_ldap](https://cgit.freebsd.org/ports/tree/net/nss_ldap/)。

### 3.1. 认证 {#_3-1-认证}

[security/pam_ldap](https://cgit.freebsd.org/ports/tree/security/pam_ldap/) 通过 **/usr/local/etc/ldap.conf** 配置。

> **注意**
>
>该文件与 OpenLDAP 库函数所用的配置文件 **/usr/local/etc/openldap/ldap.conf** 是*不同的文件*；不过它接受许多相同的选项，实际上是后者的超集。本节的其余部分提到 **ldap.conf** 时，均指 **/usr/local/etc/ldap.conf**。

因此，需要把原先写在 **openldap/ldap.conf** 中的配置参数全部复制到新的 **ldap.conf** 中。完成之后，还要告诉 [security/pam_ldap](https://cgit.freebsd.org/ports/tree/security/pam_ldap/) 在目录服务器上查找什么。

我们用 `uid` 属性标识用户。要配置这一点（尽管它本就是默认值），在 **ldap.conf** 中设置 `pam_login_attribute` 指令：

**示例 4. 设置 `pam_login_attribute`**

```ini,label=ini
pam_login_attribute uid
```

设置之后，[security/pam_ldap](https://cgit.freebsd.org/ports/tree/security/pam_ldap/) 会在 `base` 之下的整个 LDAP 目录中搜索 `uid=_username_` 这一值。若找到一个且仅一个条目，它会尝试以该用户的身份、用所提供的密码进行绑定。绑定成功则允许访问，否则失败。

如果用户的 shell 不在 **/etc/shells** 中，该用户将无法登录。当 LDAP 服务器把用户的 shell 设为 Bash 时，这一点尤为重要。FreeBSD 的默认安装不包含 Bash。通过包或 Port 安装后，它位于 **/usr/local/bin/bash**。请确认服务器上该 shell 的路径设置正确：

```sh,label=sh
% getent passwd username
```

若输出最后一列显示 `/bin/bash`，有两种处理方式。其一是把 LDAP 服务器上的用户条目改为 **/usr/local/bin/bash**。其二是在 LDAP 客户端上创建符号链接，让 Bash 出现在正确的位置：

```sh,label=sh
# ln -s /usr/local/bin/bash /bin/bash
```

确保 **/etc/shells** 中同时包含 `/usr/local/bin/bash` 与 `/bin/bash` 两个条目。这样用户就能以 Bash 作为 shell 登录系统。

#### 3.1.1. PAM {#_3-1-1-pam}

PAM 是“可插拔认证模块”（Pluggable Authentication Modules）的缩写，FreeBSD 依靠它认证大多数会话。要让 FreeBSD 使用 LDAP 服务器，需要向相应的 PAM 文件添加一行。

若想通过 SSH 使用，通常相应的 PAM 文件是 **/etc/pam.d/sshd**（记得在 **/etc/ssh/sshd_config** 中设置相关选项，否则 SSH 不会使用 PAM）。

要使用 PAM 做身份验证，请添加这一行：

```ini,label=ini
auth  sufficient  /usr/local/lib/pam_ldap.so  no_warn
```

这一行在文件中的位置，以及第四列中出现哪些选项，共同决定认证机制的具体行为，详见 [pam(d)](https://man.freebsd.org/cgi/man.cgi?query=pam&sektion=d&format=html)。

完成这一配置后，你应能通过 LDAP 目录验证用户。PAM 会用你的凭据执行绑定，成功则通知 SSH 放行。

不过，让目录中的*每个*用户都能登录*每台*客户端机器并非好主意。按当前配置，用户只要有 LDAP 条目就能登录机器。好在有几种办法可以限制用户访问。

**ldap.conf** 支持 `pam_groupdn` 指令，凡是要连接到本机的账户都必须是此处指定组的成员。例如，若你在 **ldap.conf** 中写入

```ini,label=ini
pam_groupdn cn=servername,ou=accessgroups,dc=example,dc=org
```

那么只有该组成员才能登录。不过有几点需要注意。

该组的成员由一个或多个 `memberUid` 属性指定，且每个属性都必须写成员的完整可分辨名称（DN）。因此 `memberUid: someuser` 无效，必须写成：

```ini,label=ini
memberUid: uid=someuser,ou=people,dc=example,dc=org
```

此外，该指令不在 PAM 的身份验证阶段检查，而在账户管理阶段检查，因此 PAM 文件中还需要一行放在 `account` 之下。这反过来要求把*每个*用户都列入该组，而这未必是我们的本意。为避免拦住不在 LDAP 中的用户，应启用 `ignore_unknown_user` 属性。最后，还应设置 `ignore_authinfo_unavail` 选项，以免 LDAP 服务器不可用时所有机器都无法登录。

这样你的 **pam.d/sshd** 可能就变成下面这样：

**示例 5. pam.d/sshd 示例**

```ini,label=ini
auth            required        pam_nologin.so          no_warn
auth            sufficient      pam_opie.so             no_warn no_fake_prompts
auth            requisite       pam_opieaccess.so       no_warn allow_local
auth            sufficient      /usr/local/lib/pam_ldap.so      no_warn
auth            required        pam_unix.so             no_warn try_first_pass

account         required        pam_login_access.so
account         required        /usr/local/lib/pam_ldap.so      no_warn ignore_authinfo_unavail ignore_unknown_user
```

> **注意**
>
>由于这些行是专门加在 **pam.d/sshd** 中的，所以只对 SSH 会话生效，LDAP 用户无法在控制台登录。若要改变这一行为，请查看 **/etc/pam.d** 中的其他文件并相应修改。

### 3.2. 名称服务切换 {#_3-2-名称服务切换}

NSS 是把属性映射为名称的服务。举例来说，若某文件的属主是用户 `1001`，应用程序会向 NSS 查询 `1001` 的名称，得到的可能是 `bob`、`ted`，或者该用户实际的名称。

现在用户信息存放在 LDAP 中，我们需要告诉 NSS 在被查询时到那里查找。

[net/nss_ldap](https://cgit.freebsd.org/ports/tree/net/nss_ldap/) Port 就是做这件事的。它使用与 [security/pam_ldap](https://cgit.freebsd.org/ports/tree/security/pam_ldap/) 相同的配置文件，安装后无需额外参数。剩下的工作只是编辑 **/etc/nsswitch.conf**，以便用上目录服务。把下面几行：

```ini,label=ini
group: compat
passwd: compat
```

替换为

```ini,label=ini
group: files ldap
passwd: files ldap
```

这样就能在用户名与 UID 之间双向映射。

恭喜，你现在应当拥有可用的 LDAP 身份验证了。

### 3.3. 注意事项 {#_3-3-注意事项}

遗憾的是，截至本文写作时，FreeBSD 并不支持用 [passwd(1)](https://man.freebsd.org/cgi/man.cgi?query=passwd&sektion=1&format=html) 修改用户密码。因此多数管理员只能自行实现方案。下面给出几个示例。请注意，若你要自己编写修改密码的脚本，有若干安全问题需要了解；参见后文“密码存储”一节。

**示例 6. 用于修改密码的 Shell 脚本**

```sh,label=sh
#!/bin/sh

stty -echo
read -p "Old Password: " oldp; echo
read -p "New Password: " np1; echo
read -p "Retype New Password: " np2; echo
stty echo

if [ "$np1" != "$np2" ]; then
  echo "Passwords do not match."
  exit 1
fi

ldappasswd -D uid="$USER",ou=people,dc=example,dc=org \
  -w "$oldp" \
  -a "$oldp" \
  -s "$np1"
```

>**小心**
>
>这个脚本几乎不做错误检查，更要紧的是它对密码的存放方式相当随意。若你打算照此行事，至少应调整 `security.bsd.see_other_uids` 这个 sysctl 值：
>
>```sh
># sysctl security.bsd.see_other_uids=0
>```

更灵活（或许也更安全）的做法是编写自定义程序，甚至做一个 Web 界面。下面是一段可修改 LDAP 密码的 Ruby 库代码，命令行与 Web 上都有使用。

**示例 7. 用于修改密码的 Ruby 脚本**

```ruby,label=ruby
require 'ldap'
require 'base64'
require 'digest'
require 'password' # ruby-password

ldap_server = "ldap.example.org"
luser = "uid=#{ENV['USER']},ou=people,dc=example,dc=org"

# 获取新密码，校验后再据此生成加盐哈希
def get_password
  pwd1 = Password.get("New Password: ")
  pwd2 = Password.get("Retype New Password: ")

  raise if pwd1 != pwd2
  pwd1.check # 检查密码强度

  salt = rand.to_s.gsub(/0\./, '')
  pass = pwd1.to_s
  hash = "{SSHA}"+Base64.encode64(Digest::SHA1.digest("#{pass}#{salt}")+salt).chomp!
  return hash
end

oldp = Password.get("Old Password: ")
newp = get_password

# 直接替换即可。能够绑定成功，说明我们要么知道旧密码，
# 要么具有管理员权限。

replace = LDAP::Mod.new(LDAP::LDAP_MOD_REPLACE | LDAP::LDAP_MOD_BVALUES,
                        "userPassword",
                        [newp])

conn = LDAP::SSLConn.new(ldap_server, 389, true)
conn.set_option(LDAP::LDAP_OPT_PROTOCOL_VERSION, 3)
conn.bind(luser, oldp)
conn.modify(luser, [replace])
```

尽管无法保证没有安全漏洞（例如密码会留在内存中），这比简单的 `sh` 脚本更清爽，也更灵活。

## 4. 安全考量 {#_4-安全考量}

既然你的机器（可能还有其他服务）要在 LDAP 服务器上做身份验证，这台服务器所受的保护至少要达到普通服务器上 **/etc/master.passwd** 的水平，甚至更强，因为 LDAP 服务器一旦被破坏或攻破，所有客户端服务都会随之失效。

请记住，本节并不穷尽所有内容。你应持续审查自己的配置与流程，寻求改进。

### 4.1. 将属性设为只读 {#_4-1-将属性设为只读}

LDAP 中有若干属性应当只读。例如，若把这些属性留给用户自行写入，用户就可以把自己的 `uidNumber` 改成 `0`，从而取得 `root` 权限！

首先，`userPassword` 属性不应允许所有人读取。默认情况下，任何能连接到 LDAP 服务器的人都能读取该属性。要禁止这一点，在 **slapd.conf** 中写入：

**示例 8. 隐藏密码**

```ini,label=ini
access to dn.subtree="ou=people,dc=example,dc=org"
  attrs=userPassword
  by self write
  by anonymous auth
  by * none

access to *
  by self write
  by * read
```

这将禁止读取 `userPassword` 属性，但仍允许用户修改自己的密码。

此外，你还需要阻止用户修改自己的某些属性。默认情况下，用户可以修改任何属性（LDAP schema 自身禁止修改的除外），例如 `uidNumber`。要堵上这个漏洞，可把上面的配置改为：

**示例 9. 只读属性**

```ini,label=ini
access to dn.subtree="ou=people,dc=example,dc=org"
  attrs=userPassword
  by self write
  by anonymous auth
  by * none

access to attrs=homeDirectory,uidNumber,gidNumber
  by * read

access to *
  by self write
  by * read
```

这样用户就无法冒充其他用户。

### 4.2. `root` 账户的定义 {#_4-2-root-账户的定义}

LDAP 服务的 `root` 或管理账户常常直接定义在配置文件中。以 OpenLDAP 为例，它支持这种做法，也确实可用，但一旦 **slapd.conf** 失守，就会带来麻烦。也许更好的做法是只用它把你引导进 LDAP，随后在 LDAP 中另行定义 `root` 账户。

更好的做法是定义权限受限的账户，完全不设 `root` 账户。例如，把能够添加或删除用户账户的用户加入某个组，但他们自己不能更改该组的成员。这样的安全策略有助于减轻密码泄露带来的影响。

#### 4.2.1. 创建管理组 {#_4-2-1-创建管理组}

假设你希望 IT 部门能为用户更改主目录，但不希望他们所有人都能添加或删除用户。做法是为这些管理员添加一个组：

**示例 10. 创建管理组**

```ini,label=ini
dn: cn=homemanagement,dc=example,dc=org
objectClass: top
objectClass: posixGroup
cn: homemanagement
gidNumber: 121 # posixGroup 必需
memberUid: uid=tuser,ou=people,dc=example,dc=org
memberUid: uid=user2,ou=people,dc=example,dc=org
```

然后修改 **slapd.conf** 中的权限属性：

**示例 11. 主目录管理组的 ACL**

```ini,label=ini
access to dn.subtree="ou=people,dc=example,dc=org"
  attr=homeDirectory
  by dn="cn=homemanagement,dc=example,dc=org"
  dnattr=memberUid write
```

现在 `tuser` 与 `user2` 就可以更改其他用户的主目录了。

在这个例子中，我们把一部分管理权限授予特定用户，而不给他们其他方面的权限。其设想是：最终没有任何单个用户账户拥有 `root` 账户那样的权限，但 `root` 原本拥有的每一项权限都至少有一个用户具备。这样 `root` 账户就不再必要，可以移除。

### 4.3. 密码存储 {#_4-3-密码存储}

默认情况下，OpenLDAP 存储 `userPassword` 属性的值与其他数据无异：明文存储。多数时候它会做 base64 编码，这点保护仅够让诚实的管理员看不到你的密码，此外几乎起不到作用。

因此，最好用更安全的格式存储密码，例如 SSHA（加盐 SHA）。这由你修改用户密码时所用的程序负责完成。

## 附录 A：有用工具 {#附录-a-有用工具}

还有几个程序可能派得上用场，尤其是在用户很多、又不想事事手动配置的时候。

[security/pam_mkhomedir](https://cgit.freebsd.org/ports/tree/security/pam_mkhomedir/) 是一个总是“成功”的 PAM 模块，其用途是为没有主目录的用户创建主目录。若你有几十台客户端服务器、数以百计的用户，用它并准备好骨架目录，要比逐个准备主目录轻松得多。

[sysutils/ldapvi](https://cgit.freebsd.org/ports/tree/sysutils/ldapvi/) 是个很好用的工具，可用类似 LDIF 的语法编辑 LDAP 中的值。目录（或目录的某一部分）会在 `EDITOR` 环境变量指定的编辑器中呈现。这样无需编写自定义工具，就能方便地在目录中做大规模改动。

[security/openssh-portable](https://cgit.freebsd.org/ports/tree/security/openssh-portable/) 能联系 LDAP 服务器来验证 SSH 密钥。若你有很多服务器，又不想把公钥复制到每一台上，这个特性非常合用。

## 附录 B：用于 LDAP 的 OpenSSL 证书 {#附录-b-用于-ldap-的-openssl-证书}

如果你托管两台或更多 LDAP 服务器，多半不会想用自签名证书，因为每台客户端都要为每个证书单独配置。虽然可行，但远不如自建证书颁发机构（CA）并用它给各服务器的证书签名来得简单。

下面直接给出步骤，几乎不解释其中缘由；进一步说明可参阅 [openssl(1)](https://man.freebsd.org/cgi/man.cgi?query=openssl&sektion=1&format=html) 及相关文档。

要创建证书颁发机构，只需要一份自签名证书和对应的密钥。步骤同样是：

**示例 12. 创建证书**

```sh,label=sh
% openssl genrsa -out root.key 1024
% openssl req -new -key root.key -out root.csr
% openssl x509 -req -days 1024 -in root.csr -signkey root.key -out root.crt
```

这就是你的根 CA 密钥与证书。你大概会想给密钥加密，并存放在阴凉干燥处；任何拿到它的人都能冒充你的某台 LDAP 服务器。

接下来，用上面头两步生成密钥 **ldap-server-one.key** 与证书签名请求 **ldap-server-one.csr**。用 **root.key** 对该签名请求签名之后，就能在 LDAP 服务器上使用 `ldap-server-one.*` 了。

> **注意**
>
>生成证书签名请求时，别忘了把“common name”属性填成完全限定域名；否则客户端会拒绝与你的连接，而且这种问题很难排查。

要对密钥签名，请使用 `-CA` 与 `-CAkey`，而非 `-signkey`：

**示例 13. 以证书颁发机构身份签名**

```sh,label=sh
% openssl x509 -req -days 1024 \
-in ldap-server-one.csr -CA root.crt -CAkey root.key \
-out ldap-server-one.crt
```

生成的文件就是可用于 LDAP 服务器的证书。

最后，要让客户端信任你的所有服务器，请把 **root.crt**（是*证书*，不是密钥！）分发给每台客户端，并在 **ldap.conf** 的 `TLSCACertificateFile` 指令中指定它。
