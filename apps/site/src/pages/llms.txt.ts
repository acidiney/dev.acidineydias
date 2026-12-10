import type { APIRoute } from 'astro';
import { person, social } from '../data/profile';
import { toolGroups } from '../data/tools';
import { blogOrigin, latestPosts } from '../data/blog';
import { experienceList, markdownUrl, publishedProjects } from '../data/markdown';

export const GET: APIRoute = async () => {
  const articles = [...(await latestPosts('en')), ...(await latestPosts('pt'))];
  const stack = toolGroups
    .filter((group) => group.id === 'build' || group.id === 'ship')
    .flatMap((group) => group.categories.flatMap((category) => category.tools.map((tool) => tool.name)))
    .join(', ');
  const sections = [
    `## Pages

- [Home](${markdownUrl('/en/')}): who I am, what I do today, my experience and how to reach me
- [Projects](${markdownUrl('/en/projects/')}): the products I build on my own time
- [Stack](${markdownUrl('/en/stack/')}): the tools I use to build, ship and think, with a line on each
- [Página inicial](${markdownUrl('/pt/')}): the home page in Portuguese`,
    `## Projects

${publishedProjects.map((project) => `- [${project.name}](${markdownUrl(`/en/projects/${project.slug}/`)}): ${project.story?.en.pitch ?? ''}`).join('\n')}`,
    `## Blog

- [Blog llms.txt](${blogOrigin}/llms.txt): every article on the blog, in English and Portuguese
${articles.map((post) => `- [${post.title}](${post.url}index.md): ${post.summary}`).join('\n')}`,
    `## Elsewhere

- [CV](${person.cv}): my CV
${social.map((link) => `- [${link.label}](${link.href})`).join('\n')}`,
  ];
  const body = `# ${person.name}

> ${person.jobTitle} based in ${person.location}. Building pre-sale tools for electric Mercedes-Benz cars at Aubay, and my own products like TauView. Contact: ${person.email}

The site is in English (/en/) and Portuguese (/pt/). Every page has a Markdown version at its address with index.md appended, for example ${markdownUrl('/en/')}. The links below point to those versions. The blog is a separate site, ${blogOrigin}, with its own llms.txt.

### Experience

${experienceList('en')}

### Stack

${stack}

${sections.join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
