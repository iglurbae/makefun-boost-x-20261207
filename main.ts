// Entry program for the make.fun boost-x bounty (Node 22, standard library only).
//
// The entry itself is the X posts listed in POSTS.json: up to 4 posts of our
// own from one public X account, each quoting or replying directly to a
// different one of make.fun's newest posts on x.com/makefunai, with make.fun
// (or @makefunai) and our play code in each post's own words, and a like on
// each make.fun post answered. The house reads POSTS.json from this repo and
// each post's reposts, quotes and likes from X; nothing this program writes
// is scored. All this program has to do is copy POSTS.json to the output
// directory and exit 0.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`Could not copy POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
