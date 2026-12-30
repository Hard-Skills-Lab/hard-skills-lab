import type { Language } from "./site-config";

// Address of every page, in both languages. The menu, the language switch,
// the sitemap and the search engine tags all read this list.
export const pagePaths = {
  home: { en: "/en/", fr: "/fr/" },
  programme: { en: "/en/programme/", fr: "/fr/programme/" },
  classes: { en: "/en/classes/", fr: "/fr/cours/" },
  events: { en: "/en/events/", fr: "/fr/evenements/" },
  team: { en: "/en/team/", fr: "/fr/equipe/" },
} as const;

export type PageName = keyof typeof pagePaths;

export function pathTo(page: PageName, lang: Language, section?: string) {
  return pagePaths[page][lang] + (section ? `#${section}` : "");
}
