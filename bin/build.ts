#!/usr/bin/env bun
/**
 * 把 docs.json 列出的全部文档转换、合并为一个 Zola 站点。
 *
 * 源目录与主题来自子模块；如果目录为空（例如托管平台没有初始化子模块），
 * 会先浅克隆对应仓库。生成 demo/ 后由调用方执行 Zola 构建与 Pagefind。
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dir, "..");
const docs = JSON.parse(fs.readFileSync(path.join(root, "docs.json"), "utf8"));
const themeDir = path.join(root, "themes", "zola-vitepress-theme");

function ensureRepo(rel: string, repo: string, marker: string) {
  const dir = path.join(root, rel);
  if (fs.existsSync(path.join(dir, marker))) return;
  if (fs.existsSync(dir)) {
    const entries = fs.readdirSync(dir);
    if (entries.length) {
      throw new Error(`${rel} exists but does not contain ${marker}`);
    }
    fs.rmdirSync(dir);
  }
  fs.mkdirSync(path.dirname(dir), { recursive: true });
  console.log(`==> cloning ${repo} into ${rel}`);
  const proc = Bun.spawnSync(
    ["git", "clone", "--depth", "1", `https://github.com/${repo}.git`, dir],
    // Bun.spawnSync 的 stdio 只接受数组（Bun.spawn 才接受 "inherit"）。
    // 主题与书稿通常已作为子模块检出，这个分支只在源码目录缺失时执行。
    { stdio: ["inherit", "inherit", "inherit"] },
  );
  if (proc.exitCode !== 0) {
    throw new Error(`cloning ${repo} failed`);
  }
}

ensureRepo("themes/zola-vitepress-theme", "FreeBSD-Ask/zola-vitepress-theme", "theme.toml");
const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const DIR_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)*$/;
for (const doc of docs) {
  // docs.json is repository configuration, but keep the clone URL and the
  // checkout path constrained: `owner/repo` only, and no `.`/`..` segments.
  if (!REPO_RE.test(String(doc.repo))) {
    throw new Error(`docs.json: unsafe repository name: ${doc.repo}`);
  }
  if (
    !DIR_RE.test(String(doc.dir)) ||
    String(doc.dir).split("/").some((part: string) => part === "." || part === "..")
  ) {
    throw new Error(`docs.json: unsafe directory: ${doc.dir}`);
  }
  ensureRepo(path.join("sources", doc.dir), doc.repo, "SUMMARY.md");
}

const host =
  process.env.BASE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://doc.bsdcn.org");

const proc = Bun.spawn(
  [
    "bun",
    "run",
    path.join(themeDir, "bin", "build-multidoc-demo.ts"),
    "--config",
    "docs.json",
    "--site-config",
    "theme.toml",
    "--sources",
    "sources",
    "--output",
    "demo",
    "--base-url",
    host,
    "--theme-path",
    themeDir,
  ],
  { cwd: root, stdout: "inherit", stderr: "inherit" },
);
if ((await proc.exited) !== 0) {
  process.exit(1);
}

// 站点品牌图标由本仓库 static/ 统一提供，各书稿不再各自保存。
// build-multidoc-demo 生成 demo/ 之后、Zola 构建之前写入，
// 供 theme.toml 里的 /logo.svg 与 /favicon.ico 引用。
const staticOut = path.join(root, "demo", "static");
fs.mkdirSync(staticOut, { recursive: true });
for (const name of ["logo.svg", "favicon.ico"]) {
  const src = path.join(root, "static", name);
  if (!fs.existsSync(src)) throw new Error(`missing site asset: static/${name}`);
  fs.copyFileSync(src, path.join(staticOut, name));
}
