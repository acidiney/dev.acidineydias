import { expect, test, type Page } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const blogDir = 'src/content/blog';
const posts = readdirSync(blogDir)
  .filter((name) => /\.mdx?$/.test(name))
  .map((name) => {
    const source = readFileSync(join(blogDir, name), 'utf8');
    const language = source.match(/^language:\s*(en|pt)\s*$/m)?.[1] ?? 'pt';
    return { slug: name.replace(/\.mdx?$/, ''), language };
  });
const postsIn = (language: string) => posts.filter((post) => post.language === language);
const portugueseArticle = '/pt/a-minha-primeira-vez-mercado-de-capitais-angola/';
const englishArticle = '/en/i-will-never-be-25-years-old-again/';
const headingArticle = '/pt/um-pouco-sobre-offline-first-e-granularidade/';

const isDesktop = (projectName: string) => projectName === 'desktop-chromium';

const articlePathsOn = (page: Page) =>
  page.locator('[data-testid="post-list"] a').evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).pathname));

test('the root sends readers to a language index', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/(en|pt)\/$/);
  await expect(page.getByTestId('site-header')).toBeVisible();
});

for (const language of ['pt', 'en']) {
  test(`the ${language} index lists only ${language} articles, and each one opens`, async ({ page }) => {
    await page.goto(`/${language}/`);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    const paths = await articlePathsOn(page);
    expect(paths.sort()).toEqual(postsIn(language).map((post) => `/${language}/${post.slug}/`).sort());

    for (const path of paths) {
      await page.goto(path);
      await expect(page.getByTestId('blog-post')).toBeVisible();
      const cover = page.locator('.article-header + .cover');
      await expect(cover).toBeVisible();
      await expect.poll(() => cover.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0), { message: path }).toBe(true);
      await expect(page.locator('html')).toHaveAttribute('lang', language);
      await expect(page.getByTestId('newsletter')).toHaveCount(0);
      await expect(page.getByTestId('disqus-thread')).toBeAttached();
    }
  });
}

test('the brand in the header opens the blog index in the page language', async ({ page }) => {
  await page.goto(portugueseArticle);
  await page.getByTestId('site-header').getByRole('link', { name: /todos os artigos/ }).click();
  await expect(page).toHaveURL(/\/pt\/$/);
});

test('articles show a localized reading time', async ({ page }) => {
  await page.goto(portugueseArticle);
  await expect(page.locator('.article-meta')).toContainText('min de leitura');
  await page.goto(englishArticle);
  await expect(page.locator('.article-meta')).toContainText('min read');
});

test('the signature pen visits every stroke, including the dots', async ({ page }) => {
  await page.goto(englishArticle);
  const button = page.getByRole('button', { name: 'Sign Acidiney Dias' });
  await button.scrollIntoViewIfNeeded();
  const result = await button.evaluate(async (button) => {
    if (!(button instanceof HTMLButtonElement)) throw new Error('Expected the signature button');
    const ink = button.querySelector<SVGGElement>('.signature')!;
    const pen = button.querySelector<SVGGElement>('.pen')!;
    const paths = [...ink.querySelectorAll('path')];
    const remaining = paths.map(() => 1);
    let maxError = 0;
    button.click();
    while (button.hasAttribute('data-playing')) {
      await new Promise(requestAnimationFrame);
      if (!button.hasAttribute('data-playing')) break;
      paths.forEach((path, i) => {
        const offset = parseFloat(getComputedStyle(path).strokeDashoffset);
        if (offset >= remaining[i]) return;
        const end = path.getPointAtLength((1 - offset) * path.getTotalLength());
        const nib = ink.getScreenCTM()!.inverse().multiply(pen.getScreenCTM()!);
        maxError = Math.max(maxError, Math.hypot(nib.e - end.x, nib.f - end.y));
        remaining[i] = offset;
      });
    }
    return { maxError, complete: remaining.length > 0 && remaining.every((value) => value === 0) };
  });
  expect(result.complete).toBe(true);
  expect(result.maxError).toBeLessThan(0.5);
});

test('translated articles link to each other and declare alternates', async ({ page }) => {
  await page.goto(englishArticle);
  await expect(page.locator('link[rel="alternate"][hreflang="pt"]')).toHaveAttribute('href', /\/pt\/nunca-mais-terei-25-anos-de-idade\/$/);
  await page.locator('.translation a').click();
  await expect(page).toHaveURL(/\/pt\/nunca-mais-terei-25-anos-de-idade\/$/);
  await expect(page.locator('footer.site-footer a[hreflang="en"]')).toHaveAttribute('href', englishArticle);
});

test('the footer language switch opens the translated article', async ({ page }) => {
  await page.goto(portugueseArticle);
  await expect(page.locator('footer.site-footer a[hreflang="en"]')).toHaveAttribute('href', '/en/my-first-time-angola-capital-market/');
});

test('the desktop table of contents sits beside the article and follows reading', async ({ page }, testInfo) => {
  test.skip(!isDesktop(testInfo.project.name));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(headingArticle);
  const toc = page.getByTestId('blog-toc');
  await expect(toc).toHaveAttribute('open', '');
  const [tocBox, articleBox] = await Promise.all([toc.boundingBox(), page.getByTestId('blog-post').boundingBox()]);
  expect(tocBox!.x + tocBox!.width).toBeLessThanOrEqual(articleBox!.x);

  const links = toc.locator('[data-toc-link]');
  await expect(links.first()).toHaveAttribute('aria-current', 'location');
  const lastHash = await links.last().getAttribute('href');
  await page.locator(decodeURIComponent(lastHash!)).scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 200);
  await expect(links.first()).not.toHaveAttribute('aria-current', 'location');
});

