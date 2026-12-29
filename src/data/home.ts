import { type Lang } from './site';

export type RoadmapStatus = 'done' | 'exploring' | 'next';
export interface RoadmapItem {
  hint: Record<Lang, string>;
  id: string;
  name: Record<Lang, string>;
  status: RoadmapStatus;
}

const i = (
  id: string,
  status: RoadmapStatus,
  en: string,
  pt: string,
  hintEn: string,
  hintPt: string,
): RoadmapItem => ({
  id,
  status,
  name: { en, 'pt-br': pt },
  hint: { 'en': hintEn, 'pt-br': hintPt },
});

export const ROADMAP: RoadmapItem[] = [
  i('cpf', 'done', 'CPF', 'CPF', 'Individual taxpayer ID', 'Cadastro de Pessoa Física'),
  i(
    'cnpj',
    'done',
    'CNPJ',
    'CNPJ',
    'Business tax ID, numeric',
    'Cadastro Nacional da Pessoa Jurídica',
  ),
  i(
    'cnpj-alpha',
    'done',
    'Alphanumeric CNPJ',
    'CNPJ alfanumérico',
    'New 2026 format',
    'Novo formato de 2026',
  ),
  i('cep', 'next', 'CEP', 'CEP', 'Postal code', 'Código de Endereçamento Postal'),
  i(
    'pis',
    'next',
    'PIS / PASEP / NIT',
    'PIS / PASEP / NIT',
    'Social security number',
    'Número de inscrição social',
  ),
  i(
    'titulo',
    'next',
    'Voter ID',
    'Título de Eleitor',
    'Título de Eleitor',
    'Com dígitos verificadores',
  ),
  i('cnh', 'next', 'CNH', 'CNH', "Driver's license", 'Carteira Nacional de Habilitação'),
  i('renavam', 'next', 'RENAVAM', 'RENAVAM', 'Vehicle registry', 'Registro de veículos'),
  i(
    'placa',
    'next',
    'License plate',
    'Placa de veículo',
    'Legacy and Mercosul',
    'Padrão antigo e Mercosul',
  ),
  i(
    'pix',
    'exploring',
    'PIX key',
    'Chave PIX',
    'Detect & validate key type',
    'Detecta e valida o tipo de chave',
  ),
  i(
    'boleto',
    'exploring',
    'Boleto',
    'Boleto',
    'Typeable line & barcode',
    'Linha digitável e código de barras',
  ),
  i(
    'ie',
    'exploring',
    'State registration',
    'Inscrição Estadual',
    '27 state-specific rules',
    '27 regras estaduais',
  ),
  i('rg', 'exploring', 'RG', 'RG', 'State-issued ID (varies by UF)', 'Varia por UF'),
  i('cns', 'exploring', 'CNS', 'CNS', 'National health card', 'Cartão Nacional de Saúde'),
  i(
    'phone',
    'exploring',
    'Phone numbers',
    'Telefones',
    'DDD + mobile/landline',
    'DDD + celular/fixo',
  ),
];

