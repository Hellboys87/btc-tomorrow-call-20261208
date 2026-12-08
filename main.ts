import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, assembled from its three required parts so each stays explicit:
// one committed direction + target, one 24h catalyst with its mechanism,
// and one exact invalidation price.
const direction =
  "BTC sells off into Tuesday's Fed decision and prints a fresh low near $44,800 before any real bounce";
const catalyst =
  "traders keep de-risking ahead of a feared hawkish hold that keeps real yields elevated and drains crypto liquidity";
const invalidation = "an hourly close above $48,750";

const call = `${direction}, as ${catalyst}. Invalidation: ${invalidation}.`;

function sentenceCount(text: string): number {
  // Count sentence-ending punctuation marks followed by a space or end.
  const matches = text.match(/[.!?]+(?=\s|$)/g);
  return matches ? matches.length : 0;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text must be non-blank");
  }
  if (text.length < 1 || text.length > 400) {
    throw new Error(`entry text must be 1-400 chars, got ${text.length}`);
  }
  const sentences = sentenceCount(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`entry text must be 1-2 sentences, got ${sentences}`);
  }
  // The invalidation clause is a required part of the call: refuse to write
  // an entry whose assembled text lost it (e.g. a template edit gone wrong).
  if (!text.includes(`Invalidation: ${invalidation}.`)) {
    throw new Error("entry text is missing its invalidation clause");
  }
}

function main(): void {
  validate(call);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, call, "utf8");
  console.log(`wrote ${target} (${call.length} chars)`);
}

main();
