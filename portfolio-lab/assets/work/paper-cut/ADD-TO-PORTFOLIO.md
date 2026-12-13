# Paper Cut: add to the portfolio

Everything for the Paper Cut project is in this folder, `assets/work/paper-cut/`. This file says what each piece is and how to add Paper Cut to the Work section as another project, next to Props and Ozone.

## What Paper Cut is

Paper Cut is a **concept** landing page, not client work. It's a made-up startup that finds the small UX annoyances in a product ("paper cuts": a button that ignores the first tap, a form that forgets what you typed), ranks them by a pain score, and sends the team one short "cut list" every Monday in Slack, Linear or Jira. The goal was a page whose whole look comes from its name: paper, a cutting mat, a craft knife, and one red colour for the cut.

- **Type:** Concept
- **Kind:** Landing page
- **Role:** Design, copy, build
- **Year:** 2026
- **Real client:** no, so use `real: false` so the case study says "concept".

## Files

| Path | What it is | Size |
|---|---|---|
| `cover.jpg` | Poster for the Work list and the case-study cover. The hero at 3:4. | 1800×2400 |
| `logo.png` | The Paper Cut mark: a cream paper square split by a diagonal cut with a red sliver in the gap. Transparent background, exact brand colours (#F3F1EC paper, #E5372C red). Use this one for anything larger than the nav. | 1024×1024 |
| `desktop/01-hero.jpg` … `desktop/10-footer.jpg` | Every section of the page as one desktop screen, in page order. | 2880×1800 (16:10) |
| `phone/*.jpg` | Seven sections as iPhone screens. The numbers match the desktop files. | 1170×2532 |
| `site/` | The whole working website. Open `site/index.html` to click through it. It also holds `images/logo.svg`, the vector version of the mark. | |

### Desktop sections, in order

1. **01-hero**: "Every product has paper cuts. We find them first." on a cutting-mat grid with a ruler, beside a sliced paper screen and a craft knife.
2. **02-problem**: "Small *cuts* add up fast", with a tiny photo of a sliced card set inside the headline.
3. **03-product**: the app window: a ranked cut list on the left, the top cut's details on the right (pain chart, status, steps to reproduce, "Send to Linear").
4. **04-features**: "Find it, rank it, fix it." with four feature tabs on the left and the matching product view on the right.
5. **05-proof**: a red customer-quote card next to a "+14 hrs" stat card.
6. **06-loop**: "Close the *loop*, one cut at a time", with a taped paper loop inside the headline and four numbered steps.
7. **07-details**: "Built for teams who *sweat the details*", a 3×2 grid of features, each with a small mock screen built in code.
8. **08-pricing**: plans named after paper weights: Scrap (80 gsm), Card (160 gsm) and Board (300 gsm).
9. **09-signup**: "Your users already *feel* the cuts", with an email signup.
10. **10-footer**: links over torn-paper hills split by a glowing red cut, with a giant faint "paper cut" watermark running off the bottom.

### Phone screens

`01-hero`, `02-problem`, `03-product`, `04-features`, `08-pricing`, `09-signup`, `10-footer`.

## Suggested `projects` entry (main.js)

```js
{
  title: "Paper Cut", real: false, kind: "Landing page", year: "2026", client: "Concept", role: "Design, copy, build",
  blurb: "A landing page for a made-up startup that finds the small annoyances in a product, the button that ignores your first tap or the form that forgets, and sends the team one short list to fix every week. I built the whole look out of the name: paper, a cutting mat, a craft knife and one red for the cut.",
  link: { href: "assets/work/paper-cut/site/index.html", text: "Open the live page" },
  poster: `<img src="assets/work/paper-cut/cover.jpg" alt="Paper Cut landing page hero">`,
},
```

As with Ozone, other projects use SVG posters, so check that an `<img>` poster works with the reveal effect, or wrap the cover in the same `svg()` helper.

## Suggested case study (STUDIES["Paper Cut"])

Same website-shaped study as Ozone: full-width 16:10 desktop screens, with phone screens beside them.

1. **Brief**: "Make a landing page for a startup called Paper Cut. Neutral colours, with paper tones or a red for blood, and the design should match the name. What the company does was up to me."
2. **Idea**: "A paper cut is tiny, but you feel it all day. So Paper Cut finds the tiny problems users feel but never report, and the page is made of the same stuff: paper sheets on a cutting mat, and one red that only shows up where something got cut."
3. **The page, screen by screen**: `desktop/01` to `desktop/10` stacked full width.
4. **On a phone**: `phone/01`, `03`, `04`, `08`, `10` in a row.
5. **Decisions**
   - **The name is the whole brand:** cutting-mat grid and ruler in the hero, prices named after paper weights (80, 160 and 300 gsm), a torn-paper footer, and a logo that is just a cut square.
   - **Red only means "cut":** it is the one bright colour, used for the cut itself, pain scores and the main buttons, so the eye always lands on the problem.
   - **Real-looking product instead of icons:** the app window, live event feed, pain bars and the Monday Slack message are all built in code, so the product is shown, not described.
   - **Big headlines with one serif word:** each section has a big sans headline with one italic serif word that carries the point ("*add up*", "*feel*").
   - **Fewer images:** only four AI images on the whole page (hero, footer and two tiny objects inside headlines). Everything else is HTML and CSS.
   - **A footer that fits one screen:** links, the illustration and a giant watermark wordmark all fit in a single screen, so nothing gets left behind when you scroll down.
6. **Next**: "Give it a real product to point at: real cut lists from a real app, real numbers and customer quotes, and a working signup."

## Honesty notes (keep these true on the portfolio)

- It's a **concept**: the company, the customer (Maya Okonkwo at "Fernbook"), her quote, the "+14 hrs" stat, the $29 price and every number in the product mockups are **made up** for the portfolio. None of it refers to a real person or company.
- The photos and illustrations were **AI-generated**: the hero (paper sheet sliced on a cutting mat) with the Gemini image model via Figma; the footer (torn-paper hills with the red slit) and the two small headline objects (sliced card and taped paper loop) by Akira in Nano Banana, from prompts written during the build.
- The logo was generated by Akira in Nano Banana, then redrawn by hand as a clean SVG (the `logo.png` here is rendered from that SVG).
- The layout takes cues from editorial dark SaaS sites, Dovetail in particular (huge centered headlines with small objects inside them, feature tabs with a product view, a bold quote card next to a stat), and the footer from reference footers Akira collected. All copy, images, colours and layout are Paper Cut's own.

## Ask for the portfolio chat

> Add Paper Cut as a project in the Work section using `assets/work/paper-cut/ADD-TO-PORTFOLIO.md`. It's a concept landing page, so mark it as a concept. Use `cover.jpg` as the poster and build a website-shaped case study from the `desktop/` and `phone/` screens, the same way as Ozone.
