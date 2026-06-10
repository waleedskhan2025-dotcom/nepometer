# Nepometer → "The Headstart Index" Redesign Spec

> Implementation spec for Claude Code. This document is the source of truth
> for the rebrand, question rewrite, re-weighting, scoring overhaul, and
> visual refresh. All decisions in Section 7 are CONFIRMED by the
> maintainer — implement everything exactly as written.

---

## 1. Rebrand

**Problem:** "Nepo Baby Calculator" implies the quiz only measures nepotism.
It actually measures relative privilege; nepotism is one component.

**New name (CONFIRMED):** **The Headstart Index**
- Tagline: "How much of a head start did life give you?"
- Repo/URL can stay `nepometer` — only user-facing branding changes.
- Update: `<title>`, h1, all SEO/OG/Twitter meta tags, README title,
  thermometer label ("Headstart Score"), start-screen copy.

**Alternative names considered and rejected:** Tailwind Meter,
Launchpad Index, Privilege-o-Meter.

### New tier names (replace Nepo Baby tiers)

| Score | Tier | Result message (tone: wry but not moralizing) |
|---|---|---|
| 80–100% | **Platinum Launchpad** | "Life handed you the keys, the car, and a full tank. Where you drove it is still yours — but the starting line was very far forward." |
| 60–79% | **Silver Spoon** | "Significant tailwinds. Many doors were already unlocked; you still had to walk through them." |
| 40–59% | **Running Start** | "A real boost in key places — stable foundation, some connections — mixed with stretches you covered on your own." |
| 20–39% | **Modest Tailwind** | "Mostly your own engine, with some family support smoothing the road at key moments." |
| 0–19% | **Headwinds** | "You built this against the wind. Most of the structural advantages this quiz measures weren't available to you." |

---

## 2. Scoring system overhaul

### Remove the TARGET_SCORE hack
- Current code computes `percentage = score / 400` while true max is 523.
  This inflates all scores ~30% and lets users hit 100% while leaving
  123 points on the table.
- **New rule:** `percentage = Math.round(score / maxScore * 100)` where
  `maxScore` is the dynamic sum of max weights (already computed in code).
- With the weights below, a user who maxes every non-Exodia question lands
  at ~60% (Silver Spoon) — extreme tiers are reserved for extreme wealth.
  This is intentional and replaces the need for TARGET_SCORE.

### Exodia tier floors — keep, but fix fragility
- Replace hardcoded indices `[31,32,33,34,35,36]` (appears in BOTH
  `updateThermometer()` and `showResults()`) with a data-driven flag:
  each Exodia question object gets `isExodia: true`.
- Detection: an Exodia question answered at its max weight = "nuclear."
- Floors unchanged: 1 nuclear → min 60%; 2+ nuclear → min 80%.
- Extract the duplicated floor logic into one shared function
  `applyTierFloor(percentage)` used by both the thermometer and results.

### Category subscores (new)
Each question gets a `category` field:
- `"foundation"` — childhood economics & education
- `"launch"` — college, internships, career entry, connections
- `"wealth"` — Exodia block (family wealth/power)
- `"headwinds"` — sociocultural barriers (identity, health, immigration, etc.)

