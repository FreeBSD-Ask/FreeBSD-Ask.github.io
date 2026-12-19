+++
title = "使用 FreeBSD 源代码树中的语言服务器进行开发"
template = "page.html"
weight = 37
date = 2026-12-15T21:02:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/shi-yong-freebsd-yuan-dai-ma-shu-zhong-de-yu-yan-fu-wu-qi-jin-xing-kai-fa.md"
nav_key = "project-articles/shi-yong-freebsd-yuan-dai-ma-shu-zhong-de-yu-yan-fu-wu-qi-jin-xing-kai-fa"
edit_path = "shi-yong-freebsd-yuan-dai-ma-shu-zhong-de-yu-yan-fu-wu-qi-jin-xing-kai-fa.md"
updated = "2026-12-15T21:02:44+08:00"
prev = { title = "vinum 卷管理器", path = "@/project-articles/vinum-juan-guan-li-qi.md" }
next = { title = "IPsec VPN", path = "@/project-articles/ipsec-vpn.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 33, 257]
critical_text = "使用 FreeBSD 源代码树中的语言服务器进行开发\n使用 FreeBSD 源代码树中的语言服务器进行开发 { 使用 freebsd 源代码树中的语言服务器进行开发} 原文：Use Language Servers for Development in the FreeBSD Src Tree 摘要 { 摘要} 在 FreeBSD src 树中使用语言服务器进行开发，可以获得精确的跳转到定义与代码补全结果。本指南说明在 FreeBSD src 树中配置语言服务器以索引源代码的步骤。 1. 简介 { 1 简介} 本指南介绍如何为 FreeBSD src 树配置语言服务器，让它执行源代码索引。文中给出 Vim/NeoVim 与 VSCode 的操作步骤。如果你使用其他文本编辑器，可以把本指南当作参考，再自行查找你所偏爱编辑器中的等效命令。 2. 系统要求 { 2 系统要求} 要按本指南操作，需要先安装若干必备组件：语言服务器（ 或 ），以及可选的编译数据库。 语言服务器的安装可以通过 完成，也可以通过 Ports 完成。若选择 ，则还需安装 。 用 安装 ： 若要使用 ，则需安装 （示例命令使用 ，具体版本由你选择）： 通过 Ports 安装时，请从下列各类别中挑选一套合用的工具组合： 语言服务器实现 devel/ccls devel/llvm12（其他版本也可以，新版本更好。若使用其他版本，请把 换成 clangdN。） 编辑器 edi\n使用 FreeBSD 源代码树中的语言服务器进行开发 {#使用-freebsd-源代码树中的语言服务器进行开发}\n摘要 {#摘要}\n1. 简介 {#_1-简介}\n2. 系统要求 {#_2-系统要求}\npkg install ccls\npkg install llvm15\n3. 编辑器设置 {#_3-编辑器设置}\n3.1. Vim/Neovim {#_3-1-vim-neovim}\n3.1.1. LSP 客户端插件 {#_3-1-1-lsp-客户端插件}\nmkdir -p ~/.config/nvim/pack/lsp/start\ngit clone https://github.com/prabirshrestha/vim-lsp ~/.config/nvim/pack/lsp/start/vim-lsp\nmkdir -p ~/.vim/pack/lsp/start\ngit clone https://github.com/prabirshrestha/vim-lsp ~/.vim/pack/lsp/start/vim-lsp\n3.2. VSCode {#_3-2-vscode}\n3.2.1. LSP 客户端插件 {#_3-2-1-lsp-客户端插件}\n4. 编译数据库 {#_4-编译数据库}\n4.1. 生成器 {#_4-1-生成器}\n4.1.1. 使用 scan-build-py {#_4-1-1-使用-scan-build-py}\n4.1.1.1. 安装 {#_4-1-1-1-安装}\ngit clone https://github.com/llvm/llvm-project /path/to/llvm-project\n4.1.1.2. 用法 {#_4-1-1-2-用法}\nintercept-build --append make buildworld buildkernel -j`sysctl -n hw.ncpu`\n4.1.2. 使用 devel/bear {#_4-1-2-使用-devel-bear}\n4.1.2.1. 用法 {#_4-1-2-1-用法}\nbear --append -- make buildworld buildkernel -j`sysctl -n hw.ncpu`\n5. 最后 {#_5-最后}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 使用 FreeBSD 源代码树中的语言服务器进行开发 {#使用-freebsd-源代码树中的语言服务器进行开发}

- 原文：[Use Language Servers for Development in the FreeBSD Src Tree](https://docs.freebsd.org/en/articles/freebsd-src-lsp/)

## 摘要 {#摘要}

在 FreeBSD src 树中使用语言服务器进行开发，可以获得精确的跳转到定义与代码补全结果。本指南说明在 FreeBSD src 树中配置语言服务器以索引源代码的步骤。

## 1. 简介 {#_1-简介}

本指南介绍如何为 FreeBSD src 树配置语言服务器，让它执行源代码索引。文中给出 Vim/NeoVim 与 VSCode 的操作步骤。如果你使用其他文本编辑器，可以把本指南当作参考，再自行查找你所偏爱编辑器中的等效命令。

## 2. 系统要求 {#_2-系统要求}

要按本指南操作，需要先安装若干必备组件：语言服务器（`ccls` 或 `clangd`），以及可选的编译数据库。

语言服务器的安装可以通过 `pkg` 完成，也可以通过 Ports 完成。若选择 `clangd`，则还需安装 `llvm`。

用 `pkg` 安装 `ccls`：

```sh,label=sh
# pkg install ccls
```

若要使用 `clangd`，则需安装 `llvm`（示例命令使用 `llvm15`，具体版本由你选择）：

```sh,label=sh
# pkg install llvm15
```

通过 Ports 安装时，请从下列各类别中挑选一套合用的工具组合：

- 语言服务器实现

  - [devel/ccls](https://cgit.freebsd.org/ports/tree/devel/ccls/)
  - [devel/llvm12](https://cgit.freebsd.org/ports/tree/devel/llvm12/)（其他版本也可以，新版本更好。若使用其他版本，请把 `clangd12` 换成 clangdN。）

- 编辑器

  - [editors/vim](https://cgit.freebsd.org/ports/tree/editors/vim/)
  - [editors/neovim](https://cgit.freebsd.org/ports/tree/editors/neovim/)
  - [editors/vscode](https://cgit.freebsd.org/ports/tree/editors/vscode/)

- 编译数据库生成器

  - [devel/python](https://cgit.freebsd.org/ports/tree/devel/python/)（用于 llvm 的 scan-build-py 实现）
  - [devel/py-pip](https://cgit.freebsd.org/ports/tree/devel/py-pip/)（用于 rizsotto 的 scan-build 实现）
  - [devel/bear](https://cgit.freebsd.org/ports/tree/devel/bear/)

## 3. 编辑器设置 {#_3-编辑器设置}

### 3.1. Vim/Neovim {#_3-1-vim-neovim}

#### 3.1.1. LSP 客户端插件 {#_3-1-1-lsp-客户端插件}

本例中两款编辑器都使用内置的插件管理器，所用的 LSP 客户端插件是 [prabirshrestha/vim-lsp](https://github.com/prabirshrestha/vim-lsp)。

为 Neovim 配置该 LSP 客户端插件：

```sh,label=sh
# mkdir -p ~/.config/nvim/pack/lsp/start
# git clone https://github.com/prabirshrestha/vim-lsp ~/.config/nvim/pack/lsp/start/vim-lsp
```

Vim 的做法如下：

```sh,label=sh
# mkdir -p ~/.vim/pack/lsp/start
# git clone https://github.com/prabirshrestha/vim-lsp ~/.vim/pack/lsp/start/vim-lsp
```

要在编辑器中启用 LSP 客户端插件，使用 Neovim 时把下列片段加入 **~/.config/nvim/init.vim**，使用 Vim 时则加入 **~/.vim/vimrc**：

对于 ccls：

```vim,label=vim
au User lsp_setup call lsp#register_server({
    \ 'name': 'ccls',
    \ 'cmd': {server_info->['ccls']},
    \ 'allowlist': ['c', 'cpp', 'objc'],
    \ 'initialization_options': {
    \     'cache': {
    \         'hierarchicalPath': v:true
    \     }
    \ }})
```

对于 clangd：

```vim,label=vim
au User lsp_setup call lsp#register_server({
    \ 'name': 'clangd',
    \ 'cmd': {server_info->['clangd15', '--background-index', '--header-insertion=never']},
    \ 'allowlist': ['c', 'cpp', 'objc'],
    \ 'initialization_options': {},
    \ })
```

视你安装的 `clangd` 版本，可能需要改动 `server-info`，让它指向正确的二进制文件。

关于如何设置按键绑定与代码补全，请参考 [vim-lsp 的 README](https://github.com/prabirshrestha/vim-lsp/blob/master/README.md#registering-servers)。clangd 的官方网站是 [clangd.llvm.org](https://clangd.llvm.org)，ccls 的代码仓库位于 [MaskRay/ccls](https://github.com/MaskRay/ccls/)。

以下是按键绑定与代码补全的参考设置。把下列片段加入 **~/.config/nvim/init.vim**，Vim 用户则加入 **~/.vim/vimrc**：

```vim,label=vim
function! s:on_lsp_buffer_enabled() abort
    setlocal omnifunc=lsp#complete
    setlocal completeopt-=preview
    setlocal keywordprg=:LspHover

    nmap <buffer> <C-]> <plug>(lsp-definition)
    nmap <buffer> <C-W>] <plug>(lsp-peek-definition)
    nmap <buffer> <C-W><C-]> <plug>(lsp-peek-definition)
    nmap <buffer> gr <plug>(lsp-references)
    nmap <buffer> <C-n> <plug>(lsp-next-reference)
    nmap <buffer> <C-p> <plug>(lsp-previous-reference)
    nmap <buffer> gI <plug>(lsp-implementation)
    nmap <buffer> go <plug>(lsp-document-symbol)
    nmap <buffer> gS <plug>(lsp-workspace-symbol)
    nmap <buffer> ga <plug>(lsp-code-action)
    nmap <buffer> gR <plug>(lsp-rename)
    nmap <buffer> gm <plug>(lsp-signature-help)
endfunction

augroup lsp_install
    au!
    autocmd User lsp_buffer_enabled call s:on_lsp_buffer_enabled()
augroup END
```

### 3.2. VSCode {#_3-2-vscode}

#### 3.2.1. LSP 客户端插件 {#_3-2-1-lsp-客户端插件}

启动语言服务器守护进程需要 LSP 客户端插件。按 `Ctrl+Shift+X` 打开扩展的在线搜索面板，运行 clangd 时输入 `llvm-vs-code-extensions.vscode-clangd`，运行 ccls 时输入 `ccls-project.ccls`。

接着按 `Ctrl+Shift+P` 打开编辑器命令面板，在其中输入 `Preferences: Open Settings (JSON)` 并按 `Enter`，打开 **settings.json**。视所用的语言服务器实现，把下列两组 JSON 键值对之一加入 **settings.json**：

对于 clangd：

```json,label=json
[
    /* 你的现有配置开始 */
    ...
    /* 你的现有配置结束 */
    "clangd.arguments": [
        "--background-index",
        "--header-insertion=never"
    ],
    "clangd.path": "clangd12"
]
```

对于 ccls：

```json,label=json
[
    /* 你的现有配置开始 */
    ...
    /* 你的现有配置结束 */
    "ccls.cache.hierarchicalPath": true
]
```

## 4. 编译数据库 {#_4-编译数据库}

编译数据库包含一个编译命令对象数组，每个对象描述编译某个源文件的方式。编译数据库文件通常名为 **compile_commands.json**。语言服务器的各种实现借助该数据库建立索引。

编译数据库文件格式的细节，请参考 [JSON Compilation Database Format Specification](https://clang.llvm.org/docs/JSONCompilationDatabase.html#format)。

### 4.1. 生成器 {#_4-1-生成器}

#### 4.1.1. 使用 scan-build-py {#_4-1-1-使用-scan-build-py}

##### 4.1.1.1. 安装 {#_4-1-1-1-安装}

scan-build-py 提供的 `intercept-build` 工具用于生成编译数据库。

先安装 [devel/python](https://cgit.freebsd.org/ports/tree/devel/python/) 以获得 Python 解释器。从 LLVM 获取 `intercept-build`：

```sh,label=sh
# git clone https://github.com/llvm/llvm-project /path/to/llvm-project
```

其中 **/path/to/llvm-project/** 是你为仓库选定的路径。为便于使用，可在 shell 配置文件中建立别名：

```sh,label=sh
alias intercept-build='/path/to/llvm-project/clang/tools/scan-build-py/bin/intercept-build'
```

[rizsotto/scan-build](https://github.com/rizsotto/scan-build) 可以替代 LLVM 的 scan-build-py。LLVM 中的 scan-build-py 正是由 rizsotto/scan-build 合并进 LLVM 代码树的。这个实现可以通过 `pip install --user scan-build` 安装，`intercept-build` 脚本默认放在 **~/.local/bin** 中。

##### 4.1.1.2. 用法 {#_4-1-1-2-用法}

在 FreeBSD src 树的顶层目录中，用 `intercept-build` 生成编译数据库：

```sh,label=sh
# intercept-build --append make buildworld buildkernel -j`sysctl -n hw.ncpu`
```

`--append` 选项让 `intercept-build` 读取已有的编译数据库（若存在），并把结果追加进去。命令键重复的条目会被合并。生成的编译数据库默认以 **compile_commands.json** 为名保存在当前工作目录中。

#### 4.1.2. 使用 devel/bear {#_4-1-2-使用-devel-bear}

##### 4.1.2.1. 用法 {#_4-1-2-1-用法}

在 FreeBSD src 树的顶层目录中，用 `bear` 生成编译数据库：

```sh,label=sh
# bear --append -- make buildworld buildkernel -j`sysctl -n hw.ncpu`
```

`--append` 选项让 `bear` 读取已有的编译数据库（若存在），并把结果追加进去。命令键重复的条目会被合并。生成的编译数据库默认以 **compile_commands.json** 为名保存在当前工作目录中。

## 5. 最后 {#_5-最后}

编译数据库生成之后，打开 FreeBSD src 树中的任意源文件，LSP 服务器守护进程也会随之在后台启动。首次打开 src 树中的源文件时，LSP 服务器要给出完整结果需要明显更长的时间，因为它必须先完成初始的后台索引，把编译数据库里列出的全部条目逐一编译。不过，语言服务器守护进程不会索引未出现在编译数据库中的源文件，因此，未在 `make` 过程中编译的源文件不会得到完整的结果。
