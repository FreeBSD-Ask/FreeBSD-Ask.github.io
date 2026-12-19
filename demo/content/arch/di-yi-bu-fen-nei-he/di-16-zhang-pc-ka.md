+++
title = "第 16 章 PC 卡"
template = "page.html"
weight = 22
date = 2026-12-17T09:28:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/di-yi-bu-fen-nei-he/di-16-zhang-pc-ka.md"
nav_key = "arch/di-yi-bu-fen-nei-he/di-16-zhang-pc-ka"
edit_path = "di-yi-bu-fen-nei-he/di-16-zhang-pc-ka.md"
updated = "2026-12-17T09:28:44+08:00"
prev = { title = "第 15 章 声音子系统", path = "@/arch/di-yi-bu-fen-nei-he/di-15-zhang-sheng-yin-zi-xi-tong.md" }
next = { title = "参考文献", path = "@/arch/di-er-bu-fen-fu-lu/can-kao-wen-xian.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 16 章 PC 卡\n第 16 章 PC 卡 { 第 16 章 pc 卡} 本章讨论为 PC Card 或 CardBus 设备编写设备驱动程序的 FreeBSD 机制。不过目前它只记录了如何向现有 pccard 驱动程序添加新设备。 16.1. 添加设备 { 16 1 添加设备} 设备驱动程序知道自己支持哪些设备。内核中有一张受支持设备的表，驱动程序用它来连接到设备。 16.1.1. 概述 { 16 1 1 概述} PC 卡以两种方式之一标识，二者都基于卡上存储的 卡信息结构 （CIS）。第一种方法是使用数字厂商号和产品号。第二种方法是使用同样包含在 CIS 中的易读字符串。PC Card 总线使用一个集中式数据库和一些宏来促进一种设计模式，帮助驱动程序编写者把设备与自己的驱动程序匹配。 原始设备制造商（OEM）通常为某款 PC Card 产品开发参考设计，然后把该设计卖给其他公司销售。这些公司改进设计，向目标受众或地区市场推销产品，并在卡上贴上自己的牌子。对物理卡的改进通常非常小，甚至根本没有改动。为强化品牌，这些厂商把公司名写入 CIS 空间中的易读字符串，但保持厂商 ID 和产品 ID 不变。 由于这种做法，FreeBSD 驱动程序通常依赖数字 ID 进行设备识别。使用数字 ID 和集中式数据库会使向系统添加卡 ID 和支持变得复杂。必须仔细检查卡究竟是谁制造的，尤其当看起来制造该卡的厂商在中央\n第 16 章 PC 卡 {#第-16-章-pc-卡}\n16.1. 添加设备 {#_16-1-添加设备}\n16.1.1. 概述 {#_16-1-1-概述}\n16.1.2. `pccarddevs` 的格式 {#_16-1-2-pccarddevs-的格式}\n16.1.3. 示例探测例程 {#_16-1-3-示例探测例程}\n16.1.4. 综合起来 {#_16-1-4-综合起来}\n16.1.5. 提交新设备 {#_16-1-5-提交新设备}\nFreeBSD 架构手册\n编辑日志\n译者说明\n目录\n商标\n概述\n第 1 章 引导和内核初始化\n第 2 章 内核中的锁\n第 3 章 内核对象\n第 4 章 jail 子系统\n第 5 章 SYSINIT 框架\n第 6 章 TrustedBSD MAC 框架\n第 7 章 虚拟内存系统\n第 8 章 SMPng 设计文档\n第 9 章 编写 FreeBSD 设备驱动程序\n第 10 章 ISA 设备驱动程序\n第 11 章 PCI 设备\n第 12 章 公共存取模型 SCSI 控制器\n第 13 章 USB 设备\n第 14 章 Newbus"
+++
# 第 16 章 PC 卡 {#第-16-章-pc-卡}

本章讨论为 PC Card 或 CardBus 设备编写设备驱动程序的 FreeBSD 机制。不过目前它只记录了如何向现有 pccard 驱动程序添加新设备。

## 16.1. 添加设备 {#_16-1-添加设备}

设备驱动程序知道自己支持哪些设备。内核中有一张受支持设备的表，驱动程序用它来连接到设备。

### 16.1.1. 概述 {#_16-1-1-概述}

PC 卡以两种方式之一标识，二者都基于卡上存储的*卡信息结构*（CIS）。第一种方法是使用数字厂商号和产品号。第二种方法是使用同样包含在 CIS 中的易读字符串。PC Card 总线使用一个集中式数据库和一些宏来促进一种设计模式，帮助驱动程序编写者把设备与自己的驱动程序匹配。

原始设备制造商（OEM）通常为某款 PC Card 产品开发参考设计，然后把该设计卖给其他公司销售。这些公司改进设计，向目标受众或地区市场推销产品，并在卡上贴上自己的牌子。对物理卡的改进通常非常小，甚至根本没有改动。为强化品牌，这些厂商把公司名写入 CIS 空间中的易读字符串，但保持厂商 ID 和产品 ID 不变。

由于这种做法，FreeBSD 驱动程序通常依赖数字 ID 进行设备识别。使用数字 ID 和集中式数据库会使向系统添加卡 ID 和支持变得复杂。必须仔细检查卡究竟是谁制造的，尤其当看起来制造该卡的厂商在中央数据库中已经登记了另一个厂商 ID 时。Linksys、D-Link 和 NetGear 是若干美国 LAN 硬件制造商，它们经常销售相同的设计。同样这些设计可能在日本以 Buffalo、Corega 等名称销售。这些设备通常具有相同的厂商和产品 ID。

PC Card 总线代码在 **/sys/dev/pccard/pccarddevs** 中维护卡信息的中央数据库，但不记录与之关联的是哪个驱动程序。它还提供一组宏，方便在驱动程序用来认领设备的表中构造简单条目。

最后，一些非常低端的设备根本不含厂商标识。这些设备必须通过匹配易读的 CIS 字符串来检测。虽然不需要这种回退方法会更好，但对一些非常低端的 CD-ROM 播放机和以太网卡来说它是必要的。一般应避免这种方法，但本节列出了不少设备，因为它们是在人们认识到 PC Card 业务的 OEM 性质之前添加的。添加新设备时，优先使用数字方法。

### 16.1.2. `pccarddevs` 的格式 {#_16-1-2-pccarddevs-的格式}

**pccarddevs** 文件有四个部分。第一部分列出使用编号的厂商的厂商编号。此部分按数字顺序排序。下一部分包含这些厂商使用的所有产品，以及产品 ID 编号和描述字符串。描述字符串通常不使用（相反，即使我们按数字版本匹配，也会根据易读的 CIS 设置设备描述）。这两个部分随后为使用字符串匹配方法的设备重复一遍。最后，`/*` 和 `*/` 括起来的 C 风格注释可以在文件中的任何位置出现。

文件第一部分包含厂商 ID。请保持此列表按数字顺序排序。另外，请协调对此文件的修改，因为我们与 NetBSD 共享它，以帮助形成一个共同的信息交换中心。例如，以下是前几个厂商 ID：

```ini,label=ini
vendor FUJITSU			0x0004  Fujitsu Corporation
vendor NETGEAR_2		0x000b  Netgear
vendor PANASONIC		0x0032	Matsushita Electric Industrial Co.
vendor SANDISK			0x0045	Sandisk Corporation
```

`NETGEAR_2` 条目很可能实际上是 NETGEAR 从其购买卡的 OEM，而支持这些卡的作者当时并未意识到 Netgear 使用的是别人的 ID。这些条目相当直接。`vendor` 关键字表示这一行的种类，后面是厂商名。该名称稍后会在 **pccarddevs** 中重复出现，也会用在驱动程序的匹配表中，因此请保持简短且为有效的 C 标识符。十六进制数字 ID 标识制造商。不要添加形如 `0xffffffff` 或 `0xffff` 的 ID，因为它们是保留 ID（前者表示“未设置 ID”，后者有时出现在质量极差的卡上，试图表示“无”）。最后是制造该卡公司的字符串描述。此字符串在 FreeBSD 中仅用于说明目的。

文件第二部分包含产品。如本例所示，格式与厂商行类似：

```ini,label=ini
/* Allied Telesis K.K. */
product ALLIEDTELESIS LA_PCM	0x0002 Allied Telesis LA-PCM

/* Archos */
product	ARCHOS ARC_ATAPI	0x0043 MiniCD
```

`product` 关键字后面是从上面重复的厂商名。接着是产品名，供驱动程序使用，应为有效的 C 标识符，但也可以以数字开头。与厂商一样，此卡的十六进制产品 ID 对 `0xffffffff` 和 `0xffff` 遵循相同的约定。最后是设备本身的字符串描述。此字符串在 FreeBSD 中通常不使用，因为 FreeBSD 的 pccard 总线驱动程序会从易读的 CIS 条目构造字符串，但在极少情况下这不够用时也可以使用它。产品按厂商字母顺序排列，同一厂商内按产品 ID 数字顺序排列。每个厂商的条目前有 C 注释，条目之间有空行。

第三部分与前面的厂商部分类似，但所有制造商数字 ID 都设为 `-1`，在 FreeBSD pccard 总线代码中表示“匹配任何找到的内容”。由于这些是 C 标识符，其名称必须唯一。除此之外格式与文件第一部分完全相同。

最后一部分包含那些必须通过字符串条目识别的卡。此部分格式与通用部分略有不同：

```ini,label=ini
product ADDTRON AWP100		{ "Addtron", "AWP-100&spWireless&spPCMCIA", "Version&sp01.02", NULL }
product ALLIEDTELESIS WR211PCM	{ "Allied&spTelesis&spK.K.", "WR211PCM", NULL, NULL } Allied Telesis WR211PCM
```

熟悉的 `product` 关键字后面是厂商名和卡名，与文件第二部分一样。这里格式与前面不同。有一个 {} 分组，后面跟着若干字符串。这些字符串对应 CIS_INFO 元组中定义的厂商、产品和附加信息。这些字符串由生成 **pccarddevs.h** 的程序过滤，把 &sp 替换为真正的空格。NULL 字符串表示应忽略该条目的对应部分。这里展示的示例包含一个糟糕的条目。除非版本号对卡的运行至关重要，否则不应包含它。有时厂商在市场上会有许多不同版本的卡都能工作，这种情况下该信息只会让拥有类似卡的人更难在 FreeBSD 中使用它。有时出于市场考虑（供货、价格等），厂商希望在同一品牌下销售许多不同的产品，这时版本号对区分卡可能至关重要，尤其是在厂商保持相同厂商/产品对的那些少见情况下。目前不支持正则表达式匹配。

### 16.1.3. 示例探测例程 {#_16-1-3-示例探测例程}

要理解如何把设备添加到受支持设备列表，必须理解许多驱动程序都有的 probe 和/或 match 例程。在 FreeBSD 5.x 中稍显复杂，因为还存在一个面向 OLDCARD 的兼容层。由于只是表面装饰不同，这里给出一个理想化的版本。

```c,label=c
static const struct pccard_product wi_pccard_products[] = {
	PCMCIA_CARD(3COM, 3CRWE737A, 0),
	PCMCIA_CARD(BUFFALO, WLI_PCM_S11, 0),
	PCMCIA_CARD(BUFFALO, WLI_CF_S11G, 0),
	PCMCIA_CARD(TDK, LAK_CD011WL, 0),
	{ NULL }
};

static int
wi_pccard_probe(dev)
	device_t	dev;
{
	const struct pccard_product *pp;

	if ((pp = pccard_product_lookup(dev, wi_pccard_products,
	    sizeof(wi_pccard_products[0]), NULL)) != NULL) {
		if (pp->pp_name != NULL)
			device_set_desc(dev, pp->pp_name);
		return (0);
	}
	return (ENXIO);
}
```

这里我们有一个简单的 pccard 探测例程，匹配少数设备。如上所述，名称可能不同（如果不是 `foo_pccard_probe()`，就是 `foo_pccard_match()`）。函数 `pccard_product_lookup()` 是一个通用函数，遍历表并返回第一个匹配条目的指针。有些驱动程序可能利用这个机制向驱动程序其余部分传达关于某些卡的额外信息，因此表可能有所差异。唯一要求是表的每一行第一个元素必须是 `struct pccard_product`。

查看表 `wi_pccard_products`，会注意到所有条目都是 `PCMCIA_CARD(foo, bar, baz)` 的形式。*foo* 部分是 **pccarddevs** 中的厂商 ID。*bar* 部分是产品 ID。*baz* 是此卡预期的功能号。许多 PC 卡可以有多个功能，需要某种方式区分功能 1 和功能 0。你可能会看到 `PCMCIA_CARD_D`，它包含来自 **pccarddevs** 的设备描述。你也可能看到 `PCMCIA_CARD2` 和 `PCMCIA_CARD2_D`，它们用于需要同时匹配 CIS 字符串和厂商编号的情况，分别有“使用默认描述”和“从 pccarddevs 取描述”两种形式。

### 16.1.4. 综合起来 {#_16-1-4-综合起来}

要添加新设备，首先必须从设备获取标识信息。最简单的方法是把设备插入 PC Card 或 CF 插槽，执行 `devinfo -v`。示例输出：

```ini,label=ini
        cbb1 pnpinfo vendor=0x104c device=0xac51 subvendor=0x1265 subdevice=0x0300 class=0x060700 at slot=10 function=1
          cardbus1
          pccard1
            unknown pnpinfo manufacturer=0x026f product=0x030c cisvendor="BUFFALO" cisproduct="WLI2-CF-S11" function_type=6 at function=0
```

`manufacturer` 和 `product` 是该产品的数字 ID，而 `cisvendor` 和 `cisproduct` 是来自 CIS 的产品描述字符串。

由于我们首先希望优先使用数字选项，先尝试据此构造条目。上面的卡在本例中经过了少量虚构。厂商是 BUFFALO，我们看到它已有条目：

```ini,label=ini
vendor BUFFALO			0x026f	BUFFALO (Melco Corporation)
```

但该卡没有条目。相反我们发现：

```ini,label=ini
/* BUFFALO */
product BUFFALO WLI_PCM_S11	0x0305	BUFFALO AirStation 11Mbps WLAN
product BUFFALO LPC_CF_CLT	0x0307	BUFFALO LPC-CF-CLT
product	BUFFALO	LPC3_CLT	0x030a	BUFFALO LPC3-CLT Ethernet Adapter
product BUFFALO WLI_CF_S11G	0x030b	BUFFALO AirStation 11Mbps CF WLAN
```

要添加该设备，只需把此条目加入 **pccarddevs**：

```ini,label=ini
product BUFFALO WLI2_CF_S11G	0x030c	BUFFALO AirStation ultra 802.11b CF
```

这些步骤完成后，就可以把卡添加到驱动程序。这不过是添加一行：

```c,label=c
static const struct pccard_product wi_pccard_products[] = {
	PCMCIA_CARD(3COM, 3CRWE737A, 0),
	PCMCIA_CARD(BUFFALO, WLI_PCM_S11, 0),
	PCMCIA_CARD(BUFFALO, WLI_CF_S11G, 0),
+	PCMCIA_CARD(BUFFALO, WLI_CF2_S11G, 0),
	PCMCIA_CARD(TDK, LAK_CD011WL, 0),
	{ NULL }
};
```

注意我在所添加行之前的行中放了一个 `+`，但那只是为了突出该行。不要把它加入实际驱动程序。添加该行后，可以重新编译内核或模块并测试。如果设备被识别且工作正常，请提交补丁。如果不能工作，请弄清需要什么才能让它工作，并提交补丁。如果设备完全没有被识别，那么你在某一步做错了，应重新检查每一步。

如果你是 FreeBSD src 提交者，且一切看来正常，便可以把更改提交到源代码树。不过，有一些小的棘手之处需要考虑。**pccarddevs** 必须先提交到树中。然后必须重新生成 **pccarddevs.h** 并作为第二步提交，确保后者中包含正确的 $FreeBSD$ 标记。最后提交对驱动程序的添加。

### 16.1.5. 提交新设备 {#_16-1-5-提交新设备}

请不要把新设备的条目直接发给作者。相反，把它们作为 PR 提交，并把 PR 编号发给作者存档。这确保条目不会丢失。提交 PR 时，补丁中不必包含 **pccardevs.h** 的差异，因为它们会被重新生成。必须包含设备描述以及对客户端驱动程序的补丁。如果你不知道名称，请使用 OEM99 作为名称，作者会在调查后相应调整 OEM99。提交者不应提交 OEM99，而应找到最高的 OEM 条目并提交比它大一号的编号。
