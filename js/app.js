/**
 * app.js
 * Entry point – initializes the application, connects modules, and sets up event listeners.
 */

import { Quiz } from './quiz.js';
import * as UI from './ui.js';

// ============================================================
// APPLICATION STATE
// ============================================================
let quiz = null; // will be instantiated on start

// ============================================================
// INITIALIZATION
// ============================================================
function init() {
    // Render welcome screen
    UI.renderWelcome();
    UI.showScreen('welcome');

    // Set up event listeners
    setupEventListeners();

    // Load theme preference (already handled in renderWelcome)
}

// ============================================================
// EVENT LISTENERS
// ============================================================
function setupEventListeners() {
    // Start quiz
    document.getElementById('startQuizBtn').addEventListener('click', startQuiz);

    // Navigation
    document.getElementById('prevBtn').addEventListener('click', () => {
        if (quiz) quiz.prevQuestion();
    });
    document.getElementById('nextBtn').addEventListener('click', () => {
        if (quiz) quiz.nextQuestion();
    });
    document.getElementById('submitBtn').addEventListener('click', () => {
        if (quiz) {
            const unanswered = quiz.countUnanswered();
            if (unanswered > 0) {
                UI.showConfirmModal(unanswered);
            } else {
                // Direct submit if all answered
                quiz.submitQuiz();
            }
        }
    });

    // Modal controls
    document.getElementById('modalCloseBtn').addEventListener('click', UI.hideConfirmModal);
    document.getElementById('modalCancelBtn').addEventListener('click', UI.hideConfirmModal);
    document.getElementById('modalConfirmBtn').addEventListener('click', () => {
        UI.hideConfirmModal();
        if (quiz) quiz.submitQuiz();
    });
    // Click outside modal to close
    document.getElementById('confirmModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) UI.hideConfirmModal();
    });

    // Review toggle
    document.getElementById('toggleReviewBtn').addEventListener('click', UI.toggleReview);

    // Restart
    document.getElementById('restartBtn').addEventListener('click', () => {
        if (quiz) {
            quiz.restart();
            // Reset UI
            UI.showScreen('quiz');
            UI.renderQuestion(quiz);
            UI.updateTimerDisplay(quiz.timeRemaining);
            quiz.startTimer();
            // Update best score? Not needed here.
        }
    });

    // Print
    document.getElementById('printResultBtn').addEventListener('click', UI.printResult);

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', UI.toggleTheme);

    // Fullscreen toggle
    document.getElementById('fullscreenToggle').addEventListener('click', toggleFullscreen);

    // Keyboard shortcuts (optional)
    document.addEventListener('keydown', (e) => {
        // Escape to close modal
        if (e.key === 'Escape' && !document.getElementById('confirmModal').hidden) {
            UI.hideConfirmModal();
        }
        // Arrow keys for navigation (only in quiz)
        if (!document.getElementById('quizScreen').hidden) {
            if (e.key === 'ArrowRight' && !document.getElementById('nextBtn').hidden) {
                document.getElementById('nextBtn').click();
            } else if (e.key === 'ArrowLeft' && !document.getElementById('prevBtn').disabled) {
                document.getElementById('prevBtn').click();
            }
        }
    });
}

// ============================================================
// QUIZ LIFECYCLE
// ============================================================
function startQuiz() {
    // Create new quiz instance
    quiz = new Quiz();

    // Set up callbacks
    quiz.onQuestionChange = (q) => {
        UI.renderQuestion(q);
        // Update progress bar and other UI already inside renderQuestion
    };
    quiz.onTimerUpdate = (time) => {
        UI.updateTimerDisplay(time);
    };
    quiz.onQuizSubmit = (q) => {
        // Calculate results and show result screen
        UI.renderResults(q);
        // Update best score
        UI.updateBestScore(q.percentage);
        // Stop timer (already stopped in submitQuiz)
    };

    // Start timer
    quiz.startTimer();

    // Show quiz screen
    UI.showScreen('quiz');
    // Render first question
    UI.renderQuestion(quiz);
    // Update timer display
    UI.updateTimerDisplay(quiz.timeRemaining);
}

// ============================================================
// FULLSCREEN TOGGLE
// ============================================================
function toggleFullscreen() {
    const doc = document;
    if (!doc.fullscreenElement) {
        doc.documentElement.requestFullscreen().catch(err => {
            // Handle error (e.g., user denied)
        });
    } else {
        if (doc.exitFullscreen) {
            doc.exitFullscreen();
        }
    }
}

// ============================================================
// START THE APP
// ============================================================
document.addEventListener('DOMContentLoaded', init);