export const siteConfig = {
  siteUrl: 'https://hardskills-lab.org',

  // True: every main button says "Apply to the cohort" and opens the
  // application form in a new tab. False: it says "Stay updated" ("Join the
  // interest list" in the header) and opens the interest list form instead.
  // Cohort 1 applications closed on 1 December 2026.
  applicationsOpen: false,

  // Cohort 1 application forms. Both are in the shared drive (Cohort 1 >
  // Google Form) and write to the same Cohort 1 applications spreadsheet.
  // Each page opens the form in its own language. hl=fr also puts Google's
  // own labels (Submit, Your answer...) in French when the browser is in
  // English. hl=en has no effect on a French browser, so it is left out.
  applicationUrls: {
    en: 'https://docs.google.com/forms/d/e/1FAIpQLSc_UrSsFstUv35aQRWBXdJb7zywwUwsq8h82Su1BMTQqAPOPg/viewform',
    fr: 'https://docs.google.com/forms/d/e/1FAIpQLScbQMLK1RJbsXtKkwSCdA5GDYR3bciJwN4PJ75o5mT6gWrm9g/viewform?hl=fr',
  },

  // Interest list forms ("Stay updated"), one per language, both writing to
  // the same spreadsheet. Questions: docs/interest-list-form.md
  // Paste each form's link here (add ?hl=fr to the French one, as for the
  // application form). While a link is empty, the buttons on that page open
  // an email to social.email instead, so they never lead nowhere.
  waitlistUrls: {
    en: 'https://forms.gle/TFFzjZmK7CHWgdMv5',
    fr: 'https://forms.gle/TFFzjZmK7CHWgdMv5',
  },

  social: {
    // TODO: Add real social URLs when available
    email: 'contact@hardskills-lab.org',
    youtube: 'https://www.youtube.com/@hardskillslab',
    linkedin: 'https://www.linkedin.com/company/hardskillslab',
    instagram: 'https://www.instagram.com/hardskillslab/',
    // Page created on 30 October 2026. Switch to facebook.com/hardskillslab
    // once the Page has that username.
    facebook: 'https://www.facebook.com/profile.php?id=61596057390478',
  },
} as const;

export type Language = 'en' | 'fr';
