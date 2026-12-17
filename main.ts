import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "Backup Was Decorative (we found out during restore)";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validateAlert(text: string): void {
  if (text.length > 140) throw new Error('alert over 140 gate');
  const head = text.split(' (')[0];
  if (head.split(' ').length !== 3) throw new Error('alert head must be three words');
  if (!text.includes('during restore')) throw new Error('parenthetical payoff missing');
}
function describeAlert(text: string): string {
  return 'head words=' + text.split(' (')[0].split(' ').length + ', decorative=' + text.includes('Decorative');
}
console.log('alert check: ' + describeAlert(entry));
validateAlert(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, gate 140)');
