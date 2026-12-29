/**
 * Registry/GitHub stats, fetched once at build time (free, unauthenticated APIs).
 * Any failed call degrades to `null` so a flaky API never breaks the build.
 * shortcut: numbers refresh only on rebuild; add a scheduled Vercel deploy hook if fresher stats matter.
 */
import { LANGUAGES, PACKAGE_KEYS, type Language } from './site';

const fetchJson = async (url: string, tries = 3): Promise<any> => {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(10_000), headers: { accept: 'application/json' } });
      if (res.ok) return await res.json();
      if (res.status === 404) return null;
    } catch { /* retry */ }
    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }
  return null;
};
const memo = new Map<string, Promise<any>>();
/** Deduped by URL: several stats read the same registry document. */
const json = (url: string) => memo.get(url) ?? memo.set(url, fetchJson(url)).get(url)!;

const sum = (xs: (number | null)[]) => {
  const ok = xs.filter((x): x is number => typeof x === 'number');
  return ok.length ? ok.reduce((a, b) => a + b, 0) : null;
};

async function monthlyDownloads(lang: Language, name: string): Promise<number | null> {
  switch (lang.registry) {
    case 'npm':
      return (await json(`https://api.npmjs.org/downloads/point/last-month/${name}`))?.downloads ?? null;
    case 'packagist':
      return (await json(`https://packagist.org/packages/${name}.json`))?.package?.downloads?.monthly ?? null;
    case 'pypi':
      return (await json(`https://pypistats.org/api/packages/${name.replace('.', '-')}/recent`))?.data?.last_month ?? null;
    case 'rubygems':
      return null; // RubyGems exposes only all-time totals
  }
}

async function totalDownloads(lang: Language, name: string): Promise<number | null> {
  if (lang.registry === 'rubygems') return (await json(`https://rubygems.org/api/v1/gems/${name}.json`))?.downloads ?? null;
  if (lang.registry === 'packagist') return (await json(`https://packagist.org/packages/${name}.json`))?.package?.downloads?.total ?? null;
  return null;
}

async function latestVersion(lang: Language, name: string): Promise<string | null> {
  switch (lang.registry) {
    case 'npm':
      return (await json(`https://registry.npmjs.org/${name}/latest`))?.version ?? null;
    case 'packagist': // p2 lists tagged releases newest-first
      return (await json(`https://repo.packagist.org/p2/${name}.json`))?.packages?.[name]?.[0]?.version ?? null;
    case 'pypi':
      return (await json(`https://pypi.org/pypi/${name}/json`))?.info?.version ?? null;
    case 'rubygems':
      return (await json(`https://rubygems.org/api/v1/gems/${name}.json`))?.version ?? null;
  }
}

export interface LanguageStats {
  slug: Language['slug'];
  version: string | null;
  monthly: number | null;
  total: number | null;
  stars: number | null;
}

export interface SiteStats {
  packages: number;
  monthlyDownloads: number | null;
  stars: number | null;
  languages: LanguageStats[];
  fetchedAt: string;
}

async function load(): Promise<SiteStats> {
  const languages = await Promise.all(
    LANGUAGES.map(async (lang): Promise<LanguageStats> => {
      const names = PACKAGE_KEYS.map((k) => lang.names[k]);
      const [version, monthly, total, repo] = await Promise.all([
        latestVersion(lang, lang.names['br-utils']),
        Promise.all(names.map((n) => monthlyDownloads(lang, n))).then(sum),
        Promise.all(names.map((n) => totalDownloads(lang, n))).then(sum),
        json(`https://api.github.com/repos/${lang.repo.replace('https://github.com/', '')}`),
      ]);
      return { slug: lang.slug, version, monthly, total, stars: repo?.stargazers_count ?? null };
    }),
  );
  return {
    packages: LANGUAGES.length * PACKAGE_KEYS.length,
    monthlyDownloads: sum(languages.map((l) => l.monthly)),
    stars: sum(languages.map((l) => l.stars)),
    languages,
    fetchedAt: new Date().toISOString(),
  };
}

let cached: Promise<SiteStats> | undefined;
/** Shared across both locale builds so each API is hit once. */
export const getStats = () => (cached ??= load());
