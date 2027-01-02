+++
title = "第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包（批量构建）"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/index.md"
nav_key = "netbsd-pkgsrc/di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/_index.md"
edit_path = "di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/index.md"
updated = "2026-12-16T18:29:58+08:00"
prev = { title = "7.2.创建二进制软件包的设置", path = "@/netbsd-pkgsrc/di-7-zhang-chuang-jian-er-jin-zhi-ruan-jian-bao/7.2.-chuang-jian-er-jin-zhi-ruan-jian-bao-de-she-zhi.md" }
next = { title = "8.1.准备工作", path = "@/netbsd-pkgsrc/di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/8.1.-zhun-bei-gong-zuo.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
+++
# 第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包（批量构建） {#第-8-章-为-pkgsrc-中的全部软件包创建二进制软件包-批量构建}

出于多种原因，你可能想为 pkgsrc 中选定的一大批软件包构建二进制软件包，甚至为所有 pkgsrc 软件包构建。例如，当有多台机器需要运行相同软件时，如果每台都自行从源码构建，就会浪费时间；或者你可能想先构建一份所需软件包的清单，并在部署到生产系统之前检查它们。可以使用批量构建系统获得一组二进制软件包，例如 pbulk（“p”代表“parallel”，即并行）或 bob。本章介绍如何搭建它们。
