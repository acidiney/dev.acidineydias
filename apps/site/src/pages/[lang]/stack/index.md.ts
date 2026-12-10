import type { APIRoute } from 'astro';
import { langs, type Lang } from '../../../i18n/ui';
import { markdownHeaders, stackMarkdown } from '../../../data/markdown';

export function getStaticPaths() {
  return langs.map((lang) => ({ params: { lang } }));
}

export const GET: APIRoute = ({ params }) => new Response(stackMarkdown(params.lang as Lang), { headers: markdownHeaders });
