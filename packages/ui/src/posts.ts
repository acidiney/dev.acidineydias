export type PostLanguage = 'en' | 'pt';

export interface PostImageVariant {
  src: string;
  width: number;
}

export interface PostImage {
  src: string;
  width: number;
  height: number;
  variants?: PostImageVariant[];
}

export interface Post {
  title: string;
  summary: string;
  date: string;
  url: string;
  tags: string[];
  image?: PostImage;
}

export interface PostFeed {
  version: 1;
  language: PostLanguage;
  posts: Post[];
}

export const postFeedPath = (language: PostLanguage) => `/${language}/posts.json`;

export const createPostFeed = (language: PostLanguage, posts: Post[]): PostFeed => ({
  version: 1,
  language,
  posts: [...posts].sort((first, second) => Date.parse(second.date) - Date.parse(first.date)),
});

const isPost = (value: unknown): value is Post => {
  if (typeof value !== 'object' || value === null) return false;
  const post = value as Record<string, unknown>;
  return (
    typeof post.title === 'string' &&
    typeof post.summary === 'string' &&
    typeof post.url === 'string' &&
    typeof post.date === 'string' &&
    !Number.isNaN(Date.parse(post.date))
  );
};

interface LoadPostsOptions {
  blogOrigin: string;
  language: PostLanguage;
  limit?: number;
  timeoutMs?: number;
}

export async function loadPosts({ blogOrigin, language, limit = 3, timeoutMs = 4000 }: LoadPostsOptions): Promise<Post[]> {
  const feedUrl = new URL(postFeedPath(language), blogOrigin);
  try {
    const response = await fetch(feedUrl, { signal: AbortSignal.timeout(timeoutMs) });
    if (!response.ok) return [];
    const feed = (await response.json()) as Partial<PostFeed>;
    if (feed.version !== 1 || feed.language !== language || !Array.isArray(feed.posts)) return [];
    return feed.posts.filter(isPost).slice(0, limit);
  } catch {
    return [];
  }
}
