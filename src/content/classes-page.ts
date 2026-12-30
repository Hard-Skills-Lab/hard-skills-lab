import type { Language } from "./site-config";
import { translator } from "./translate";

// Texts of the Classes page. The videos and dates are in classes.ts.
export function getClassesPage(lang: Language) {
  const t = translator(lang);
  return {
    meta: {
      title: t("Classes | Hard Skills Lab", "Les cours | Hard Skills Lab"),
      description: t(
        "Two free classes every weekend: Data Analysis with Python, and Machine Learning for beginners. Watch them on YouTube, with chapters.",
        "Deux cours gratuits chaque week-end : l'analyse de données avec Python et le machine learning pour débutants. À revoir sur YouTube, avec des chapitres.",
      ),
    },
    hero: {
      kicker: t("The classes", "Les cours"),
      title: t("Every class, live or later", "Tous nos cours, quand vous voulez"),
      text: t(
        "Two classes every weekend: Data Analysis on Saturday, AI and Machine Learning on Sunday. Each one stays on YouTube, free, with chapters.",
        "Deux cours chaque week-end : l'analyse de données le samedi, l'IA et le machine learning le dimanche. Chacun reste sur YouTube, gratuitement, avec des chapitres.",
      ),
      watch: t("Watch the latest class", "Voir le dernier cours"),
    },
    classes: {
      title: t("Watch and catch up", "Regarder et rattraper"),
      all: t("All playlists", "Toutes les playlists"),
      language: t("English", "Français"),
      week: t("Week", "Semaine"),
      // Followed by the week number
      fullClass: t("Full class · week", "Cours complet · semaine"),
      watch: t("Watch the class", "Voir le cours"),
      next: t("Live next", "Prochains cours"),
      nextTime: t("2 pm GMT, live on YouTube.", "10 h GMT en direct pour la cohorte, puis en replay sur YouTube."),
      // Shown when no date is planned
      noDate: t("The next date will be on our YouTube channel.", "La prochaine date sera sur notre chaîne YouTube."),
      remind: t("Remind me", "Me prévenir"),
    },
    how: {
      title: t("How it works", "Comment ça marche"),
      steps: [
        { title: t("Follow", "Suivre"), link: t("Subscribe on YouTube", "Abonnez-vous sur YouTube"), text: t("and turn on the bell, so you know when a class starts.", "et activez la cloche pour savoir quand un cours commence.") },
        { title: t("Watch", "Regarder"), text: t("Live at the weekend, or later. Every video has chapters.", "En replay quand vous voulez. Chaque vidéo a des chapitres.") },
        { title: t("Practise", "Pratiquer"), text: t("Open the week's notebook in Google Colab. Nothing to install.", "Ouvrez le notebook de la semaine dans Google Colab. Rien à installer.") },
        { title: t("Ask", "Demander"), text: t("Leave your question under the video. We pick questions for the next class.", "Posez votre question sous la vidéo. Nous en reprenons au cours suivant.") },
        { title: t("Build", "Construire"), text: t("Finish with a project you can show to an employer.", "Terminez avec un projet à montrer à un employeur.") },
      ],
    },
    clips: {
      title: t("One idea in under a minute", "Une idée en moins d'une minute"),
      text: t("Short clips on data and AI, easy to share with a friend.", "Des clips courts sur les données et l'IA, faciles à partager avec un ami."),
      all: t("All short clips", "Tous les clips"),
      // Each language shows its own clips
      items:
        lang === "en"
          ? [
              { title: t("How a model learns, in 3 steps", ""), id: "M9FM2haHyW8" },
              { title: t("AI, machine learning, deep learning, generative AI", ""), id: "AiEodoL_cIs" },
              { title: t("Why do we keep data aside?", ""), id: "GPsrrzhJXzY" },
            ]
          : [
              { title: t("", "Un premier modèle, sans coder"), id: "-eSzmqSWMUs" },
              { title: t("", "À quoi sert le f dans print() ?"), id: "s-akhVjZLoM" },
              { title: t("", "Une liste Python, c'est ta liste de courses"), id: "dCntn4zUKOk" },
            ],
    },
  };
}
