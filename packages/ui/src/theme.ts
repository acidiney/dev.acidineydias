export const themeColors = {
  light: '#f0f0f0',
  dark: '#212121',
} as const;

export type Theme = keyof typeof themeColors;
