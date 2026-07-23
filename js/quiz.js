/**
 * quiz.js
 * Manages quiz state, logic, navigation, and scoring.
 */

import { QUESTIONS, TOTAL_QUESTIONS, PASSING_PERCENTAGE, TIME_LIMIT_SECONDS } from './questions.js';

export class Quiz {
    /**
     * @param {Array} questions - array of question objects
     */
    constructor(questions = QUESTIONS) {
        this.questions = questions;
        this.totalQuestions = this.questions.length;
        this.currentIndex = 0;
        // answers array stores the selected option index for each question (null if unanswered)
        this.answers = new Array(this.totalQuestions).fill(null);
        this.isSubmitted = false;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.unansweredCount = 0;
        this.percentage = 0;
        this.passed = false;
        this.timeLimit = TIME_LIMIT_SECONDS;
        this.timeRemaining = this.timeLimit;
        this.timerInterval = null;
        this.onTimerUpdate = null; // callback
        this.onQuizSubmit = null;   // callback
        this.onQuestionChange = null; // callback

        // Shuffle questions for variety (optional)
        this.shuffleQuestions();
    }

    /**
     * Shuffle the questions array in place.
     */
    shuffleQuestions() {
        for (let i = this.questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
        }
        // Reset answer array to match shuffled order
        this.answers = new Array(this.totalQuestions).fill(null);
    }

    /**
     * Get the current question object.
     */
    getCurrentQuestion() {
        return this.questions[this.currentIndex];
    }

    /**
     * Get the selected answer index for the current question.
     */
    getCurrentAnswer() {
        return this.answers[this.currentIndex];
    }

    /**
     * Select an answer for the current question.
     * @param {number} optionIndex - index of selected option
     */
    selectAnswer(optionIndex) {
        if (this.isSubmitted) return;
        this.answers[this.currentIndex] = optionIndex;
        if (this.onQuestionChange) this.onQuestionChange(this);
    }

    /**
     * Go to the next question.
     * @returns {boolean} true if moved, false if already at last.
     */
    nextQuestion() {
        if (this.currentIndex < this.totalQuestions - 1) {
            this.currentIndex++;
            if (this.onQuestionChange) this.onQuestionChange(this);
            return true;
        }
        return false;
    }

    /**
     * Go to the previous question.
     * @returns {boolean} true if moved, false if already at first.
     */
    prevQuestion() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            if (this.onQuestionChange) this.onQuestionChange(this);
            return true;
        }
        return false;
    }

    /**
     * Check if all questions are answered.
     */
    isAllAnswered() {
        return this.answers.every(a => a !== null);
    }

    /**
     * Count unanswered questions.
     */
    countUnanswered() {
        return this.answers.filter(a => a === null).length;
    }

    /**
     * Calculate results and set score, percentage, etc.
     */
    calculateResults() {
        this.correctCount = 0;
        this.wrongCount = 0;
        this.unansweredCount = 0;

        for (let i = 0; i < this.totalQuestions; i++) {
            const selected = this.answers[i];
            if (selected === null) {
                this.unansweredCount++;
            } else if (selected === this.questions[i].answer) {
                this.correctCount++;
            } else {
                this.wrongCount++;
            }
        }

        this.score = this.correctCount;
        this.percentage = (this.correctCount / this.totalQuestions) * 100;
        this.passed = this.percentage >= PASSING_PERCENTAGE;
    }

    /**
     * Submit the quiz: stop timer, calculate results, trigger callback.
     */
    submitQuiz() {
        if (this.isSubmitted) return;
        this.isSubmitted = true;
        this.stopTimer();
        this.calculateResults();
        if (this.onQuizSubmit) this.onQuizSubmit(this);
    }

    /**
     * Start the countdown timer.
     */
    startTimer() {
        if (this.timerInterval) return;
        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            if (this.onTimerUpdate) this.onTimerUpdate(this.timeRemaining);
            if (this.timeRemaining <= 0) {
                // Auto-submit when timer hits zero
                this.submitQuiz();
            }
        }, 1000);
    }

    /**
     * Stop the timer.
     */
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    /**
     * Format time remaining as MM:SS.
     */
    getFormattedTime() {
        const mins = Math.floor(this.timeRemaining / 60);
        const secs = this.timeRemaining % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    /**
     * Restart the quiz (reset state, reshuffle, reset timer).
     */
    restart() {
        this.shuffleQuestions();
        this.currentIndex = 0;
        this.answers = new Array(this.totalQuestions).fill(null);
        this.isSubmitted = false;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.unansweredCount = 0;
        this.percentage = 0;
        this.passed = false;
        this.timeRemaining = this.timeLimit;
        this.stopTimer();
        if (this.onQuestionChange) this.onQuestionChange(this);
    }
}