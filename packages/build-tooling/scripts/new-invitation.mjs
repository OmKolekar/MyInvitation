import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseArgs(argv) {
  const parsed = { client: '', occasion: '' };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--client' && argv[i + 1]) {
      parsed.client = argv[i + 1];
      i += 1;
    } else if (arg === '--occasion' && argv[i + 1]) {
      parsed.occasion = argv[i + 1];
      i += 1;
    }
  }
  return parsed;
}

const { client, occasion } = parseArgs(process.argv.slice(2));

if (!SLUG_REGEX.test(client) || !SLUG_REGEX.test(occasion)) {
  console.error(
    'Usage: npm run new:invitation -- --client <lowercase-slug> --occasion <lowercase-slug>'
  );
  process.exit(1);
}

const rootDir = process.cwd();
const templateDir = resolve(rootDir, 'apps/invitations/royal-mewar/udaipur-wedding');
const targetDir = resolve(rootDir, 'apps/invitations', client, occasion);

if (!existsSync(templateDir)) {
  console.error(`Template invitation not found at ${templateDir}`);
  process.exit(1);
}

if (existsSync(targetDir)) {
  console.error(`Target invitation already exists: ${targetDir}`);
  process.exit(1);
}

mkdirSync(resolve(rootDir, 'apps/invitations', client), { recursive: true });
cpSync(templateDir, targetDir, {
  recursive: true,
  filter: (src) => !src.includes('node_modules') && !src.includes('dist')
});

const pkgPath = join(targetDir, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
pkg.name = `@invitation/${client}-${occasion}`;
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');

const viteCfgPath = join(targetDir, 'vite.config.ts');
const viteCfg = readFileSync(viteCfgPath, 'utf8')
  .replace(/clientSlug:\s*'[^']+'/, `clientSlug: '${client}'`)
  .replace(/occasionSlug:\s*'[^']+'/, `occasionSlug: '${occasion}'`);
writeFileSync(viteCfgPath, viteCfg, 'utf8');

const dataPath = join(targetDir, 'src/config/invitation.data.ts');
const dataContent = readFileSync(dataPath, 'utf8')
  .replace(/clientSlug:\s*'[^']+'/, `clientSlug: '${client}'`)
  .replace(/occasionSlug:\s*'[^']+'/, `occasionSlug: '${occasion}'`);
writeFileSync(dataPath, dataContent, 'utf8');

console.log(`Scaffolded isolated invitation at apps/invitations/${client}/${occasion}`);
console.log(`Next: edit apps/invitations/${client}/${occasion}/src/config/invitation.data.ts`);
