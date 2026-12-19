+++
title = "MariaDB"
template = "page.html"
weight = 28
date = 2026-07-03T20:11:33+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/database-services/mariadb.md"
nav_key = "openbsd/networking-and-daemons/services/database-services/mariadb"
edit_path = "networking-and-daemons/services/database-services/mariadb.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "数据库", path = "@/openbsd/networking-and-daemons/services/database-services/_index.md" }
next = { title = "PostgreSQL", path = "@/openbsd/networking-and-daemons/services/database-services/postgresql.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "MariaDB\nMariaDB { mariadb} 概述 { 概述} MariaDB 是开源关系型数据库系统，可作为 MySQL 的直接替代。Web 应用、脚本与服务可用它存储和访问结构化数据。MariaDB 提供 SQL 访问表格数据、用户权限管理、复制功能，并满足 ACID 合规要求。 MariaDB 可通过 OpenBSD 的 ports 与软件包系统获取 ，是部署 MySQL 兼容服务器的推荐方式。 为何不收录 MySQL { 为何不收录 mysql} OpenBSD 的 ports 树中 未收录 Oracle MySQL ，原因在于许可证限制、可移植性不足以及维护成本高。Oracle MySQL 依赖的构建工具与库要么与 OpenBSD 策略不兼容，要么不被接受。 MariaDB 是 MySQL 的社区维护分支，保持了可移植性、开放性，且无许可证负担。因此 OpenBSD 上支持的 MySQL 兼容方案就是 MariaDB。 OpenBSD 的软件包系统 不支持 Percona Server 与 Oracle 提供的 MySQL。 安装 { 安装} 通过软件包安装 MariaDB： 此命令会安装服务器守护进程、 与 等工具，以及默认配置文件。 安装的版本通常为较新的稳定发行版（如 10.6 或更高）。 配置 { 配置} MariaDB 使用的配置文件位于： 最小化配置示例： 创建并初始\nMariaDB {#mariadb}\n概述 {#概述}\n为何不收录 MySQL {#为何不收录-mysql}\n安装 {#安装}\npkg_add mariadb-server\n配置 {#配置}\nmariadb-install-db\n启用服务 {#启用服务}\nrcctl enable mysqld\nrcctl start mysqld\nmysql -u root\nrcctl stop mysqld\n加固安装 {#加固安装}\nmariadb-secure-installation\nrcctl restart mysqld\nmysql -u root -p\n用户与数据库管理 {#用户与数据库管理}\n启用远程访问（可选） {#启用远程访问-可选}\nTLS 支持（可选） {#tls-支持-可选}\nmkdir -p /etc/ssl/mariadb\nopenssl req -x509 -newkey rsa:4096 -keyout /etc/ssl/mariadb/server.key \\\nrcctl restart mysqld\n日志与诊断 {#日志与诊断}\ntail -f /var/mysql/mysql.err\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# MariaDB {#mariadb}

## 概述 {#概述}

**MariaDB** 是开源关系型数据库系统，可作为 MySQL 的直接替代。Web 应用、脚本与服务可用它存储和访问结构化数据。MariaDB 提供 SQL 访问表格数据、用户权限管理、复制功能，并满足 ACID 合规要求。

MariaDB **可通过 OpenBSD 的 ports 与软件包系统获取**，是部署 MySQL 兼容服务器的推荐方式。

### 为何不收录 MySQL {#为何不收录-mysql}

OpenBSD 的 ports 树中**未收录 Oracle MySQL**，原因在于许可证限制、可移植性不足以及维护成本高。Oracle MySQL 依赖的构建工具与库要么与 OpenBSD 策略不兼容，要么不被接受。

MariaDB 是 MySQL 的社区维护分支，保持了可移植性、开放性，且无许可证负担。因此 OpenBSD 上支持的 MySQL 兼容方案就是 MariaDB。

OpenBSD 的软件包系统**不支持** Percona Server 与 Oracle 提供的 MySQL。

## 安装 {#安装}

通过软件包安装 MariaDB：

```sh,label=sh
# pkg_add mariadb-server
```

此命令会安装服务器守护进程、`mysql` 与 `mysqldump` 等工具，以及默认配置文件。

安装的版本通常为较新的稳定发行版（如 10.6 或更高）。

## 配置 {#配置}

MariaDB 使用的配置文件位于：

```text,label=text
/etc/my.cnf
```

最小化配置示例：

```ini,label=ini
[mysqld]
datadir=/var/mysql
socket=/var/mysql/mysql.sock
user=_mysql
bind-address=127.0.0.1

[client]
socket=/var/mysql/mysql.sock
```

创建并初始化数据目录：

```sh,label=sh
# mariadb-install-db
```

此命令会在 **/var/mysql** 下创建系统数据库、设置权限，并填充初始 schema。

## 启用服务 {#启用服务}

启用并启动守护进程：

```sh,label=sh
# rcctl enable mysqld
# rcctl start mysqld
```

现在可以使用 `mysql` 客户端连接：

```sh,label=sh
# mysql -u root
```

停止服务器：

```sh,label=sh
# rcctl stop mysqld
```

## 加固安装 {#加固安装}

MariaDB 默认不对 `root@localhost` 强制认证。要限制访问：

1. 运行安全脚本：

```sh,label=sh
# mariadb-secure-installation
```

该脚本支持：

- 为 `root@localhost` 设置密码
- 删除匿名用户
- 禁止 root 远程登录
- 删除 test 数据库

2. 重启服务：

```sh,label=sh
# rcctl restart mysqld
```

3. 测试登录：

```sh,label=sh
# mysql -u root -p
```

## 用户与数据库管理 {#用户与数据库管理}

创建新数据库：

```sql,label=sql
CREATE DATABASE appdb;
```

创建用户并授予权限：

```sql,label=sql
CREATE USER 'appuser'@'localhost' IDENTIFIED BY 'secretpass';
GRANT ALL PRIVILEGES ON appdb.* TO 'appuser'@'localhost';
FLUSH PRIVILEGES;
```

列出现有数据库：

```sql,label=sql
SHOW DATABASES;
```

连接到指定数据库：

```sh,label=sh
$ mysql -u appuser -p appdb
```

## 启用远程访问（可选） {#启用远程访问-可选}

要允许远程 TCP 访问，修改 **/etc/my.cnf**：

```ini,label=ini
[mysqld]
bind-address=0.0.0.0
```

然后用 `GRANT` 授权访问：

```sql,label=sql
GRANT ALL ON appdb.* TO 'appuser'@'192.0.2.10' IDENTIFIED BY 'secretpass';
```

用 `pf(4)` 限制 3306 端口：

```pf,label=pf
pass in on $int_if proto tcp from 192.0.2.0/24 to port 3306
```

## TLS 支持（可选） {#tls-支持-可选}

要启用加密的客户端连接：

1. 生成服务器证书与密钥：

```sh,label=sh
# mkdir -p /etc/ssl/mariadb
# openssl req -x509 -newkey rsa:4096 -keyout /etc/ssl/mariadb/server.key \
  -out /etc/ssl/mariadb/server.crt -days 365 -nodes
```

2. 在 **/etc/my.cnf** 中添加：

```ini,label=ini
[mysqld]
ssl-ca=/etc/ssl/mariadb/server.crt
ssl-cert=/etc/ssl/mariadb/server.crt
ssl-key=/etc/ssl/mariadb/server.key
```

3. 重启守护进程：

```sh,label=sh
# rcctl restart mysqld
```

4. 从客户端测试：

```sh,label=sh
$ mysql --ssl -u appuser -p
```

## 日志与诊断 {#日志与诊断}

MariaDB 默认将日志写入 **/var/mysql/**：

- **mysql.err**：启动与运行时错误
- **mysqld.log**：常规查询与慢查询（若启用）

查看日志：

```sh,label=sh
# tail -f /var/mysql/mysql.err
```

查询服务器状态：

```sql,label=sql
SHOW STATUS;
SHOW VARIABLES;
```
