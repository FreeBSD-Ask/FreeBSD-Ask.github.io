+++
title = "利用 FreeBSD Capsicum 框架实现程序沙箱化"
template = "page.html"
weight = 35
date = 2026-12-18T05:13:48+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/Translated-articles/edit/main/2025-01/Capsicum.md"
nav_key = "articles/2025-01/Capsicum"
edit_path = "2025-01/Capsicum.md"
updated = "2026-12-18T05:13:48+08:00"
prev = { title = "FreeBSD 已实现可重复构建及无 root 权限构建", path = "@/articles/2025-01/no-root.md" }
next = { title = "简单而轻松的 FreeBSD Jail", path = "@/articles/2025-01/jails.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 166, 257]
critical_text = "利用 FreeBSD Capsicum 框架实现程序沙箱化\n利用 FreeBSD Capsicum 框架实现程序沙箱化 { 利用 freebsd capsicum 框架实现程序沙箱化} 原文：Sandbox Your Program Using FreeBSD's Capsicum 作者：Jake Freeland 发布日期：2023 年 9 月 1 日 当今时代，数据泄露的平均成本高达四百余万美元，令人惊讶的是，只有 51% 的公司计划增加安全投资^1^。出现这一数字，很可能是因为实施稳健安全方案的成本太高。 许多安全框架都非常复杂，Capsicum 却以简洁见长。开发者能相对容易地把 Capsicum 集成到程序中，既能保护应用，又能压低高昂的实施成本。 本文展示 Capsicum 都能做些什么，并给出将该框架集成到新旧程序中的详尽指南。 Capsicum { capsicum} Capsicum 是一款轻量级安全框架，提供了限制程序能力的原语。更具体地说，Capsicum 能让开发者把程序隔离到安全沙箱中。该框架围绕最小特权原则设计：程序只能访问运行所需的资源。 能力沙箱 { 能力沙箱} 在支持 Capsicum 的系统上，程序可以用 进入沙箱： 注意 为简洁起见，本文档中的代码片段省略了错误处理。实际使用时，应在适当位置加入错误处理。 无需链接额外的库；Capsicum 支持已内置于标准 C 库（libc）。 Capsicum 能让\n利用 FreeBSD Capsicum 框架实现程序沙箱化 {#利用-freebsd-capsicum-框架实现程序沙箱化}\nCapsicum {#capsicum}\n能力沙箱 {#能力沙箱}\n沙箱化的分区 {#沙箱化的分区}\n使用 libcasper(3) 请求资源 {#使用-libcasper-3-请求资源}\n使用 Casper 服务 {#使用-casper-服务}\n创建 Casper 服务 {#创建-casper-服务}\n限制 Casper 服务 {#限制-casper-服务}\n为 Casper 服务创建限制 {#为-casper-服务创建限制}\n回顾：Casper 服务的组成部分 {#回顾-casper-服务的组成部分}\n检测违规 {#检测违规}\n./cap_violate\nkdump\nunzip foo.zip\nkdump\n能力 (Capabilities) {#能力-capabilities}\n使用 Capsicum 提升安全性 {#使用-capsicum-提升安全性}\n参考资料 {#参考资料}\n相关资料 {#相关资料}\nFreeBSD 网络文章集锦\n目录\nFreeBSD 特色开发项目（滚动更新）\nzfs 速查手册\nFreeBSD 16.0 开发计划\nFreeBSD Jail 的安全性\nFreeBSD Jail 是容器吗？\nFrankenPad T25 上的 FreeBSD 14.3\nFreeBSD Jail 容器中的 Minecraft 服务器\nFreeBSD 15.0 开发计划\nZFS 启动环境中的其他 FreeBSD 版本\nZFS 启动环境详解\n使用 ZFS 启动环境更新 FreeBSD\nRealtek RTL8188CUS – USB 802.11n 无线网卡评测\n为什么是 FreeBSD？\n使用 Pacemaker 与 Corosync 构建 FreeBSD 集群\n在 FreeBSD 上以 lsblk(8) 风格列出块设备\n新型 ZFS 启动环境工具\nFreeBSD 企业级 1 PB 存储\n在 FreeBSD 容器上运行 RabbitMQ 集群"
+++
# 利用 FreeBSD Capsicum 框架实现程序沙箱化 {#利用-freebsd-capsicum-框架实现程序沙箱化}

- 原文：[Sandbox Your Program Using FreeBSD's Capsicum](https://cdaemon.com/posts/capsicum)
- 作者：Jake Freeland  
- 发布日期：2023 年 9 月 1 日

当今时代，数据泄露的平均成本高达四百余万美元，令人惊讶的是，只有 51% 的公司计划增加安全投资^[1](https://cdaemon.com/posts/capsicum#cite_note-1)^。出现这一数字，很可能是因为实施稳健安全方案的成本太高。

许多安全框架都非常复杂，Capsicum 却以简洁见长。开发者能相对容易地把 Capsicum 集成到程序中，既能保护应用，又能压低高昂的实施成本。

本文展示 Capsicum 都能做些什么，并给出将该框架集成到新旧程序中的详尽指南。

## Capsicum {#capsicum}

Capsicum 是一款轻量级安全框架，提供了限制程序能力的原语。更具体地说，Capsicum 能让开发者把程序隔离到安全沙箱中。该框架围绕最小特权原则设计：程序只能访问运行所需的资源。

## 能力沙箱 {#能力沙箱}

在支持 Capsicum 的系统上，程序可以用 `cap_enter(2)` 进入沙箱：

```c,label=c
#include <sys/capsicum.h>
#include <stdio.h>

int
main(void)
{
    /* 进入 Capsicum 的能力模式。 */
    cap_enter();
    printf("Hello world from capability mode\n");
    return (0);
}
```

> **注意**
>
> 为简洁起见，本文档中的代码片段省略了错误处理。实际使用时，应在适当位置加入错误处理。

无需链接额外的库；Capsicum 支持已内置于标准 C 库（libc）。

Capsicum 能让开发者借助能力模式把程序沙箱化。程序一旦调用 `cap_enter(2)` 进入能力模式，就无法再自行获取新资源。例如，用 `open(2)` 打开文件会触发能力违规，使该函数调用失败，并把 `errno` 设为 `ECAPMODE`，即“Not permitted in capability mode”（在能力模式下不被允许）。

给程序做 Capsicum 化，一种思路是在进入能力模式前先把资源全部打开。程序事先拿到的资源，在沙箱内仍然可以使用。

若程序需要访问某个子目录域中数量未知的资源，`openat(2)`、`mkdirat(2)`、`bindat(2)` 等 `*at()` 系统调用会很有用。这些函数需要一个额外的描述符参数，作为打开新资源时的相对引用点。

```c,label=c
int dirfd;

dirfd = open("/home/jfree", O_RDONLY | O_DIRECTORY);
cap_enter();

/* 打开 "/home/jfree/foo"。 */
if (openat(dirfd, "foo", O_RDONLY) < 0)
    printf("This will not happen\n");
```

在这个例子中，`dirfd` 是在进入能力模式之前获取的。程序进入能力模式后，`dirfd` 就能作为相对参考点访问 `home/jfree/foo`。相对引用所划定的子目录域之外，则无法访问。

```c,label=c
int dirfd;

dirfd = open("/home/jfree", O_RDONLY | O_DIRECTORY);
cap_enter();

/* 打开 "/home/beastie"。 */
if (openat(dirfd, "../beastie", O_RDONLY) < 0)
    printf("This will happen\n");
```

该 `openat(2)` 调用会失败，因为 `../beastie` 路径指向的目录不在 `dirfd` 提供的目录层级之内。

进程间通信同样受到限制。进入能力模式的进程无法向其他进程发送信号，也不能使用命名共享内存对象。某些系统接口完全不可用，如 `reboot(2)` 和 `kldload(2)`。好在这些限制都有办法绕开。

### 沙箱化的分区 {#沙箱化的分区}

预先打开资源，对那些资源需求可预测的程序非常有效，但有些程序需要按需获取资源。这时开发者可以选择只沙箱化程序的特定部分。

如果整个程序没法在沙箱中运行，那么可以尝试隔离分区（compartmentalization）。隔离分区就是把一个程序拆成多个分区，每个分区各有自己的基本任务。采用隔离分区架构，开发者可以把受信任的代码留在沙箱之外，而把不安全或危险的代码隔离到沙箱化的分区里。危险代码中一旦出现安全漏洞，也会被隔离在沙箱内。

Capsicum 提供了直观的接口，可用来沙箱化程序的特定部分。程序随时可以派生一个新的子进程，让它在能力模式下执行危险代码。管道、套接字这类进程间通信原语可用来交换数据，而不会触发能力违规。

```c,label=c
pid_t pid;
int pipefd[2], result;

pipe(pipefd);
/*
 * 创建一个子进程并将其隔离在能力沙箱中，
 * 在其中执行危险代码。
 */
pid = fork();
if (pid == 0) {
    close(pipefd[0]);
    cap_enter();
    result = dangerous_function();
    write(pipefd[1], &result, sizeof(result));
    exit(0);
}
close(pipefd[1]);
/* 从沙箱子进程获取结果。 */
result = read(pipefd[0], &result, sizeof(result));
printf("Result: %d\n", result);
/* 在父进程中继续正常执行。 */
```

父进程可在沙箱之外运行，而子进程在隔离环境中执行危险代码。若程序已经做了隔离分区，开发者可以从沙箱化每个分区入手。大多数分区可能需要针对能力模式做些重构，但哪些部分需要沙箱化，开发者可以自行取舍。若实施得当，这比沙箱化整个程序更省事，安全性还能大幅提升。

### 使用 libcasper(3) 请求资源 {#使用-libcasper-3-请求资源}

有些程序在设计时并未考虑隔离分区。开发者可以重新架构这些软件，但这通常需要大量时间和资源。幸运的是，有些复杂程序不适合隔离分区，`libcasper(3)` 库能帮上开发者的忙。开发者可以利用 `libcasper(3)` 提供的接口，在能力沙箱内部获取新资源。

#### 使用 Casper 服务 {#使用-casper-服务}

在程序进入能力模式之前，可以与某个 casper 服务建立通信通道。Casper 服务是运行在能力沙箱之外的进程，与调用进程同时运行。这条通信通道可用于向 casper 服务请求新资源。

> **注意**
>
> `libcasper(3)` 通道应在进入能力模式之前打开，否则 casper 进程会继承父进程的沙箱。

```c,label=c
cap_channel_t *cap_casper, *cap_net;
struct addrinfo *res;
int s;

/* 获取访问 libcasper(3) 服务的能力。 */
cap_casper = cap_init();

/*
 * 使用 cap_casper 能力与 "system.net" casper 服务
 * 建立通信通道。
 */
cap_net = cap_service_open(cap_casper, "system.net");

/*
 * 不再需要打开更多 casper 服务。
 * 关闭 cap_casper 能力。
 */
cap_close(cap_casper);

/*
 * 使用 cap_net(3) 库提供的 getaddrinfo() 变体。
 */
cap_getaddrinfo(cap_net, "freebsd.org", "80", NULL, &res);

s = socket(res->ai_family, res->ai_socktype, res->ai_protocol);

/*
 * 使用 cap_net(3) 库提供的 connect() 变体。
 */
cap_connect(cap_net, s, res->ai_addr, res->ai_addrlen);
```

`cap_net(3)` 库借助 `libcasper(3)`，提供了支持能力模式的 libc 网络函数；没有它，这些函数会因 `ECAPMODE` 而失败。使用 `libcasper(3)` 接口的函数，按惯例以 `cap_` 为前缀，表示它们能在能力模式下成功执行。此外还有若干类似 `cap_net(3)` 的 casper 服务库，同样提供带 `cap_` 前缀的 libc 函数。完整列表可在 `libcasper(3)` 手册页中找到。

如果程序支持在没有 `libcasper(3)` 的情况下构建，开发者也可以使用 `cap_` 函数，而无需用 `#ifdef WITH_CASPER` 包装。大多数 casper 服务把 `cap_` 函数定义为宏，`WITH_CASPER` 未定义时，这些宏会替换成不带 `cap_` 的形式。

#### 创建 Casper 服务 {#创建-casper-服务}

Casper 服务库把 `libcasper(3)` 接口藏得很好，程序开发者无需直接和它打交道。有时程序需要访问现有 casper 服务库未提供的资源，这时开发者可以自行创建 `libcasper(3)` 服务。

所有 `libcasper(3)` 服务都基于 `CREATE_SERVICE(3)` 宏：

```c,label=c
CREATE_SERVICE(name, limit_func, command_func, flags);
```

每个参数都很重要，其中 `command_func` 函数指针尤为值得关注，因为它是服务的主例程。通过 `cap_service_open(3)` 打开服务后，服务会等待命令。服务收到命令，就把它传给 `command_func` 的 `cmd` 参数。

```c,label=c
/*
 * cap_net(3) casper 服务库使用的命令函数。
 */
static int
net_command(const char *cmd, const nvlist_t *limits, nvlist_t *nvlin,
    nvlist_t *nvlout)
{
    if (strcmp(cmd, "bind") == 0)
        return (net_bind(limits, nvlin, nvlout));
    else if (strcmp(cmd, "connect") == 0)
        return (net_connect(limits, nvlin, nvlout));
    else if (strcmp(cmd, "gethostbyname") == 0)
        return (net_gethostbyname(limits, nvlin, nvlout));
    else if (strcmp(cmd, "gethostbyaddr") == 0)
        return (net_gethostbyaddr(limits, nvlin, nvlout));
    else if (strcmp(cmd, "getnameinfo") == 0)
        return (net_getnameinfo(limits, nvlin, nvlout));
    else if (strcmp(cmd, "getaddrinfo") == 0)
        return (net_getaddrinfo(limits, nvlin, nvlout));

    return (EINVAL);
}

CREATE_SERVICE("system.net", net_limit, net_command, 0);
```

大多数 `command_func` 会把 `cmd` 字符串与一组字符串字面量比较，匹配就调用对应的函数。Casper 服务运行在能力沙箱之外，因此 `command_func` 内调用的所有函数都以环境权限（ambient authority）运行，也就是可以随意获取新资源。

程序与 casper 服务之间可以用 `cap_xfer_nvlist(3)` 函数交换资源。命令字符串以及该命令所需的资源，必须先封装进 `nvlist(9)` 再传输给服务。nvlist 可以存储数字、字符串、二进制数据、描述符以及其他 nvlist。每个资源都必须配一个标识名，供检索时使用。

```c,label=c
/*
 * 向与 @chan 绑定的 casper 服务发送 "bind" 命令。
 */
static int
cap_bind(cap_channel_t *chan, int sockfd, const struct sockaddr *addr,
    socklen_t addrlen)
{
    nvlist_t *nvl = nvlist_create(0);
    int error;

    nvlist_add_string(nvl, "cmd", "bind");
    nvlist_add_descriptor(nvl, "sockfd", sockfd);
    nvlist_add_binary(nvl, "addr", addr, addrlen);

    nvl = cap_xfer_nvlist(chan, nvl);
    if (nvl == NULL)
        return (-1);

    error = nvlist_get_number(nvl, "error");
    if (error != 0) {
        nvlist_destroy(nvl);
        errno = error;
        return (-1);
    }

    error = dup2(sockfd, nvlist_get_descriptor(nvl, "sockfd"));
    nvlist_destroy(nvl);

    return (error == -1 ? -1 : 0);
}
```

`cap_xfer_nvlist(3)` 函数会把 `nvl` nvlist 发送到与 `chan` 绑定的 casper 服务。nvlist 一到，服务就提取出命令字符串，并调用自己的 `command_func`。

回顾 `net_command()` 中的片段：

```c,label=c
if (strcmp(cmd, "bind") == 0)
        return (net_bind(limits, nvlin, nvlout));
```

`cap_bind()` 发送的是 `"bind"` 命令字符串，因此该 `strcmp()` 条件成立，随即调用 `net_bind()`。

```c,label=c
/*
 * net_bind() 函数的简化版。
 * 负责从 @nvlin 提取参数，调用 bind(2)，
 * 并将返回值加入 @nvlout。
 */
static int
net_bind(const nvlist_t *limits __unused, nvlist_t *nvlin, nvlist_t *nvlout)
{
    int sockfd;
    const void *addr;
    size_t len;

    addr = nvlist_get_binary(nvlin, "addr", &len);
    sockfd = nvlist_take_descriptor(nvlin, "sockfd");
    if (bind(sockfd, saddr, len) < 0) {
        int serrno = errno;
        close(sockfd);
        return (serrno);
    }
    nvlist_move_descriptor(nvlout, "sockfd", sockfd);

    return (0);
}
```

`bind(2)` 成功后，必须把套接字传回能力沙箱。`nvlist_move_descriptor(9)` 函数会把套接字描述符移入 `nvlout` nvlist，并接管该描述符的所有权（译注：原文此处将 `nvlist_move_descriptor(9)` 误写为 `nvlist_move_decriptor(9)`）。

回顾 `cap_bind()` 中的片段：

```c,label=c
nvl = cap_xfer_nvlist(chan, nvl);
    if (nvl == NULL)
        err(1, "Failed transfer bind() nvlist");
```

`cap_xfer_nvlist(9)` 的返回值是 `nvlout` nvlist，其中保存着已绑定的套接字描述符。可以用 `nvlist_get_descriptor(nvl, "sockfd")` 从返回的 nvlist 中借用该描述符。

#### 限制 Casper 服务 {#限制-casper-服务}

Casper 服务提供的接口通常过于宽泛。使用 `cap_net(3)` 时，你可能只需要服务提供的部分函数。大多数服务库会定义自己的限制机制，使开发者可以禁用程序不需要的函数。

```c,label=c
/*
 * 使用 cap_net(3) 的限制机制，仅允许解析 freebsd.org
 * 在 80 端口上的地址。
 *
 * 假设 cap_net(3) 服务已经打开并在 @cap_net 上监听。
 */
cap_net_limit_t *limit;
int familylimit;

/* 仅允许名称解析 (cap_getaddrinfo(3))。 */
limit = cap_net_limit_init(cap_net, CAPNET_NAME2ADDR);

/* 将名称解析限制为 "freebsd.org" 的 80 端口。 */
cap_net_limit_name2addr(limit, "freebsd.org", "80");

/* 将名称解析限制为 IPv4 地址。 */
familylimit = AF_INET;
cap_net_limit_name2addr_family(limit, &familylimit, 1);

/* 将限制应用到 cap_net。 */
cap_net_limit(limit);
```

每个服务库都提供不同的限制机制。使用方式太多，此处无法一一列举，建议开发者查阅各服务库的手册，了解具体细节和示例。


#### 为 Casper 服务创建限制 {#为-casper-服务创建限制}

开发者可以在 `CREATE_SERVICE(3)` 中指定 `limit_func` 函数指针，用来限制服务接口。程序调用 `cap_limit_set(3)` 时，传入的 `limits` 会被重定向到 casper 服务的 `limit_func`，在那里得到相应处理。这一机制很灵活，服务可以据此对接口做精细限制。

大多数服务库会为 `cap_limit_set(3)` 提供包装函数，并使用自定义的 `_limit_t` 类型。该类型由服务库自己定义，用来跟踪各项服务特有的限制。

限制越细，实现起来就越容易变复杂。像 `cap_net(3)` 这样的服务对接口的控制范围很广，其限制函数不得不处理各种边界情况。随便看一眼 `cap_net(3)` 的限制函数就能发现，它为每种“限制模式”分别实现了验证函数，确保限制得到正确应用和执行。

```c,label=c
/*
 * cap_net(3) 中 net_limit() 函数的片段。
 * 为清晰起见，此处删去了部分代码。
 * 上下文见 "lib/libcasper/services/cap_net/cap_net.c"。
 */
while ((name = nvlist_next(newlimits, NULL, &cookie)) != NULL) {
        /* ... */
        if (strcmp(name, LIMIT_NV_BIND) == 0) {
                hasbind = true;
                if (!verify_bind_newlimts(oldlimits,
                    cnvlist_get_nvlist(cookie))) {
                        return (ENOTCAPABLE);
                }
        } else if (strcmp(name, LIMIT_NV_CONNECT) == 0) {
                hasconnect = true;
                if (!verify_connect_newlimits(oldlimits,
                    cnvlist_get_nvlist(cookie))) {
                        return (ENOTCAPABLE);
                }
        } else if (strcmp(name, LIMIT_NV_ADDR2NAME) == 0) {
                hasaddr2name = true;
                if (!verify_addr2name_newlimits(oldlimits,
                    cnvlist_get_nvlist(cookie))) {
                        return (ENOTCAPABLE);
                }
        } else if (strcmp(name, LIMIT_NV_NAME2ADDR) == 0) {
                hasname2addr = true;
                if (!verify_name2addr_newlimits(oldlimits,
                    cnvlist_get_nvlist(cookie))) {
                        return (ENOTCAPABLE);
                }
        }
}
```

限制函数天然依赖它所限制的服务，因此没有统一的编写模式。想为 casper 服务创建限制的开发者，可以参考 FreeBSD 源码 `lib/libcasper/services` 中系统服务库的示例。

#### 回顾：Casper 服务的组成部分 {#回顾-casper-服务的组成部分}

casper 服务由以下四个主要部分组成：

- 以 `cap_` 为前缀的函数，通过 `cap_xfer_nvlist(3)` 向 casper 服务发送命令；
- 在沙箱外执行命令相关代码并返回新资源的 `command_func`；
- 限制服务用途的 `limit_func`；
- 将服务拼接在一起的 `CREATE_SERVICE(3)` 宏。

技术上当然可以创建返回任意命名资源的 casper 服务，但这会背离把程序隔离在沙箱中的初衷。设计良好的 casper 服务接口应当有限而严格，这样别人就没法利用它们。

### 检测违规 {#检测违规}

程序进入能力模式后，是否遵守沙箱规则并不总是显而易见。试图打开受限资源的函数会触发能力违规，并返回 `errno = ECAPMODE`。即便错误检查做得再好，排查违规也可能很耗时。好在 `ktrace(2)` 内核跟踪工具能帮忙找出违规。

通常，程序必须进入能力模式才会报告违规，但 `ktrace(2)` 能在程序 **未进入** 能力模式时记录违规。这意味着开发者无需修改程序，就能运行违规跟踪，查看违规发生在哪里。由于程序并未真正进入能力模式，程序依然会获取资源并正常执行。

在程序开头添加以下两行即可启用违规跟踪：

```c,label=c
open("ktrace.out", O_RDONLY | O_CREAT | O_TRUNC);
ktrace("ktrace.out", KTROP_SET, KTRFAC_CAPFAIL, getpid());
```

这段代码创建了 `ktrace(2)` 的输出文件，并指定 `KTRFAC_CAPFAIL` 跟踪点以记录能力失败。

> **注意**
>
> `ktrace(2)` 手册页详细说明了 `ktrace(2)` 系统调用的用法。启用其他跟踪点（如用 `KTRFAC_NAMEI` 记录文件名查找）有助于定位文件系统违规的来源。

下面的 `cap_violate` 例程试图触发 `ktrace(2)` 能捕获的每一种违规。不必理解这个例程具体在做什么，只要知道它会触发能力违规就够了。

```c,label=c
open("ktrace.out", O_RDONLY | O_CREAT | O_TRUNC);
ktrace("ktrace.out", KTROP_SET, KTRFAC_CAPFAIL, getpid());

cap_rights_init(&rights, CAP_READ);
caph_rights_limit(STDERR_FILENO, &rights);
write(STDERR_FILENO, &val, sizeof(val));

cap_rights_set(&rights, CAP_WRITE);
caph_rights_limit(STDERR_FILENO, &rights);

kinf.kf_structsize = sizeof(struct kinfo_file);
fcntl(STDIN_FILENO, F_KINFO, &kinf);

socket(AF_INET, SOCK_RAW, IPPROTO_ICMP);

addr.sin_family = AF_INET;
addr.sin_port = htons(5000);
addr.sin_addr.s_addr = INADDR_ANY;
bind(socket(AF_INET, SOCK_DGRAM, IPPROTO_UDP),
    (const struct sockaddr *)&addr, sizeof(addr));
sendto(fd, NULL, 0, 0, (const struct sockaddr *)&addr, sizeof(addr));

kill(getppid(), SIGCONT);

openat(AT_FDCWD, "/", O_RDONLY);

CPU_SET(0, &cpuset_mask);
cpuset_setaffinity(CPU_LEVEL_WHICH, CPU_WHICH_PID, getppid(),
    sizeof(cpuset_mask), &cpuset_mask);
```

一旦开始跟踪某个进程，跟踪数据就会一直记录，直到进程退出或清除跟踪点。满足其中任一条件后，就可以用 `kdump(2)` 把 `ktrace(2)` 的转储转换成便于阅读的格式。

```shell,label=shell
# ./cap_violate
# kdump
  1915 cap_violate CAP   operation requires CAP_WRITE, descriptor holds CAP_READ
  1915 cap_violate CAP   attempt to increase capabilities from CAP_READ to CAP_READ,CAP_WRITE
  1915 cap_violate CAP   system call not allowed: fcntl, cmd: F_KINFO
  1915 cap_violate CAP   socket: protocol not allowed: IPPROTO_ICMP
  1915 cap_violate CAP   system call not allowed: bind
  1915 cap_violate CAP   sendto: restricted address lookup: struct sockaddr { AF_INET, 0.0.0.0:5000 }
  1915 cap_violate CAP   kill: signal delivery not allowed: SIGCONT
  1915 cap_violate CAP   openat: restricted VFS lookup: AT_FDCWD
  1915 cap_violate CAP   cpuset_setaffinity: restricted cpuset operation
```

`cap_violate` 程序中的每次违规都会在 `kdump(1)` 输出中生成一条 CAP 记录。开发者可利用这些输出定位并替换触发违规的代码。

大多数实际程序应尽量避免违规，而不是像 `cap_violate` 那样触发。下面的 `kdump(1)` 输出，是启用 `KTRFAC_CAPFAIL` 与 `KTRFAC_NAMEI` 跟踪点后，用 `unzip(1)` 解压归档文件（尚未进行 Capsicum 化）的结果。

```shell,label=shell
# unzip foo.zip
# kdump
  1926 unzip    NAMI  "foo.zip"
  1926 unzip    CAP   openat: restricted VFS lookup: AT_FDCWD
  1926 unzip    CAP   system call not allowed: open
  1926 unzip    NAMI  "/etc/localtime"
  1926 unzip    NAMI  "bar"
  1926 unzip    CAP   fstatat: restricted VFS lookup: AT_FDCWD
  1926 unzip    CAP   system call not allowed: mkdir
  1926 unzip    NAMI  "bar"
  1926 unzip    NAMI  "bar"
  1926 unzip    CAP   fstatat: restricted VFS lookup: AT_FDCWD
  1926 unzip    NAMI  "bar/bar.txt"
  1926 unzip    CAP   fstatat: restricted VFS lookup: AT_FDCWD
  1926 unzip    NAMI  "bar/bar.txt"
  1926 unzip    CAP   openat: restricted VFS lookup: AT_FDCWD
  1926 unzip    NAMI  "baz"
  1926 unzip    CAP   fstatat: restricted VFS lookup: AT_FDCWD
  1926 unzip    CAP   system call not allowed: mkdir
  1926 unzip    NAMI  "baz"
  1926 unzip    NAMI  "baz"
  1926 unzip    CAP   fstatat: restricted VFS lookup: AT_FDCWD
  1926 unzip    NAMI  "baz/baz.txt"
  1926 unzip    CAP   fstatat: restricted VFS lookup: AT_FDCWD
  1926 unzip    NAMI  "baz/baz.txt"
  1926 unzip    CAP   openat: restricted VFS lookup: AT_FDCWD
```

这类输出更接近开发者在自己程序中会看到的情况。`unzip(2)` 正在重建 zip 文件中的目录结构。所有 `open(2)`、`fstat(2)` 和 `mkdir(2)` 调用，都被悄悄转换成了带 `AT_FDCWD` 的 `*at()` 变体。做这件事的不是 `unzip(1)`，而是 libc。`AT_FDCWD` 在能力模式下不可用，因此会触发违规。要规避这类问题，可以在进入能力模式前打开一个当前目录描述符（等同于 `AT_FDCWD`），再把该描述符作为相对引用传给 `openat(2)`、`fstatat(2)` 和 `mkdirat(2)`。

> **注意**
>
> 在能力模式下，违规总会报错，但跟踪过程中并不把违规当错误，因此程序行为可能不同。

违规跟踪不过是开发者工具箱里的又一件工具。在 `ktrace(2)` 下运行程序只需几秒钟，结果几乎总能成为用 Capsicum 沙箱化程序的不错起点。

## 能力 (Capabilities) {#能力-capabilities}

尽管名称相似，能力模式 (capability mode) 和能力 (capabilities) 是不同的内核原语。

- 能力模式是 Capsicum 实现的安全沙箱。
- 能力是经过扩展、带有权限的文件描述符。

如果用户想对某个能力描述符执行 `read(2)`，该描述符必须拥有 `CAP_READ` 权限；如果想对某个套接字能力描述符执行 `bind(2)`，该描述符必须拥有 `CAP_BIND` 权限。几乎所有描述符操作都有细粒度权限，完整列表见 `rights(4)` 手册页。

用 `open(2)`、`socket(2)` 等创建文件描述符时，内核会赋予它完整的能力集。可以用 `cap_rights_limit(2)` 函数限制描述符的能力。

```c,label=c
/*
 * 将文件描述符限制为只读。
 */
cap_rights_t rights;
int fd;
char buf[1] = 'x';

fd = open("/home/jfree/foo", O_RDWR);

cap_rights_init(&rights, CAP_READ);
cap_rights_limit(fd, &rights);

if (read(fd, buf, sizeof(buf)) < 0)
    printf("This will not happen because we have CAP_READ\n");

if (write(fd, buf, sizeof(buf)) < 0)
    printf("This will happen because we are missing CAP_WRITE\n");
```

能力的设计原则是最小化权限。描述符的权限一旦受限，就不应再执行超出权限的操作。描述符的权限随时可以限制，却永远不能扩展。

```c,label=c
/*
 * 试图扩展描述符的权限。
 */
cap_rights_t rights;
int fd;

fd = open("/home/jfree/foo", O_RDWR);

cap_rights_init(&rights, CAP_READ);
cap_rights_limit(fd, &rights);

cap_rights_set(&rights, CAP_WRITE);
if (cap_rights_limit(fd, &rights) < 0)
    printf("Failed to apply rights; rights can never be extended\n");
```

如果对程序做沙箱化限制得太死，开发者可以改为限制能力描述符。能力能精细控制允许哪些操作，但使用这种保护的程序容易受人为疏忽影响。开发者一旦忘记限制某项能力，恶意代码就有了滥用的可乘之机。

追求最高安全性的开发者，可以在能力模式内部使用能力。能力提供了能力模式本身不具备的细粒度功能。例如，把描述符限制为只允许 `read(2)`，能力做得到，能力模式却做不到。


## 使用 Capsicum 提升安全性 {#使用-capsicum-提升安全性}

[能力模式](https://cdaemon.com/posts/capsicum#the-capability-sandbox) 和 [能力](https://cdaemon.com/posts/capsicum#capabilities) 的设计初衷都是为了让程序更安全。能力模式把程序与系统其余部分隔离开来，由此提供确定的安全保障。能力则提供了一种更灵活、但不如前者严格的方式来限制程序权限。只要正确集成其中任意一种原语，开发者就能确信自己的程序比引入 Capsicum 之前更安全。

## 参考资料 {#参考资料}

1. ["Cost of a Data Breach Report 2023"](https://www.ibm.com/reports/data-breach). IBM Corporation. 2023-07-24. Retrieved 2023-08-31.

## 相关资料 {#相关资料}

- [https://www.cl.cam.ac.uk/research/security/capsicum/](https://www.cl.cam.ac.uk/research/security/capsicum/)
- [https://www.usenix.org/legacy/events/sec10/tech/full\_papers/Watson.pdf](https://www.usenix.org/legacy/events/sec10/tech/full_papers/Watson.pdf)
- [https://wiki.freebsd.org/Capsicum](https://wiki.freebsd.org/Capsicum)
