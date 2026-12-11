import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const holdUntilCover = (html) => html.replace(/<img(?![^>]*\sloading=)([^>]*)>/g, '<noscript data-after-cover><img loading="lazy" decoding="async"$1></noscript>');

export default function lazyImages() {
  return {
    name: 'lazy-images',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        await Promise.all(
          pages.map(async ({ pathname }) => {
            const file = fileURLToPath(new URL(`${pathname}index.html`, dir));
            const html = await readFile(file, 'utf8').catch(() => null);
            if (html === null || !html.includes('data-testid="blog-post"')) return;
            const held = holdUntilCover(html);
            if (held !== html) await writeFile(file, held);
          }),
        );
      },
    },
  };
}
