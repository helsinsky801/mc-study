// Popup handling
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginPopup = document.getElementById('loginPopup');
const registerPopup = document.getElementById('registerPopup');
const closeLogin = document.getElementById('closeLogin');
const closeRegister = document.getElementById('closeRegister');

loginBtn.addEventListener('click', () => {
  loginPopup.style.display = 'flex';
});

registerBtn.addEventListener('click', () => {
  registerPopup.style.display = 'flex';
});

closeLogin.addEventListener('click', () => {
  loginPopup.style.display = 'none';
});

closeRegister.addEventListener('click', () => {
  registerPopup.style.display = 'none';
});

// Close popup when clicking outside content
window.addEventListener('click', (e) => {
  if (e.target === loginPopup) {
    loginPopup.style.display = 'none';
  }
  if (e.target === registerPopup) {
    registerPopup.style.display = 'none';
  }
});

// Form validation and submission (dummy)
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Berhasil masuk (dummy)');
  loginPopup.style.display = 'none';
  e.target.reset();
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Pendaftaran berhasil (dummy)');
  registerPopup.style.display = 'none';
  e.target.reset();
});

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Pesan terkirim (dummy)');
  e.target.reset();
});

// Quiz logic
const questions = [
  {
    question: "Apa arti 'bull market'?",
    answers: [
      { text: "Pasar sedang naik", correct: true },
      { text: "Pasar sedang turun", correct: false },
      { text: "Pasar stabil", correct: false },
      { text: "Pasar bergejolak", correct: false }
    ]
  },
  {
    question: "Apa itu limit order?",
    answers: [
      { text: "Perintah beli pada harga tertentu", correct: false },
      { text: "Perintah jual untuk membatasi kerugian", correct: true },
      { text: "Perintah untuk menahan saham", correct: false },
      { text: "Perintah untuk membeli lebih banyak saham", correct: false }
    ]
  },
  {
    question: "Indikator mana yang mengukur momentum pasar?",
    answers: [
      { text: "RSI", correct: true },
      { text: "Moving Average", correct: false },
      { text: "Volume", correct: false },
      { text: "Level support", correct: false }
    ]
  }
];

const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const nextBtn = document.getElementById('next-btn');
const resultContainer = document.getElementById('result-container');
const scoreText = document.getElementById('score');
const totalText = document.getElementById('total');
const restartBtn = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.style.display = 'none';
  nextBtn.style.display = 'none';
  answerButtons.innerHTML = '';
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.classList.add('btn-answer');
    button.addEventListener('click', () => selectAnswer(button, answer.correct));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextBtn.style.display = 'none';
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(button, correct) {
  if (correct) {
    button.classList.add('correct');
    score++;
  } else {
    button.classList.add('wrong');
  }
  Array.from(answerButtons.children).forEach(btn => {
    btn.disabled = true;
    if (btn !== button) {
      btn.classList.remove('correct', 'wrong');
    }
  });
  nextBtn.style.display = 'inline-block';
}

nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionText.textContent = '';
  answerButtons.innerHTML = '';
  nextBtn.style.display = 'none';
  resultContainer.style.display = 'block';
  scoreText.textContent = score;
  totalText.textContent = questions.length;
}

restartBtn.addEventListener('click', () => {
  startQuiz();
});

// Initialize quiz if on quiz page
if (questionText && answerButtons && nextBtn && resultContainer) {
  startQuiz();
}
