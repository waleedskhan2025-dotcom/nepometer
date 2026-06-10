/*
 * The Headstart Index — application logic
 * Zero-dependency, plain <script>. Depends on questions.js (loaded first).
 */

// ── State ──────────────────────────────────────────────────────────────────
let currentQuestionIndex = 0;
let score = 0;
const questionScores = [];   // questionScores[i] = weight of the chosen answer
const selectedAnswers = [];  // selectedAnswers[i] = chosen answer index (for restore)

// Max score is the dynamic sum of each question's max weight (no TARGET_SCORE hack).
const maxScore = quizData.reduce((total, q) => total + Math.max(...q.weights), 0);
const totalQuestions = quizData.length;

// Index of the first question in each section (for interstitials & progress ticks).
const sectionStartIndices = quizData.reduce((acc, q, i) => {
    if (i === 0 || quizData[i - 1].category !== q.category) acc.push(i);
    return acc;
}, []);

// ── Element references ───────────────────────────────────────────────────────
const startSection = document.getElementById('quiz-start');
const interstitialSection = document.getElementById('quiz-interstitial');
const questionsSection = document.getElementById('quiz-questions');
const resultsSection = document.getElementById('quiz-results');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const backBtn = document.getElementById('back-btn');
const restartBtn = document.getElementById('restart-btn');
const continueBtn = document.getElementById('continue-btn');
const shareBtn = document.getElementById('share-btn');

const interstitialText = document.getElementById('interstitial-text');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const questionCounter = document.getElementById('question-counter');
const progressFill = document.getElementById('progress-fill');
const progressTicks = document.getElementById('progress-ticks');

const scoreDisplay = document.getElementById('score');
const breakdownContainer = document.getElementById('category-breakdown');
const tierFloorNote = document.getElementById('tier-floor-note');
const shareToast = document.getElementById('share-toast');

const thermometerContainer = document.getElementById('thermostat-container');
const thermometerFill = document.getElementById('thermostat-fill');
const thermometerScore = document.getElementById('thermostat-score');
const mobileBadge = document.getElementById('mobile-score-badge');
const mobileScoreValue = document.getElementById('mobile-score-value');

const LETTERS = ['A', 'B', 'C', 'D'];

// ── Scoring helpers ──────────────────────────────────────────────────────────
function countNuclear() {
    // A "nuclear" answer = an Exodia question answered at its max weight.
    return quizData.reduce((n, q, i) => {
        if (q.isExodia && questionScores[i] !== undefined &&
            questionScores[i] === Math.max(...q.weights)) {
            return n + 1;
        }
        return n;
    }, 0);
}

// Shared tier-floor logic used by both the thermometer and the results screen.
function applyTierFloor(percentage) {
    const nuclear = countNuclear();
    if (nuclear >= 2) return Math.max(percentage, 80); // 2+ nuclear → min 80%
    if (nuclear >= 1) return Math.max(percentage, 60); // 1 nuclear  → min 60%
    return percentage;
}

function rawPercentage() {
    return Math.min(Math.round((score / maxScore) * 100), 100);
}

function finalPercentage() {
    return Math.min(applyTierFloor(rawPercentage()), 100);
}

// ── Tiers ──────────────────────────────────────────────────────────────────
function getTier(percentage) {
    if (percentage >= 80) return {
        name: 'Platinum Launchpad', emoji: '🚀',
        message: "Life handed you the keys, the car, and a full tank. Where you drove it is still yours — but the starting line was very far forward."
    };
    if (percentage >= 60) return {
        name: 'Silver Spoon', emoji: '🥄',
        message: "Significant tailwinds. Many doors were already unlocked; you still had to walk through them."
    };
    if (percentage >= 40) return {
        name: 'Running Start', emoji: '🏃',
        message: "A real boost in key places — stable foundation, some connections — mixed with stretches you covered on your own."
    };
    if (percentage >= 20) return {
        name: 'Modest Tailwind', emoji: '🍃',
        message: "Mostly your own engine, with some family support smoothing the road at key moments."
    };
    return {
        name: 'Headwinds', emoji: '💪',
        message: "You built this against the wind. Most of the structural advantages this quiz measures weren't available to you."
    };
}

// ── Thermometer / live score display ─────────────────────────────────────────
function updateThermometer() {
    const percentage = finalPercentage();

    thermometerFill.style.height = percentage + '%';
    thermometerScore.textContent = percentage + '%';
    mobileScoreValue.textContent = percentage + '%';

    let badgeColor, textColor;
    if (percentage <= 50) {
        const ratio = percentage / 50;
        badgeColor = interpolateColor('#d1d5db', '#fde047', ratio);
        textColor = interpolateColor('#e5e7eb', '#fde047', ratio);
    } else if (percentage <= 75) {
        const ratio = (percentage - 50) / 25;
        badgeColor = interpolateColor('#fde047', '#f59e0b', ratio);
        textColor = interpolateColor('#fde047', '#f59e0b', ratio);
    } else {
        const ratio = (percentage - 75) / 25;
        badgeColor = interpolateColor('#f59e0b', '#d4af37', ratio);
        textColor = interpolateColor('#f59e0b', '#d4af37', ratio);
    }
    mobileBadge.style.borderColor = badgeColor;
    mobileBadge.style.boxShadow = `0 10px 30px ${badgeColor}40`;
    mobileScoreValue.style.color = textColor;
}

