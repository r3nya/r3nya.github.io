import { middleware } from 'astro:i18n';
import { defineMiddleware } from 'astro:middleware';
import { isDefaultLocaleAlias } from './i18n/config';

const routeLocale = middleware({
  prefixDefaultLocale: false,
  redirectToDefaultLocale: false,
  fallbackType: 'redirect',
});

export const onRequest = defineMiddleware((context, next) => {
  if (isDefaultLocaleAlias(context.url.pathname)) return next();
  return routeLocale(context, next);
});
