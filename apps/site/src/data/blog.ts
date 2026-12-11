import { loadPosts } from '@acidiney/ui/posts';
import { langs, type Lang } from '../i18n/ui';

export const blogOrigin = import.meta.env.BLOG_ORIGIN ?? 'https://blog.acidineydias.dev';

const postsByLanguage = new Map<Lang, ReturnType<typeof readPosts>>();

const onBlogOrigin = (address: string) => {
  const { pathname, search, hash } = new URL(address, blogOrigin);
  return new URL(`${pathname}${search}${hash}`, blogOrigin).href;
};

const coverPath = (address: string) => `/blog-covers/${new URL(address, blogOrigin).pathname.split('/').pop()}`;

const readPosts = async (lang: Lang) => {
  const posts = await loadPosts({ blogOrigin, language: lang });
  return posts.map((post) => ({
    ...post,
    url: onBlogOrigin(post.url),
    image: post.image && {
      ...post.image,
      src: coverPath(post.image.src),
      srcset: post.image.variants?.map((variant) => `${coverPath(variant.src)} ${variant.width}w`).join(', '),
      files: [post.image.src, ...(post.image.variants?.map((variant) => variant.src) ?? [])].map((address) => ({
        path: coverPath(address),
        url: onBlogOrigin(address),
      })),
    },
  }));
};

export const latestPosts = (lang: Lang) => {
  if (!postsByLanguage.has(lang)) postsByLanguage.set(lang, readPosts(lang));
  return postsByLanguage.get(lang)!;
};

export const latestCovers = async () => (await Promise.all(langs.map(async (lang) => (await latestPosts(lang))[0]?.image?.files ?? []))).flat();
