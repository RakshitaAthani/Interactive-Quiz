const questions = [
  {
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Mark",
      "None"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: 2
  },
  {
    question: "Which language makes web pages interactive?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: 2
  },
  {
    question: "Which tag is used to insert images in HTML?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: 1
  },
  {
    question: "CSS stands for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  q.options.forEach((opt, index) => {
    document.getElementById("opt" + index).innerText = opt;
  });

  document.getElementById("progress").innerText =
    `Question ${currentQuestion + 1} of ${questions.length}`;
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-box").innerHTML = `
    <h2>Quiz Completed 🎉</h2>
    <p>Your Score: ${score} / ${questions.length}</p>
    <button class="btn" onclick="location.reload()">Restart Quiz</button>
  `;
  document.getElementById("progress").innerText = "";
}

loadQuestion();
