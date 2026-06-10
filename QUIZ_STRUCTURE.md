# Quiz Structure — The Headstart Index

The quiz is organized into **four sections** that trace a person's trajectory
from the circumstances they were born into, through education and career launch,
up to concentrated family wealth — with a separate section for the sociocultural
headwinds that run alongside all of it.

Each question carries a `category` field; the results screen renders a subscore
bar per category so the weighting is transparent to the user.

## Weighting philosophy

Economic/class factors dominate, by maintainer intent. Of **373** total points:

| Section | Category | Points | Share |
|---|---|---|---|
| A — Foundation | `foundation` | 58 | |
| B — Education & Launch | `launch` | 94 | |
| C — The Big Leagues | `wealth` (Exodia) | 150 | |
| D — Headwinds | `headwinds` | 71 | |
| **Total** | | **373** | |

- **Economic** (Foundation + Launch + Big Leagues) = 302/373 ≈ **81%**.
- Excluding the Big Leagues tail, the everyday split is 152 economic vs 71
  sociocultural ≈ **68/32**.
- The Headwinds section deliberately sits *below* the economic factors. Its
  questions consolidate what were 20 separate sociocultural questions into 8,
  with weights cut roughly in half relative to economic questions.

**Sanity check:** maxing every answer *except* the Big Leagues block yields
223/373 = **60%** — the bottom of Silver Spoon. Extreme tiers are reserved for
extreme inherited wealth, with no `TARGET_SCORE` normalization hack.

> Note: the section line-items sum to 373 after four top-option weights were
> nudged up from the design draft (B4, D2, D4, D5) so the per-question weights
> match these stated section subtotals. Only highest-privilege options changed.

## Section A — Foundation (6 questions, 58 pts)

The economic ground you started on, before any choices were yours.

1. Family financial situation growing up
2. Childhood neighborhood quality (schools, pollution/crime, food access)
3. Parents' highest education level
4. Type of high school attended
5. Paid childhood enrichment (tutors, test prep, lessons, camps)
6. Reverse flow — whether the family relied on financial help *from* you

## Section B — Education & Launch (9 questions, 94 pts)

School, the first job, and who opened which doors.

1. How college was paid for
2. Student debt carried
3. Ability to take unpaid internships
4. Gap year / extended travel
5. Living situation right after school
6. How the first real job/internship was landed
7. Family connections' help since
8. Composition of today's professional network
9. Family money toward major adult purchases (home, car, wedding, grad school)

## Section C — The Big Leagues (6 questions, 150 pts, all Exodia)

Concentrated family wealth and power — where the thermometer earns its keep.
Each question is flagged `isExodia: true`; answering at the max option is a
"nuclear" answer that triggers a tier floor (see README).

1. Trust fund / inheritance / accessible family wealth
2. Family-owned or -controlled business
3. Public-figure family member
4. Roles or ownership stakes offered via family
5. Number of properties the family owns
6. What happens if your income vanishes tomorrow

## Section D — Headwinds (8 questions, 71 pts)

The things you had to push against, not lean on. Highest score = absence of the
barrier, framed as "this was never something you had to think about."

1. Disability / chronic illness / mental health impact *(merges old health Qs)*
2. Healthcare & mental-health-care accessibility
3. Citizenship / immigration status
4. Native language vs. dominant professional language
5. Major caregiving responsibilities
6. Criminal-justice-system contact (self/family)
7. Identity labor in professional spaces *(merges old code-switching/name/representation Qs)*
8. Gender identity / sexual orientation impact *(merges old gender & sexuality Qs)*

## Flow & UX

```
Start → [Interstitial → Section A] → [Interstitial → Section B]
      → [Interstitial → Section C] → [Interstitial → Section D] → Results
```

- A progress bar with four section tick marks fills as you advance; the counter
  reads e.g. "Question 7 of 29 · Education & Launch".
- A one-line interstitial introduces each section.
- A **Back** button lets you revise answers (the prior answer's score is
  subtracted and its highlight restored).
- The thermometer (desktop) / badge (mobile) shows the live Headstart Score,
  including any active tier floor.
- Results show the headline score (animated count-up), a four-bar category
  breakdown, a tier-floor note when applicable, and a "Copy my result" share
  button.

## Why this structure

- **Chronological narrative** — birth circumstances → education → career → the
  concentrated-wealth tail, with headwinds acknowledged separately.
- **Legible weighting** — the category breakdown shows users *why* they landed
  where they did, rather than a single opaque number.
- **Honest framing** — neutral question stems; the wry tone lives only in the
  answer options and results, so people answer honestly without feeling judged.
