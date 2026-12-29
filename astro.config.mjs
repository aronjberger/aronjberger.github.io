// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import sitemap from '@astrojs/sitemap';

import site from './src/data/site.json';

// https://astro.build/config
export default defineConfig({
  site: site.siteUrl,
  // The default ('jsx') drops the spaces between inline icons and their labels.
  compressHTML: true,
  integrations: [icon(), sitemap()],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5 still uses @import and the old global Sass functions,
          // which is also why `sass` has to stay on 1.x (2.x cannot compile it).
          quietDeps: true,
          silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
        },
      },
    },
  },
});
