+++
title = "如何将基于 Electron 的应用程序移植到 FreeBSD"
template = "page.html"
weight = 52
date = 2026-12-17T23:27:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/ele.md"
nav_key = "articles/2025-01/ele"
edit_path = "2025-01/ele.md"
updated = "2026-12-17T23:27:05+08:00"
prev = { title = "谁在使用 FreeBSD（基金会官方版本）", path = "@/articles/2025-01/di-1.5-jie-shui-zai-shi-yong-freebsd.md" }
next = { title = "FreeBSD：原始操作系统发行版的火炬传承者", path = "@/articles/2025-01/bsd.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "如何将基于 Electron 的应用程序移植到 FreeBSD\n如何将基于 Electron 的应用程序移植到 FreeBSD { 如何将基于 electron 的应用程序移植到 freebsd} 原文链接：How to port an Electron based application to FreeBSD 作者：Hiroki Tagato 2020 年 3 月 3 日 作者复刻的 GitHub 地址： Electron 是一款流行框架，可用 HTML、CSS、JavaScript 等 Web 技术开发桌面应用。基于 Electron 构建的应用很多（开源、闭源都有），下面这些网站列出了一些例子： Electron Apps Awesome Electron 在 Wanted Ports 列表上待了一段时间后，Electron 于 2019 年 5 月进入 FreeBSD 的 Ports，目前支持两个主要版本（4 和 6）。此后 Ports 又新增了两款基于 Electron 的应用：Visual Studio Code 和 Atom，恰好都是代码编辑器。 翻看这些 port，会发现很长的 Makefile 和大量补丁文件，所以你可能会觉得移植基于 Electron 的应用是件苦差事。其实通常并非如此。那两个编辑器只是例外，移植基于 Electron 的应用一般比你想的简单。 借助一些辅助 Makefile（仍在开发中），写不到 100 行\n如何将基于 Electron 的应用程序移植到 FreeBSD {#如何将基于-electron-的应用程序移植到-freebsd}\n准备工作 {#准备工作}\n总结 {#总结}\n移植 {#移植}\n初始化 port {#初始化-port}\n放置 `package.json` 和锁定文件 {#放置-package-json-和锁定文件}\n为什么需要这样做？ {#为什么需要这样做}\n编写 Makefile {#编写-makefile}\n构建 {#构建}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 如何将基于 Electron 的应用程序移植到 FreeBSD {#如何将基于-electron-的应用程序移植到-freebsd}

- 原文链接：[How to port an Electron-based application to FreeBSD](https://blog.c6h12o6.org/post/freebsd-electron-app/)
- 作者：Hiroki Tagato
- 2020 年 3 月 3 日
- 作者复刻的 GitHub 地址：<https://github.com/tagattie/FreeBSD-Electron>

[Electron](https://www.electronjs.org/) 是一款流行框架，可用 HTML、CSS、JavaScript 等 Web 技术开发桌面应用。基于 Electron 构建的应用很多（开源、闭源都有），下面这些网站列出了一些例子：  

- [Electron Apps](https://www.electronjs.org/apps)  
- [Awesome Electron](https://github.com/sindresorhus/awesome-electron)  

在 [Wanted Ports](https://wiki.freebsd.org/WantedPorts) 列表上待了一段时间后，Electron 于 2019 年 5 月进入 FreeBSD 的 Ports，目前支持两个主要版本（4 和 6）。此后 Ports 又新增了两款基于 Electron 的应用：[Visual Studio Code](https://www.freshports.org/editors/vscode/) 和 [Atom](https://www.freshports.org/editors/atom/)，恰好都是代码编辑器。  

翻看这些 port，会发现很长的 Makefile 和大量补丁文件，所以你可能会觉得移植基于 Electron 的应用是件苦差事。其实通常并非如此。那两个编辑器只是例外，移植基于 Electron 的应用一般比你想的简单。  

借助一些[辅助 Makefile](https://github.com/tagattie/FreeBSD-Electron/tree/master/Mk/Uses)（仍在开发中），写不到 100 行 Makefile 和几个配套文件，就能做出一个 port。  

本文介绍如何利用这些 `.mk` 文件移植基于 Electron 的应用。示例选用一个简单却仍实用的应用：[YouTube Music Desktop](https://github.com/ytmdesktop/ytmdesktop)。

## 准备工作 {#准备工作}

开始移植前，先做些准备工作。首先需要了解该应用的信息，例如：  

- 该应用依赖的 Electron 版本，  
- 构建该应用所需的 Node 版本，  
- 构建该应用所需的 Node 包管理器。  

这些信息通常写在源码归档的 `README` 文档和/或 `package.json` 文件里。下面下载归档并查看内容。  

```sh,label=sh
fetch https://github.com/ytmdesktop/ytmdesktop/archive/v1.8.2.tar.gz
tar -xzf v1.8.2.tar.gz
less ytmdesktop-1.8.2/package.json
```  

- **Electron 版本**：Electron 通常作为应用项目的开发依赖项声明。查看 `package.json` 的 `devDependencies` 部分，可以找到 `"electron": "^7.1.11",` 这样一行，可见需要的 Electron 版本是 **`7`**。  
- **Node 版本**：归档里没有关于 Node 的具体说明，所以假定所有受支持的 Node 版本都可用。本例选用 **`12`**。（**注意**：这只是因为我个人喜欢最新的 LTS（长期支持）版本，其他受支持的版本应该也能正常工作。）  
- **包管理器**：应用项目通常用一个文件锁定所有依赖项（Node 模块）的版本，以保证项目可复现。`package-lock.json` 对应“NPM”包管理器，`yarn.lock` 对应“Yarn”。本例的归档两个文件都有，大概意味着两种包管理器都能用。这里选用 NPM（纯粹是个人决定 :-）。  

### 总结 {#总结}

综上，采用以下版本：  

- Electron: **7**  
- Node: **12**  
- 包管理器：**NPM**

还有一步准备工作。如上所述，这个 port 会用到仍在开发中的 `.mk` 文件所提供的功能。先把这些文件取下来，复制到 ports 目录里。  

```sh,label=sh
git clone https://github.com/tagattie/FreeBSD-Electron.git
cp FreeBSD-Electron/Mk/Uses/*.mk ${PORTSDIR}/Mk/Uses
```  

现在可以开始创建 port 了。  

## 移植 {#移植}

>**注意**
>
>完整的 port 见[我复刻的 Ports 仓库](https://github.com/tagattie/freebsd-ports/tree/master/multimedia/ytmdesktop)。想快速看看它长什么样，可以点开链接。  

### 初始化 port {#初始化-port}

首先初始化 port，例如执行以下命令。（**注意**：这里用的是 `ports-mgmt/porttools`。）  

```sh,label=sh
cd ${PORTSDIR}
port create multimedia/ytmdesktop
```  

### 放置 `package.json` 和锁定文件 {#放置-package-json-和锁定文件}

把应用源码归档中的 `package.json` 和 `package-lock.json` 复制到 port 的 `files/packagejsons` 目录。  

```sh,label=sh
cd multimedia/ytmdesktop
mkdir -p files/packagejsons
cp /path/to/archive/ytmdesktop-1.8.2/package*.json files/packagejsons
```  

### 为什么需要这样做？ {#为什么需要这样做}

我觉得，移植基于 Electron 的应用最麻烦的环节大概就是准备分发文件。官方 port 必须能用 Poudriere 构建。这意味着所有分发文件（包括应用依赖的全部 Node 模块）都要预先下载，并用校验和文件（`distinfo`）验证完整性。  

使用 NPM 的项目会在 `package.json` 和 `package-lock.json` 中列出所有模块依赖。辅助 `.mk` 文件据此“预取”应用需要的全部 Node 模块，打包成单个归档文件，须经校验和验证。  

所以你不用手动处理 Node 模块的分发文件。执行 `make makesum` 时，Ports 基础设施会自动完成这些模块的命名、获取和校验。

### 编写 Makefile {#编写-makefile}

现在来写 Makefile。我只介绍与 Electron 相关的部分。完整的 Makefile 见[我复刻的仓库](https://github.com/tagattie/freebsd-ports/blob/master/multimedia/ytmdesktop/Makefile)。  

有三个重要变量需要指定：`USES`、`USE_NODE` 和 `USE_ELECTRON`。先看 `USES` 和 `USE_NODE`。定义这两个变量后，指定的 Electron 版本、Node 版本和包管理器会自动加入必要的依赖项。  

```makefile,label=makefile
USES=           electron:7 node:12,build
USE_NODE=       npm
```  

接下来的 `USE_ELECTRON` 变量关系到所提供功能的核心，我会详细解释这些特性。  

```makefile,label=makefile
USE_ELECTRON=   prefetch extract prebuild build:builder
PREFETCH_TIMESTAMP=     1582793516
```  

- `prefetch`：启用后，如果 `${DISTDIR}` 中没有分发文件，fetch 阶段会用预先保存的 `package.json` 和 `package-lock.json` 下载应用依赖的所有 Node 模块。下载的 Node 模块会打包成一个自动命名的 tar 文件，作为 `DISTFILES` 之一。  
  - `PREFETCH_TIMESTAMP`：如果使用 `prefetch` 功能，就必须定义这个变量。它是一个时间戳，会赋给 tar 归档中的每个目录、文件和链接，以保证归档可复现。可用 `date '+%s'` 取得合适的值。  
- `extract`：启用后，extract 阶段会把预取的 Node 模块安装到 port 的工作源码目录。  
- `prebuild`：启用后，build 阶段会针对指定版本的 Node 重新编译原生 Node 模块，让 Node 能执行这些原生模块来构建应用。此外，该功能还会在打包应用之前，针对指定版本的 Electron 重新编译原生 Node 模块。  

粗略地说，有了这三个特性，port 的构建过程相当于把 `npm install` 分成三个阶段来执行。  

最后一个特性负责打包应用，生成可分发的形式。按其网站介绍，常用工具有：

- [electron-forge](https://www.electronforge.io/)  
- [electron-builder](https://www.electron.build/)  
- [electron-packager](https://npm.im/electron-packager)  

目前，该特性支持 `electron-builder` 和 `electron-packager`（分别对应 `build:builder` 和 `build:packager`）。  

打包工具通常声明为开发依赖项。查看 `package.json` 的 `devDependencies`，可以找到这样一行：  

```json,label=json
"electron-builder": "^21.2.0"
```  

这说明该应用依赖 `electron-builder`。

我们已经快完成了，但还剩最后一件事。准备安装阶段是最费事的部分。你需要从零编写安装目标，主要步骤如下：  

- 为应用创建一个包装脚本；  
- 为应用创建 `.desktop` 入口文件；  
- 生成应用图标（除非源代码归档中已经包含了图标）；  
- 在 Makefile 中编写 `do-install` 目标。  

包装脚本的模板大致如下：  

```sh,label=sh
#! /bin/sh

export NODE_ENV=production
export ELECTRON_IS_DEV=0

electron%%ELECTRON_VER_MAJOR%% %%DATADIR%%/resources/app.asar $@
```  

在 `do-install` 目标里手动安装刚才创建的包装脚本、`.desktop` 文件和图标。另外，别忘了把打包工具生成的应用资源目录复制到 `${DATADIR}`。  

```makefile,label=makefile
do-install:
        # 将包装脚本、.desktop 入口文件和图标安装到适当位置
        # （此处省略部分代码）
        # 安装应用程序数据目录到 ${DATADIR}
        ${MKDIR} ${STAGEDIR}${DATADIR}
        cd ${WRKSRC}/dist/linux-unpacked && \
                ${COPYTREE_SHARE} resources ${STAGEDIR}${DATADIR}
```  

## 构建 {#构建}

最后，可以开始构建这个 port 了。  

```sh,label=sh
make makesum # 生成 distinfo
make build
```  

另外，打包该应用仍然需要 `pkg-descr` 和 `pkg-plist` 文件。由于这部分工作与 Electron 无关，就留给你自行完成。
