import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { projects } from './src/data/profile.ts';

const unpublishedProjectPaths = projects
  .filter((project) => !project.published)
  .flatMap((project) => ['en', 'pt'].map((language) => `/${language}/projects/${project.slug}/`));

const belongsInSitemap = (page) => {
  const { pathname } = new URL(page);
  return pathname !== '/' && !/^\/(en|pt)\/404\/$/.test(pathname) && !unpublishedProjectPaths.includes(pathname);
};

export default defineConfig({
  site: 'https://acidineydias.dev',
  trailingSlash: 'always',
  compressHTML: true,
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'always',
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
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt' } },
      filter: belongsInSitemap,
    }),
  ],
});
