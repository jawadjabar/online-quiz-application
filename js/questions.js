/**
 * questions.js
 * Contains the quiz question database.
 * Exports an array of question objects.
 */

export const QUESTIONS = [
    // ----- HTML (7 questions) -----
    {
        id: 1,
        category: "HTML",
        difficulty: "Easy",
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Transfer Machine Language",
            "Home Tool Markup Language",
            "Hyperlink Machine Language"
        ],
        answer: 0 // index of correct option
    },
    {
        id: 2,
        category: "HTML",
        difficulty: "Easy",
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        id: 3,
        category: "HTML",
        difficulty: "Medium",
        question: "Which attribute is used to specify the URL of an image in the <img> tag?",
        options: ["src", "href", "link", "url"],
        answer: 0
    },
    {
        id: 4,
        category: "HTML",
        difficulty: "Medium",
        question: "What is the correct HTML element for inserting a line break?",
        options: ["<lb>", "<break>", "<br>", "<newline>"],
        answer: 2
    },
    {
        id: 5,
        category: "HTML",
        difficulty: "Hard",
        question: "Which HTML5 element is used to define navigation links?",
        options: ["<nav>", "<menu>", "<navigation>", "<navigate>"],
        answer: 0
    },
    {
        id: 6,
        category: "HTML",
        difficulty: "Hard",
        question: "In HTML, which attribute is used to add a tooltip to an element?",
        options: ["tooltip", "title", "alt", "description"],
        answer: 1
    },
    {
        id: 7,
        category: "HTML",
        difficulty: "Easy",
        question: "Which HTML tag is used to define an unordered list?",
        options: ["<ol>", "<ul>", "<list>", "<li>"],
        answer: 1
    },

    // ----- CSS (7 questions) -----
    {
        id: 8,
        category: "CSS",
        difficulty: "Easy",
        question: "Which CSS property changes the background color of an element?",
        options: ["bgcolor", "background-color", "color", "background"],
        answer: 1
    },
    {
        id: 9,
        category: "CSS",
        difficulty: "Easy",
        question: "Which CSS property controls the spacing between elements?",
        options: ["padding", "margin", "spacing", "gap"],
        answer: 1
    },
    {
        id: 10,
        category: "CSS",
        difficulty: "Medium",
        question: "What does 'box-sizing: border-box;' do?",
        options: [
            "Includes padding and border in the element's total width/height",
            "Excludes padding and border from the element's total width/height",
            "Only includes border in the total width",
            "Only includes padding in the total height"
        ],
        answer: 0
    },
    {
        id: 11,
        category: "CSS",
        difficulty: "Medium",
        question: "Which CSS unit is relative to the viewport width?",
        options: ["px", "em", "rem", "vw"],
        answer: 3
    },
    {
        id: 12,
        category: "CSS",
        difficulty: "Hard",
        question: "Which CSS selector targets all elements with the class 'example'?",
        options: [".example", "#example", "*example", "example"],
        answer: 0
    },
    {
        id: 13,
        category: "CSS",
        difficulty: "Hard",
        question: "What is the default value of the 'position' property in CSS?",
        options: ["relative", "absolute", "static", "fixed"],
        answer: 2
    },
    {
        id: 14,
        category: "CSS",
        difficulty: "Easy",
        question: "Which CSS property is used to change the text color?",
        options: ["text-color", "color", "font-color", "foreground"],
        answer: 1
    },

    // ----- JavaScript (6 questions) -----
    {
        id: 15,
        category: "JavaScript",
        difficulty: "Easy",
        question: "Which method is used to print content to the console?",
        options: ["console.print()", "console.log()", "print()", "log()"],
        answer: 1
    },
    {
        id: 16,
        category: "JavaScript",
        difficulty: "Easy",
        question: "What is the correct way to declare a variable that cannot be reassigned?",
        options: ["let", "var", "const", "static"],
        answer: 2
    },
    {
        id: 17,
        category: "JavaScript",
        difficulty: "Medium",
        question: "Which function is used to parse a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.objectify()", "JSON.decode()"],
        answer: 1
    },
    {
        id: 18,
        category: "JavaScript",
        difficulty: "Medium",
        question: "What does the '=== ' operator do?",
        options: [
            "Compares both value and type",
            "Compares only value",
            "Compares only type",
            "Assigns a value"
        ],
        answer: 0
    },
    {
        id: 19,
        category: "JavaScript",
        difficulty: "Hard",
        question: "Which method creates a new array with the results of calling a function on every element?",
        options: ["forEach()", "map()", "filter()", "reduce()"],
        answer: 1
    },
    {
        id: 20,
        category: "JavaScript",
        difficulty: "Hard",
        question: "What is a closure in JavaScript?",
        options: [
            "A function that has access to its outer function's scope even after the outer function has returned",
            "A function that is defined inside an object",
            "A function that is called immediately",
            "A function that returns another function"
        ],
        answer: 0
    }
];

/**
 * Helper to get total number of questions
 */
export const TOTAL_QUESTIONS = QUESTIONS.length;

/**
 * Helper to get passing score (default 60%)
 */
export const PASSING_PERCENTAGE = 60;

/**
 * Helper to get time limit in seconds (e.g., 10 minutes = 600 seconds)
 */
export const TIME_LIMIT_SECONDS = 600; // 10 minutes