#!/usr/bin/env node
/**
 * Install the tracked pre-commit hook into .git/hooks/pre-commit.
 *
 * Does not set core.hooksPath, so a global hooksPath (for example gitleaks)
 * can keep calling this repo's local hook via git-common-dir.
 *
 * Skips in CI and when this is not a Git checkout.
 */

import { execFileSync } from "node:child_process";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  readlinkSync,
  symlinkSync,
  unlinkSync,
} from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";

const MARKER = "theochron:pre-commit-format";
const HOOK_RELATIVE = join(".githooks", "pre-commit");

if (process.env.CI) {
  process.exit(0);
}

function git(args) {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function destStat(dest) {
  try {
    return lstatSync(dest);
  } catch {
    return null;
  }
}

function isOurHook(dest, src) {
  const stat = destStat(dest);
  if (!stat) {
    return false;
  }
  if (stat.isSymbolicLink()) {
    return resolve(dirname(dest), readlinkSync(dest)) === resolve(src);
  }
  if (stat.isFile()) {
    return readFileSync(dest, "utf8").includes(MARKER);
  }
  return false;
}

if (git(["rev-parse", "--is-inside-work-tree"]) !== "true") {
  process.exit(0);
}

const root = git(["rev-parse", "--show-toplevel"]);
let commonDir = git(["rev-parse", "--git-common-dir"]);
if (!root || !commonDir) {
  process.exit(0);
}

if (!isAbsolute(commonDir)) {
  commonDir = resolve(root, commonDir);
}

const src = join(root, HOOK_RELATIVE);
if (!existsSync(src)) {
  console.error(`install-git-hooks: missing ${HOOK_RELATIVE}`);
  process.exit(1);
}

chmodSync(src, 0o755);

const destDir = join(commonDir, "hooks");
const dest = join(destDir, "pre-commit");
mkdirSync(destDir, { recursive: true });

if (destStat(dest)) {
  if (!isOurHook(dest, src)) {
    console.warn(
      `install-git-hooks: leaving existing ${dest} in place (not the Theochron format hook).`,
    );
    process.exit(0);
  }
  unlinkSync(dest);
}

try {
  symlinkSync(src, dest);
} catch {
  copyFileSync(src, dest);
}

chmodSync(dest, 0o755);
