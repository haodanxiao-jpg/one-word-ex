// One Word From Your Ex — make.fun entry.
// Writes exactly one word to /output/entry.txt (gate: 1-24 characters).
// The word my ex would use to describe me: "Almost" — almost on time,
// almost listening, almost enough. It stings because it is accurate.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const WORD = 'Almost';

const out = process.env.MAKEFUN_OUTPUT ? `${process.env.MAKEFUN_OUTPUT}/entry.txt` : '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, WORD, 'utf8');
console.log(WORD);
