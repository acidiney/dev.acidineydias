import type { APIRoute } from 'astro';
import { createPostFeed } from '@acidiney/ui/posts';
import { postsIn } from '../../lib/collections';
import { blogImage, blogPath } from '../../lib/content';
import { langs, type Lang } from '../../i18n/ui';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = async ({ params, site }) => {
  const lang = params.lang as Lang;
  const posts = await postsIn(lang);
  const feed = createPostFeed(
    lang,
    posts.map((post) => {
      const image = blogImage(post.id, post.data.featuredimg, post.data.featuredimgWidth, post.data.featuredimgHeight, post.data.translation);
      return {
        title: post.data.title,
        summary: post.data.summary,
        date: post.data.date.toISOString(),
        url: new URL(blogPath(post), site).href,
        tags: post.data.tags,
        image: {
          src: new URL(image.src, site).href,
          width: image.width,
          height: image.height,
          ...(image.variants && { variants: image.variants.map((variant) => ({ src: new URL(variant.src, site).href, width: variant.width })) }),
        },
      };
    }),
  );
  return new Response(JSON.stringify(feed), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' },
  });
};
