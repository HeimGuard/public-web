// @ts-check
import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';

// BASE_PATH: sub-path the web is served from (e.g. /public-web on GitHub project pages). Optional.
const base = (process.env.BASE_PATH || '').replace(/\/+$/, '') || undefined;

// Internal links in pages, data and Markdown are written as root-relative ("/navody/..").
// When a base path is set, prefix them in the built HTML (Astro already prefixes its own assets).
const prefixLinks = {
  name: 'prefix-internal-links',
  hooks: {
    'astro:build:done': /** @param {{ dir: URL }} ctx */ async ({ dir }) => {
      if (!base) return;
      const attr = /(\s(?:href|src|action)=")\/(?!\/)([^"]*)"/g;
      /** @param {URL} d @returns {Promise<void>} */
      const walk = async (d) => {
        for (const e of await readdir(d, { withFileTypes: true })) {
          const f = new URL(e.name + (e.isDirectory() ? '/' : ''), d);
          if (e.isDirectory()) await walk(f);
          else if (e.name.endsWith('.html')) {
            const html = await readFile(f, 'utf8');
            const out = html.replace(attr, (m, pre, rest) =>
              `/${rest}`.startsWith(`${base}/`) || `/${rest}` === base ? m : `${pre}${base}/${rest}"`,
            );
            if (out !== html) await writeFile(f, out);
          }
        }
      };
      await walk(dir);
    },
  },
};

// SITE_URL: the public address of the web (canonical links, Open Graph). Optional.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base,
  integrations: [prefixLinks],
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
