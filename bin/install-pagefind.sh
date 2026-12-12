#!/usr/bin/env bash
# 安装 Pagefind 独立二进制到仓库根 .local/bin。
# 生成的站点不再自带 package.json，搜索索引由独立 pagefind 二进制完成；
# GitHub Actions 里还会把该目录写入 GITHUB_PATH，供后续步骤使用。
#
# 必须用 pagefind_extended：标准版 pagefind 不切分没有空格的中文、日文与
# 泰文，整段汉字会被索引成一个巨型词，中文搜索会召回大量无关页面。
# 扩展版内置 jieba 分词，发布资产名带 pagefind_extended 前缀。
set -euo pipefail
cd "$(dirname "$0")/.."

version="1.6.0"
# 校验和取自该版本发布资产的 digest（sha256），版本升级时同步更新。
sha256="20a992fd64af2ee4fbf39b99245a1135303b6813f79af7ac72a5e27247919b07"
# 命令不存在时 `pagefind_extended --version` 返回 127，在 set -e 下会直接中断
# 脚本；先判断是否存在，再取值。
installed=""
if command -v pagefind_extended >/dev/null 2>&1; then
  installed="$(pagefind_extended --version 2>&1 | awk '{print $2}')"
fi
if [ "$installed" = "$version" ]; then
  exit 0
fi

# 下载设上限：连接与传输都要超时，并允许有限次重试，避免 GitHub Release
# 连接停滞时把整个作业拖到超时。
curl_args=(
  -fsSL
  --connect-timeout 15
  --max-time 180
  --retry 3
  --retry-delay 5
  --retry-connrefused
)

mkdir -p .local/bin
curl "${curl_args[@]}" \
  "https://github.com/Pagefind/pagefind/releases/download/v${version}/pagefind_extended-v${version}-x86_64-unknown-linux-musl.tar.gz" \
  -o pagefind.tar.gz
# 先校验再解压：固定版本的资产内容不应变化，校验失败说明下载被篡改或损坏。
echo "${sha256}  pagefind.tar.gz" | sha256sum -c -
tar -xzf pagefind.tar.gz -C .local/bin
rm -f pagefind.tar.gz
# 生成的 build.sh 与历史命令都调用 `pagefind`，这里把扩展版同时挂到该名字下，
# 避免旧脚本在 PATH 中回落到标准版而丢掉中文分词。
ln -sf pagefind_extended .local/bin/pagefind
installed="$(.local/bin/pagefind_extended --version 2>&1 | awk '{print $2}')"
if [ "$installed" != "$version" ]; then
  echo "pagefind_extended ${version} install failed, got: ${installed:-missing}" >&2
  exit 1
fi

if [ -n "${GITHUB_PATH:-}" ]; then
  echo "$PWD/.local/bin" >> "$GITHUB_PATH"
fi
