+++
title = "译者说明"
template = "page.html"
weight = 3
date = 2026-12-17T09:43:05+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/porter-handbook/edit/main/yi-zhe-shuo-ming.md"
nav_key = "porter/yi-zhe-shuo-ming"
edit_path = "yi-zhe-shuo-ming.md"
updated = "2026-12-17T09:43:05+08:00"
prev = { title = "编辑日志", path = "@/porter/bian-ji-ri-zhi.md" }
next = { title = "FreeBSD Port 开发者手册", path = "@/porter/freebsd-kai-fa-zhe-shou-ce.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "译者说明\n译者说明 { 译者说明} 术语翻译对照表 { 术语翻译对照表} 英语 中文/翻译 原因 其他说明 应用 Port / ports Port 保持英文，首字母大写 单个软件包为 port，集合为 Ports；与真正的“端口”区分 全书 Ports Collection Ports 保持英文 不译为“Port 集合” 全书 distfile distfile 保持英文 分发文件的归档 全书 tarball tarball 保持英文 全书 packing list 打包列表 意译 指 pkg plist 的内容 全书 staging / STAGEDIR 暂存 / 暂存目录 意译 第 6 章起 flavor flavor 保持英文 不译为“风味” 第 7 章 slave port 从属 Port 意译 与主 Port（master port）相对 第 5 章 maintainer 维护者 意译 全书 committer 提交者 意译 全书 blanket approval 一揽子批准 意译 第 5、6 章 jail jail 保持英文 不译为“监狱”“监牢” 全书 callout callout 保持英文 第 18 章 vendor 厂商 意译 全书\n译者说明 {#译者说明}\n术语翻译对照表 {#术语翻译对照表}\nFreeBSD Port 开发者手册\n编辑日志\n译者说明\nFreeBSD Port 开发者手册\n目录\n1.1.简介\n2.1.制作新的 Port\n3.1.编写 Makefile\n3.2.编写描述文件\n3.3.创建校验和文件\n3.4.测试 Port\n3.5.用 portlint 来检查 Port\n3.6.提交新的 Port\n4.1.Port 工作原理\n4.2.获取源代码\n4.3.修改 Port\n4.4.打补丁\n4.5.配置\n4.6.处理用户输入\n5.1.原始来源"
+++
# 译者说明 {#译者说明}

## 术语翻译对照表 {#术语翻译对照表}

| 英语 | 中文/翻译 | 原因 | 其他说明 | 应用 |
| ---- | --------- | ---- | -------- | ---- |
| Port / ports | Port | 保持英文，首字母大写 | 单个软件包为 port，集合为 Ports；与真正的“端口”区分 | 全书 |
| Ports Collection | Ports | 保持英文 | 不译为“Port 集合” | 全书 |
| distfile | distfile | 保持英文 | 分发文件的归档 | 全书 |
| tarball | tarball | 保持英文 | | 全书 |
| packing list | 打包列表 | 意译 | 指 pkg-plist 的内容 | 全书 |
| staging / STAGEDIR | 暂存 / 暂存目录 | 意译 | | 第 6 章起 |
| flavor | flavor | 保持英文 | 不译为“风味” | 第 7 章 |
| slave port | 从属 Port | 意译 | 与主 Port（master port）相对 | 第 5 章 |
| maintainer | 维护者 | 意译 | | 全书 |
| committer | 提交者 | 意译 | | 全书 |
| blanket approval | 一揽子批准 | 意译 | | 第 5、6 章 |
| jail | jail | 保持英文 | 不译为“监狱”“监牢” | 全书 |
| callout | callout | 保持英文 | | 第 18 章 |
| vendor | 厂商 | 意译 | | 全书 |
