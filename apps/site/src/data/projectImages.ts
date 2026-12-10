import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const projectImageFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/**/*.{webp,png,jpg}', { eager: true });

export const projectImage = (file: string): ImageMetadata => {
  const image = projectImageFiles[`../assets/projects/${file}`];
  if (!image) throw new Error(`Missing project image: ${file}`);
  return image.default;
};

export const screenWidths = [480, 640, 720, 960, 1280, 1440];
export const screenFormats = ['avif'] as const;
export const screenFallbackFormat = 'webp';

export const screenPreload = async (file: string, sizes: string) => {
  const image = await getImage({ src: projectImage(file), widths: screenWidths, format: screenFormats[0], sizes });
  return { href: image.src, srcset: image.srcSet.attribute, sizes, type: `image/${screenFormats[0]}` };
};
