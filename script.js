// ===== GLOBAL O'ZGARUVCHILAR =====
let quizQuestions = [];
let currentIndex = 0;
let correctCount = 0;
let answered = false;
let currentCorrectIndex = -1;

// ===== BLOCKLAR =====
function startBlock(blockNumber) {
  let start = (blockNumber - 1) * 50;
  let end = blockNumber * 50;

  if (blockNumber === 5) {
    end = questions.length;
  }

  quizQuestions = questions.slice(start, end);
  startQuiz();
}

function startAll() {
  quizQuestions = [...questions];
  startQuiz();
}

function startRandom() {
  quizQuestions = [...questions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 50);
  startQuiz();
}

// ===== QUIZNI BOSHLASH =====
function startQuiz() {
  currentIndex = 0;
  correctCount = 0;
  answered = false;

  document.getElementById("menu").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  document.getElementById("result").classList.add("hidden");

  showQuestion();
}

// ===== SAVOLNI KO'RSATISH =====
function showQuestion() {
  answered = false;

  const q = quizQuestions[currentIndex];

  document.getElementById("counter").innerText =
    `Savol ${currentIndex + 1} / ${quizQuestions.length}`;

  document.getElementById("question").innerText = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  // Variantlarni aralashtiramiz
  const shuffled = q.options
    .map((opt, i) => ({ text: opt, originalIndex: i }))
    .sort(() => Math.random() - 0.5);

  // To'g'ri javobning yangi o'rnini topamiz
  currentCorrectIndex = shuffled.findIndex(
    item => item.originalIndex === q.answer
  );

  shuffled.forEach((item, i) => {
    const btn = document.createElement("button");
    btn.innerText = item.text;
    btn.onclick = () => checkAnswer(i, btn);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("info").innerText = "";
}

// ===== JAVOBNI TEKSHIRISH =====
function checkAnswer(selectedIndex, btn) {
  if (answered) return;
  answered = true;

  const buttons = document.querySelectorAll("#options button");
  buttons.forEach(b => b.disabled = true);

  if (selectedIndex === currentCorrectIndex) {
    btn.classList.add("correct");
    document.getElementById("info").innerText = "✅ To'g'ri";
    correctCount++;
  } else {
    btn.classList.add("wrong");
    buttons[currentCorrectIndex].classList.add("correct");
    document.getElementById("info").innerText = "❌ Xato";
  }
}

// ===== KEYINGI SAVOL =====
function nextQuestion() {
  if (!answered) return;

  currentIndex++;
  if (currentIndex < quizQuestions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

// ===== TUGATISH =====
function finishQuiz() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("result").innerHTML = `
    <h2>📊 Natija</h2>
    <p>To'g'ri javoblar: <b>${correctCount}</b></p>
    <p>Xato javoblar: <b>${quizQuestions.length - correctCount}</b></p>
    <p>Jami savollar: <b>${quizQuestions.length}</b></p>
    <button onclick="location.reload()">🔁 Qayta boshlash</button>
  `;
}

// ===== HTML ONCLICK UCHUN GLOBAL QILISH =====
window.startBlock = startBlock;
window.startAll = startAll;
window.startRandom = startRandom;
window.nextQuestion = nextQuestion;
window.finishQuiz = finishQuiz;