import { existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import fg from 'fast-glob';
import { tagSegment } from '../src/lib/content';

const root = process.cwd();
const dist = join(root, 'dist');
const fail = (message: string): never => { throw new Error(message); };
if (!existsSync(dist)) fail('dist is missing; run pnpm build first');
if (existsSync(join(dist, 'legacy-redirects.json'))) fail('legacy-redirects.json must not be published');

const languages = ['pt', 'en'] as const;
const read = (path: string) => readFileSync(join(dist, path), 'utf8');

const frontmatter = (path: string) => readFileSync(path, 'utf8').match(/^---\n([\s\S]+?)\n---\n/)?.[1] ?? '';
const frontmatterTags = (source: string) => {
  const block = source.match(/^tags:[ \t]*\n((?:[ \t]*-[ \t]+.+\n?|[ \t]*\n)+)/m)?.[1] ?? '';
  return [...block.matchAll(/^[ \t]*-[ \t]+(.+)$/gm)].map(([, tag]) => tag.trim().replace(/^['"]|['"]$/g, ''));
};
const posts = fg.sync('src/content/blog/*.md').map((path) => {
  const source = frontmatter(path);
  return {
    slug: path.split('/').at(-1)!.replace(/\.md$/, ''),
    language: source.match(/^language:\s*(en|pt)\s*$/m)?.[1] ?? 'pt',
    tags: frontmatterTags(source),
    legacyPath: source.match(/^legacyPath:\s*(\S+)\s*$/m)?.[1] ?? fail(`${path} has no legacyPath`),
  };
});
if (posts.length === 0) fail('no source posts found');

let tagPages = 0;
for (const language of languages) {
  const inLanguage = posts.filter((post) => post.language === language);
  for (const post of inLanguage) {
    const html = read(`${language}/${post.slug}/index.html`);
    if (!html.includes(`<html lang="${language}"`)) fail(`${post.slug} is not marked as ${language}`);
  }

  const cards = (read(`${language}/index.html`).match(/data-testid="blog-card"/g) ?? []).length;
  if (cards !== inLanguage.length) fail(`/${language}/ lists ${cards} articles, expected ${inLanguage.length}`);

  const countItems = (path: string) => (read(path).match(/<item>/g) ?? []).length;
  if (countItems(`${language}/rss.xml`) !== inLanguage.length) fail(`/${language}/rss.xml must contain ${inLanguage.length} items`);
  if (countItems(`${language}/poems/rss.xml`) !== 0) fail(`/${language}/poems/rss.xml must be empty`);

  const feed = JSON.parse(read(`${language}/posts.json`));
  if (feed.version !== 1 || feed.language !== language || feed.posts.length !== inLanguage.length) fail(`/${language}/posts.json is wrong`);

  const segments = [...new Set(inLanguage.flatMap((post) => post.tags).map(tagSegment))];
  const caseOnlyDuplicates = segments.filter((segment, index) =>
    segments.findIndex((other) => other.toLowerCase() === segment.toLowerCase()) !== index);
  if (caseOnlyDuplicates.length) fail(`${language} tags differ only by letter case: ${caseOnlyDuplicates.join(', ')}`);
  tagPages += segments.length;
}

const redirects = read('_redirects');
for (const post of posts) {
  const destination = `/${post.language}/${post.slug}/`;
  const legacySlug = post.legacyPath.split('/').at(-2);
  for (const from of [post.legacyPath, `/${legacySlug}/`, `/blog/${legacySlug}/`, `/blog/${post.slug}/`]) {
    if (!redirects.split('\n').includes(`${from} ${destination} 301`)) fail(`missing legacy redirect from ${from} to ${destination}`);
  }
}

const sitemap = fg.sync('dist/sitemap-*.xml').find((path) => !path.endsWith('sitemap-index.xml'));
const sitemapXml = sitemap ? readFileSync(sitemap, 'utf8') : '';
if (!sitemap || !sitemapXml.includes('https://blog.acidineydias.dev/pt/')) fail('sitemap canonical host is incorrect');
if (!read('llms.txt').includes('/pt/posts.json')) fail('llms.txt does not point to the article lists');

const htmlFiles = fg.sync('dist/**/*.html');
const fixedPages = ['index.html', '404.html'].length + languages.length * ['index', 'tags', 'poems', '404'].length;
const expectedHtmlFiles = fixedPages + posts.length + tagPages;
if (htmlFiles.length !== expectedHtmlFiles) fail(`expected ${expectedHtmlFiles} HTML files, found ${htmlFiles.length}`);

const missing = new Set<string>();
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const raw = match[1].split('#')[0].split('?')[0];
    if (!raw || raw.startsWith('//') || /\.(xml|ico|png|jpe?g|webp|woff2|txt|json)$/.test(raw)) continue;
    const decoded = decodeURIComponent(raw);
    const target = decoded.endsWith('/') ? join(dist, decoded, 'index.html') : join(dist, decoded);
    if (!existsSync(target)) missing.add(`${relative(dist, file)} -> ${raw}`);
  }
}
if (missing.size) fail(`broken internal links:\n${[...missing].join('\n')}`);

const firstMatch = (html: string, pattern: RegExp) => html.match(pattern)?.[1];
const sitemapUrls = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url));
const searchProblems: string[] = [];
for (const file of htmlFiles) {
  const page = relative(dist, file);
  if (page === 'index.html') continue;
  const html = readFileSync(file, 'utf8');
  const pageUrl = `https://blog.acidineydias.dev/${page.replace(/index\.html$/, '')}`;
  const hidden = /<meta name="robots" content="noindex/.test(html);
  const description = firstMatch(html, /<meta name="description" content="([^"]*)"/) ?? '';
  if (!description) searchProblems.push(`${page} has no description`);
  if (description.length > 160) searchProblems.push(`${page} description is ${description.length} characters`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) searchProblems.push(`${page} must have exactly one h1`);
  if (!/<meta property="og:image:alt" content="[^"]+"/.test(html)) searchProblems.push(`${page} has no preview image alt text`);
  if (hidden) {
    if (sitemapUrls.has(pageUrl)) searchProblems.push(`${page} is noindex but listed in the sitemap`);
    if (html.includes('rel="canonical"')) searchProblems.push(`${page} is noindex but declares a canonical`);
    continue;
  }
  if (firstMatch(html, /<link rel="canonical" href="([^"]*)"/) !== pageUrl) searchProblems.push(`${page} canonical is not its own address`);
  if (!sitemapUrls.has(pageUrl)) searchProblems.push(`${page} is indexable but missing from the sitemap`);
}
for (const post of posts) {
  const html = read(`${post.language}/${post.slug}/index.html`);
  const structuredData = JSON.parse(firstMatch(html, /<script type="application\/ld\+json">(.*?)<\/script>/s) ?? '{}');
  for (const field of ['headline', 'datePublished', 'dateModified', 'image', 'author', 'inLanguage', 'mainEntityOfPage']) {
    if (!(field in structuredData)) searchProblems.push(`${post.slug} structured data lacks ${field}`);
  }
  if (!html.includes('<meta property="article:published_time"')) searchProblems.push(`${post.slug} lacks article:published_time`);
}
for (const url of sitemapUrls) {
  const path = new URL(url).pathname;
  if (!existsSync(join(dist, path, 'index.html'))) searchProblems.push(`sitemap lists ${path}, which was not built`);
}
if (searchProblems.length) fail(`search engine problems:\n${searchProblems.join('\n')}`);

for (const language of languages) {
  const poems = read(`${language}/poems/index.html`);
  for (const hook of ['newsletter', 'disqus-thread', 'blog-toc']) if (poems.includes(`data-testid="${hook}"`)) fail(`/${language}/poems/ leaked ${hook}`);
}

const article = read('pt/a-minha-primeira-vez-mercado-de-capitais-angola/index.html');
for (const token of ['googletagmanager.com', 'pagead2.googlesyndication.com']) if (article.includes(token)) fail(`credential-free output leaked ${token}`);
if (article.includes('data-testid="newsletter"')) fail('credential-free output rendered the newsletter');

console.log(`Verified ${posts.length} posts in ${languages.length} languages, ${htmlFiles.length} HTML files, ${tagPages} tag pages, feeds, article lists, legacy redirects, sitemap, search engine tags and internal links.`);