test('the table of contents folds on narrow screens and opens on tap', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(headingArticle);
  const toc = page.getByTestId('blog-toc');
  await expect(toc).not.toHaveAttribute('open', '');
  await toc.locator('summary').click();
  await expect(toc).toHaveAttribute('open', '');
  await expect(toc.locator('[data-toc-link]').first()).toBeVisible();
});

test('no page scrolls sideways at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of ['/pt/', headingArticle, '/pt/tags/', '/en/poems/', '/404.html']) {
    await page.goto(path);
    const overflows = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflows, path).toBe(false);
  }
});

test('poems load nothing from other sites', async ({ page, baseURL }) => {
  await page.goto('/pt/poems/');
  await expect(page.getByTestId('poems-index')).toBeVisible();
  const thirdParty = new Set<string>();
  page.on('request', (request) => {
    if (!request.url().startsWith(baseURL!)) thirdParty.add(new URL(request.url()).hostname);
  });
  await page.reload();
  expect([...thirdParty]).toEqual([]);
});

test('without credentials there are no ads or analytics, and comments load only when asked for', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto(portugueseArticle);
  expect(requests.some((url) => url.includes('googlesyndication') || url.includes('googletagmanager'))).toBe(false);
  expect(requests.some((url) => url.includes('disqus.com'))).toBe(false);
  await page.getByTestId('disqus-thread').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  expect(requests.some((url) => url.includes('disqus.com'))).toBe(false);
  await page.getByRole('button', { name: /Mostrar comentários/ }).click();
  await expect.poll(() => requests.some((url) => url.includes('disqus.com/embed.js'))).toBe(true);
});

test('a saved light theme wins over a dark system setting', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/pt/');
  await page.evaluate(() => localStorage.setItem('theme', 'light'));
  await page.goto(portugueseArticle);
  await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');
  await expect(page.locator('html')).toHaveCSS('background-color', 'rgb(240, 240, 240)');
});

test('the theme is saved in a cookie that the main site can read, and the cookie wins', async ({ page, context, baseURL }) => {
  await page.goto('/pt/');
  await page.evaluate(() => localStorage.setItem('theme', 'light'));
  await context.addCookies([{ name: 'theme', value: 'dark', url: baseURL! }]);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('[data-set-theme="dark"]')).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('button', { name: 'Tema claro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const themeCookie = (await context.cookies()).find((cookie) => cookie.name === 'theme');
  expect(themeCookie).toMatchObject({ value: 'light', path: '/', sameSite: 'Lax' });
  expect(themeCookie!.expires).toBeGreaterThan(Date.now() / 1000 + 300 * 24 * 60 * 60);
});

test('feeds, article lists, llms.txt, sitemap and 404 are served', async ({ page, request }) => {
  await page.goto(portugueseArticle);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://blog.acidineydias.dev${portugueseArticle}`);
  const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(jsonLd).toMatchObject({ '@type': 'BlogPosting', inLanguage: 'pt' });

  for (const language of ['pt', 'en']) {
    const feed = await request.get(`/${language}/rss.xml`);
    expect(feed.ok()).toBe(true);
    expect((await feed.text()).match(/<item>/g) ?? []).toHaveLength(postsIn(language).length);

    const list = await (await request.get(`/${language}/posts.json`)).json();
    expect(list).toMatchObject({ version: 1, language });
    expect(list.posts).toHaveLength(postsIn(language).length);
  }

  const llms = (await (await request.get('/llms.txt')).text()).split('\n');
  expect(llms[0]).toMatch(/^# \S/);
  expect(llms.some((line) => line.startsWith('> '))).toBe(true);
  const firstSection = llms.findIndex((line) => line.startsWith('## '));
  expect(llms.slice(1, firstSection).filter((line) => /^#{1,2} /.test(line))).toEqual([]);
  const entries = llms.slice(firstSection).filter((line) => line.trim() && !line.startsWith('## '));
  for (const entry of entries) expect(entry).toMatch(/^- \[[^\]]+\]\(https:\/\/blog\.acidineydias\.dev\/(en|pt)\/[^)\s]+\/index\.md\): .+$/);
  expect(entries).toHaveLength(postsIn('pt').length + postsIn('en').length);

  const markdown = await request.get(`${portugueseArticle}index.md`);
  expect(markdown.ok()).toBe(true);
  const article = await markdown.text();
  expect(article).toMatch(/^# .+\n\n> .+/);
  expect(article).toContain(`Web page: https://blog.acidineydias.dev${portugueseArticle}`);
  await page.goto(portugueseArticle);
  await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute('href', `${portugueseArticle}index.md`);
  await expect(page.locator('link[rel="describedby"]')).toHaveAttribute('href', '/llms.txt');
  expect((await request.get('/sitemap-index.xml')).ok()).toBe(true);

  await page.goto('/404.html');
  await expect(page.locator('h1')).toContainText('This page isn’t here');
  await expect(page.getByText('Esta página não está aqui')).toHaveCount(0);

  await page.goto('/pt/404/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt');
  await expect(page.locator('h1')).toContainText('Esta página não está aqui');
  await expect(page.getByText('This page isn’t here')).toHaveCount(0);
});
