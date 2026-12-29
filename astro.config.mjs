// @ts-check
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';

const SITE = 'https://brutils.lacus.solutions';
const REPO = 'https://github.com/LacusSolutions/br-utils';

/**
 * Sidebar group helper: English label + pt-BR translation.
 *
 * @param {string} label
 * @param {string} pt
 * @param {{ slug: string }[]} items
 */
const group = (label, pt, items) => ({ label, translations: { 'pt-BR': pt }, items });

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'BR Utils',
      description:
        'Format, generate and validate Brazilian data (CPF, CNPJ and more) in JavaScript, PHP, Python and Ruby.',
      logo: { src: './src/assets/logo.svg', alt: 'BR Utils' },
      favicon: '/favicon.ico',
      defaultLocale: 'pt-br',
      locales: {
        'pt-br': { label: 'Português', lang: 'pt-BR' },
        'en': { label: 'English', lang: 'en' },
      },
      social: [{ icon: 'github', label: 'GitHub', href: REPO }],
      editLink: { baseUrl: `${REPO}/edit/main/` },
      lastUpdated: true,
      routeMiddleware: './src/starlightRouteData.ts',
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/space-grotesk',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/tokens.css',
        './src/styles/starlight.css',
      ],
      expressiveCode: { themes: ['github-dark-default', 'github-light-default'] },
      components: {
        Head: './src/components/overrides/Head.astro',
        Footer: './src/components/overrides/Footer.astro',
        Hero: './src/components/overrides/Hero.astro',
      },
      head: [
        {
          tag: 'link',
          attrs: { rel: 'icon', type: 'image/svg+xml', href: '/img/logo-br-utils.svg' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'alternate',
            type: 'text/plain',
            href: '/llms.txt',
            title: 'LLM documentation index',
          },
        },
        { tag: 'meta', attrs: { property: 'og:image', content: `${SITE}/img/social-media.jpg` } },
        { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/jpeg' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1734' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '907' } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'BR Utils — Brazilian data utilities for every language',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${SITE}/img/social-media.jpg` } },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'BR Utils — Brazilian data utilities for every language',
          },
        },
        { tag: 'meta', attrs: { name: 'author', content: 'Lacus Solutions' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#009c3b' } },
      ],
      sidebar: [
        group('Start here', 'Comece aqui', [
          { slug: 'docs' },
          { slug: 'docs/installation' },
          { slug: 'docs/packages' },
          { slug: 'docs/faq' },
        ]),
        group('Languages', 'Linguagens', [
          { slug: 'docs/js' },
          { slug: 'docs/php' },
          { slug: 'docs/python' },
          { slug: 'docs/ruby' },
        ]),
        group('Playground', 'Playground', [
          { slug: 'docs/playground/cpf' },
          { slug: 'docs/playground/cnpj' },
        ]),
        group('Concepts', 'Conceitos', [
          { slug: 'docs/concepts/cpf' },
          { slug: 'docs/concepts/cnpj' },
          { slug: 'docs/concepts/errors' },
        ]),
        group('Project', 'Projeto', [
          { slug: 'docs/roadmap' },
          { slug: 'docs/contributing' },
          { slug: 'docs/design-system' },
          { slug: 'docs/license' },
        ]),
      ],
    }),
    sitemap({
      // "/" is a noindex language router; the localized home pages carry the hreflang cluster.
      filter: (page) => page !== `${SITE}/`,
      i18n: {
        defaultLocale: 'pt-br',
        locales: { 'pt-br': 'pt-BR', 'en': 'en' },
      },
    }),
  ],
});
