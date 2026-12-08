#!/usr/bin/env bash
# 安装 Pagefind 独立二进制到仓库根 .local/bin。
# 生成的站点不再自带 package.json，搜索索引由独立 pagefind 二进制完成；
# GitHub Actions 里还会把该目录写入 GITHUB_PATH，供后续步骤使用。
set -euo pipefail
cd "$(dirname "$0")/.."

version="1.6.0"
# 命令不存在时 `pagefind --version` 返回 127，在 set -e 下会直接中断脚本；
# 先判断是否存在，再取值。
installed=""
if command -v pagefind >/dev/null 2>&1; then
  installed="$(pagefind --version 2>&1 | awk '{print $2}')"
fi
if [ "$installed" = "$version" ]; then
  exit 0
fi

mkdir -p .local/bin
curl -fsSL \
  "https://github.com/Pagefind/pagefind/releases/download/v${version}/pagefind-v${version}-x86_64-unknown-linux-musl.tar.gz" \
  | tar -xz -C .local/bin
installed="$(.local/bin/pagefind --version 2>&1 | awk '{print $2}')"
if [ "$installed" != "$version" ]; then
  echo "pagefind ${version} install failed, got: ${installed:-missing}" >&2
  exit 1
fi

if [ -n "${GITHUB_PATH:-}" ]; then
  echo "$PWD/.local/bin" >> "$GITHUB_PATH"
fi
