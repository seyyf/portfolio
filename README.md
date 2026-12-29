# Seyf Mejri: portfolio

A loud, playful one-page portfolio that stays easy to scan. As you scroll, an old CRM screen breaks into pieces and a new one is built from them. Work, Experience, Skills, Contact and the CV are always one click away.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page prerendered)
npm start          # serve the production build
```

Stack: Next.js 16 (App Router), TypeScript, GSAP (ScrollTrigger, SplitText, ScrollTo), plain CSS in `app/globals.css`, Tailwind CSS v4 (the CV page), Mona Sans.

## Pages

| URL | What |
| --- | --- |
| `/` | Hero scene, work, experience, skills, contact form |
| `/work/<slug>` | Case studies: `educaro`, `global-enr`, `fripa` |
| `/cv` | A plain one-page A4 résumé with "Print / Save as PDF" |

URLs of the previous design (`/missions/*`, `/stats`, `/contact`) redirect; see `next.config.ts`.

## Where things live

| What | Where |
| --- | --- |
| Name, intro, education, languages, hobbies, CV path | `data/profile.ts` |
| Jobs, case studies, client websites | `data/work.ts` |
| Skills and where each was used | `data/skills.ts` |
| Colours, type and all styles | `app/globals.css` |
| Home page sections | `components/home/` |
| Every scroll and pointer animation | `components/home/scenes.ts` |
| The playable pictures (CRM hub, ordering, swiping) | `components/demos/` |
| Contact form, its rules, its route | `components/home/ContactForm.tsx`, `lib/contact.ts`, `app/api/contact/route.ts` |
| Site URL and share metadata | `lib/site.ts` |

Facts come from `cv.md`. Never invent numbers. The phone number must not appear on the site.

## Contact form (Formspree)

The form posts to `/api/contact`, which validates the message (20 KB limit, hidden trap field for bots) and forwards it to Formspree with Reply-To set to the visitor.

1. Create a form at [formspree.io](https://formspree.io) and confirm its email address.
2. In the form's **Settings**, turn **reCAPTCHA off**: messages are sent from the server, so a captcha would make Formspree reject them.
3. Put the endpoint (or just its ID) in `.env.local` as `FORMSPREE_ENDPOINT` and restart. When deploying, add the same variable in the host's settings.

If it isn't set, or Formspree is down, the form keeps the visitor's text and offers a prefilled email instead.

## How the motion works

- A small script in `app/layout.tsx` adds `anim` to `<html>` unless the visitor prefers reduced motion. Without it, the page is a normal, still page.
- `components/home/HomeMotion.tsx` loads GSAP after the page is interactive and starts `scenes.ts`. Leaving the page undoes everything. If the scenes fail to load, the page falls back to the still version.
- The share image, `app/opengraph-image.png`, is a 1200x630 screenshot of the top of the home page.

## Earlier builds

Design mockups are in `design/concepts/` (this site is `e-in-pieces.html`). The previous design, "Open World", is in git history up to commit `cd06a67`. Older ones are in `design/archive/` on this machine and in git history.
