+++
title = "将 FreeBSD 上的 Ansible 主机和客户机都安装在 Jail 中"
template = "page.html"
weight = 100
date = 2026-12-17T07:59:41+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/install_ansible_host_and_guests_on_freebsd_all_in_jails.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/install_ansible_host_and_guests_on_freebsd_all_in_jails"
edit_path = "2023-nian-9-yue-yi-qian/install_ansible_host_and_guests_on_freebsd_all_in_jails.md"
updated = "2026-12-17T07:59:41+08:00"
prev = { title = "在 FreeBSD 的 jail 中安装 NextCloud", path = "@/articles/2023-nian-9-yue-yi-qian/install_nextcloud_on_freebsd_in_jail.md" }
next = { title = "FreeBSD 简介 | BSD.pw 研讨会", path = "@/articles/2023-nian-9-yue-yi-qian/intro-to-freebsd.md" }
font_preload = [5, 6, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "将 FreeBSD 上的 Ansible 主机和客户机都安装在 Jail 中\n将 FreeBSD 上的 Ansible 主机和客户机都安装在 Jail 中 { 将 freebsd 上的 ansible 主机和客户机都安装在 jail 中} 原文链接： 作者：Roller Angel 译者：飞鱼 校对整理：ykla 目前我正在把它改写成 ，还刚从 mwl.io 订购了 FreeBSD Mastery Jails 一书，这本书会很有用 { 目前我正在把它改写成 ansible playbook d 还刚从 mwl io 订购了 freebsd mastery jails 一书 这本书会很有用} 在我的实验环境里，我用的是 OPNSense 防火墙；它同时也是我的 DHCP 服务器（默认网关为 172.16.28.1），还充当我的 DNS。下面我们用 作为 zpool 的名称 { 在我的实验环境里 我用的是 opnsense 防火墙 它同时也是我的 dhcp 服务器 默认网关为 172 16 28 1 还充当我的 dns。下面我们用 zroot 作为 zpool 的名称} 在主机上执行： 添加内容： 执行以下命令： 添加内容： 运行以下命令： 添加以下配置： 运行以下命令： 添加以下 DNS 配置： 执行以下命令： 以下是我敲入的内容： 添加以下配置： 运行以下命令： 奇怪的是……上面这些在我的 jail 里会失败，但在真实硬件上做同样的设置却一切正常，还能装好软\n将 FreeBSD 上的 Ansible 主机和客户机都安装在 Jail 中 {#将-freebsd-上的-ansible-主机和客户机都安装在-jail-中}\n目前我正在把它改写成 `Ansible Playbook =D`，还刚从 mwl.io 订购了 *FreeBSD Mastery Jails* 一书，这本书会很有用 {#目前我正在把它改写成-ansible-playbook-d-还刚从-mwl-io-订购了-freebsd-mastery-jails-一书-这本书会很有用}\n在我的实验环境里，我用的是 OPNSense 防火墙；它同时也是我的 DHCP 服务器（默认网关为 172.16.28.1），还充当我的 DNS。下面我们用 `zroot` 作为 zpool 的名称 {#在我的实验环境里-我用的是-opnsense-防火墙-它同时也是我的-dhcp-服务器-默认网关为-172-16-28-1-还充当我的-dns。下面我们用-zroot-作为-zpool-的名称}\nAllow jail raw sockets\nAllow upgrades in jail\nRACCT/RCTL Resource limits\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 将 FreeBSD 上的 Ansible 主机和客户机都安装在 Jail 中 {#将-freebsd-上的-ansible-主机和客户机都安装在-jail-中}

- 原文链接：<https://github.com/possnfiffer/bsd-pw/blob/gh-pages/docs/Install_Ansible_host_and_guests_on_FreeBSD_all_in_Jails.md>
- 作者：Roller Angel
- 译者：飞鱼
- 校对整理：ykla


## 目前我正在把它改写成 `Ansible Playbook =D`，还刚从 mwl.io 订购了 *FreeBSD Mastery Jails* 一书，这本书会很有用 {#目前我正在把它改写成-ansible-playbook-d-还刚从-mwl-io-订购了-freebsd-mastery-jails-一书-这本书会很有用}

### 在我的实验环境里，我用的是 OPNSense 防火墙；它同时也是我的 DHCP 服务器（默认网关为 172.16.28.1），还充当我的 DNS。下面我们用 `zroot` 作为 zpool 的名称 {#在我的实验环境里-我用的是-opnsense-防火墙-它同时也是我的-dhcp-服务器-默认网关为-172-16-28-1-还充当我的-dns。下面我们用-zroot-作为-zpool-的名称}


在主机上执行：

```
vi /etc/sysctl.conf
```

添加内容：

```
# Allow jail raw sockets
security.jail.allow_raw_sockets=1

# Allow upgrades in jail
security.jail.chflags_allowed=1
```

执行以下命令：

```
sysctl security.jail.allow_raw_sockets=1
```

```
sysctl security.jail.chflags_allowed=1
```

```
vi /boot/loader.conf
```

添加内容：

```
# RACCT/RCTL Resource limits
kern.racct.enable=1
```

运行以下命令：

```
zfs create -o mountpoint=/jail zroot/jail
zfs create -o mountpoint=/jail/ansible0 zroot/jail/ansible0
```

```
fetch -o - http://ftp.freebsd.org/pub/FreeBSD/releases/amd64/12.0-RELEASE/base.txz | tar --unlink -xpJf - -C /jail/ansible0
ls /jail/ansible0
```

```
vi /etc/jail.conf
```

添加以下配置：

```
ansible0 {
  host.hostname = ansible0.lab.bsd.pw;
  ip4.addr = 172.16.28.10;
  interface = em0;
  path = /jail/ansible0;
  exec.start = "/bin/sh /etc/rc";
  exec.stop = "/bin/sh /etc/rc.shutdown";
  exec.clean;
  mount.devfs;
  allow.raw_sockets;
  sysvsem = new;
  sysvshm = new;
  sysvmsg = new;
}
```

运行以下命令：

```
sysrc jail_enable=YES
sysrc jail_ansible0_mount_enable=YES
service jail restart ansible0
jexec 1 tcsh
vi /etc/resolv.conf
```

添加以下 DNS 配置：

```
nameserver 172.16.28.1
```

执行以下命令：

```
ping -c 3 bsd.pw
adduser
```

以下是我敲入的内容：

```
root@ansible0:/ # adduser
Username: ansible
Full name: Ansible user
Uid (Leave empty for default): 
Login group [ansible]: 
Login group is ansible. Invite ansible into other groups? []: wheel
Login class [default]: 
Shell (sh csh tcsh nologin) [sh]: tcsh
Home directory [/home/ansible]: 
Home directory permissions (Leave empty for default): 
Use password-based authentication? [yes]: 
Use an empty password? (yes/no) [no]: 
Use a random password? (yes/no) [no]: 
Enter password: 
Enter password again: 
Lock out the account after creation? [no]: 
Username   : ansible
Password   : *****
Full Name  : Ansible user
Uid        : 1001
Class      : 
Groups     : ansible wheel
Home       : /home/ansible
Home Mode  : 
Shell      : /bin/tcsh
Locked     : no
OK? (yes/no): yes
```

```
pkg install -y sudo python37
visudo
/wheel (press Enter)
j0xxZZ（搜索到 wheel 后，j 向下移动一行，0 移到行首，xx 删除注释，ZZ 保存并退出）
su ansible
cd
sudo -H python3.7 -m ensurepip
sudo -H pip3.7 install pipenv
mkdir ansible
cd ansible
vi hosts
```

添加以下配置：

```
[local]
127.0.0.1 ansible_python_interpreter=/usr/local/bin/python3.7 ansible_connection=local
```

运行以下命令：

```
pipenv install ansible
pipenv shell
ansible local -i hosts -m setup
ansible local -i hosts -m pkgng -a "name=git-lite state=present" -bK
```

奇怪的是……上面这些在我的 jail 里会失败，但在真实硬件上做同样的设置却一切正常，还能装好软件包……jail 则会报错，提示“Could not update catalogue”。

我应该把我的 jail 设置成 Ansible 的 target：

```
sudo -i
sysrc sshd_enable=YES
service sshd start
vi /etc/ssh/sshd_config
```

将 ListenAddress 改为 jail 的 IP。同时在文件末尾添加一个新行，写入以下配置：

```
AllowUsers ansible
```

执行以下命令：

```
service sshd restart
exit
mkdir .ssh
vi .ssh/authorized_keys
```

`authorized_keys` 里应当单独一行写入 `cat ansible.pub` 的输出（你的 ssh 密钥对叫什么名字都行）。

从这里开始，我就在我的普通 FreeBSD 笔记本上执行命令：

```
vi ansible.cfg
```

添加以下内容：

```
[defaults]
inventory = hosts
remote_user = ansible
```

不需要一直输入 `-i hosts`。

回到 jail（也许不必再把 `ansible` 放在 `wheel` 组里了……这一点值得考虑）

```
pw groupadd sudo
pw groupmod sudo -m ansible
visudo
```

添加以下配置：

```
%sudo ALL=(ALL) NOPASSWD: ALL
```

不必再反复输入 `-K` 和 sudo 密码，直接用密钥即可。

我在 hosts 里加了一个 `[jails]` 段，写上 jail 的 IP，如下：

```
[jails]
172.16.28.10

[jails:vars]
ansible_python_interpreter=/usr/local/bin/python3.7
```

现在我可以切到 sudo，而不必再输入密码了：

```
ansible jails -m package -a "name=git-lite state=present" -b
```