Results screen shows a per-category breakdown bar (percentage of that
category's max). This makes the econ-vs-sociocultural weighting legible
to the user instead of one opaque number.

---

## 3. Question set (final: 30 questions, down from 37)

**Weighting philosophy (per maintainer intent):** economic/class factors
dominate. Of 373 total points: economic = 302 (81%), sociocultural = 71 (19%).
Excluding the Exodia tail, the everyday split is 152 econ vs 71 socio (~68/32).
The 20 current sociocultural questions are consolidated to 8; weights cut
roughly in half relative to economic questions.

**Verbiage principles:**
- Questions phrased neutrally; the snark lives in answer options & results,
  not in the questions themselves.
- Highest-privilege options stated matter-of-factly, not accusatorially
  (people answer honestly when they don't feel judged mid-question).
- Reduce US-centric phrasing where cheap to do so ("college" → keep, it's
  the audience; but avoid US-only program names).

### SECTION A — Foundation (category: "foundation") — 58 pts

**A1.** What best describes your family's financial situation growing up?
- Struggled to make ends meet / faced eviction or food insecurity — **0**
- Got by, but money was a constant source of stress — **4**
- Comfortable — needs always met, some extras — **9**
- Wealthy — money was never a consideration — **14**

**A2.** Did your childhood neighborhood have well-funded schools, low
pollution/crime, and easy access to healthy food?
- No to all — **0** | Mixed — **3** | Mostly yes — **5** | Yes to all — **8**

**A3.** What is your parents' highest level of education?
- High school or less — **0**
- Some college / associate degree / trade certification — **3**
- Bachelor's degree — **5**
- Advanced degree (Master's, PhD, JD, MD, MBA) — **8**

**A4.** What kind of high school did you attend?
- Underfunded public school — **0**
- Solid public school — **3**
- Private, magnet, or selective school — **6**
- Elite private school ($40k+/year) — **10**

**A5. (NEW)** Growing up, did you have paid enrichment — tutors, test prep,
music lessons, travel teams, summer camps/programs?
- None of that — **0**
- Occasionally, when the budget allowed — **3**
- Regularly — at least one most years — **6**
- All of it, whenever useful — tutors, prep courses, the works — **10**

**A6. (NEW)** Did your family rely on financial help flowing *from* you —
working to contribute to household bills, or sending money to relatives?
- Yes — I supported family before/while building my own life — **0**
- Sometimes — contributed during hard stretches — **3**
- Rarely — helped out by choice, not necessity — **6**
- Never — support only ever flowed toward me — **8**

### SECTION B — Education & Launch (category: "launch") — 94 pts

**B1.** How was your college/university paid for? (Skip-equivalent: "Didn't
attend" scores same as first option)
- Scholarships, grants, loans, and/or my own work — **0**
- Mostly loans/work with some family help — **4**
- Parents paid most or all tuition — **9**
- Family paid everything — tuition, rent, and living expenses — **14**

**B2. (NEW)** How much student debt did you graduate with (or carry now)?
- Six figures, or still a major monthly burden — **0**
- Significant, but manageable — **2**
- A small amount, paid off quickly — **5**
- None — **8**

**B3.** Were you able to take unpaid internships?
- No — I needed paid work — **0**
- One, by stretching thin — **3**
- Multiple — **6**
- Multiple, in expensive cities, with family covering rent — **10**

**B4.** Gap year / extended travel before settling into work?
- No — straight to work out of necessity — **0**
- A short break I paid for myself — **2**
- A few months, family-funded — **4**
- A year-plus of "finding myself" on the family tab — **6**

**B5.** Living situation right after school?
- Paid my own rent (roommates, tight budget) — **0**
- Lived at home briefly to save — **3**
- Family subsidized my rent — **6**
- Lived free in family-owned property — **10**

**B6.** How did you land your first real job or internship?
- Cold applications, no connections — **0**
- School career fair / campus recruiting — **4**
- A family friend made an introduction — **8**
- A parent works at the company or runs the industry — **12**

**B7.** Have family connections helped your career since?
- No connections in my field — **0**
- Distant ones, rarely useful — **4**
- Parents know people in my industry — **8**
- Parents ARE people in my industry — **12**

**B8.** Your professional network today is…
- Built entirely from scratch — **0**
- Mostly mine, with a few family-adjacent contacts — **2**
- Meaningfully boosted by family — **5**
- Largely inherited — **8**

**B9. (NEW)** Has family money helped with major adult purchases — home
down payment, car, wedding, grad school?
- No help available — **0**
- Small one-time gifts — **4**
- Substantial help with at least one big purchase — **8**
- They'd cover (or have covered) all of the above — **12**

### SECTION C — Family Wealth & Power (category: "wealth", all isExodia: true) — 150 pts

> Keep the "Exodia" concept internally; user-facing section title:
> "The Big Leagues". Nuclear answer = max-weight option.

**C1.** Trust fund, inheritance, or accessible family wealth?
- None — **0**
- Modest (under $100k) — **8**
- Significant ($100k–$1M) — **16**
- Seven figures or more — **28** ☢️

**C2.** Does your family own or control a business?
- No — **0**
- Small local business — **6**
- Established regional business or franchise — **14**
- Major corporation or industry-leading company — **24** ☢️

**C3.** Is anyone in your immediate family a public figure?
- No — **0**
- Local community leader — **6**
- Regionally known politician, executive, or professional — **16**
- Household name — national/international figure — **28** ☢️

**C4.** Ever been offered a serious role or stake primarily via family?
- Never — **0**
- Introductions to opportunities — **8**
- Mid-level positions secured through family — **16**
- C-suite, board seats, or ownership handed over — **26** ☢️

**C5.** How many properties does your family own?
- Renting, or one home with a mortgage — **0**
- One home owned outright — **5**
- 2–3 properties (vacation home, rental) — **12**
- 4+ properties / real estate portfolio — **20** ☢️

**C6.** If your income vanished tomorrow, what happens?
- Serious financial hardship, fast — **0**
- Savings buy me a few months — **7**
- Family could float me temporarily — **15**
- Family could fund my lifestyle indefinitely without noticing — **24** ☢️

### SECTION D — Headwinds (category: "headwinds") — 71 pts

> Consolidates 20 questions (health ×4, immigration ×3, caregiving/justice ×2,
> identity ×4, gender/sexuality ×7) into 8. Per maintainer intent these are
> deliberately weighted below economic factors. Phrasing: highest score =
> absence of barrier, framed as "this was never something you had to think
> about" rather than as an accusation.

**D1.** Has disability, chronic illness, or mental health shaped your
education or career path? *(merges old Q12 + Q15)*
- Significantly — major impact on opportunities — **0**
- Moderately — needed accommodations, fought for some — **3**
- Mildly — manageable with occasional support — **6**
- Not a factor — **9**

**D2.** How accessible have healthcare and mental health care been for you?
*(merges old Q13 + Q14)*
- Often went without needed care — **0**
- Patchy — cost or coverage gaps — **2**
- Generally accessible with effort — **4**
- Always covered, never a worry — **7**

**D3.** Citizenship/immigration status where you live and work?
*(merges old Q16 + Q18)*
- Undocumented or precarious — **0**
- Temporary visa tied to employment/renewal — **3**
- Permanent resident — **6**
- Citizen — status never a factor — **9**

**D4.** Is your native language the dominant professional language where
you work?
- No — real barriers in professional settings — **0**
- Bilingual; accent/language occasionally an issue — **2**
- Mostly seamless — **4**
- Native speaker; never a thought — **6**

**D5.** Major caregiving responsibilities (children, parents, siblings)
affecting your education or career?
- Heavy, from a young age — **0**
- Substantial at times — **3**
- Some, manageable with support — **5**
- None / always had paid or family help — **8**

**D6.** Has the criminal justice system touched you or your immediate family
in ways that affected opportunities?
- Incarceration (self/family) with lasting impact — **0**
- Arrests or legal issues creating some barriers — **3**
- Minor encounters, little lasting effect — **5**
- Never a factor — **8**

**D7.** In professional spaces, how much extra work does your identity
require — code-switching, name issues, being treated as a spokesperson
for your race/ethnicity? *(merges old Q22–Q25)*
- Constant, exhausting effort — **0**
- Regular — **3**
- Occasional — **6**
- Never had to think about it — **9**

**D8.** Has your gender identity or sexual orientation affected work,
family support, or personal safety? *(merges old Q26–Q32)*
- Significantly — hiding, lost support, or safety concerns — **0**
- Real friction in at least one of those areas — **3**
- Minor, occasional considerations — **6**
- Never a factor in any of them — **9**

### Totals check
- Foundation: 58 | Launch: 94 | Wealth (Exodia): 150 | Headwinds: 71
- **Max score: 373** | Economic share: 302/373 ≈ 81% (68/32 excluding Exodia)
- Sanity check: max everything except Exodia → 223/373 = **60%** (Silver
  Spoon floor) — exactly the intended behavior with no TARGET_SCORE hack.

---

## 4. UX & visual improvements

### Must-have
1. **Back button.** The scoring code already supports re-answering
   (subtracts prior score) — expose a "← Back" control next to "Next".
   Restore the previously-selected answer's highlight when revisiting.
2. **Progress bar** across the top of the card (replaces nothing; the
   thermometer stays). Thin gold bar, fills by question count, with four
   subtle section tick marks. Question counter becomes "Question 7 of 30 ·
   Education & Launch".
3. **Section interstitials.** One-line card between sections, e.g.
   "Part 3: The Big Leagues — where the thermometer earns its keep."
   Single tap to continue. Keeps the 30-question run feeling segmented.
4. **Results breakdown.** Under the headline score: four horizontal bars
   (Foundation / Launch / Wealth / Headwinds), each showing that category's
   percentage with a one-line caption. Animate bars on reveal.
5. **Share affordance.** "Copy my result" button producing text like:
   "I scored 64% on The Headstart Index — Silver Spoon 🥄. What's your
   head start? <url>". Use navigator.clipboard with a copied-state toast.
6. **Tier floor transparency.** When a floor was applied, show a small note:
   "Tier floor applied: a seven-figure trust fund caps how self-made
   anyone gets to claim they are."

### Polish
7. **prefers-reduced-motion:** wrap gradient shift, shimmer, particle float,
   and pulse animations in `@media (prefers-reduced-motion: no-preference)`.
8. **Particles:** reduce 30 → 12 on viewports under 600px (or skip
   entirely); they cost battery on mobile for little payoff.
9. **Keyboard navigation:** number keys 1–4 select answers; Enter advances;
   Left arrow = back. Add `:focus-visible` gold outlines on answer buttons —
   affordances are currently hover-only.
10. **Contrast pass:** body copy at `rgba(244,229,194,0.7–0.8)` on navy is
    borderline; lift secondary text to ≥ 0.85 alpha for WCAG AA.
11. **Answer buttons:** add A/B/C/D letter prefixes for scannability;
    keep left-aligned text.
12. **Favicon + og:image:** simple gold gauge glyph on navy; add a
    1200×630 `og:image` so shares don't render bare.
13. **Results count-up:** animate the percentage 0→N over ~800ms.
14. Keep the thermometer + mobile badge — they're the app's personality.
    Relabel "Nepo Score" → "Headstart Score".

### Visual identity (refine, don't replace)
The gold-on-navy glassmorphism is distinctive and on-theme (gilded =
privilege). Do NOT redesign from scratch. Refinements only:
- Tighten h1 to a single-line lockup with a small gauge glyph.
- Slow the h1 shimmer (3s → 6s) — current speed is distracting.
- Selected answer state: add a left gold accent bar in addition to the
  glow, so selection is visible to colorblind users.

---

## 5. Code restructuring

1. **Extract inline JS** from index.html into `app.js`, and question data
   into `questions.js` (plain `<script>` tags, no build step — preserve
   the zero-dependency GitHub Pages deploy).
2. Question schema: `{ question, answers[], weights[], category,
   isExodia? }`. Derive Exodia behavior from the flag; delete BOTH
   hardcoded `[31, 32, 33, 34, 35, 36]` arrays (one in
   `updateThermometer()`, one in `showResults()`).
3. Deduplicate tier-floor logic into a single `applyTierFloor(percentage)`
   used by thermometer and results.
4. **Delete `assets/questions.txt`** — stale 15-question copy of the data.
5. Back-button support: when re-showing an answered question, re-apply
   `.selected` to the stored answer index and enable Next.
6. Remove `TARGET_SCORE` entirely; use the existing dynamic `maxScore`.

---

## 6. Documentation updates

- **README.md:** new name/tagline, correct question count (30, currently
  wrongly stated as 28), new tier table, scoring explanation (true-max
  normalization, no TARGET_SCORE), category breakdown description. Keep
  the Exodia floor explanation, retitled "The Big Leagues floor".
- **QUIZ_STRUCTURE.md:** rewrite around the 4-section structure
  (Foundation / Launch / Wealth / Headwinds) including the weighting
  philosophy: economic ≈ 81% of total points including Exodia, 68/32
  excluding it.
- **index.html meta:** update `<title>`, description, keywords, all
  og:/twitter: tags with new name. Keep theme-color.

---

## 7. Confirmed decisions (approved by maintainer — implement as written)

1. **Name:** "The Headstart Index" — CONFIRMED. Repo stays `nepometer`;
   only user-facing branding changes.
2. **Econ/socio split:** 68/32 excluding Exodia (81/19 including) —
   CONFIRMED. Use the weights exactly as specified in Section 3; do not
   rebalance.
3. **Reverse-flow question (A6):** CONFIRMED — include the
   supporting-family/sending-money-home question as specified.
4. **Tone:** wry but not moralizing — snark lives in answer options and
   results copy, never in question stems. Replaces "Respect." /
   "cheat code for life" voice.
5. **Question count:** 30 (down from 37) via consolidating the 20
   sociocultural questions to 8. If any merge feels too lossy, D7 and D8
   are the candidates to split back out.
6. **New questions added:** A5 (childhood enrichment), A6 (reverse flow /
   supporting family), B2 (student debt), B9 (major purchase help).

---

## 8. Implementation checklist (suggested order)

- [ ] Extract `questions.js` + `app.js` from index.html (no behavior change)
- [ ] Replace question data with the 30-question set above (weights,
      categories, isExodia flags)
- [ ] Remove TARGET_SCORE; switch to true-max percentage
- [ ] Refactor tier floors to flag-driven `applyTierFloor()`
- [ ] New tier names + result messages
- [ ] Back button + restore-selection
- [ ] Progress bar + section interstitials
- [ ] Results: category breakdown bars, count-up, share button,
      tier-floor note
- [ ] CSS polish: reduced-motion, contrast, focus-visible, accent bar,
      shimmer speed, mobile particle count
- [ ] Rebrand all copy + meta tags
- [ ] Delete assets/questions.txt; update README + QUIZ_STRUCTURE
- [ ] Manual test: max non-Exodia answers → exactly 60%; one nuclear →
      floor 60%; two nuclear → floor 80%; back button preserves score
