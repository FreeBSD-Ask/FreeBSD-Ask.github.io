+++
title = "使用 Poudriere 进行 Ports 批量管理"
template = "page.html"
weight = 332
date = 2026-12-21T01:18:36+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/freebsd-journal-cn/edit/main/2020-0506/freebsd-guides-bulk-ports-management-with-poudriere.md"
nav_key = "journal/2020-0506/freebsd-guides-bulk-ports-management-with-poudriere.md"
edit_path = "2020-0506/freebsd-guides-bulk-ports-management-with-poudriere.md"
updated = "2026-12-21T01:18:36+08:00"
prev = { title = "FreeBSD 桌面发行版", path = "@/journal/2020-0506/freebsd-guides-freebsd-desktop-distrobutions.md" }
next = { title = "FreeBSD 的新面孔", path = "@/journal/2020-0506/new-faces-of-freebsd.md" }
font_preload = [5, 6, 7, 9, 12, 13, 27, 28, 29, 30, 31, 257]
critical_text = "使用 Poudriere 进行 Ports 批量管理\n使用 Poudriere 进行 Ports 批量管理 原文：Bulk Ports Management with Poudriere 作者： Drew Gurkowski 第一步：使用 Ports 安装 Poudriere 本节中的所有命令应以 root 用户身份运行；使用 su(1) 命令即可。要将 Ports 的压缩快照下载到 /var/db/portsnap ： 第一次运行 portsnap 时，解压缩快照到 /usr/ports ： 接下来，从 Ports 中构建并安装 Poudriere： 安装时会出现提示，保持默认设置并安装 Port。 第二步：配置 Poudriere Poudriere 是非常强大的工具，旨在用于软件包生产，但它也可以用于批量管理 Ports。为此，需要先对配置做些小调整。 首先，把示例配置文件复制到正确位置： 然后使用 ee(1) 文本编辑器编辑复制后的配置文件： 使用箭头键向下导航到以下行： 编辑上述行，使其看起来像这样：（使用 退格键 删除文本） 按 ESC 键，然后按两次 回车键 以退出并保存对配置文件的更改。 第三步：设置 Poudriere Jail 在继续之前，Poudriere 需要获取并解压自己的 FreeBSD Ports 版本。为此，请运行以下命令： Poudriere 执行批量功能时需要设置 FreeBSD jail。可以使用\n使用 Poudriere 进行 Ports 批量管理\n第一步：使用 Ports 安装 Poudriere\nportsnap fetch\nportsnap extract\ncd /usr/ports/ports-mgmt/poudriere\nmake install clean\n第二步：配置 Poudriere\ncd /usr/local/etc\ncp poudriere.conf.sample poudriere.conf\nee poudriere.conf\n第三步：设置 Poudriere Jail\nrehash\npoudriere ports -c\nmkdir /usr/local/poudriere\npoudriere jail -c -j 91x64 -v 12.1-RELEASE -a amd64\n第四步：创建批量 Ports 列表\ncd poudriere.d\necho WITH_PKGNG=YES >> 91x64-make.conf\ncd /usr/local/etc\nee poudriere-list\n第五步：配置 Poudriere 安装选项\npoudriere options -c sysutils/tmux\n第六步：使用 Poudriere 管理 Ports\npoudriere bulk -j 91x64 -f poudriere-list\ncd /usr/local/etc\npoudriere bulk -j 91x64 -f poudriere-list\nFreeBSD 期刊\n编辑日志\n目录\n基金会来信\n活动日历\n读者来信：痛苦的抉择\n用 Sylve 整合家庭实验室\n使用 FreeBSD 计算资源开展云运维\n用户空间中的 USB\n在 FreeBSD 上进行可审计的凭证泄露检查，无需发送完整密码\nEuroBSDCon 参会报告\n基金会来信\n活动日历\n使用 CHERI 调试\nFreeBSD 上的现代 Java\n来吧，友好的 SBOM\nFreeBSD WiFi 开发第三部分：调试\n打包、CloudInit，以及重温“好的、坏的和丑陋的”\n读者来信\n基金会来信"
+++
# 使用 Poudriere 进行 Ports 批量管理 {#使用-poudriere-进行-ports-批量管理}

