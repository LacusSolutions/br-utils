export const ORG = 'https://github.com/LacusSolutions';
export const DOCS_REPO = `${ORG}/br-utils`;
export const SITE_PUBLISHED = '2026-12-29';

export type Lang = 'en' | 'pt-br';
export const LOCALES: Lang[] = ['pt-br', 'en'];

/**
 * The 12 packages every language ships, in dependency order. Keys are the JS
 * folder names.
 */
export const PACKAGE_KEYS = [
  'commons',
  'cpf-dv',
  'cpf-fmt',
  'cpf-gen',
  'cpf-val',
  'cpf-utils',
  'cnpj-dv',
  'cnpj-fmt',
  'cnpj-gen',
  'cnpj-val',
  'cnpj-utils',
  'br-utils',
] as const;
export type PackageKey = (typeof PACKAGE_KEYS)[number];

export type Registry = 'npm' | 'packagist' | 'pypi' | 'rubygems';

export interface Language {
  color: string;
  icon: string;
  name: string;
  /**
   * Published name per package key.
   */
  names: Record<PackageKey, string>;
  packageUrl: (name: string) => string;
  registry: Registry;
  registryLabel: string;
  repo: string;
  slug: 'js' | 'php' | 'python' | 'ruby';
}

const same = (
  map: Partial<Record<PackageKey, string>> = {},
  prefix = '',
): Record<PackageKey, string> =>
  Object.fromEntries(PACKAGE_KEYS.map((k) => [k, map[k] ?? `${prefix}${k}`])) as Record<
    PackageKey,
    string
  >;

export const LANGUAGES: Language[] = [
  {
    slug: 'js',
    name: 'JavaScript / TypeScript',
    icon: '/img/languages/typescript.svg',
    color: '#3178c6',
    repo: `${ORG}/br-utils-js`,
    registry: 'npm',
    registryLabel: 'npm',
    names: same(
      {
        'commons': '@lacussoft/br-utils-commons',
        'cpf-utils': 'cpf-utils',
        'cnpj-utils': 'cnpj-utils',
        'br-utils': 'br-utils',
      },
      '@lacussoft/',
    ),
    packageUrl: (n) => `https://www.npmjs.com/package/${n}`,
  },
  {
    slug: 'php',
    name: 'PHP',
    icon: '/img/languages/php.svg',
    color: '#777bb4',
    repo: `${ORG}/br-utils-php`,
    registry: 'packagist',
    registryLabel: 'Packagist',
    names: same({ commons: 'lacus/br-utils-commons' }, 'lacus/'),
    packageUrl: (n) => `https://packagist.org/packages/${n}`,
  },
  {
    slug: 'python',
    name: 'Python',
    icon: '/img/languages/python.svg',
    color: '#3776ab',
    repo: `${ORG}/br-utils-py`,
    registry: 'pypi',
    registryLabel: 'PyPI',
    names: same({ 'commons': 'br-utils-commons', 'br-utils': 'br-utilities' }),
    packageUrl: (n) => `https://pypi.org/project/${n}/`,
  },
  {
    slug: 'ruby',
    name: 'Ruby',
    icon: '/img/languages/ruby.svg',
    color: '#cc342d',
    repo: `${ORG}/br-utils-ruby`,
    registry: 'rubygems',
    registryLabel: 'RubyGems',
    names: same({
      'commons': 'br-utils-commons',
      'cpf-utils': 'cpf-utilities',
      'cnpj-utils': 'cnpj-utilities',
      'br-utils': 'br-utilities',
    }),
    packageUrl: (n) => `https://rubygems.org/gems/${n}`,
  },
];

export const PLANNED_LANGUAGES = [
  { name: 'Java / Kotlin', icon: '/img/languages/java.svg', color: '#e76f00' },
  { name: 'Go', icon: '/img/languages/go.svg', color: '#00add8' },
  { name: 'Rust', icon: '/img/languages/rust.svg', color: '#dea584' },
];

/**
 * Same-slug link in the given locale.
 */
export const href = (lang: Lang, path = ''): string => `${`/${lang}/${path}`.replace(/\/+$/, '')}/`;

export type Tier = 'aggregator' | 'internal' | 'isolated';
export const PACKAGE_INFO: Record<PackageKey, { en: string; pt: string; tier: Tier }> = {
  'commons': {
    tier: 'internal',
    en: 'Shared internals for BR Utils packages (sequences, type descriptions, escaping).',
    pt: 'Utilitários internos compartilhados entre os pacotes BR Utils (sequências, descrição de tipos, escape).',
  },
  'cpf-dv': {
    tier: 'isolated',
    en: 'Calculates CPF check digits.',
    pt: 'Calcula os dígitos verificadores do CPF.',
  },
  'cpf-fmt': { tier: 'isolated', en: 'Formats and masks CPF.', pt: 'Formata e mascara CPF.' },
  'cpf-gen': {
    tier: 'isolated',
    en: 'Generates valid CPF for tests.',
    pt: 'Gera CPF válido para testes.',
  },
  'cpf-val': { tier: 'isolated', en: 'Validates CPF.', pt: 'Valida CPF.' },
  'cpf-utils': {
    tier: 'aggregator',
    en: 'Everything CPF in one package.',
    pt: 'Tudo de CPF em um só pacote.',
  },
  'cnpj-dv': {
    tier: 'isolated',
    en: 'Calculates CNPJ check digits (numeric and alphanumeric).',
    pt: 'Calcula os dígitos verificadores do CNPJ (numérico e alfanumérico).',
  },
  'cnpj-fmt': { tier: 'isolated', en: 'Formats and masks CNPJ.', pt: 'Formata e mascara CNPJ.' },
  'cnpj-gen': {
    tier: 'isolated',
    en: 'Generates valid CNPJ for tests.',
    pt: 'Gera CNPJ válido para testes.',
  },
  'cnpj-val': { tier: 'isolated', en: 'Validates CNPJ.', pt: 'Valida CNPJ.' },
  'cnpj-utils': {
    tier: 'aggregator',
    en: 'Everything CNPJ in one package.',
    pt: 'Tudo de CNPJ em um só pacote.',
  },
  'br-utils': {
    tier: 'aggregator',
    en: 'CPF + CNPJ (and future data types) in one entry point.',
    pt: 'CPF + CNPJ (e futuros tipos de dados) em um único ponto de entrada.',
  },
};

/**
 * Repo folder of a package. The foundation package lives in `commons` in every
 * language; Python/Ruby folders otherwise follow their published names.
 */
export const packageFolder = (lang: Language, key: PackageKey): string =>
  key === 'commons'
    ? 'commons'
    : lang.registry === 'npm' || lang.registry === 'packagist'
      ? key
      : lang.names[key];
// READMEs link to their pt-BR twin at the top; not every package has one, so always link the main file.
export const readmeUrl = (lang: Language, key: PackageKey): string =>
  `${lang.repo}/blob/main/packages/${packageFolder(lang, key)}/README.md`;
