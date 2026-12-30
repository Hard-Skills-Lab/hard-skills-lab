import type { Language } from "./site-config";
import { translator } from "./translate";

export function getHome(lang: Language) {
  const t = translator(lang);
  return {
    meta: {
      title: t("Hard Skills Lab | Free data and AI training", "Hard Skills Lab | Formation gratuite en données et IA"),
      description: t(
        "Learn data and AI by doing, for free. Eight weeks of live online classes for beginners, in English and French, and a project of your own at the end.",
        "Apprenez les données et l'IA en pratiquant, gratuitement. Huit semaines de cours en ligne pour débutants, en français et en anglais.",
      ),
    },
    hero: {
      kicker: t("Free · Live every weekend · For beginners", "Gratuit · Chaque week-end · Pour débutants"),
      title: t("Learn data and AI by doing. For free.", "Apprenez les données et l'IA en pratiquant. Gratuitement."),
      text: t(
        "Hard Skills Lab teaches data and artificial intelligence to beginners, live and online, in English and French. You practise every week, and you finish with a project of your own.",
        "Hard Skills Lab enseigne les données et l'intelligence artificielle aux débutants, en direct et en ligne, en français et en anglais. Vous pratiquez chaque semaine, et vous terminez avec votre propre projet.",
      ),
      watch: t("Watch the classes", "Voir les cours"),
      join: t("Join the Cohort 2 list", "Rejoindre la cohorte 2"),
      facts: [t("Free", "Gratuit"), t("8 weeks", "8 semaines"), t("100% online", "100 % en ligne"), t("No experience needed", "Aucune expérience requise")],
      photoAlt: t("A young woman working on a laptop at a desk", "Une jeune femme travaille sur un ordinateur portable à son bureau"),
    },
    about: {
      kicker: t("About us", "À propos"),
      title: t("Practical skills, open to everyone", "Des compétences pratiques, ouvertes à tous"),
      intro: t(
        "We believe everyone deserves practical, high-quality training in data and AI. Hard Skills Lab makes it free, online and built around projects, so more people can take part.",
        "Nous pensons que tout le monde mérite une formation pratique et de qualité en données et en IA. Hard Skills Lab la rend gratuite, en ligne et centrée sur les projets, pour que plus de personnes puissent en profiter.",
      ),
      points: [
        { title: t("Free, so cost is not a barrier", "Gratuit, pour que l'argent ne soit pas un obstacle"), text: t("There are no fees. If you have the time and a stable connection, you can learn with us.", "Il n'y a aucun frais. Si vous avez le temps et une connexion stable, vous pouvez apprendre avec nous.") },
        { title: t("Two languages, to reach more people", "Deux langues, pour toucher plus de monde"), text: t("We teach in English and in French. Each language has its own classes, not subtitles.", "Nous enseignons en français et en anglais. Chaque langue a ses propres cours, pas des sous-titres.") },
        { title: t("Project first, so you can show your skills", "Des projets, pour montrer ce que vous savez faire"), text: t("You practise every topic and finish with a real project to add to your portfolio.", "Vous pratiquez chaque sujet et vous terminez avec un vrai projet à ajouter à votre portfolio.") },
      ],
      photoAlt: t("A young woman smiling at her laptop, with a notebook beside her", "Une jeune femme sourit devant son ordinateur, un cahier à côté d'elle"),
      numbers: [
        { value: lang === "fr" ? "6\u00a0263" : "6,263", label: t("people applied to Cohort 1", "personnes ont postulé à la cohorte 1") },
        { value: "50+", label: t("countries", "pays") },
        { value: "2", label: t("languages, English and French", "langues, le français et l'anglais") },
      ],
    },
    map: {
      title: t("Two tracks that meet in one project", "Deux parcours qui se rejoignent dans un projet"),
      link: t("See the programme", "Voir le programme"),
    },
    mission: {
      kicker: t("Our mission", "Notre mission"),
      title: t("More people who can work with data and AI", "Plus de personnes capables de travailler avec les données et l'IA"),
      text: t(
        "There is not enough free, practical training. We want to close that gap, and build a community of learners who use data to solve real problems.",
        "Il manque des formations gratuites et pratiques. Nous voulons combler ce manque, et construire une communauté d'apprenants qui utilisent les données pour résoudre de vrais problèmes.",
      ),
      photoAlt: t("A coding class in a computer lab, with the teacher at the front", "Un cours de programmation dans une salle informatique, avec le formateur devant la classe"),
    },
    team: {
      title: t("The team behind it", "L'équipe derrière le projet"),
      link: t("Meet the team", "Découvrir l'équipe"),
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
    },
  };
}
