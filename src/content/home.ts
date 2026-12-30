import type { Language } from "./site-config";
import { translator } from "./translate";

export function getHome(lang: Language) {
  const t = translator(lang);
  return {
    meta: {
      title: t("Hard Skills Lab | Free data and AI training", "Hard Skills Lab | Formation gratuite en données et IA"),
      description: t(
        "Learn data and AI by doing, for free. Eight weeks of live online classes for beginners, in English and French. Every class stays on YouTube.",
        "Apprenez les données et l'IA en pratiquant, gratuitement. Huit semaines de cours en ligne pour débutants, en français et en anglais.",
      ),
    },
    hero: {
      kicker: t("Free · Live every weekend · For beginners", "Gratuit · Chaque week-end · Pour débutants"),
      title: t("Learn data and AI by doing. For free.", "Apprenez les données et l'IA en pratiquant. Gratuitement."),
      text: t(
        "Eight weeks of live classes for beginners, wherever you are. Every class stays on YouTube, so you can start today.",
        "Huit semaines de cours pour débutants, où que vous soyez. Chaque cours reste sur YouTube : vous pouvez commencer aujourd'hui.",
      ),
      watch: t("Watch the latest class", "Voir le dernier cours"),
      join: t("Join the Cohort 2 list", "Rejoindre la cohorte 2"),
    },
    classes: {
      title: t("Classes", "Les cours"),
      all: t("All playlists", "Toutes les playlists"),
      language: t("English", "Français"),
      // Followed by the week number
      fullClass: t("Full class · week", "Cours complet · semaine"),
      watch: t("Watch the class", "Voir le cours"),
      next: t("Live next", "Prochains cours"),
      nextTime: t("2 pm GMT, live on YouTube.", "10 h GMT en direct pour la cohorte, puis en replay sur YouTube."),
      // Shown when no date is planned
      noDate: t("The next date will be on our YouTube channel.", "La prochaine date sera sur notre chaîne YouTube."),
      remind: t("Remind me", "Me prévenir"),
    },
    map: {
      title: t("Two tracks that meet in one project", "Deux parcours qui se rejoignent dans un projet"),
      link: t("See the programme", "Voir le programme"),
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
    cohort: {
      title: t("Want a place in Cohort 2?", "Envie de rejoindre la cohorte 2 ?"),
      text: t(
        "Cohort members get a group, the shared folder with every notebook, and help between classes. Join the list and we will write when applications open.",
        "Les membres ont un groupe, le dossier partagé avec tous les notebooks, et de l'aide entre les cours. Inscrivez-vous sur la liste : nous vous écrirons à l'ouverture des candidatures.",
      ),
      join: t("Join the Cohort 2 list", "Rejoindre la liste de la cohorte 2"),
      // Button while applications are open (applicationsOpen in site-config.ts)
      apply: t("Apply to Cohort 2", "Postuler à la cohorte 2"),
      note: t("A short form. We use your answers for this only.", "Un court formulaire. Nous utilisons vos réponses uniquement pour cela."),
    },
    partners: {
      kicker: t("Work with us", "Travailler avec nous"),
      title: t("Share what you know. Bring a real problem.", "Partagez ce que vous savez. Apportez un vrai problème."),
      offers: [
        {
          title: t("Teach a live session", "Animer une session en direct"),
          text: t(
            "Robotics, cybersecurity, web development, cloud, data, AI: if you work in tech, teach one online session on what you know. Speakers are volunteers.",
            "Robotique, cybersécurité, développement web, cloud, données, IA : si vous travaillez dans la tech, animez une session en ligne sur ce que vous savez faire. Les intervenants sont bénévoles.",
          ),
          button: t("Propose a session", "Proposer une session"),
        },
        {
          title: t("Bring a real problem", "Apporter un vrai problème"),
          text: t(
            "Your organisation has data and a question? Our Cohort 2 learners can work on it for their final project, and you see what they can do.",
            "Votre organisation a des données et une question ? Nos apprenants de la cohorte 2 peuvent y travailler pour leur projet final, et vous voyez ce qu'ils savent faire.",
          ),
          button: t("Propose a project", "Proposer un projet"),
        },
      ],
      numbers: [
        { value: lang === "fr" ? "6\u00a0263" : "6,263", label: t("people applied to Cohort 1", "personnes ont postulé à la cohorte 1") },
        { value: "50+", label: t("countries", "pays") },
        { value: "2", label: t("languages, English and French", "langues, le français et l'anglais") },
      ],
    },
  };
}
