export const languages = {
  ja: "日本語",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "ja";

export const ui = {
  ja: {
    "site.title": "AI Dev Guide",
    "site.subtitle": "初心者のための AI 開発入門",
    "site.description":
      "Claude Code・Codex などの AI コーディングツールを使った開発のベストプラクティスを、初心者目線でまとめたガイドサイト",
    "nav.home": "ホーム",
    "nav.guides": "ガイド",
    "nav.about": "このサイトについて",
    "hero.tagline": "初心者による、初心者のための AI 開発入門",
    "hero.description":
      "Claude Code や Codex などの AI コーディングツールを使いこなすための実践ガイド。設定から実践テクニックまで、現場で学んだノウハウを共有します。",
    "hero.cta": "ガイドを読む",
    "guides.title": "ガイド一覧",
    "guides.readMore": "続きを読む",
    "footer.builtWith": "AI と一緒に作りました",
    "lang.switch": "English",
  },
  en: {
    "site.title": "AI Dev Guide",
    "site.subtitle": "AI-Powered Development for Beginners",
    "site.description":
      "Best practices for development with AI coding tools like Claude Code and Codex, written from a beginner's perspective",
    "nav.home": "Home",
    "nav.guides": "Guides",
    "nav.about": "About",
    "hero.tagline": "AI-Powered Development, by Beginners, for Beginners",
    "hero.description":
      "Practical guides for mastering AI coding tools like Claude Code and Codex. From setup to advanced techniques, we share what we've learned in the trenches.",
    "hero.cta": "Read Guides",
    "guides.title": "Guides",
    "guides.readMore": "Read more",
    "footer.builtWith": "Built with AI",
    "lang.switch": "日本語",
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function getLocalizedPath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  return `/${lang}${path}`;
}

/** Extract slug from content collection ID (e.g. "ja/getting-started" -> "getting-started") */
export function extractSlug(id: string): string {
  const parts = id.split("/");
  return parts.length > 1 ? parts.slice(1).join("/") : id;
}
