import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export default function legacyRedirects() {
  return {
    name: 'legacy-redirects',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const source = fileURLToPath(new URL('legacy-redirects.json', dir));
        const rules = JSON.parse(await readFile(source, 'utf8'));
        await writeFile(fileURLToPath(new URL('_redirects', dir)), `${rules.map(({ from, to }) => `${from} ${to} 301`).join('\n')}\n`);
        await rm(source);
      },
    },
  };
}
