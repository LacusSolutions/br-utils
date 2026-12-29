/**
 * Registry/GitHub stats, fetched once at build time (free, unauthenticated
 * APIs). Any failed call degrades to `null` so a flaky API never breaks the
 * build. shortcut: numbers refresh only on rebuild; add a scheduled Vercel
 * deploy hook if fresher stats matter.
 */
import { type Language, LANGUAGES, PACKAGE_KEYS } from './site';

interface DownloadsPayload {
  downloads?: number;
}

interface GithubRepoPayload {
  stargazers_count?: number;
}

interface NpmLatestPayload {
  version?: string;
}

interface PackagistPayload {
  package?: {
    downloads?: {
      monthly?: number;
      total?: number;
    };
  };
}

interface PackagistReleasesPayload {
  packages?: Record<string, Array<{ version?: string }>>;
}

interface PypiPackagePayload {
  info?: {
    version?: string;
  };
}

interface PypiStatsPayload {
  data?: {
    last_month?: number;
  };
}

interface RubygemsPayload {
  downloads?: number;
  version?: string;
}

const fetchJson = async <T>(url: string, tries = 3): Promise<null | T> => {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(10_000),
        headers: { accept: 'application/json' },
      });

      if (res.ok) return (await res.json()) as T;

      if (res.status === 404) return null;
    } catch {
      /* retry */
    }

    await new Promise((r) => setTimeout(r, 800 * (i + 1)));
  }

  return null;
};
const memo = new Map<string, Promise<unknown>>();
/**
 * Deduped by URL: several stats read the same registry document.
 */
const json = <T>(url: string): Promise<null | T> =>
  (memo.get(url) ?? memo.set(url, fetchJson<unknown>(url)).get(url)!) as Promise<null | T>;

const sum = (xs: Array<null | number>): null | number => {
  const values = xs.filter((x): x is number => x !== null);

  return values.length > 0 && values.length === xs.length
    ? values.reduce((total, value) => total + value, 0)
    : null;
};

async function monthlyDownloads(lang: Language, name: string): Promise<null | number> {
  switch (lang.registry) {
    case 'npm':
      return (
        (await json<DownloadsPayload>(`https://api.npmjs.org/downloads/point/last-month/${name}`))
          ?.downloads ?? null
      );
    case 'packagist':
      return (
        (await json<PackagistPayload>(`https://packagist.org/packages/${name}.json`))?.package
          ?.downloads?.monthly ?? null
      );
    case 'pypi':
      return (
        (
          await json<PypiStatsPayload>(
            `https://pypistats.org/api/packages/${name.replace('.', '-')}/recent`,
          )
        )?.data?.last_month ?? null
      );
    case 'rubygems':
      return null; // RubyGems exposes only all-time totals
  }
}

async function totalDownloads(lang: Language, name: string): Promise<null | number> {
  if (lang.registry === 'rubygems')
    return (
      (await json<RubygemsPayload>(`https://rubygems.org/api/v1/gems/${name}.json`))?.downloads
      ?? null
    );

  if (lang.registry === 'packagist')
    return (
      (await json<PackagistPayload>(`https://packagist.org/packages/${name}.json`))?.package
        ?.downloads?.total ?? null
    );

  return null;
}

async function latestVersion(lang: Language, name: string): Promise<null | string> {
  switch (lang.registry) {
    case 'npm':
      return (
        (await json<NpmLatestPayload>(`https://registry.npmjs.org/${name}/latest`))?.version ?? null
      );
    case 'packagist': // p2 lists tagged releases newest-first
      return (
        (await json<PackagistReleasesPayload>(`https://repo.packagist.org/p2/${name}.json`))
          ?.packages?.[name]?.[0]?.version ?? null
      );
    case 'pypi':
      return (
        (await json<PypiPackagePayload>(`https://pypi.org/pypi/${name}/json`))?.info?.version
        ?? null
      );
    case 'rubygems':
      return (
        (await json<RubygemsPayload>(`https://rubygems.org/api/v1/gems/${name}.json`))?.version
        ?? null
      );
  }
}

export interface LanguageStats {
  monthly: null | number;
  slug: Language['slug'];
  stars: null | number;
  total: null | number;
  version: null | string;
}

export interface SiteStats {
  fetchedAt: string;
  languages: LanguageStats[];
  monthlyDownloads: null | number;
  packages: number;
  stars: null | number;
}

async function load(): Promise<SiteStats> {
  const languages = await Promise.all(
    LANGUAGES.map(async (lang): Promise<LanguageStats> => {
      const names = PACKAGE_KEYS.map((k) => lang.names[k]);
      const [version, monthly, total, repo] = await Promise.all([
        latestVersion(lang, lang.names['br-utils']),
        Promise.all(names.map((n) => monthlyDownloads(lang, n))).then(sum),
        Promise.all(names.map((n) => totalDownloads(lang, n))).then(sum),
        json<GithubRepoPayload>(
          `https://api.github.com/repos/${lang.repo.replace('https://github.com/', '')}`,
        ),
      ]);

      return { slug: lang.slug, version, monthly, total, stars: repo?.stargazers_count ?? null };
    }),
  );

  return {
    packages: LANGUAGES.length * PACKAGE_KEYS.length,
    // RubyGems has no monthly API; only sum registries that expose monthly data.
    monthlyDownloads: sum(languages.filter((l) => l.slug !== 'ruby').map((l) => l.monthly)),
    stars: sum(languages.map((l) => l.stars)),
    languages,
    fetchedAt: new Date().toISOString(),
  };
}

let cached: Promise<SiteStats> | undefined;
/**
 * Shared across both locale builds so each API is hit once.
 */
export const getStats = (): Promise<SiteStats> => (cached ??= load());
