#!/bin/sh
# Unified site build: Zola -> feed.rss alias -> Pagefind index.
# Generated sites carry a copy as build.sh; deployment pipelines can call this
# script directly with the site directory as the first argument.
# Usage: sh build-site.sh [site-dir [zola-args...]]
set -eu

if [ "$#" -gt 0 ] && [ -d "$1" ]; then
  cd "$1"
  shift
else
  cd "$(dirname "$0")"
fi

zola build "$@"

# Zola only loads feed templates with an .xml extension, while the historical
# /feed.rss URL must keep working. Publish the same document under both names
# for every generated feed: the default language at public/feed.xml, each other
# language at public/<lang>/feed.xml and section feeds up to three levels deep.
# Plain globs keep the generated build.sh dependent on the shell and `cp` only.
for feed in public/feed.xml public/*/feed.xml public/*/*/feed.xml public/*/*/*/feed.xml; do
  if [ -f "$feed" ]; then
    cp -- "$feed" "${feed%.xml}.rss"
  fi
done

if [ -f pagefind.yml ]; then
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
