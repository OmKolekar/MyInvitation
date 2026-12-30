import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import type { UserConfig } from 'vite';

export interface InvitationViteOptions {
  appDir: string;
  clientSlug: string;
  occasionSlug: string;
  basePath?: string;
}

/**
 * Isolated Vite configuration factory for each client + occasion application.
 * Guarantees zero shared CSS/state leakage, hashed immutable assets, and clean sourcemaps.
 */
export function createInvitationViteConfig(options: InvitationViteOptions): UserConfig {
  const { appDir, clientSlug, occasionSlug, basePath = '/' } = options;

  return {
    root: appDir,
    base: basePath,
    plugins: [react()],
    define: {
      __INVITATION_CLIENT__: JSON.stringify(clientSlug),
      __INVITATION_OCCASION__: JSON.stringify(occasionSlug)
    },
    resolve: {
      alias: {
        '@': resolve(appDir, 'src')
      }
    },
    server: {
      strictPort: false,
      headers: {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin'
      }
    },
    build: {
      outDir: resolve(appDir, 'dist'),
      emptyOutDir: true,
      sourcemap: false,
      minify: 'esbuild',
      target: 'es2022',
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
      rollupOptions: {
        output: {
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash][extname]',
          manualChunks: {
            'react-vendor': ['react', 'react-dom']
          }
        }
      }
    }
  };
}
