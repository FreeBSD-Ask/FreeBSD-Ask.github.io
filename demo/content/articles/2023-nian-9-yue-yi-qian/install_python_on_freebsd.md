+++
title = "如何在 FreeBSD 上安装 Python"
template = "page.html"
weight = 102
date = 2026-12-16T23:59:58Z
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2023-nian-9-yue-yi-qian/install_python_on_freebsd.md"
nav_key = "articles/2023-nian-9-yue-yi-qian/install_python_on_freebsd"
edit_path = "2023-nian-9-yue-yi-qian/install_python_on_freebsd.md"
updated = "2026-12-16T23:59:58Z"
prev = { title = "FreeBSD 简介 | BSD.pw 研讨会", path = "@/articles/2023-nian-9-yue-yi-qian/intro-to-freebsd.md" }
next = { title = "升级到 FreeBSD 13.2 的十大理由", path = "@/articles/2023-nian-9-yue-yi-qian/top-ten-reasons-to-upgrade-to-freebsd-13.2.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 166, 257]
critical_text = "如何在 FreeBSD 上安装 Python\n如何在 FreeBSD 上安装 Python { 如何在 freebsd 上安装 python} 原文链接： 作者：Roller Angel 译者：飞鱼 校对整理：ykla【】部分为 ykla 注解。 获取 Python 3.8 和 Pipenv，用来管理虚拟环境并通过 pip 安装软件包 { 获取 python 3 8 和 pipenv 用来管理虚拟环境并通过 pip 安装软件包} 【 参数会把环境变量 HOME（家目录）设为切换身份后用户的家目录，上面的命令中就是 。】 最后一步配置是在 FreeBSD 上设置 UTF 8。如果还没做，请查看下面链接的 FreeBSD Workshop 简介中的说明 { 最后一步配置是在 freebsd 上设置 utf 8。如果还没做 请查看下面链接的 freebsd workshop 简介中的说明} FreeBSD 简介 使用 pipenv 操作 Python 的命令 { 使用 pipenv 操作 python 的命令} （这里换成任何包名都可以，不一定是 b2） pipenv 会替你创建虚拟环境，并把相应的软件包装进去。 或者，你可以使用 创建一个虚拟环境并打开其中的 shell，这样就可以像平常一样输入命令，比如： 这会安装 BackBlaze B2 的 b2 客户端，我用它做异地备份。不过这样装不会记进 Pipfile，所以图省事时我推\n如何在 FreeBSD 上安装 Python {#如何在-freebsd-上安装-python}\n获取 Python 3.8 和 Pipenv，用来管理虚拟环境并通过 pip 安装软件包 {#获取-python-3-8-和-pipenv-用来管理虚拟环境并通过-pip-安装软件包}\n最后一步配置是在 FreeBSD 上设置 UTF-8。如果还没做，请查看下面链接的 FreeBSD Workshop 简介中的说明 {#最后一步配置是在-freebsd-上设置-utf-8。如果还没做-请查看下面链接的-freebsd-workshop-简介中的说明}\n使用 pipenv 操作 Python 的命令 {#使用-pipenv-操作-python-的命令}\n普通 Python venv 模块的常用命令 {#普通-python-venv-模块的常用命令}\n装好依赖之后…… {#装好依赖之后}\n对某些带 setup.py 的项目也同样适用 {#对某些带-setup-py-的项目也同样适用}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 如何在 FreeBSD 上安装 Python {#如何在-freebsd-上安装-python}

- 原文链接：<https://github.com/possnfiffer/bsd-pw/blob/gh-pages/docs/Install_Python_on_Freebsd.md>
- 作者：Roller Angel
- 译者：飞鱼
- 校对整理：ykla【】部分为 ykla 注解。

## 获取 Python 3.8 和 Pipenv，用来管理虚拟环境并通过 pip 安装软件包 {#获取-python-3-8-和-pipenv-用来管理虚拟环境并通过-pip-安装软件包}

```
sudo pkg install -y python38
sudo -H python3.8 -m ensurepip
sudo -H pip3.8 install --upgrade pip setuptools
sudo -H pip3.8 install pipenv
```

【`-H` 参数会把环境变量 HOME（家目录）设为切换身份后用户的家目录，上面的命令中就是 `/root`。】

## 最后一步配置是在 FreeBSD 上设置 UTF-8。如果还没做，请查看下面链接的 FreeBSD Workshop 简介中的说明 {#最后一步配置是在-freebsd-上设置-utf-8。如果还没做-请查看下面链接的-freebsd-workshop-简介中的说明}

[FreeBSD 简介](https://github.com/possnfiffer/bsd-pw/blob/gh-pages/docs/Intro_to_FreeBSD_Workshop.md#iocage)

## 使用 pipenv 操作 Python 的命令 {#使用-pipenv-操作-python-的命令}

```
pipenv install b2
```

（这里换成任何包名都可以，不一定是 b2）

pipenv 会替你创建虚拟环境，并把相应的软件包装进去。

或者，你可以使用

```
pipenv shell
```

创建一个虚拟环境并打开其中的 shell，这样就可以像平常一样输入命令，比如：

```
pip install b2
```

这会安装 BackBlaze B2 的 b2 客户端，我用它做异地备份。不过这样装不会记进 Pipfile，所以图省事时我推荐用 pipenv 安装，自动化部署则用普通的 venv 模块。

另外，pipenv 用的是 Pipfile 而不是 `requirements.txt`，所以你也可以导入 `requirements.txt` 文件，比如：

```
pipenv install -r requirements.txt
```

## 普通 Python venv 模块的常用命令 {#普通-python-venv-模块的常用命令}

```
python3.8 -m venv venv
source venv/bin/activate.csh
pip install --upgrade pip setuptools
pip install b2
pip install -r requirements.txt
deactivate to exit virtualenv
```

### 装好依赖之后…… {#装好依赖之后}

日常使用情况是这样的

```
pipenv shell
```

从包含 Pipfile 的项目目录中运行：

```
python
```

你就会看到 `>>>` Python 交互解释器，尽情享受吧！

### 对某些带 setup.py 的项目也同样适用 {#对某些带-setup-py-的项目也同样适用}

```
pipenv install -e project_dir/
pipenv shell
cd project_dir/
python setup.py develop
```
