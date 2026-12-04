import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const joke =
  'When my manager asked at stand-up if anyone had blockers, the whole team silently pointed at him.';

const MAX = 199;
const chars = [...joke].length;
const bytes = Buffer.byteLength(joke, 'utf8');
if (joke.trim().length === 0) {
  throw new Error('Joke is empty or whitespace-only');
}
if (/[\r\n]/.test(joke)) {
  throw new Error('Joke must be a single line');
}
if (chars < 1 || chars > MAX) {
  throw new Error(`Joke must be 1..${MAX} chars, got ${chars}`);
}
if (bytes < 1 || bytes > MAX) {
  throw new Error(`Joke must be 1..${MAX} UTF-8 bytes, got ${bytes}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, joke, { encoding: 'utf8', mode: 0o644 });
chmodSync(outFile, 0o644); // mode above only applies when the file is newly created

console.log(`Wrote entry.txt (${chars} chars, ${bytes} bytes)`);
