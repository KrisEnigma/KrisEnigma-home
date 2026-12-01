import { ui, defaultLang, showDefaultLang, type Lang, type TranslationKey } from './ui';
export type { Lang, TranslationKey };

export const languages: Lang[] = ['es', 'en'];

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? key;
  };
}

/** Always end page paths with "/" (the static build emits `dir/index.html`,
 *  and Cloudflare redirects `/dir` to `/dir/`), so links skip that hop. */
function withTrailingSlash(path: string): string {
  if (path === '' || path === '/') return '/';
  if (/\.[a-z0-9]+$/i.test(path)) return path; // files (sitemap.xml, cv.pdf…)
  return path.endsWith('/') ? path : `${path}/`;
}

/** Strip a leading locale segment: "/en/pro/" → "/pro/", "/en" → "/". */
export function stripLang(path: string): string {
  for (const lang of languages) {
    if (path === `/${lang}` || path === `/${lang}/`) return '/';
    if (path.startsWith(`/${lang}/`)) return path.slice(lang.length + 1);
  }
  return path || '/';
}

export function getLocalizedPath(lang: Lang, path: string): string {
  const cleanPath = withTrailingSlash(path.startsWith('/') ? path : `/${path}`);
  if (lang === defaultLang && !showDefaultLang) return cleanPath;
  return cleanPath === '/' ? `/${lang}/` : `/${lang}${cleanPath}`;
}

export function getAlternatePath(currentLang: Lang, currentPath: string): string {
  const alternateLang: Lang = currentLang === 'es' ? 'en' : 'es';
  return getLocalizedPath(alternateLang, stripLang(currentPath));
}

export function getAllLanguagePaths(currentPath: string, currentLang: Lang) {
  const cleanPath = stripLang(currentPath);
  return languages.map((lang) => ({
    lang,
    path: getLocalizedPath(lang, cleanPath),
    isCurrent: lang === currentLang,
  }));
}
