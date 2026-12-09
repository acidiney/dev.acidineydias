import type { APIRoute } from 'astro';
import { postsIn } from '../lib/collections';
import { blogPath, tagPath } from '../lib/content';
import type { Lang } from '../i18n/ui';

const languages: Lang[] = ['pt', 'en'];

export const GET: APIRoute = async () => {
  const rules = new Map<string, string>();
  const add = (from: string, to: string) => {
    if (!rules.has(from)) rules.set(from, to);
  };
  for (const language of languages) {
    for (const post of await postsIn(language)) {
      const destination = blogPath(post);
      const legacySlug = post.data.legacyPath.split('/').at(-2);
      add(post.data.legacyPath, destination);
      add(`/${legacySlug}/`, destination);
      add(`/blog/${legacySlug}/`, destination);
      add(`/blog/${post.id}/`, destination);
    }
  }
  for (const language of languages) {
    for (const post of await postsIn(language)) {
      for (const tag of post.data.tags) add(tagPath(language, tag).replace(`/${language}/tags/`, '/blog/tags/'), tagPath(language, tag));
    }
  }
  return new Response(JSON.stringify([...rules].map(([from, to]) => ({ from, to }))), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
