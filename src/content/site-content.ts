// Texts shared by every page: menu, top bar, "never ask for money" band and
// footer. Each page has its own file next to this one.
import { pathTo } from "./pages";
import type { PageName } from "./pages";
import { siteConfig } from "./site-config";
import type { Language } from "./site-config";
import { translator } from "./translate";

export function getShared(lang: Language) {
  const t = translator(lang);

  const menu: Array<{ label: string; href: string; page?: PageName }> = [
    { label: t("Home", "Accueil"), href: pathTo("home", lang), page: "home" },
    { label: t("Programme", "Programme"), href: pathTo("programme", lang), page: "programme" },
    { label: t("Classes", "Cours"), href: pathTo("classes", lang), page: "classes" },
    { label: t("Events", "Événements"), href: pathTo("events", lang), page: "events" },
    { label: t("Team", "Équipe"), href: pathTo("team", lang), page: "team" },
    { label: t("Partners", "Partenaires"), href: pathTo("home", lang, "partners") },
  ];

  return {
    menu,
    header: {
      skipLink: t("Skip to content", "Aller au contenu"),
      openMenu: t("Open menu", "Ouvrir le menu"),
      closeMenu: t("Close menu", "Fermer le menu"),
      mainNavLabel: t("Main navigation", "Navigation principale"),
      switchLanguage: t("Français", "English"),
      darkTheme: t("Dark theme", "Thème sombre"),
      subscribe: t("Subscribe on YouTube", "S'abonner sur YouTube"),
      subscribeShort: t("Subscribe", "S'abonner"),
    },
    // Read by screen readers after links that open in a new tab
    newTab: t("(opens in a new tab)", "(s'ouvre dans un nouvel onglet)"),
    // Thin bar above the header. Empty text = no bar.
    announcement: {
      text: t("Cohort 1 is live. Every class is free on YouTube.", "La cohorte 1 est en cours. Cours gratuits sur YouTube."),
      link: t("Open the channel", "Voir la chaîne"),
    },
    notice: {
      title: t("Hard Skills Lab is free. We never ask for money.", "Hard Skills Lab est gratuit. Nous ne demandons jamais d'argent."),
      // Followed by the contact email
      text: t("If someone asks you to pay for Hard Skills Lab, don't pay. Send us a screenshot at", "Si quelqu'un vous demande de payer pour Hard Skills Lab, ne payez pas. Envoyez-nous une capture d'écran à"),
      pagesTitle: t("Our official pages", "Nos pages officielles"),
    },
    footer: {
      tagline: t("Hard Skills Lab. Free data and AI training.", "Hard Skills Lab. Formation gratuite en données et en IA."),
      privacyTitle: t("Privacy", "Confidentialité"),
      privacy: t(
        "We use the details you give in our forms only to run the programme and keep you informed. Email us if you want them deleted. We count visits with Cloudflare Web Analytics, which uses no cookies and collects no personal data.",
        "Nous utilisons les informations de nos formulaires uniquement pour gérer le programme et vous tenir informé. Écrivez-nous si vous voulez qu'elles soient supprimées. Nous comptons les visites avec Cloudflare Web Analytics, qui n'utilise pas de cookies et ne collecte aucune donnée personnelle.",
      ),
    },
  };
}

// Opens an email to the team with the subject already filled in
export function mailTo(subject?: string) {
  const address = `mailto:${siteConfig.social.email}`;
  return subject ? `${address}?subject=${encodeURIComponent(subject)}` : address;
}

export const youtube = {
  channel: siteConfig.social.youtube,
  // Opens the channel with YouTube's own "subscribe?" question
  subscribe: `${siteConfig.social.youtube}?sub_confirmation=1`,
  playlists: `${siteConfig.social.youtube}/playlists`,
  shorts: `${siteConfig.social.youtube}/shorts`,
};

// Describes the sharing images (public/og/og-en.png and og-fr.png)
export const ogImageAlt: Record<Language, string> = {
  en: "Hard Skills Lab: free data and AI training, online, in English and French.",
  fr: "Hard Skills Lab : formation gratuite en données et IA, en ligne, en français et en anglais.",
};
