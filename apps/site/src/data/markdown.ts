import { t, type Lang } from '../i18n/ui';
import { person, social, experience, companies, projects } from './profile';
import type { Project } from './projects';
import { toolGroups } from './tools';

export const markdownHeaders = { 'Content-Type': 'text/markdown; charset=utf-8' };

export const absolute = (path: string) => new URL(path, person.url).href;

export const markdownUrl = (path: string) => absolute(`${path}index.md`);

export const publishedProjects = projects.filter((project) => project.published);

export function plain(text: string, lang: Lang): string {
  return text
    .replace(/\{\{([a-z-]+)\}\}/g, (_, id: string) => {
      const company = companies.find((candidate) => candidate.id === id);
      if (!company) throw new Error(`No company has the id "${id}".`);
      if (!company.link) return company.name;
      const href = 'project' in company.link ? markdownUrl(`/${lang}/projects/${company.link.project}/`) : company.link.url;
      return `[${company.name}](${href})`;
    })
    .replace(/<sup>(\d+)<\/sup>/g, '[$1]')
    .replace(/<[^>]+>/g, '');
}

const page = (...blocks: (string | false | undefined)[]) => `${blocks.filter(Boolean).join('\n\n')}\n`;

const projectSummary = (project: Project, lang: Lang) => project.story?.[lang].pitch ?? project.story?.[lang].oneLiner ?? '';

const projectList = (lang: Lang) =>
  publishedProjects.map((project) => `- [${project.name}](${markdownUrl(`/${lang}/projects/${project.slug}/`)}): ${projectSummary(project, lang)}`).join('\n');

export const experienceList = (lang: Lang) => {
  const translate = t(lang);
  return experience
    .map((job) => `- [${job.company}](${job.url})${job.client ? ` → ${job.client}` : ''}, ${job.role}, ${job.start}–${job.end ?? translate('exp.present')}`)
    .join('\n');
};

export function homeMarkdown(lang: Lang): string {
  const translate = t(lang);
  const notes = [translate('fold.n1'), translate('fold.n2'), person.email].map((note, index) => `${index + 1}. ${note}`).join('\n');
  return page(
    `# ${person.name}`,
    `> ${translate('home.role')}`,
    plain(translate('home.bio1'), lang),
    plain(translate('home.bio2'), lang),
    `## ${translate('fold.more')}`,
    ...(['fold.p1', 'fold.p2', 'fold.p3', 'fold.p4', 'fold.p5'] as const).map((key) => plain(translate(key), lang)),
    notes,
    `## ${translate('exp.title')}`,
    experienceList(lang),
    `- [${translate('exp.cv')}](${person.cv})`,
    `## ${translate('projects.title')}`,
    projectList(lang),
    `## ${translate('stack.title')}`,
    `- [${translate('stack.title')}](${markdownUrl(`/${lang}/stack/`)}): ${translate('stack.description')}`,
    `## ${translate('md.contact')}`,
    [`- [${person.email}](mailto:${person.email})`, ...social.map((link) => `- [${link.label}](${link.href})`)].join('\n'),
  );
}

export function projectsMarkdown(lang: Lang): string {
  const translate = t(lang);
  return page(`# ${translate('projects.title')}`, `> ${translate('projects.description')}`, projectList(lang));
}

export function projectMarkdown(project: Project, lang: Lang): string {
  const translate = t(lang);
  const story = project.story?.[lang];
  const links = [
    project.links?.live && `[${translate('project.live')}](${project.links.live})`,
    project.links?.source && `[${translate('project.source')}](${project.links.source})`,
  ].filter(Boolean);
  const facts = [
    `- ${translate('project.type')}: ${translate('project.typeValue')}`,
    project.year && `- ${translate('project.year')}: ${project.year}`,
    `- ${translate('project.role')}: ${translate('project.roleValue')}`,
    project.stack?.length && `- ${translate('project.stack')}: ${project.stack.join(', ')}`,
    links.length && `- ${translate('project.links')}: ${links.join(', ')}`,
  ].filter(Boolean);
  return page(
    `# ${project.name}`,
    story && `> ${story.pitch}`,
    facts.join('\n'),
    story && `## ${translate('project.problem')}`,
    ...(story?.problem ?? []),
    story && `## ${translate('project.built')}`,
    ...(story?.built ?? []),
    story && `## ${translate('project.now')}`,
    ...(story?.now ?? []),
  );
}

export function stackMarkdown(lang: Lang): string {
  const translate = t(lang);
  return page(
    `# ${translate('stack.title')}`,
    `> ${translate('stack.description')}`,
    ...toolGroups.flatMap((group) => [
      `## ${translate(group.key)}`,
      ...group.categories.flatMap((category) => [
        `### ${translate(category.key)}`,
        category.tools.map((tool) => `- [${tool.name}](${tool.url}): ${tool.description[lang]}`).join('\n'),
      ]),
    ]),
  );
}
