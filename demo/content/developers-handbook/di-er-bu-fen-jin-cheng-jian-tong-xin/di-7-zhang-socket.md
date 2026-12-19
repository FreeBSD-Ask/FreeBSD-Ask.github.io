+++
title = "第 7 章 套接字"
template = "page.html"
weight = 11
date = 2026-12-11T16:29:52+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/developers-handbook/edit/main/di-er-bu-fen-jin-cheng-jian-tong-xin/di-7-zhang-socket.md"
nav_key = "developers-handbook/di-er-bu-fen-jin-cheng-jian-tong-xin/di-7-zhang-socket"
edit_path = "di-er-bu-fen-jin-cheng-jian-tong-xin/di-7-zhang-socket.md"
updated = "2026-12-11T16:29:52+08:00"
prev = { title = "第 6 章 回归测试与性能测试", path = "@/developers-handbook/di-yi-bu-fen-ji-chu/di-6-zhang-hui-gui-ce-shi-yu-xing-neng-ce-shi.md" }
next = { title = "第 8 章 IPv6 内部实现", path = "@/developers-handbook/di-er-bu-fen-jin-cheng-jian-tong-xin/di-8-zhang-ipv6-nei-bu-shi-xian.md" }
font_preload = [5, 6, 7, 8, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 7 章 套接字\n第 7 章 套接字 { 第 7 章 套接字} 7.1. 概述 { 7 1 概述} BSD 套接字把进程间通信提升到了一个新的层次。通信的进程不再必须运行在同一台机器上。它们仍然 可以 如此，但已经不必如此了。 这些进程不仅不必运行在同一台机器上，也不必运行在同一个操作系统下。多亏了 BSD 套接字，你的 FreeBSD 软件可以顺畅地与运行在 Macintosh® 上的程序、运行在 Sun™ 工作站上的另一个程序，乃至运行在 Windows® 2000 下的又一个程序协作，而它们都由一个基于以太网的局域网连接在一起。 但你的软件同样可以与运行在另一栋楼里、另一块大陆上、一艘潜艇里或一架航天飞机里的进程协作。 它还可以与并非属于计算机（至少不是严格意义上的计算机）、而是属于打印机、数码相机、医疗设备之类设备中的进程协作。几乎任何能够进行数字通信的东西都行。 7.2. 网络与多样性 { 7 2 网络与多样性} 我们已经暗示过网络的 多样性 。许多不同的系统必须彼此交谈，它们必须说同一种语言，而且还必须以相同的方式 理解 同一种语言。 人们常常以为 肢体语言 是通用的。但事实并非如此。在我十几岁的时候，父亲带我去了保加利亚。我们坐在索非亚一座公园里的桌旁，一个小贩走过来，想卖些烤杏仁给我们。 那时我还没学会多少保加利亚语，所以我没有说“不”，而是左右摇了摇头——这是表示 不 的“通用”肢\n第 7 章 套接字 {#第-7-章-套接字}\n7.1. 概述 {#_7-1-概述}\n7.2. 网络与多样性 {#_7-2-网络与多样性}\n7.3. 协议 {#_7-3-协议}\n7.4. 套接字模型 {#_7-4-套接字模型}\n7.5. 必需的套接字函数 {#_7-5-必需的套接字函数}\n7.5.1. 客户端与服务器的区别 {#_7-5-1-客户端与服务器的区别}\n7.5.1.1. 共同的组成部分 {#_7-5-1-1-共同的组成部分}\n7.5.1.1.1. `socket` {#_7-5-1-1-1-socket}\n7.5.1.1.2. `sockaddr` {#_7-5-1-1-2-sockaddr}\n7.5.1.2. 客户端函数 {#_7-5-1-2-客户端函数}\n7.5.1.2.1. `connect` {#_7-5-1-2-1-connect}\n7.5.1.2.2. 我们的第一个客户端 {#_7-5-1-2-2-我们的第一个客户端}\n7.5.1.3. 服务器函数 {#_7-5-1-3-服务器函数}\n7.5.1.3.1. `bind` {#_7-5-1-3-1-bind}\n7.5.1.3.2. `listen` {#_7-5-1-3-2-listen}\n7.5.1.3.3. `accept` {#_7-5-1-3-3-accept}\n7.5.1.3.4. 我们的第一个服务器 {#_7-5-1-3-4-我们的第一个服务器}\n./daytimed\n```\n./daytimed\n```\n7.6. 辅助函数 {#_7-6-辅助函数}\n7.6.1. `gethostbyname` {#_7-6-1-gethostbyname}\n7.6.2. `getservbyname` {#_7-6-2-getservbyname}\n7.7. 并发服务器 {#_7-7-并发服务器}\nFreeBSD 开发者手册\n目录\n商标\n概述\n第 1 章 简介\n第 2 章 编程工具\n第 3 章 安全编程\n第 4 章 本地化和国际化——L10N 和 I18N\n第 5 章 源代码树准则与规范\n第 6 章 回归测试与性能测试\n第 7 章 套接字\n第 8 章 IPv6 内部实现\n第 9 章 构建和安装 FreeBSD 内核\n第 10 章 内核调试\n参考文献"
+++
# 第 7 章 套接字 {#第-7-章-套接字}

## 7.1. 概述 {#_7-1-概述}

BSD 套接字把进程间通信提升到了一个新的层次。通信的进程不再必须运行在同一台机器上。它们仍然*可以*如此，但已经不必如此了。

这些进程不仅不必运行在同一台机器上，也不必运行在同一个操作系统下。多亏了 BSD 套接字，你的 FreeBSD 软件可以顺畅地与运行在 Macintosh® 上的程序、运行在 Sun™ 工作站上的另一个程序，乃至运行在 Windows® 2000 下的又一个程序协作，而它们都由一个基于以太网的局域网连接在一起。

但你的软件同样可以与运行在另一栋楼里、另一块大陆上、一艘潜艇里或一架航天飞机里的进程协作。

它还可以与并非属于计算机（至少不是严格意义上的计算机）、而是属于打印机、数码相机、医疗设备之类设备中的进程协作。几乎任何能够进行数字通信的东西都行。

## 7.2. 网络与多样性 {#_7-2-网络与多样性}

我们已经暗示过网络的*多样性*。许多不同的系统必须彼此交谈，它们必须说同一种语言，而且还必须以相同的方式*理解*同一种语言。

人们常常以为*肢体语言*是通用的。但事实并非如此。在我十几岁的时候，父亲带我去了保加利亚。我们坐在索非亚一座公园里的桌旁，一个小贩走过来，想卖些烤杏仁给我们。

那时我还没学会多少保加利亚语，所以我没有说“不”，而是左右摇了摇头——这是表示*不*的“通用”肢体语言。小贩立刻开始给我们装杏仁。

这时我才想起有人告诉过我，在保加利亚，摇头表示*是*。我赶紧改为一上一下地点头。小贩注意到了，收起他的杏仁，走开了。对一个不知内情的旁观者来说，我并没有改变肢体语言：我一直在用摇和点的语言。改变的是这种肢体语言的*含义*。起初，小贩和我把同一种语言解读成了完全不同的意思。我必须调整自己对那种语言的解读，小贩才能明白。

计算机之间也是如此：同样的符号可能有不同的，甚至截然相反的含义。因此，两台计算机要想互相理解，不仅要在同一种*语言*上取得一致，还要在这种语言的同一种*解读*上取得一致。

## 7.3. 协议 {#_7-3-协议}

各种编程语言往往有着复杂的语法，还使用许多由多个字母构成的保留字（这使人类程序员容易理解），而数据通信的语言却往往非常简洁。它们不用多字节的词，而常常使用一个个单独的*比特*。这有一个非常有说服力的理由：数据在你计算机*内部*传输的速度接近光速，而在两台计算机之间传输往往要慢得多。

由于数据通信中使用的语言如此简洁，我们通常把它们称为*协议*，而不是语言。

当数据从一台计算机传输到另一台时，它总是用到不止一个协议。这些协议是*分层的*。可以把数据比作洋葱的内部：你得一层层剥开好几层“皮”才能拿到数据。用一张图来说明最清楚：

![layers](https://docs.freebsd.org/images/books/developers-handbook/layers.png)

**图 1. 协议层**

在这个例子中，我们正试图从通过以太网连接的某个网页上获取一张图片。

这张图片由原始数据构成，它不过是一串 RGB 值，我们的软件可以处理这些值，即将其转换为图像并显示在显示器上。

可惜的是，我们的软件无法知道这些原始数据是如何组织的：它是一串 RGB 值，还是一串灰度强度，又或者是 CMYK 编码的颜色？数据是用 8 位量表示的，还是 16 位，或者干脆是 4 位？图片由多少行多少列组成？某些像素是否需要透明？

我想你已经明白我的意思了……

为了告诉我们的软件如何处理原始数据，它被编码成了 PNG 文件。它也可以是 GIF 或 JPEG，但它是 PNG。

而 PNG 就是一个协议。

这时，我能听到你们当中有些人嚷嚷：“不，它不是！它是一种文件格式！”

嗯，它当然是一种文件格式。但从数据通信的角度看，文件格式就是一种协议：文件结构就是一门*语言*，而且还是一门极其简洁的语言，它与我们的*进程*沟通数据是如何组织的。所以，它是一个*协议*。

可惜，如果收到的只有 PNG 文件，我们的软件就会面临一个大问题：它凭什么知道这些数据表示的是一张图片，而不是某种文本，或者也许是一段声音，或者别的什么？其次，它凭什么知道这张图片是 PNG 格式，而不是 GIF、JPEG 或别的什么图像格式？

为了获得这些信息，我们用到了另一个协议：HTTP。这个协议能确切告诉我们，这些数据表示的是一张图片，而且用的是 PNG 协议。它还能告诉我们别的信息，但这里我们只聚焦于协议层次。

于是，现在我们有了一个包裹在 PNG 协议里、再包裹在 HTTP 协议里的数据。我们是怎么从服务器那里把它弄来的？

是通过以太网上的 TCP/IP。没错，这又是三个协议。这回我不再继续由内向外地讲，而是转去讲以太网，原因很简单：这样解释其余部分更容易。

以太网是一种有趣的在*局域网*（LAN）内连接计算机的系统。每台计算机都有一块*网络接口卡*（NIC），它带有一个唯一的 48 位 ID，称为*地址*。世界上没有哪两块以太网 NIC 拥有相同的地址。

这些 NIC 彼此相连。每当一台计算机想与同一以太网 LAN 内的另一台计算机通信时，它就在网络上发送一条消息。每块 NIC 都会看到这条消息。但作为以太网*协议*的一部分，数据中包含了目标 NIC 的地址（以及其他信息）。因此，所有网络接口卡中只有一块会留意它，其余的都会忽略它。

但并不是所有计算机都连接在同一个网络上。仅仅因为我们是通过自己的以太网收到的数据，并不意味着它就源自我们自己的局域网。它可能来自某个经由互联网与我们自己的网络相连的其他网络（甚至可能根本不是基于以太网的）。

所有数据都是通过 IP 在互联网上传送的，IP 是*互联网协议*（Internet Protocol）的缩写。它的基本作用是让我们知道数据从哪里来、该往哪里去。它并不*保证*我们一定能收到数据，只保证如果我们确实收到了，就能知道它来自哪里。

即使我们确实收到了数据，IP 也不保证我们会按另一台计算机发送时的顺序收到各个数据块。所以，举例来说，我们可能先收到图像的中央，再收到左上角，而右下角来得更晚。

是 TCP（*传输控制协议*）要求发送方重发任何丢失的数据，并把这些数据全部按正确顺序排列好。

总而言之，一台计算机要让另一台计算机知道一张图片长什么样，一共用了*五个*不同的协议。我们收到的数据被包裹在 PNG 协议里，而它又被包裹在 HTTP 协议里，再被包裹在 TCP 协议里，再被包裹在 IP 协议里，最后被包裹在以太网协议里。

哦，顺便说一句，这一路上大概还牵涉到另外好几个协议。例如，如果我们的 LAN 是通过拨号连接到互联网的，那么它就在调制解调器上使用了 PPP 协议，而调制解调器又使用了各种调制解调器协议中的一种（或几种），等等，等等，等等……

作为一名开发者，你现在应该会问：“我到底该怎么应付这一切？”

算你走运，你*并不*需要应付这一切。你*确实*要应付其中的一部分，但不是全部。具体来说，你不必操心物理连接（在我们的例子里是以太网，可能还有 PPP 等等）。你也不必处理互联网协议或传输控制协议。

换句话说，你无需做任何事情就能从另一台计算机接收数据。好吧，你确实得*请求*它，但那几乎和打开一个文件一样简单。

一旦收到数据，如何处置它就取决于你了。在我们的例子里，你需要理解 HTTP 协议和 PNG 文件结构。

打个比方，所有网络互连协议都变成了一片灰色地带：与其说是我们不明白它如何运作，不如说是我们不再关心它了。套接字接口替我们处理了这片灰色地带：

![slayers](https://docs.freebsd.org/images/books/developers-handbook/slayers.png)

**图 2. 套接字覆盖的协议层**

我们只需理解那些告诉我们如何*解读数据*的协议，而不必理解如何从另一个进程*接收*数据，也不必理解如何把数据*发送*给另一个进程。

## 7.4. 套接字模型 {#_7-4-套接字模型}

BSD 套接字建立在基本的 UNIX® 模型之上：*一切皆文件*。于是在我们的例子里，套接字可以说让我们收到一个*HTTP 文件*。接下来就由我们从里面提取出*PNG 文件*。

由于网络互连的复杂性，我们不能简单地使用 `open` 系统调用或 `open()` C 函数。相反，我们需要采取若干步骤来“打开”一个套接字。

然而，一旦完成这些步骤，我们就可以开始像对待任何*文件描述符*那样对待*套接字*：我们可以从中 `read`，向它 `write`，对它 `pipe`，最终把它 `close`。

## 7.5. 必需的套接字函数 {#_7-5-必需的套接字函数}

虽然 FreeBSD 提供了多种操作套接字的函数，但“打开”一个套接字我们只需*四个*。而在某些情况下，我们只需两个。

### 7.5.1. 客户端与服务器的区别 {#_7-5-1-客户端与服务器的区别}

通常，基于套接字的数据通信的其中一端是*服务器*，另一端是*客户端*。

#### 7.5.1.1. 共同的组成部分 {#_7-5-1-1-共同的组成部分}

##### 7.5.1.1.1. `socket` {#_7-5-1-1-1-socket}

客户端和服务器都要用到的那个函数是 [socket(2)](https://man.freebsd.org/cgi/man.cgi?query=socket&sektion=2&format=html)。它的声明如下：

```c,label=c
int socket(int domain, int type, int protocol);
```

返回值与 `open` 的类型相同，都是整数。FreeBSD 从与文件句柄相同的池中分配它的值。正因如此，套接字才能像文件一样被对待。

`domain` 参数告诉系统你想让它使用哪个*协议族*。这样的协议族有很多，有些是厂商特有的，有些则非常通用。它们声明在 **sys/socket.h** 中。

UDP、TCP 以及其他互联网协议（IPv4）请使用 `PF_INET`。

`type` 参数定义了五个取值，同样位于 **sys/socket.h** 中。它们全都以 “`SOCK_`” 开头。最常见的是 `SOCK_STREAM`，它告诉系统你要的是*可靠的流式交付服务*（与 `PF_INET` 一起使用时就是 TCP）。

如果你请求 `SOCK_DGRAM`，你要的就是*无连接的数据报交付服务*（在我们的例子里是 UDP）。

如果你想亲自掌管低层协议（例如 IP），甚至掌管网络接口（例如以太网），那就需要指定 `SOCK_RAW`。

最后，`protocol` 参数取决于前两个参数，而且并不总是有意义。在这种情况下，就把它的值取为 `0`。

>**注意**
>
>**未连接的套接字**
>
> 我们在 `socket` 函数中自始至终都没有指定要连接到哪个其他系统。我们新创建的套接字保持*未连接*状态。
>
> 这是有意为之：打个电话的比方，我们刚刚把调制解调器接到了电话线上。我们既没有告诉调制解调器去拨号，也没有告诉它电话铃响时去接听。

##### 7.5.1.1.2. `sockaddr` {#_7-5-1-1-2-sockaddr}

套接字家族的各种函数都期望得到（用 C 的术语说，指向）一小块内存的地址。**sys/socket.h** 中的各种 C 声明把它称为 `struct sockaddr`。这个结构在同名文件中这样声明：

```c,label=c
/*
 * Structure used by kernel to store most
 * addresses.
 */
struct sockaddr {
	unsigned char	sa_len;		/* total length */
	sa_family_t	sa_family;	/* address family */
	char		sa_data[14];	/* actually longer; address value */
};
#define	SOCK_MAXADDRLEN	255		/* longest possible addresses */
```

请注意 `sa_data` 字段声明得多么*含糊*，它只是一个 `14` 字节的数组，而注释则暗示实际上可能不止 `14` 个字节。

这种含糊是刻意为之的。套接字是一个非常强大的接口。尽管大多数人也许只把它当作互联网接口——如今大多数应用大概也正是这么用的——但套接字可用于几乎*任何*种类的进程间通信，而互联网（更准确地说，IP）只是其中一种。

**sys/socket.h** 把套接字将处理的各种协议类型称为*地址族*，并把它们列在 `sockaddr` 的定义之前：

```c,label=c
/*
 * Address families.
 */
#define	AF_UNSPEC	0		/* unspecified */
#define	AF_LOCAL	1		/* local to host (pipes, portals) */
#define	AF_UNIX		AF_LOCAL	/* backward compatibility */
#define	AF_INET		2		/* internetwork: UDP, TCP, etc. */
#define	AF_IMPLINK	3		/* arpanet imp addresses */
#define	AF_PUP		4		/* pup protocols: e.g. BSP */
#define	AF_CHAOS	5		/* mit CHAOS protocols */
#define	AF_NS		6		/* XEROX NS protocols */
#define	AF_ISO		7		/* ISO protocols */
#define	AF_OSI		AF_ISO
#define	AF_ECMA		8		/* European computer manufacturers */
#define	AF_DATAKIT	9		/* datakit protocols */
#define	AF_CCITT	10		/* CCITT protocols, X.25 etc */
#define	AF_SNA		11		/* IBM SNA */
#define AF_DECnet	12		/* DECnet */
#define AF_DLI		13		/* DEC Direct data link interface */
#define AF_LAT		14		/* LAT */
#define	AF_HYLINK	15		/* NSC Hyperchannel */
#define	AF_APPLETALK	16		/* Apple Talk */
#define	AF_ROUTE	17		/* Internal Routing Protocol */
#define	AF_LINK		18		/* Link layer interface */
#define	pseudo_AF_XTP	19		/* eXpress Transfer Protocol (no AF) */
#define	AF_COIP		20		/* connection-oriented IP, aka ST II */
#define	AF_CNT		21		/* Computer Network Technology */
#define pseudo_AF_RTIP	22		/* Help Identify RTIP packets */
#define	AF_IPX		23		/* Novell Internet Protocol */
#define	AF_SIP		24		/* Simple Internet Protocol */
#define	pseudo_AF_PIP	25		/* Help Identify PIP packets */
#define	AF_ISDN		26		/* Integrated Services Digital Network*/
#define	AF_E164		AF_ISDN		/* CCITT E.164 recommendation */
#define	pseudo_AF_KEY	27		/* Internal key-management function */
#define	AF_INET6	28		/* IPv6 */
#define	AF_NATM		29		/* native ATM access */
#define	AF_ATM		30		/* ATM */
#define pseudo_AF_HDRCMPLT 31		/* Used by BPF to not rewrite headers
					 * in interface output routine
					 */
#define	AF_NETGRAPH	32		/* Netgraph sockets */
#define	AF_SLOW		33		/* 802.3ad slow protocol */
#define	AF_SCLUSTER	34		/* Sitara cluster protocol */
#define	AF_ARP		35
#define	AF_BLUETOOTH	36		/* Bluetooth sockets */
#define	AF_MAX		37
```

IP 用的是 AF_INET。它是常量 `2` 的符号。

正是 `sockaddr` 的 `sa_family` 字段中列出的那个*地址族*，决定了 `sa_data` 中那些名字含糊的字节究竟该如何使用。

具体来说，只要*地址族*是 AF_INET，凡是要用到 `sockaddr` 的地方，我们都可以改用 **netinet/in.h** 中的 `struct sockaddr_in`：

```c,label=c
/*
 * Socket address, internet style.
 */
struct sockaddr_in {
	uint8_t		sin_len;
	sa_family_t	sin_family;
	in_port_t	sin_port;
	struct	in_addr sin_addr;
	char	sin_zero[8];
};
```

我们可以这样把它的组织方式可视化：

![sain](https://docs.freebsd.org/images/books/developers-handbook/sain.png)

**图 3. sockaddr_in 结构**

三个重要的字段是 `sin_family`（结构的第 1 个字节）、`sin_port`（位于第 2、3 字节的一个 16 位值），以及 `sin_addr`（IP 地址的 32 位整数表示，存放在第 4 至 7 字节）。

现在，让我们试着把它填好。假设我们要为 *daytime* 协议写一个客户端，该协议只规定它的服务器会把一个表示当前日期和时间的文本字符串写到 13 号端口上。我们想用 TCP/IP，所以需要在地址族字段中指定 `AF_INET`。`AF_INET` 被定义为 `2`。我们使用 `132.163.96.1` 这个 IP 地址，它是美国联邦政府的授时服务器（`time.nist.gov`）。

![sainfill](https://docs.freebsd.org/images/books/developers-handbook/sainfill.png)

**图 4. sockaddr_in 的具体示例**

顺便一提，`sin_addr` 字段声明为 `struct in_addr` 类型，它在 **netinet/in.h** 中定义：

```c,label=c
/*
 * Internet address (a structure for historical reasons)
 */
struct in_addr {
	in_addr_t s_addr;
};
```

此外，`in_addr_t` 是一个 32 位整数。

`132.163.96.1` 不过是一种把 32 位整数表达出来的方便写法，即从*最高有效*字节开始，依次列出它的全部 8 位字节。

到目前为止，我们一直把 `sockaddr` 当作一种抽象来看待。我们的计算机并不把 `short` 整数存为单个 16 位实体，而是存为两个字节的序列。同样，它把 32 位整数存为四个字节的序列。

假设我们写出了这样的代码：

```c,label=c
sa.sin_family      = AF_INET;
sa.sin_port        = 13;
sa.sin_addr.s_addr = (((((132 << 8) | 163) << 8) | 96) << 8) | 1;
```

结果会是什么样子呢？

嗯，这当然要看情况。在 Pentium® 或其他基于 x86 的计算机上，它看起来是这样：

![sainlsb](https://docs.freebsd.org/images/books/developers-handbook/sainlsb.png)

**图 5. Intel 系统上的 sockaddr_in**

在不同的系统上，它可能看起来是这样：

![sainmsb](https://docs.freebsd.org/images/books/developers-handbook/sainmsb.png)

**图 6. MSB 系统上的 sockaddr_in**

而在 PDP 上，它可能又是另一种样子。不过，上面这两种是如今最常用的两种方式。

通常，为了写出可移植的代码，程序员会假装这些差异并不存在。他们也确实能蒙混过关（除非是用汇编语言编程）。可惜的是，在为套接字编程时，你就没那么容易蒙混过去了。

为什么？

因为在与另一台计算机通信时，你通常并不知道它存储数据时是*最高有效字节*（MSB）在前，还是*最低有效字节*（LSB）在前。

你也许会纳闷：“那么，套接字不会替我处理这个吗？”

不会。

这个回答起初也许会让你吃惊，但请记住，通用套接字接口只理解 `sockaddr` 结构中的 `sa_len` 和 `sa_family` 字段。你不必担心那里的字节序（当然，在 FreeBSD 上 `sa_family` 只有 1 个字节，但许多其他 UNIX® 系统没有 `sa_len`，而是用 2 个字节表示 `sa_family`，并且期望数据以该计算机原生的字节序来排列）。

但就套接字而言，其余的数据不过是 `sa_data[14]` 而已。套接字会依据*地址族*，把这些数据原样转发到目的地。

确实，当我们填入一个端口号时，是因为我们希望另一台计算机知道我们在请求哪个服务。而当我们作为服务器时，我们读取端口号，是为了知道另一台计算机期望我们提供什么服务。无论哪种情况，套接字都只需把端口号当作数据转发出去，它不会以任何方式去解释它。

同理，我们填入 IP 地址，是为了告诉沿途每一方把我们的数据发往何处。套接字同样只是把它当作数据转发出去。

正因如此，我们（*程序员*，而不是*套接字*）才必须区分我们计算机所用的字节序，与发送数据给另一台计算机时所采用的习惯字节序。

我们把计算机所用的字节序称为*主机字节序*，或者干脆叫*主机序*。

有一个约定，在 IP 上发送多字节数据时*MSB 在前*。我们把它称为*网络字节序*，或者干脆叫*网络序*。

那么，如果我们为基于 Intel 的计算机编译上面的代码，我们的*主机字节序*会产生：

![sainlsb](https://docs.freebsd.org/images/books/developers-handbook/sainlsb.png)

**图 7. Intel 系统上的主机字节序**

但*网络字节序*要求我们把数据 MSB 在前地存储：

![sainmsb](https://docs.freebsd.org/images/books/developers-handbook/sainmsb.png)

**图 8. 网络字节序**

遗憾的是，我们的*主机序*与*网络序*恰恰相反。

我们有好几种办法来处理它。一种是*颠倒*代码中的那些值：

```c,label=c
sa.sin_family      = AF_INET;
sa.sin_port        = 13 << 8;
sa.sin_addr.s_addr = (((((1 << 8) | 96) << 8) | 163) << 8) | 132;
```

这会*诱使*编译器以*网络字节序*来存储数据。在某些情况下，这恰恰是正确的做法（例如用汇编语言编程时）。然而在大多数情况下，这会带来问题。

假设你用 C 写了一个基于套接字的程序。你知道它将在 Pentium® 上运行，于是把所有的常量都反过来填，强行让它们成为*网络字节序*。程序运行得很好。

然后有一天，你那台可靠的老 Pentium® 变成了一台生锈的老 Pentium®。你换了一台*主机序*与*网络序*相同的系统。你需要重新编译所有软件。你所有的软件继续良好地运行，唯独你写的那一个程序例外。

这时你早已忘记，自己曾把所有常量都强行设成了*主机序*的反面。你花上一段宝贵的时光揪头发、把你知道的（以及一些你编造的）所有神明的名字都骂了个遍、拿一根泡沫棒敲显示器，并举行其他所有传统的仪式，试图弄明白一个一直运行得如此良好的东西怎么突然就完全不工作了。

最终，你想通了，骂了两句脏话，然后开始重写你的代码。

算你走运，你不是第一个面对这个问题的人。别人早已创建了 [htons(3)](https://man.freebsd.org/cgi/man.cgi?query=htons&sektion=3&format=html) 和 [htonl(3)](https://man.freebsd.org/cgi/man.cgi?query=htonl&sektion=3&format=html) 这两个 C 函数，分别用于把 `short` 和 `long` 从*主机字节序*转换为*网络字节序*；还有 [ntohs(3)](https://man.freebsd.org/cgi/man.cgi?query=ntohs&sektion=3&format=html) 和 [ntohl(3)](https://man.freebsd.org/cgi/man.cgi?query=ntohl&sektion=3&format=html) 两个 C 函数，用于反向转换。

在*MSB 优先*的系统上，这些函数什么也不做。在*LSB 优先*的系统上，它们把值转换成正确的顺序。

所以，无论你的软件在哪个系统上编译，只要使用这些函数，你的数据最终都会以正确的顺序发出。

#### 7.5.1.2. 客户端函数 {#_7-5-1-2-客户端函数}

通常由客户端发起与服务器的连接。客户端知道它将要呼叫哪台服务器：它知道服务器的 IP 地址，也知道服务器所在的*端口*。这就好比拿起电话拨号（*地址*），等有人接听后，再请求找负责 wingdings 的人（*端口*）。

##### 7.5.1.2.1. `connect` {#_7-5-1-2-1-connect}

客户端创建套接字后，需要把它连接到远程系统上的某个特定端口。它使用 [connect(2)](https://man.freebsd.org/cgi/man.cgi?query=connect&sektion=2&format=html)：

```c,label=c
int connect(int s, const struct sockaddr *name, socklen_t namelen);
```

`s` 参数是套接字，也就是 `socket` 函数返回的值。`name` 是指向 `sockaddr` 的指针，这个结构我们已经详细讨论过了。最后，`namelen` 告诉系统我们的 `sockaddr` 结构有多少字节。

如果 `connect` 成功，它返回 `0`。否则返回 `-1`，并把错误代码存入 `errno`。

`connect` 失败的原因有很多。例如，在尝试建立互联网连接时，IP 地址可能不存在，或者主机可能已经宕机，或者只是太忙，或者它根本没有在指定端口上监听的服务。又或者它会直接*拒绝*对特定代码的任何请求。

##### 7.5.1.2.2. 我们的第一个客户端 {#_7-5-1-2-2-我们的第一个客户端}

现在我们已经掌握了足够的知识，可以编写一个非常简单的客户端，它从 `132.163.96.1` 获取当前时间并打印到 **stdout**。

```c,label=c
/*
 * daytime.c
 *
 * Programmed by G. Adam Stanislav
 */
#include <stdio.h>
#include <string.h>
#include <sys/types.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <unistd.h>

int main() {
  int s, bytes;
  struct sockaddr_in sa;
  char buffer[BUFSIZ+1];

  if ((s = socket(PF_INET, SOCK_STREAM, 0)) < 0) {
    perror("socket");
    return 1;
  }

  memset(&sa, '\0', sizeof(sa));

  sa.sin_family = AF_INET;
  sa.sin_port = htons(13);
  sa.sin_addr.s_addr = htonl((((((132 << 8) | 163) << 8) | 96) << 8) | 1);
  if (connect(s, (struct sockaddr *)&sa, sizeof sa) < 0) {
    perror("connect");
    close(s);
    return 2;
  }

  while ((bytes = read(s, buffer, BUFSIZ)) > 0)
    write(1, buffer, bytes);

  close(s);
  return 0;
}
```

来吧，把它输入编辑器，保存为 **daytime.c**，然后编译并运行：

```sh,label=sh
% cc -O3 -o daytime daytime.c
% ./daytime

52079 01-06-19 02:29:25 50 0 1 543.9 UTC(NIST) *
%
```

在这个例子中，日期是 2001 年 6 月 19 日，时间是 02:29:25 UTC。自然，你的结果会有所不同。

#### 7.5.1.3. 服务器函数 {#_7-5-1-3-服务器函数}

典型的服务器不会主动发起连接。相反，它等待客户端呼叫它并请求服务。它不知道客户端何时会来，也不知道会有多少个客户端来。前一刻它也许只是静静地耐心等着，下一刻就可能发现自己被一群同时呼叫进来的客户端淹没。

套接字接口提供了三个基本函数来处理这种情况。

##### 7.5.1.3.1. `bind` {#_7-5-1-3-1-bind}

端口就像电话线路上的分机：拨完号码后，你再拨分机号才能找到特定的人或部门。

IP 端口共有 65535 个，但服务器通常只处理打进其中一个端口的请求。这就像告诉电话总机的接线员：我们现在在上班，可以在某个特定分机接听电话。我们用 [bind(2)](https://man.freebsd.org/cgi/man.cgi?query=bind&sektion=2&format=html) 告诉套接字我们想服务哪个端口。

```c,label=c
int bind(int s, const struct sockaddr *addr, socklen_t addrlen);
```

除了在 `addr` 中指定端口之外，服务器还可以包括自己的 IP 地址。不过，它也可以只用符号常量 INADDR_ANY 来表示：无论自己的 IP 地址是什么，都将处理发往该指定端口的所有请求。这个符号以及其他几个类似的符号都声明在 **netinet/in.h** 中：

```c,label=c
#define	INADDR_ANY		(u_int32_t)0x00000000
```

假设我们要为 TCP/IP 上的 *daytime* 协议写一个服务器。回想一下，它使用 13 号端口。我们的 `sockaddr_in` 结构将如下所示：

![sainserv](https://docs.freebsd.org/images/books/developers-handbook/sainserv.png)

**图 9. 示例服务器的 sockaddr_in**

##### 7.5.1.3.2. `listen` {#_7-5-1-3-2-listen}

继续我们办公室电话的比喻：在告诉电话总机接线员你会在哪个分机之后，你现在走进办公室，确认自己的电话已经插好、铃声响着。此外，你还要确保呼叫等待已启用，这样即使你正在和别人通话，也能听见电话铃响。

服务器通过 [listen(2)](https://man.freebsd.org/cgi/man.cgi?query=listen&sektion=2&format=html) 函数来确保这一切。

```c,label=c
int listen(int s, int backlog);
```

这里，`backlog` 变量告诉套接字：当你正忙于处理上一个请求时，可以接受多少个新到的请求。换句话说，它决定了待处理连接队列的最大长度。

##### 7.5.1.3.3. `accept` {#_7-5-1-3-3-accept}

在听到电话铃响之后，你接起电话，接受这通呼叫。于是你就和客户端建立起了连接。这条连接会一直保持活动，直到你或你的客户端挂断。

服务器通过 [accept(2)](https://man.freebsd.org/cgi/man.cgi?query=accept&sektion=2&format=html) 函数接受连接。

```c,label=c
int accept(int s, struct sockaddr *addr, socklen_t *addrlen);
```

注意这一次 `addrlen` 是一个指针。这是必要的，因为在这种情况下，是由套接字来填写 `addr`（即 `sockaddr_in` 结构）的。

返回值是一个整数。实际上，`accept` 返回的是一个*新套接字*。你将用这个新套接字与客户端通信。

那旧套接字怎么样了呢？它继续监听更多的请求（还记得我们传给 `listen` 的 `backlog` 变量吗？），直到我们 `close` 它为止。

而这个新套接字只用于通信，它处于完全连接的状态。我们不能再把它传给 `listen` 去试图接受额外的连接。

##### 7.5.1.3.4. 我们的第一个服务器 {#_7-5-1-3-4-我们的第一个服务器}

我们的第一个服务器会比第一个客户端复杂一些：不仅要用到更多的套接字函数，还得把它写成守护进程。

实现这一点的最佳做法，是在绑定端口之后创建一个*子进程*。主进程随即退出，把控制权交还给 shell（或任何调用它的程序）。

子进程调用 `listen`，然后启动一个死循环：接受一个连接、为它服务，最后关闭它的套接字。

```c,label=c
/*
 * daytimed - a port 13 server
 *
 * Programmed by G. Adam Stanislav
 * June 19, 2001
 */
#include <stdio.h>
#include <string.h>
#include <time.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/socket.h>
#include <netinet/in.h>

#define BACKLOG 4

int main() {
    int s, c;
    socklen_t b;
    struct sockaddr_in sa;
    time_t t;
    struct tm *tm;
    FILE *client;

    if ((s = socket(PF_INET, SOCK_STREAM, 0)) < 0) {
        perror("socket");
        return 1;
    }

    memset(&sa, '\0', sizeof(sa));

    sa.sin_family = AF_INET;
    sa.sin_port   = htons(13);

    if (INADDR_ANY)
        sa.sin_addr.s_addr = htonl(INADDR_ANY);

    if (bind(s, (struct sockaddr *)&sa, sizeof sa) < 0) {
        perror("bind");
        return 2;
    }

    switch (fork()) {
        case -1:
            perror("fork");
            return 3;
        default:
            close(s);
            return 0;
        case 0:
            break;
    }

    listen(s, BACKLOG);

    for (;;) {
        b = sizeof sa;

        if ((c = accept(s, (struct sockaddr *)&sa, &b)) < 0) {
            perror("daytimed accept");
            return 4;
        }

        if ((client = fdopen(c, "w")) == NULL) {
            perror("daytimed fdopen");
            return 5;
        }

        if ((t = time(NULL)) < 0) {
            perror("daytimed time");
            return 6;
        }

        tm = gmtime(&t);
        fprintf(client, "%.4i-%.2i-%.2iT%.2i:%.2i:%.2iZ\n",
            tm->tm_year + 1900,
            tm->tm_mon + 1,
            tm->tm_mday,
            tm->tm_hour,
            tm->tm_min,
            tm->tm_sec);

        fclose(client);
    }
}
```

我们首先创建一个套接字。然后把 `sa` 中的 `sockaddr_in` 结构填好。注意 INADDR_ANY 是有条件地使用的：

```c,label=c
if (INADDR_ANY)
        sa.sin_addr.s_addr = htonl(INADDR_ANY);
```

它的值是 `0`。由于我们刚用 `memset` 把整个结构设成了零，再把它设为 `0` 就是多余的。但如果我们把代码移植到某个 INADDR_ANY 或许并非零的系统上，就需要把它赋给 `sa.sin_addr.s_addr`。大多数现代 C 编译器都足够聪明，能看出 INADDR_ANY 是一个常量。只要它为零，编译器就会把整个条件语句从代码中优化掉。

成功调用 `bind` 之后，我们就准备使自己变成一个*守护进程*：用 `fork` 创建一个子进程。无论父进程还是子进程，`s` 变量都是我们的套接字。父进程不需要它，于是调用 `close`，然后返回 `0`，告知它自己的父进程自己已成功终止。

与此同时，子进程在后台继续工作。它调用 `listen`，把 backlog 设为 `4`。这里不需要一个很大的值，因为 *daytime* 并不是一个很多客户端会频繁请求的协议，而且它反正能瞬间处理完每个请求。

最后，守护进程启动一个死循环，执行以下步骤：

1. 调用 `accept`。它会在这里一直等到有客户端联系它。此时它会收到一个新套接字 `c`，可以用它来与这个特定的客户端通信。
2. 用 C 函数 `fdopen` 把这个套接字从低层的*文件描述符*转换为 C 风格的 `FILE` 指针。这样才能在之后使用 `fprintf`。
3. 检查时间，并把它以 *ISO 8601* 格式打印到 `client` “文件”中。然后用 `fclose` 关闭该文件。这也会自动关闭套接字。

我们可以把这一套*推广*开来，作为许多其他服务器的模型：

![serv](https://docs.freebsd.org/images/books/developers-handbook/serv.png)

**图 10. 顺序服务器**

这张流程图适用于*顺序服务器*，即一次只能为一个客户端服务的服务器，正如我们的 *daytime* 服务器那样。只有当客户端与服务器之间并不存在真正的“对话”时，才能这样做：服务器一旦检测到与客户端的连接，就发出去一些数据，然后关闭连接。整个操作可能只需几纳秒，就此结束。

这张流程图的优点在于，除了父进程 `fork` 之后、退出之前的那短暂一刻，始终只有一个*进程*处于活动状态：我们的服务器不会占用太多内存和其他系统资源。

注意我们在流程图中加上了*初始化守护进程*。我们自己的守护进程无需初始化，但这是程序流程中一个很好的位置，可以用来设置任何 `signal` 处理函数、打开我们可能需要的文件，等等。

流程图中的几乎一切都可以原封不动地用在许多不同的服务器上。*serve*（服务）这一块是例外。我们把它看作一个“黑箱”，即某种专门为你的服务器设计、然后“插进其余部分”的东西。

并非所有协议都这么简单。许多协议会先收到客户端的一个请求，回复它，然后从同一个客户端再收到另一个请求。因此，它们事先并不知道要为该客户端服务多久。这类服务器通常会为每个客户端启动一个新进程。在新进程为它的客户端服务期间，守护进程可以继续监听更多的连接。

现在来吧，把上面的源代码保存为 **daytimed.c**（按照惯例，守护进程的名字以字母 `d` 结尾）。编译好之后，试着运行它：

```sh,label=sh
% ./daytimed
bind: Permission denied
%
```

这是怎么回事？你可能会想起来，*daytime* 协议使用 13 号端口。而 1024 以下的所有端口都保留给超级用户（否则任何人都能启动一个守护进程，假装提供某个常用端口的服务，从而造成安全漏洞）。

以超级用户身份再试一次：

```sh,label=sh
# ./daytimed
#
```

什么……什么也没有？我们再试一次：

```sh,label=sh
# ./daytimed

bind: Address already in use
#
```

每个端口在同一时刻只能被一个程序绑定。我们第一次尝试其实成功了：它启动了子守护进程，然后悄无声息地返回。它仍在运行，并会继续运行下去，直到你杀掉它、它的某个系统调用失败，或者你重启系统。

好，我们知道它在后台运行了。可它工作正常吗？我们怎么知道它是一个正常的 *daytime* 服务器呢？很简单：

```sh,label=sh
% telnet localhost 13

Trying ::1...
telnet: connect to address ::1: Connection refused
Trying 127.0.0.1...
Connected to localhost.
Escape character is '^]'.
2001-06-19T21:04:42Z
Connection closed by foreign host.
%
```

telnet 先试了新的 IPv6，失败了。它改用 IPv4 重试，成功了。这个守护进程工作正常。

如果你能通过 telnet 访问另一台 UNIX® 系统，就可以用它来测试远程访问服务器。我的计算机没有静态 IP 地址，所以我是这样做的：

```sh,label=sh
% who

whizkid          ttyp0   Jun 19 16:59   (216.127.220.143)
xxx              ttyp1   Jun 19 16:06   (xx.xx.xx.xx)
% telnet 216.127.220.143 13

Trying 216.127.220.143...
Connected to r47.bfm.org.
Escape character is '^]'.
2001-06-19T21:31:11Z
Connection closed by foreign host.
%
```

它又成功了。用域名能行吗？

```sh,label=sh
% telnet r47.bfm.org 13

Trying 216.127.220.143...
Connected to r47.bfm.org.
Escape character is '^]'.
2001-06-19T21:31:40Z
Connection closed by foreign host.
%
```

顺便说一句，telnet 是在我们的守护进程关闭套接字之后才打印 *Connection closed by foreign host* 这条消息的。这向我们表明，代码中的 `fclose(client);` 确实如宣传的那样起了作用。

## 7.6. 辅助函数 {#_7-6-辅助函数}

FreeBSD 的 C 库包含许多用于套接字编程的辅助函数。例如，在我们的示例客户端里，把 `time.nist.gov` 的 IP 地址硬编码了进去。但我们并不总是知道 IP 地址。即便知道，让用户能够输入 IP 地址甚至域名，也会让我们的软件灵活得多。

### 7.6.1. `gethostbyname` {#_7-6-1-gethostbyname}

虽然没有办法把域名直接传给任何套接字函数，但 FreeBSD 的 C 库提供了 [gethostbyname(3)](https://man.freebsd.org/cgi/man.cgi?query=gethostbyname&sektion=3&format=html) 和 [gethostbyname2(3)](https://man.freebsd.org/cgi/man.cgi?query=gethostbyname2&sektion=3&format=html) 函数，它们声明在 **netdb.h** 中。

```c,label=c
struct hostent * gethostbyname(const char *name);
struct hostent * gethostbyname2(const char *name, int af);
```

两者都返回一个指向 `hostent` 结构的指针，其中包含关于该域名的丰富信息。就我们的目的而言，该结构的 `h_addr_list[0]` 字段指向一段 `h_length` 字节的正确地址，且已经以*网络字节序*存储。

这让我们能写出一个灵活得多——也有用得多——的 daytime 程序版本：

```c,label=c
/*
 * daytime.c
 *
 * Programmed by G. Adam Stanislav
 * 19 June 2001
 */
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/socket.h>
#include <netinet/in.h>
#include <netdb.h>

int main(int argc, char *argv[]) {
  int s, bytes;
  struct sockaddr_in sa;
  struct hostent *he;
  char buf[BUFSIZ+1];
  char *host;

  if ((s = socket(PF_INET, SOCK_STREAM, 0)) < 0) {
    perror("socket");
    return 1;
  }

  memset(&sa, '\0', sizeof(sa));

  sa.sin_family = AF_INET;
  sa.sin_port = htons(13);

  host = (argc > 1) ? argv[1] : "time.nist.gov";

  if ((he = gethostbyname(host)) == NULL) {
    herror(host);
    return 2;
  }

  memcpy(&sa.sin_addr, he->h_addr_list[0], he->h_length);

  if (connect(s, (struct sockaddr *)&sa, sizeof sa) < 0) {
    perror("connect");
    return 3;
  }

  while ((bytes = read(s, buf, BUFSIZ)) > 0)
    write(1, buf, bytes);

  close(s);
  return 0;
}
```

现在我们可以在命令行上输入一个域名（或 IP 地址，两种方式都行），程序就会试着连接到它的 *daytime* 服务器。否则，它仍会默认使用 `time.nist.gov`。不过，即便在这种情况下，我们也会用 `gethostbyname` 而不是硬编码 `132.163.96.1`。这样，即便其 IP 地址将来变了，我们也仍然找得到它。

由于从本地服务器获取时间几乎不花时间，你可以连着运行两次 daytime：第一次从 `time.nist.gov` 取时间，第二次从你自己的系统取时间。然后你可以比较结果，看看你的系统时钟有多精确：

```sh,label=sh
% daytime ; daytime localhost

52080 01-06-20 04:02:33 50 0 0 390.2 UTC(NIST) *
2001-06-20T04:02:35Z
%
```

如你所见，我的系统比 NIST 时间快了 2 秒。

### 7.6.2. `getservbyname` {#_7-6-2-getservbyname}

有时你可能不确定某个服务用的是哪个端口。在这种情况下，同样声明在 **netdb.h** 中的 [getservbyname(3)](https://man.freebsd.org/cgi/man.cgi?query=getservbyname&sektion=3&format=html) 函数就派上大用场了：

```c,label=c
struct servent * getservbyname(const char *name, const char *proto);
```

`servent` 结构中有 `s_port`，它包含正确的端口，且已经在*网络字节序*中。

假如我们不知道 *daytime* 服务的正确端口，本可以这样找到它：

```c,label=c
struct servent *se;
  ...
  if ((se = getservbyname("daytime", "tcp")) == NULL {
    fprintf(stderr, "Cannot determine which port to use.\n");
    return 7;
  }
  sa.sin_port = se->s_port;
```

你通常是知道端口的。但如果你正在开发一个新协议，可能会在一个非官方端口上测试它。总有一天，你会给这个协议及其端口做登记（别处不登记，至少也会登记在你的 **/etc/services** 里，而 `getservbyname` 正是在那里查找）。在上面的代码里，与其返回一个错误，不如直接使用那个临时端口号。一旦你把该协议列进 **/etc/services**，你的软件就能自己找到它的端口，而无需你重写代码。

## 7.7. 并发服务器 {#_7-7-并发服务器}

与顺序服务器不同，*并发服务器*必须能同时为多个客户端服务。例如，一个*聊天服务器*可能会为某个特定客户端连续服务好几个小时——它不能等到服务完一个客户端之后再去服务下一个。

这就要求我们的流程图作出重大改变：

![serv2](https://docs.freebsd.org/images/books/developers-handbook/serv2.png)

**图 11. 并发服务器**

我们把*服务*从*守护进程*移到了它自己的*服务器进程*里。不过，由于每个子进程都继承所有打开的文件（而套接字被当作文件对待），新进程不仅继承了那个“已接受的句柄”，即 `accept` 调用返回的套接字，还继承了*顶层套接字*，即顶层进程在开头打开的那个套接字。

然而，*服务器进程*并不需要这个套接字，应当立即 `close` 它。同样，*守护进程*也不再需要那个*已接受的套接字*，它不应当、而且*必须* `close` 它——否则，它迟早会把可用的*文件描述符*耗尽。

*服务器进程*完成服务后，应当关闭那个*已接受的套接字*。它现在不再返回 `accept`，而是直接退出。

在 UNIX® 下，进程并不会真正地*退出*，而是*返回*到它的父进程。通常，父进程会 `wait` 它的子进程，并获得一个返回值。然而，我们的*守护进程*不能只是停下等待，那样就违背了创建额外进程的全部意义。但如果它从不 `wait`，它的子进程就会变成*僵尸*——不再具有功能，却仍在四处游荡。

为此，*守护进程*需要在它的*初始化守护进程*阶段设置*信号处理函数*。至少必须处理 SIGCHLD 信号，这样守护进程才能把僵尸的返回值从系统中清除，并释放它们占用的系统资源。

这就是为什么我们的流程图里现在有一个*处理信号*框，而它不与任何其他框相连。顺便一提，许多服务器还会处理 SIGHUP，并通常把它解读为超级用户发来的信号，表示它们应当重新读取自己的配置文件。这让我们无需杀掉并重启这些服务器，就能更改设置。
