import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import { transform as lightningTransform } from 'lightningcss';
import path from 'path';
import postcss from 'postcss';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

/**
 * Convierte CSS moderno de Tailwind v4 (@layer, oklch, oklab, color-mix, etc.)
 * a CSS compatible con WebViews antiguas de BoxTV (Android 7/8/9, Chromium 61+).
 */
function boxTvCssCompatPlugin(): Plugin {
  const unwrapLayersPlugin: postcss.Plugin = {
    postcssPlugin: 'viatv-unwrap-css-layers',
    Once(root) {
      root.walkAtRules('layer', (atRule) => {
        if (!atRule.nodes || atRule.nodes.length === 0) {
          atRule.remove();
          return;
        }
        atRule.replaceWith(atRule.nodes);
      });
    },
  };

  return {
    name: 'viatv-boxtv-css-compat',
    apply: 'build',
    enforce: 'post',
    async generateBundle(_options, bundle) {
      for (const fileName of Object.keys(bundle)) {
        const asset = bundle[fileName];
        if (asset.type !== 'asset' || !fileName.endsWith('.css')) continue;

        const rawCss =
          typeof asset.source === 'string'
            ? asset.source
            : Buffer.from(asset.source).toString('utf8');

        // 1. Desenvolver bloques @layer manteniendo el orden de cascada para WebView < 99
        const unlayered = await postcss([unwrapLayersPlugin]).process(rawCss, {
          from: fileName,
        });

        // 2. Transformar colores oklch/oklab y propiedades modernas a Chromium 61+
        const downleveled = lightningTransform({
          filename: fileName,
          code: Buffer.from(unlayered.css),
          minify: true,
          targets: {
            chrome: 61 << 16,
          },
        });

        asset.source = Buffer.from(downleveled.code).toString('utf8');
      }
    },
  };
}

export default defineConfig(() => {
  const localListDir = path.resolve(__dirname, 'public/listas');
  let localListFiles: string[] = [];
  try {
    if (fs.existsSync(localListDir)) {
      localListFiles = fs
        .readdirSync(localListDir)
        .filter((f) => {
          const lower = f.toLowerCase();
          return lower.endsWith('.m3u') || lower.endsWith('.m3u8');
        })
        .sort();
    }
  } catch {
    localListFiles = [];
  }

  // '/' para el APK; en GitHub Pages el workflow entrega '/tv-cic_lite/'
  const base = process.env.BASE_PATH || '/';

  return {
    base,
    define: {
      __LOCAL_LIST_FILES__: JSON.stringify(localListFiles),
    },
    plugins: [
      react(),
      tailwindcss(),
      boxTvCssCompatPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'apple-touch-icon.png',
          'icon.svg',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: base,
          name: 'VíaTV Lite',
          short_name: 'VíaTV Lite',
          description:
            'TV en vivo, anime, series y películas optimizadas para BoxTV de bajos recursos.',
          theme_color: '#0B0F17',
          background_color: '#0B0F17',
          display: 'standalone',
          orientation: 'any',
          start_url: base,
          scope: base,
          categories: ['entertainment', 'video'],
          icons: [
            {
              src: `${base}pwa-192x192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}pwa-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${base}pwa-maskable-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,woff,woff2}'],
          globIgnores: ['**/aistudio/**'],
          maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    build: {
      target: 'chrome61',
      cssTarget: 'chrome61',
      rolldownOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules/hls.js')) {
              return 'hls-player';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