const strings = {
  'en': {
    metaTitle: 'BR Utils — Brazilian data utilities for every language',
    metaDescription:
      'Format, generate and validate CPF and CNPJ (including the new alphanumeric CNPJ) with one consistent API in JavaScript, TypeScript, PHP, Python and Ruby.',
    badge: 'Alphanumeric CNPJ (2026) ready',
    titleA: 'Brazilian data,',
    titleB: 'done right.',
    subtitle:
      'Format, generate and validate CPF and CNPJ with one consistent API, across JavaScript, PHP, Python and Ruby. Tiny, typed, tested, MIT.',
    ctaStart: 'Get started',
    ctaPlay: 'Try the playground',
    copy: 'Copy',
    copied: 'Copied!',
    demoTitle: 'live · running br-utils in your browser',
    demoValid: 'valid',
    statsEyebrow: 'By the numbers',
    statPackages: 'packages published',
    statLanguages: 'languages live',
    statDownloads: 'downloads last month',
    statStars: 'GitHub stars',
    statsNote: 'Live from npm, Packagist, PyPI, RubyGems and GitHub at build time.',
    featEyebrow: 'What it does',
    featTitle: 'Four verbs. Every edge case.',
    features: [
      {
        k: 'format',
        t: 'Format',
        d: 'Punctuate, mask sensitive digits, escape HTML or URL-encode in one call.',
      },
      {
        k: 'validate',
        t: 'Validate',
        d: 'Strict check-digit validation for formatted or raw input. Never throws on bad data.',
      },
      {
        k: 'generate',
        t: 'Generate',
        d: 'Valid test data on demand: with prefix, formatted, numeric or alphanumeric.',
      },
      {
        k: 'dv',
        t: 'Check digits',
        d: 'Compute the verifier digits yourself with the low-level dv packages.',
      },
    ],
    parityEyebrow: 'Parity is the product',
    parityTitle: 'Learn it once. Use it everywhere.',
    parityText:
      'Same packages, same options, same behavior in every language. Switch stacks without relearning a thing.',
    langEyebrow: 'Languages',
    langTitle: 'Pick your stack',
    langDocs: 'Docs',
    langLatest: 'latest',
    langDownloads: 'downloads/mo',
    langTotal: 'downloads',
    langSoon: 'Planned',
    langSoonText: 'Want to help bring BR Utils to one of these? Contributions are welcome.',
    roadEyebrow: 'Roadmap',
    roadTitle: 'More Brazilian data types are on the way',
    roadDone: 'Available',
    roadNext: 'Up next',
    roadExploring: 'Exploring',
    roadMore: 'See the full roadmap',
    ctaTitle: 'Built in the open, for the community.',
    ctaText:
      'Star the repos, report a bug, suggest a data type or send a pull request. Every contribution counts.',
    ctaContribute: 'How to contribute',
    ctaIssue: 'Report an issue',
  },
  'pt-br': {
    metaTitle: 'BR Utils — Utilitários para dados brasileiros em qualquer linguagem',
    metaDescription:
      'Formate, gere e valide CPF e CNPJ (incluindo o novo CNPJ alfanumérico) com uma API consistente em JavaScript, TypeScript, PHP, Python e Ruby.',
    badge: 'Pronto para o CNPJ alfanumérico (2026)',
    titleA: 'Dados brasileiros,',
    titleB: 'do jeito certo.',
    subtitle:
      'Formate, gere e valide CPF e CNPJ com uma API consistente em JavaScript, PHP, Python e Ruby. Leve, tipado, testado e MIT.',
    ctaStart: 'Começar agora',
    ctaPlay: 'Abrir o playground',
    copy: 'Copiar',
    copied: 'Copiado!',
    demoTitle: 'ao vivo · br-utils rodando no seu navegador',
    demoValid: 'válido',
    statsEyebrow: 'Em números',
    statPackages: 'pacotes publicados',
    statLanguages: 'linguagens disponíveis',
    statDownloads: 'downloads no último mês',
    statStars: 'estrelas no GitHub',
    statsNote: 'Dados do npm, Packagist, PyPI, RubyGems e GitHub, coletados no build.',
    featEyebrow: 'O que faz',
    featTitle: 'Quatro verbos. Todos os casos de borda.',
    features: [
      {
        k: 'format',
        t: 'Formatar',
        d: 'Pontue, mascare dígitos sensíveis, escape HTML ou codifique para URL em uma chamada.',
      },
      {
        k: 'validate',
        t: 'Validar',
        d: 'Validação rigorosa dos dígitos verificadores, com ou sem máscara. Nunca lança erro por dado ruim.',
      },
      {
        k: 'generate',
        t: 'Gerar',
        d: 'Dados de teste válidos sob demanda: com prefixo, formatados, numéricos ou alfanuméricos.',
      },
      {
        k: 'dv',
        t: 'Dígitos verificadores',
        d: 'Calcule os dígitos verificadores você mesmo com os pacotes de baixo nível dv.',
      },
    ],
    parityEyebrow: 'Paridade é o produto',
    parityTitle: 'Aprenda uma vez. Use em qualquer lugar.',
    parityText:
      'Mesmos pacotes, mesmas opções e mesmo comportamento em todas as linguagens. Troque de stack sem reaprender nada.',
    langEyebrow: 'Linguagens',
    langTitle: 'Escolha sua stack',
    langDocs: 'Docs',
    langLatest: 'última',
    langDownloads: 'downloads/mês',
    langTotal: 'downloads',
    langSoon: 'Planejadas',
    langSoonText: 'Quer ajudar a levar o BR Utils para uma delas? Contribuições são bem-vindas.',
    roadEyebrow: 'Roadmap',
    roadTitle: 'Mais tipos de dados brasileiros a caminho',
    roadDone: 'Disponível',
    roadNext: 'Próximos',
    roadExploring: 'Em estudo',
    roadMore: 'Ver o roadmap completo',
    ctaTitle: 'Feito em código aberto, para a comunidade.',
    ctaText:
      'Dê uma estrela, reporte um bug, sugira um tipo de dado ou envie um pull request. Toda contribuição conta.',
    ctaContribute: 'Como contribuir',
    ctaIssue: 'Reportar um problema',
  },
} satisfies Record<Lang, unknown>;

export const homeStrings = (lang: Lang): (typeof strings)[Lang] => strings[lang];
