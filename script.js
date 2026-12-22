const questions = [
  {
    question: "¿Cómo se llaman mis dos gatos?",
    options: ["Lucas y Luna", "Ángel y Mía", "Simón y Lola"],
    correct: "Ángel y Mía"
  },
  {
    question: "¿Qué colección de videojuegos de misterio me compartiste para que la descargara?",
    options: ["Cube Escape", "Rusty Lake", "Fran Bow"],
    correct: "Cube Escape"
  },
  {
    question: "¿Qué número elegimos como especial?",
    options: ["El 7", "El 5", "El 3"],
    correct: "El 3"
  },
  {
    question: "¿Qué famosa saga cinematográfica confesé que nunca había visto?",
    options: ["Harry Potter", "Star Wars", "El Señor de los Anillos"],
    correct: "Star Wars"
  },
  {
    question: "¿Qué película de terror te recomendé por primera vez?",
    options: ["Midsommar", "Bring Her Back", "The Witch"],
    correct: "Bring Her Back"
  },
  {
    question: "¿Qué navegador te recomendé instalar para dejar de utilizar Chrome?",
    options: ["Firefox", "Brave", "Opera GX"],
    correct: "Brave"
  },
  {
    question: "¿Cuál era mi canción favorita de Queen desde que la escuché por primera vez?",
    options: ["Don't Stop Me Now", "Bohemian Rhapsody", "Somebody to Love"],
    correct: "Bohemian Rhapsody"
  },
  {
    question: "¿Cuál era el nombre de la primera película que nos vimos juntos?",
    options: ["After Yang", "Bugonia", "Poor Things"],
    correct: "Bugonia"
  },
  {
    question: "¿En qué grado estudiábamos cuando nos conocimos?",
    options: ["Octavo grado", "Séptimo grado", "Noveno grado"],
    correct: "Séptimo grado"
  },
  {
    question: "¿Qué serie de Netflix le recomendó Andrea a Jean Paul por primera vez?",
    options: ["Snabba Cash", "Dark", "Élite"],
    correct: "Snabba Cash"
  }
];

const welcomeScreen = document.getElementById("welcome");
const quizScreen = document.getElementById("quiz");
const resultsScreen = document.getElementById("results");
const openGiftButton = document.getElementById("open-gift");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const questionArea = document.getElementById("question-area");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const counter = document.getElementById("question-counter");
const progressBar = document.getElementById("progress-bar");
const progressPercent = document.getElementById("progress-percent");
const progressTrack = document.querySelector(".progress-track");
const scoreElement = document.getElementById("score");
const resultMessage = document.getElementById("result-message");
const celebration = document.getElementById("celebration");

let currentQuestion = 0;
let answers = [];
let selectedAnswer = null;

function showScreen(screen) {
  [welcomeScreen, quizScreen, resultsScreen].forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openGift() {
  showScreen(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  selectedAnswer = answers[currentQuestion] ?? null;
  const item = questions[currentQuestion];

  counter.textContent = `Pregunta ${currentQuestion + 1} de ${questions.length}`;
  questionText.textContent = item.question;
  answersContainer.replaceChildren();

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = option;
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.dataset.answer = option;

    if (selectedAnswer === option) {
      button.classList.add("selected");
      button.setAttribute("aria-checked", "true");
    }

    button.addEventListener("click", () => selectAnswer(option, button));
    answersContainer.appendChild(button);
  });

  nextButton.disabled = selectedAnswer === null;
  nextButton.innerHTML = currentQuestion === questions.length - 1
    ? 'Ver resultado <span aria-hidden="true">★</span>'
    : 'Siguiente <span aria-hidden="true">→</span>';

  updateProgress();
  questionArea.classList.remove("transition-out");
  questionArea.classList.add("transition-in");
  window.setTimeout(() => questionArea.classList.remove("transition-in"), 330);
}

function selectAnswer(answer, button) {
  selectedAnswer = answer;
  answers[currentQuestion] = answer;

  answersContainer.querySelectorAll(".answer-button").forEach((item) => {
    item.classList.remove("selected");
    item.setAttribute("aria-checked", "false");
  });

  button.classList.add("selected");
  button.setAttribute("aria-checked", "true");
  nextButton.disabled = false;
  updateProgress();
}

