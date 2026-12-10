import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { poemsIn } from '../../../lib/collections';
import { poemPath } from '../../../lib/content';
import { langs, locales, t, type Lang } from '../../../i18n/ui';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Lang;
  const translate = t(lang);
  const poems = await poemsIn(lang);
  return rss({
    title: `${translate('poems.title')} — Acidiney Dias`,
    description: translate('poems.description'),
    site: site!,
    items: poems.map((poem) => ({
      title: poem.data.title,
      description: poem.data.summary,
      pubDate: poem.data.date,
      link: poemPath(poem),
      categories: poem.data.tags,
    })),
    customData: `<language>${locales[lang]}</language>`,
  });
};
