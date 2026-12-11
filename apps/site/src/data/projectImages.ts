import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { resolve } from 'node:path';
import sharp from 'sharp';

const projectImageFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/**/*.{webp,png,jpg}', { eager: true });

export const projectImage = (file: string): ImageMetadata => {
  const image = projectImageFiles[`../assets/projects/${file}`];
  if (!image) throw new Error(`Missing project image: ${file}`);
  return image.default;
};

export const screenWidths = [480, 640, 800, 960, 1120, 1280, 1440];
export const phoneWidths = [240, 320, 400, 600];
export const screenFormats = ['avif'] as const;
export const screenFallbackFormat = 'webp';

const highDensity = '(min-resolution: 2.5dppx)';

export const atMostDoubleDensity = (sizes: string) => {
  const entries = sizes.split(',').map((entry) => entry.trim());
  const capped = entries.map((entry) => {
    const condition = entry.match(/^(\(.*\))\s+(\S+)$/);
    return condition ? `${highDensity} and ${condition[1]} calc(${condition[2]} * 2 / 3)` : `${highDensity} calc(${entry} * 2 / 3)`;
  });
  return [...capped, ...entries].join(', ');
};

const placeholders = new Map<string, Promise<string>>();

const makePlaceholder = async (file: string) => {
  const image = await sharp(resolve('src/assets/projects', file)).resize({ width: 24 }).webp({ quality: 40 }).toBuffer();
  return `url(data:image/webp;base64,${image.toString('base64')}) center / cover no-repeat`;
};

export const placeholder = (file: string) => {
  if (!placeholders.has(file)) placeholders.set(file, makePlaceholder(file));
  return placeholders.get(file)!;
};

export const screenPreload = async (file: string, sizes: string) => {
  const cappedSizes = atMostDoubleDensity(sizes);
  const image = await getImage({ src: projectImage(file), widths: screenWidths, format: screenFormats[0], sizes: cappedSizes });
  return { href: image.src, srcset: image.srcSet.attribute, sizes: cappedSizes, type: `image/${screenFormats[0]}` };
};
