+++
title = "标准符合性项目"
template = "page.html"
weight = 31
date = 2026-12-18T01:26:09+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/dragonflybsd-Documentation/edit/main/developer/StandardsConformanceProject.md"
nav_key = "dragonflybsd/developer/StandardsConformanceProject"
edit_path = "developer/StandardsConformanceProject.md"
updated = "2026-12-18T01:26:09+08:00"
prev = { title = "回归测试", path = "@/dragonflybsd/developer/RegressionTest.md" }
next = { title = "网络栈（状态）", path = "@/dragonflybsd/developer/Status-NetworkStack.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 31, 257]
critical_text = "标准符合性项目\n标准符合性项目 { 标准符合性项目} 标准符合性项目 { 标准符合性项目 1} 2007 年 5 月 12 日由 termant 从 复制。 译者注： 本页表格为 2007 年的历史任务清单，保留原始状态；函数、宏与头文件名不翻译。原文表格内的 SUS、C99 头文件名等分组标签在 GFM 中无法保留，已提升为二至四级标题；同一头文件中成组的 PRI/SCN 宏合并为单行，名称与状态不变。状态含义：open = 未完成，closed = 已完成，started = 进行中。原文还把 iscntrl()、isdigit()、isgraph() 列在 complex.h 分组下（三者均为 ctype.h 函数），并把 atan2 () 的标准号写作 71.12.4.4（应为 7.12.4.4）；译文照原文保留。 SUS { sus} 任务 标准 参与者 开始日期 完成日期 状态 创建 posix(7) 手册页 SUSv3：不适用 < 进行中 ISO/IEC 9899:1999（即 C99） { iso iec 9899 1999 即 c99} assert.h { assert h} 任务 标准 参与者 开始日期 完成日期 状态 向 assert.h 添加 assert() 宏 c99: 7.2.1.1 < 未完成 complex.h { complex h} 任务 标准 参与者 开始\n标准符合性项目 {#标准符合性项目}\n标准符合性项目 {#标准符合性项目-1}\nSUS {#sus}\nISO/IEC 9899:1999（即 C99） {#iso-iec-9899-1999-即-c99}\nassert.h {#assert-h}\ncomplex.h {#complex-h}\nctype.h {#ctype-h}\nerrno.h {#errno-h}\nfenv.h {#fenv-h}\ninttypes.h {#inttypes-h}\niso646.h {#iso646-h}\nlocale.h {#locale-h}\nmath.h {#math-h}\nstdarg.h {#stdarg-h}\nDragonFlyBSD 中文文档\n编辑日志\n译者说明\n常见问题（FAQ）\n通用文档\n支持的硬件\n笔记本电脑上的 DragonFly\nDragonFly 笔记本节能\n作为 KVM 客户机的 DragonFly\n虚拟化：NVMM 虚拟机监控器\nWeb 浏览器\nswapcache\n与 Linux 的比较\n贡献的软件\n术语表\nDragonFly 开发者信息\ndevfs\nDragonFly BSD 许可证\nDragonFly 技术\n内核模块调试"
+++
# 标准符合性项目 {#标准符合性项目}

## 标准符合性项目 {#标准符合性项目-1}

2007 年 5 月 12 日由 termant 从 http://www.in-nomine.org/~asmodai/df/conformance/ 复制。

> **译者注：** 本页表格为 2007 年的历史任务清单，保留原始状态；函数、宏与头文件名不翻译。原文表格内的 SUS、C99 头文件名等分组标签在 GFM 中无法保留，已提升为二至四级标题；同一头文件中成组的 PRI/SCN 宏合并为单行，名称与状态不变。状态含义：open = 未完成，closed = 已完成，started = 进行中。原文还把 iscntrl()、isdigit()、isgraph() 列在 complex.h 分组下（三者均为 ctype.h 函数），并把 atan2*() 的标准号写作 71.12.4.4（应为 7.12.4.4）；译文照原文保留。

### SUS {#sus}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 创建 posix(7) 手册页 | SUSv3：不适用 | <> | - | - | 进行中 |

### ISO/IEC 9899:1999（即 C99） {#iso-iec-9899-1999-即-c99}

#### assert.h {#assert-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 assert.h 添加 assert() 宏 | c99: 7.2.1.1 | <> | - | - | 未完成 |

#### complex.h {#complex-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 complex.h 添加 cacos() 函数 | c99: 7.3.5.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 cacosf() 函数 | c99: 7.3.5.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 cacosl() 函数 | c99: 7.3.5.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 casin() 函数 | c99: 7.3.5.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 casinf() 函数 | c99: 7.3.5.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 casinl() 函数 | c99: 7.3.5.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 catan() 函数 | c99: 7.3.5.3 | <> | - | - | 未完成 |
| 向 complex.h 添加 catanf() 函数 | c99: 7.3.5.3 | <> | - | - | 未完成 |
| 向 complex.h 添加 catanl() 函数 | c99: 7.3.5.3 | <> | - | - | 未完成 |
| 向 complex.h 添加 ccos() 函数 | c99: 7.3.5.4 | <> | - | - | 未完成 |
| 向 complex.h 添加 ccosf() 函数 | c99: 7.3.5.4 | <> | - | - | 未完成 |
| 向 complex.h 添加 ccosl() 函数 | c99: 7.3.5.4 | <> | - | - | 未完成 |
| 向 complex.h 添加 csin() 函数 | c99: 7.3.5.5 | <> | - | - | 未完成 |
| 向 complex.h 添加 csinf() 函数 | c99: 7.3.5.5 | <> | - | - | 未完成 |
| 向 complex.h 添加 csinl() 函数 | c99: 7.3.5.5 | <> | - | - | 未完成 |
| 向 complex.h 添加 ctan() 函数 | c99: 7.3.5.6 | <> | - | - | 未完成 |
| 向 complex.h 添加 ctanf() 函数 | c99: 7.3.5.6 | <> | - | - | 未完成 |
| 向 complex.h 添加 ctanl() 函数 | c99: 7.3.5.6 | <> | - | - | 未完成 |
| 向 complex.h 添加 cacosh() 函数 | c99: 7.3.6.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 cacoshf() 函数 | c99: 7.3.6.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 cacoshl() 函数 | c99: 7.3.6.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 casinh() 函数 | c99: 7.3.6.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 casinhf() 函数 | c99: 7.3.6.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 casinhl() 函数 | c99: 7.3.6.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 catanh*() 函数 | c99: 7.3.6.3 | <> | - | - | 未完成 |
| 向 complex.h 添加 ccosh*() 函数 | c99: 7.3.6.4 | <> | - | - | 未完成 |
| 向 complex.h 添加 csinh*() 函数 | c99: 7.3.6.5 | <> | - | - | 未完成 |
| 向 complex.h 添加 ctanh*() 函数 | c99: 7.3.6.6 | <> | - | - | 未完成 |
| 向 complex.h 添加 cexp*() 函数 | c99: 7.3.7.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 clog*() 函数 | c99: 7.3.7.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 cabs*() 函数 | c99: 7.3.8.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 cpow*() 函数 | c99: 7.3.8.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 csqrt*() 函数 | c99: 7.3.8.3 | <> | - | - | 未完成 |
| 向 complex.h 添加 carg*() 函数 | c99: 7.3.9.1 | <> | - | - | 未完成 |
| 向 complex.h 添加 cimag*() 函数 | c99: 7.3.9.2 | <> | - | - | 未完成 |
| 向 complex.h 添加 conj*() 函数 | c99: 7.3.9.3 | <> | - | - | 未完成 |
| 向 complex.h 添加 cproj*() 函数 | c99: 7.3.9.4 | <> | - | - | 未完成 |
| 向 complex.h 添加 creal*() 函数 | c99: 7.3.9.5 | <> | - | - | 未完成 |
| 向 complex.h 添加 iscntrl() 函数 | c99: 7.4.1.4 | <> | - | - | 未完成 |
| 向 complex.h 添加 isdigit() 函数 | c99: 7.4.1.5 | <> | - | - | 未完成 |
| 向 complex.h 添加 isgraph() 函数 | c99: 7.4.1.6 | <> | - | - | 未完成 |

#### ctype.h {#ctype-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 ctype.h 添加 isalnum() 函数 | c99: 7.4.1.1 | <> | - | - | 已完成 |
| 向 ctype.h 添加 isalpha() 函数 | c99: 7.4.1.2 | <> | - | - | 已完成 |
| 向 ctype.h 添加 isblank() 函数 | c99: 7.4.1.3 | <> | - | - | 已完成 |
| 向 ctype.h 添加 islower() 函数 | c99: 7.4.1.7 | <> | - | - | 已完成 |
| 向 ctype.h 添加 isprint() 函数 | c99: 7.4.1.8 | <> | - | - | 已完成 |
| 向 ctype.h 添加 ispunct() 函数 | c99: 7.4.1.9 | <> | - | - | 已完成 |
| 向 ctype.h 添加 isspace() 函数 | c99: 7.4.1.10 | <> | - | - | 已完成 |
| 向 ctype.h 添加 isupper() 函数 | c99: 7.4.1.11 | <> | - | - | 已完成 |
| 向 ctype.h 添加 isxdigit() 函数 | c99: 7.4.1.12 | <> | - | - | 已完成 |
| 向 ctype.h 添加 tolower() 函数 | c99: 7.4.2.1 | <> | - | - | 已完成 |
| 向 ctype.h 添加 toupper() 函数 | c99: 7.4.2.2 | <> | - | - | 已完成 |

#### errno.h {#errno-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 errno.h 添加 EDOM 宏 | c99: 7.5 | <> | - | - | 已完成 |
| 向 errno.h 添加 EILSEQ 宏 | c99: 7.5 | <> | - | - | 已完成 |
| 向 errno.h 添加 ERANGE 宏 | c99: 7.5 | <> | - | - | 已完成 |

#### fenv.h {#fenv-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 fenv.h 添加 fenv_t 类型 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fexcept_t 类型 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_DIVBYZERO 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_INEXACT 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_INVALID 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_OVERFLOW 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_UNDERFLOW 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_ALL_EXCEPT 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_DOWNWARD 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_TONEAREST 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_TOWARDZERO 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_UPWARD 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 FE_DFL_ENV 宏 | c99: 7.6 | <> | - | - | 未完成 |
| 向 fenv.h 添加 feclearexcept() 函数 | c99: 7.6.2.1 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fegetexceptflag() 函数 | c99: 7.6.2.2 | <> | - | - | 未完成 |
| 向 fenv.h 添加 feraiseexcept() 函数 | c99: 7.6.2.3 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fesetexceptflag() 函数 | c99: 7.6.2.4 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fetestexcept() 函数 | c99: 7.6.2.5 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fegetround() 函数 | c99: 7.6.3.1 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fesetround() 函数 | c99: 7.6.3.2 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fegetenv() 函数 | c99: 7.6.4.1 | <> | - | - | 未完成 |
| 向 fenv.h 添加 feholdexcept() 函数 | c99: 7.6.4.2 | <> | - | - | 未完成 |
| 向 fenv.h 添加 fesetenv() 函数 | c99: 7.6.4.3 | <> | - | - | 未完成 |
| 向 fenv.h 添加 feupdateenv() 函数 | c99: 7.6.4.4 | <> | - | - | 未完成 |

#### inttypes.h {#inttypes-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 inttypes.h 添加 imaxdiv_t 类型 | c99: 7.8 | <> | - | - | 已完成 |
| 向 inttypes.h 添加 PRId8、PRId16、PRId32、PRId64、PRIdLEAST8、PRIdLEAST16、PRIdLEAST32、PRIdLEAST64、PRIdFAST8、PRIdFAST16、PRIdFAST32、PRIdFAST64、PRIdMAX、PRIdPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 PRIi8、PRIi16、PRIi32、PRIi64、PRIiLEAST8、PRIiLEAST16、PRIiLEAST32、PRIiLEAST64、PRIiFAST8、PRIiFAST16、PRIiFAST32、PRIiFAST64、PRIiMAX、PRIiPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 PRIo8、PRIo16、PRIo32、PRIo64、PRIoLEAST8、PRIoLEAST16、PRIoLEAST32、PRIoLEAST64、PRIoFAST8、PRIoFAST16、PRIoFAST32、PRIoFAST64、PRIoMAX、PRIoPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 PRIu8、PRIu16、PRIu32、PRIu64、PRIuLEAST8、PRIuLEAST16、PRIuLEAST32、PRIuLEAST64、PRIuFAST8、PRIuFAST16、PRIuFAST32、PRIuFAST64、PRIuMAX、PRIuPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 PRIx8、PRIx16、PRIx32、PRIx64、PRIxLEAST8、PRIxLEAST16、PRIxLEAST32、PRIxLEAST64、PRIxFAST8、PRIxFAST16、PRIxFAST32、PRIxFAST64、PRIxMAX、PRIxPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 PRIX8、PRIX16、PRIX32、PRIX64、PRIXLEAST8、PRIXLEAST16、PRIXLEAST32、PRIXLEAST64、PRIXFAST8、PRIXFAST16、PRIXFAST32、PRIXFAST64、PRIXMAX、PRIXPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 SCNd8、SCNd16、SCNd32、SCNd64、SCNdLEAST8、SCNdLEAST16、SCNdLEAST32、SCNdLEAST64、SCNdFAST8、SCNdFAST16、SCNdFAST32、SCNdFAST64、SCNdMAX、SCNdPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 SCNi8、SCNi16、SCNi32、SCNi64、SCNiLEAST8、SCNiLEAST16、SCNiLEAST32、SCNiLEAST64、SCNiFAST8、SCNiFAST16、SCNiFAST32、SCNiFAST64、SCNiMAX、SCNiPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 SCNo8、SCNo16、SCNo32、SCNo64、SCNoLEAST8、SCNoLEAST16、SCNoLEAST32、SCNoLEAST64、SCNoFAST8、SCNoFAST16、SCNoFAST32、SCNoFAST64、SCNoMAX、SCNoPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 SCNu8、SCNu16、SCNu32、SCNu64、SCNuLEAST8、SCNuLEAST16、SCNuLEAST32、SCNuLEAST64、SCNuFAST8、SCNuFAST16、SCNuFAST32、SCNuFAST64、SCNuMAX、SCNuPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 SCNx8、SCNx16、SCNx32、SCNx64、SCNxLEAST8、SCNxLEAST16、SCNxLEAST32、SCNxLEAST64、SCNxFAST8、SCNxFAST16、SCNxFAST32、SCNxFAST64、SCNxMAX、SCNxPTR 宏 | c99: 7.8.1 | <> | - | - | 未完成 |
| 向 inttypes.h 添加 imaxabs() 函数 | c99: 7.8.2.1 | <> | - | - | 已完成 |
| 向 inttypes.h 添加 imaxdiv() 函数 | c99: 7.8.2.2 | <> | - | - | 已完成 |
| 向 inttypes.h 添加 strtoimax() 函数 | c99: 7.8.2.3 | <> | - | - | 已完成 |
| 向 inttypes.h 添加 strtoumax() 函数 | c99: 7.8.2.3 | <> | - | - | 已完成 |
| 向 inttypes.h 添加 wcstoimax() 函数 | c99: 7.8.2.4 | <> | - | - | 已完成 |
| 向 inttypes.h 添加 wcstoumax() 函数 | c99: 7.8.2.4 | <> | - | - | 已完成 |

#### iso646.h {#iso646-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 iso646.h 添加 and 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 and_eq 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 bitand 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 bitor 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 compl 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 not 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 not_eq 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 or 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 or_eq 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 xor 宏 | c99: 7.9 | <> | - | - | 已完成 |
| 向 iso646.h 添加 xor_eq 宏 | c99: 7.9 | <> | - | - | 已完成 |

#### locale.h {#locale-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 locale.h 添加 struct lconv 类型 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 NULL 宏 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 LC_ALL 宏 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 LC_COLLATE 宏 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 LC_CTYPE 宏 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 LC_MONETARY 宏 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 LC_NUMERIC 宏 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 LC_TIME 宏 | c99: 7.11 | <> | - | - | 已完成 |
| 向 locale.h 添加 setlocale() 函数 | c99: 7.11.1.1 | <> | - | - | 已完成 |
| 向 locale.h 添加 localeconv() 函数 | c99: 7.11.2.1 | <> | - | - | 已完成 |

#### math.h {#math-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 math.h 添加 double_t 类型 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 float_t 类型 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 HUGE_VAL 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 HUGE_VALF 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 HUGE_VALL 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 INFINITY 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 NAN 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 FP_INFINITE 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 FP_NAN 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 FP_NORMAL 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 FP_SUBNORMAL 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 FP_ZERO 宏 | c99: 7.12 | <> | - | - | 已完成 |
| 向 math.h 添加 FP_FAST_FMA 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 FP_FAST_FMAF 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 FP_FAST_FMAL 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 FP_ILOGB0 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 FP_ILOGBNAN 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 MATH_ERRNO 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 MATH_ERREXCEPT 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 math_errhandling 宏 | c99: 7.12 | <> | - | - | 未完成 |
| 向 math.h 添加 fpclassify() 宏 | c99: 7.12.3.1 | <> | - | - | 已完成 |
| 向 math.h 添加 isfinite() 宏 | c99: 7.12.3.2 | <> | - | - | 已完成 |
| 向 math.h 添加 isinf() 宏 | c99: 7.12.3.3 | <> | - | - | 已完成 |
| 向 math.h 添加 isnan() 宏 | c99: 7.12.3.4 | <> | - | - | 已完成 |
| 向 math.h 添加 isnormal() 宏 | c99: 7.12.3.5 | <> | - | - | 已完成 |
| 向 math.h 添加 signbit() 宏 | c99: 7.12.3.6 | <> | - | - | 已完成 |
| 向 math.h 添加 acos*() 函数 | c99: 7.12.4.1 | <> | - | - | 未完成 |
| 向 math.h 添加 asin*() 函数 | c99: 7.12.4.2 | <> | - | - | 未完成 |
| 向 math.h 添加 atan*() 函数 | c99: 7.12.4.3 | <> | - | - | 未完成 |
| 向 math.h 添加 atan2*() 函数 | c99: 71.12.4.4 | <> | - | - | 未完成 |
| 向 math.h 添加 cos*() 函数 | c99: 7.12.4.5 | <> | - | - | 未完成 |
| 向 math.h 添加 sin*() 函数 | c99: 7.12.4.6 | <> | - | - | 未完成 |
| 向 math.h 添加 tan*() 函数 | c99: 7.12.4.7 | <> | - | - | 未完成 |
| 向 math.h 添加 acosh*() 函数 | c99: 7.12.5.1 | <> | - | - | 未完成 |
| 向 math.h 添加 asinh*() 函数 | c99: 7.12.5.2 | <> | - | - | 未完成 |
| 向 math.h 添加 atanh*() 函数 | c99: 7.12.5.3 | <> | - | - | 未完成 |
| 向 math.h 添加 cosh*() 函数 | c99: 7.12.5.4 | <> | - | - | 未完成 |
| 向 math.h 添加 sinh*() 函数 | c99: 7.12.5.5 | <> | - | - | 未完成 |
| 向 math.h 添加 tanh() 宏 | c99: 7.12.5.6 | <> | - | - | 未完成 |
| 向 math.h 添加 exp*() 函数 | c99: 7.12.6.1 | <> | - | - | 未完成 |
| 向 math.h 添加 exp2*() 函数 | c99: 7.12.6.2 | <> | - | - | 未完成 |
| 向 math.h 添加 expm1*() 函数 | c99: 7.12.6.3 | <> | - | - | 未完成 |
| 向 math.h 添加 frexp*() 函数 | c99: 7.12.6.4 | <> | - | - | 未完成 |
| 向 math.h 添加 ilogb*() 函数 | c99: 7.12.6.5 | <> | - | - | 未完成 |
| 向 math.h 添加 ldexp*() 函数 | c99: 7.12.6.6 | <> | - | - | 未完成 |
| 向 math.h 添加 log*() 函数 | c99: 7.12.6.7 | <> | - | - | 未完成 |
| 向 math.h 添加 log10*() 函数 | c99: 7.12.6.8 | <> | - | - | 未完成 |
| 向 math.h 添加 log1p*() 函数 | c99: 7.12.6.8 | <> | - | - | 未完成 |

#### stdarg.h {#stdarg-h}

| 任务 | 标准 | 参与者 | 开始日期 | 完成日期 | 状态 |
| --- | --- | --- | --- | --- | --- |
| 向 stdarg.h 添加 va_copy() 宏 | c99: 7.15.1.2 | Jeroen Ruigrok van der Werven < asmodai@dragonflybsd.org > | 2005-03-04 | - | 进行中 |
