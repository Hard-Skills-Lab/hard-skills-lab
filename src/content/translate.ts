import type { Language } from "./site-config";

// Every text of the site is written once in English and once in French, side
// by side: t("English", "Français"). A page asks for one language, so it can
// never mix the two.

const NBSP = "\u00a0";

// Small typing rules, so nobody has to think about them when writing a text
function tidy(text: string, lang: Language): string {
  let out = text.replace(/(?<=\p{L})'(?=\p{L})/gu, "’");

  // French puts a space before : ; ? ! and it must not start a new line
  if (lang === "fr") out = out.replace(/ ([:;?!])/g, `${NBSP}$1`);

  // Keep "week 1", "Cohort 2" and "8 weeks" on one line
  return out
    .replace(/\b(cohort|cohorte|week|semaine) (\d)/gi, `$1${NBSP}$2`)
    .replace(/\b(\d+) (weeks|semaines)\b/g, `$1${NBSP}$2`);
}

export function translator(lang: Language) {
  return (en: string, fr: string) => tidy(lang === "fr" ? fr : en, lang);
}
