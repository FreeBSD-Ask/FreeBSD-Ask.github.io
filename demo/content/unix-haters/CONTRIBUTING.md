+++
title = "贡献说明"
template = "page.html"
weight = 0
date = 2025-05-31T14:11:00+08:00
updated = 2025-05-31T14:11:00+08:00
[extra]
edit_link = "https://github.com/FreeBSD-Ask/unix-haters/edit/main/CONTRIBUTING.md"
nav_key = "unix-haters/CONTRIBUTING.md"
edit_path = "CONTRIBUTING.md"
updated = "2025-05-31T14:11:00+08:00"
font_preload = [5, 6, 8, 9, 12, 13, 27, 28, 29, 30, 257]
+++
# 贡献说明 {#贡献说明}

 see also <https://github.com/FreeBSD-Ask/FreeBSD-Ask/wiki> please.


## 如何使用 git 拉取本项目 {#如何使用-git-拉取本项目}

本项目太大，拉取时可能会导致缓冲区溢出，可改变 git 配置文件，以实现对缓冲区的扩大：

以下是一个可用的 `.gitconfig` 的文件示例;

```
[filter "lfs"]
	required = true
	clean = git-lfs clean -- %f
	smudge = git-lfs smudge -- %f
	process = git-lfs filter-process
[user]
	name = # 你的用户名
	email = # 你的邮箱
	signingkey = # 你的密钥 ID，使用密钥签名时需要
[commit]
  gpgsign = true # 使用密钥签名时需要
[core]
	autocrlf = true
[http]
	proxy = http://localhost:7890 # 设置使用 http 代理
	postBuffer = 1048576000 # 扩大缓冲区，约 1 GB
	maxRequestBuffer = 1048576000 # 扩大缓冲区，约 1 GB
```
