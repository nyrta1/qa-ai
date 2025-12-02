// assets/js/quiz.js

// Экранные блоки
const helloScreen = document.getElementById("hello-screen");
const quizScreen = document.getElementById("quiz-screen");
const finishScreen = document.getElementById("finish-screen");

// Основные элементы
const quizQuestion = document.getElementById("quiz-question");
const quizOptions  = document.getElementById("quiz-options");
const quizVideo    = document.getElementById("quiz-video");
const finishVideo  = document.getElementById("finish-video");

let currentIndex = 0;

// -----------------------------
// Запуск квиза
// -----------------------------
document.getElementById("btn-next").addEventListener("click", () => {
  helloScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

// -----------------------------
// Загрузка вопроса
// -----------------------------
function loadQuestion() {
  const data = window.QA_DATA[currentIndex];

  // -----------------------------
  // Конец квиза → показываем финальный экран
  // -----------------------------
  if (!data) {
    quizScreen.classList.add("hidden");
    finishScreen.classList.remove("hidden");

    finishVideo.currentTime = 0;
    finishVideo.play();

    return;
  }

  // Вопрос
  quizQuestion.innerText = data.question;

  // Очистить блок вариантов
  quizOptions.innerHTML = "";

  // Кнопки вариантов
  Object.entries(data.options).forEach(([key, text]) => {
    const btn = document.createElement("button");

    btn.className =
      "w-full p-5 rounded-xl border border-gray-300 bg-white shadow-sm " +
      "text-lg font-medium text-gray-800 hover:bg-gray-50 transition";

    btn.innerText = text;
    btn.dataset.key = key;

    btn.addEventListener("click", () => handleAnswer(btn, key));

    quizOptions.appendChild(btn);
  });

  // Включаем думающий режим
  playThinking();
}

// -----------------------------
// Думающий режим (цикличный)
// -----------------------------
function playThinking() {
  quizVideo.src = "./assets/media/thinking.mp4";
  quizVideo.loop = true;
  quizVideo.play();
}

// -----------------------------
// Блокировка/разблокировка кнопок
// -----------------------------
function disableAllButtons() {
  const btns = quizOptions.querySelectorAll("button");
  btns.forEach(btn => {
    btn.disabled = true;
    btn.classList.add("cursor-not-allowed", "opacity-60");
  });
}

function enableAllButtons() {
  const btns = quizOptions.querySelectorAll("button");
  btns.forEach(btn => {
    btn.disabled = false;
    btn.classList.remove("cursor-not-allowed", "opacity-60");
  });
}

// -----------------------------
// Обработка ответа
// -----------------------------
function handleAnswer(button, key) {
  const data = window.QA_DATA[currentIndex];

  disableAllButtons();

  // -----------------------------
  // Правильно
  // -----------------------------
  if (key === data.correct) {
    button.classList.add("bg-green-500", "text-white", "border-green-600");

    quizVideo.loop = false;
    quizVideo.src = "./assets/media/correct-answer.mp4";
    quizVideo.play();

    quizVideo.onended = () => {
      currentIndex++;
      loadQuestion();
    };

  } else {
    // -----------------------------
    // Неправильно
    // -----------------------------
    button.classList.add("bg-red-500", "text-white", "border-red-600");

    quizVideo.loop = false;
    quizVideo.src = "./assets/media/wrong-answer.mp4";
    quizVideo.play();

    // После wrong → снова думаю, но вопрос не меняем
    quizVideo.onended = () => {
      playThinking();
      enableAllButtons();
    };
  }
}

// -----------------------------
// Кнопка перезапуска квиза
// -----------------------------
document.getElementById("btn-restart").addEventListener("click", () => {
  currentIndex = 0;

  finishScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  loadQuestion();
});
