import type { APIRoute } from 'astro';
import { postsIn } from '../lib/collections';
import { markdownUrl } from '../lib/markdown';
import { ABOUT_ORIGIN } from '../lib/content';
import { langs, languages } from '../i18n/ui';

export const GET: APIRoute = async ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const sections = (
    await Promise.all(
      langs.map(async (lang) => {
        const posts = await postsIn(lang);
        if (posts.length === 0) return null;
        return `## Articles in ${languages[lang]}\n\n${posts.map((post) => `- [${post.data.title}](${markdownUrl(post)}): ${post.data.summary}`).join('\n')}`;
      }),
    )
  ).filter(Boolean);
  const body = `# Acidiney Dias — blog

> Articles by Acidiney Dias, a senior software engineer based in Portugal, on software, work, money and life.

Each article is written in English or Portuguese, and readers see only the articles in the language of the URL (/en/ or /pt/). Translated pairs link to each other. Every article has a Markdown version at its address with index.md appended, and the links below point to those versions.

- [About the author](${ABOUT_ORIGIN}/llms.txt)
- RSS: [English](${absolute('/en/rss.xml')}), [Português](${absolute('/pt/rss.xml')})
- Article lists as JSON: [English](${absolute('/en/posts.json')}), [Português](${absolute('/pt/posts.json')})

${sections.join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
