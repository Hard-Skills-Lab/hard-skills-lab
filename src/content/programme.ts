import type { Language } from "./site-config";
import { translator } from "./translate";

export function getProgramme(lang: Language) {
  const t = translator(lang);
  return {
    meta: {
      title: t("The programme | Hard Skills Lab", "Le programme | Hard Skills Lab"),
      description: t(
        "Data Analysis with Python and Machine Learning, side by side for 8 weeks, then one project on a subject you choose. Free, online, for beginners.",
        "L'analyse de données avec Python et le machine learning en parallèle pendant 8 semaines, puis un projet sur un sujet de votre choix. Gratuit et en ligne.",
      ),
    },
    kicker: t("The programme", "Le programme"),
    title: t("From zero to your own AI project in 8 weeks", "De zéro à votre propre projet d'IA en 8 semaines"),
    intro: t(
      "You learn data and AI side by side. In week 7 the two come together, and you build a project on a subject you choose. It is free.",
      "Vous apprenez les données et l'IA en parallèle. En semaine 7, les deux se rejoignent, et vous construisez un projet sur un sujet de votre choix. C'est gratuit.",
    ),
    start: t("Start with week 1", "Commencer par la semaine 1"),
    join: t("Join the Cohort 2 list", "Rejoindre la liste de la cohorte 2"),
    map: {
      week: t("Week", "Semaine"),
      click: t("Click a week to see what you learn.", "Cliquez sur une semaine pour voir ce que vous apprenez."),
      tap: t("Tap a week to see what you learn.", "Touchez une semaine pour voir ce que vous apprenez."),
      saturday: t("Saturday", "Samedi"),
      sunday: t("Sunday", "Dimanche"),
      watch: t("Watch the class", "Voir le cours"),
      // Read by screen readers in place of the small map on phones
      miniMap: t("Two lines side by side for six weeks. They join in week 7.", "Deux lignes en parallèle pendant six semaines. Elles se rejoignent en semaine 7."),
    },
    yourWeek: {
      title: t("Your week", "Votre semaine"),
      items: [
        { kicker: t("Saturday", "Samedi"), title: t("Data Analysis, live", "Analyse de données, en direct"), text: t("2 pm GMT on YouTube, for two hours. We code together.", "10 h GMT sur Google Meet, pendant deux heures. On code ensemble.") },
        { kicker: t("Sunday", "Dimanche"), title: t("AI and Machine Learning, live", "IA et machine learning, en direct"), text: t("Same time. It only uses the Python you already know.", "Même heure. On utilise seulement le Python déjà vu.") },
        { kicker: t("In the week", "En semaine"), title: t("Practice exercises", "Des exercices"), text: t("From warm-up to stretch, in your browser with Google Colab.", "De l'échauffement au défi, dans votre navigateur avec Google Colab.") },
        { kicker: t("Stuck?", "Bloqué ?"), title: t("Watch again, or ask", "Revoir, ou demander"), text: t("Every class stays on YouTube with chapters. Your cohort has its own Chat space.", "Chaque cours reste sur YouTube, avec des chapitres. Votre cohorte a son espace de discussion.") },
      ],
    },
    build: {
      title: t("What you will be able to build", "Ce que vous saurez construire"),
      steps: [
        { title: t("Ask", "Question"), text: t("Your question, your data", "Votre question, vos données") },
        { title: t("Analyse", "Analyse"), text: t("Clean, explore, chart", "Nettoyer, explorer, visualiser") },
        { title: t("Model", "Modèle"), text: t("One model, tested fairly", "Un modèle, bien testé") },
        { title: t("Present", "Présentation"), text: t("What you found, and its limits", "Vos résultats, et leurs limites") },
      ],
      projectsIntro: t("Two projects from our team, to show where these skills lead:", "Deux projets de notre équipe, pour montrer où mènent ces compétences :"),
      code: t("See the code on GitHub", "Voir le code sur GitHub"),
      accidents: {
        kicker: t("Data Analysis", "Analyse de données"),
        title: t("When do road accidents happen?", "Quand ont lieu les accidents de la route ?"),
        text: t(
          "Each square is one hour of the week. The darker it is, the more accidents. The worst hour is 5 pm, and the worst day is Friday.",
          "Chaque case est une heure de la semaine. Plus elle est foncée, plus il y a d'accidents. La pire heure est 17 h, et le pire jour est le vendredi.",
        ),
        note: t(
          "122,635 accidents in Great Britain, 2018. UK Department for Transport (STATS19), Open Government Licence v3.0.",
          "122 635 accidents en Grande-Bretagne, 2018. Ministère britannique des Transports (STATS19), Open Government Licence v3.0.",
        ),
        chartLabel: t(
          "Heat map of road accidents by day and hour. The darkest squares are weekdays around 17:00.",
          "Carte des accidents par jour et par heure. Les cases les plus foncées sont les jours de semaine vers 17 h.",
        ),
        days: lang === "en" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
        hourUnit: lang === "en" ? ":00" : "\u00a0h",
        href: "https://github.com/Hugues-hash/msc-traffic-accident-data-mining",
      },
      churn: {
        kicker: t("AI and Machine Learning", "IA et machine learning"),
        title: t("Which customers are about to leave?", "Quels clients vont partir ?"),
        text: t(
          "Each dot is a customer the model had never seen. It was right for 982 of them. The 18 orange dots are its mistakes.",
          "Chaque point est un client que le modèle n'avait jamais vu. Il a eu raison pour 982 d'entre eux. Les 18 points orange sont ses erreurs.",
        ),
        note: t("1,000 test customers of a streaming service. The dots are in no special order.", "1 000 clients de test d'un service de streaming. Les points sont sans ordre particulier."),
        chartLabel: t("1,000 dots, one per customer. 18 are orange: the model was wrong for them.", "1 000 points, un par client. 18 sont orange : le modèle s'est trompé pour eux."),
        href: "https://github.com/Hugues-hash/msc-customer-behaviour-analysis",
      },
    },
    questions: [
      { question: t("Who can join?", "Qui peut participer ?"), answer: t("Beginners who want to learn data and AI. You don't need to know how to code.", "Les débutants qui veulent apprendre les données et l'IA. Pas besoin de savoir coder.") },
      { question: t("How much time does it take?", "Combien de temps faut-il ?"), answer: t("About 10 to 12 hours a week, with the two live classes.", "Environ 10 à 12 heures par semaine, avec les deux cours en direct.") },
      { question: t("I missed Cohort 1. Can I still learn?", "J'ai manqué la cohorte 1. Que faire ?"), answer: t("Yes. Follow the classes on YouTube now, and join the Cohort 2 list to get your own group.", "Suivez les cours sur YouTube dès maintenant, et inscrivez-vous sur la liste de la cohorte 2 pour avoir votre groupe.") },
    ],
    closing: {
      learnKicker: t("You want to learn", "Vous voulez apprendre"),
      learnTitle: t("Your first class is already online.", "Votre premier cours est déjà en ligne."),
      learnButton: t("Watch week 1", "Voir la semaine 1"),
      workKicker: t("You want to work with us", "Vous voulez travailler avec nous"),
      workTitle: t("Teach a session, or bring a real problem.", "Animez une session ou apportez un vrai problème."),
      workButton: t("See how", "Voir comment"),
    },
  };
}
