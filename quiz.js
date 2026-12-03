// Prompt Quizzer – A Quiz Game
// Run this code in the browser console.

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answer: "paris"
  },
  {
    question: "Which planet is known as the Red Planet?",
    answer: "mars"
  },
  {
    question: "What is 5 + 7?",
    answer: "12"
  },
  {
    question: "What is the capital of Japan?",
    answer: "tokyo"
  },
  {
    question: "Which programming language is used to add interactivity to web pages?",
    answer: "javascript"
  }
];

// Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score

  // Loop through each question
  for (let i = 0; i < quizQuestions.length; i++) {
    // Take user input
    const userAnswer = prompt(quizQuestions[i].question);

    // Handle Cancel separately
    if (userAnswer === null) {
      alert("Quiz cancelled. Your score so far: " + score + " out of " + i);
      return;
    }

    // Normalize input for accurate comparison
    const normalizedAnswer = userAnswer.toLowerCase().trim();

    // Check the answer and update score
    if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // Display final score
  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz
runQuiz();
