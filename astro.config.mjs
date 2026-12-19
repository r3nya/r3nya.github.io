import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import compress from 'astro-compress';
import sitemap from '@astrojs/sitemap';
import {
  defaultLocale,
  isDefaultLocaleAlias,
  locales,
} from './src/i18n/config.ts';

export default defineConfig({
  site: 'https://r3nya.ru',
  srcDir: 'src',
  publicDir: 'static',
  outDir: 'dist',

  i18n: {
    defaultLocale,
    locales: [...locales],
    // Automatic routing returns 404 for the explicit /en/ alias in dev.
    routing: 'manual',
  },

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
    sitemap({
      filter: (page) => !isDefaultLocaleAlias(new URL(page).pathname),
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
      },
    }),
  ],

  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
});
