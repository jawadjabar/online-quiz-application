/**
 * ui.js
 * Handles all DOM rendering, updates, and UI interactions.
 */

import { TOTAL_QUESTIONS, PASSING_PERCENTAGE, TIME_LIMIT_SECONDS } from './questions.js';

// DOM references (cached for performance)
const dom = {
    // Screens
    welcomeScreen: document.getElementById('welcomeScreen'),
    quizScreen: document.getElementById('quizScreen'),
    resultScreen: document.getElementById('resultScreen'),

    // Welcome
    totalQuestionsDisplay: document.getElementById('totalQuestionsDisplay'),
    passingScoreDisplay: document.getElementById('passingScoreDisplay'),
    timeLimitDisplay: document.getElementById('timeLimitDisplay'),
    bestScoreValue: document.getElementById('bestScoreValue'),
    instructionsTotal: document.getElementById('instructionsTotal'),
    instructionsPassing: document.getElementById('instructionsPassing'),

    // Quiz
    questionCounter: document.getElementById('questionCounter'),
    categoryBadge: document.getElementById('categoryBadge'),
    difficultyBadge: document.getElementById('difficultyBadge'),
    timerDisplay: document.getElementById('timerDisplay'),
    progressFill: document.getElementById('progressFill'),
    progressPercentage: document.getElementById('progressPercentage'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    submitBtn: document.getElementById('submitBtn'),

    // Result
    resultIcon: document.getElementById('resultIcon'),
    resultTitle: document.getElementById('resultTitle'),
    resultMessage: document.getElementById('resultMessage'),
    scorePercentage: document.getElementById('scorePercentage'),
    resultTotal: document.getElementById('resultTotal'),
    resultCorrect: document.getElementById('resultCorrect'),
    resultWrong: document.getElementById('resultWrong'),
    resultUnanswered: document.getElementById('resultUnanswered'),
    passBadge: document.getElementById('passBadge'),
    reviewContainer: document.getElementById('reviewContainer'),
    reviewList: document.getElementById('reviewList'),
    toggleReviewBtn: document.getElementById('toggleReviewBtn'),
    restartBtn: document.getElementById('restartBtn'),
    printResultBtn: document.getElementById('printResultBtn'),

    // Modal
    confirmModal: document.getElementById('confirmModal'),
    modalUnansweredCount: document.getElementById('modalUnansweredCount'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalCancelBtn: document.getElementById('modalCancelBtn'),
    modalConfirmBtn: document.getElementById('modalConfirmBtn'),

    // Theme toggle
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.getElementById('themeIcon'),
    fullscreenToggle: document.getElementById('fullscreenToggle'),

    // Score canvas
    scoreCanvas: document.getElementById('scoreCanvas'),
};

// Helper to get letter for option (A, B, C, D)
const LETTERS = ['A', 'B', 'C', 'D'];

/**
 * Show a specific screen and hide others.
 * @param {string} screen - 'welcome', 'quiz', 'result'
 */
export function showScreen(screen) {
    dom.welcomeScreen.classList.toggle('active', screen === 'welcome');
    dom.quizScreen.classList.toggle('active', screen === 'quiz');
    dom.resultScreen.classList.toggle('active', screen === 'result');
    dom.welcomeScreen.hidden = screen !== 'welcome';
    dom.quizScreen.hidden = screen !== 'quiz';
    dom.resultScreen.hidden = screen !== 'result';
}

/**
 * Update the welcome screen with quiz metadata.
 */
export function renderWelcome() {
    dom.totalQuestionsDisplay.textContent = TOTAL_QUESTIONS;
    dom.passingScoreDisplay.textContent = `${PASSING_PERCENTAGE}%`;
    const mins = Math.floor(TIME_LIMIT_SECONDS / 60);
    const secs = TIME_LIMIT_SECONDS % 60;
    dom.timeLimitDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    dom.instructionsTotal.textContent = TOTAL_QUESTIONS;
    dom.instructionsPassing.textContent = PASSING_PERCENTAGE;

    // Load best score from localStorage
    const bestScore = localStorage.getItem('quizBestScore');
    if (bestScore !== null) {
        dom.bestScoreValue.textContent = `${bestScore}%`;
    } else {
        dom.bestScoreValue.textContent = '—';
    }

    // Load theme preference
    const theme = localStorage.getItem('quizTheme') || 'light';
    setTheme(theme);
}

/**
 * Set the theme (light/dark) and update UI.
 */
export function setTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        dom.themeIcon.className = 'fas fa-sun';
        localStorage.setItem('quizTheme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        dom.themeIcon.className = 'fas fa-moon';
        localStorage.setItem('quizTheme', 'light');
    }
}

/**
 * Toggle theme between light and dark.
 */
export function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
}

