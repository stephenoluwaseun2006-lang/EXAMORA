"use strict";

// ========================================
// EXAMORA PRACTICE EXAMINATION ENGINE
// ========================================

// 1. SAMPLE QUESTION BANK

// Get the selected subject from the page URL.
const urlParameters = new 
URLSearchParams(window.location.search);

const selectedSubject =
    urlParameters.get("subject") || 
"computer-science";

// 1. SAMPLE QUESTION BANK

const questions = [
    {
        question: "Which of the following is used to structure a web page?",
        options: ["Python", "HTML", "SQL", "CSS"],
        answer: 1,
        explanation: "HTML defines the structure and content of a web page."
    },
    {
        question: "Which language is primarily used to style a web page?",
        options: ["CSS", "Java", "SQL", "C++"],
        answer: 0,
        explanation: "CSS controls the appearance, layout, and styling of web pages."
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Computer Personal Unit",
            "Central Processing Unit",
            "Central Program Utility",
            "Computer Processing User"
        ],
        answer: 1,
        explanation: "CPU stands for Central Processing Unit."
    },
    {
        question: "Which of these is an example of an input device?",
        options: ["Monitor", "Printer", "Keyboard", "Speaker"],
        answer: 2,
        explanation: "A keyboard allows users to enter data into a computer."
    },
    {
        question: "Which HTML element creates a hyperlink?",
        options: ["<p>", "<h1>", "<img>", "<a>"],
        answer: 3,
        explanation: "The HTML anchor element, <a>, creates hyperlinks."
    }
];


// 2. FIND THE HTML ELEMENTS

const questionCounter = document.getElementById("questionCounter");
const timerDisplay = document.getElementById("timer");
const questionProgress = document.getElementById("questionProgress");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const examMessage = document.getElementById("examMessage");

const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const submitButton = document.getElementById("submitButton");

const examCard = document.getElementById("examCard");
const resultCard = document.getElementById("resultCard");

const resultScore = document.getElementById("resultScore");
const resultMessage = document.getElementById("resultMessage");
const answerReview = document.getElementById("answerReview");
const restartButton = document.getElementById("restartButton");

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 3. EXAMINATION VARIABLES

let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);

let timeRemaining = 300;
let timerInterval = null;
let examFinished = false;


// 4. DISPLAY A QUESTION

function displayQuestion() {
    if (examFinished) {
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const subjectNames = {
    "computer-science": "Computer Science"
};

const subjectHeading = document.querySelector(".exam-heading h1");

if (subjectHeading) {
    subjectHeading.textContent =
        `${subjectNames[selectedSubject] || "Practice"} Examination`;
}

    questionCounter.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    questionText.textContent = currentQuestion.question;

    questionProgress.style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    answerOptions.replaceChildren();

    currentQuestion.options.forEach((option, index) => {
        const label = document.createElement("label");
        label.className = "answer-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "answer";
        input.value = index;

        input.checked = userAnswers[currentQuestionIndex] === index;

        const text = document.createElement("span");
        text.textContent = option;

        input.addEventListener("change", function () {
            userAnswers[currentQuestionIndex] = index;
            examMessage.textContent = "";
        });

        label.append(input, text);
        answerOptions.appendChild(label);
    });

    previousButton.disabled = currentQuestionIndex === 0;

    nextButton.hidden =
        currentQuestionIndex === questions.length - 1;

    submitButton.hidden =
        currentQuestionIndex !== questions.length - 1;

    examMessage.textContent = "";
}


// 5. MOVE TO THE PREVIOUS QUESTION

previousButton.addEventListener("click", function () {
    if (currentQuestionIndex > 0 && !examFinished) {
        currentQuestionIndex--;
        displayQuestion();
    }
});


// 6. MOVE TO THE NEXT QUESTION

nextButton.addEventListener("click", function () {
    if (userAnswers[currentQuestionIndex] === null) {
        examMessage.textContent =
            "Please select an answer before continuing.";
        return;
    }

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
});


// 7. DISPLAY THE COUNTDOWN TIMER

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    timerDisplay.setAttribute(
        "aria-label",
        `${minutes} minutes and ${seconds} seconds remaining`
    );

    if (timeRemaining <= 60) {
        timerDisplay.style.color = "#c62828";
    } else {
        timerDisplay.style.color = "";
    }
}


// 8. START THE TIMER

function startTimer() {
    updateTimerDisplay();

    timerInterval = setInterval(function () {
        if (examFinished) {
            clearInterval(timerInterval);
            return;
        }

        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            finishExam(true);
        }
    }, 1000);
}


// 9. CALCULATE THE RESULT AND FINISH THE EXAM

function finishExam(timeExpired = false) {
    if (examFinished) {
        return;
    }

    if (!timeExpired) {
        const unanswered = userAnswers.filter(
            answer => answer === null
        ).length;

        if (unanswered > 0) {
            examMessage.textContent =
                `You still have ${unanswered} unanswered question(s). Please answer them before submitting.`;
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to submit your practice test?"
        );

        if (!confirmed) {
            return;
        }
    }

    examFinished = true;

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            score++;
        }
    });

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    examCard.hidden = true;
    resultCard.hidden = false;

    resultScore.textContent =
        `${score} / ${questions.length} (${percentage}%)`;

    if (timeExpired) {
        resultMessage.textContent =
            "Time is up! Your answers have been submitted automatically.";
    } else if (percentage >= 70) {
        resultMessage.textContent =
            "Excellent work! Keep practising to maintain your progress.";
    } else if (percentage >= 50) {
        resultMessage.textContent =
            "Good attempt! Review your mistakes and practise again.";
    } else {
        resultMessage.textContent =
            "Keep learning! Review the explanations and try again.";
    }

    displayAnswerReview();
}


// 10. REVIEW ANSWERS AND EXPLANATIONS

function displayAnswerReview() {
    answerReview.replaceChildren();

    questions.forEach((question, index) => {
        const item = document.createElement("article");
        item.className = "review-item";

        const heading = document.createElement("h4");
        heading.textContent =
            `${index + 1}. ${question.question}`;

        const selected = document.createElement("p");
        const correct = document.createElement("p");
        const explanation = document.createElement("p");

        if (userAnswers[index] === null) {
            selected.textContent = "Your answer: Not answered";
            selected.className = "review-incorrect";
        } else {
            selected.textContent =
                `Your answer: ${question.options[userAnswers[index]]}`;

            selected.className =
                userAnswers[index] === question.answer
                    ? "review-correct"
                    : "review-incorrect";
        }

        correct.textContent =
            `Correct answer: ${question.options[question.answer]}`;

        correct.className = "review-correct";

        explanation.textContent =
            `Explanation: ${question.explanation}`;

        item.append(heading, selected, correct, explanation);

        answerReview.appendChild(item);
    });
}


// 11. SUBMIT THE EXAMINATION

submitButton.addEventListener("click", function () {
    finishExam(false);
});


// 12. RESTART THE EXAMINATION

restartButton.addEventListener("click", function () {
    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);

    timeRemaining = 300;
    examFinished = false;

    clearInterval(timerInterval);

    resultCard.hidden = true;
    examCard.hidden = false;

    displayQuestion();
    startTimer();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 13. INITIALISE THE EXAMINATION

displayQuestion();
startTimer();