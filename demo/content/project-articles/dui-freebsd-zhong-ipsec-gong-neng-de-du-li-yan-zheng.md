+++
title = "对 FreeBSD 中 IPsec 功能的独立验证"
template = "page.html"
weight = 24
date = 2026-12-15T21:02:44+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/articles/edit/main/dui-freebsd-zhong-ipsec-gong-neng-de-du-li-yan-zheng.md"
nav_key = "project-articles/dui-freebsd-zhong-ipsec-gong-neng-de-du-li-yan-zheng"
edit_path = "dui-freebsd-zhong-ipsec-gong-neng-de-du-li-yan-zheng.md"
updated = "2026-12-15T21:02:44+08:00"
prev = { title = "在个人计算机上实现 UFS 日志功能", path = "@/project-articles/zai-tai-ji-shang-shi-xian-ufs-ri-zhi-gong-neng.md" }
next = { title = "NanoBSD 简介", path = "@/project-articles/nanobsd-jian-jie.md" }
font_preload = [5, 6, 7, 9, 13, 22, 27, 28, 29, 30, 31, 33, 257]
critical_text = "对 FreeBSD 中 IPsec 功能的独立验证\n对 FreeBSD 中 IPsec 功能的独立验证 { 对 freebsd 中 ipsec 功能的独立验证} 原文：Independent Verification of IPsec Functionality in FreeBSD 摘要 { 摘要} 你安装了 IPsec，它看起来工作正常。你怎么知道它真在工作？我在这里介绍一种用实验验证 IPsec 是否正常工作的方法。 1. 问题 { 1 问题} 首先，假设你已经完成 安装 IPsec。你怎么知道它确实在起作用（见 注意事项）？当然，配置有误时你的连接无法工作，而最终配置正确时它就能工作。netstat(1) 会把相关信息列出来。但你能否独立确认？ 2. 解决方案 { 2 解决方案} 首先，介绍一点与密码学相关的信息论： 1. 加密数据呈均匀分布，即每个符号的熵取最大值； 2. 原始的未压缩数据通常是冗余的，即熵低于最大值。 假设你能测量网络接口进出数据的熵，就能看出未加密数据与加密数据的差别。即使“加密模式”下的部分数据并未加密，这一点依然成立——因为数据包要能被路由，最外层的 IP 头就必须保持未加密。 2.1. MUST { 2 1 must} Ueli Maurer 的“随机比特生成器通用统计检验”（MUST）可以快速测量样本的熵。它使用类似压缩的算法。测量文件连续数据块（约四分之一兆字节）的变体，见 Maurer 通用\n对 FreeBSD 中 IPsec 功能的独立验证 {#对-freebsd-中-ipsec-功能的独立验证}\n摘要 {#摘要}\n1. 问题 {#_1-问题}\n2. 解决方案 {#_2-解决方案}\n2.1. MUST {#_2-1-must}\n2.2. Tcpdump {#_2-2-tcpdump}\n3. 实验 {#_3-实验}\n4. 注意事项 {#_4-注意事项}\n5. IPsec 的定义 {#_5-ipsec-的定义}\n6. 安装 IPsec {#_6-安装-ipsec}\n7. src/sys/i386/conf/KERNELNAME {#_7-src-sys-i386-conf-kernelname}\n8. Maurer 通用统计检验（块大小为 8 位） {#_8-maurer-通用统计检验-块大小为-8-位}\nFreeBSD 文章\n编辑日志\n目录\nvm-bhyve Wiki\n参与 FreeBSD\n提交者指南\n构建 FreeBSD 基本系统软件包仓库\n使用 FreeBSD 开发产品\nFreeBSD 上的打印服务器（CUPS）\nFreeBSD 虚拟内存系统设计要素\nBSD 简介\n桥接过滤器\n字体与 FreeBSD\n面向 FreeBSD 和 UNIX® 的新用户的简介\nFreeBSD 和固态硬盘\nFreeBSD 许可政策\n面向 Linux® 用户的 FreeBSD 快速入门指南\nFreeBSD 发布工程\nFreeBSD 状态报告流程\nFreeBSD 对闰秒的支持"
+++
# 对 FreeBSD 中 IPsec 功能的独立验证 {#对-freebsd-中-ipsec-功能的独立验证}