function interpolateColor(color1, color2, ratio) {
    const hex = (x) => {
        const h = x.toString(16);
        return h.length === 1 ? '0' + h : h;
    };
    const r1 = parseInt(color1.substring(1, 3), 16);
    const g1 = parseInt(color1.substring(3, 5), 16);
    const b1 = parseInt(color1.substring(5, 7), 16);
    const r2 = parseInt(color2.substring(1, 3), 16);
    const g2 = parseInt(color2.substring(3, 5), 16);
    const b2 = parseInt(color2.substring(5, 7), 16);
    const r = Math.round(r1 + (r2 - r1) * ratio);
    const g = Math.round(g1 + (g2 - g1) * ratio);
    const b = Math.round(b1 + (b2 - b1) * ratio);
    return '#' + hex(r) + hex(g) + hex(b);
}

// ── Flow control ─────────────────────────────────────────────────────────────
function showOnly(section) {
    [startSection, interstitialSection, questionsSection, resultsSection]
        .forEach(s => s.classList.remove('active'));
    section.classList.add('active');
}

function buildProgressTicks() {
    progressTicks.innerHTML = '';
    sectionStartIndices.forEach(startIdx => {
        const tick = document.createElement('span');
        tick.className = 'progress-tick';
        tick.style.left = (startIdx / totalQuestions) * 100 + '%';
        progressTicks.appendChild(tick);
    });
}

function updateProgress() {
    const pct = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressFill.style.width = pct + '%';
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionScores.length = 0;
    selectedAnswers.length = 0;

    thermometerContainer.classList.add('active');
    mobileBadge.classList.add('active');
    buildProgressTicks();
    updateThermometer();
    goToQuestion(0, { forward: true });
}

// Navigate to a question; show the section interstitial first when entering a
// new section going forward (skipped when arriving via the Back button).
function goToQuestion(index, { forward }) {
    currentQuestionIndex = index;
    const isSectionStart = sectionStartIndices.includes(index);
    if (forward && isSectionStart) {
        showInterstitial(quizData[index].category);
    } else {
        renderQuestion();
    }
}

function showInterstitial(category) {
    interstitialText.textContent = sectionInterstitials[category];
    showOnly(interstitialSection);
    continueBtn.focus();
}

function renderQuestion() {
    const q = quizData[currentQuestionIndex];
    const sectionLabel = categoryLabels[q.category];

    questionText.textContent = q.question;
    questionCounter.textContent =
        `Question ${currentQuestionIndex + 1} of ${totalQuestions} · ${sectionLabel}`;

    answerButtons.innerHTML = '';
    const previouslySelected = selectedAnswers[currentQuestionIndex];

    q.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.innerHTML =
            `<span class="answer-letter">${LETTERS[index]}</span><span class="answer-text"></span>`;
        button.querySelector('.answer-text').textContent = answer;
        button.setAttribute('role', 'radio');
        button.setAttribute('aria-checked', 'false');
        button.setAttribute('aria-label', `${LETTERS[index]}. ${answer}`);
        button.addEventListener('click', () => selectAnswer(index, button));

        if (previouslySelected === index) {
            button.classList.add('selected');
            button.setAttribute('aria-checked', 'true');
        }
        answerButtons.appendChild(button);
    });

    // Restore Next/Back availability for the (possibly already answered) question.
    nextBtn.disabled = previouslySelected === undefined;
    backBtn.disabled = currentQuestionIndex === 0;

    updateProgress();
    showOnly(questionsSection);
}

function selectAnswer(answerIndex, buttonElement) {
    const q = quizData[currentQuestionIndex];
    answerButtons.querySelectorAll('.answer-btn').forEach(btn => {
        btn.classList.remove('selected');
        btn.setAttribute('aria-checked', 'false');
    });

    // Re-answering: subtract the prior contribution before adding the new one.
    if (questionScores[currentQuestionIndex] !== undefined) {
        score -= questionScores[currentQuestionIndex];
    }
    questionScores[currentQuestionIndex] = q.weights[answerIndex];
    selectedAnswers[currentQuestionIndex] = answerIndex;
    score += questionScores[currentQuestionIndex];

    buttonElement.classList.add('selected');
    buttonElement.setAttribute('aria-checked', 'true');

    updateThermometer();
    nextBtn.disabled = false;
}

function nextQuestion() {
    if (nextBtn.disabled) return;
    if (currentQuestionIndex < totalQuestions - 1) {
        goToQuestion(currentQuestionIndex + 1, { forward: true });
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestionIndex === 0) return;
    goToQuestion(currentQuestionIndex - 1, { forward: false });
}

