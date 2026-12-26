+++
title = "编写 FreeBSD 问题报告"
template = "page.html"
weight = 41
date = 2026-12-15T22:14:21+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/bian-xie-freebsd-wen-ti-bao-gao.md"
nav_key = "project-articles/bian-xie-freebsd-wen-ti-bao-gao.md"
edit_path = "bian-xie-freebsd-wen-ti-bao-gao.md"
updated = "2026-12-15T22:14:21+08:00"
prev = { title = "编写 GEOM 类", path = "@/project-articles/bian-xie-geom-class.md" }
next = { title = "x86 汇编语言", path = "@/project-articles/x86-hui-bian-yu-yan.md" }
font_preload = [5, 6, 7, 8, 9, 13, 15, 27, 28, 29, 30, 31, 33, 257]
critical_text = "编写 FreeBSD 问题报告\n编写 FreeBSD 问题报告 原文：Writing FreeBSD Problem Reports 摘要 本文说明如何才能最有效地撰写问题报告，并将其提交给 FreeBSD 项目。 1. 本文的范围 本文最初是为通过 Bugzilla 提交问题报告而写的，但其中部分内容同样适用于通过 Phabricator 审查系统或 FreeBSD Github 组织提交。 2. 引言 作为软件用户，最令人沮丧的经历之一，莫过于提交了问题报告，却只换来草率的关闭，理由是一句简短而无益的话，比如“不是 bug”或“无效报告”。同样，作为软件开发者，最令人沮丧的经历之一，是被大量问题报告淹没：它们其实算不上问题报告，而是支持请求，或者几乎没有说明问题是什么、如何重现。 本文尝试说明如何写好问题报告。那么，什么是好的问题报告？直奔要点：好的问题报告能被迅速分析并处理，让用户和开发者都满意。 本文主要讨论通过 Bugzilla 提交 FreeBSD 问题报告，但其中大部分内容同样适用于其他途径。 请注意，本文按主题组织，而不按时间顺序。提交问题报告之前请通读全文，不要把它当作分步教程。 3. 何时提交问题报告 问题的类型很多，并非每一种都该写成问题报告。当然，人无完人，有时看似程序中的 bug，实际只是误解了命令语法，或者配置文件里打错了字（不过这种情况本身有时也说明文档写得不好，或程序的错误处理不佳\n编写 FreeBSD 问题报告\n摘要\n1. 本文的范围\n2. 引言\n3. 何时提交问题报告\n4. 准备工作\n5. 撰写问题报告\n6. 使用 Bugzilla 撰写优质问题报告的技巧与诀窍\n7. 动手之前\n8. 附加补丁或文件\n9. 填写 Bugzilla 表单\n10. 后续跟进\n11. 如果遇到问题\n12. 延伸阅读\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 编写 FreeBSD 问题报告 {#编写-freebsd-问题报告}

