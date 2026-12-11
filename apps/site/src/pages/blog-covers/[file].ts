import type { APIRoute } from 'astro';
import { latestCovers } from '../../data/blog';

export const getStaticPaths = async () =>
  (await latestCovers()).map(({ path, url }) => ({ params: { file: path.split('/').pop() }, props: { url } }));

export const GET: APIRoute = async ({ props }) => {
  const response = await fetch(props.url);
  if (!response.ok) throw new Error(`Could not download the blog cover ${props.url}: ${response.status}.`);
  return new Response(await response.arrayBuffer(), {
    headers: { 'Content-Type': response.headers.get('content-type') ?? 'image/jpeg' },
  });
};
