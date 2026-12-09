#!/usr/bin/env bash
# Vercel Build Command：构建已生成的 Zola 站点并建立 Pagefind 索引。
# Zola 由 Install Command 装到仓库根，Pagefind 由本脚本装到 .local/bin；
# 全程不安装 Node/npm/bun。
set -euo pipefail
cd "$(dirname "$0")/.."

bash bin/install-pagefind.sh

cd demo
../zola build

if [ -f ../.local/bin/pagefind ]; then
  ../.local/bin/pagefind --site public
else
  pagefind --site public
fi