/**
 * Update the quiz UI with current question and state.
 * @param {Quiz} quiz - instance of Quiz class
 */
export function renderQuestion(quiz) {
    if (quiz.isSubmitted) return;

    const question = quiz.getCurrentQuestion();
    const currentIndex = quiz.currentIndex;
    const total = quiz.totalQuestions;

    // Update counter
    dom.questionCounter.textContent = `Question ${currentIndex + 1} of ${total}`;

    // Update badges
    dom.categoryBadge.textContent = question.category || 'General';
    dom.difficultyBadge.textContent = question.difficulty || 'Medium';

    // Update question text
    dom.questionText.textContent = question.question;

    // --- RENDER OPTIONS using DOM methods (fix for missing text) ---
    const selected = quiz.getCurrentAnswer();
    const container = dom.optionsContainer;
    container.innerHTML = ''; // Clear previous options

    question.options.forEach((option, idx) => {
        const letter = LETTERS[idx] || '?';
        const isSelected = (selected === idx);

        // Main wrapper
        const wrapper = document.createElement('div');
        wrapper.className = `option-item ${isSelected ? 'selected' : ''}`;
        wrapper.dataset.optionIndex = idx;
        wrapper.setAttribute('role', 'button');
        wrapper.setAttribute('tabindex', '0');
        wrapper.setAttribute('aria-label', `Option ${letter}: ${option}`);

        // Hidden radio input (for accessibility)
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'question';
        radio.value = idx;
        if (isSelected) radio.checked = true;

        // Letter span
        const letterSpan = document.createElement('span');
        letterSpan.className = 'option-letter';
        letterSpan.textContent = letter;

        // Text span – using textContent ensures text is visible
        const textSpan = document.createElement('span');
        textSpan.className = 'option-text';
        textSpan.textContent = option;

        wrapper.appendChild(radio);
        wrapper.appendChild(letterSpan);
        wrapper.appendChild(textSpan);

        // Click event to select answer
        wrapper.addEventListener('click', () => {
            quiz.selectAnswer(idx);
            renderQuestion(quiz); // re-render to update selection
            updateNavigation(quiz);
        });

        // Keyboard accessibility
        wrapper.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                quiz.selectAnswer(idx);
                renderQuestion(quiz);
                updateNavigation(quiz);
            }
        });

        container.appendChild(wrapper);
    });

    // Update progress bar
    const progress = ((currentIndex + 1) / total) * 100;
    dom.progressFill.style.width = `${progress}%`;
    dom.progressPercentage.textContent = `${Math.round(progress)}%`;

    // Update navigation buttons
    updateNavigation(quiz);
}

/**
 * Update navigation buttons based on current state.
 */
function updateNavigation(quiz) {
    const currentIndex = quiz.currentIndex;
    const total = quiz.totalQuestions;

    // Previous button
    dom.prevBtn.disabled = currentIndex === 0;

    // Next / Submit buttons
    if (currentIndex === total - 1) {
        // Last question: show Submit, hide Next
        dom.nextBtn.hidden = true;
        dom.submitBtn.hidden = false;
        dom.submitBtn.disabled = false;
    } else {
        dom.nextBtn.hidden = false;
        dom.submitBtn.hidden = true;
    }
}

/**
 * Update the timer display.
 * @param {number} timeRemaining - seconds remaining
 */
export function updateTimerDisplay(timeRemaining) {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    dom.timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    // Add warning/ danger classes
    const timerEl = dom.timerDisplay.closest('.quiz-timer');
    if (timeRemaining <= 60) {
        timerEl.classList.add('danger');
        timerEl.classList.remove('warning');
    } else if (timeRemaining <= 180) {
        timerEl.classList.add('warning');
        timerEl.classList.remove('danger');
    } else {
        timerEl.classList.remove('warning', 'danger');
    }
}

/**
 * Render the result screen with all statistics.
 * @param {Quiz} quiz - submitted quiz instance
 */
