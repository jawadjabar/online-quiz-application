# Online Quiz Application

A modern, fully responsive quiz application built with vanilla HTML, CSS, and JavaScript. Test your knowledge across HTML, CSS, and JavaScript with 20 multiple-choice questions, a timer, progress tracking, and detailed result analysis.

![Quiz Screenshot](screenshots/quiz-screenshot.png)

## Features

- **20 curated questions** covering HTML, CSS, and JavaScript with varying difficulty levels.
- **Interactive quiz flow** – navigate with Previous/Next, select answers, and submit.
- **Countdown timer** – auto-submits when time runs out.
- **Progress bar** and question counter for real-time feedback.
- **Result dashboard** – shows score percentage, correct/wrong/unanswered counts, and pass/fail status.
- **Answer review** – review every question with correct answers and your selections.
- **Dark/Light mode** – toggle with a single click; preference saved in localStorage.
- **Best score** – your highest score is saved locally and displayed on the welcome screen.
- **Responsive design** – works flawlessly on desktops, tablets, and mobile devices.
- **Keyboard shortcuts** – use arrow keys to navigate and Escape to close modals.
- **Fullscreen support** – immerse yourself in the quiz.
- **Print results** – print your result summary.

## Technologies Used

- **HTML5** – semantic markup, accessibility.
- **CSS3** – custom properties, flexbox, grid, animations, glassmorphism.
- **JavaScript (ES6+)** – modular architecture, classes, arrow functions, template literals.
- **LocalStorage** – for theme preference and best score persistence.
- **Google Fonts** – Inter font for modern typography.
- **Font Awesome** – icon library.

## Folder Structure
online-quiz-application/
├── index.html
├── css/
│ ├── style.css
│ └── responsive.css
├── js/
│ ├── questions.js (question database)
│ ├── quiz.js (Quiz class – state & logic)
│ ├── ui.js (UI rendering & updates)
│ └── app.js (App initialization & event binding)
├── assets/ (optional – images, icons)
├── screenshots/ (optional – for README)
└── README.md

## Installation & Usage

1. **Clone or download** this repository.
2. **No build tools required** – simply open `index.html` in your favorite browser.
3. The quiz will load with 20 questions and a 10-minute timer.
4. Click **Start Quiz** to begin.
5. Select an answer for each question, navigate with Previous/Next, and submit when ready.
6. View your results, review answers, and restart or print as needed.

## Customization

- **Questions** – edit `js/questions.js` to add, remove, or modify questions.
- **Passing score** – change `PASSING_PERCENTAGE` in `js/questions.js` (default 60%).
- **Time limit** – adjust `TIME_LIMIT_SECONDS` in `js/questions.js` (default 600 seconds).

## Future Improvements

- Shuffle questions and options on each restart.
- Category or difficulty filters.
- Sound effects and confetti on high scores.
- Export results as PDF.
- Additional question categories (e.g., React, Python).

## Author

Developed as a senior frontend project – production-ready and well-documented.

---

Enjoy the quiz! 🚀