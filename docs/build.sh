#!/usr/bin/env bash
# 兼容 Vercel 项目 Root Directory 仍设为 docs 的情况：在这里自包含构建。
set -euo pipefail
cd "$(dirname "$0")"
export PATH="$PWD/.local/bin:$HOME/.bun/bin:$PATH"

if ! command -v bun >/dev/null 2>&1; then
  curl -fsSL https://bun.sh/install | bash
  export PATH="$HOME/.bun/bin:$PATH"
fi

if ! command -v zola >/dev/null 2>&1; then
  mkdir -p .local/bin
  curl -fsSL \
    https://github.com/getzola/zola/releases/download/v0.23.6/zola-v0.23.6-x86_64-unknown-linux-gnu.tar.gz \
    | tar -xz -C .local/bin
fi

bun run bin/build.ts
cd demo
bun install
bun run build
