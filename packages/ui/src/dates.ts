export type DateLanguage = 'en' | 'pt';

const monthNames = {
  en: new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }),
  pt: new Intl.DateTimeFormat('pt-PT', { month: 'short', timeZone: 'UTC' }),
} as const;

export function shortDate(date: Date, language: DateLanguage): string {
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = monthNames[language].format(date).replace(/\.$/, '');
  return `${day} ${month} ${date.getUTCFullYear()}`;
}
