import path from 'node:path';
import { defineConfig } from 'vite';
import { prerenderStaticRoutes } from './src/seo/prerender.js';

function devkitraPrerenderPlugin() {
  return {
    name: 'devkitra-prerender-routes',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const count = prerenderStaticRoutes(distDir);
      console.log(`✓ Pre-rendered ${count} static SEO route HTML files into dist/`);
    },
  };
}

export default defineConfig({
  plugins: [devkitraPrerenderPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
  build: {
    target: 'es2020',
    cssMinify: true,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('src/games/registry.js')) {
            return 'game-registry';
          }
        },
      },
    },
  },
});
