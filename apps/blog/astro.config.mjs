import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import legacyRedirects from './integrations/legacy-redirects.mjs';
import lazyImages from './integrations/lazy-images.mjs';
import { sitemapOptions } from './integrations/sitemap-options.mjs';

export default defineConfig({
  site: 'https://blog.acidineydias.dev',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'always',
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
  integrations: [
    sitemap(sitemapOptions),
    legacyRedirects(),
    lazyImages(),
  ],
});
