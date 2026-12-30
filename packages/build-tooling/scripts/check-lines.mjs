import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const MAX_LINES_EXCLUSIVE = 500;
const TARGET_EXTENSIONS = new Set(['.ts', '.tsx', '.css', '.html', '.mjs', '.js']);
const ROOT_DIR = process.cwd();
const SCAN_DIRS = ['apps', 'packages'];
const IGNORED_DIRS = new Set(['node_modules', 'dist', '.git', 'coverage']);

const violations = [];

function walk(dirPath) {
  for (const entry of readdirSync(dirPath)) {
    if (IGNORED_DIRS.has(entry)) {
      continue;
    }
    const fullPath = join(dirPath, entry);
    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (!TARGET_EXTENSIONS.has(extname(entry))) {
      continue;
    }
    const content = readFileSync(fullPath, 'utf8');
    const lineCount = content.length === 0 ? 0 : content.split(/\r?\n/).length;
    if (lineCount >= MAX_LINES_EXCLUSIVE) {
      violations.push({
        file: relative(ROOT_DIR, fullPath),
        lineCount
      });
    }
  }
}

for (const dir of SCAN_DIRS) {
  const full = join(ROOT_DIR, dir);
  try {
    if (statSync(full).isDirectory()) {
      walk(full);
    }
  } catch {
    // Directory may not exist yet.
  }
}

if (violations.length > 0) {
  console.error(`Line-count guard failed (>= ${MAX_LINES_EXCLUSIVE} lines):`);
  for (const v of violations) {
    console.error(`  - ${v.file}: ${v.lineCount} lines`);
  }
  process.exit(1);
}

console.log(`Line-count guard passed: all source files are strictly under ${MAX_LINES_EXCLUSIVE} lines.`);
