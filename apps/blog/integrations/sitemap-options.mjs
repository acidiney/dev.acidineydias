import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const site = 'https://blog.acidineydias.dev';
const contentRoot = new URL('../src/content/', import.meta.url).pathname;

const readEntries = (collection) => {
  const folder = join(contentRoot, collection);
  let files = [];
  try {
    files = readdirSync(folder).filter((file) => file.endsWith('.md'));
  } catch {
    return [];
  }
  return files.map((file) => {
    const frontmatter = readFileSync(join(folder, file), 'utf8').match(/^---\n([\s\S]+?)\n---/)?.[1] ?? '';
    return {
      slug: file.replace(/\.md$/, ''),
      language: frontmatter.match(/^language:\s*(en|pt)\s*$/m)?.[1] ?? 'pt',
      date: new Date(frontmatter.match(/^date:\s*['"]?([^'"\n]+)['"]?\s*$/m)?.[1] ?? 0),
    };
  });
};

const articles = readEntries('blog');
const poems = readEntries('poems');

const newestDate = (entries) => entries.reduce((newest, entry) => (entry.date > newest ? entry.date : newest), new Date(0));

const lastModifiedByUrl = new Map([
  ...articles.map((article) => [`${site}/${article.language}/${article.slug}/`, article.date]),
  ...['en', 'pt'].map((language) => [`${site}/${language}/`, newestDate(articles.filter((article) => article.language === language))]),
]);

const hasPoemsIn = (language) => poems.some((poem) => poem.language === language);

export const sitemapOptions = {
  i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt' } },
  filter: (page) => {
    const { pathname } = new URL(page);
    if (pathname === '/') return false;
    if (/^\/(en|pt)\/404\/$/.test(pathname)) return false;
    if (/^\/(en|pt)\/tags\/[^/]+\/$/.test(pathname)) return false;
    const poemsIndex = pathname.match(/^\/(en|pt)\/poems\/$/);
    if (poemsIndex && !hasPoemsIn(poemsIndex[1])) return false;
    return true;
  },
  serialize: (item) => {
    const lastModified = lastModifiedByUrl.get(item.url);
    return lastModified && lastModified.valueOf() > 0 ? { ...item, lastmod: lastModified.toISOString() } : item;
  },
};
