import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const OG_LOCALES: Record<string, string> = {
  'en': 'en_US',
  'pt-BR': 'pt_BR',
};

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const is404 = route.id === '404';

  if (is404) {
    route.head = route.head.filter(({ tag, attrs }) => {
      if (tag === 'link' && attrs?.rel === 'canonical') return false;

      if (tag === 'link' && attrs?.rel === 'alternate' && attrs?.hreflang) return false;

      if (tag === 'meta' && (attrs?.property === 'og:url' || attrs?.property === 'og:type')) {
        return false;
      }

      return true;
    });

    return;
  }

  const isHome = /^\/(?:pt-br|en)\/?$/.test(context.url.pathname);
  let locale: string | undefined;

  route.head = route.head.map((entry) => {
    if (entry.tag !== 'meta' || !entry.attrs) return entry;

    const property = typeof entry.attrs.property === 'string' ? entry.attrs.property : undefined;
    const content = typeof entry.attrs.content === 'string' ? entry.attrs.content : undefined;

    if (property === 'og:locale' && content && OG_LOCALES[content]) {
      locale = content;

      return { ...entry, attrs: { ...entry.attrs, content: OG_LOCALES[content] } };
    }

    if (property === 'og:type' && isHome) {
      return { ...entry, attrs: { ...entry.attrs, content: 'website' } };
    }

    return entry;
  });

  if (locale) {
    const alternate = locale === 'en' ? 'pt_BR' : 'en_US';

    route.head.push({
      tag: 'meta',
      attrs: { property: 'og:locale:alternate', content: alternate },
    });
  }
});
