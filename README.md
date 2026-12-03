# Prompt Quizzer – A Quiz Game

## Description
A simple JavaScript quiz game that runs entirely in the browser. It asks questions with `prompt()`, gives immediate feedback with `alert()`, and displays the final score.

## Features
- Stores questions and answers in the `quizQuestions` array.
- Uses the `runQuiz()` function to organize the quiz logic.
- Uses a `for` loop to ask each question.
- Converts answers to lowercase and removes extra spaces with `toLowerCase()` and `trim()`.
- Uses conditional statements to check answers.
- Tracks and displays the user's score.
- Handles cancellation if the user presses Cancel.

## Files
- `quiz.js` – Complete quiz game source code.

## How to Run
1. Open Google Chrome (or another browser).
2. Open a new tab.
3. Open Developer Tools:
   - Windows: press `F12` or `Ctrl + Shift + J`.
   - Mac: press `Option + Command + J`.
4. Select the **Console** tab.
5. Open `quiz.js`, copy its complete code, and paste it into the Console.
6. Press Enter and answer the prompts. Alerts will show feedback and your final score.

## Questions Included
1. What is the capital of France?
2. Which planet is known as the Red Planet?
3. What is 5 + 7?
4. What is the capital of Japan?
5. Which programming language is used to add interactivity to web pages?

## Assignment Requirements Covered
- Minimum of 5 questions
- `quizQuestions` array containing question/answer objects
- `runQuiz()` function
- `for` loop and `if-else` conditional
- `prompt()` for input and `alert()` for feedback
- `toLowerCase()` and `trim()` for answer comparison
- Score tracking and final score display

---
Created for **Web Dev I Lab Assignment 4**.
