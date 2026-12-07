#!/usr/bin/env bash
# Vercel 构建入口：安装 Bun、Zola 与 Pagefind，转换全部文档，再生成静态站与搜索索引。
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$PWD/.local/bin:$HOME/.bun/bin:$PATH"

if ! command -v bun >/dev/null 2>&1; then
  curl -fsSL https://bun.sh/install | bash
  export PATH="$HOME/.bun/bin:$PATH"
fi

# Zola 0.23.6 必须自己装：Vercel 的 Zola 预设只会下载
# x86_64-unknown-linux-gnu 包，而它的构建镜像 glibc 太旧，0.21 起就跑不起来。
# 下载静态链接的 musl 包，安装后改用绝对路径校验，避免 bash 缓存了
# /usr/local/bin/zola；旧版的 --version 输出走 stderr，需要合并后再判断。
zola_version=""
if command -v zola >/dev/null 2>&1; then
  zola_version="$(zola --version 2>&1 | awk '{print $2}')"
fi
if [ "$zola_version" != "0.23.6" ]; then
  mkdir -p .local/bin
  curl -fsSL \
    https://github.com/getzola/zola/releases/download/v0.23.6/zola-v0.23.6-x86_64-unknown-linux-musl.tar.gz \
    | tar -xz -C .local/bin
  zola_version="$(.local/bin/zola --version 2>&1 | awk '{print $2}')"
fi
if [ "$zola_version" != "0.23.6" ]; then
  echo "zola 0.23.6 is required, got: ${zola_version:-missing}" >&2
  exit 1
fi

# 生成的站点不再带 package.json，Pagefind 用官方独立二进制。
bash bin/install-pagefind.sh

bun run bin/build.ts

cd demo
sh build.sh
