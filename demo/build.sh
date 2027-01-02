#!/bin/sh
# Unified site build: Zola -> legacy feed aliases -> Pagefind index.
# Generated sites carry a copy as build.sh; deployment pipelines can call this
# script directly with the site directory as the first argument.
# Usage: sh build-site.sh [site-dir [zola-args...]]
# Env: FEED_RSS_ALIAS=0 disables the /feed.rss and /feed.xml compatibility copies.
set -eu

if [ "$#" -gt 0 ] && [ -d "$1" ]; then
  cd "$1"
  shift
else
  cd "$(dirname "$0")"
fi

zola build "$@"

# Zola only loads feed templates with an .xml extension, so the theme's native
# RSS feed is rss.xml (default feed_filenames = ["rss.xml", "atom.xml"]).
# Historical links still point at /feed.rss and /feed.xml: publish byte-exact
# copies next to every generated rss.xml / feed.xml at ANY depth (POSIX find,
# no depth limit). The copy keeps its internal self link on the canonical
# rss.xml, so feed readers converge on the canonical URL.
if [ "${FEED_RSS_ALIAS:-1}" != "0" ] && [ -d public ]; then
  find public -type f -name rss.xml | while IFS= read -r feed; do
    dir="${feed%/*}"
    cp -- "$feed" "$dir/feed.rss"
    if [ ! -f "$dir/feed.xml" ]; then
      cp -- "$feed" "$dir/feed.xml"
    fi
  done
  find public -type f -name feed.xml | while IFS= read -r feed; do
    dir="${feed%/*}"
    if [ ! -f "$dir/feed.rss" ]; then
      cp -- "$feed" "$dir/feed.rss"
    fi
  done
fi

# Theme security headers: four variants (strict / pagefind / analytics /
# pagefind.analytics). Variant selection inspects the BUILT HTML instead of
# grepping zola.toml text: a page referencing js/search.js selects the Pagefind
# variant, a page loading googletagmanager.com/gtag/js selects analytics. That
# is independent of TOML syntax (dotted keys, [extra] tables, comments) and of
# how options were spelled. pagefind.yml keeps working as an explicit trigger.
# Probe with find -print + per-file grep -q (early exit). `find -exec ... {} +`
# fails on Windows/MSYS2 when the environment is large ("environment is too
# large for exec()"), so it is avoided.
page_contains() {
  if [ ! -d public ]; then
    return 1
  fi
  find public -type f -name '*.html' -print | while IFS= read -r page; do
    if grep -q "$1" "$page" 2>/dev/null; then
      echo found
      break
    fi
  done | grep -q found
}
has_analytics=false
if page_contains 'googletagmanager\.com/gtag/js'; then
  has_analytics=true
fi
has_pagefind=false
if [ -f pagefind.yml ]; then
  has_pagefind=true
elif page_contains 'js/search\.js'; then
  has_pagefind=true
fi
header_variant=""
if [ "$has_pagefind" = "true" ]; then
  if [ "$has_analytics" = "true" ]; then
    header_variant="_headers.pagefind.analytics"
  else
    header_variant="_headers.pagefind"
  fi
elif [ "$has_analytics" = "true" ]; then
  header_variant="_headers.analytics"
fi
if [ -n "$header_variant" ] && [ -f "public/$header_variant" ]; then
  if [ -f public/_headers ]; then
    first_header_line=""
    IFS= read -r first_header_line < public/_headers || true
    case "$first_header_line" in
      "# zola-vitepress-theme default headers"*) cp -- "public/$header_variant" public/_headers ;;
    esac
  fi
fi
rm -f -- public/_headers.pagefind public/_headers.analytics public/_headers.pagefind.analytics

if [ "$has_pagefind" = "true" ]; then
  # Chinese, Japanese and Thai need pagefind_extended: the standard build
  # does not segment unspaced text, so a Chinese paragraph becomes one token.
  if command -v pagefind_extended >/dev/null 2>&1; then
    pagefind_extended --site public
  elif command -v pagefind >/dev/null 2>&1; then
    echo "warning: pagefind_extended not found; the standard pagefind does not segment Chinese, Japanese or Thai. Install the extended build from https://github.com/Pagefind/pagefind/releases" >&2
    pagefind --site public
  else
    echo "pagefind_extended not found: install the extended standalone binary from https://github.com/Pagefind/pagefind/releases" >&2
    exit 1
  fi
fi
