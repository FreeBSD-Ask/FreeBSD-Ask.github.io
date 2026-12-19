+++
title = "第 14 章 一个示例 Makefile"
template = "page.html"
weight = 121
date = 2026-12-17T09:43:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/porter-handbook/edit/main/di-14-zhang-makefile-shi-li.md"
nav_key = "porter/di-14-zhang-makefile-shi-li"
edit_path = "di-14-zhang-makefile-shi-li.md"
updated = "2026-12-17T09:43:05+08:00"
prev = { title = "13.20.杂项", path = "@/porter/di-13-zhang-gai-zuo-shi-mo-he-bu-gai-zuo-shi-mo/13.20.-za-xiang.md" }
next = { title = "15.1.PORTNAME 块", path = "@/porter/di-15-zhang-zai-port-makefile-zhong-bian-liang-de-shun-xu/15.1.-portname-kuai.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 14 章 一个示例 Makefile\n第 14 章 一个示例 Makefile { 第 14 章 一个示例 makefile} 下面是一个可用于创建新 Port 的 Makefile 示例。 所示的格式是推荐的格式：用于变量排序、小节之间空行等。这种格式的设计使最重要的信息容易找到。关于 lint、格式化和检查 Makefile 的工具，请参阅关于测试的那一章。 ① 用于描述 Port 本身和主站点的部分—— 以及 或 系列变量总是最前面，接着是 ，然后是 ，之后可以跟 。如需要， 和 紧随其后。然后是 、 和/或 ，之后视需要是 。 ② 如果不使用 宏，不要忘记末尾的斜杠（ ）。 ③ 如果源码不是标准的 “.tar.gz” 形式，请设置此项。 ④ 分布式补丁部分——可以为空。 ⑤ 如果分布式补丁不是相对于 制作的，可能需要调整此项。 ⑥ 维护者； 必需 ！这是自愿处理 Port 更新、构建故障的人，用户也可以向此人提问和报告缺陷。为尽可能保持 Ports 的质量，我们不接受指派给 “ports@FreeBSD.org” 的新 Port。 ⑦ 许可证——不应为空。 ⑧ 依赖——可以为空。 ⑨ 如果 Port 需要 GNU make 而不是默认的 FreeBSD （make(1)）来构建。例如，有些 X 应用程序需要运行 ，这时 Port 需要 。 ⑩ 本部分用于不属于上述任何类别的其他标准 bsd.port.mk 变量\n第 14 章 一个示例 Makefile {#第-14-章-一个示例-makefile}\nFreeBSD Port 开发者手册\n编辑日志\n译者说明\nFreeBSD Port 开发者手册\n目录\n1.1.简介\n2.1.制作新的 Port\n3.1.编写 Makefile\n3.2.编写描述文件\n3.3.创建校验和文件\n3.4.测试 Port\n3.5.用 portlint 来检查 Port\n3.6.提交新的 Port\n4.1.Port 工作原理\n4.2.获取源代码\n4.3.修改 Port\n4.4.打补丁\n4.5.配置\n4.6.处理用户输入\n5.1.原始来源"
+++
# 第 14 章 一个示例 Makefile {#第-14-章-一个示例-makefile}

下面是一个可用于创建新 Port 的 **Makefile** 示例。

所示的格式是推荐的格式：用于[变量排序](https://docs.freebsd.org/en/books/porters-handbook/order/#porting-order)、小节之间空行等。这种格式的设计使最重要的信息容易找到。关于 lint、格式化和检查 **Makefile** 的工具，请参阅[关于测试的那一章](https://docs.freebsd.org/en/books/porters-handbook/testing/#testing)。

```makefile,label=makefile
PORTNAME=	xdvi ①
DISTVERSION=	18.2
CATEGORIES=	print
MASTER_SITES=	${MASTER_SITE_XCONTRIB} ②
MASTER_SITE_SUBDIR=	applications
PKGNAMEPREFIX=	ja-
DISTNAME=	xdvi-pl18
EXTRACT_SUFX=	.tar.Z ③

PATCH_SITES=	ftp://ftp.sra.co.jp/pub/X11/japanese/ ④
PATCHFILES=	xdvi-18.patch1.gz xdvi-18.patch2.gz
PATCH_DIST_STRIP=	-p1 ⑤

MAINTAINER=	asami@FreeBSD.org ⑥
COMMENT=	DVI Previewer for the X Window System
WWW=		http://xdvi.sourceforge.net/

LICENSE=	BSD2CLAUSE ⑦
LICENSE_FILE=	${WRKSRC}/LICENSE

RUN_DEPENDS=	gs:print/ghostscript ⑧

USES=		gmake ⑨

⑩
IS_INTERACTIVE=	yes ⑪
WRKSRC=		${WRKDIR}/xdvi-new ⑫
GNU_CONFIGURE=	yes ⑬

⑭
OPTIONS_DEFINE=	DOCS EXAMPLES FOO
OPTIONS_DEFAULT=FOO
OPTIONS_SUB=	yes ⑮

FOO_DESC=		Enable foo support
FOO_CONFIGURE_ENABLE=	foo

⑯
MY_FAVORITE_RESPONSE=	"yeah, right"

⑰
pre-fetch:
	i go fetch something, yeah

post-patch:
	i need to do something after patch, great

pre-install:
	and then some more stuff before installing, wow

.include <bsd.port.mk> ⑱
```

① 用于描述 Port 本身和主站点的部分——`PORTNAME` 以及 `PORTVERSION` 或 `DISTVERSION*` 系列变量总是最前面，接着是 `CATEGORIES`，然后是 `MASTER_SITES`，之后可以跟 `MASTER_SITE_SUBDIR`。如需要，`PKGNAMEPREFIX` 和 `PKGNAMESUFFIX` 紧随其后。然后是 `DISTNAME`、`EXTRACT_SUFX` 和/或 `DISTFILES`，之后视需要是 `EXTRACT_ONLY`。

② 如果不使用 `MASTER_SITE_*` 宏，不要忘记末尾的斜杠（`/`）。

③ 如果源码不是标准的 “.tar.gz” 形式，请设置此项。

④ 分布式补丁部分——可以为空。

⑤ 如果分布式补丁不是相对于 `WRKSRC` 制作的，可能需要调整此项。

⑥ 维护者；*必需*！这是自愿处理 Port 更新、构建故障的人，用户也可以向此人提问和报告缺陷。为尽可能保持 Ports 的质量，我们不接受指派给 “[ports@FreeBSD.org](mailto:ports@FreeBSD.org)” 的新 Port。

⑦ 许可证——不应为空。

⑧ 依赖——可以为空。

⑨ 如果 Port 需要 GNU make 而不是默认的 FreeBSD `make`（[make(1)](https://man.freebsd.org/cgi/man.cgi?query=make&sektion=1&format=html)）来构建。例如，有些 X 应用程序需要运行 `xmkmf -a`，这时 Port 需要 `USES=imake`。

⑩ 本部分用于不属于上述任何类别的其他标准 **bsd.port.mk** 变量。

⑪ 如果 Port 在配置、构建、安装期间会提出交互式问题。

⑫ 如果它解包到 `DISTNAME` 以外的目录。

⑬ 如果它需要运行由 GNU autoconf 生成的 `configure` 脚本。

⑭ 本部分用于处理 Port 选项。

⑮ 如果选项会改变 [plist](https://docs.freebsd.org/en/books/porters-handbook/plist/#plist-sub) 中的文件列表，请设置 `OPTIONS_SUB`。

⑯ 下面规则中使用的非标准变量。

⑰ 特殊规则，按 Ports 框架调用它们的顺序排列。

⑱ 最后是收尾。
