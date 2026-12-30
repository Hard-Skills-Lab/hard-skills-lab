# Interest list form ("Stay updated")

The Cohort 2 button on the home page opens this form while applications are closed
(`applicationsOpen: false` in `src/content/site-config.ts`).

Until its links are filled in, those buttons open an email to
contact@hardskills-lab.org instead (subject "Hard Skills Lab: Stay updated"),
so no visitor hits a dead link. Read that inbox until the forms are live.

## Setup steps

Two forms, one in English and one in French, like the Cohort 1 application
forms, both writing to one spreadsheet.

1. **Create the English form.** In the shared drive (Cohort 1 > Google Form, or
   a new "Interest list" folder), New > Google Forms > Blank form. Fill in the
   title, description and five questions from the English table below. For
   question 2, open ⋮ > Response validation > Text > Email.
2. **Settings** (Settings tab):
   - Responses > Collect email addresses: **Do not collect** (question 2 asks
     for it).
   - Responses > Limit to 1 response: **off**, so visitors need no Google
     sign-in.
   - Presentation > Confirmation message: paste the English one below.
3. **Link a spreadsheet.** Responses tab > Link to Sheets > Create a new
   spreadsheet, named "Interest list".
4. **Create the French form.** On the English form, ⋮ > Make a copy, then
   translate every text using the French table. The copy is not linked to the
   sheet: Responses > Link to Sheets > **Select existing spreadsheet** >
   "Interest list". It adds a second tab for the French answers.
5. **Test each form.** Open it in a private window (Send > link icon, or the
   eye icon), submit one test answer and check it lands in the sheet. Delete
   the test rows afterwards.
6. **Copy the links.** Send > link icon. Untick "Shorten URL" to get the full
   `https://docs.google.com/forms/d/e/.../viewform` link. Add `?hl=fr` to the
   French one so Google's own labels are French too.
7. **Paste them into the site.** In `src/content/site-config.ts`:

   ```ts
   waitlistUrls: {
     en: "https://docs.google.com/forms/d/e/<english id>/viewform",
     fr: "https://docs.google.com/forms/d/e/<french id>/viewform?hl=fr",
   },
   ```

   Run `npx astro build`, open `/en/` and `/fr/`, click "Stay updated" and
   check it opens the right form in a new tab. Commit and merge to `main` to
   deploy.

Each language is independent: if only one form is ready, fill in that link
and the other page keeps the email fallback.

## English

**Title:** Hard Skills Lab: stay updated

**Description:** Applications for Cohort 1 are closed. Leave your details and
we will email you when applications for the next cohort open. We use your
details only to keep you informed about Hard Skills Lab. Email
contact@hardskills-lab.org to have them deleted.

| # | Question | Type | Required |
|---|---|---|---|
| 1 | Full name | Short answer | Yes |
| 2 | Email address | Short answer, validation: email | Yes |
| 3 | Country | Short answer (or dropdown of African countries + "Other") | Yes |
| 4 | Preferred language | Multiple choice: English, French | Yes |
| 5 | What interests you most about the program? | Paragraph | No |

**Confirmation message:** Thank you! We will email you as soon as applications
for the next cohort open.

## French

**Titre :** Hard Skills Lab : restez informé

**Description :** Les candidatures pour la cohorte 1 sont closes. Laissez vos
coordonnées et nous vous écrirons dès l'ouverture des candidatures pour la
prochaine cohorte. Nous utilisons vos informations uniquement pour vous tenir
informé de Hard Skills Lab. Écrivez à contact@hardskills-lab.org pour les faire
supprimer.

| # | Question | Type | Obligatoire |
|---|---|---|---|
| 1 | Nom complet | Réponse courte | Oui |
| 2 | Adresse e-mail | Réponse courte, validation : e-mail | Oui |
| 3 | Pays | Réponse courte (ou liste des pays africains + « Autre ») | Oui |
| 4 | Langue préférée | Choix multiples : anglais, français | Oui |
| 5 | Qu'est-ce qui vous intéresse le plus dans le programme ? | Paragraphe | Non |

**Message de confirmation :** Merci ! Nous vous écrirons dès l'ouverture des
candidatures pour la prochaine cohorte.
