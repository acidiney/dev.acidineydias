import type { APIRoute } from 'astro';
import { person, social, experience, projects } from '../data/profile';
import { toolGroups } from '../data/tools';
import { blogOrigin, latestPosts } from '../data/blog';

export const GET: APIRoute = async ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const articles = [...(await latestPosts('en')), ...(await latestPosts('pt'))];
  const articleList = articles.length
    ? articles.map((post) => `- [${post.title}](${post.url}): ${post.summary}`).join('\n')
    : '- No articles yet.';
  const body = `# ${person.name}

> ${person.jobTitle} based in ${person.location}. Building pre-sale tools for electric Mercedes-Benz cars at Aubay and shipping independent products. Contact: ${person.email}

The site is in English (/en/) and Portuguese (/pt/). Articles are published in one language each and listed only in that language.

## Pages

- [Home (English)](${absolute('/en/')}): bio, recent experience, projects, writing, stack
- [Home (Português)](${absolute('/pt/')})
- [Projects](${absolute('/en/projects/')})
- [Stack](${absolute('/en/stack/')})
- [Blog](${blogOrigin}): a separate site with articles in English and Portuguese

## Latest articles

${articleList}

## Experience

${experience.map((job) => `- ${job.role}, ${job.company}${job.client ? ` (for ${job.client})` : ''}, ${job.start}–${job.end ?? 'present'}`).join('\n')}

## Projects

${projects.map((project) => `- [${project.name}](${absolute(`/en/projects/${project.slug}/`)})${project.story ? `: ${project.story.en.pitch}` : ''}`).join('\n')}

## Stack

${toolGroups.filter((group) => group.id === 'build' || group.id === 'ship').flatMap((group) => group.categories.flatMap((category) => category.tools.map((tool) => tool.name))).join(', ')}

## Elsewhere

${social.map((link) => `- [${link.label}](${link.href})`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
