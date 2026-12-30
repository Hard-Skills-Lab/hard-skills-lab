import type { ImageMetadata } from "astro";
import gervaisPhoto from "../assets/team/gervais.jpg";
import huguesPhoto from "../assets/team/hugues.jpg";
import sabihaPhoto from "../assets/team/sabiha.jpg";
import type { Language } from "./site-config";
import { translator } from "./translate";

export interface Person {
  first: string;
  name: string;
  role: string;
  bio: string;
  // Square photo in src/assets/team/, shown as a circle. Without a photo the
  // page shows the person's initials.
  photo?: ImageMetadata;
  background: string[];
  work: Array<{ title: string; text: string; href: string }>;
  links: Array<{ label: string; href: string }>;
}

// Each person decides what is shown about them. Ask before changing a profile.
export function getTeam(lang: Language) {
  const t = translator(lang);

  const people: Person[] = [
    {
      first: "Hugues",
      photo: huguesPhoto,
      name: "Kokou Hugues Minasseh",
      role: t("Data Analysis track", "Parcours analyse de données"),
      bio: t(
        "Hugues trained as an engineer in Lomé and Shanghai, and worked in flight operations before he moved into data. He then studied AI and data science in the UK as a Commonwealth Scholar.",
        "Ingénieur formé à Lomé et à Shanghai, Hugues a travaillé dans les opérations aériennes avant de passer aux données. Il a ensuite étudié l'IA et la science des données au Royaume-Uni, avec une bourse du Commonwealth.",
      ),
      background: [
        t("MSc Artificial Intelligence and Data Science, University of Hull", "Master en intelligence artificielle et science des données, Université de Hull"),
        t("MSc Mechatronics Engineering, University of Shanghai for Science and Technology", "Master en mécatronique, Université des sciences et technologies de Shanghai"),
        t("Bachelor in Electrical Engineering, ENSI, Lomé", "Licence en génie électrique, ENSI, Lomé"),
      ],
      work: [
        { title: t("Electricity access in Togo, 2000 to 2024", "L'accès à l'électricité au Togo, 2000 à 2024"), text: t("An open report on what the data show, and what they cannot.", "Un rapport ouvert, avec une synthèse en français."), href: "https://doi.org/10.5281/zenodo.24469178" },
        { title: t("Volatility forecasting", "Prévision de la volatilité"), text: t("Six models compared on 21 years of stock market data.", "Six modèles comparés sur 21 ans de données boursières (en anglais)."), href: "https://github.com/Hugues-hash/volatility-strategy-backtesting" },
      ],
      links: [
        { label: t("Website", "Site web"), href: "https://hugues-hash.github.io/" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/kokou-hugues-minasseh-b426591b8" },
        { label: "GitHub", href: "https://github.com/Hugues-hash" },
      ],
    },
    {
      first: "Gervais",
      photo: gervaisPhoto,
      name: "Yao Gervais Amoah",
      role: t("AI and Machine Learning track", "Parcours IA et machine learning"),
      bio: t(
        "Gervais is an AI engineer who comes from web and mobile development. He has built websites and apps since 2019, and now builds projects with generative AI. Explaining things in writing is his other habit.",
        "Gervais est ingénieur en IA et vient du développement web et mobile. Il crée des sites et des applications depuis 2019, et construit maintenant des projets avec l'IA générative. Son autre habitude : expliquer par écrit.",
      ),
      background: [
        t("Bachelor's degree in Computer Science, University of Lomé", "Licence en informatique, Université de Lomé"),
        t("Selected for the Google Cloud Launchpad 2026 cohort, by Mentor Me Collective", "Sélectionné pour la cohorte Google Cloud Launchpad 2026, par Mentor Me Collective"),
        t("Front-end developer: Next.js, React Native, Vue.js", "Développeur front-end : Next.js, React Native, Vue.js"),
      ],
      work: [
        { title: t("Decision trees", "Les arbres de décision"), text: t("A guide for beginners.", "Un guide pour débutants (en anglais)."), href: "https://dev.to/gervaisamoah/decision-trees-a-beginner-technical-guide-1dne" },
        { title: t("Stop trusting your accuracy score", "Ne vous fiez pas au taux de réussite"), text: t("How to judge a classification model properly.", "Bien juger un modèle de classification (en anglais)."), href: "https://dev.to/gervaisamoah/stop-trusting-your-accuracy-score-a-practical-guide-to-evaluating-logistic-regression-models-2g5d" },
      ],
      links: [
        { label: t("Articles on DEV", "Articles sur DEV"), href: "https://dev.to/gervaisamoah" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/gervais-amoah/" },
        { label: "GitHub", href: "https://github.com/gervais-amoah" },
      ],
    },
    {
      first: "Sabiha",
      photo: sabihaPhoto,
      name: "Sabiha Afrin Siddiqua",
      role: t("Content and coordination", "Contenus et coordination"),
      bio: t(
        "Sabiha manages our content and coordinates the programme. She is also a data scientist who works with text and images. Her MSc research tested how well large language models read financial text.",
        "Sabiha gère nos contenus et coordonne le programme. Elle est aussi data scientist et travaille sur le texte et les images. Son mémoire de master teste comment les grands modèles de langage lisent des textes financiers.",
      ),
      background: [
        t("MSc Artificial Intelligence and Data Science, University of Hull, with Distinction", "Master en intelligence artificielle et science des données, Université de Hull, mention Distinction"),
        t("BSc Computer Science and Engineering, BRAC University, Dhaka", "Licence en informatique, BRAC University, Dacca"),
        t("Microsoft Azure certified in AI and data fundamentals", "Certifiée Microsoft Azure : bases de l'IA et des données"),
      ],
      work: [
        { title: t("A fraud detection system", "Un système de détection de fraude"), text: t("Rules decide, and a person checks the unclear cases.", "Des règles décident, et une personne vérifie les cas douteux (en anglais)."), href: "https://github.com/sabihaafrin/Fraud-Detection-MultiAgent" },
        { title: t("Object recognition on a conveyor belt", "Reconnaître des objets sur un tapis roulant"), text: t("Research paper, IEEE ISIEA 2023.", "Article de recherche, IEEE ISIEA 2023 (en anglais)."), href: "https://doi.org/10.1109/isiea58478.2023.10212380" },
      ],
      links: [
        { label: t("Website", "Site web"), href: "https://sabihaafrin.github.io/" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/sabiha-afrin-siddiqua" },
        { label: "GitHub", href: "https://github.com/sabihaafrin" },
      ],
    },
  ];

  return {
    meta: {
      title: t("The team | Hard Skills Lab", "L'équipe | Hard Skills Lab"),
      description: t(
        "Meet Hugues, Gervais and Sabiha, the people who teach and run Hard Skills Lab.",
        "Découvrez Hugues, Gervais et Sabiha, qui enseignent et font vivre Hard Skills Lab.",
      ),
    },
    kicker: t("The team", "L'équipe"),
    title: t("We practise what we teach", "Nous pratiquons ce que nous enseignons"),
    intro: t(
      "Hugues teaches data analysis. Gervais teaches AI and machine learning. Sabiha makes sure it all reaches you.",
      "Hugues enseigne l'analyse de données. Gervais enseigne l'IA et le machine learning. Sabiha fait en sorte que tout arrive jusqu'à vous.",
    ),
    results: [
      { title: t("Hackathon winners", "Vainqueurs de hackathon"), text: t("Hugues and Sabiha, with their team, built a model that recognises American Sign Language in videos. DAIM Hackathon, University of Hull, 2026.", "Hugues et Sabiha, avec leur équipe, ont créé un modèle qui reconnaît la langue des signes américaine en vidéo. DAIM Hackathon, Université de Hull, 2026.") },
      { title: t("2nd place", "2e place"), text: t("Hugues and Sabiha again, with a system that spots fraud and explains each decision. Agentic AI Skills Bootcamp, University of Hull, 2026.", "Encore Hugues et Sabiha, avec un système qui repère la fraude et explique chaque décision. Agentic AI Skills Bootcamp, Université de Hull, 2026.") },
      { title: t("Best overall", "Meilleur résultat"), text: t("Hugues received the University of Hull prize for best overall performance in data science and AI, 2025 to 2026.", "Hugues a reçu le prix de l'Université de Hull pour le meilleur résultat général en science des données et IA, 2025 à 2026.") },
      { title: t("60+ articles", "Plus de 60 articles"), text: t("Gervais shares what he learns about AI and web development on DEV Community.", "Gervais partage ce qu'il apprend sur l'IA et le web sur DEV Community.") },
    ],
    people,
    backgroundTitle: t("Background", "Parcours"),
    workTitle: t("Worth a look", "À découvrir"),
    invite: {
      title: t("Want to teach something with us?", "Envie d'enseigner avec nous ?"),
      text: t("We welcome guests for one session, on any tech subject.", "Nous accueillons des invités, le temps d'une session, sur tous les sujets tech."),
      button: t("Propose a session", "Proposer une session"),
      events: t("See our events", "Voir les événements"),
    },
  };
}
