import { loadPosts } from '@acidiney/ui/posts';
import type { Lang } from '../i18n/ui';

export const blogOrigin = import.meta.env.BLOG_ORIGIN ?? 'https://blog.acidineydias.dev';

const postsByLanguage = new Map<Lang, ReturnType<typeof readPosts>>();

const onBlogOrigin = (address: string) => {
  const { pathname, search, hash } = new URL(address, blogOrigin);
  return new URL(`${pathname}${search}${hash}`, blogOrigin).href;
};

const readPosts = async (lang: Lang) => {
  const posts = await loadPosts({ blogOrigin, language: lang });
  return posts.map((post) => ({
    ...post,
    url: onBlogOrigin(post.url),
    image: post.image && {
      ...post.image,
      src: onBlogOrigin(post.image.src),
      srcset: post.image.variants?.map((variant) => `${onBlogOrigin(variant.src)} ${variant.width}w`).join(', '),
    },
  }));
};

export const latestPosts = (lang: Lang) => {
  if (!postsByLanguage.has(lang)) postsByLanguage.set(lang, readPosts(lang));
  return postsByLanguage.get(lang)!;
};
