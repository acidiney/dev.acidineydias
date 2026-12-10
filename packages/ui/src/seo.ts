export const SEARCH_DESCRIPTION_LIMIT = 155;
export function metaDescription(text: string, limit = SEARCH_DESCRIPTION_LIMIT): string {
  const singleLine = text.replace(/\s+/g, ' ').trim();
  if (singleLine.length <= limit) return singleLine;
  const cut = singleLine.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length).replace(/[\s,.;:–—-]+$/, '')}…`;
}
