"use strict";

// Update the copyright year.
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Open the practice examination page.
const startPracticeButton = document.getElementById(
    "startPracticeButton"
);

const practiceMessage = document.getElementById(
    "practiceMessage"
);

if (startPracticeButton) {
    startPracticeButton.addEventListener("click", function () {
        window.location.href = "subjects.html";
    });
}