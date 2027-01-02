#!/usr/bin/env bash
# Vercel buildCommand shim. Resolves the theme directory from the generated
# site's zola.toml and delegates to the theme's build-site.sh.
#
# Preview base_url: Vercel system environment variables VERCEL_URL and
# VERCEL_BRANCH_URL carry the deployment host without scheme; preview builds
# override base_url with https://<host> so canonical/feed/asset URLs point at
# the preview (VERCEL_BRANCH_URL is stable per branch, VERCEL_URL per
# deployment). Production keeps the base_url configured in zola.toml.
set -euo pipefail

root="${VERCEL_SITE_ROOT:-$PWD}"
site_dir="${SITE_DIR:-demo}"
site_config="$root/$site_dir/zola.toml"
if [ ! -f "$site_config" ]; then
  echo "vercel-build: missing $site_config" >&2
  exit 1
fi
theme="$(sed -n 's/^theme[[:space:]]*=[[:space:]]*"\([^"]*\)".*$/\1/p' "$site_config" | head -n 1)"
if [ -z "$theme" ]; then
  echo "vercel-build: cannot resolve theme = \"...\" from $site_config" >&2
  exit 1
fi
theme_dir="$root/$site_dir/themes/$theme"
if [ ! -d "$theme_dir" ]; then
  theme_dir="$root/themes/$theme"
fi
if [ ! -d "$theme_dir" ]; then
  echo "vercel-build: theme directory not found for '$theme'" >&2
  exit 1
fi

export PATH="$root/.local/bin:$PATH"

build_args=()
if [ -n "${BASE_URL:-}" ]; then
  build_args+=(--base-url "$BASE_URL")
fi
if [ "${VERCEL_ENV:-}" != "" ] && [ "${VERCEL_ENV}" != "production" ]; then
  preview_host="${VERCEL_BRANCH_URL:-${VERCEL_URL:-}}"
  if [ -n "$preview_host" ]; then
    case "$preview_host" in
      http://* | https://*) build_args+=(--base-url "$preview_host") ;;
      *) build_args+=(--base-url "https://$preview_host") ;;
    esac
  fi
fi

if [ "${#build_args[@]}" -gt 0 ]; then
  bash "$theme_dir/scripts/build-site.sh" "$root/$site_dir" "${build_args[@]}"
else
  bash "$theme_dir/scripts/build-site.sh" "$root/$site_dir"
fi

# `_headers` is read by Cloudflare Pages and Netlify only. Vercel configures
# its headers in vercel.json and would publish the file as a plain static
# asset (anyone could download the server configuration), so drop it here.
# Cloudflare Pages / Netlify users run build-site.sh directly and keep it.
rm -f -- "$root/$site_dir/public/_headers"
