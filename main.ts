import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const joke =
  'At stand-up, my manager asked if anyone had blockers, and the whole team silently pointed at him.';

const chars = [...joke].length;
const bytes = Buffer.byteLength(joke, 'utf8');
if (joke.trim().length === 0 || chars < 1 || chars > 199 || bytes > 199) {
  throw new Error(`Invalid joke length: ${chars} chars, ${bytes} bytes`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), joke, 'utf8');

console.log(`Wrote entry.txt (${chars} chars)`);
