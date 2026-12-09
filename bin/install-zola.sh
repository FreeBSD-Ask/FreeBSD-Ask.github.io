#!/usr/bin/env bash
# Vercel Install Command：下载 Zola 0.23.6 的 musl 静态二进制到仓库根。
# 只依赖 curl/sha256sum/tar，不安装 Node/npm/bun。
set -euo pipefail
cd "$(dirname "$0")/.."

version="0.23.6"
# 校验和来自 GitHub Releases 资产的 digest（sha256），版本升级时同步更新。
sha256="7d77a4220a4f699cba2fc0e0c7859f780e887e269159ad4fab90e11ea16c906f"
url="https://github.com/getzola/zola/releases/download/v${version}/zola-v${version}-x86_64-unknown-linux-musl.tar.gz"

if [ -x ./zola ] && ./zola --version 2>&1 | grep -q "$version"; then
  exit 0
fi

curl -fsSL --connect-timeout 15 --max-time 300 --retry 3 --retry-delay 5 \
  -o zola.tar.gz "$url"

echo "${sha256}  zola.tar.gz" | sha256sum -c -
tar -xzf zola.tar.gz
rm -f zola.tar.gz

if ! ./zola --version 2>&1 | grep -q "$version"; then
  echo "zola ${version} install failed" >&2
  exit 1
fi
