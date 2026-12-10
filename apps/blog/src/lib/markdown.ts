import type { CollectionEntry } from 'astro:content';
import { blogPath, SITE } from './content';

export const markdownHeaders = { 'Content-Type': 'text/markdown; charset=utf-8' };

export const markdownPath = (post: CollectionEntry<'blog'>) => `${blogPath(post)}index.md`;

export const markdownUrl = (post: CollectionEntry<'blog'>) => new URL(markdownPath(post), SITE).href;

export function articleMarkdown(post: CollectionEntry<'blog'>, translation?: CollectionEntry<'blog'>): string {
  const facts = [
    `- Date: ${post.data.date.toISOString().slice(0, 10)}`,
    `- Author: ${post.data.author}`,
    post.data.tags.length > 0 && `- Tags: ${post.data.tags.join(', ')}`,
    `- Web page: ${new URL(blogPath(post), SITE).href}`,
    translation && `- Translation: [${translation.data.title}](${markdownUrl(translation)})`,
  ].filter(Boolean);
  const body = (post.body ?? '').trim().replace(/\]\(\//g, `](${SITE}/`);
  return `# ${post.data.title}\n\n> ${post.data.summary}\n\n${facts.join('\n')}\n\n${body}\n`;
}
