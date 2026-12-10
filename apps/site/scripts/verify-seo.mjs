import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const site = 'https://acidineydias.dev';
const dist = join(process.cwd(), 'dist');
const problems = [];

const htmlFilesIn = (folder) =>
  readdirSync(folder).flatMap((entry) => {
    const path = join(folder, entry);
    if (statSync(path).isDirectory()) return htmlFilesIn(path);
    return entry.endsWith('.html') ? [path] : [];
  });

const firstMatch = (text, pattern) => text.match(pattern)?.[1];
const read = (path) => readFileSync(join(dist, path), 'utf8');

if (!existsSync(dist)) throw new Error('dist is missing; run the build first');

const sitemapFile = readdirSync(dist).find((file) => /^sitemap-\d+\.xml$/.test(file));
const sitemapUrls = new Set(sitemapFile ? [...read(sitemapFile).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url) : []);
if (!sitemapFile) problems.push('sitemap is missing');
if (!read('robots.txt').includes(`Sitemap: ${site}/sitemap-index.xml`)) problems.push('robots.txt does not point to the sitemap');

for (const file of htmlFilesIn(dist)) {
  const page = relative(dist, file);
  if (page === 'index.html') continue;
  const html = readFileSync(file, 'utf8');
  const pageUrl = `${site}/${page.replace(/index\.html$/, '')}`;
  const hidden = /<meta name="robots" content="noindex/.test(html);
  const description = firstMatch(html, /<meta name="description" content="([^"]*)"/) ?? '';

  if (!description) problems.push(`${page} has no description`);
  if (description.length > 160) problems.push(`${page} description is ${description.length} characters`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${page} must have exactly one h1`);
  if (!/<meta property="og:image:alt" content="[^"]+"/.test(html)) problems.push(`${page} has no preview image alt text`);

  if (hidden) {
    if (sitemapUrls.has(pageUrl)) problems.push(`${page} is noindex but listed in the sitemap`);
    if (html.includes('rel="canonical"')) problems.push(`${page} is noindex but declares a canonical`);
    continue;
  }
  if (description.startsWith('[')) problems.push(`${page} is indexable but its description is a placeholder`);
  if (firstMatch(html, /<link rel="canonical" href="([^"]*)"/) !== pageUrl) problems.push(`${page} canonical is not its own address`);
  if (!sitemapUrls.has(pageUrl)) problems.push(`${page} is indexable but missing from the sitemap`);
  if (!existsSync(join(dist, dirname(page), 'index.md'))) problems.push(`${page} is indexable but has no Markdown version`);
}

const llms = read('llms.txt').split('\n');
if (!/^# \S/.test(llms[0])) problems.push('llms.txt must start with an H1 title');
if (!llms.some((line) => line.startsWith('> '))) problems.push('llms.txt has no summary blockquote');
let inFileLists = false;
for (const line of llms.slice(1)) {
  if (line.startsWith('# ')) problems.push('llms.txt has more than one H1');
  if (line.startsWith('## ')) {
    inFileLists = true;
    continue;
  }
  if (!inFileLists || !line.trim()) continue;
  const link = line.match(/^- \[[^\]]+\]\(([^)\s]+)\)(?:: .+)?$/);
  if (!link) problems.push(`llms.txt section line is not a "- [name](url): notes" entry: ${line}`);
  else if (link[1].startsWith(`${site}/`) && !existsSync(join(dist, new URL(link[1]).pathname))) problems.push(`llms.txt links to ${link[1]}, which was not built`);
}

for (const url of sitemapUrls) {
  const path = new URL(url).pathname;
  if (!existsSync(join(dist, path, 'index.html'))) problems.push(`sitemap lists ${path}, which was not built`);
}

for (const language of ['en', 'pt']) {
  const structuredData = JSON.parse(firstMatch(read(`${language}/index.html`), /<script type="application\/ld\+json">(.*?)<\/script>/s) ?? '{}');
  if (structuredData['@type'] !== 'ProfilePage' || structuredData.mainEntity?.['@type'] !== 'Person') problems.push(`/${language}/ is not marked as a profile page`);
}

if (problems.length) {
  console.error(`Search engine problems:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`Verified search engine tags on every page and ${sitemapUrls.size} sitemap addresses.`);
