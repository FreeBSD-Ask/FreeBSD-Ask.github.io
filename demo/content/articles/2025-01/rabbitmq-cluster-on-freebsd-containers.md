+++
title = "在 FreeBSD 容器上运行 RabbitMQ 集群"
template = "page.html"
weight = 20
date = 2026-12-18T00:41:12+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/rabbitmq-cluster-on-freebsd-containers.md"
nav_key = "articles/2025-01/rabbitmq-cluster-on-freebsd-containers"
edit_path = "2025-01/rabbitmq-cluster-on-freebsd-containers.md"
updated = "2026-12-18T00:41:12+08:00"
prev = { title = "FreeBSD 企业级 1 PB 存储", path = "@/articles/2025-01/freebsd-enterprise-1-pb-storage.md" }
next = { title = "修复 FreeBSD 上的依赖", path = "@/articles/2025-01/fix-broken-dependency-on-freebsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "在 FreeBSD 容器上运行 RabbitMQ 集群\n在 FreeBSD 容器上运行 RabbitMQ 集群 { 在 freebsd 容器上运行 rabbitmq 集群} RabbitMQ Cluster on FreeBSD Containers 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗 2019/06 我很喜欢那种小而简单的专用方案：只专心做好一件事，而且做得很好——也许是因为我太喜欢 UNIX 了。Minio 对象存储就是一个好例子：它实现了 S3 协议，支持分布式集群和纠删码，内置 Web 界面，还有许多其他特性。我曾在《Distributed Object Storage with Minio on FreeBSD》一文中介绍过。 RabbitMQ 是又一个这样的例子——它大概是目前最流行的 AMQP 协议实现——同样带有小巧精致的 Web 界面。区别就在于强大程度。Minio 的 Web 界面非常基础、面向用户，大多数管理和配置任务还得靠命令行完成。它允许在界面上创建/删除 buckets，也能上传/下载文件。RabbitMQ 的 Web 界面则完善得多：一旦启用，你不再需要命令行，所有事情都能在界面上完成。 与 ActiveMQ、Apache Kafka 等其他消息系统相比，从 Google Trends 的趋势看，RabbitMQ 非常流行。 今天我想向你演示一套 RabbitMQ 消息系统：在 FreeBSD 容器上搭\n在 FreeBSD 容器上运行 RabbitMQ 集群 {#在-freebsd-容器上运行-rabbitmq-集群}\nJail 配置 {#jail-配置}\njls\n安装 RabbitMQ {#安装-rabbitmq}\n配置 RabbitMQ {#配置-rabbitmq}\nrabbitmq\nrabbitmq_enable=\"NO\"\n(default: \"\")\nRabbitMQ 插件 {#rabbitmq-插件}\nRabbitMQ 管理用户 {#rabbitmq-管理用户}\nRabbitMQ 集群设置 {#rabbitmq-集群设置}\nRabbitMQ 高可用策略 {#rabbitmq-高可用策略}\n发送消息到队列 {#发送消息到队列}\n安装 Go 语言 {#安装-go-语言}\nGO SHELL SETUP\n简单基准测试 {#简单基准测试}\n高可用性测试 {#高可用性测试}\n更新 1 – 本月 RabbitMQ 动态 {#更新-1-–-本月-rabbitmq-动态}\n更新 2 – 降低 RabbitMQ CPU 使用率 {#更新-2-–-降低-rabbitmq-cpu-使用率}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 在 FreeBSD 容器上运行 RabbitMQ 集群 {#在-freebsd-容器上运行-rabbitmq-集群}

- [RabbitMQ Cluster on FreeBSD Containers](https://vermaden.wordpress.com/2019/06/05/rabbitmq-cluster-on-freebsd-containers/)
- 作者：𝚟𝚎𝚛𝚖𝚊𝚍𝚎𝚗
- 2019/06

我很喜欢那种小而简单的专用方案：只专心做好一件事，而且做得很好——也许是因为我太喜欢 UNIX 了。Minio 对象存储就是一个好例子：它实现了 S3 协议，支持分布式集群和纠删码，内置 Web 界面，还有许多其他特性。我曾在[《Distributed Object Storage with Minio on FreeBSD》](https://vermaden.wordpress.com/2018/04/16/distributed-object-storage-with-minio-on-freebsd/)一文中介绍过。

RabbitMQ 是又一个这样的例子——它大概是目前最流行的 AMQP 协议实现——同样带有小巧精致的 Web 界面。区别就在于强大程度。Minio 的 Web 界面非常基础、面向用户，大多数管理和配置任务还得靠命令行完成。它允许在界面上创建/删除 buckets，也能上传/下载文件。RabbitMQ 的 Web 界面则完善得多：一旦启用，你不再需要命令行，所有事情都能在界面上完成。

![rabbitmq-logo.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/rabbitmq-logo-1.png?w=960)

与 ActiveMQ、Apache Kafka 等其他消息系统相比，从 Google Trends 的趋势看，RabbitMQ 非常流行。

![rabbitmq-trends.jpg](https://vermaden.wordpress.com/wp-content/uploads/2019/06/rabbitmq-trends.jpg?w=960)

今天我想向你演示一套 RabbitMQ 消息系统：在 FreeBSD 容器上搭建带镜像队列、冗余度相当高的集群。

在 FreeBSD 支持的各种虚拟化方案中（VirtualBox / Bhyve / QEMU / Jail / Docker），我选择了轻量的 FreeBSD 容器方案——Jail 🙂

图例还是老样子。

在 **host** 系统上以 **root** 用户执行的命令：

```
host # command
```

在 **host** 系统上以 **普通用户** 执行的命令：

```
host % command
```

在 **rabbitX** Jail 中执行的命令：

```
rabbitX # command
```

## Jail 配置 {#jail-配置}

首先，为本次部署创建基础 Jail。host 系统和这些 *Jail 容器* 都使用 FreeBSD 11.2-RELEASE。


```sh,label=sh
host # mkdir -p /jail/BASE
host # fetch -o /jail/BASE/11.2-RELEASE.base.txz http://ftp.freebsd.org/pub/FreeBSD/releases/amd64/12.1-RELEASE/base.txz
host # for I in 1 2; do echo ${I}; mkdir -p /jail/rabbit${I}; tar --unlink -xpJf /jail/BASE/11.2-RELEASE.base.txz -C /jail/rabbit${I}; done
1
2
host #
```

现在我们有了 2 个干净的空 Jail。

接下来把这些 Jail 的配置写进 **`/etc/jail.conf`**。

我用笔记本做 Jail 的宿主机，所以这些 Jail 使用无线网卡 **`wlan0`** 和 **`192.168.43.10X`** 这组地址。另外还加了 **`10.0.0.10X`** 网段，主要是为了写本文时操作方便。

```sh,label=sh
host # for I in 1 2
do
  cat >> /etc/jail.conf << __EOF
rabbit${I} {
  host.hostname = rabbit${I}.local;
  ip4.addr += 192.168.43.10${I};
  ip4.addr += 10.0.0.10${I};
  interface = wlan0;
  path = /jail/rabbit${I};
  exec.start = "/bin/sh /etc/rc";
  exec.stop = "/bin/sh /etc/rc.shutdown";
  exec.clean;
  mount.devfs;
  allow.raw_sockets;
}

__EOF
done
host #
```

配置完成后，**/etc/jail.conf** 的样子如下。

```ini,label=ini
host # cat /etc/jail.conf
rabbit1 {
  host.hostname = rabbit1.local;
  ip4.addr += 192.168.43.101;
  ip4.addr += 10.0.0.101;
  interface = wlan0;
  path = /jail/rabbit1;
  exec.start = "/bin/sh /etc/rc";
  exec.stop = "/bin/sh /etc/rc.shutdown";
  exec.clean;
  mount.devfs;
  allow.raw_sockets;
}

rabbit2 {
  host.hostname = rabbit2.local;
  ip4.addr += 192.168.43.102;
  ip4.addr += 10.0.0.102;
  interface = wlan0;
  path = /jail/rabbit2;
  exec.start = "/bin/sh /etc/rc";
  exec.stop = "/bin/sh /etc/rc.shutdown";
  exec.clean;
  mount.devfs;
  allow.raw_sockets;
}
```

现在我们可以启动这些 Jail 了。

```sh,label=sh
host # for I in 1 2; do service jail onestart rabbit${I}; done
Starting jails: rabbit1.
Starting jails: rabbit2.
```

Jail 运行正常。


```sh,label=sh
# jls
   JID  IP Address      Hostname                      Path
     1  192.168.43.101  rabbit1.local                 /jail/rabbit1
     2  192.168.43.102  rabbit2.local                 /jail/rabbit2
```

接下来给这些 Jail 配置 DNS 服务器，让它们能上网。


```sh,label=sh
host # for I in 1 2; do cat /jail/rabbit${I}/etc/resolv.conf; done
nameserver 1.1.1.1
nameserver 1.1.1.1
```

现在把软件包源从 **“quarterly”** 切换到 **“latest”**。

```sh,label=sh
host # for I in 1 2; do sed -i '' s/quarterly/latest/g /jail/rabbit${I}/etc/pkg/FreeBSD.conf; done

host # for I in 1 2; do grep latest /jail/rabbit${I}/etc/pkg/FreeBSD.conf; done
  url: "pkg+http://pkg.FreeBSD.org/${ABI}/latest",
  url: "pkg+http://pkg.FreeBSD.org/${ABI}/latest",
```

## 安装 RabbitMQ {#安装-rabbitmq}

现在可以安装 RabbitMQ 软件包了。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} env ASSUME_ALWAYS_YES=yes pkg install -y rabbitmq; echo; done
Bootstrapping pkg from pkg+http://pkg.FreeBSD.org/FreeBSD:11:amd64/latest, please wait...
Verifying signature with trusted certificate pkg.freebsd.org.2013102301... done
[rabbit1.local] Installing pkg-1.10.5_5...
[rabbit1.local] Extracting pkg-1.10.5_5: 100%
Updating FreeBSD repository catalogue...
pkg: Repository FreeBSD load error: access repo file(/var/db/pkg/repo-FreeBSD.sqlite) failed: No such file or directory
[rabbit1.local] Fetching meta.txz: 100%    944 B   0.9kB/s    00:01    
[rabbit1.local] Fetching packagesite.txz: 100%    6 MiB 745.4kB/s    00:09    
Processing entries: 100%
FreeBSD repository update completed. 32114 packages processed.
All repositories are up to date.
Updating database digests format: 100%
The following 2 package(s) will be affected (of 0 checked):

New packages to be INSTALLED:
        rabbitmq: 3.7.15
        erlang-runtime19: 21.3.8.2

Number of packages to be installed: 2

The process will require 104 MiB more space.
41 MiB to be downloaded.
[rabbit1.local] [1/2] Fetching rabbitmq-3.7.15.txz: 100%    9 MiB 762.2kB/s    00:12    
[rabbit1.local] [2/2] Fetching erlang-runtime19-21.3.8.2.txz: 100%   33 MiB 978.8kB/s    00:35    
Checking integrity... done (0 conflicting)
[rabbit1.local] [1/2] Installing erlang-runtime19-21.3.8.2...
[rabbit1.local] [1/2] Extracting erlang-runtime19-21.3.8.2: 100%
[rabbit1.local] [2/2] Installing rabbitmq-3.7.15...
===> Creating groups.
Creating group 'rabbitmq' with gid '135'.
===> Creating users
Creating user 'rabbitmq' with uid '135'.
[rabbit1.local] [2/2] Extracting rabbitmq-3.7.15: 100%
Message from erlang-runtime19-21.3.8.2:

===========================================================================

To use this runtime port for development or testing, just prepend
its binary path ("/usr/local/lib/erlang19/bin") to your PATH variable.

===========================================================================

(...)

// 对于另一个 rabbit2 Jail，同样执行相同的操作。 //
```

我们来验证 RabbitMQ 软件包是否安装成功。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} which rabbitmqctl; done
/usr/local/sbin/rabbitmqctl
/usr/local/sbin/rabbitmqctl
```

## 配置 RabbitMQ {#配置-rabbitmq}

接下来配置这些 Jail 里的 **/etc/hosts** 文件。

```sh,label=sh
host # for I in 1 2; do cat >> /jail/rabbit${I}/etc/hosts << __EOF
192.168.43.101 rabbit1
192.168.43.102 rabbit2

__EOF
done
```

……再快速验证一下。

```sh,label=sh
host # cat /jail/rabbit?/etc/hosts | grep 192.168.43 | sort -n | uniq -c
2 192.168.43.101 rabbit1
2 192.168.43.102 rabbit2
```

RabbitMQ 软件包已经装好，现在需要启用并启动服务。

```sh,label=sh
host # jexec rabbit1 /usr/local/etc/rc.d/rabbitmq rcvar
# rabbitmq
#
rabbitmq_enable="NO"
#   (default: "")
```

可以看到，需要在每个 Jail 的 **/etc/rc.conf** 中设置 **rabbitmq_enable=YES**。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} sysrc rabbitmq_enable=YES; done
rabbitmq_enable:  -> YES
rabbitmq_enable:  -> YES
```

现在我们可以在 Jail 中启动 RabbitMQ 了。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} service rabbitmq start; done
Starting rabbitmq.
Starting rabbitmq.
```

现在有四个 RabbitMQ 实例在运行了。

默认启用的插件列表：无。

## RabbitMQ 插件 {#rabbitmq-插件}

```sh,label=sh
rabbit1 # rabbitmq-plugins list
 Configured: E = explicitly enabled; e = implicitly enabled
 | Status: * = running on rabbit@rabbit1
 |/
[  ] rabbitmq_amqp1_0                  3.7.15
[  ] rabbitmq_auth_backend_cache       3.7.15
[  ] rabbitmq_auth_backend_http        3.7.15
[  ] rabbitmq_auth_backend_ldap        3.7.15
[  ] rabbitmq_auth_mechanism_ssl       3.7.15
[  ] rabbitmq_consistent_hash_exchange 3.7.15
[  ] rabbitmq_event_exchange           3.7.15
[  ] rabbitmq_federation               3.7.15
[  ] rabbitmq_federation_management    3.7.15
[  ] rabbitmq_jms_topic_exchange       3.7.15
[  ] rabbitmq_management               3.7.15
[  ] rabbitmq_management_agent         3.7.15
[  ] rabbitmq_mqtt                     3.7.15
[  ] rabbitmq_peer_discovery_aws       3.7.15
[  ] rabbitmq_peer_discovery_common    3.7.15
[  ] rabbitmq_peer_discovery_consul    3.7.15
[  ] rabbitmq_peer_discovery_etcd      3.7.15
[  ] rabbitmq_peer_discovery_k8s       3.7.15
[  ] rabbitmq_random_exchange          3.7.15
[  ] rabbitmq_recent_history_exchange  3.7.15
[  ] rabbitmq_sharding                 3.7.15
[  ] rabbitmq_shovel                   3.7.15
[  ] rabbitmq_shovel_management        3.7.15
[  ] rabbitmq_stomp                    3.7.15
[  ] rabbitmq_top                      3.7.15
[  ] rabbitmq_tracing                  3.7.15
[  ] rabbitmq_trust_store              3.7.15
[  ] rabbitmq_web_dispatch             3.7.15
[  ] rabbitmq_web_mqtt                 3.7.15
[  ] rabbitmq_web_mqtt_examples        3.7.15
[  ] rabbitmq_web_stomp                3.7.15
[  ] rabbitmq_web_stomp_examples       3.7.15
```

接下来启用 Web 界面插件。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} rabbitmq-plugins enable rabbitmq_management; done
The following plugins have been configured:
  rabbitmq_management
  rabbitmq_management_agent
  rabbitmq_web_dispatch
Applying plugin configuration to rabbit@rabbit1...
The following plugins have been enabled:
  rabbitmq_management
  rabbitmq_management_agent
  rabbitmq_web_dispatch

started 3 plugins.

(...)

// 对于另一个 rabbit2 Jail，同样启用 Web 界面插件。 //
```


现在，每个 RabbitMQ FreeBSD Jail 中的 Web 界面插件都已启用。

大写“**E**”表示这是我们主动启用的插件；小写“**e**”表示它只是作为依赖，随我们启用的其他插件一并启用。

```sh,label=sh
rabbit1 # rabbitmq-plugins list
 Configured: E = explicitly enabled; e = implicitly enabled
 | Status: * = running on rabbit@rabbit1
 |/
[  ] rabbitmq_amqp1_0                  3.7.15
[  ] rabbitmq_auth_backend_cache       3.7.15
[  ] rabbitmq_auth_backend_http        3.7.15
[  ] rabbitmq_auth_backend_ldap        3.7.15
[  ] rabbitmq_auth_mechanism_ssl       3.7.15
[  ] rabbitmq_consistent_hash_exchange 3.7.15
[  ] rabbitmq_event_exchange           3.7.15
[  ] rabbitmq_federation               3.7.15
[  ] rabbitmq_federation_management    3.7.15
[  ] rabbitmq_jms_topic_exchange       3.7.15
[E*] rabbitmq_management               3.7.15
[e*] rabbitmq_management_agent         3.7.15
[  ] rabbitmq_mqtt                     3.7.15
[  ] rabbitmq_peer_discovery_aws       3.7.15
[  ] rabbitmq_peer_discovery_common    3.7.15
[  ] rabbitmq_peer_discovery_consul    3.7.15
[  ] rabbitmq_peer_discovery_etcd      3.7.15
[  ] rabbitmq_peer_discovery_k8s       3.7.15
[  ] rabbitmq_random_exchange          3.7.15
[  ] rabbitmq_recent_history_exchange  3.7.15
[  ] rabbitmq_sharding                 3.7.15
[  ] rabbitmq_shovel                   3.7.15
[  ] rabbitmq_shovel_management        3.7.15
[  ] rabbitmq_stomp                    3.7.15
[  ] rabbitmq_top                      3.7.15
[  ] rabbitmq_tracing                  3.7.15
[  ] rabbitmq_trust_store              3.7.15
[e*] rabbitmq_web_dispatch             3.7.15
[  ] rabbitmq_web_mqtt                 3.7.15
[  ] rabbitmq_web_mqtt_examples        3.7.15
[  ] rabbitmq_web_stomp                3.7.15
[  ] rabbitmq_web_stomp_examples       3.7.15
```

接下来要建集群，这些 RabbitMQ 实例就必须共享同一个 ERLANG cookie。在 FreeBSD 上，ERLANG cookie 位于 **/var/db/rabbitmq/.erlang.cookie**。

```sh,label=sh
rabbot1 # cat /var/db/rabbitmq/.erlang.cookie; echo
NOEVQNXJDNLAJOSVWNIW
rabbot1 #
```

要修改 ERLANG cookie，得先停掉 RabbitMQ。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} service rabbitmq stop; done
Stopping rabbitmq.
Waiting for PIDS: 88684.
Stopping rabbitmq.
Waiting for PIDS: 20976.
```

接下来在每个 FreeBSD Jail 上设置相同的 ERLANG cookie。

```sh,label=sh
host # for I in 1 2; do cat > /jail/rabbit${I}/var/db/rabbitmq/.erlang.cookie << __EOF
RABBITMQFREEBSDJAILS
__EOF
done
```

……然后再把它们启动起来。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} service rabbitmq start; done
Starting rabbitmq.
Starting rabbitmq.
```

快速验证一下。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} cat /var/db/rabbitmq/.erlang.cookie; done
RABBITMQFREEBSDJAILS
RABBITMQFREEBSDJAILS
```

## RabbitMQ 管理用户 {#rabbitmq-管理用户}

现在，为这些 RabbitMQ 实例创建管理用户 **admin**。

```sh,label=sh
host # for I in 1 2; do jexec rabbit${I} rabbitmqctl add_user admin ADMINPASSWORD; done
Adding user "admin" ...
Adding user "admin" ...

host # for I in 1 2; do jexec rabbit${I} rabbitmqctl set_user_tags admin administrator; done
Setting tags for user "admin" to [administrator] ...
Setting tags for user "admin" to [administrator] ...

host # for I in 1 2; do jexec rabbit${I} rabbitmqctl set_permissions -p / admin ".*" ".*" ".*" ; done
Setting permissions for user "admin" in vhost "/" ...
Setting permissions for user "admin" in vhost "/" ...
```

现在应该能登录 RabbitMQ 管理页面了：**[http://192.168.43.101:15672/](http://192.168.43.101:15672/)**（或 **[http://10.0.0.101:15672/](http://10.0.0.101:15672/)**）。

![01-rabbitmq-login.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/01-rabbitmq-login.png?w=960)

登录后，你会看到一个实用的 RabbitMQ 仪表板。

![02-rabbitmq-dashboard.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/02-rabbitmq-dashboard.png?w=960)

## RabbitMQ 集群设置 {#rabbitmq-集群设置}

接下来创建 RabbitMQ 集群。

```sh,label=sh
rabbit1 # rabbitmqctl cluster_status
Cluster status of node rabbit@rabbit1 ...
[{nodes,[{disc,[rabbit@rabbit1]}]},
 {running_nodes,[rabbit@rabbit1]},
 {cluster_name,},
 {partitions,[]},
 {alarms,[{rabbit@rabbit1,[]}]}]

rabbit2 # hostname
rabbit2.local

rabbit2 # rabbitmqctl join_cluster rabbit@rabbit1
Error: this command requires the 'rabbit' app to be stopped on the target node. Stop it with 'rabbitmqctl stop_app'.
Arguments given:
        join_cluster rabbit@rabbit1

Usage

rabbitmqctl [--node ] [--longnames] [--quiet] join_cluster [--disc|--ram]
```

要加入集群，得先停掉 RabbitMQ 的“应用程序”。

```sh,label=sh
rabbit2 # rabbitmqctl stop_app
Stopping rabbit application on node rabbit@rabbit2 ...

rabbit2 # rabbitmqctl join_cluster rabbit@rabbit1
Clustering node rabbit@rabbit2 with rabbit@rabbit1

rabbit2 # rabbitmqctl start_app
Starting node rabbit@rabbit2 ...
 completed with 5 plugins.

rabbit2 # rabbitmqctl cluster_status
Cluster status of node rabbit@rabbit2 ...
[{nodes,[{disc,[rabbit@rabbit1,rabbit@rabbit2]}]},
 {running_nodes,[rabbit@rabbit1,rabbit@rabbit2]},
 {cluster_name,},
 {partitions,[]},
 {alarms,[{rabbit@rabbit1,[]},{rabbit@rabbit2,[]}]}]

rabbit1 # rabbitmqctl cluster_status
Cluster status of node rabbit@rabbit1 ...
[{nodes,[{disc,[rabbit@rabbit1,rabbit@rabbit2]}]},
 {running_nodes,[rabbit@rabbit2,rabbit@rabbit1]},
 {cluster_name,},
 {partitions,[]},
 {alarms,[{rabbit@rabbit2,[]},{rabbit@rabbit1,[]}]}]
```

现在两节点 RabbitMQ 集群已经建好。接下来把它重命名为 **cluster**。

```sh,label=sh
rabbit1 # rabbitmqctl set_cluster_name rabbit@cluster
Setting cluster name to rabbit@cluster ...

rabbit1 # rabbitmqctl cluster_status
Cluster status of node rabbit@rabbit1 ...
[{nodes,[{disc,[rabbit@rabbit1,rabbit@rabbit2]}]},
 {running_nodes,[rabbit@rabbit2,rabbit@rabbit1]},
 {cluster_name,},
 {partitions,[]},
 {alarms,[{rabbit@rabbit2,[]},{rabbit@rabbit1,[]}]}]
```

下面是集群在 Web 界面中的样子。

![08-rabbitmq-cluster.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/08-rabbitmq-cluster-1.png?w=960)

## RabbitMQ 高可用策略 {#rabbitmq-高可用策略}

要在 RabbitMQ 中使用 [高可用（镜像）队列](https://www.rabbitmq.com/ha.html)，需要创建 *Policy*（策略）。我们将声明一个名为 **ha** 的 *Policy*，用它匹配名称以 **ha-** 开头的队列，把这些队列镜像到集群的两个节点上。

创建该 *Policy* 的命令如下：

```sh,label=sh
rabbit1 # rabbitmqctl set_policy ha "^ha-\.*" '{"ha-mode":"all","ha-sync-mode":"automatic"}'
Setting policy "ha-mirror" for pattern "^ha-\." to "{"ha-mode":"all","ha-sync-mode":"automatic"}" with priority "0" for vhost "/" ...
```

……你也可以改用 Web 界面创建。

无论用哪种方法，最终都会得到所需的 **ha** *Policy*，如下图所示。

![03-rabbitmq-policy.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/03-rabbitmq-policy-1.png?w=960)

## 发送消息到队列 {#发送消息到队列}

现在两节点 RabbitMQ 集群已经就绪，以 **ha-** 开头的队列也启用了高可用。接下来测试这套 RabbitMQ 设置：用 **send.go** 脚本创建队列并发送消息——正如你可能猜到的，这个脚本是用 Go 写的。我们需要先在 **host** 系统上安装 Go。

### 安装 Go 语言 {#安装-go-语言}

```sh,label=sh
host # pkg install go
Updating FreeBSD repository catalogue...
FreeBSD repository is up to date.
All repositories are up to date.
The following 1 package(s) will be affected (of 0 checked):

New packages to be INSTALLED:
        go: 1.12.5,1

Number of packages to be installed: 1

The process will require 262 MiB more space.
75 MiB to be downloaded.

Proceed with this action? [y/N]: y
(...)

host % go version
go version go1.12.5 freebsd/amd64
```

这是 **send.go** 脚本，我们将用它向 **ha-default** 队列发送 10 条消息。它基于 [RabbitMQ Hello World](https://www.rabbitmq.com/tutorials/tutorial-one-go.html) 教程编写。

```go,label=go
host % cat send.go
package main

import (
  "log"
  "amqp"
)

func FAIL_ON_ERROR(err error, msg string) {
  if err != nil {
    log.Fatalf("%s: %s", msg, err)
  }
}

func main() {
  conn, err := amqp.Dial("amqp://admin:ADMINPASSWORD@10.0.0.101:5672/")
  FAIL_ON_ERROR(err, "ER: failed to connect to RabbitMQ")
  defer conn.Close()

  ch, err := conn.Channel()
  FAIL_ON_ERROR(err, "ER: failed to open channel")
  defer ch.Close()

  q, err := ch.QueueDeclare(
    "ha-default", // 队列名称
    false,        // 是否持久化
    false,        // 未使用时是否删除
    false,        // 是否排他
    false,        // 是否不等待
    nil,          // 参数
  )
  FAIL_ON_ERROR(err, "ER: failed to declare queue")

  body := "Hello World!"

  for i := 1; i <= 10; i++ {
    err = ch.Publish(
      "",     // exchange 交换
      q.Name, // routing key 路由键
      false,  // mandatory 强制
      false,  // immediate 立即
      amqp.Publishing{
        ContentType: "text/plain",
        Body:        []byte(body),
      })
    log.Printf("IN: sent message '%s' (%d)", body, i)
    FAIL_ON_ERROR(err, "ER: failed to publish message")
  }

}
```

接下来运行它。

```sh,label=sh
host % go run send.go
send.go:5:3: cannot find package "amqp" in any of:
        /usr/local/go/src/amqp (from $GOROOT)
        /home/vermaden/.gopkg/src/amqp (from $GOPATH)
```

我们还缺 Go 语言的 **amqp** 包。

需要从 [https://github.com/streadway/amqp](https://github.com/streadway/amqp) 页面下载。我们直接下载整个 ZIP 包来获取它。

```sh,label=sh
host % mkdir -p ~/.gopkg/src
host % cd !$
host % pwd
/home/vermaden/.gopkg/src
host % fetch https://github.com/streadway/amqp/archive/master.zip
host % unzip master.zip 
Archive:  /home/vermaden/.gopkg/src/master.zip
   creating: amqp-master/
 extracting: amqp-master/.gitignore
 extracting: amqp-master/.travis.yml
 (...)
 extracting: amqp-master/uri.go
 extracting: amqp-master/uri_test.go
 extracting: amqp-master/write.go
host % rm master.zip
host % mv amqp-master amqp
host % cd amqp
host % pwd
/home/vermaden/.gopkg/src/amqp
host % exa
_examples          confirms.go         delivery_test.go        LICENSE            spec091.go
spec               confirms_test.go    doc.go                  pre-commit         tls_test.go
allocator.go       connection.go       example_client_test.go  read.go            types.go
allocator_test.go  connection_test.go  examples_test.go        read_test.go       uri.go
auth.go            consumers.go        fuzz.go                 README.md          uri_test.go
certs.sh           consumers_test.go   gen.sh                  reconnect_test.go  write.go
channel.go         CONTRIBUTING.md     go.mod                  return.go          
client_test.go     delivery.go         integration_test.go     shared_test.go     
```

还需要确保 **PATH** 和 **GOPATH** 配置正确。为此，把它们写进你的交互式 shell 配置文件。

```sh,label=sh
# GO SHELL SETUP
mkdir -p ~/.gopkg
export GOPATH=~/.gopkg
export PATH="${PATH}:~/.gopkg"
```

现在可以继续向队列发送消息了。

```sh,label=sh
host % go run send.go
2019/06/05 13:53:59 IN: sent message 'Hello World!' (1)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (2)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (3)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (4)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (5)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (6)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (7)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (8)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (9)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (10)
%
```

**ha-default** 队列已经创建，并收到了 10 条消息。

![04-rabbitmq-queue](https://vermaden.wordpress.com/wp-content/uploads/2019/06/04-rabbitmq-queue-1.png?w=960)

现在需要从队列中“接收”这些消息，这就要靠 **receive.go** 脚本了。它同样基于 [RabbitMQ Hello World](https://www.rabbitmq.com/tutorials/tutorial-one-go.html) 教程。

```go,label=go
host % cat receive.go
package main

import (
  "log"
  "amqp"
)

func FAIL_ON_ERROR(err error, msg string) {
  if err != nil {
    log.Fatalf("%s: %s", msg, err)
  }
}

func main() {
  conn, err := amqp.Dial("amqp://admin:ADMINPASSWORD@10.0.0.102:5672/")
  FAIL_ON_ERROR(err, "ER: failed to connect to RabbitMQ")
  defer conn.Close()

  ch, err := conn.Channel()
  FAIL_ON_ERROR(err, "ER: failed to open channel")
  defer ch.Close()

  q, err := ch.QueueDeclare(
    "ha-default", // 队列名称
    false,        // 是否持久化
    false,        // 未使用时是否删除
    false,        // 是否排他
    false,        // 是否不等待
    nil,          // 参数
  )
  FAIL_ON_ERROR(err, "ER: failed to declare queue")

  msgs, err := ch.Consume(
    q.Name, // 队列
    "",     // 消费者
    true,   // 自动确认
    false,  // 是否排他
    false,  // no-local
    false,  // 是否不等待
    nil,    // 参数
  )
  FAIL_ON_ERROR(err, "ER: failed to register consumer")

  forever := make(chan bool)

  go func() {
    for d := range msgs {
      log.Printf("IN: received message: %s", d.Body)
    }
  }()

  log.Printf("IN: waiting for messages")
  log.Printf("IN: to exit press CTRL+C")
  <-forever
}
```


下面是运行后的输出。程序会一直运行，直到你用 **CTRL-C** 手动结束它。

```sh,label=sh
host % go run receive.go
2019/06/05 13:54:34 IN: waiting for messages
2019/06/05 13:54:34 IN: to exit press CTRL+C
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
2019/06/05 13:54:34 IN: received message: Hello World!
^C
%
```

如果你仔细看过源码，可能会注意到：我是向 **rabbit1** 节点（**10.0.0.101**）“发送”消息，而在 **rabbit2** 节点（**10.0.0.102**）“接收”的。

### 简单基准测试 {#简单基准测试}

接下来做个简单基准测试：让 **receive.go** 脚本保持运行，把 **send.go** 的 **for** 循环改成发送 **100000** 条消息。

```sh,label=sh
host % go run receive.go
2019/06/05 13:52:34 IN: waiting for messages
2019/06/05 13:52:34 IN: to exit press CTRL+C
```

……现在开始发送消息。


```sh,label=sh
host % go run send.go
2019/06/05 13:53:59 IN: sent message 'Hello World!' (1)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (2)
2019/06/05 13:53:59 IN: sent message 'Hello World!' (3)
(...)
2019/06/05 13:56:26 IN: sent message 'Hello World!' (99998)
2019/06/05 13:56:26 IN: sent message 'Hello World!' (99999)
2019/06/05 13:56:26 IN: sent message 'Hello World!' (100000)
%
```

这个简单基准测试的结果如下。

![05-rabbitmq-benchmark.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/05-rabbitmq-benchmark-1.png?w=960)

这套运行在两个 FreeBSD Jail 里的 RabbitMQ 集群，每秒大约能处理 4000-5000 条消息。

## 高可用性测试 {#高可用性测试}

接下来测试 RabbitMQ 集群的高可用性。

目前 **ha-default** 队列位于 **rabbit1** 节点。现在我们终止 **rabbit1** Jail，看看 RabbitMQ Web 界面会有什么反应。

```sh,label=sh
host # jls
   JID  IP Address      Hostname                      Path
     1  192.168.43.101  rabbit1.local                 /jail/rabbit1
     2  192.168.43.102  rabbit2.local                 /jail/rabbit2

host # killall -9 -j 1

host # umount /jail/rabbit1/dev
```

我们的 **ha-default** 队列几秒钟内就切换到了 **rabbit2** 节点——高可用功能按预期工作。

![06-rabbitmq-ha-node-fail.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/06-rabbitmq-ha-node-fail-1.png?w=960)

接下来启动 **rabbit1** Jail，恢复冗余。

```sh,label=sh
host # service jail onestart rabbit1
Starting jails: rabbit1.
host #
```

![07-rabbitmq-ha-node-back.png](https://vermaden.wordpress.com/wp-content/uploads/2019/06/07-rabbitmq-ha-node-back-1.png?w=960)

**ha-default** 队列恢复了冗余，带有 **+1** 标记，但仍然位于 **rabbit2** 节点。

……最后还有个小纪念：这是我博客的第 50 篇文章（不计 **Valuable News** 系列）🙂

## 更新 1 – 本月 RabbitMQ 动态 {#更新-1-–-本月-rabbitmq-动态}

[This Month in RabbitMQ – July 2019](https://www.rabbitmq.com/blog/2019/07/09/this-month-in-rabbitmq-july-2019/) 收录了 [RabbitMQ Cluster on FreeBSD Containers](https://vermaden.wordpress.com/2019/06/05/rabbitmq-cluster-on-freebsd-containers/) 一文。

感谢提及！

## 更新 2 – 降低 RabbitMQ CPU 使用率 {#更新-2-–-降低-rabbitmq-cpu-使用率}

据 **Felix Ehlers** 在 [Twitter](https://twitter.com/FelixEhlers/status/1157769492870717440) 上报告，设置 **RABBITMQ_SERVER_ADDITIONAL_ERL_ARGS="+sbwt none"** 变量可以减少 RabbitMQ 的 CPU 占用。
