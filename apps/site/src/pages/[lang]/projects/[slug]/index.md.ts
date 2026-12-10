import type { APIRoute } from 'astro';
import { langs, type Lang } from '../../../../i18n/ui';
import { markdownHeaders, projectMarkdown, publishedProjects } from '../../../../data/markdown';
import type { Project } from '../../../../data/projects';

export function getStaticPaths() {
  return langs.flatMap((lang) => publishedProjects.map((project) => ({ params: { lang, slug: project.slug }, props: { project } })));
}

export const GET: APIRoute = ({ params, props }) => new Response(projectMarkdown(props.project as Project, params.lang as Lang), { headers: markdownHeaders });
