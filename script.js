const quizData = {
  html: [
    { question: "What does HTML stand for?", answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Text Machine Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks Markup Language", correct: false }
    ]},
    { question: "Which tag is used for links?", answers: [
      { text: "<a>", correct: true },
      { text: "<p>", correct: false },
      { text: "<h1>", correct: false },
      { text: "<link>", correct: false }
    ]},
    { question: "Which tag inserts image?", answers: [
      { text: "<img>", correct: true },
      { text: "<image>", correct: false },
      { text: "<src>", correct: false },
      { text: "<pic>", correct: false }
    ]},
    { question: "Line break tag?", answers: [
      { text: "<br>", correct: true },
      { text: "<hr>", correct: false },
      { text: "<p>", correct: false },
      { text: "<lb>", correct: false }
    ]},
    { question: "HTML is?", answers: [
      { text: "Markup Language", correct: true },
      { text: "Programming Language", correct: false },
      { text: "Database", correct: false },
      { text: "Compiler", correct: false }
    ]}
  ],

  js: [
    { question: "Which is JS framework?", answers: [
      { text: "React", correct: true },
      { text: "Django", correct: false },
      { text: "Flask", correct: false },
      { text: "Laravel", correct: false }
    ]},
    { question: "Comment symbol?", answers: [
      { text: "//", correct: true },
      { text: "##", correct: false },
      { text: "<!-- -->", correct: false },
      { text: "**", correct: false }
    ]},
    { question: "Declare variable?", answers: [
      { text: "let", correct: true },
      { text: "int", correct: false },
      { text: "string", correct: false },
      { text: "varr", correct: false }
    ]},
    { question: "JS runs in?", answers: [
      { text: "Browser", correct: true },
      { text: "Compiler", correct: false },
      { text: "Database", correct: false },
      { text: "Hardware", correct: false }
    ]},
    { question: "Assignment operator?", answers: [
      { text: "=", correct: true },
      { text: "==", correct: false },
      { text: "===", correct: false },
      { text: "!=", correct: false }
    ]}
  ]
};

// DOM
const welcomeBox = document.getElementById("welcomeBox");
const welcomeStartBtn = document.getElementById("welcomeStartBtn");
const nameBox = document.getElementById("nameBox");
const userNameInput = document.getElementById("userName");
const confirmNameBtn = document.getElementById("confirmNameBtn");
const confirmBox = document.getElementById("confirmBox");
const categorySelect = document.getElementById("categorySelect");
const startQuizBtn = document.getElementById("startQuizBtn");
const quizBox = document.getElementById("quizBox");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("resultBox");
const summary = document.getElementById("summary");
const resultChart = document.getElementById("resultChart");

let userName = "", questions = [], index = 0, attempted = 0, correct = 0;

welcomeStartBtn.onclick = () => {
  welcomeBox.classList.add("hide");
  nameBox.classList.remove("hide");
};

confirmNameBtn.onclick = () => {
  userName = userNameInput.value.trim();
  if (!userName) return alert("Enter your name");
  nameBox.classList.add("hide");
  confirmBox.classList.remove("hide");
};

startQuizBtn.onclick = () => {
  const cat = categorySelect.value;
  if (!cat) return alert("Select subject");
  questions = quizData[cat];
  index = attempted = correct = 0;
  confirmBox.classList.add("hide");
  quizBox.classList.remove("hide");
  showQuestion();
};

function showQuestion() {
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";

  const q = questions[index];
  questionEl.innerText = q.question;

  const shuffledAnswers = [...q.answers].sort(() => Math.random() - 0.5);

  shuffledAnswers.forEach(a => {
    const btn = document.createElement("button");
    btn.innerText = a.text;
    btn.onclick = () => selectAnswer(btn, a.correct);
    answersEl.appendChild(btn);
  });
}

function selectAnswer(btn, isCorrect) {
  attempted++;
  if (isCorrect) correct++;

  btn.classList.add(isCorrect ? "correct" : "wrong");

  [...answersEl.children].forEach(b => {
    b.disabled = true;
    if (questions[index].answers.find(a => a.text === b.innerText).correct) {
      b.classList.add("correct");
    }
  });

  nextBtn.style.display = "block";
}

nextBtn.onclick = () => {
  index++;
  index < questions.length ? showQuestion() : showResult();
};

function showResult() {
  quizBox.classList.add("hide");
  resultBox.classList.remove("hide");

  const wrong = attempted - correct;
  const notAttempted = questions.length - attempted;

  summary.innerHTML = `
    Name: ${userName}<br>
    Total: ${questions.length}<br>
    Attempted: ${attempted}<br>
    Correct: ${correct}<br>
    Wrong: ${wrong}<br>
    Not Attempted: ${notAttempted}
  `;

  new Chart(resultChart, {
    type: "pie",
    data: {
      labels: ["Correct", "Wrong", "Not Attempted"],
      datasets: [{
        data: [correct, wrong, notAttempted],
        backgroundColor: ["#4caf50", "#f44336", "#ffa500"]
      }]
    }
  });
}
