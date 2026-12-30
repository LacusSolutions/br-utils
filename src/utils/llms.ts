import { getCollection } from 'astro:content';

import {
  DOCS_REPO,
  type Lang,
  LANGUAGES,
  ORG,
  PACKAGE_INFO,
  PACKAGE_KEYS,
  readmeUrl,
} from '../data/site';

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

const CONTAINER_TAGS = ['Aside', 'CardGrid', 'Steps', 'TabItem', 'Tabs'];
const TIER_ORDER = ['aggregator', 'isolated', 'internal'] as const;

const sortKey = (doc: LlmDoc): number => {
  const index = ORDER.indexOf(doc.slug);

  return index === -1 ? ORDER.length : index;
};

const byOrder = (a: LlmDoc, b: LlmDoc): number =>
  sortKey(a) - sortKey(b) || a.slug.localeCompare(b.slug);

const oneLine = (text: string): string => text.replace(/\s+/g, ' ').trim();

const absoluteUrl = (path: string): string => new URL(path, SITE_URL).href;

const parseAttrs = (tag: string): Record<string, string> => {
  const attrs: Record<string, string> = {};

  for (const match of tag.matchAll(/([a-z-]+)="([^"]*)"/gi)) {
    attrs[match[1]] = match[2];
  }

  return attrs;
};

const packageTable = (slug: string, lang: Lang): string => {
  const language = LANGUAGES.find((item) => item.slug === slug);

  if (!language) {
    return '';
  }

  const keys = [...PACKAGE_KEYS].sort(
    (a, b) => TIER_ORDER.indexOf(PACKAGE_INFO[a].tier) - TIER_ORDER.indexOf(PACKAGE_INFO[b].tier),
  );
  const headers =
    lang === 'en'
      ? ['Package', 'Type', 'Description', 'README']
      : ['Pacote', 'Tipo', 'Descrição', 'README'];
  const lines = [
    `| ${headers.join(' | ')} |`,
    '| --- | --- | --- | --- |',
    ...keys.map((key) => {
      const info = PACKAGE_INFO[key];
      const name = language.names[key];

      const description = lang === 'en' ? info.en : info.pt;

      return `| [\`${name}\`](${language.packageUrl(name)}) | ${info.tier} | ${description} | [GitHub](${readmeUrl(language, key)}) |`;
    }),
  ];

  return lines.join('\n');
};

const nameMatrix = (): string => {
  const versions = ['Name', ...LANGUAGES.map((language) => language.name.split(' /')[0])];
  const lines = [
    `| ${versions.join(' | ')} |`,
    `| ${versions.map(() => '---').join(' | ')} |`,
    ...[...PACKAGE_KEYS].reverse().map((key) => {
      const names = LANGUAGES.map(
        (language) => `[\`${language.names[key]}\`](${language.packageUrl(language.names[key])})`,
      );

      return `| ${[key, ...names].join(' | ')} |`;
    }),
  ];

  return lines.join('\n');
};