- 原文：[Bulk Ports Management with Poudriere](https://freebsdfoundation.org/wp-content/uploads/2020/07/FreeBSD-Guides-Bulk-Ports-Management-with-Poudriere.pdf)
- 作者：**Drew Gurkowski**

## 第一步：使用 Ports 安装 Poudriere {#第一步-使用-ports-安装-poudriere}

本节中的所有命令应以 root 用户身份运行；使用 **su(1)** 命令即可。要将 Ports 的压缩快照下载到 **/var/db/portsnap**：

```sh,label=sh
# portsnap fetch
```

第一次运行 portsnap 时，解压缩快照到 **/usr/ports**：

```sh,label=sh
# portsnap extract
```

接下来，从 Ports 中构建并安装 Poudriere：

```sh,label=sh
# cd /usr/ports/ports-mgmt/poudriere
# make install clean
```

安装时会出现提示，保持默认设置并安装 Port。

## 第二步：配置 Poudriere {#第二步-配置-poudriere}

Poudriere 是非常强大的工具，旨在用于软件包生产，但它也可以用于批量管理 Ports。为此，需要先对配置做些小调整。

首先，把示例配置文件复制到正确位置：

```sh,label=sh
# cd /usr/local/etc
# cp poudriere.conf.sample poudriere.conf
```

然后使用 **ee(1)** 文本编辑器编辑复制后的配置文件：

```sh,label=sh
# ee poudriere.conf
```

使用箭头键向下导航到以下行：

```sh,label=sh
FREEBSD_HOST=_PROTO_://_CHANGE_THIS_
```

编辑上述行，使其看起来像这样：（使用 **退格键** 删除文本）

```sh,label=sh
FREEBSD_HOST=ftp://ftp.freebsd.org
```

按 **ESC** 键，然后按两次 **回车键** 以退出并保存对配置文件的更改。

## 第三步：设置 Poudriere Jail {#第三步-设置-poudriere-jail}

在继续之前，Poudriere 需要获取并解压自己的 FreeBSD Ports 版本。为此，请运行以下命令：

```sh,label=sh
# rehash
# poudriere ports -c
```

Poudriere 执行批量功能时需要设置 FreeBSD jail。可以使用以下命令来完成：

```sh,label=sh
# mkdir /usr/local/poudriere
# poudriere jail -c -j 91x64 -v 12.1-RELEASE -a amd64
```

在上述命令中，91x64 用于标识 jail，而 12.1-RELEASE 标识要使用的 FreeBSD 版本。如果需要不同的名称或 FreeBSD 版本，可以调整。只需记得在本指南的其余部分也替换。

## 第四步：创建批量 Ports 列表 {#第四步-创建批量-ports-列表}

![Ports 列表示例](../../png/2020-0506/freebsd-guides-bulk-ports-management-with-poudriere-01.png)

继续之前，运行以下命令：

```sh,label=sh
# cd poudriere.d
# echo WITH_PKGNG=YES >> 91x64-make.conf
```

接下来的步骤是为 Poudriere 创建 Ports 列表以编译和维护；FreeBSD Ports 中有各种各样的 Ports，Poudriere 可以用来管理它们。首先，运行：

```sh,label=sh
# cd /usr/local/etc
# ee poudriere-list
```

像之前一样，使用 **ee(1)** 文本编辑器编辑文件，添加 Poudriere 要管理的 Ports 列表。上面是示例图像，其中包括 Firefox、i3 窗口管理器、irssi 和 tmux。使用 Port 的 origin（类别/名称）即可将 Port 添加到列表中。

按 **ESC** 键，然后按两次 **回车键** 以退出并保存对配置文件的更改。

## 第五步：配置 Poudriere 安装选项 {#第五步-配置-poudriere-安装选项}

![Poudriere 选项配置](../../png/2020-0506/freebsd-guides-bulk-ports-management-with-poudriere-02.png)

此步骤是可选的，除非需要手动配置。

尽管 Poudriere 可以用于自动化批量 Port 管理，但它仍然允许用户手动配置每个 Port。然而，这一步可以在安装之前完成，而不必全程在场。例如，如果用户想要编辑 **tmux(1)**，可以使用以下命令：

```sh,label=sh
# poudriere options -c sysutils/tmux
```

然后，使用安装提示（箭头键导航，空格键选择），可以手动编辑 Port。此过程可以对 Poudriere 管理的每个 Port 执行。

## 第六步：使用 Poudriere 管理 Ports {#第六步-使用-poudriere-管理-ports}

![Poudriere 批量管理](../../png/2020-0506/freebsd-guides-bulk-ports-management-with-poudriere-03.png)

配置完成后，安装整个 Ports 列表只需一条命令：

```sh,label=sh
# poudriere bulk -j 91x64 -f poudriere-list
```

Poudriere 会花费一些时间来完成批量处理，但与手动构建和安装 Ports 不同，它可以在无需用户输入的情况下完成所有工作。Poudriere 还提供了基于文本的可视化显示，展示安装过程。它允许用户在不牺牲自动化的前提下，更好地控制 Ports。

如果需要更新 Ports 列表，可以用以下命令让 Poudriere 更新 Ports：

```sh,label=sh
# cd /usr/local/etc
# poudriere bulk -j 91x64 -f poudriere-list
```

---

**Drew Gurkowski**，FreeBSD 基金会
