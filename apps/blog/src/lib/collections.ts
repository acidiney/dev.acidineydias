import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { sortByDate } from './content';

export const postsIn = async (lang: Lang) =>
  sortByDate(await getCollection('blog', (post) => post.data.language === lang));

export const poemsIn = async (lang: Lang) =>
  sortByDate(await getCollection('poems', (poem) => poem.data.language === lang));

export const tagsIn = async (lang: Lang) => {
  const posts = await postsIn(lang);
  const counts = new Map<string, number>();
  for (const tag of posts.flatMap((post) => post.data.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts].map(([tag, count]) => ({ tag, count })).sort((first, second) => first.tag.localeCompare(second.tag, 'pt'));
};
