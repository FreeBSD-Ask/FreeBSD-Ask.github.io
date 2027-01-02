#!/usr/bin/env bash
# Vercel installCommand shim. Resolves the theme directory from the generated
# site's zola.toml (`theme = "..."`) instead of hardcoding a theme folder name,
# then installs pinned Zola and Pagefind into .local/bin.
set -euo pipefail

root="${VERCEL_SITE_ROOT:-$PWD}"
site_dir="${SITE_DIR:-demo}"
site_config="$root/$site_dir/zola.toml"
if [ ! -f "$site_config" ]; then
  echo "vercel-install: missing $site_config" >&2
  exit 1
fi
theme="$(sed -n 's/^theme[[:space:]]*=[[:space:]]*"\([^"]*\)".*$/\1/p' "$site_config" | head -n 1)"
if [ -z "$theme" ]; then
  echo "vercel-install: cannot resolve theme = \"...\" from $site_config" >&2
  exit 1
fi
theme_dir="$root/$site_dir/themes/$theme"
if [ ! -d "$theme_dir" ]; then
  theme_dir="$root/themes/$theme"
fi
if [ ! -d "$theme_dir" ]; then
  echo "vercel-install: theme directory not found for '$theme'" >&2
  exit 1
fi

INSTALL_DIR="$root/.local/bin" bash "$theme_dir/scripts/install-zola.sh"
INSTALL_DIR="$root/.local/bin" bash "$theme_dir/scripts/install-pagefind.sh"
