import { getCollection } from 'astro:content';

import { DOCS_REPO, type Lang, LANGUAGES, ORG, PACKAGE_KEYS } from '../data/site';

export const SITE_URL = 'https://brutils.lacus.solutions';

export interface LlmDoc {
  body: string;
  description: string;
  lang: Lang;
  slug: string;
  title: string;
  url: string;
}

const ORDER = [
  'docs',
  'docs/installation',
  'docs/packages',
  'docs/faq',
  'docs/js',
  'docs/php',
  'docs/python',
  'docs/ruby',
  'docs/playground/cpf',
  'docs/playground/cnpj',
  'docs/concepts/cpf',
  'docs/concepts/cnpj',
  'docs/concepts/errors',
  'docs/roadmap',
  'docs/contributing',
  'docs/design-system',
  'docs/license',
];

const SUMMARY =
  'BR Utils is an open-source family of MIT-licensed libraries for Brazilian data (CPF, CNPJ and more) with one consistent API in JavaScript, TypeScript, PHP, Python and Ruby. Each library formats, validates, generates and computes check digits.';

const sortKey = (doc: LlmDoc): number => {
  const index = ORDER.indexOf(doc.slug);

  return index === -1 ? ORDER.length : index;
};

const byOrder = (a: LlmDoc, b: LlmDoc): number =>
  sortKey(a) - sortKey(b) || a.slug.localeCompare(b.slug);

const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim();

const stripMdx = (body: string): string =>
  body
    .replace(/^(?:import|export)\s.*$/gm, '')
    .replace(/\]\((\/[^)\s]*)\)/g, `](${SITE_URL}$1)`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export async function loadLlmDocs(): Promise<LlmDoc[]> {
  const entries = await getCollection('docs');

  const docs: LlmDoc[] = [];

  for (const entry of entries) {
    const data = entry.data as { description?: string; draft?: boolean; title?: string };

    if (data.draft) {
      continue;
    }

    const lang: Lang = entry.id.startsWith('en/') ? 'en' : 'pt-br';
    const prefix = lang === 'en' ? 'en/' : 'pt-br/';
    const rawSlug = entry.id.startsWith(prefix) ? entry.id.slice(prefix.length) : entry.id;
    const slug = rawSlug.replace(/\/index$/, '');

    docs.push({
      body: stripMdx(entry.body ?? ''),
      description: oneLine(data.description ?? ''),
      lang,
      slug,
      title: oneLine(data.title ?? slug),
      url: new URL(`/${lang}/${slug}/`, SITE_URL).href,
    });
  }

  return docs.sort((a, b) => a.lang.localeCompare(b.lang) || byOrder(a, b));
}

export function buildLlmsIndex(docs: LlmDoc[]): string {
  const en = docs.filter((doc) => doc.lang === 'en').sort(byOrder);
  const pt = docs.filter((doc) => doc.lang === 'pt-br').sort(byOrder);

  const lines: string[] = [
    '# BR Utils',
    '',
    `> ${SUMMARY}`,
    '',
    `Documentation is available in Portuguese (pt-BR, default) and English (en). Canonical site: ${SITE_URL}/`,
    '',
    '## Documentation — English',
    '',
    ...en.map((doc) => `- [${doc.title}](${doc.url}): ${doc.description}`),
    '',
    '## Documentação — Português (pt-BR)',
    '',
    ...pt.map((doc) => `- [${doc.title}](${doc.url}): ${doc.description}`),
    '',
    '## Language packages',
    '',
    ...LANGUAGES.map(
      (lang) =>
        `- [${lang.name}](${lang.repo}) (${lang.registryLabel}): ${PACKAGE_KEYS.map((key) => lang.names[key]).join(', ')}`,
    ),
    '',
    '## Optional',
    '',
    `- [Full documentation in Markdown](${SITE_URL}/llms-full.txt): complete text of every documentation page in both locales`,
    `- [Sitemap](${SITE_URL}/sitemap-index.xml)`,
    `- [Repository](${DOCS_REPO})`,
    `- [AGENTS.md](${DOCS_REPO}/blob/main/AGENTS.md): repository guide for AI agents (tooling, conventions, hooks)`,
    `- [Lacus Solutions organization](${ORG})`,
    '',
  ];

  return lines.join('\n');
}

export function buildLlmsFull(docs: LlmDoc[]): string {
  const sections: string[] = [
    '# BR Utils — Full documentation',
    '',
    `> ${SUMMARY}`,
    '',
    `Canonical site: ${SITE_URL}/ · Index: ${SITE_URL}/llms.txt`,
    '',
  ];

  for (const lang of ['en', 'pt-br'] as const) {
    const langDocs = docs.filter((doc) => doc.lang === lang).sort(byOrder);

    sections.push(`# ${lang === 'en' ? 'English' : 'Português (pt-BR)'}`, '');

    for (const doc of langDocs) {
      sections.push(
        `## ${doc.title}`,
        '',
        `URL: ${doc.url}`,
        '',
        doc.description ? `${doc.description}` : '',
        '',
        doc.body,
        '',
        '---',
        '',
      );
    }
  }

  return sections.join('\n').replace(/\n{3,}/g, '\n\n');
}
