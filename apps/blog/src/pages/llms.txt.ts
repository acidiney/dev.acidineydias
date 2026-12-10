import type { APIRoute } from 'astro';
import { postsIn } from '../lib/collections';
import { blogPath } from '../lib/content';
import { langs, languages } from '../i18n/ui';

export const GET: APIRoute = async ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const sections = await Promise.all(
    langs.map(async (lang) => {
      const posts = await postsIn(lang);
      const list = posts.length
        ? posts.map((post) => `- [${post.data.title}](${absolute(blogPath(post))}): ${post.data.summary}`).join('\n')
        : '- No articles yet.';
      return `## Articles in ${languages[lang]} (/${lang}/)\n\n${list}`;
    }),
  );
  const body = `# Acidiney Dias — blog

> Articles by Acidiney Dias, senior software engineer based in Portugal, on software, work, money and life. About the author: https://acidineydias.dev

Each article is written in English or Portuguese. Readers see only the articles in the language of the URL (/en/ or /pt/). Translated pairs link to each other with hreflang.

- RSS: ${absolute('/en/rss.xml')} and ${absolute('/pt/rss.xml')}
- JSON list of articles: ${absolute('/en/posts.json')} and ${absolute('/pt/posts.json')}

${sections.join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
