// The classes, week by week. This is the file to update after each weekend:
//   1. Add the video links of the week (id = the part after youtu.be/).
//   2. Change the dates of the next classes.
import type { Language } from "./site-config";
import { translator } from "./translate";

export type Track = "data" | "ai";

export interface Video {
  id: string;
  length: string;
}

// Recordings already online, by week. Each language has its own videos.
const videos: Record<Language, Record<number, Partial<Record<Track, Video>>>> = {
  en: {
    1: {
      data: { id: "Bfl4t2EvuyI", length: "1:56:47" },
      ai: { id: "z77HoU67dbI", length: "1:20:21" },
    },
  },
  fr: {
    1: {
      data: { id: "koCaw3-bsDs", length: "2:29:26" },
      ai: { id: "NFuEEChhhG0", length: "1:54:03" },
    },
  },
};

export const videoUrl = (id: string) => `https://youtu.be/${id}`;

export function getVideo(lang: Language, week: number, track: Track) {
  return videos[lang][week]?.[track];
}

// The last week that has at least one video
export function latestWeek(lang: Language) {
  return Math.max(...Object.keys(videos[lang]).map(Number));
}

// Next live classes. A class disappears from the page by itself once its day
// has passed, even if nobody updates the site.
export function getNextClasses(lang: Language) {
  const t = translator(lang);
  return [
    {
      date: "2027-01-02",
      label: t("Saturday 2 January", "Samedi 2 janvier"),
      title: t("NumPy: many numbers at once", "NumPy : beaucoup de nombres à la fois"),
    },
    {
      date: "2027-01-03",
      label: t("Sunday 3 January", "Dimanche 3 janvier"),
      title: t("How a model learns", "Comment un modèle apprend"),
    },
  ];
}

export function getTracks(lang: Language) {
  const t = translator(lang);
  return {
    data: {
      name: t("Data Analysis", "Analyse de données"),
      videoTitle: t("Python for Data Analysis", "Analyse de données avec Python"),
      legend: t("Data Analysis, on Saturdays", "Analyse de données, le samedi"),
    },
    ai: {
      name: t("AI and Machine Learning", "IA et machine learning"),
      videoTitle: t("Machine Learning for Beginners", "Apprentissage automatique"),
      legend: t("AI and Machine Learning, on Sundays", "IA et machine learning, le dimanche"),
    },
  };
}

// The 8 weeks. "short" is the name on the map, "title" and "text" show when
// the week is open. From week 7 both tracks share one project.
export function getWeeks(lang: Language) {
  const t = translator(lang);
  return [
    {
      data: { short: "Python", title: t("Python basics", "Les bases de Python"), text: t("Variables, lists, loops and functions, from zero.", "Variables, listes, boucles et fonctions, à partir de zéro.") },
      ai: { short: t("The map of AI", "La carte de l'IA"), title: t("The map of AI and machine learning", "La carte de l'IA et du machine learning"), text: t("No code yet. The kinds of models, and where each one fits.", "Pas encore de code. Les types de modèles, et à quoi sert chacun.") },
    },
    {
      data: { short: "NumPy", title: t("NumPy and data structures", "NumPy et structures de données"), text: t("Arrays, and calculations on a whole column at once.", "Les tableaux, et des calculs sur toute une colonne à la fois.") },
      ai: { short: t("How a model learns", "Comment un modèle apprend"), title: t("How a model learns, and how we judge it", "Comment un modèle apprend, et comment on le juge"), text: t("Training, validation and test data, with NumPy.", "Données d'entraînement, de validation et de test, avec NumPy.") },
    },
    {
      data: { short: "pandas", title: t("pandas fundamentals", "Les bases de pandas"), text: t("Load a table, then select, filter and group.", "Charger un tableau, puis sélectionner, filtrer et regrouper.") },
      ai: { short: t("Regression", "Régression"), title: t("Regression: predicting a number", "Régression : prédire un nombre"), text: t("A first model with scikit-learn, compared with a simple guess.", "Un premier modèle avec scikit-learn, comparé à une estimation simple.") },
    },
    {
      data: { short: t("Cleaning", "Nettoyage"), title: t("Cleaning and preparing data", "Nettoyer et préparer les données"), text: t("Missing values, wrong types and duplicates.", "Valeurs manquantes, mauvais types et doublons.") },
      ai: { short: "Classification", title: t("Classification: predicting a category", "Classification : prédire une catégorie"), text: t("Yes or no, spam or not, and where to draw the line.", "Oui ou non, spam ou pas, et où placer la limite.") },
    },
    {
      data: { short: t("Exploring", "Exploration"), title: t("Exploratory data analysis", "Analyse exploratoire des données"), text: t("Question a dataset and back each finding with numbers.", "Interroger des données et appuyer chaque constat sur des chiffres.") },
      ai: { short: t("Choosing a model", "Choisir un modèle"), title: t("Choosing a model", "Choisir un modèle"), text: t("Overfitting, validation and tuning.", "Surapprentissage, validation et réglages.") },
    },
    {
      data: { short: t("Charts", "Graphiques"), title: t("Data visualisation", "Visualisation des données"), text: t("Clear charts with Matplotlib and seaborn.", "Des graphiques clairs avec Matplotlib et seaborn.") },
      ai: { short: t("Finding groups", "Trouver des groupes"), title: t("Unsupervised learning", "Apprentissage non supervisé"), text: t("Find groups and odd cases without any labels.", "Trouver des groupes et des cas atypiques, sans étiquettes.") },
    },
    {
      data: { short: t("Your project", "Votre projet"), title: t("Your question, your data", "Votre question, vos données"), text: t("Pick a subject you care about and plan the work.", "Choisissez un sujet qui vous tient à cœur et préparez le travail.") },
      ai: { short: "", title: t("Put a model online", "Mettre un modèle en ligne"), text: t("Turn a model into a small app with Gradio.", "Transformer un modèle en petite application avec Gradio.") },
    },
    {
      data: { short: t("Presentation", "Présentation"), title: t("Present your project", "Présenter votre projet"), text: t("Show what you found and discuss it with the group.", "Montrez vos résultats et discutez-en avec le groupe.") },
      ai: { short: "", title: t("Show your model", "Montrer votre modèle"), text: t("What it does, where it fails, and what you recommend.", "Ce qu'il fait, où il se trompe, et ce que vous recommandez.") },
    },
  ];
}

export type Week = ReturnType<typeof getWeeks>[number];