- 原文：[Independent Verification of IPsec Functionality in FreeBSD](https://docs.freebsd.org/en/articles/ipsec-must/)

## 摘要 {#摘要}

你安装了 IPsec，它看起来工作正常。你怎么知道它真在工作？我在这里介绍一种用实验验证 IPsec 是否正常工作的方法。

## 1. 问题 {#_1-问题}

首先，假设你已经完成 [安装 IPsec](https://docs.freebsd.org/en/articles/ipsec-must/#ipsec-install)。你怎么知道它确实在起作用（见 [注意事项](https://docs.freebsd.org/en/articles/ipsec-must/#caveat)）？当然，配置有误时你的连接无法工作，而最终配置正确时它就能工作。[netstat(1)](https://man.freebsd.org/cgi/man.cgi?query=netstat&sektion=1&format=html) 会把相关信息列出来。但你能否独立确认？

## 2. 解决方案 {#_2-解决方案}

首先，介绍一点与密码学相关的信息论：

1. 加密数据呈均匀分布，即每个符号的熵取最大值；
2. 原始的未压缩数据通常是冗余的，即熵低于最大值。

假设你能测量网络接口进出数据的熵，就能看出未加密数据与加密数据的差别。即使“加密模式”下的部分数据并未加密，这一点依然成立——因为数据包要能被路由，最外层的 IP 头就必须保持未加密。

### 2.1. MUST {#_2-1-must}

Ueli Maurer 的“随机比特生成器通用统计检验”（[MUST](https://web.archive.org/web/20011115002319/http://www.geocities.com/SiliconValley/Code/4704/universal.pdf)）可以快速测量样本的熵。它使用类似压缩的算法。测量文件连续数据块（约四分之一兆字节）的变体，见 [Maurer 通用统计检验（块大小为 8 位）](https://docs.freebsd.org/en/articles/ipsec-must/#code)。

### 2.2. Tcpdump {#_2-2-tcpdump}

我们还需要一种捕获原始网络数据的方法。名为 [tcpdump(1)](https://man.freebsd.org/cgi/man.cgi?query=tcpdump&sektion=1&format=html) 的程序可以完成这件事，前提是你在 [**src/sys/i386/conf/KERNELNAME**](https://docs.freebsd.org/en/articles/ipsec-must/#kernel) 中启用了 *Berkeley Packet Filter* 接口。

命令：

```sh,label=sh
tcpdump -c 4000 -s 10000 -w dumpfile.bin
```

将捕获 4000 个原始数据包并写入 *dumpfile.bin*。在本例中，每个数据包最多捕获 10,000 字节。

## 3. 实验 {#_3-实验}

实验步骤如下：

1. 打开一个连到 IPsec 主机的窗口，再打开一个连到不安全主机的窗口。
2. 接着启动 [Tcpdump](https://docs.freebsd.org/en/articles/ipsec-must/#tcpdump)。
3. 在“安全”窗口中运行 UNIX® 命令 [yes(1)](https://man.freebsd.org/cgi/man.cgi?query=yes&sektion=1&format=html)，它会持续输出 `y` 字符。运行一段时间后停止，切换到不安全的窗口重复上述操作，同样运行一段时间后停止。
4. 然后对捕获的数据包运行 [Maurer 通用统计检验（块大小为 8 位）](https://docs.freebsd.org/en/articles/ipsec-must/#code)。你应该会看到类似下面的输出。需要注意的是，安全连接的结果为期望值（7.18）的 93%（6.7），而“正常”连接的结果只有期望值的 29%（2.1）。

```sh,label=sh
   % tcpdump -c 4000 -s 10000 -w ipsecdemo.bin
   % uliscan ipsecdemo.bin
   Uliscan 21 Dec 98
   L=8 256 258560
   Measuring file ipsecdemo.bin
   Init done
   Expected value for L=8 is 7.1836656
   6.9396 --------------------------------------------------------
   6.6177 -----------------------------------------------------
   6.4100 ---------------------------------------------------
   2.1101 -----------------
   2.0838 -----------------
   2.0983 -----------------
```

## 4. 注意事项 {#_4-注意事项}

该实验表明，IPsec 看来**确实**在**均匀地**分发负载数据，加密本该如此。然而，本文所述的实验无法检测出系统里许多可能存在的缺陷（对其中任何一种，我都没有证据）。这类缺陷包括密钥生成或交换不当、数据或密钥被他人看到、使用弱算法、内核被篡改等。请研究源代码，读懂代码。

## 5. IPsec 的定义 {#_5-ipsec-的定义}

IPsec 是 IPv4 的 Internet 协议安全扩展，IPv6 中必须使用。它是在 IP（主机到主机）层面协商加密与身份验证的协议。SSL 只保护一个应用套接字，SSH 只保护一次登录，PGP 只保护指定的文件或消息。IPsec 则加密两台主机之间的全部通信。

## 6. 安装 IPsec {#_6-安装-ipsec}

多数现代版本的 FreeBSD 在内核基础源码中就带有 IPsec 支持。因此你需要在内核配置文件中加入 `IPSEC` 选项，并在重新构建、重新安装内核之后，用 [setkey(8)](https://man.freebsd.org/cgi/man.cgi?query=setkey&sektion=8&format=html) 命令配置 IPsec 连接。

在 FreeBSD 上运行 IPsec 的完整指南见 [通过 IPsec 实现 VPN](https://docs.freebsd.org/en/articles/vpn-ipsec/)。

## 7. src/sys/i386/conf/KERNELNAME {#_7-src-sys-i386-conf-kernelname}

要用 [tcpdump(1)](https://man.freebsd.org/cgi/man.cgi?query=tcpdump&sektion=1&format=html) 捕获网络数据，内核配置文件中必须包含下面这一项。添加之后务必运行 [config(8)](https://man.freebsd.org/cgi/man.cgi?query=config&sektion=8&format=html)，然后重新构建并重新安装内核。

```sh,label=sh
device	bpf
```

## 8. Maurer 通用统计检验（块大小为 8 位） {#_8-maurer-通用统计检验-块大小为-8-位}

同一份代码也可以在[此链接](https://web.archive.org/web/20031204230654/http://www.geocities.com:80/SiliconValley/Code/4704/uliscanc.txt)找到。

```c,label=c
/*
  ULISCAN.c   ---块大小为 8

  1 Oct 98
  1 Dec 98
  21 Dec 98       uliscan.c 由 ueli8.c 改写

  本版本去除了 // 注释，以便用 Sun cc 编译

  本程序用 L=8 实现 Ueli M Maurer 的“随机比特生成器通用统计检验”

  从命令行接受文件名；将结果及其他信息写入标准输出。

  能妥善处理输入文件耗尽的情况。

  参考文献：J. Cryptology v 5 no 2, 1992 pp 89-105
  网上也能找到，我最初就是在那里看到的。

  -David Honig
  honig@sprynet.com

  用法：
  ULISCAN filename
  输出到 stdout
*/

#define L 8
#define V (1<<L)
#define Q (10*V)
#define K (100   *Q)
#define MAXSAMP (Q + K)

#include <stdio.h>
#include <math.h>

int main(argc, argv)
int argc;
char **argv;
{
  FILE *fptr;
  int i,j;
  int b, c;
  int table[V];
  double sum = 0.0;
  int iproduct = 1;
  int run;

  extern double   log(/* double x */);

  printf("Uliscan 21 Dec 98 \nL=%d %d %d \n", L, V, MAXSAMP);

  if (argc < 2) {
    printf("Usage: Uliscan filename\n");
    exit(-1);
  } else {
    printf("Measuring file %s\n", argv[1]);
  }

  fptr = fopen(argv[1],"rb");

  if (fptr == NULL) {
    printf("Can't find %s\n", argv[1]);
    exit(-1);
  }

  for (i = 0; i < V; i++) {
    table[i] = 0;
  }

  for (i = 0; i < Q; i++) {
    b = fgetc(fptr);
    table[b] = i;
  }

  printf("Init done\n");

  printf("Expected value for L=8 is 7.1836656\n");

  run = 1;

  while (run) {
    sum = 0.0;
    iproduct = 1;

    if (run)
      for (i = Q; run && i < Q + K; i++) {
        j = i;
        b = fgetc(fptr);

        if (b < 0)
          run = 0;

        if (run) {
          if (table[b] > j)
            j += K;

          sum += log((double)(j-table[b]));

          table[b] = i;
        }
      }

    if (!run)
      printf("Premature end of file; read %d blocks.\n", i - Q);

    sum = (sum/((double)(i - Q))) /  log(2.0);
    printf("%4.4f ", sum);

    for (i = 0; i < (int)(sum*8.0 + 0.50); i++)
      printf("-");

    printf("\n");

    /* 重新填充初始表 */
    if (0) {
      for (i = 0; i < Q; i++) {
        b = fgetc(fptr);
        if (b < 0) {
          run = 0;
        } else {
          table[b] = i;
        }
      }
    }
  }
}
```
