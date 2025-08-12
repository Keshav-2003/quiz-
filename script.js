/* ===== QUIZ DATA: 5 QUESTIONS =====
   Edit this quiz array to change questions/options.
   Use keys: question (string), a,b,c,d (options), correct ('a'|'b'|'c'|'d')
*/
const quiz = [
  { question: "&lt;br&gt; tag is used for", a: "Bold text", b: "New line", c: "Break paragraph", d: "Insert image", correct: "b" },
  { question: "HTML stands for?", a: "Hyper Text Markup Language", b: "Home Tool Markup Language", c: "Hyperlinks Text Mark Language", d: "None of these", correct: "a" },
  { question: "CSS is used for?", a: "Styling HTML", b: "Creating Database", c: "Connecting to Server", d: "None", correct: "a" },
  { question: "JavaScript is a?", a: "Programming Language", b: "Database", c: "Server", d: "None", correct: "a" },
  { question: "Full form of URL?", a: "Uniform Resource Locator", b: "Uniform Research Locator", c: "Unified Resource Location", d: "None", correct: "a" }
];

let current = 0;
let score = 0;
const totalQ = quiz.length;
let selectedOpt = null;
const selectedAnswers = []; // store chosen option per question

/* ELEMENTS */
const startBtn = document.getElementById("start-btn");
const studentNameInput = document.getElementById("student-name");
const studentClassInput = document.getElementById("student-class");
const studentRollInput = document.getElementById("student-roll");

const quizScreen = document.getElementById("quiz-screen");
const questionText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const counterEl = document.getElementById("quiz-counter");

const resultCard = document.getElementById("result-card");
const certName = document.getElementById("cert-name");
const certClass = document.getElementById("cert-class");
const certRoll = document.getElementById("cert-roll");
const certScore = document.getElementById("cert-score");
const certResult = document.getElementById("cert-result");

const answerKeyCard = document.getElementById("answer-key-card");
const answerKeyBody = document.getElementById("answer-key-body");
const viewAnswersBtn = document.getElementById("view-answers-btn");
const printBtn = document.getElementById("print-btn");
const backToCertBtn = document.getElementById("back-to-cert");

/* START QUIZ */
startBtn.addEventListener("click", () => {
  const name = studentNameInput.value.trim();
  const cls = studentClassInput.value.trim();
  const roll = studentRollInput.value.trim();

  if (!name || !cls || !roll) {
    alert("Please fill all student details.");
    return;
  }

  // hide form, show quiz screen
  document.getElementById("student-card").classList.add("hidden");
  quizScreen.classList.remove("hidden");

  // init
  current = 0;
  score = 0;
  selectedOpt = null;
  selectedAnswers.length = 0;

  loadQuestion();
});

/* LOAD question */
function loadQuestion() {
  selectedOpt = null;
  nextBtn.disabled = true;
  nextBtn.textContent = current === totalQ - 1 ? "Finish" : "Next";

  const q = quiz[current];
  questionText.innerHTML = q.question;
  counterEl.textContent = `${current + 1} / ${totalQ}`;

  // render options
  optionsDiv.innerHTML = "";
  const opts = ["a","b","c","d"];
  opts.forEach(key => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.opt = key;
    btn.innerText = q[key];
    btn.addEventListener("click", () => {
      // visual selection
      document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedOpt = key;
      nextBtn.disabled = false;
    });
    optionsDiv.appendChild(btn);
  });
}

/* NEXT / FINISH */
nextBtn.addEventListener("click", () => {
  if (!selectedOpt) {
    alert("Please select an option before proceeding.");
    return;
  }

  // record selection and score
  selectedAnswers.push(selectedOpt);
  if (selectedOpt === quiz[current].correct) score++;

  current++;
  if (current < totalQ) {
    loadQuestion();
  } else {
    endQuiz();
  }
});

/* END QUIZ -> show certificate */
function endQuiz() {
  quizScreen.classList.add("hidden");
  resultCard.classList.remove("hidden");

  // fill certificate
  certName.innerText = studentNameInput.value.trim();
  certClass.innerText = studentClassInput.value.trim();
  certRoll.innerText = studentRollInput.value.trim();
  certScore.innerText = `${score} / ${totalQ}`;

  const pass = score >= Math.ceil(totalQ * 0.5);
  certResult.innerText = pass ? "PASS ✅" : "FAIL ❌";
  certResult.style.color = pass ? "#16a34a" : "#dc2626";
}

/* VIEW ANSWER KEY */
viewAnswersBtn.addEventListener("click", () => {
  resultCard.classList.add("hidden");
  answerKeyCard.classList.remove("hidden");
  renderAnswerKey();
});
backToCertBtn.addEventListener("click", () => {
  answerKeyCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
});

/* Render answer key */
function renderAnswerKey() {
  answerKeyBody.innerHTML = "";
  quiz.forEach((q, idx) => {
    const tr = document.createElement("tr");
    const tdNo = document.createElement("td"); tdNo.innerText = idx + 1;
    const tdQ = document.createElement("td"); tdQ.innerHTML = q.question;
    const tdA = document.createElement("td"); tdA.innerText = q[q.correct];
    tr.appendChild(tdNo); tr.appendChild(tdQ); tr.appendChild(tdA);
    answerKeyBody.appendChild(tr);
  });
}

/* PRINT CERTIFICATE */
printBtn.addEventListener("click", () => {
  window.print();
});