export function renderResults(quiz) {
    // Update score circle
    const percentage = Math.round(quiz.percentage);
    dom.scorePercentage.textContent = `${percentage}%`;
    drawScoreCircle(percentage);

    // Stats
    dom.resultTotal.textContent = quiz.totalQuestions;
    dom.resultCorrect.textContent = quiz.correctCount;
    dom.resultWrong.textContent = quiz.wrongCount;
    dom.resultUnanswered.textContent = quiz.unansweredCount;

    // Pass / Fail
    const passed = quiz.passed;
    dom.passBadge.textContent = passed ? '✅ Passed' : '❌ Failed';
    dom.passBadge.className = `pass-badge ${passed ? 'passed' : 'failed'}`;

    // Header message
    const msg = getPerformanceMessage(percentage);
    dom.resultMessage.textContent = msg;

    // Title
    dom.resultTitle.textContent = passed ? '🎉 Congratulations!' : '💪 Keep Practicing!';

    // Icon
    dom.resultIcon.innerHTML = passed ? '<i class="fas fa-trophy" style="color: #fbbf24;"></i>' : '<i class="fas fa-book-open" style="color: #94a3b8;"></i>';

    // Render review
    renderReview(quiz);

    // Show result screen
    showScreen('result');
}

/**
 * Draw a circular score chart using Canvas.
 * @param {number} percentage - 0-100
 */
function drawScoreCircle(percentage) {
    const canvas = dom.scoreCanvas;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const centerX = w / 2;
    const centerY = h / 2;
    const radius = 80;
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (percentage / 100) * 2 * Math.PI;

    ctx.clearRect(0, 0, w, h);

    // Background circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 16;
    ctx.stroke();

    // Foreground (progress) circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.stroke();
}

/**
 * Get a performance message based on percentage.
 */
function getPerformanceMessage(percentage) {
    if (percentage >= 90) return 'Outstanding! You are a quiz master!';
    if (percentage >= 80) return 'Excellent! Great job!';
    if (percentage >= 70) return 'Very Good! Keep it up!';
    if (percentage >= 60) return 'Good! You passed!';
    return 'Needs Improvement. Review the material and try again.';
}

/**
 * Render the answer review list.
 */
function renderReview(quiz) {
    const questions = quiz.questions;
    const answers = quiz.answers;
    let html = '';
    questions.forEach((q, idx) => {
        const selected = answers[idx];
        const isCorrect = selected !== null && selected === q.answer;
        const isWrong = selected !== null && selected !== q.answer;
        const isUnanswered = selected === null;

        let statusClass = 'unanswered';
        let answerText = '';

        if (isUnanswered) {
            answerText = '<span class="unanswered-text">Not answered</span>';
            statusClass = 'unanswered';
        } else {
            const correctOption = q.options[q.answer];
            const userOption = q.options[selected];
            if (isCorrect) {
                answerText = `✅ Correct: ${correctOption}`;
                statusClass = 'correct';
            } else {
                answerText = `❌ Your answer: ${userOption} (Correct: ${correctOption})`;
                statusClass = 'wrong';
            }
        }

        html += `
            <div class="review-item ${statusClass}">
                <div class="review-question">${idx+1}. ${q.question}</div>
                <div class="review-answer">${answerText}</div>
            </div>
        `;
    });
    dom.reviewList.innerHTML = html;
}

/**
 * Toggle the review answers visibility.
 */
export function toggleReview() {
    const container = dom.reviewContainer;
    const btn = dom.toggleReviewBtn;
    if (container.hidden) {
        container.hidden = false;
        btn.innerHTML = '<i class="fas fa-eye-slash" aria-hidden="true"></i> Hide Review';
    } else {
        container.hidden = true;
        btn.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i> Review Answers';
    }
}

/**
 * Show the confirmation modal with unanswered count.
 * @param {number} unanswered - number of unanswered questions
 */
export function showConfirmModal(unanswered) {
    dom.modalUnansweredCount.textContent = unanswered;
    dom.confirmModal.hidden = false;
}

/**
 * Hide the confirmation modal.
 */
export function hideConfirmModal() {
    dom.confirmModal.hidden = true;
}

/**
 * Update best score in localStorage and on welcome screen.
 * @param {number} percentage - current score percentage
 */
export function updateBestScore(percentage) {
    const best = localStorage.getItem('quizBestScore');
    if (best === null || percentage > parseInt(best, 10)) {
        localStorage.setItem('quizBestScore', String(Math.round(percentage)));
        dom.bestScoreValue.textContent = `${Math.round(percentage)}%`;
    } else {
        // Just display existing best
        dom.bestScoreValue.textContent = `${best}%`;
    }
}

/**
 * Print the current result page.
 */
export function printResult() {
    window.print();
}

// Export DOM refs for event binding in app.js
export { dom };