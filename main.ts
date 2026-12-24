// The Argyle Stays With Me — entry for u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf.
// The machine names the sock, the cycle and the fee it collected.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'I kept the left argyle sock because you ran Heavy Duty for three towels and one hoodie, then acted shocked when the spin cycle finally collected its fee.';

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
