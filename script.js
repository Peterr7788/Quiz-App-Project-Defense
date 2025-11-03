const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Makeup Language"
    ],
    answer: "HyperText Markup Language"
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: "CSS"
  },
  {
    question: "Which is not a JavaScript Framework?",
    options: ["Python Script", "JQuery", "Django", "NodeJS"],
    answer: "Django"
  },
  {
    question: "Which is used for connecting to a database?",
    options: ["HTML", "PHP", "CSS", "JS"],
    answer: "PHP"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
  question: "What does JS stand for?",
  options: ["Java Source", "JavaScript", "Just Script", "Joint System"],
  answer: "JavaScript"
},
{
  question: "Which tag is used to link JavaScript in HTML?",
  options: ["<link>", "<script>", "<js>", "<code>"],
  answer: "<script>"
},
{
  question: "What symbol starts a comment in JavaScript?",
  options: ["#", "//", "<!--", "--"],
  answer: "//"
},
{
  question: "Which method adds an element to the end of an array?",
  options: ["push()", "pop()", "shift()", "add()"],
  answer: "push()"
},
{
  question: "Which of these is a JavaScript data type?",
  options: ["Number", "Style", "Link", "TextFile"],
  answer: "Number"
},
{
  question: "Which keyword declares a constant variable?",
  options: ["let", "var", "constant", "const"],
  answer: "const"
}

];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  const current = questions[currentQuestion];
  questionElement.textContent = current.question;
  optionsContainer.innerHTML = "";

  current.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.addEventListener("click", () => selectOption(button));
    optionsContainer.appendChild(button);
  });

  nextBtn.textContent = currentQuestion === questions.length - 1 ? "Finish" : "Next";
}

function selectOption(button) {
  const allButtons = document.querySelectorAll(".option-btn");
  allButtons.forEach(btn => btn.classList.remove("selected"));
  button.classList.add("selected");
  selectedOption = button.textContent;
}

nextBtn.addEventListener("click", () => {
  if (!selectedOption) {
    alert("Please select an answer!");
    return;
  }

  if (selectedOption === questions[currentQuestion].answer) {
    score++;
  }

  selectedOption = null;
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${questions.length}`;
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  selectedOption = null;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();
