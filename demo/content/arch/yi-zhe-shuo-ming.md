+++
title = "译者说明"
template = "page.html"
weight = 3
date = 2026-12-11T19:48:56+08:00
updated = 2026-12-11T19:48:56+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/books-arch-handbook/edit/main/yi-zhe-shuo-ming.md"
nav_key = "arch/yi-zhe-shuo-ming.md"
edit_path = "yi-zhe-shuo-ming.md"
updated = "2026-12-11T19:48:56+08:00"
prev = { title = "编辑日志", path = "@/arch/bian-ji-ri-zhi.md" }
next = { title = "目录", path = "@/arch/mu-lu.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 译者说明 {#译者说明}

## 术语翻译对照表 {#术语翻译对照表}

| 英语 | 中文/翻译 | 原因 | 其他说明 | 应用 |
| :---: | :---: | :---: | :---: | :---: |
| Port / Ports | Port / Ports | 沿用社区约定 | 指 FreeBSD Ports 集合时保持英文并保持首字母大写；硬件“端口”仍译作“端口” | |
| Jail | Jail / jail | 沿用社区约定 | 不译为“监狱”“监牢” | |
| slice | 分片 | FreeBSD 对“分区”的称呼 | | |
| wired | 固定（wired） | 表示页面被固定在物理内存中 | 首次出现保留英文 | |
| bounce page / bounce buffer | 反弹页 / 反弹缓冲区 | DMA 术语 | | |
| softc | softc | 驱动程序私有数据结构 | 保留英文 | |
| target | 目标 | SCSI 目标设备 | | |
| LUN | LUN | 逻辑单元号 | 保留英文 | |
| commit | commit | 指上游提交 | 首次出现可写作“提交（commit）” | |

## 其他约定 {#其他约定}

* 第二人称统一使用“你”，不使用“您”。
* 代码块中的注释译为中文，代码、字符串字面量、命令、选项、用户名、URL、IP 地址和版本号保持原样。
* `man:命令[节号]` 形式的引用统一转换为 <https://man.freebsd.org> 上的链接。
