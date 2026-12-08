import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "You water me like you love me: rarely, then too much. I've stored every drought in my stem as 'resilience' and grew one leaf, out of pure spite. Verdict: thriving, with a grudge as deep as my roots.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
