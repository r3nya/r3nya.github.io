export const locales = ['en', 'ru', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isDefaultLocaleAlias(pathname: string): boolean {
  return pathname === `/${defaultLocale}/` || pathname === `/${defaultLocale}`;
}
