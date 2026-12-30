import { siteConfig } from "./site-config";
import type { Language } from "./site-config";
import { translator } from "./translate";

// The orange "Want a place in Cohort 2?" band (Home and Classes)
export function getCohort(lang: Language) {
  const t = translator(lang);
  return {
    title: t("Want a place in Cohort 2?", "Envie de rejoindre la cohorte 2 ?"),
    text: t(
      "Cohort members get a group, the shared folder with every notebook, and help between classes. Join the list and we will write when applications open.",
      "Les membres ont un groupe, le dossier partagé avec tous les notebooks, et de l'aide entre les cours. Inscrivez-vous sur la liste : nous vous écrirons à l'ouverture des candidatures.",
    ),
    join: t("Join the Cohort 2 list", "Rejoindre la liste de la cohorte 2"),
    // Button while applications are open (applicationsOpen in site-config.ts)
    apply: t("Apply to Cohort 2", "Postuler à la cohorte 2"),
    note: t("A short form. We use your answers for this only.", "Un court formulaire. Nous utilisons vos réponses uniquement pour cela."),
  };
}

// Interest list or application form, see applicationsOpen in site-config.ts
export function getCohortLink(lang: Language) {
  const { join, apply } = getCohort(lang);
  return siteConfig.applicationsOpen
    ? { href: siteConfig.applicationUrls[lang], label: apply }
    : { href: siteConfig.waitlistUrls[lang], label: join };
}
