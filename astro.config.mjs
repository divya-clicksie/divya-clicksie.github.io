// @ts-check
import { readdir, readFile, unlink } from 'node:fs/promises';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { hasImprints } from './src/data/productFacts.ts';
import { feedEditor } from './src/dev/feedEditor.mjs';
import { withLastmod } from './scripts/sitemap-dates.mjs';

// Static builds copy public/ even when a page has no generated path. Only ship
// release examples actually used by this build. Never alter the source assets.
/** @type {import('astro').AstroIntegration} */
const releaseAssets = {
  name: 'nubo-release-assets',
  hooks: {
    // Astro 4 applies the page slash rule to file endpoints during development.
    // Keep the same file URLs as the generated site without changing page routing.
    'astro:server:setup': ({ server }) => {
      server.middlewares.use((req, _res, next) => {
        if (req.url) req.url = req.url.replace(/^(\/llms(?:-full)?\.txt|\/press-kit\.zip)(?=\?|$)/, '$1/');
        next();
      });
    },
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const files = (await readdir(root, { recursive: true })).map(path => path.split(sep).join('/'));
      const html = (await Promise.all(files.filter(path => path.endsWith('.html'))
        .map(path => readFile(join(root, path), 'utf8')))).join('\n');
      const noGallery = !files.includes('imprints/index.html');
      for (const path of files) {
        // Earlier marketing graphics have unsupported speed and privacy captions.
        // Keep source files for reference, including screens still in active use.
        const example = /^images\/(discovery\/(app|imprints)|appscreens|handoff|editorial|feed)\/[^/]+\.(webp|avif|jpg)$/.test(path)
          || /^images\/article-social\/[^/]+\.(jpg|webp|avif)$/.test(path)
          || /^images\/(discovery|timeline|nap|family|alexa|compare|caregiver-story)-social\.jpg$/.test(path)
          || /^images\/(Comparison|nubo-app-screens(-720)?)\.webp$/.test(path);
        const unusedExample = example && !html.includes('/' + path);
        // Astro 4 can emit a stylesheet and a page entry script for a skipped route.
        const orphanGallery = noGallery && path.startsWith('_astro/') && !html.includes('/' + path)
          && (path.startsWith('_astro/_imprints_.') ||
            (path.startsWith('_astro/hoisted.') && path.endsWith('.js') &&
              (await readFile(join(root, path), 'utf8')).includes('[data-gallery] [data-full]')));
        if (unusedExample || orphanGallery || path.split('/').at(-1) === '.DS_Store') {
          await unlink(join(root, path));
        }
      }
    },
  },
};

export default defineConfig({
  site: 'https://www.nubotracker.com',
  // Let Vite discard the optional gallery import using the route's release decision.
  vite: { define: { 'import.meta.env.NUBO_HAS_IMPRINTS': JSON.stringify(hasImprints) } },
  integrations: [
    sitemap({
      filter: (page) => !['/how-it-works/', '/support/', '/feed/', '/blog/product/iphone-home-screen-widgets/', '/blog/tracking/free-baby-tracker-no-paywalls/'].includes(new URL(page).pathname),
      serialize: withLastmod,
    }),
    mdx(),
    feedEditor,
    {
      name: 'local-hero-previews',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command !== 'dev') return;
          injectRoute({ pattern: '/hero-lab/families/', entrypoint: fileURLToPath(new URL('./src/dev/hero/Families.astro', import.meta.url)) });
          for (const path of ['', 'family/', 'phones/', 'single/']) {
            const file = path ? 'Preview' : 'Compare';
            injectRoute({ pattern: '/hero-lab/' + path, entrypoint: fileURLToPath(new URL('./src/dev/hero/' + file + '.astro', import.meta.url)) });
          }
        },
      },
    },
    releaseAssets,
  ],
  output: 'static',
  trailingSlash: 'always',
});
