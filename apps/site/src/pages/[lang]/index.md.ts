import type { APIRoute } from 'astro';
import { langs, type Lang } from '../../i18n/ui';
import { homeMarkdown, markdownHeaders } from '../../data/markdown';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params }) => new Response(homeMarkdown(params.lang as Lang), { headers: markdownHeaders });