- 原文：[Writing FreeBSD Problem Reports](https://docs.freebsd.org/en/articles/problem-reports/)

## 摘要 {#摘要}

本文说明如何才能最有效地撰写问题报告，并将其提交给 FreeBSD 项目。

## 1. 本文的范围 {#本文的范围}

本文最初是为通过 Bugzilla 提交问题报告而写的，但其中部分内容同样适用于通过 Phabricator 审查系统或 FreeBSD Github 组织提交。

## 2. 引言 {#引言}

作为软件用户，最令人沮丧的经历之一，莫过于提交了问题报告，却只换来草率的关闭，理由是一句简短而无益的话，比如“不是 bug”或“无效报告”。同样，作为软件开发者，最令人沮丧的经历之一，是被大量问题报告淹没：它们其实算不上问题报告，而是支持请求，或者几乎没有说明问题是什么、如何重现。

本文尝试说明如何写好问题报告。那么，什么是好的问题报告？直奔要点：好的问题报告能被迅速分析并处理，让用户和开发者都满意。

本文主要讨论通过 Bugzilla 提交 FreeBSD 问题报告，但其中大部分内容同样适用于其他途径。

请注意，本文按主题组织，而不按时间顺序。提交问题报告之前请通读全文，不要把它当作分步教程。

## 3. 何时提交问题报告 {#何时提交问题报告}

问题的类型很多，并非每一种都该写成问题报告。当然，人无完人，有时看似程序中的 bug，实际只是误解了命令语法，或者配置文件里打错了字（不过这种情况本身有时也说明文档写得不好，或程序的错误处理不佳）。仍有许多情形，提交问题报告显然*不*是恰当的做法，那样只会让提交者和开发者都感到沮丧。反之，有些时候也可以就 bug 之外的内容提交问题报告，例如某项改进或新功能。

那么，如何判断什么是 bug、什么不是？一条简单的经验法则是：如果问题可以用提问的方式表达（通常是“我该怎样做 X？”或“在哪里能找到 Y？”），那它*不*是 bug。情况并非总是如此泾渭分明，但这条提问规则覆盖了大多数情形。寻找答案时，可以先查阅 [FreeBSD 论坛](https://forums.freebsd.org)、IRC 或 [freebsd-questions 邮件列表](https://lists.freebsd.org/subscription/freebsd-questions)。

提交关于 Ports 或其他不属于 FreeBSD 本身的软件的报告时，请考虑以下因素：

- 请不要提交仅仅说明某个应用程序有新版本可用的问题报告。应用程序有新版本可供使用时，portscout 会自动通知 Ports 维护者。欢迎提交把 Port 更新到最新版本的实际补丁。
- 对于无维护者的 Port（`MAINTAINER` 为 `ports@FreeBSD.org`），提交者通常不会接手没有附带补丁的报告。若想成为某个无维护者 Port 的维护者，请提交一份提出该请求的报告（最好附上补丁，但不是必须）。
- 无论哪种情况，遵循 [Port 开发者手册](https://docs.freebsd.org/en/books/porters-handbook/upgrading/) 中描述的流程都会得到最好的结果。（你或许还想阅读 [为 FreeBSD Ports 集合做贡献](https://docs.freebsd.org/en/articles/contributing/#ports-contributing)。）

无法重现的 bug 很少能被修复。如果 bug 只出现过一次，你无法重现它，别人似乎也没碰到，那很可能没有哪个开发者能重现它或弄清问题所在。这并不表示事情没有发生，但意味着你的问题报告最终促成修复的可能性微乎其微。更糟的是，这类 bug 常常其实是硬盘故障或处理器过热造成的。只要有可能，提交报告之前都应先排除这些原因。

接下来，要决定把问题报告提交给谁，你需要了解构成 FreeBSD 的软件由几个不同的部分组成：

- 由 FreeBSD 贡献者编写和维护的基本系统代码，例如内核、C 库和设备驱动（归类为 `kern`）；二进制工具（`bin`）；手册页与文档（`docs`）；以及网页（`www`）。这些方面的 bug 都应报告给 FreeBSD 开发者。
- 由其他人编写和维护、被引入 FreeBSD 并加以改编的基本系统代码，例如 [clang(1)](https://man.freebsd.org/cgi/man.cgi?query=clang&sektion=1&format=html) 和 [sendmail(8)](https://man.freebsd.org/cgi/man.cgi?query=sendmail&sektion=8&format=html)。这些方面的大多数 bug 应报告给 FreeBSD 开发者；但在某些情况下，如果问题并非 FreeBSD 特有，则可能需要报告给原作者。
- 不属于基本系统、而属于 FreeBSD Ports 集合（类别 `ports`）的各个应用程序。这些应用程序大多不是 FreeBSD 开发者编写的，FreeBSD 提供的只是安装这些程序的框架。因此，只有当问题被认为是 FreeBSD 特有时，才应向 FreeBSD 开发者报告；否则应报告给软件的作者。

然后，确认问题是否仍然存在。对开发者来说，很少有比收到一份关于自己已经修复的 bug 的问题报告更让人恼火的事。

如果问题出在基本系统中，而你还不熟悉相关主题，请先阅读[手册中关于版本的章节](https://docs.freebsd.org/en/books/handbook/cutting-edge/#updating-introduction)。FreeBSD 只能修复基本系统某些较新分支中的问题，因此就旧版本提交 bug 报告，很可能只会得到开发者这样的回复：请升级到受支持的版本，看看问题是否仍然出现。安全官团队维护着[受支持版本列表](https://www.FreeBSD.org/security/#sup)。

如果问题出在某个 Port 中，可以考虑向上游提交 bug。FreeBSD 项目无法修复所有软件中的所有 bug。

## 4. 准备工作 {#准备工作}

一条好规则是：提交问题报告之前，先做背景检索。问题可能已经有人报告过；可能正在邮件列表上讨论，或者刚刚讨论过；甚至可能在你所用版本之后的新版本中已经修复。因此，提交问题报告之前，应检查所有显而易见的地方。对 FreeBSD 来说，这意味着：

- 首先，始终检查[手册](https://docs.freebsd.org/en/books/handbook/)中是否已经涵盖该问题。
- FreeBSD 的[常见问题解答](https://docs.freebsd.org/en/books/faq/)（FAQ）。FAQ 试图为若干问题提供答案，例如[硬件兼容性](https://docs.freebsd.org/en/books/faq/#hardware)方面的疑问。
- [邮件列表](https://docs.freebsd.org/en/books/handbook/eresources/#eresources-mail)。如果你没有订阅，可以使用 FreeBSD 网站上的[可搜索归档](https://www.FreeBSD.org/search/#mailinglists)。如果邮件列表上没有讨论过该问题，不妨发一封信说明，然后等几天，看是否有人能发现被忽略的线索。
- 如前所述，FreeBSD 论坛和 IRC。
- 可选的是整个互联网：用你惯用的搜索引擎查找与该问题有关的任何资料。你甚至可能命中一些自己并不知道、或没想到要去翻查的归档邮件列表与新闻组。
- 接下来是可检索的 [FreeBSD Bugzilla 数据库](https://bugs.freebsd.org/bugzilla/query.cgi)。除非问题很新或很冷门，否则很可能已经有人报告过。
- 最重要的是，看看源代码树中已有的文档是否涉及你的问题。

  对于 FreeBSD 基本系统代码，你应仔细阅读系统中的 **/usr/src/UPDATING**，或 [https://cgit.freebsd.org/src/tree/UPDATING](https://cgit.freebsd.org/src/tree/UPDATING) 上的最新版本。（如果你要从一个版本升级到另一个版本，尤其是升级到 FreeBSD-CURRENT 分支，这些信息至关重要。）

  然而，如果问题出在作为 FreeBSD Ports 集合一部分安装的软件上，你应查阅 **/usr/ports/UPDATING**（针对单个 Port）或 **/usr/ports/CHANGES**（影响整个 Ports 集合的改动）。[https://cgit.freebsd.org/ports/tree/UPDATING](https://cgit.freebsd.org/ports/tree/UPDATING) 和 [https://cgit.freebsd.org/ports/tree/CHANGES](https://cgit.freebsd.org/ports/tree/CHANGES) 也可通过 cgit 访问。

## 5. 撰写问题报告 {#撰写问题报告}

既然你已认定自己的问题值得写成问题报告，而且确实是 FreeBSD 的问题，那么该动手写报告本身了。在深入介绍用于生成和提交 Bugzilla PR 的程序的具体操作之前，先给出一些技巧，帮你确保报告尽可能有效。

## 6. 使用 Bugzilla 撰写优质问题报告的技巧与诀窍 {#使用-bugzilla-撰写优质问题报告的技巧与诀窍}

- 不要留空*“摘要”行*。这些报告既会发到一个遍布全球的邮件列表（其中“摘要”用作 `Subject:` 行），也会进入数据库。后来者按摘要浏览数据库时，见到主题行空白的 PR，往往直接跳过。请记住，PR 会一直留在数据库里，直到有人将其关闭；一个没有明确主题的 PR 通常只会在噪声中消失。
- 避免使用*含糊的“摘要”行*。不要假定读你 PR 的人对你的提交有任何背景了解，所以提供的信息越多越好。例如：问题涉及系统的哪一部分？你只在安装时遇到问题，还是运行时也会遇到？举例来说，与 `Summary: portupgrade 无法正常工作` 相比，`Summary: port ports-mgmt/portupgrade 在 -current 上发生核心转储` 这样的写法信息量要大得多。（对 Port 而言，在“摘要”行中同时写出类别和 Port 名称尤有帮助。）
- 有补丁就*说明*。附上补丁能让报告的处理顺畅得多。
  - 不要使用 `patch` 或 `patch-ready` 关键字，它们已被弃用。请改为把补丁作为附件提交，并勾选 `[patch]` 复选框。如果看不到该复选框，请点击左上角的 `Show Advanced Fields`。
  - 首选 MIME 类型为 `text/plain` 的补丁。
  - 补丁最好是用 `git format-patch` 生成的形式。
- 如果你是 Port 维护者，就*说明*这一点。如果你维护着某部分源代码（例如某个现有的 Port），务必将 PR 的 `maintainer-feedback?` 设为 `+`。这样处理你 PR 的提交者就无需再去核实。
- 描述要*具体*。关于你遇到的问题，提供的信息越多，得到回应的机会越大。
  - 说明你运行的 FreeBSD 版本（有专门的位置填写，见后文）以及所用的架构。还应说明你运行的是发行版（例如来自 CD-ROM 或下载的镜像），还是由 Git 维护的系统（如果是后者，说明所处的哈希与分支）。如果你在跟踪 FreeBSD-CURRENT 分支，这会是别人最先问的事，因为修复（尤其是针对高关注度问题的修复）往往很快就提交，而 FreeBSD-CURRENT 用户理应跟进。
  - 说明你在 **make.conf**、**src.conf** 和 **src-env.conf** 中指定了哪些全局选项。选项组合无穷无尽，并非每种组合都得到完全支持。
  - 如果问题容易重现，请提供有助于开发者自行重现的信息。如果可以用特定输入演示问题，尽可能给出该输入的示例，并同时附上实际输出与预期输出。如果这些数据很大或不能公开，请尽量制作一个能体现同一问题的最小文件，放入 PR 中。
  - 如果这是内核问题，请准备好提供以下信息（默认情况下不必全部附上，那只会把数据库塞满，但应附上你认为可能相关的部分）：
    - 你的内核配置（包括安装了哪些硬件设备）
    - 是否启用了调试选项（如 `WITNESS`），如果启用了，改变该选项的取值后问题是否仍然存在
    - 任何回溯、panic 或其他控制台输出的全文，或 **/var/log/messages** 中的条目（如果产生过）
    - 如果问题与某件特定硬件有关，提供 `pciconf -l` 的输出以及 `dmesg` 输出中的相关部分
    - 你读过 **src/UPDATING**，并且问题没有列在其中（一定会有人问这一点）
    - 你是否能改为运行其他内核作为回退（这是为了排除与硬件有关的问题，例如磁盘故障和 CPU 过热，它们可能伪装成内核问题）
  - 如果这是 Ports 问题，请准备好提供以下信息（默认情况下不必全部附上，那只会把数据库塞满，但应附上你认为可能相关的部分）：
    - 你安装了哪些 Port
    - 覆盖 **bsd.port.mk** 中默认值的任何环境变量，例如 `PORTSDIR`
    - 你读过 **ports/UPDATING**，并且问题没有列在其中（一定会有人问这一点）
- 功能请求不要写得*含糊*。像“应该有人实现某个能做某某事的特性”这类问题报告，比起非常具体的请求，更不容易有结果。请记住，源代码对所有人开放，所以如果你想要某个特性，确保它被收录的最好办法就是动手去做！同时还要考虑，许多这类事情更适合在 `freebsd-questions` 上讨论，而不是在 PR 数据库里立一条记录，理由如前所述。
- 务必*确认*没有别人提交过类似的 PR。虽然上文已经提到，这里仍值得再说一遍。使用 [https://bugs.freebsd.org/bugzilla/query.cgi](https://bugs.freebsd.org/bugzilla/query.cgi) 上基于网页的 Bugzilla 搜索引擎，只需一两分钟。（当然，谁都免不了偶尔忘记这一步。）
- 每份问题报告只报告*一个*问题。除非彼此相关，避免在同一份报告中包含两个或更多问题。提交补丁时，除非关系非常紧密，避免在同一个 PR 中新增多项特性或修复多个 bug，因为这样的 PR 往往需要更长时间才能解决。
- 有争议的请求最好*避开*。如果你的 PR 涉及过去有争议的领域，你大概不仅要准备好补丁，还要准备好论证这些补丁为什么是“正确的做法”。如前所述，使用 [https://www.FreeBSD.org/search/#mailinglists](https://www.FreeBSD.org/search/#mailinglists) 上的归档仔细检索邮件列表，永远是好的准备。
- 待人要*礼貌*。可能处理你 PR 的人几乎都是志愿者。没有人乐意在自己已经出于金钱以外的动机做某件事时，被告知必须去做。在开源项目中，这一点任何时候都值得牢记。

## 7. 动手之前 {#动手之前}

以下注意事项适用于使用 [Bugzilla 基于网页的 PR 提交表单](https://bugs.freebsd.org/bugzilla/enter_bug.cgi)。要小心剪切粘贴操作，它们可能改变空白字符或其他文本格式。

最后，如果提交内容较长，请先在离线状态下准备好，这样万一提交时出问题，内容也不会丢失。

## 8. 附加补丁或文件 {#附加补丁或文件}

以下说明不仅适用于通过 Bugzilla 提交问题报告，也适用于通过 Phabricator 或 FreeBSD Github 实例（以 Pull Request 形式）提交。

一般来说，我们强烈建议用 `git format-patch` 针对基线分支（例如 `origin/main`）生成一个或一系列统一 diff。这样生成的补丁会包含 Git 哈希值，并带上你的姓名和电子邮件地址，便于提交者应用补丁并正确地把你记为作者（使用 `git am`）。如果只是小改动而你不想用 git，请务必使用带 `-u` 选项的 [diff(1)](https://man.freebsd.org/cgi/man.cgi?query=diff&sektion=1&format=html) 生成统一 diff，因为这样能给开发者更多上下文，也比其他 diff 格式更易读。请把补丁基于相应代码树的基线。

对于内核或基本工具的问题，首选针对 FreeBSD-CURRENT（主 Git 分支）的补丁，因为所有新代码都应先在该分支上应用并测试。经过适当或充分的测试后，代码会被合并或迁移到 FreeBSD-STABLE 分支。

我们更希望补丁以附件形式提供。不过，如果你把补丁内嵌在正文中，请注意：最常见的问题莫过于某些邮件程序把制表符渲染成空格，这会彻底毁掉任何本该属于 Makefile 的内容。

不要用 `Content-Transfer-Encoding: quoted-printable` 发送补丁附件。这种编码会做字符转义，整个补丁都会变得不可用。请直接使用 MIME 类型 `text/plain`。

另请注意，在 Github Pull Request 中附带小补丁通常没有问题，尤其是当补丁修复的正是该 Pull Request 所描述的问题时。而大补丁，特别是可能需要大量审查才能提交的新代码，应放在网页或 FTP 服务器上，并在 Pull Request 中给出 URL 而不是补丁本身。邮件中的补丁容易被弄乱，补丁越大，相关方就越难把它还原。此外，把补丁发布在网页上，你就能修改补丁，而不必在后续回帖中重新提交整个补丁。最后，大补丁只会增大数据库的体积，因为已关闭的报告实际上不会被删除，而是保留下来并标记为完成。

还应注意，除非你在请求中或补丁本身里明确说明，否则你提交的任何补丁都将被视为与你所修改的原始文件采用相同的许可条款。

## 9. 填写 Bugzilla 表单 {#填写-bugzilla-表单}

以下说明仅适用于通过 Bugzilla 提交。

> **注意**
>
>你使用的电子邮件地址会成为公开信息，并可能被垃圾邮件发送者获取。你应当备好垃圾邮件处理措施，或者使用临时电子邮件账户。不过请注意，如果你完全不使用有效的电子邮件账户，我们就无法就你的提交向你提问。

提交 bug 时，你会看到以下字段：

- *Summary:* 用简短而准确的描述填写问题。该摘要会用作问题报告电子邮件的主题，也会用在问题报告列表与汇总中；摘要含糊的问题报告往往被忽视。
- *Severity:* 取值为 `Affects only me`、`Affects some people` 或 `Affects many people`。不要反应过度；除非确实如此，否则不要把你的问题标为 `Affects many people`。即使你夸大问题的重要性，FreeBSD 开发者也不一定会更快处理，因为已经有很多人做过完全相同的事。
- *Category:* 选择合适的类别。

  首先要做的是确定问题出在系统的哪一部分。请记住，FreeBSD 是一套完整的操作系统，会同时安装内核、标准库、众多外设驱动和大量工具（即“基本系统”）。不过，Ports 集合中还有成千上万个额外的应用程序。你需要先判断问题出在基本系统中，还是出在通过 Ports 集合安装的软件里。

  以下是主要类别的说明：

  - 如果问题出在内核、库（例如标准 C 库 `libc`）或基本系统中的外设驱动上，一般应使用 `kern` 类别（有少数例外，见下文）。这类内容通常见于手册页第 2、3 或 4 节。
  - 如果问题出在二进制程序上，例如 [sh(1)](https://man.freebsd.org/cgi/man.cgi?query=sh&sektion=1&format=html) 或 [mount(8)](https://man.freebsd.org/cgi/man.cgi?query=mount&sektion=8&format=html)，你需要先确定这些程序属于基本系统，还是通过 Ports 集合安装。如果不确定，可以执行 `whereis <程序名>`。FreeBSD 对 Ports 集合的约定是把一切安装在 **/usr/local** 下，不过系统管理员可以更改这一约定。这类问题应使用 `ports` 类别（没错，即使该 Port 的类别是 `www`，见下文）。如果程序位于 **/bin**、**/usr/bin**、**/sbin** 或 **/usr/sbin**，它就属于基本系统，应使用 `bin` 类别。这些内容见于手册页第 1 或 8 节。
  - 如果你认为错误出在启动 `(rc)` 脚本或某种非可执行的配置文件里，正确的类别是 `conf`（configuration，配置）。这类内容见于手册页第 5 节。
  - 如果你在文档集（文章、书籍、手册页）或网站中发现了问题，正确的选择是 `docs`。

    > **注意**
    >
    >如果问题来自名为 `www/<某个port名>` 的 Port，仍应归入 `ports` 类别。

  - 如果问题本应归入 `kern`，但与 USB 子系统有关，正确的选择是 `usb`。
  - 如果问题本应归入 `kern`，但与线程库有关，正确的选择是 `threads`。
  - 如果问题本应属于基本系统，但与我们遵循 POSIX® 之类标准的情况有关，正确的选择是 `standards`。
  - 如果你确信问题只会在你所用的处理器架构下出现，请选择架构专属类别：常见的是 `i386`（Intel 兼容机器的 32 位模式）、`amd64`（运行在 64 位模式下的 AMD 机器，也包括以 EMT64 模式运行的 Intel 兼容机器），较少见的是 `arm`、`powerpc` 或 `riscv64`。

    > **注意**
    >
    >这些类别经常被误用于“我不知道”一类的问题。与其猜测，不如直接使用 `misc`。

    >**正确使用架构专属类别**
    >
    >你有一台常见的 PC 机器，并认为自己遇到了与某个特定芯片组或特定主板有关的问题：`i386` 是正确的类别。

    >**错误使用架构专属类别**
    >
    >你在常见总线的附加外设卡上遇到问题，或者遇到某种特定硬盘的问题：这种情况下，问题很可能涉及不止一种架构，`kern` 才是正确的类别。

  - 如果你真的不知道问题出在哪里（或者上面的解释都不适用），请使用 `misc` 类别。在这样做之前，不妨先寻求帮助。你可能会被告知，现有的某个类别确实是更好的选择。
- *Environment:* 应尽可能准确地描述观察到问题时所处的环境。这包括操作系统版本、包含问题的特定程序或文件的版本，以及任何其他相关项，例如系统配置、其他会影响该问题的已安装软件等。简而言之，就是开发者重建问题发生环境所需了解的一切。
- *Description:* 对你所遇到的问题作完整而准确的描述。除非你确信自己的思路正确，否则尽量不要猜测问题的原因，因为猜测可能误导开发者对问题做出错误判断。描述中应包含重现问题所需的操作步骤。如果你知道任何变通办法，也请一并写明。这不仅有助于其他遇到同样问题的人绕过它，也可能帮助开发者理解问题的成因。

## 10. 后续跟进 {#后续跟进}

问题报告提交后，你会收到一封确认邮件，其中包含分配给你这份问题报告的跟踪编号，以及可用于查看其状态的 URL。运气好的话，会有人对你的问题产生兴趣并尝试处理，或者视情况解释为什么这不算问题。任何状态变化都会自动通知你，你也会收到别人附加到问题报告审计记录中的评论或补丁的副本。

如果有人向你索取补充信息，或者你想起、发现了初始报告中未提及的内容，请提交后续补充。bug 得不到修复的首要原因，就是与报告人缺乏沟通。最简便的方法是使用各个 Bugzilla PR 网页上的评论功能，你可以从 [Bugzilla PR 搜索页面](https://bugs.freebsd.org/bugzilla/query.cgi) 进入该页面。

如果问题已经消失而问题报告仍处于打开状态，只需添加一条评论，说明该问题报告可以关闭，并在可能的情况下解释问题是如何、何时修复的。

有时问题报告会搁置一两周，无人处理，也无人指派或评论。这可能发生在问题报告积压增多或假期期间。如果一份问题报告几周都没人理会，就值得去找一位特别有兴趣处理它的提交者。

有几种做法，理想的顺序如下，每尝试一种沟通渠道之间间隔几天：

- 向[相应的邮件列表](https://docs.freebsd.org/en/books/handbook/eresources/#eresources-mail)发邮件，征求对报告的意见。
- 加入相关的 IRC 频道，部分列表见 <https://wiki.freebsd.org/IRC/Channels>。在频道里告知其他人这份问题报告并请求协助。要有耐心，发完消息后留在频道里，好让世界各地不同时区的人有机会跟上。
- 找到对报告问题感兴趣的提交者。如果问题出在某个工具、二进制文件、Port、文档或源文件里，请查阅 [Git 仓库](https://cgit.FreeBSD.org)。找出最近几次对该文件做过实质性改动的提交者，尝试通过 IRC 或电子邮件联系他们。提交者名单及其邮箱可在 [FreeBSD 贡献者](https://docs.freebsd.org/en/articles/contributors/) 一文中找到。

请记住，这些人与维护者、用户一样都是志愿者，因此未必能立刻腾出手来协助处理问题报告。强烈建议在跟进时保持耐心和一贯，这也会受到感谢。只要在跟进过程中投入足够的细心与努力，找到一位提交者来处理这份问题报告只是时间问题。

## 11. 如果遇到问题 {#如果遇到问题}

如果你发现 bug 系统本身有问题，就提交一个 bug！有一个类别正是为此设置的。如果你无法提交，请联系 bug 管理员 [bugmeister@FreeBSD.org](mailto:bugmeister@FreeBSD.org)。

## 12. 延伸阅读 {#延伸阅读}

以下是有关正确撰写与处理问题报告的参考资料列表，远非完整。

- [如何有效地报告 bug](https://github.com/smileytechguy/reporting-bugs-effectively/blob/master/ENGLISH.md)：Simon G. Tatham 撰写的一篇出色文章，讲述如何写出有用的（非 FreeBSD 专属的）问题报告。
- [问题报告处理准则](https://docs.freebsd.org/en/articles/pr-guidelines/)：关于 FreeBSD 开发者如何处理问题报告的宝贵洞见。
