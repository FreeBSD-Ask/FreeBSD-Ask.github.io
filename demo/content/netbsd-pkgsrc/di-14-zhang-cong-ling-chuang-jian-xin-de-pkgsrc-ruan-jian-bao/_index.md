+++
title = "第 14 章 从零创建新的 pkgsrc 软件包"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-14-zhang-cong-ling-chuang-jian-xin-de-pkgsrc-ruan-jian-bao/index.md"
nav_key = "netbsd-pkgsrc/di-14-zhang-cong-ling-chuang-jian-xin-de-pkgsrc-ruan-jian-bao/index"
edit_path = "di-14-zhang-cong-ling-chuang-jian-xin-de-pkgsrc-ruan-jian-bao/index.md"
updated = "2026-12-17T11:01:24+08:00"
prev = { title = "13.17.其他有用的目标", path = "@/netbsd-pkgsrc/di-13-zhang-gou-jian-guo-cheng/13.17.-qi-ta-you-yong-de-mu-biao.md" }
next = { title = "14.1.常见的软件包类型", path = "@/netbsd-pkgsrc/di-14-zhang-cong-ling-chuang-jian-xin-de-pkgsrc-ruan-jian-bao/14.1.-chang-jian-de-ruan-jian-bao-lei-xing.md" }
font_preload = [5, 6, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 14 章 从零创建新的 pkgsrc 软件包\n第 14 章 从零创建新的 pkgsrc 软件包 { 第 14 章 从零创建新的 pkgsrc 软件包} 当你发现某个软件包尚未进入 pkgsrc 时，多半会有一个可下载源码的 URL。从这个 URL 出发，创建软件包只需几个步骤。 1. 在 mk.conf 中设置 ，以启用基本质量检查。 2. 安装 meta pkgs/pkg developer 软件包，它会安装 、 、 与 等工具： 3. 选择一个顶层目录作为放置软件包的分类。也可以创建自己的目录（例如名为 local 的目录）。切换到该分类目录： 4. 运行 程序，把分发文件的 URL（多数情况下是 .tar.gz 文件）作为参数传入。它会下载分发文件，并根据分发文件的内容创建软件包所需的文件： 5. 检查解压出的文件，确定软件包的依赖。理想情况下，某个 README 文件中会提到这些信息，但情况可能不同。对每个依赖，查明它在 pkgsrc 中的位置；如果该目录中有名为 buildlink3.mk 的文件，就在软件包 Makefile 的最后一行之前加入一行来引入该文件。如果 buildlink3.mk 文件不存在，必须先创建它。 buildlink3.mk 文件确保提供该软件包的头文件和库。 如果你只需要依赖软件包中的二进制文件，请在 Makefile 中加入一行 ，指定依赖的版本以及在 pkgsrc 中的位置。该行应放在\n第 14 章 从零创建新的 pkgsrc 软件包 {#第-14-章-从零创建新的-pkgsrc-软件包}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 14 章 从零创建新的 pkgsrc 软件包 {#第-14-章-从零创建新的-pkgsrc-软件包}

当你发现某个软件包尚未进入 pkgsrc 时，多半会有一个可下载源码的 URL。从这个 URL 出发，创建软件包只需几个步骤。

1. 在 **mk.conf** 中设置 `PKG_DEVELOPER=yes`，以启用基本质量检查。
2. 安装 **meta-pkgs/pkg_developer** 软件包，它会安装 `url2pkg`、`pkglint`、`pkgvi` 与 `mkpatches` 等工具：

```sh,label=sh
$ cd /usr/pkgsrc
$ (cd meta-pkgs/pkg_developer && bmake update)
```

3. 选择一个顶层目录作为放置软件包的分类。也可以创建自己的目录（例如名为 **local** 的目录）。切换到该分类目录：

```sh,label=sh
$ cd category
```

4. 运行 `url2pkg` 程序，把分发文件的 URL（多数情况下是 **.tar.gz** 文件）作为参数传入。它会下载分发文件，并根据分发文件的内容创建软件包所需的文件：

```sh,label=sh
$ url2pkg https://www.example.org/packages/package-1.0.tar.gz
```

5. 检查解压出的文件，确定软件包的依赖。理想情况下，某个 **README** 文件中会提到这些信息，但情况可能不同。对每个依赖，查明它在 pkgsrc 中的位置；如果该目录中有名为 **buildlink3.mk** 的文件，就在软件包 **Makefile** 的最后一行之前加入一行来引入该文件。如果 **buildlink3.mk** 文件不存在，必须先创建它。**buildlink3.mk** 文件确保提供该软件包的头文件和库。

   如果你只需要依赖软件包中的二进制文件，请在 Makefile 中加入一行 `DEPENDS`，指定依赖的版本以及在 pkgsrc 中的位置。该行应放在第三段。如果依赖只在构建软件包时需要，而使用软件包时不需要，请使用 `TOOL_DEPENDS` 或 `BUILD_DEPENDS` 而不是 `DEPENDS`。`TOOL_DEPENDS` 与 `BUILD_DEPENDS` 的区别出现在交叉编译时：`TOOL_DEPENDS` 是*原生*软件包，即为构建软件包所在平台构建的软件包；`BUILD_DEPENDS` 是*目标*软件包，即为软件包所针对平台构建的软件包。还有 `TEST_DEPENDS`，它指定的依赖只用于在原生平台上用上游项目自带的测试套件测试所构建的软件包。你的软件包可能如下所示：

```sh,label=sh
[...]

TOOL_DEPENDS+=  libxslt-[0-9]*:../../textproc/libxslt
DEPENDS+=       screen-[0-9]*:../../misc/screen
DEPENDS+=       screen>=4.0:../../misc/screen

[...]

.include "../../category/package/buildlink3.mk"
.include "../../devel/glib2/buildlink3.mk"
.include "../../mk/bsd.pkg.mk"
```

6. 运行 `pkglint` 查看还需要做什么才能使软件包成为“好”的软件包。如果不明白 pkglint 的警告想说什么，可以试试 `pkglint --explain` 或 `pkglint -e`，它们会输出额外解释。
7. 许多情况下软件包尚不能直接构建。最常见情况的说明见下一节[第 14.1 节：常见的软件包类型](@/netbsd-pkgsrc/di-14-zhang-cong-ling-chuang-jian-xin-de-pkgsrc-ruan-jian-bao/14.1.-chang-jian-de-ruan-jian-bao-lei-xing.md)。遵循那里的说明后，希望你能回到这里继续。
8. 运行 `bmake clean` 清除工作目录中已解压的文件。除这些文件外，工作目录中还保存了许多缓存文件和其他系统信息，在你编辑 **Makefile** 之后它们可能已过时。
9. 现在运行 `bmake` 构建软件包。此阶段可能出现的各种问题，请参阅[第 21 章：让软件包正常工作](@/netbsd-pkgsrc/di-21-zhang-rang-ruan-jian-bao-zheng-chang-gong-zuo/_index.md)。如果解压出的软件包文件需要修复，请多轮运行以下命令：

```sh,label=sh
$ bmake
$ pkgvi ${WRKSRC}/some/file/that/does/not/compile
$ mkpatches
$ bmake mps
$ bmake clean
```

10. 软件包构建成功后，下一步是安装。运行 `bmake install`，并希望一切正常。
11. 到目前为止，包含软件包所安装文件列表的 **PLIST** 文件几乎是空的。运行 `bmake print-PLIST >PLIST` 生成一个可能正确的列表。用你喜欢的文本编辑器检查该文件，看列表是否合理。
12. 再次运行 `pkglint`，检查生成的 **PLIST** 是否包含无用内容。
13. 运行 `bmake install` 时，软件包已被登记到已安装文件数据库，但文件列表为空。要修正这一点，请运行 `bmake deinstall`，然后再次运行 `bmake install`。现在软件包会按 **PLIST** 中的文件列表登记。
14. 运行 `bmake clean update`，一步重新执行上述所有步骤，确保 PLIST 正确且整个软件包按预期创建。
15. 运行 `pkglint`，看是否还有遗留事项。
16. 把软件包提交到 pkgsrc-wip 或主 pkgsrc；见[第 23 章：提交与入库](@/netbsd-pkgsrc/di-23-zhang-ti-jiao-yu-ru-ku/_index.md)。
