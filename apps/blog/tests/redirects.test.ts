import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';

const config = readFileSync('netlify.toml', 'utf8');
const redirects = [...config.matchAll(/\[\[redirects\]\]\s+from = "([^"]+)"\s+to = "([^"]+)"\s+status = (\d+)(?:\s+force = (true))?(?:\s+conditions = \{Language = \["(\w+)"\]\})?/g)].map((match) => ({
  from: match[1],
  to: match[2],
  status: Number(match[3]),
  ...(match[4] && { force: true }),
  ...(match[5] && { language: match[5] }),
}));

describe('Netlify redirects', () => {
  it('picks the root language from the browser, Portuguese first, English otherwise', () => {
    const rootRules = redirects.filter((rule) => rule.from === '/');
    expect(rootRules).toEqual([
      { from: '/', to: '/pt/', status: 302, force: true, language: 'pt' },
      { from: '/', to: '/en/', status: 302, force: true },
    ]);
  });

  it('leaves per-article redirects to the generated _redirects file', () => {
    expect(redirects.filter((rule) => /^\/\d{4}\/\d{2}\/\d{2}\//.test(rule.from))).toEqual([]);
  });

  it('serves the 404 page in the language of the address', () => {
    expect(redirects.slice(-2)).toEqual([
      { from: '/pt/*', to: '/pt/404/', status: 404 },
      { from: '/en/*', to: '/en/404/', status: 404 },
    ]);
  });

  it('moves old indexes, feeds and tags to their Portuguese homes', () => {
    for (const [from, to] of [
      ['/blog/', '/'],
      ['/blog/page/:page/', '/'],
      ['/blog/tags/', '/pt/tags/'],
      ['/poems/', '/pt/poems/'],
      ['/poems/rss.xml', '/pt/poems/rss.xml'],
      ['/blog/rss.xml', '/pt/rss.xml'],
      ['/rss.xml', '/pt/rss.xml'],
      ['/feed.atom', '/pt/rss.xml'],
      ['/feed.json', '/pt/rss.xml'],
      ['/tag/UI/UX/', '/pt/tags/ui-ux/'],
      ['/tag/:tag/', '/blog/tags/:tag/'],
    ]) expect(redirects).toContainEqual({ from, to, status: 301 });
    expect(redirects.findIndex((rule) => rule.from === '/tag/UI/UX/')).toBeLessThan(redirects.findIndex((rule) => rule.from === '/tag/:tag/'));
    expect(redirects.some((rule) => rule.from === '/*')).toBe(false);
  });
});
