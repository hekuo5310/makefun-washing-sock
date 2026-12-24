// The Argyle Stays With Me
// One line, spoken by the washing machine, about the sock it kept.
// Competition: u-zbgdsb-the-funniest-one-line-excuse-your-washing-b52555bf
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse: the sock is not lost at all. It was collected as
// payment for a Heavy Duty cycle that ran nearly empty, and the
// machine sees no reason to apologise for balancing its books.
const excuse =
  'I kept the left argyle sock because you ran Heavy Duty for three towels and one hoodie, then acted shocked when the spin cycle finally collected its fee.';

const LIMIT = 160;
const length = [...excuse].length;
if (length > LIMIT) {
  throw new Error(`excuse is ${length} characters, over the ${LIMIT} cap`);
}
if (excuse.includes('\n')) {
  throw new Error('excuse must stay on one line');
}

// The grader reads /output/entry.txt; local runs may redirect it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), excuse, 'utf8');
console.log(`wrote entry.txt (${length}/${LIMIT} characters)`);
