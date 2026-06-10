/*
 * The Headstart Index — question data
 *
 * Schema per question: { question, answers[], weights[], category, isExodia? }
 *   category: "foundation" | "launch" | "wealth" | "headwinds"
 *   isExodia: true only on the "wealth" block; a question answered at its max
 *             weight counts as one "nuclear" answer for the tier-floor logic.
 *
 * Weighting (per REDESIGN_SPEC.md §3):
 *   Foundation 58 | Launch 94 | Wealth (Exodia) 150 | Headwinds 71  →  max 373
 *   Economic share ≈ 81% (68/32 excluding Exodia).
 *   Maxing every non-Exodia answer = 223/373 ≈ 60% (Silver Spoon floor) by design.
 *
 * NOTE — four top-option weights were nudged up vs. the spec's per-question
 * numbers so the section subtotals match the spec's stated totals (the spec's
 * line-item weights summed to 365, 8 short of its own stated 373). Only the
 * highest-privilege option of each was changed, so no mid-tier score shifted:
 *   B4 6→8 (Launch 92→94); D2 7→9, D4 6→8, D5 8→10 (Headwinds 65→71).
 */
const quizData = [
    // ── SECTION A — Foundation (childhood economics & education) — 58 pts ──
    {
        question: "What best describes your family's financial situation growing up?",
        answers: [
            "Struggled to make ends meet / faced eviction or food insecurity",
            "Got by, but money was a constant source of stress",
            "Comfortable — needs always met, some extras",
            "Wealthy — money was never a consideration"
        ],
        weights: [0, 4, 9, 14],
        category: "foundation"
    },
    {
        question: "Did your childhood neighborhood have well-funded schools, low pollution/crime, and easy access to healthy food?",
        answers: [
            "No to all",
            "Mixed",
            "Mostly yes",
            "Yes to all"
        ],
        weights: [0, 3, 5, 8],
        category: "foundation"
    },
    {
        question: "What is your parents' highest level of education?",
        answers: [
            "High school or less",
            "Some college / associate degree / trade certification",
            "Bachelor's degree",
            "Advanced degree (Master's, PhD, JD, MD, MBA)"
        ],
        weights: [0, 3, 5, 8],
        category: "foundation"
    },
    {
        question: "What kind of high school did you attend?",
        answers: [
            "Underfunded public school",
            "Solid public school",
            "Private, magnet, or selective school",
            "Elite private school ($40k+/year)"
        ],
        weights: [0, 3, 6, 10],
        category: "foundation"
    },
    {
        question: "Growing up, did you have paid enrichment — tutors, test prep, music lessons, travel teams, summer camps/programs?",
        answers: [
            "None of that",
            "Occasionally, when the budget allowed",
            "Regularly — at least one most years",
            "All of it, whenever useful — tutors, prep courses, the works"
        ],
        weights: [0, 3, 6, 10],
        category: "foundation"
    },
    {
        question: "Did your family rely on financial help flowing from you — working to contribute to household bills, or sending money to relatives?",
        answers: [
            "Yes — I supported family before/while building my own life",
            "Sometimes — contributed during hard stretches",
            "Rarely — helped out by choice, not necessity",
            "Never — support only ever flowed toward me"
        ],
        weights: [0, 3, 6, 8],
        category: "foundation"
    },

    // ── SECTION B — Education & Launch (college, internships, career entry) — 94 pts ──
    {
        question: "How was your college/university paid for?",
        answers: [
            "Scholarships, grants, loans, and/or my own work (or didn't attend)",
            "Mostly loans/work with some family help",
            "Parents paid most or all tuition",
            "Family paid everything — tuition, rent, and living expenses"
        ],
        weights: [0, 4, 9, 14],
        category: "launch"
    },
    {
        question: "How much student debt did you graduate with (or carry now)?",
        answers: [
            "Six figures, or still a major monthly burden",
            "Significant, but manageable",
            "A small amount, paid off quickly",
            "None"
        ],
        weights: [0, 2, 5, 8],
        category: "launch"
    },
    {
        question: "Were you able to take unpaid internships?",
        answers: [
            "No — I needed paid work",
            "One, by stretching thin",
            "Multiple",
            "Multiple, in expensive cities, with family covering rent"
        ],
        weights: [0, 3, 6, 10],
        category: "launch"
    },
    {
        question: "Gap year / extended travel before settling into work?",
        answers: [
            "No — straight to work out of necessity",
            "A short break I paid for myself",
            "A few months, family-funded",
            "A year-plus of “finding myself” on the family tab"
        ],
        weights: [0, 2, 4, 8],
        category: "launch"
    },
    {
        question: "Living situation right after school?",
        answers: [
            "Paid my own rent (roommates, tight budget)",
            "Lived at home briefly to save",
            "Family subsidized my rent",
            "Lived free in family-owned property"
        ],
        weights: [0, 3, 6, 10],
        category: "launch"
    },
    {
        question: "How did you land your first real job or internship?",
        answers: [
            "Cold applications, no connections",
            "School career fair / campus recruiting",
            "A family friend made an introduction",
            "A parent works at the company or runs the industry"
        ],
        weights: [0, 4, 8, 12],
        category: "launch"
    },
    {
        question: "Have family connections helped your career since?",
        answers: [
            "No connections in my field",
            "Distant ones, rarely useful",
            "Parents know people in my industry",
            "Parents ARE people in my industry"
        ],
        weights: [0, 4, 8, 12],
        category: "launch"
    },
    {
        question: "Your professional network today is…",
        answers: [
            "Built entirely from scratch",
            "Mostly mine, with a few family-adjacent contacts",
            "Meaningfully boosted by family",
            "Largely inherited"
        ],
        weights: [0, 2, 5, 8],
        category: "launch"
    },
    {
        question: "Has family money helped with major adult purchases — home down payment, car, wedding, grad school?",
        answers: [
            "No help available",
            "Small one-time gifts",
            "Substantial help with at least one big purchase",
            "They'd cover (or have covered) all of the above"
        ],
        weights: [0, 4, 8, 12],
        category: "launch"
    },

    // ── SECTION C — Family Wealth & Power ("The Big Leagues") — 150 pts, all Exodia ──
    {
        question: "Trust fund, inheritance, or accessible family wealth?",
        answers: [
            "None",
            "Modest (under $100k)",
            "Significant ($100k–$1M)",
            "Seven figures or more"
        ],
        weights: [0, 8, 16, 28],
        category: "wealth",
        isExodia: true
    },
    {
        question: "Does your family own or control a business?",
        answers: [
            "No",
            "Small local business",
            "Established regional business or franchise",
            "Major corporation or industry-leading company"
        ],
        weights: [0, 6, 14, 24],
        category: "wealth",
        isExodia: true
    },
    {
        question: "Is anyone in your immediate family a public figure?",
        answers: [
            "No",
            "Local community leader",
            "Regionally known politician, executive, or professional",
            "Household name — national/international figure"
        ],
        weights: [0, 6, 16, 28],
        category: "wealth",
        isExodia: true
    },
    {
        question: "Ever been offered a serious role or stake primarily via family?",
        answers: [
            "Never",
            "Introductions to opportunities",
            "Mid-level positions secured through family",
            "C-suite, board seats, or ownership handed over"
        ],
        weights: [0, 8, 16, 26],
        category: "wealth",
        isExodia: true
    },
    {
        question: "How many properties does your family own?",
        answers: [
            "Renting, or one home with a mortgage",
            "One home owned outright",
            "2–3 properties (vacation home, rental)",
            "4+ properties / real estate portfolio"
        ],
        weights: [0, 5, 12, 20],
        category: "wealth",
        isExodia: true
    },
    {
        question: "If your income vanished tomorrow, what happens?",
        answers: [
            "Serious financial hardship, fast",
            "Savings buy me a few months",
            "Family could float me temporarily",
            "Family could fund my lifestyle indefinitely without noticing"
        ],
        weights: [0, 7, 15, 24],
        category: "wealth",
        isExodia: true
    },

    // ── SECTION D — Headwinds (sociocultural barriers) — 71 pts ──
    {
        question: "Has disability, chronic illness, or mental health shaped your education or career path?",
        answers: [
            "Significantly — major impact on opportunities",
            "Moderately — needed accommodations, fought for some",
            "Mildly — manageable with occasional support",
            "Not a factor"
        ],
        weights: [0, 3, 6, 9],
        category: "headwinds"
    },
    {
        question: "How accessible have healthcare and mental health care been for you?",
        answers: [
            "Often went without needed care",
            "Patchy — cost or coverage gaps",
            "Generally accessible with effort",
            "Always covered, never a worry"
        ],
        weights: [0, 2, 4, 9],
        category: "headwinds"
    },
    {
        question: "Citizenship/immigration status where you live and work?",
        answers: [
            "Undocumented or precarious",
            "Temporary visa tied to employment/renewal",
            "Permanent resident",
            "Citizen — status never a factor"
        ],
        weights: [0, 3, 6, 9],
        category: "headwinds"
    },
    {
        question: "Is your native language the dominant professional language where you work?",
        answers: [
            "No — real barriers in professional settings",
            "Bilingual; accent/language occasionally an issue",
            "Mostly seamless",
            "Native speaker; never a thought"
        ],
        weights: [0, 2, 4, 8],
        category: "headwinds"
    },
    {
        question: "Major caregiving responsibilities (children, parents, siblings) affecting your education or career?",
        answers: [
            "Heavy, from a young age",
            "Substantial at times",
            "Some, manageable with support",
            "None / always had paid or family help"
        ],
        weights: [0, 3, 5, 10],
        category: "headwinds"
    },
    {
        question: "Has the criminal justice system touched you or your immediate family in ways that affected opportunities?",
        answers: [
            "Incarceration (self/family) with lasting impact",
            "Arrests or legal issues creating some barriers",
            "Minor encounters, little lasting effect",
            "Never a factor"
        ],
        weights: [0, 3, 5, 8],
        category: "headwinds"
    },
    {
        question: "In professional spaces, how much extra work does your identity require — code-switching, name issues, being treated as a spokesperson for your race/ethnicity?",
        answers: [
            "Constant, exhausting effort",
            "Regular",
            "Occasional",
            "Never had to think about it"
        ],
        weights: [0, 3, 6, 9],
        category: "headwinds"
    },
    {
        question: "Has your gender identity or sexual orientation affected work, family support, or personal safety?",
        answers: [
            "Significantly — hiding, lost support, or safety concerns",
            "Real friction in at least one of those areas",
            "Minor, occasional considerations",
            "Never a factor in any of them"
        ],
        weights: [0, 3, 6, 9],
        category: "headwinds"
    }
];

// Human-readable section labels (drive the progress counter & interstitials).
const categoryLabels = {
    foundation: "Foundation",
    launch: "Education & Launch",
    wealth: "The Big Leagues",
    headwinds: "Headwinds"
};

// One-line interstitial shown when entering each section.
const sectionInterstitials = {
    foundation: "Part 1: Foundation — the ground you were born onto, before any choices were yours.",
    launch: "Part 2: Education & Launch — school, the first job, and who opened which doors.",
    wealth: "Part 3: The Big Leagues — where the thermometer earns its keep.",
    headwinds: "Part 4: Headwinds — the things you had to push against, not lean on."
};

// Results-screen labels & one-line captions for the per-category breakdown.
const categoryMeta = {
    foundation: { label: "Foundation", caption: "The economic ground you started on." },
    launch: { label: "Launch", caption: "Education, first jobs, and family doors." },
    wealth: { label: "Wealth", caption: "Trust funds, businesses, real estate, safety nets." },
    headwinds: { label: "Headwinds", caption: "Barriers you pushed against — higher means fewer." }
};
