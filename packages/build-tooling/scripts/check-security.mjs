import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const ROOT_DIR = process.cwd();
const SCAN_DIRS = ['apps', 'packages', 'infra'];
const IGNORED_DIRS = new Set(['node_modules', 'dist', '.git', 'coverage']);
const CODE_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.mjs', '.html', '.conf', '.yml', '.yaml']);

const FORBIDDEN_PATTERNS = [
  { name: 'dangerouslySetInnerHTML', regex: /\bdangerouslySetInnerHTML\b/ },
  { name: 'eval() usage', regex: /\beval\s*\(/ },
  { name: 'new Function() usage', regex: /\bnew\s+Function\s*\(/ },
  { name: 'javascript: URI', regex: /javascript\s*:/i },
  { name: 'innerHTML assignment', regex: /\.innerHTML\s*=/ },
  {
    name: 'Hardcoded private key / token',
    regex: /(-----BEGIN [A-Z ]*PRIVATE KEY-----|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,})/
  }
];

const findings = [];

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
    if (!CODE_EXTENSIONS.has(extname(entry))) {
      continue;
    }
    // Skip this scanner itself from self-matching pattern strings.
    const rel = relative(ROOT_DIR, fullPath).replace(/\\/g, '/');
    if (rel === 'packages/build-tooling/scripts/check-security.mjs') {
      continue;
    }
    if (rel.endsWith('.test.ts')) {
      continue;
    }

    const content = readFileSync(fullPath, 'utf8');
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(content)) {
        findings.push({ file: rel, rule: rule.name });
      }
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
    // Ignore missing dirs.
  }
}

if (findings.length > 0) {
  console.error('Security hygiene check failed:');
  for (const f of findings) {
    console.error(`  - [${f.rule}] ${f.file}`);
  }
  process.exit(1);
}

console.log('Security hygiene check passed: no dangerous sinks or hardcoded secrets found.');