const dependencyGraph = (lang: Lang): string => {
  const labels =
    lang === 'en'
      ? {
          agg: 'Umbrella aggregator',
          domain: 'Domain aggregators',
          iso: 'Isolated: one job each',
          dv: 'Isolated: check digits',
          internal: 'Shared internals',
        }
      : {
          agg: 'Agregador geral',
          domain: 'Agregadores por domínio',
          iso: 'Isolados: uma tarefa cada',
          dv: 'Isolados: dígitos verificadores',
          internal: 'Internos compartilhados',
        };
  const rows: Array<[string, string[]]> = [
    [labels.agg, ['br-utils']],
    [labels.domain, ['cpf-utils', 'cnpj-utils']],
    [labels.iso, ['cpf-fmt', 'cpf-gen', 'cpf-val', 'cnpj-fmt', 'cnpj-gen', 'cnpj-val']],
    [labels.dv, ['cpf-dv', 'cnpj-dv']],
    [labels.internal, ['commons']],
  ];

  return rows
    .map(([label, items]) => `- **${label}:** ${items.map((item) => `\`${item}\``).join(', ')}`)
    .join('\n');
};

const replaceInlineComponents = (line: string, lang: Lang, url: string): string => {
  const visual = (show: string): string =>
    lang === 'en'
      ? `_Visual specimen (${show}) available at ${url}._`
      : `_Amostra visual (${show}) disponível em ${url}._`;
  const playground = (kind: string): string =>
    lang === 'en'
      ? `[Interactive ${kind.toUpperCase()} playground](${url})`
      : `[Playground interativo de ${kind.toUpperCase()}](${url})`;

  return line
    .replace(
      /<LinkButton\b([^>]*)>([\s\S]*?)<\/LinkButton>/g,
      (_, rawAttrs: string, text: string) => {
        const href = parseAttrs(rawAttrs).href;

        return href ? `[${text.trim()}](${absoluteUrl(href)})` : text.trim();
      },
    )
    .replace(/<LinkCard\b([^>]*)\/>/g, (_, rawAttrs: string) => {
      const attrs = parseAttrs(rawAttrs);
      const title = attrs.title ?? '';
      const description = attrs.description ? `: ${attrs.description}` : '';

      return attrs.href
        ? `- [${title}](${absoluteUrl(attrs.href)})${description}`
        : `- ${title}${description}`;
    })
    .replace(/<PackageTable\b([^>]*)\/>/g, (_, rawAttrs: string) =>
      packageTable(parseAttrs(rawAttrs).lang ?? '', lang),
    )
    .replace(/<NameMatrix\s*\/>/g, () => nameMatrix())
    .replace(/<DependencyGraph\s*\/>/g, () => dependencyGraph(lang))
    .replace(/<DesignTokens\b([^>]*)\/>/g, (_, rawAttrs: string) =>
      visual(parseAttrs(rawAttrs).show ?? 'tokens'),
    )
    .replace(/<Playground\b([^>]*)\/>/g, (_, rawAttrs: string) =>
      playground(parseAttrs(rawAttrs).kind ?? 'cpf'),
    )
    .replace(/<\/?[A-Z][A-Za-z0-9]*(?:\s[^>]*)?\/?>/g, '');
};

const normalizeBody = (body: string, lang: Lang, url: string): string => {
  const lines: string[] = [];
  const indentStack: number[] = [];
  let inFence = false;
  let fenceMarker = '';
  let fenceIndent = 0;

  const push = (text: string): void => {
    lines.push(...text.split('\n'));
  };

  for (const rawLine of body.split(/\r?\n/)) {
    const rawIndent = rawLine.match(/^ */)![0].length;

    if (inFence) {
      const trimmed = rawLine.trim();

      if (trimmed.startsWith(fenceMarker)) {
        lines.push(fenceMarker);
        inFence = false;
      } else {
        push(rawLine.slice(Math.min(fenceIndent, rawIndent)));
      }

      continue;
    }

    const baseIndent = indentStack.at(-1) ?? 0;
    const removed = Math.min(baseIndent, rawIndent);
    const local = rawLine.slice(removed);
    const trimmed = local.trim();

    const closing = trimmed.match(/^<\/([A-Z0-9]+)>/i);

    if (closing && CONTAINER_TAGS.includes(closing[1])) {
      indentStack.pop();
      continue;
    }

    const opening = trimmed.match(/^<([A-Z0-9]+)\b[^>]*>/i);

    if (opening && CONTAINER_TAGS.includes(opening[1]) && !trimmed.includes(`</${opening[1]}>`)) {
      const attrs = parseAttrs(opening[0]);

      indentStack.push(rawIndent + 2);

      if (opening[1] === 'TabItem' && attrs.label) {
        push(`${lines.at(-1)?.trim() ? '\n' : ''}**${attrs.label}**\n`);
      } else if (opening[1] === 'Aside' && attrs.title) {
        push(`${lines.at(-1)?.trim() ? '\n' : ''}**${attrs.title}**\n`);
      }

      continue;
    }

    const fence = /^(`{3,}|~{3,})/.exec(trimmed);

    if (fence) {
      fenceMarker = fence[1];
      lines.push(`${fenceMarker}${trimmed.slice(fenceMarker.length).trimEnd()}`);
      inFence = true;
      fenceIndent = rawIndent;
      continue;
    }

    if (/^\s*(?:import|export)\s/.test(local)) {
      continue;
    }

    const transformed = replaceInlineComponents(local, lang, url);

    if (transformed.trim() === '' && local.trim() !== '') {
      continue;
    }

    push(transformed);
  }

  return lines
    .join('\n')
    .replace(
      /\]\((\/[^)\s]+)(\s+"[^"]*")?\)/g,
      (_, path: string, title = '') => `](${absoluteUrl(path)}${title})`,
    )
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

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
    const url = new URL(`/${lang}/${slug}/`, SITE_URL).href;

    docs.push({
      body: normalizeBody(entry.body ?? '', lang, url),
      description: oneLine(data.description ?? ''),
      lang,
      slug,
      title: oneLine(data.title ?? slug),
      url,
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
