import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { defineConfig } from 'vite';
import { createInvitationViteConfig } from '@invitation/build-tooling/vite';

const appDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig(
  createInvitationViteConfig({
    appDir,
    clientSlug: 'royal-mewar',
    occasionSlug: 'udaipur-wedding'
  })
);
