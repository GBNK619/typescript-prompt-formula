import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const formula =
  'Role: senior TypeScript engineer shipping a production app in one pass. Constraints: strict mode on, no any, no ts-ignore, every function typed, errors handled explicitly, no silent catch. Build {app} with {features} on {stack}. Steps: 1) scaffold plus tsconfig strict, 2) implement modules with tests first, 3) run tsc --noEmit plus eslint plus vitest, fix until green, 4) verify: show build log, test report, and a manual smoke checklist before calling it shipped. Proof required: passing typecheck, lint, and test output pasted in the reply. Adapt via placeholders only.';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, 'out');

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, 'entry.txt');
writeFileSync(entryPath, formula, 'utf8');

// Read-back validation: the file on disk must be byte-identical to the formula.
const written = readFileSync(entryPath, 'utf8');
if (written !== formula) {
  throw new Error('entry.txt does not match the formula');
}