function continueFromInterstitial() {
    renderQuestion();
}

// ── Results ──────────────────────────────────────────────────────────────────
function showResults() {
    thermometerContainer.classList.remove('active');
    mobileBadge.classList.remove('active');

    const percentage = finalPercentage();
    const tierFloorApplied = percentage > rawPercentage();
    const tier = getTier(percentage);

    scoreDisplay.innerHTML = `
        <div class="score-percentage" id="score-percentage">0%</div>
        <div class="score-ranking">${tier.name} ${tier.emoji}</div>
        <div class="score-message">${tier.message}</div>
    `;

    renderCategoryBreakdown();

    if (tierFloorApplied) {
        tierFloorNote.textContent =
            "Tier floor applied: a seven-figure trust fund caps how self-made anyone gets to claim they are.";
        tierFloorNote.classList.add('active');
    } else {
        tierFloorNote.classList.remove('active');
        tierFloorNote.textContent = '';
    }

    // Stash a share string for the copy button.
    shareBtn.dataset.shareText =
        `I scored ${percentage}% on The Headstart Index — ${tier.name} ${tier.emoji}. What's your head start? ${location.href}`;

    showOnly(resultsSection);
    animateCountUp(document.getElementById('score-percentage'), percentage, 800);
}

function renderCategoryBreakdown() {
    // Order categories by their first appearance in the quiz.
    const order = [];
    quizData.forEach(q => { if (!order.includes(q.category)) order.push(q.category); });

    breakdownContainer.innerHTML = '';
    order.forEach(cat => {
        const earned = quizData.reduce((sum, q, i) =>
            q.category === cat ? sum + (questionScores[i] || 0) : sum, 0);
        const catMax = quizData.reduce((sum, q) =>
            q.category === cat ? sum + Math.max(...q.weights) : sum, 0);
        const pct = catMax === 0 ? 0 : Math.round((earned / catMax) * 100);
        const meta = categoryMeta[cat];

        const row = document.createElement('div');
        row.className = 'breakdown-row';
        row.innerHTML = `
            <div class="breakdown-head">
                <span class="breakdown-label">${meta.label}</span>
                <span class="breakdown-pct">${pct}%</span>
            </div>
            <div class="breakdown-track"><div class="breakdown-bar"></div></div>
            <div class="breakdown-caption">${meta.caption}</div>
        `;
        breakdownContainer.appendChild(row);
        // Animate width on reveal (next frame so the transition fires).
        const bar = row.querySelector('.breakdown-bar');
        requestAnimationFrame(() => { bar.style.width = pct + '%'; });
    });
}

function animateCountUp(el, target, duration) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = target + '%';
        return;
    }
    const start = performance.now();
    function frame(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
        el.textContent = Math.round(eased * target) + '%';
        if (t < 1) requestAnimationFrame(frame);
        else el.textContent = target + '%';
    }
    requestAnimationFrame(frame);
}

async function copyResult() {
    const text = shareBtn.dataset.shareText || '';
    try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard!');
    } catch (e) {
        // Fallback for browsers without clipboard API / non-secure contexts.
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Copied to clipboard!'); }
        catch (_) { showToast('Press Ctrl+C to copy'); }
        document.body.removeChild(ta);
    }
}

let toastTimer = null;
function showToast(msg) {
    shareToast.textContent = msg;
    shareToast.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => shareToast.classList.remove('active'), 2000);
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionScores.length = 0;
    selectedAnswers.length = 0;
    thermometerContainer.classList.remove('active');
    mobileBadge.classList.remove('active');
    updateThermometer();
    showOnly(startSection);
    startBtn.focus();
}

// ── Floating particles (reduced on small viewports) ──────────────────────────
function spawnParticles() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const count = window.innerWidth < 600 ? 12 : 30;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        document.body.appendChild(particle);
    }
}

// ── Keyboard navigation ──────────────────────────────────────────────────────
function handleKeydown(e) {
    if (interstitialSection.classList.contains('active')) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); continueFromInterstitial(); }
        return;
    }
    if (!questionsSection.classList.contains('active')) return;

    if (e.key >= '1' && e.key <= '4') {
        const idx = parseInt(e.key, 10) - 1;
        const btns = answerButtons.querySelectorAll('.answer-btn');
        if (btns[idx]) { e.preventDefault(); selectAnswer(idx, btns[idx]); }
    } else if (e.key === 'Enter') {
        e.preventDefault();
        nextQuestion();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        previousQuestion();
    }
}

// ── Wire-up ──────────────────────────────────────────────────────────────────
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
backBtn.addEventListener('click', previousQuestion);
continueBtn.addEventListener('click', continueFromInterstitial);
restartBtn.addEventListener('click', restartQuiz);
shareBtn.addEventListener('click', copyResult);
document.addEventListener('keydown', handleKeydown);

spawnParticles();
