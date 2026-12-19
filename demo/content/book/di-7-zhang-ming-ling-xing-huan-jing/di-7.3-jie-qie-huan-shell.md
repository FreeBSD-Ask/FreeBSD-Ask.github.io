+++
title = "7.3 切换 shell"
template = "page.html"
weight = 39
date = 2026-06-25T16:49:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/FreeBSD-Ask/edit/main/di-7-zhang-ming-ling-xing-huan-jing/di-7.3-jie-qie-huan-shell.md"
nav_key = "book/di-7-zhang-ming-ling-xing-huan-jing/di-7.3-jie-qie-huan-shell"
edit_path = "di-7-zhang-ming-ling-xing-huan-jing/di-7.3-jie-qie-huan-shell.md"
updated = "2026-06-25T16:49:09+08:00"
prev = { title = "7.2 shell 基础", path = "@/book/di-7-zhang-ming-ling-xing-huan-jing/di-7.2-jie-shell-ji-chu.md" }
next = { title = "7.4 命令行基础", path = "@/book/di-7-zhang-ming-ling-xing-huan-jing/di-7.4-jie-ming-ling-xing-ji-chu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "7.3 切换 shell\n7.3 切换 shell { 7 3 切换 shell} 永久更改默认 shell 的最简单方法是使用 chsh。运行此命令会打开由 EDITOR 环境变量配置的编辑器，默认情况下为 vi(1)。 7.3.1 Zsh { zsh} Zsh 是 Kali Linux 和 macOS 的默认 shell。Zsh 不仅是一款为交互式使用而设计的 Shell，它还是一种强大的脚本语言。zsh 整合了 bash、ksh 和 tcsh 等绝大多数主流 shell 的许多实用特性，同时还加入了大量原创特性。 7.3.1.1 安装 Zsh { 安装 zsh} 使用 pkg 安装： 软件包说明： 程序 说明 Zsh shell 自动补全 类 Fish shell 的 Zsh 自动补全 类 Fish shell 的 Zsh 语法高亮 使用 Ports 安装： 查看 Zsh 安装信息 7.3.1.2 配置 Zsh { 配置 zsh} 将当前用户的默认登录 shell 修改为 Zsh： 在提示符下输入你的密码并按下 回车键 即可更改 shell。注销并重新登录后即可开始使用新 shell。 注意 、 、 是同一个程序，通过不同名称调用。非超级用户只能将 shell 更改为 /etc/shells 中列出的标准 shell；从非标准 shell 更改或更改为非标准 shell 均会拒绝。编辑器由 环境变量决\n7.3 切换 shell {#_7-3-切换-shell}\n7.3.1 Zsh {#zsh}\n7.3.1.1 安装 Zsh {#安装-zsh}\npkg install zsh zsh-completions zsh-autosuggestions zsh-syntax-highlighting\ncd /usr/ports/shells/zsh/ && make install clean\ncd /usr/ports/shells/zsh-completions && make install clean\ncd /usr/ports/shells/zsh-autosuggestions/ && make install clean\ncd /usr/ports/shells/zsh-syntax-highlighting/ && make install clean\npkg info -D zsh\n7.3.1.2 配置 Zsh {#配置-zsh}\nchsh -s /usr/local/bin/zsh # 切换 shell 至 zsh\nzsh                        # 切换当前 shell 到 Zsh\nsource ~/.zshrc            # 重新加载 Zsh 配置文件，刷新环境变量\nrm -f ~/.zcompdump         # 删除 Zsh 补全缓存文件\nautoload -Uz compinit       # 加载 compinit 函数\ncompinit                   # 初始化补全系统并强制重建缓存\n7.3.1.3 使用主题美化 {#使用主题美化}\nsource ~/.zshrc\n7.3.1.4 参考文献 {#参考文献}\n7.3.2 Bash {#bash}\n7.3.2.1 安装 Bash {#安装-bash}\npkg install bash bash-completion-freebsd bash-completion-zfs\ncd /usr/ports/shells/bash/ && make install clean\ncd /usr/ports/shells/bash-completion-freebsd/ && make install clean\ncd /usr/ports/shells/bash-completion-zfs/ && make install clean\npkg info -D bash-completion # 查看作为依赖安装的 bash-completion 的配置说明\n7.3.2.2 配置 Bash {#配置-bash}\nbash                     # 切换当前 shell 到 Bash\nsource ~/.bash_profile    # 重新加载 Bash 配置文件，刷新环境变量\nFreeBSD 从入门到跑路\n编辑日志\n贡献指南与开放任务\n目录\n四版前言：和解与等待（草稿）\n三版前言：且有大觉而后知此其大梦也\n再版前言：回到复制粘贴，面向教程本身\n初版前言：好望角与塔式起重机\n绪论\n致读者：解放思想，回归本真，高扬人道主义，不走苦难哲学的邪路\n致谢\n1.1 什么是 UNIX？\n1.2 GNU 操作系统和自由软件运动\n1.3 Linux 与类 UNIX\n1.4 什么是 FreeBSD\n2.1 FreeBSD：理想、现实与中道\n2.2 关于 FreeBSD 项目\n2.3 FreeBSD 开发模型\n2.4 FreeBSD 简史\n3.1 乔治·贝克莱与 BSD 文化传统"
+++
# 7.3 切换 shell {#_7-3-切换-shell}

永久更改默认 shell 的最简单方法是使用 chsh。运行此命令会打开由 EDITOR 环境变量配置的编辑器，默认情况下为 vi(1)。

## 7.3.1 Zsh {#zsh}

Zsh 是 Kali Linux 和 macOS 的默认 shell。Zsh 不仅是一款为交互式使用而设计的 Shell，它还是一种强大的脚本语言。zsh 整合了 bash、ksh 和 tcsh 等绝大多数主流 shell 的许多实用特性，同时还加入了大量原创特性。

### 7.3.1.1 安装 Zsh {#安装-zsh}

- 使用 pkg 安装：

```sh,label=sh
# pkg install zsh zsh-completions zsh-autosuggestions zsh-syntax-highlighting
```

软件包说明：

| 程序 | 说明 |
| ---- | ---- |
| `zsh` | Zsh shell |
| `zsh-completions` | 自动补全 |
| `zsh-autosuggestions` | 类 Fish shell 的 Zsh 自动补全 |
| `zsh-syntax-highlighting` | 类 Fish shell 的 Zsh 语法高亮 |

- 使用 Ports 安装：

```sh,label=sh
# cd /usr/ports/shells/zsh/ && make install clean
# cd /usr/ports/shells/zsh-completions && make install clean
# cd /usr/ports/shells/zsh-autosuggestions/ && make install clean
# cd /usr/ports/shells/zsh-syntax-highlighting/ && make install clean
```

- 查看 Zsh 安装信息

```sh,label=sh
# pkg info -D zsh
```

### 7.3.1.2 配置 Zsh {#配置-zsh}

将当前用户的默认登录 shell 修改为 Zsh：

```sh,label=sh
# chsh -s /usr/local/bin/zsh # 切换 shell 至 zsh
chsh: user information updated
```

在提示符下输入你的密码并按下 **回车键** 即可更改 shell。注销并重新登录后即可开始使用新 shell。

> **注意**
>
> `chsh`、`chfn`、`chpass` 是同一个程序，通过不同名称调用。非超级用户只能将 shell 更改为 **/etc/shells** 中列出的标准 shell；从非标准 shell 更改或更改为非标准 shell 均会拒绝。编辑器由 `EDITOR` 环境变量决定，默认使用 vi(1)。信息验证后，chpass 会自动调用 pwd_mkdb(8) 更新用户数据库。

编辑 **~/.zshrc** 文件，添加下面几行：

```sh,label=sh
source /usr/local/share/zsh-autosuggestions/zsh-autosuggestions.zsh   # 加载 Zsh 自动建议插件
source /usr/local/share/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh   # 加载 Zsh 语法高亮插件
fpath+=/usr/local/share/zsh/site-functions/   # 将自定义函数目录添加到 Zsh 函数搜索路径
```

目录结构：

```sh,label=sh
~/
└── .zshrc # Zsh 配置文件
/usr/local/
└── share/
    ├── zsh-autosuggestions/
    │   └── zsh-autosuggestions.zsh # Zsh 自动建议插件
    ├── zsh-syntax-highlighting/
    │   └── zsh-syntax-highlighting.zsh # Zsh 语法高亮插件
    └── zsh/
        └── site-functions/ # Zsh 自定义函数目录
```

立即使用：

```sh,label=sh
# zsh                        # 切换当前 shell 到 Zsh
# source ~/.zshrc            # 重新加载 Zsh 配置文件，刷新环境变量
# rm -f ~/.zcompdump         # 删除 Zsh 补全缓存文件
# autoload -Uz compinit       # 加载 compinit 函数
# compinit                   # 初始化补全系统并强制重建缓存
```

### 7.3.1.3 使用主题美化 {#使用主题美化}

除了基本配置外，还可以通过主题美化 shell 界面。Powerlevel10k 是广泛使用的 Zsh 主题，安装和配置方法如下：

```sh,label=sh
$ git clone --depth=1 https://github.com/romkatv/powerlevel10k.git ~/powerlevel10k   # 克隆 Powerlevel10k 主题仓库到主目录
$ echo 'source ~/powerlevel10k/powerlevel10k.zsh-theme' >>~/.zshrc                    # 将 Powerlevel10k 主题加载命令追加到 ~/.zshrc
```

目录结构：

```sh,label=sh
~/
├── .zshrc # Zsh 配置文件
└── powerlevel10k/ # Powerlevel10k 主题目录
    └── powerlevel10k.zsh-theme # Powerlevel10k 主题文件
```

重新加载 Zsh 配置文件，使 Powerlevel10k 主题生效：

```sh,label=sh
# source ~/.zshrc
```

按照提示回答若干问题以完成配置，重启后生效。

### 7.3.1.4 参考文献 {#参考文献}

- romkatv. Powerlevel10k[EB/OL]. [2026-03-26]. <https://github.com/romkatv/powerlevel10k?tab=readme-ov-file#installation>. 主题项目官网。
- FreeBSD Project. csh -- a shell with C-like syntax[EB/OL]. [2026-04-17]. <https://man.freebsd.org/cgi/man.cgi?query=csh&sektion=1>. C 风格语法 shell 手册页。

## 7.3.2 Bash {#bash}

Bash（Bourne Again shell）是 GNU 项目开发的 shell 程序，作为 Bourne shell（sh）的增强替代品。Bash 兼容 sh 语法，并集成了 csh 和 ksh 的有用特性，包括命令行编辑、命令历史、可编程补全和作业控制等功能。Bash 是多数 Linux 发行版的默认 shell，但在 FreeBSD 中并非基本系统组件。

### 7.3.2.1 安装 Bash {#安装-bash}

- 使用 pkg 安装：

```sh,label=sh
# pkg install bash bash-completion-freebsd bash-completion-zfs
```

- 使用 Ports 安装：

```sh,label=sh
# cd /usr/ports/shells/bash/ && make install clean
# cd /usr/ports/shells/bash-completion-freebsd/ && make install clean
# cd /usr/ports/shells/bash-completion-zfs/ && make install clean
```

软件包说明：

| 程序 | 说明 |
| ---- | ---- |
| `bash` | Bash shell 主程序 |
| `bash-completion-freebsd` | 针对 FreeBSD 的 Bash 补全库扩展，作为依赖自动安装 |
| `bash-completion-zfs` | 针对 OpenZFS 的 Bash 补全库扩展 |

- 查看安装后配置

```sh,label=sh
# pkg info -D bash-completion # 查看作为依赖安装的 bash-completion 的配置说明
```

### 7.3.2.2 配置 Bash {#配置-bash}

安装完 Bash 及相关补全库后，需要配置才能正常运作。

```sh,label=sh
chsh -s /usr/local/bin/bash   # 将当前用户的默认登录 Shell 切换为 Bash
touch ~/.bash_profile         # 创建 ~/.bash_profile 文件，用于配置 Bash 环境变量
```

相关文件结构：

```sh,label=sh
~/
└── .bash_profile # Bash 配置文件
/usr/local/
└── share/
    └── bash-completion/
        ├── bash_completion.sh # Bash 补全脚本
        └── README.md # Bash 补全说明文档
```

为加载 Bash 补全功能，编辑 **~/.bash_profile** 文件，写入下行：

```bash,label=bash
[[ $PS1 && -f /usr/local/share/bash-completion/bash_completion.sh ]] && source /usr/local/share/bash-completion/bash_completion.sh
```

立即使用：

```bash,label=bash
# bash                     # 切换当前 shell 到 Bash
# source ~/.bash_profile    # 重新加载 Bash 配置文件，刷新环境变量
```
