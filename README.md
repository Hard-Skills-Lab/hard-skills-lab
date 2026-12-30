# Hard Skills Lab website

The website of Hard Skills Lab: free, live, online data and AI training, in English and French. Live at https://hardskills-lab.org

Built with [Astro](https://astro.build) and Tailwind CSS. No framework in the browser, only a few lines of JavaScript for the menu, the theme and the 8-week map.

## Run it on your computer

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev      # then open http://localhost:4321
npm run build    # writes the final site to dist/
```

A push to `main` publishes the site by itself (GitHub Actions). Work on another branch and open a pull request.

## Where to change things

All texts and links are in `src/content/`. English and French sit side by side, like this: `t("English text", "Texte français")`.

| I want to change | File |
| --- | --- |
| The videos, the next dates, the 8 weeks | `classes.ts` |
| The home page | `home.ts` |
| The classes page | `classes-page.ts` |
| The Cohort 2 band | `cohort.ts` |
| The programme page | `programme.ts` |
| The team | `team.ts` |
| The events | `events.ts` |
| The menu, the top bar, the footer, the "never ask for money" band | `site-content.ts` |
| The forms, the social links, opening applications | `site-config.ts` |
| The address of a page | `pages.ts` |

### After each weekend

1. In `classes.ts`, add the video id and length of each class under `videos`. The classes page then shows the newest week, and the week on the map gets its "Watch the class" link.
2. In the same file, write the next dates in `getNextClasses`. Old dates hide by themselves.

### Add an event

In `events.ts`. Without a `date` the event stays under "Coming up". Write the speaker's name only when they agree. With no event, the page says that the first one is on its way.

### Add a photo to the team page

Put it in `src/assets/team/` (square, at least 520 pixels wide, face in the middle), import it at the top of `team.ts` and set `photo` for that person. Without a photo the page shows initials.

### Open applications

In `site-config.ts`, put the new forms in `applicationUrls`, then set `applicationsOpen` to `true`. The Cohort 2 button then opens the application form.

## How the code is organised

- `src/pages/` holds the addresses. `[lang]/index.astro` is the home page, `[lang]/[page].astro` the others.
- `src/layouts/` holds the `<head>` (`BaseLayout`) and what every page shares (`PageLayout`).
- `src/components/` holds the pages and their parts.
- `src/styles/global.css` holds the colours, the dark theme and the text styles.
