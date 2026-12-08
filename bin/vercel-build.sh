#!/usr/bin/env bash
# Vercel 构建入口：安装 Zola/Bun，转换全部文档，再生成静态站与搜索索引。
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$PWD/.local/bin:$HOME/.bun/bin:$PATH"

if ! command -v bun >/dev/null 2>&1; then
  curl -fsSL https://bun.sh/install | bash
  export PATH="$HOME/.bun/bin:$PATH"
fi

# Vercel 的镜像可能自带旧版 Zola（本机实测 0.13.0，只认 config.toml）。
# 旧版的 --version 输出走 stderr，必须合并后再判断；下载用静态链接的 musl
# 包（gnu 包在 Vercel 镜像里缺 /lib64/libm.so.6），安装后改用绝对路径校验，
# 避免 bash 缓存了 /usr/local/bin/zola。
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

bun install
bun run bin/build.ts

cd demo
# 生成站点只带 build.sh；Pagefind 二进制来自仓库根的 bun install。
export PATH="$(cd .. && pwd)/node_modules/.bin:$PATH"
sh build.sh
