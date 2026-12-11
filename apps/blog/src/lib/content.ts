import type { CollectionEntry } from 'astro:content';
import { locales, type Lang } from '../i18n/ui';
export { metaDescription, SEARCH_DESCRIPTION_LIMIT } from '@acidiney/ui/seo';
export { shortDate } from '@acidiney/ui/dates';

export const SITE = 'https://blog.acidineydias.dev';
export const ABOUT_ORIGIN = 'https://acidineydias.dev';

export function sortByDate<T extends { id: string; data: { date: Date } }>(entries: T[]): T[] { return [...entries].sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id)); }
export function blogPath(post: CollectionEntry<'blog'>): string { return `/${post.data.language}/${post.id}/`; }
export function poemPath(poem: CollectionEntry<'poems'>): string { return `/${poem.data.language}/poems/${poem.id}/`; }
export function tagSegment(tag: string): string { return tag.includes('/') ? tag.toLowerCase().replaceAll('/', '-') : tag; }
export function tagPath(lang: Lang, tag: string): string { return `/${lang}/tags/${encodeURIComponent(tagSegment(tag))}/`; }
export function readingTimeMinutes(markdown: string): number {
  const readableText = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|-]/g, ' ');
  const words = readableText.match(/[\p{L}\p{N}]+(?:['’–-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 220));
}
export const blogImageDimensions: Record<string, readonly [number, number]> = {
  'a-minha-primeira-vez-mercado-de-capitais-angola': [1200, 675],
  'i-will-never-be-25-years-old-again': [1200, 800],
  'lookup-nao-exite-mais': [1200, 750],
  'nunca-mais-terei-25-anos-de-idade': [1200, 800],
  'o-que-e-order-flow': [1200, 710],
  'pare-de-limitar-o-frontend': [1200, 675],
  'refazendo-meu-portfolio-parte-1': [1200, 561],
  'reflexoes-inss-exodo-juvenil-futuro-risco': [1200, 654],
  'um-pouco-sobre-offline-first-e-granularidade': [1200, 765],
  'refazendo-o-portfolio-outra-vez': [1200, 750],
  'tornar-o-meu-site-rapido-em-2g-lento': [1200, 750],
};
export interface BlogImageVariant { src: string; width: number; }
export interface BlogImageSource { src: string; width: number; height: number; srcset?: string; variants?: BlogImageVariant[]; }
export function blogImage(id: string, source: string, width: number, height: number, translation?: string): BlogImageSource {
  const imageId = [id, translation].find((candidate) => candidate && blogImageDimensions[candidate]);
  if (!imageId) return { src: source, width, height };
  const optimized = blogImageDimensions[imageId];
  const variants = [
    { src: `/assets/img/optimized/${imageId}-320.jpg`, width: 320 },
    { src: `/assets/img/optimized/${imageId}-640.jpg`, width: 640 },
    { src: `/assets/img/optimized/${imageId}-800.jpg`, width: 800 },
    { src: `/assets/img/optimized/${imageId}.jpg`, width: 1200 },
  ];
  return {
    src: `/assets/img/optimized/${imageId}.jpg`,
    width: optimized[0],
    height: optimized[1],
    srcset: variants.map((variant) => `${variant.src} ${variant.width}w`).join(', '),
    variants,
  };
}
export function formatDate(date: Date, lang: Lang): string { return new Intl.DateTimeFormat(locales[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date); }
