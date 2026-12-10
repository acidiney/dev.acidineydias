import { describe, expect, it } from 'vitest';
import { metaDescription, SEARCH_DESCRIPTION_LIMIT } from '../src/lib/content';

describe('metaDescription', () => {
  it('keeps a short description as it is, on one line', () => {
    expect(metaDescription('Notes on  software,\n work and money.')).toBe('Notes on software, work and money.');
  });

  it('cuts a long description at a word and marks the cut', () => {
    const summary = 'In this article, I reflect on my journey from 2019 until the end of 2025, when I realized I would never be 25 years old again. I share how I began to understand the true meaning of financial freedom.';
    const shortened = metaDescription(summary);
    expect(shortened.length).toBeLessThanOrEqual(SEARCH_DESCRIPTION_LIMIT);
    expect(shortened.endsWith('…')).toBe(true);
    expect(summary.startsWith(shortened.slice(0, -1))).toBe(true);
    expect(shortened.at(-2)).not.toBe(' ');
  });
});
