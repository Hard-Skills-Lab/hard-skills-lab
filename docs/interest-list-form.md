# Interest list form ("Stay updated")

Every main button on the site opens this form while applications are closed
(`applicationsOpen: false` in `src/content/site-config.ts`).

Make two Google Forms, one in English and one in French, like the Cohort 1
application forms, and link both to the same spreadsheet. Then paste their
links into `waitlistUrls` in `src/content/site-config.ts` (add `?hl=fr` to the
French link).

Settings: no sign-in required, collect no email automatically (the form asks
for it), one response is enough.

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
