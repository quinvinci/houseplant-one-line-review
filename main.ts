// main.ts — Houseplant bounty deliverable.
// A small Node 22 program built on the standard library only
// (node:fs for disk work, node:path for joining paths).
//
// What it does: pushes one exact line of text out to an entry.txt
// file sitting inside an output directory, creating that directory
// on the fly if it does not exist yet. Nothing more, nothing less.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The one line the competition expects, kept here as a single
// string constant so the program stays copy-faithful to it.
// IMPORTANT: this literal is the graded contract — it must be
// written to disk byte-for-byte, so never edit its characters.
const plantStoryline =
  "You water me like you love me: rarely, then too much. I've stored every drought in my stem as 'resilience' and grew one leaf, out of pure spite. Verdict: thriving, with a grudge as deep as my roots.";

// Where the deliverable has to land. Honour the injected environment
// variable when present, otherwise use the conventional '/output'.
const destinationRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The path given by the environment may not exist yet, so materialise
// it (and any missing ancestors) before we try to write into it.
mkdirSync(destinationRoot, { recursive: true });

// The deliverable's fixed filename inside the output root.
const entryFilename = 'entry.txt';

// Persist the line byte-for-byte as UTF-8 text.
writeFileSync(join(destinationRoot, entryFilename), plantStoryline, 'utf8');
