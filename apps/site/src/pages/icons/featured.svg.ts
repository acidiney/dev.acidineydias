import type { APIRoute } from 'astro';
import { featuredTools } from '../../data/tools';
import toolSprite from '../../../public/icons/tools.svg?raw';

const symbolFor = (id: string) => {
  const symbol = toolSprite.match(new RegExp(`<symbol id="${id}"[\\s\\S]*?</symbol>`))?.[0];
  if (!symbol) throw new Error(`The icon "${id}" is missing from public/icons/tools.svg.`);
  return symbol;
};

export const GET: APIRoute = () =>
  new Response(`<svg xmlns="http://www.w3.org/2000/svg">${featuredTools.map((tool) => symbolFor(tool.icon!)).join('')}</svg>`, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
