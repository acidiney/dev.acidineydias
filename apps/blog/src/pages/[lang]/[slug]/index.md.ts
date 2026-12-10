import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { postsIn } from '../../../lib/collections';
import { articleMarkdown, markdownHeaders } from '../../../lib/markdown';
import { langs } from '../../../i18n/ui';

export async function getStaticPaths() {
  const allPosts = await getCollection('blog');
  const paths = await Promise.all(
    langs.map(async (lang) =>
      (await postsIn(lang)).map((post) => ({
        params: { lang, slug: post.id },
        props: { post, translation: allPosts.find((candidate) => candidate.id === post.data.translation) },
      })),
    ),
  );
  return paths.flat();
}

export const GET: APIRoute = ({ props }) => {
  const { post, translation } = props as { post: CollectionEntry<'blog'>; translation?: CollectionEntry<'blog'> };
  return new Response(articleMarkdown(post, translation), { headers: markdownHeaders });
};
