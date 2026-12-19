#!/usr/bin/env bash
# Vercel Build Command：构建已生成的 Zola 站点并建立 Pagefind 索引。
# Zola 由 Install Command 装到仓库根，Pagefind 由本脚本装到 .local/bin；
# 全程不安装 Node/npm/bun。
set -euo pipefail
cd "$(dirname "$0")/.."

bash bin/install-pagefind.sh

cd demo
../zola build

# Zola 只加载 .xml 扩展名的 feed 模板，而站点保留了历史的 /feed.rss
# 地址（导航与 <link rel="alternate"> 都指向它），这里补一份同名副本。
if [ -f public/feed.xml ]; then
  cp public/feed.xml public/feed.rss
fi

# 中文分词依赖 pagefind_extended；标准版会把整段汉字当成一个词。
if [ -x ../.local/bin/pagefind_extended ]; then
  ../.local/bin/pagefind_extended --site public
elif [ -f ../.local/bin/pagefind ]; then
  ../.local/bin/pagefind --site public
else
  pagefind_extended --site public 2>/dev/null || pagefind --site public
fi