function updateProgress() {
  const completed = answers.filter((answer) => answer !== undefined).length;
  const progress = selectedAnswer !== null
    ? Math.round(((currentQuestion + 1) / questions.length) * 100)
    : Math.round((completed / questions.length) * 100);
  const safeProgress = Math.max(progress, 0);

  progressBar.style.width = `${safeProgress}%`;
  progressPercent.textContent = `${safeProgress}%`;
  progressTrack.setAttribute("aria-valuenow", String(safeProgress));
}

function goNext() {
  if (selectedAnswer === null) return;

  if (currentQuestion < questions.length - 1) {
    questionArea.classList.add("transition-out");
    window.setTimeout(() => {
      currentQuestion += 1;
      renderQuestion();
    }, 180);
  } else {
    showResults();
  }
}

function getResultMessage(score) {
  if (score <= 3) {
    return "¡Andrea! Parece que todavía quedan algunas historias por recordar, jajaja. Pero eso no importa, porque lo bonito de una amistad no está en recordar absolutamente todo, sino en todos esos momentos que hemos compartido. Gracias por formar parte de ellos y por tantas conversaciones que seguramente seguiremos recordando. ¡Feliz Navidad! ❤️";
  }
  if (score <= 6) {
    return "¡Muy bien, Andrea! Se nota que algunos recuerdos siguen bastante presentes, aunque todavía tenemos unas cuantas historias que repasar, jajaja. Me alegra haber compartido tantas conversaciones y momentos contigo. Espero que sigamos acumulando muchísimos recuerdos más. ¡Feliz Navidad! 🎄";
  }
  if (score <= 9) {
    return "¡Andrea, tienes muy buena memoria! Parece que has estado prestando atención a nuestras conversaciones y a esos pequeños detalles que hacen especial nuestra amistad. Me alegra mucho tener tantos recuerdos que podamos compartir. Gracias por ser parte de ellos. ¡Feliz Navidad! ❤️";
  }
  return "¡PERFECTO, ANDREA! ¡10 DE 10! Definitivamente tienes una memoria increíble. Has demostrado que recuerdas hasta los pequeños detalles de nuestras conversaciones y eso me parece muy bonito. Espero que podamos seguir creando muchísimos recuerdos, compartiendo videojuegos, películas, canciones y conversaciones. ¡Te deseo una Navidad increíble! 🎄❤️";
}

function showResults() {
  const score = answers.reduce((total, answer, index) => {
    return total + (answer === questions[index].correct ? 1 : 0);
  }, 0);

  scoreElement.textContent = String(score);
  resultMessage.textContent = getResultMessage(score);
  showScreen(resultsScreen);
  createCelebration();
}

function createCelebration() {
  celebration.replaceChildren();
  const symbols = ["★", "✦", "❄", "•", "♡"];

  for (let i = 0; i < 28; i += 1) {
    const piece = document.createElement("span");
    piece.className = "celebration-piece";
    piece.textContent = symbols[i % symbols.length];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.4}s`;
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 80 - 40)}px`);
    piece.style.color = i % 2 === 0 ? "#d6b46a" : "#9e1b32";
    celebration.appendChild(piece);
  }
}

function resetQuiz() {
  currentQuestion = 0;
  answers = [];
  selectedAnswer = null;
  celebration.replaceChildren();
  showScreen(welcomeScreen);
  progressBar.style.width = "0%";
  progressPercent.textContent = "0%";
  progressTrack.setAttribute("aria-valuenow", "0");
  scoreElement.textContent = "0";
  resultMessage.textContent = "";
}

function createSnow() {
  const snow = document.getElementById("snow");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  for (let i = 0; i < 22; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = i % 4 === 0 ? "•" : "❄";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${8 + Math.random() * 9}px`;
    flake.style.opacity = `${0.35 + Math.random() * 0.55}`;
    flake.style.animationDuration = `${8 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 18}s`;
    flake.style.setProperty("--drift", `${Math.round(Math.random() * 100 - 50)}px`);
    snow.appendChild(flake);
  }
}

openGiftButton.addEventListener("click", openGift);
nextButton.addEventListener("click", goNext);
restartButton.addEventListener("click", resetQuiz);
createSnow();
