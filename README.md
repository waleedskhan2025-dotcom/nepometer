# The Headstart Index

> How much of a head start did life give you?

An interactive web quiz that measures **relative privilege** — the structural
head start you began with, before any of your own choices. Nepotism is one
component; so are childhood economics, education, family wealth, and the
sociocultural headwinds some people push against while others never have to.

https://waleedskhan2025-dotcom.github.io/nepometer/

> The repo/URL stays `nepometer`; only the user-facing branding is "The Headstart Index."

## What it measures

29 questions across four sections, each contributing a category subscore:

- **Foundation** — childhood economics & education (58 pts)
- **Education & Launch** — college, internships, career entry, connections (94 pts)
- **The Big Leagues** — family wealth & power, the high-weight "Exodia" block (150 pts)
- **Headwinds** — sociocultural barriers: identity, health, immigration, caregiving, justice (71 pts)

**Max score: 373.** Economic/class factors dominate by design — about **81%**
of total points (≈68/32 economic-vs-sociocultural once the Big Leagues tail is
excluded). The Headwinds section is deliberately weighted below the economic
factors, and is phrased as *absence of a barrier* ("never something you had to
think about") rather than as an accusation.

## Scoring

`percentage = round(score / maxScore × 100)`, where `maxScore` is the dynamic
sum of every question's maximum weight (**373**). There is no `TARGET_SCORE`
fudge factor — the old version divided by 400 against a true max of 523, which
inflated every score by ~30%.

A consequence of the weighting: **maxing every non–Big Leagues answer lands you
at exactly 60%** (223/373) — the bottom of the Silver Spoon tier. The top tiers
are reserved for genuine inherited wealth and power, not merely a stable,
well-supported upbringing.

The results screen shows the headline percentage plus a **four-bar category
breakdown** (Foundation / Launch / Wealth / Headwinds), so the
economic-vs-sociocultural weighting is legible instead of hidden inside one
opaque number.

## Tiers

| Score | Tier | |
|---|---|---|
| 80–100% | **Platinum Launchpad** 🚀 | The keys, the car, and a full tank. |
| 60–79% | **Silver Spoon** 🥄 | Significant tailwinds; doors already unlocked. |
| 40–59% | **Running Start** 🏃 | A real boost in key places, mixed with stretches you covered alone. |
| 20–39% | **Modest Tailwind** 🍃 | Mostly your own engine, with some support at key moments. |
| 0–19% | **Headwinds** 💪 | Built against the wind. |

## The Big Leagues floor

The six **Big Leagues** questions (internally "Exodia") carry extreme weight and
identify the most concentrated forms of inherited advantage:

1. Trust fund / inheritance (7-figure+ family wealth)
2. Family business (major corporation / industry leader)
3. Public-figure family member (national/international name)
4. Roles or ownership stakes handed over via family
5. Property portfolio (4+ properties)
6. An indefinite family financial safety net

Answering one of these at its **maximum** option ("nuclear") triggers a **tier
floor**, implemented in a single flag-driven `applyTierFloor()` (the question
carries `isExodia: true`; a nuclear answer = the max-weight option):

- **1 nuclear answer** → minimum **60%** (Silver Spoon floor)
- **2+ nuclear answers** → minimum **80%** (Platinum Launchpad floor)

So a seven-figure trust fund means you **cannot** score as self-made, regardless
of your other answers. When a floor is applied, the results screen says so.

## Getting Started

Pure HTML/CSS/JavaScript — no dependencies or build step. Open `index.html`, or
visit the GitHub Pages URL above. To run locally, serve the folder with any
static server (e.g. `python -m http.server`) so the `<script src>` files load.

## Project Structure

```
nepometer/
├── index.html           # Markup, meta tags, SVG glyph
├── app.js               # Quiz logic: flow, scoring, tier floor, results
├── questions.js         # The 29-question data set (schema + weights + categories)
├── styles.css           # Styling, animations, responsive + reduced-motion
├── assets/
│   ├── favicon.svg       # Gold gauge glyph on navy
│   └── og-image.svg      # 1200×630 social share image
├── README.md
├── QUIZ_STRUCTURE.md     # Section structure & weighting philosophy
├── DEPLOYMENT.md
└── .github/workflows/    # Auto-deploy + PR checks
```

## Question schema

Each question in `questions.js`:

```js
{
  question: "…",
  answers: ["…", "…", "…", "…"],
  weights: [0, 4, 9, 14],
  category: "foundation" | "launch" | "wealth" | "headwinds",
  isExodia: true            // present only on the Big Leagues block
}
```

Exodia behavior and category subscores are derived from these fields — there are
no hardcoded question-index arrays.

## Accessibility & UX

- Keyboard navigation: number keys **1–4** select answers, **Enter** advances,
  **←** goes back; gold `:focus-visible` outlines throughout.
- Selected answers show a left accent bar in addition to the glow (colorblind-safe).
- Honors `prefers-reduced-motion`; particle count is reduced on small viewports.
- A **Back** button restores your previous answer; a progress bar with section
  ticks and per-section interstitials segment the run.

## Technologies Used

- **HTML5** — semantic structure
- **CSS3** — animations, gradients, glassmorphism, responsive design
- **Vanilla JavaScript (ES6+)** — quiz flow, dynamic scoring, color interpolation

## License

Open source, for educational and entertainment purposes.

## Acknowledgments

Inspired by discussions around privilege, relative advantage, and the role of
family wealth and connections in life and career outcomes.
