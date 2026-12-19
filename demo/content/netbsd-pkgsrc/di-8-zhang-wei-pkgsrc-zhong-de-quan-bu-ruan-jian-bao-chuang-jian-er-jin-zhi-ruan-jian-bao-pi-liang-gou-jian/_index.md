+++
title = "第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包（批量构建）"
sort_by = "weight"
template = "section.html"
weight = 0
[extra]
edit_link = "https://github.com/FreeBSD-Ask/NetBSD-pkgsrc/edit/main/di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/index.md"
nav_key = "netbsd-pkgsrc/di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/index"
edit_path = "di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/index.md"
updated = "2026-12-16T18:29:58+08:00"
prev = { title = "7.2.创建二进制软件包的设置", path = "@/netbsd-pkgsrc/di-7-zhang-chuang-jian-er-jin-zhi-ruan-jian-bao/7.2.-chuang-jian-er-jin-zhi-ruan-jian-bao-de-she-zhi.md" }
next = { title = "8.1.准备工作", path = "@/netbsd-pkgsrc/di-8-zhang-wei-pkgsrc-zhong-de-quan-bu-ruan-jian-bao-chuang-jian-er-jin-zhi-ruan-jian-bao-pi-liang-gou-jian/8.1.-zhun-bei-gong-zuo.md" }
font_preload = [5, 6, 7, 9, 13, 27, 28, 29, 30, 257]
critical_text = "第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包（批量构建）\n第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包（批量构建） { 第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包 批量构建} 出于多种原因，你可能想为 pkgsrc 中选定的一大批软件包构建二进制软件包，甚至为所有 pkgsrc 软件包构建。例如，当有多台机器需要运行相同软件时，如果每台都自行从源码构建，就会浪费时间；或者你可能想先构建一份所需软件包的清单，并在部署到生产系统之前检查它们。可以使用批量构建系统获得一组二进制软件包，例如 pbulk（“p”代表“parallel”，即并行）或 bob。本章介绍如何搭建它们。\n第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包（批量构建） {#第-8-章-为-pkgsrc-中的全部软件包创建二进制软件包-批量构建}\npkgsrc 指南\n编辑日志\n译者说明与术语表\n目录\n第 1 章 什么是 pkgsrc？\n1.1.简介\n1.2.概述\n1.3.术语\n1.4.排版约定\n第一部分：pkgsrc 用户指南\n第 2 章 获取帮助\n第 3 章 获取 pkgsrc 并保持更新\n3.1.首次获取 pkgsrc\n3.2.保持 pkgsrc 最新\n第 4 章 在 NetBSD 以外的系统上使用 pkgsrc\n4.1.二进制发行版\n4.2.引导 pkgsrc\n第 5 章 使用 pkgsrc\n5.1.使用二进制软件包\n5.2.从源码构建软件包"
+++
# 第 8 章 为 pkgsrc 中的全部软件包创建二进制软件包（批量构建） {#第-8-章-为-pkgsrc-中的全部软件包创建二进制软件包-批量构建}

出于多种原因，你可能想为 pkgsrc 中选定的一大批软件包构建二进制软件包，甚至为所有 pkgsrc 软件包构建。例如，当有多台机器需要运行相同软件时，如果每台都自行从源码构建，就会浪费时间；或者你可能想先构建一份所需软件包的清单，并在部署到生产系统之前检查它们。可以使用批量构建系统获得一组二进制软件包，例如 pbulk（“p”代表“parallel”，即并行）或 bob。本章介绍如何搭建它们。
