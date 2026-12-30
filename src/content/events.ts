import type { Language } from "./site-config";
import { translator } from "./translate";

export interface HslEvent {
  kind: "live" | "recorded";
  title: string;
  text: string;
  // For example "Saturday 6 February, 2 pm GMT"
  when: string;
  // Day of the event, for example "2027-02-06". Leave it out while the date is
  // not fixed: the event then stays under "Coming up".
  date?: string;
  // Drawing shown next to the event (see EventFeature.astro)
  picture?: "robot";
  speaker?: string;
  // Link to the live or, afterwards, to the video
  href?: string;
}

// Add a speaker's name only when they agree to have it here. Each language has its own events. After its
// day an event moves to "Past events" the next time the site is published.
//
//   { kind: "live", title: "...", text: "...", when: "...", date: "2027-02-06", speaker: "...", href: "https://youtu.be/..." },
const events: Record<Language, HslEvent[]> = {
  en: [
    {
      kind: "live",
      title: "Robotics for beginners",
      text: "How does a robot see, decide and move? A first look with a guest speaker. You don’t need any experience.",
      when: "We are preparing it. Date and speaker to be confirmed.",
      picture: "robot",
    },
  ],
  fr: [],
};

export function getEvents(lang: Language) {
  const t = translator(lang);
  const today = new Date().toISOString().slice(0, 10);
  const list = events[lang];

  return {
    meta: {
      title: t("Events | Hard Skills Lab", "Événements | Hard Skills Lab"),
      description: t(
        "Free live sessions and recorded lectures on one tech subject at a time, open to anyone.",
        "Des sessions en direct et des conférences filmées, gratuites et ouvertes à tous, sur un sujet tech à la fois.",
      ),
    },
    upcoming: list.filter((event) => !event.date || event.date >= today),
    past: list.filter((event) => event.date && event.date < today),
    kicker: t("Events and special lectures", "Événements et conférences"),
    title: t("One subject, one session", "Un sujet, une session"),
    intro: t(
      "Our weekly classes follow a programme. Events don't. Each one stands on its own, it is free, and anyone can join.",
      "Nos cours suivent un programme. Les événements, non. Chacun se suffit à lui-même, il est gratuit et ouvert à tous.",
    ),
    comingUp: t("Coming up", "À venir"),
    empty: {
      title: t("Our first event is on its way", "Notre premier événement se prépare"),
      text: t("We will announce the subject, the speaker and the date on our YouTube channel.", "Nous annoncerons le sujet, l'intervenant et la date sur notre chaîne YouTube."),
      button: t("Subscribe to hear the date", "S'abonner pour connaître la date"),
    },
    kinds: {
      live: t("Live session", "Session en direct"),
      recorded: t("Recorded lecture", "Conférence filmée"),
    },
    open: t("Open the event", "Voir l'événement"),
    watch: t("Watch the video", "Voir la vidéo"),
    kindsTitle: t("Two kinds of events", "Deux types d'événements"),
    liveText: t("On YouTube, at a set date and time. Ask your questions in the chat and the speaker answers.", "Sur YouTube, à une date et une heure précises. Posez vos questions dans le chat, l'intervenant répond."),
    recordedText: t("A prepared and edited video on one subject. Watch it when you want.", "Une vidéo préparée et montée sur un seul sujet. Regardez-la quand vous voulez."),
    pastTitle: t("Past events", "Événements passés"),
    pastEmpty: t("None yet. Each event will stay here with its video and its speaker.", "Aucun pour le moment. Chaque événement restera ici, avec sa vidéo et son intervenant."),
    classes: t("Watch our classes", "Voir nos cours"),
    invite: {
      title: t("Is there a subject you could teach?", "Avez-vous un sujet à partager ?"),
      text: t("Any tech subject is welcome. Tell us what it is and who it is for.", "Tous les sujets tech sont les bienvenus. Dites-nous lequel, et à qui il s'adresse."),
      button: t("Propose a session", "Proposer une session"),
    },
  };
}
