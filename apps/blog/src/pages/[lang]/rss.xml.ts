import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { postsIn } from '../../lib/collections';
import { blogPath } from '../../lib/content';
import { langs, locales, t, type Lang } from '../../i18n/ui';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Lang;
  const translate = t(lang);
  const posts = await postsIn(lang);
  return rss({
    title: translate('meta.title'),
    description: translate('meta.description'),
    site: site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: blogPath(post),
      categories: post.data.tags,
    })),
    customData: `<language>${locales[lang]}</language>`,
  });
};
