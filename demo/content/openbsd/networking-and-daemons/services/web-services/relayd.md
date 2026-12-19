+++
title = "relayd"
template = "page.html"
weight = 62
date = 2026-07-03T20:11:33+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/openbsdhandbook/edit/main/networking-and-daemons/services/web-services/relayd.md"
nav_key = "openbsd/networking-and-daemons/services/web-services/relayd"
edit_path = "networking-and-daemons/services/web-services/relayd.md"
updated = "2026-07-03T20:11:33+08:00"
prev = { title = "httpd", path = "@/openbsd/networking-and-daemons/services/web-services/httpd.md" }
next = { title = "日志", path = "@/openbsd/networking-and-daemons/services/logging-services/_index.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "relayd\nrelayd { relayd} 概述 { 概述} relayd(8) 是 OpenBSD 原生的应用层代理与过滤守护进程。它支持： 反向代理（HTTP/HTTPS） TLS 终止，可选再次加密 带主动健康检查的 HTTP/HTTPS 负载均衡 七层过滤、头部改写与重定向 relayd 包含于 OpenBSD 基本系统，与 和 紧密集成，通过 /etc/relayd.conf 配置。 需要安全地对外提供 HTTP 或 HTTPS 服务、在应用层过滤流量、或将请求分发到多个后端时，可使用 relayd。 常见用例 { 常见用例} 终止 TLS，并将 HTTP 转发到本地后端 过滤并将入站 HTTPS 转发到多台应用服务器 将 FastCGI 流量负载均衡到 PHP FPM 套接字 以独立域名与 TLS 密钥实现虚拟主机 基本 TLS 终止反向代理 { 基本 tls 终止反向代理} relayd 最常见的用例是接收 TLS 连接，再以未加密方式转发到后端。 示例：面向本地 httpd(8) 的 TLS 前端 { 示例 面向本地 httpd 8 的 tls 前端} 后端上，httpd(8) 应在 localhost 端口 8080 监听： 启动两个服务： 在 pf.conf 中放行端口 443： 带负载均衡的后端池 { 带负载均衡的后端池} relayd 可使用 table 将流量分发到\nrelayd {#relayd}\n概述 {#概述}\n常见用例 {#常见用例}\n基本 TLS 终止反向代理 {#基本-tls-终止反向代理}\n示例：面向本地 httpd(8) 的 TLS 前端 {#示例-面向本地-httpd-8-的-tls-前端}\nrcctl enable relayd httpd\nrcctl start relayd httpd\n带负载均衡的后端池 {#带负载均衡的后端池}\nrelayctl show hosts\n将 HTTP 重定向到 HTTPS {#将-http-重定向到-https}\n配合 FastCGI 使用 relayd {#配合-fastcgi-使用-relayd}\n日志与监控 {#日志与监控}\ntail -f /var/log/daemon\nrelayctl show sessions\nrelayctl show hosts\nrelayctl statistics\nrcctl reload relayd\n安全注意事项 {#安全注意事项}\npf.conf 规则示例 {#pf-conf-规则示例}\n服务管理 {#服务管理}\nrcctl enable relayd\nrcctl start relayd\nrcctl check relayd\nrelayd -n -f /etc/relayd.conf\nrcctl reload relayd\nOpenBSD 手册\n目录\n第一部分 安装与配置\n引言\n安装 OpenBSD\nX Window System\n网络\n系统配置\nOpenBSD 基础\n软件管理：软件包与 Ports\n第二部分 日常操作\n图形环境\n多媒体\n打印\nLinux 兼容性\nWindows 兼容性\n游戏\n第三部分 系统管理\n安全\n虚拟化"
+++
# relayd {#relayd}

## 概述 {#概述}

**relayd(8)** 是 OpenBSD 原生的应用层代理与过滤守护进程。它支持：

- 反向代理（HTTP/HTTPS）
- TLS 终止，可选再次加密
- 带主动健康检查的 HTTP/HTTPS 负载均衡
- 七层过滤、头部改写与重定向

relayd 包含于 OpenBSD 基本系统，与 `pf(4)` 和 `httpd(8)` 紧密集成，通过 **/etc/relayd.conf** 配置。

需要安全地对外提供 HTTP 或 HTTPS 服务、在应用层过滤流量、或将请求分发到多个后端时，可使用 relayd。

## 常见用例 {#常见用例}

- 终止 TLS，并将 HTTP 转发到本地后端
- 过滤并将入站 HTTPS 转发到多台应用服务器
- 将 FastCGI 流量负载均衡到 PHP-FPM 套接字
- 以独立域名与 TLS 密钥实现虚拟主机

## 基本 TLS 终止反向代理 {#基本-tls-终止反向代理}

relayd 最常见的用例是接收 TLS 连接，再以未加密方式转发到后端。

### 示例：面向本地 httpd(8) 的 TLS 前端 {#示例-面向本地-httpd-8-的-tls-前端}

```
relay "tlsproxy" {
    listen on egress port 443 tls
        tls certificate "/etc/ssl/example.org.fullchain.pem"
        tls key "/etc/ssl/private/example.org.key"

    forward to 127.0.0.1 port 8080
}
```

后端上，httpd(8) 应在 localhost 端口 8080 监听：

```
server "example.org" {
    listen on 127.0.0.1 port 8080
    root "/htdocs/example"
}
```

启动两个服务：

```sh,label=sh
# rcctl enable relayd httpd
# rcctl start relayd httpd
```

在 **pf.conf** 中放行端口 443：

```pf,label=pf
pass in on egress proto tcp to port 443
```

## 带负载均衡的后端池 {#带负载均衡的后端池}

relayd 可使用 **table** 将流量分发到多个后端主机：

```pf,label=pf
table <webservers> { 192.0.2.10, 192.0.2.11, 192.0.2.12 }

relay "cluster" {
    listen on egress port 80
    forward to <webservers> port 80
}
```

默认通过 TCP 连接检查监控后端。

使用 HTTP 健康检查：

```pf,label=pf
table <webservers> {
    192.0.2.10 check http "/" code 200
    192.0.2.11 check http "/status" code 200
}
```

查看实时状态：

```sh,label=sh
# relayctl show hosts
```

## 将 HTTP 重定向到 HTTPS {#将-http-重定向到-https}

relayd 支持内联 HTTP 重定向：

```
relay "http-redirect" {
    listen on egress port 80
    protocol "redirect"
}

protocol "redirect" {
    match request path "*" forward to "https://example.org"
}
```

该配置在端口 80 监听，并将所有 HTTP 流量重定向到 HTTPS。

## 配合 FastCGI 使用 relayd {#配合-fastcgi-使用-relayd}

要通过 httpd(8) 提供 FastCGI 后端（例如 PHP-FPM），relayd 可将请求转发到 Unix 套接字：

```pf,label=pf
table <phpfpm> { socket "/run/php-fpm.sock" }

relay "fcgi" {
    listen on 127.0.0.1 port 9000
    forward to <phpfpm>
}
```

在 **httpd.conf** 中：

```
server "site" {
    listen on egress port 80
    root "/htdocs/site"
    location "*.php" {
        fastcgi socket "127.0.0.1" port 9000
    }
}
```

注：多数情况下，httpd(8) 可不经 relayd 直接连接到套接字。

## 日志与监控 {#日志与监控}

在 **/etc/relayd.conf** 中启用日志：

```
log updates
log state
```

通过 syslog 跟踪日志：

```sh,label=sh
# tail -f /var/log/daemon
```

查询运行时状态：

```sh,label=sh
# relayctl show sessions
# relayctl show hosts
# relayctl statistics
```

不停机重载配置：

```sh,label=sh
# rcctl reload relayd
```

## 安全注意事项 {#安全注意事项}

- relayd 以 `_relayd` 用户运行，不 chroot
- TLS 私钥须对 `_relayd` 可读，通常权限为 640、属主 `root:_relayd`
- 确保仅预期 IP 可访问 TLS 端口
- 配合 `pf(4)` 实现完整流量过滤

## pf.conf 规则示例 {#pf-conf-规则示例}

```pf,label=pf
block in all
pass in on egress proto tcp from any to (self) port 443
pass in on egress proto tcp from any to (self) port 80
```

仅限内部访问的中继可使用回环或 RFC1918 地址绑定。

## 服务管理 {#服务管理}

开机启用并通过 `rcctl` 管理：

```sh,label=sh
# rcctl enable relayd
# rcctl start relayd
# rcctl check relayd
```

检查语法错误：

```sh,label=sh
# relayd -n -f /etc/relayd.conf
```

重载配置：

```sh,label=sh
# rcctl reload relayd
```
