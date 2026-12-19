import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import compress from 'astro-compress';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://r3nya.ru',
  srcDir: 'src',
  publicDir: 'static',
  outDir: 'dist',

  build: {
    inlineStylesheets: 'always',
  },

  env: {
    schema: {
      PUBLIC_SNOW_FALL_ENABLED: envField.boolean({
        context: 'server',
        access: 'public',
        default: false,
      }),
    },
  },

  vite: {
    // Expose client variables only through astro:env/client, even with a PUBLIC_ prefix.
    envPrefix: [],
    plugins: [tailwindcss()],
  },

  integrations: [
    compress(),
    sitemap({ filter: (page) => new URL(page).pathname !== '/en/' }),
  ],

  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
